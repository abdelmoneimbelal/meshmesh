// The question bank: every item is complete, unique, and honest.
import test from 'node:test';
import assert from 'node:assert/strict';

const bank = await import('/tmp/meshmesh-questions.mjs');
const { QUESTIONS, PASSAGES, LEVELS, QUESTION_BY_ID, PASSAGE_BY_ID, normaliseAnswer } = bank;

const SKILLS = ['vocabulary', 'grammar', 'reading'];
const TYPES = ['mcq', 'fill', 'correction', 'reading'];

test('the bank is big enough to build a paper from', () => {
    assert.ok(QUESTIONS.length >= 50, `only ${QUESTIONS.length} questions`);
    assert.ok(PASSAGES.length >= 5);
});

test('every question carries the metadata the spec asks for', () => {
    for (const q of QUESTIONS) {
        assert.equal(typeof q.id, 'string');
        assert.ok(q.id.length > 3, `bad id ${q.id}`);
        assert.ok(LEVELS.includes(q.level), `${q.id} has level ${q.level}`);
        assert.ok(SKILLS.includes(q.skill), `${q.id} has skill ${q.skill}`);
        assert.ok(TYPES.includes(q.type), `${q.id} has type ${q.type}`);
        assert.ok(Number.isInteger(q.difficulty) && q.difficulty >= 1 && q.difficulty <= 5, `${q.id} difficulty ${q.difficulty}`);
        assert.ok(typeof q.prompt === 'string' && q.prompt.trim().length > 5, `${q.id} prompt`);
        assert.ok(q.explanation && q.explanation.ar.trim().length > 3 && q.explanation.en.trim().length > 3, `${q.id} explanation`);
    }
});

test('ids are unique and the index agrees with the list', () => {
    const ids = QUESTIONS.map((q) => q.id);
    assert.equal(new Set(ids).size, ids.length);
    assert.equal(Object.keys(QUESTION_BY_ID).length, ids.length);
    for (const q of QUESTIONS) assert.equal(QUESTION_BY_ID[q.id].id, q.id);
});

test('choice questions have one correct answer inside the options', () => {
    for (const q of QUESTIONS.filter((x) => x.type !== 'fill')) {
        assert.ok(Array.isArray(q.options), `${q.id} has no options`);
        assert.ok(q.options.length >= 3, `${q.id} has ${q.options.length} options`);
        assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, `${q.id} answer index`);
        for (const o of q.options) assert.ok(typeof o === 'string' && o.trim().length > 0, `${q.id} empty option`);
        const seen = new Set(q.options.map((o) => o.trim().toLowerCase()));
        assert.equal(seen.size, q.options.length, `${q.id} repeats an option`);
    }
});

test('fill questions accept an answer and nothing else', () => {
    const fills = QUESTIONS.filter((q) => q.type === 'fill');
    assert.ok(fills.length >= 3);
    for (const q of fills) {
        assert.ok(Array.isArray(q.accepted) && q.accepted.length > 0, `${q.id} has no accepted answers`);
        for (const a of q.accepted) assert.ok(a.trim().length > 0);
    }
});

test('reading questions point at a passage of their own level', () => {
    const reading = QUESTIONS.filter((q) => q.skill === 'reading');
    assert.ok(reading.length >= 8);
    for (const q of reading) {
        assert.ok(q.passageId, `${q.id} has no passage`);
        const p = PASSAGE_BY_ID[q.passageId];
        assert.ok(p, `${q.id} points at ${q.passageId}`);
        assert.equal(p.level, q.level, `${q.id} and ${p.id} disagree on level`);
        assert.equal(q.type, 'reading');
    }
    for (const p of PASSAGES) {
        assert.ok(p.text.length > 120, `${p.id} is too short to read`);
        assert.ok(LEVELS.includes(p.level));
        assert.ok(QUESTIONS.filter((q) => q.passageId === p.id).length >= 2, `${p.id} has fewer than 2 questions`);
    }
});

test('no question is a placeholder', () => {
    const banned = /lorem|ipsum|todo|tbd|placeholder|xxx|example\.com/i;
    for (const q of QUESTIONS) {
        const blob = [q.prompt, ...(q.options || []), q.explanation.ar, q.explanation.en].join(' ');
        assert.ok(!banned.test(blob), `${q.id} looks unfinished`);
    }
});

test('every level is covered in vocabulary and grammar', () => {
    for (const level of LEVELS) {
        for (const skill of ['vocabulary', 'grammar']) {
            const n = QUESTIONS.filter((q) => q.level === level && q.skill === skill).length;
            assert.ok(n >= 2, `${level} ${skill} has only ${n}`);
        }
    }
    for (const level of LEVELS) {
        const n = QUESTIONS.filter((q) => q.level === level).length;
        assert.ok(n >= 4, `${level} has only ${n} questions in total`);
    }
});

test('Arabic text uses Egyptian letters only', () => {
    const persian = /[\u0686\u067E\u06AF\u06D2]/; // چ پ گ ے
    for (const q of QUESTIONS) {
        assert.ok(!persian.test(q.explanation.ar), `${q.id} contains a Persian letter`);
    }
    for (const p of PASSAGES) assert.ok(!persian.test(p.title));
});

test('typed answers are compared without case or spacing noise', () => {
    assert.equal(normaliseAnswer('  Had   Known. '), 'had known');
    assert.equal(normaliseAnswer('SINCE'), 'since');
    assert.equal(normaliseAnswer(''), '');
});
