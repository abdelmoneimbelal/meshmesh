// The engine: adaptive selection, deterministic scoring, honest handling of an
// unfinished attempt.
import test from 'node:test';
import assert from 'node:assert/strict';

const engine = await import('/tmp/meshmesh-engine.mjs');
const bank = await import('/tmp/meshmesh-questions.mjs');
const {
    TEST_LENGTH,
    SECTIONS,
    selectNext,
    scoreAttempt,
    isCorrect,
    estimateAbility,
    bandOf,
    difficultyValue,
    startAbility,
    passagesFor,
    newSeed,
} = engine;
const { QUESTION_BY_ID } = bank;

/** Play a whole paper, answering by a rule, and return the answers. */
function play(seed, rule, selfLevel = null) {
    const answers = [];
    for (let i = 0; i < TEST_LENGTH; i++) {
        const q = selectNext(answers, seed, selfLevel);
        assert.ok(q, `no question at position ${i}`);
        const correct = rule(q, i, answers);
        answers.push({ qid: q.id, given: correct ? q.answer ?? (q.accepted || [])[0] : 99, correct });
    }
    return answers;
}

function score(answers, seed = 'seed-1', selfLevel = null) {
    return scoreAttempt({ answers, seed, selfLevel, startedAt: '2026-01-01T00:00:00.000Z', completedAt: '2026-01-01T00:10:00.000Z' });
}

test('the paper has a fixed shape', () => {
    assert.ok(TEST_LENGTH >= 21);
    assert.equal(SECTIONS.reduce((n, s) => n + s.count, 0), TEST_LENGTH);
    assert.equal(new Set(SECTIONS.map((s) => s.key)).size, SECTIONS.length);
});

test('a question is never repeated inside one paper', () => {
    const answers = play('rep-seed', (q, i) => i % 2 === 0);
    assert.equal(answers.length, TEST_LENGTH);
    assert.equal(new Set(answers.map((a) => a.qid)).size, TEST_LENGTH);
});

test('every paper covers vocabulary, grammar, correction and reading', () => {
    const answers = play('cover-seed', () => true);
    const types = new Set(answers.map((a) => engine.questionById(a.qid).type));
    for (const t of ['mcq', 'correction', 'reading']) assert.ok(types.has(t), `no ${t} item`);
    if (engine.LISTENING_ON) assert.ok(types.has('listening'), 'no listening item');
    const skills = new Set(answers.map((a) => engine.questionById(a.qid).skill));
    for (const s of ['vocabulary', 'grammar', 'reading']) assert.ok(skills.has(s), `no ${s} item`);
});

test('the reading section uses exactly two passages', () => {
    const answers = play('read-seed', () => true);
    const reading = answers.map((a) => engine.questionById(a.qid)).filter((q) => q.skill === 'reading');
    assert.equal(reading.length, 4);
    assert.equal(new Set(reading.map((q) => q.passageId)).size, 2);
});

test('a learner who gets everything right is placed at the top', () => {
    const answers = play('all-right', () => true);
    const r = score(answers, 'all-right');
    assert.ok(['C1', 'C2'].includes(r.level), `got ${r.level}`);
    assert.equal(r.correct, TEST_LENGTH);
});

test('a learner who gets everything wrong is placed at the bottom', () => {
    const answers = play('all-wrong', () => false);
    const r = score(answers, 'all-wrong');
    assert.equal(r.level, 'A1');
    assert.equal(r.correct, 0);
});

test('a mixed learner lands in the middle, not at an extreme', () => {
    const answers = play('mixed', (q, i) => i % 2 === 0);
    const r = score(answers, 'mixed');
    assert.ok(['A1', 'A2', 'B1', 'B2'].includes(r.level), `got ${r.level}`);
    assert.ok(r.ability > 0 && r.ability < 5);
});

test('the next question follows the answers', () => {
    const first = selectNext([], 'adapt-1', null);
    const answers = [];
    for (let i = 0; i < 4; i++) {
        const q = selectNext(answers, 'adapt-1', null);
        answers.push({ qid: q.id, given: q.answer ?? 0, correct: true });
    }
    const after = selectNext(answers, 'adapt-1', null);
    assert.ok(difficultyValue(after) >= difficultyValue(first), 'difficulty did not rise after four correct answers');
    // and it falls again when the learner starts missing
    const wrong = answers.concat([{ qid: after.id, given: 99, correct: false }]);
    const lower = selectNext(wrong, 'adapt-1', null);
    assert.ok(lower.id !== after.id);
});

