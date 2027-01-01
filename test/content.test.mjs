// The content package: hierarchy, identifiers, answer keys and the gaps we know.
import test from 'node:test';
import assert from 'node:assert/strict';

const { CONTENT } = await import('/tmp/meshmesh-content.mjs');
const { EXERCISE_KINDS } = await import('/tmp/meshmesh-content.mjs');

const A1 = CONTENT.levels.find((l) => l.level === 'A1');

test('the package loads and declares its format', () => {
    assert.equal(CONTENT.formatVersion, 1);
    assert.ok(CONTENT.levels.length >= 1);
    assert.ok(A1, 'A1 is missing');
});

test('the hierarchy closes: every unit lesson exists, every lesson has a unit', () => {
    for (const pkg of CONTENT.levels) {
        const ids = new Set(pkg.lessons.map((l) => l.id));
        for (const unit of pkg.units) {
            assert.ok(unit.lessonIds.length > 0, `${unit.id} has no lessons`);
            for (const id of unit.lessonIds) assert.ok(ids.has(id), `${unit.id} points at missing ${id}`);
        }
        for (const lesson of pkg.lessons) {
            assert.ok(pkg.units.some((u) => u.id === lesson.unitId), `${lesson.id} has no unit`);
        }
    }
});

test('ids are unique across the whole package', () => {
    const seen = new Set();
    for (const pkg of CONTENT.levels) {
        for (const item of [...pkg.units, ...pkg.lessons, ...pkg.vocabulary, ...pkg.grammar]) {
            assert.ok(!seen.has(item.id), `duplicate id ${item.id}`);
            seen.add(item.id);
        }
        for (const lesson of pkg.lessons) {
            for (const e of lesson.exercises) {
                assert.ok(!seen.has(e.id), `duplicate exercise id ${e.id}`);
                seen.add(e.id);
            }
        }
    }
});

test('every lesson is a lesson, not a title', () => {
    for (const pkg of CONTENT.levels) {
        for (const l of pkg.lessons) {
            assert.ok(l.objectives.length >= 2, `${l.id}: too few objectives`);
            assert.ok(l.explanation.ar.length >= 1 && l.explanation.en.length >= 1, `${l.id}: no explanation`);
            assert.ok(l.examples.length >= 2, `${l.id}: too few examples`);
            const selfAssessed = l.skill === 'speaking' || l.skill === 'writing';
            if (selfAssessed) {
                assert.ok(l.selfAssessment, `${l.id}: a ${l.skill} lesson needs a self-assessment block`);
                assert.ok(l.selfAssessment.modelAnswer.length > 40, `${l.id}: model answer too short`);
                assert.ok(l.selfAssessment.checklist.length >= 3, `${l.id}: checklist too short`);
            } else {
                assert.ok(l.exercises.length >= 6, `${l.id}: only ${l.exercises.length} exercises`);
            }
            assert.ok(l.minutes > 0 && l.difficulty >= 1 && l.difficulty <= 5, `${l.id}: metadata`);
            assert.ok(l.feedback.ar.trim() && l.feedback.en.trim(), `${l.id}: no feedback`);
        }
    }
});

test('every answer key is checkable against its question', () => {
    for (const pkg of CONTENT.levels) {
        for (const l of pkg.lessons) {
            for (const e of l.exercises) {
                if (e.kind === 'choice' || e.kind === 'reading' || e.kind === 'listen' || e.kind === 'selectWord' || e.kind === 'correction') {
                    assert.ok(e.options.length >= 3, `${e.id}: options`);
                    assert.ok(Number.isInteger(e.answer) && e.answer < e.options.length, `${e.id}: answer`);
                }
                if (e.kind === 'fill' || e.kind === 'translate') assert.ok(e.accepted.length > 0, `${e.id}: accepted`);
                if (e.kind === 'order') {
                    const a = e.answer.toLowerCase().split(/\s+/).sort().join(' ');
                    const b = e.words.join(' ').toLowerCase().split(/\s+/).sort().join(' ');
                    assert.equal(a, b, `${e.id}: answer does not use the given words`);
                }
                if (e.kind === 'reading') assert.ok(e.passage.length > 60, `${e.id}: passage too short`);
                assert.ok(e.explanation.ar.trim() && e.explanation.en.trim(), `${e.id}: no explanation`);
            }
        }
    }
});

test('every activity kind used in the package is one the engine declares', () => {
    const supported = new Set(EXERCISE_KINDS);
    for (const pkg of CONTENT.levels) {
        for (const l of pkg.lessons) {
            for (const e of l.exercises) assert.ok(supported.has(e.kind), `${e.id}: ${e.kind}`);
        }
    }
});

test('vocabulary entries are complete and use their own word', () => {
    for (const pkg of CONTENT.levels) {
        // A finished level carries a full word list; a level still being written carries less.
        const finished = ['A1', 'A2'].includes(pkg.level);
        assert.ok(pkg.vocabulary.length >= (finished ? 20 : 10), `${pkg.level}: only ${pkg.vocabulary.length} words`);
        for (const w of pkg.vocabulary) {
            assert.ok(w.word && w.meaning.ar && w.example && w.category, `${w.id}: incomplete`);
            assert.ok(w.example.toLowerCase().includes(w.word.split(' ')[0].toLowerCase()), `${w.id}: example does not use the word`);
            assert.ok(/^\/.+\/$/.test(w.ipa), `${w.id}: IPA`);
        }
    }
});

test('grammar topics point at real practice', () => {
    for (const pkg of CONTENT.levels) {
        const finishedLevel = ['A1', 'A2'].includes(pkg.level);
        assert.ok(pkg.grammar.length >= (finishedLevel ? 3 : 2), `${pkg.level}: only ${pkg.grammar.length} grammar topics`);
        const exerciseIds = new Set(pkg.lessons.flatMap((l) => l.exercises.map((e) => e.id)));
        for (const g of pkg.grammar) {
            assert.ok(g.commonMistakes.length >= 1, `${g.id}: no common mistakes`);
            assert.ok(g.practiceIds.length >= 1, `${g.id}: no practice`);
            for (const p of g.practiceIds) assert.ok(exerciseIds.has(p), `${g.id}: practice ${p} missing`);
        }
    }
});

test('the known gaps are exactly the ones we report', () => {
    // A1 now carries all six skills: speaking from unit 1, writing from unit 2.
    // If a skill is added or removed, this test fails so the coverage report follows.
    const skills = new Set(A1.lessons.map((l) => l.skill));
    assert.deepEqual([...skills].sort(), ['grammar', 'listening', 'reading', 'speaking', 'vocabulary', 'writing']);
});

// Pronunciation clips are generated at build time; the list may only contain words that ship.
test('the pronunciation manifest only names real words', async () => {
    const { PRON_IDS } = await import('/tmp/meshmesh-pron.mjs');
    const pkg = (await import('/tmp/meshmesh-content.mjs')).CONTENT;
    const words = new Set(pkg.levels.flatMap((p) => p.vocabulary.map((w) => w.id)));
    assert.ok(Array.isArray(PRON_IDS), 'PRON_IDS must be a list');
    for (const id of PRON_IDS) assert.ok(words.has(id), `${id} is not a word in the package`);
    assert.equal(new Set(PRON_IDS).size, PRON_IDS.length, 'PRON_IDS repeats a word');
});
