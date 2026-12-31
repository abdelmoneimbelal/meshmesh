// Builds the "twenty answers in" fixture the render test resumes from, so the
// last question can be answered in a browser and the result screen checked.
import fs from 'node:fs';
const engine = await import('/tmp/meshmesh-engine.mjs');
const bank = await import('/tmp/meshmesh-questions.mjs');

const SEED = process.env.FIXTURE_SEED || 'fixture-seed-3';
const answers = [];
for (let i = 0; i < engine.TEST_LENGTH - 1; i++) {
    const q = engine.selectNext(answers, SEED, 'A2');
    const right = i % 3 !== 0;
    answers.push({ qid: q.id, given: right ? (q.answer ?? 0) : 99, correct: right });
}
const last = engine.selectNext(answers, SEED, 'A2');
const fixture = {
    id: 'fixture-attempt',
    testVersion: engine.TEST_VERSION,
    seed: SEED,
    selfLevel: 'A2',
    startedAt: '2026-01-01T10:00:00.000Z',
    answers,
    last: { id: last.id, type: last.type, level: last.level, skill: last.skill },
};
fs.writeFileSync(new URL('./fixtures/progress.json', import.meta.url), JSON.stringify(fixture, null, 2));
console.log('fixture: last question', last.id, last.type);