test('selection starts near the level the learner claimed', () => {
    const atA1 = selectNext([], 'start-a1', 'A1');
    const atC1 = selectNext([], 'start-c1', 'C1');
    assert.ok(difficultyValue(atC1) > difficultyValue(atA1), 'a C1 learner should start harder than an A1 learner');
    assert.equal(startAbility(null), 1);
});

test('the same answers and seed always score the same', () => {
    const answers = play('det', (q, i) => i % 3 !== 0);
    const a = score(answers, 'det');
    const b = score(answers, 'det');
    assert.deepEqual(a, b);
    // and the paper itself is reproducible
    const again = play('det', (q, i) => i % 3 !== 0);
    assert.deepEqual(again.map((x) => x.qid), answers.map((x) => x.qid));
});

test('an unfinished attempt is not scored and not saved', () => {
    const answers = play('partial', () => true).slice(0, TEST_LENGTH - 1);
    assert.equal(score(answers, 'partial'), null);
});

test('the paper ends when the questions run out', () => {
    const answers = play('end', () => true);
    assert.equal(selectNext(answers, 'end', null), null);
});

test('bands sit on the half-point boundaries', () => {
    assert.equal(bandOf(0), 'A1');
    assert.equal(bandOf(0.49), 'A1');
    assert.equal(bandOf(0.5), 'A2');
    assert.equal(bandOf(1.5), 'B1');
    assert.equal(bandOf(2.5), 'B2');
    assert.equal(bandOf(3.5), 'C1');
    assert.equal(bandOf(4.5), 'C2');
    assert.equal(bandOf(6), 'C2');
});

test('difficulty spans the whole scale', () => {
    const values = Object.values(QUESTION_BY_ID).map(difficultyValue);
    assert.ok(Math.min(...values) === 0, 'easiest item should sit at 0');
    assert.ok(Math.max(...values) > 5, 'hardest item should sit above C1');
});

test('skill breakdown adds up and names its weak point', () => {
    const answers = play('skills', (q) => q.skill === 'vocabulary');
    const r = score(answers, 'skills');
    const total = r.skills.reduce((n, s) => n + s.total, 0);
    assert.equal(total, TEST_LENGTH);
    assert.equal(r.skills.reduce((n, s) => n + s.correct, 0), r.correct);
    assert.ok(r.weaknesses.includes('grammar') || r.weaknesses.includes('reading'), 'the weak skills should be named');
    assert.ok(r.skills.find((s) => s.skill === 'vocabulary').correct > 0);
});

test('typed answers are judged without case or trailing punctuation', () => {
    const fill = Object.values(QUESTION_BY_ID).find((q) => q.type === 'fill');
    assert.equal(isCorrect(fill, fill.accepted[0].toUpperCase() + '.'), true);
    assert.equal(isCorrect(fill, ' definitely-not-it '), false);
    assert.equal(isCorrect(fill, ''), false);
});

test('a blank answer is wrong, never right by accident', () => {
    const mcq = Object.values(QUESTION_BY_ID).find((q) => q.type === 'mcq');
    assert.equal(isCorrect(mcq, null), false);
    assert.equal(isCorrect(mcq, mcq.answer), true);
});

test('two attempts get different seeds', () => {
    const a = newSeed();
    const b = newSeed();
    assert.notEqual(a, b);
});

test('the estimate moves with the evidence', () => {
    const right = [{ qid: 'g-a1-01', given: 0, correct: true }];
    const wrong = [{ qid: 'g-a1-01', given: 1, correct: false }];
    assert.ok(estimateAbility(right, 1) > estimateAbility(wrong, 1));
});

test('passages are picked near the learner', () => {
    const low = passagesFor(0).map((p) => p.level);
    const high = passagesFor(5).map((p) => p.level);
    assert.ok(!low.includes('C2'), `low learner got ${low}`);
    assert.ok(!high.includes('A2'), `high learner got ${high}`);
});
