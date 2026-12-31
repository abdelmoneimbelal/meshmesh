/**
 * Validates the content package that actually ships. Any failure stops a build.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const bundle = '/tmp/meshmesh-content.mjs';
execFileSync('/usr/lib/node_modules/tsx/node_modules/esbuild/bin/esbuild', [
    path.join(root, 'src/content/index.ts'),
    '--bundle', '--platform=node', '--format=esm', `--outfile=${bundle}`,
], { stdio: 'ignore' });

const { CONTENT } = await import(bundle + '?v=' + Date.now());
const errors = [];
const err = (m) => errors.push(m);

const audioDir = path.join(root, 'android/assets/www/audio');
const persian = /[\u0686\u067E\u06AF\u06D2]/;
const arabic = /[\u0600-\u06FF]/;
const seen = new Set();
const prompts = new Map();
const KINDS = new Set(['choice', 'selectWord', 'fill', 'match', 'order', 'correction', 'trueFalse', 'missingWords', 'translate', 'reading', 'listen']);
const SKILLS = new Set(['vocabulary', 'grammar', 'listening', 'speaking', 'reading', 'writing']);

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

if (CONTENT.formatVersion !== 1) err(`formatVersion is ${CONTENT.formatVersion}`);

for (const pkg of CONTENT.levels) {
    const where = pkg.level;
    if (!LEVELS.includes(pkg.level)) err(`${where}: unknown level`);
    if (!pkg.units.length) err(`${where}: no units`);
    if (!pkg.lessons.length) err(`${where}: no lessons`);
    if (!pkg.vocabulary.length) err(`${where}: no vocabulary`);
    if (!pkg.grammar.length) err(`${where}: no grammar topics`);

    const lessonIds = new Set(pkg.lessons.map((l) => l.id));
    const unitIds = new Set(pkg.units.map((u) => u.id));

    for (const u of pkg.units) {
        if (!unitIds.has(u.id)) err(`${where}: unit ${u.id} missing`);
        if (seen.has(u.id)) err(`${where}: duplicate id ${u.id}`);
        seen.add(u.id);
        if (!u.lessonIds.length) err(`${u.id}: unit has no lessons`);
        for (const id of u.lessonIds) if (!lessonIds.has(id)) err(`${u.id}: lesson ${id} is not in the package`);
        if (!arabic.test(u.title.ar) || !u.summary.ar.trim()) err(`${u.id}: Arabic title/summary missing`);
        if (persian.test(u.title.ar + u.summary.ar)) err(`${u.id}: Persian letter in Arabic`);
    }

    for (const lesson of pkg.lessons) {
        const at = lesson.id;
        if (seen.has(lesson.id)) err(`duplicate id ${at}`);
        seen.add(lesson.id);
        if (lesson.level !== pkg.level) err(`${at}: level ${lesson.level} in a ${pkg.level} package`);
        if (!unitIds.has(lesson.unitId)) err(`${at}: unit ${lesson.unitId} missing`);
        if (!lesson.title.ar.trim() || !lesson.title.en.trim()) err(`${at}: title missing`);
        if (!(lesson.minutes > 0)) err(`${at}: no estimated time`);
        if (!(lesson.difficulty >= 1 && lesson.difficulty <= 5)) err(`${at}: difficulty out of range`);
        if (!lesson.objectives.length) err(`${at}: no objectives`);
        if (!lesson.explanation.ar.length || !lesson.explanation.en.length) err(`${at}: no explanation`);
        if (!lesson.examples.length) err(`${at}: no examples`);
        const selfAssessed = lesson.skill === 'speaking' || lesson.skill === 'writing';
        if (selfAssessed) {
            const sa = lesson.selfAssessment;
            if (!sa) err(`${at}: a ${lesson.skill} lesson needs a self-assessment block`);
            else {
                if (!sa.task.ar.trim() || !sa.task.en.trim()) err(`${at}: self-assessment has no task`);
                if (!sa.modelAnswer.trim()) err(`${at}: self-assessment has no model answer`);
                if (sa.checklist.length < 3) err(`${at}: self-assessment checklist has ${sa.checklist.length} items`);
                for (const c of sa.checklist) if (!c.ar.trim() || !c.en.trim()) err(`${at}: an empty checklist item`);
            }
        } else if (lesson.exercises.length < 6) {
            err(`${at}: only ${lesson.exercises.length} exercises`);
        }
        if (!lesson.feedback.ar.trim() || !lesson.feedback.en.trim()) err(`${at}: no feedback`);
        if (!arabic.test(lesson.explanation.ar.join(' '))) err(`${at}: Arabic explanation is not Arabic`);
        if (!SKILLS.has(lesson.skill)) err(`${at}: unknown skill ${lesson.skill}`);
        if (persian.test(JSON.stringify(lesson))) err(`${at}: Persian letter in Arabic text`);

        for (const e of lesson.exercises) {
            if (seen.has(e.id)) err(`${at}/${e.id}: duplicate exercise id`);
            seen.add(e.id);
            if (!KINDS.has(e.kind)) err(`${e.id}: activity kind ${e.kind} is not supported by the engine`);
            // The same instruction is fine; the same exercise is not.
            const key = [e.prompt, JSON.stringify(e.options || e.words || e.text || e.pairs || e.answer || '')]
                .join('|')
                .trim()
                .toLowerCase();
            if (prompts.has(key)) err(`${e.id}: the same prompt already appears in ${prompts.get(key)}`);
            else prompts.set(key, e.id);
            if (!e.prompt.trim()) err(`${e.id}: no prompt`);
            if (!e.explanation.ar.trim() || !e.explanation.en.trim()) err(`${e.id}: no explanation`);
            if (e.kind === 'choice' || e.kind === 'listen') {
                if (!Array.isArray(e.options) || e.options.length < 3) err(`${e.id}: fewer than 3 options`);
                if (!(Number.isInteger(e.answer) && e.answer >= 0 && e.answer < e.options.length)) err(`${e.id}: answer key out of range`);
                const set = new Set(e.options.map((o) => o.toLowerCase()));
                if (set.size !== e.options.length) err(`${e.id}: repeated option`);
            }
            if (e.kind === 'fill' && (!e.accepted.length || e.accepted.some((a) => !a.trim()))) err(`${e.id}: no accepted answer`);
            if (e.kind === 'order') {
                if (!e.answer.trim() || !e.words.length) err(`${e.id}: order exercise has no answer`);
                const sorted = (s) => s.toLowerCase().split(/\s+/).sort().join(' ');
                if (sorted(e.answer) !== sorted(e.words.join(' '))) err(`${e.id}: answer does not use the given words`);
            }
            if (e.kind === 'listen') {
                const file = path.join(audioDir, `${e.audioId}.wav`);
                if (!fs.existsSync(file)) err(`${e.id}: missing audio ${e.audioId}.wav`);
                else if (fs.statSync(file).size < 8000) err(`${e.id}: audio ${e.audioId}.wav is too small`);
            }
        }
    }

    for (const w of pkg.vocabulary) {
        if (seen.has(w.id)) err(`duplicate id ${w.id}`);
        seen.add(w.id);
        if (w.level !== pkg.level) err(`${w.id}: wrong level`);
        if (!w.word.trim() || !w.meaning.ar.trim() || !w.example.trim() || !w.category.trim()) err(`${w.id}: incomplete entry`);
        if (!w.example.toLowerCase().includes(w.word.toLowerCase().split(' ')[0])) err(`${w.id}: example does not use the word`);
        if (w.ipa && !/^\/.+\/$/.test(w.ipa)) err(`${w.id}: IPA is not in slashes`);
        if (persian.test(w.meaning.ar)) err(`${w.id}: Persian letter in Arabic`);
    }

    for (const g of pkg.grammar) {
        if (seen.has(g.id)) err(`duplicate id ${g.id}`);
        seen.add(g.id);
        if (g.level !== pkg.level) err(`${g.id}: wrong level`);
        if (!g.explanation.ar.length || !g.explanation.en.length) err(`${g.id}: no explanation`);
        if (!g.examples.length) err(`${g.id}: no examples`);
        if (!g.commonMistakes.length) err(`${g.id}: no common mistakes`);
        for (const p of g.practiceIds) {
            if (!pkg.lessons.some((l) => l.exercises.some((e) => e.id === p))) err(`${g.id}: practice ${p} is not in this package`);
        }
        if (persian.test(g.explanation.ar.join(' '))) err(`${g.id}: Persian letter in Arabic`);
    }

    // No duplicated teaching: two lessons may not share a title or the same exercise prompts.
    const titles = pkg.lessons.map((l) => l.title.en.toLowerCase());
    if (new Set(titles).size !== titles.length) err(`${where}: two lessons share a title`);
}

if (errors.length) {
    console.error(`CONTENT INVALID (${errors.length})`);
    for (const e of errors) console.error(' - ' + e);
    process.exit(1);
}
const lessons = CONTENT.levels.reduce((n, p) => n + p.lessons.length, 0);
const exercises = CONTENT.levels.reduce((n, p) => n + p.lessons.reduce((m, l) => m + l.exercises.length, 0), 0);
const words = CONTENT.levels.reduce((n, p) => n + p.vocabulary.length, 0);
const grammar = CONTENT.levels.reduce((n, p) => n + p.grammar.length, 0);
console.log(`CONTENT VALID: ${CONTENT.levels.length} level(s), ${lessons} lessons, ${exercises} exercises, ${words} words, ${grammar} grammar topics`);
