// Attempt history: retakes add, never overwrite; corrupt data is set aside.
import test from 'node:test';
import assert from 'node:assert/strict';

function makeStorage() {
    const map = new Map();
    return {
        getItem: (k) => (map.has(k) ? map.get(k) : null),
        setItem: (k, v) => map.set(k, String(v)),
        removeItem: (k) => map.delete(k),
        key: (i) => Array.from(map.keys())[i] ?? null,
        get length() {
            return map.size;
        },
        _map: map,
    };
}

const storage = makeStorage();
globalThis.window = { localStorage: storage };

const store = await import('/tmp/meshmesh-attempts.mjs');
const { ATTEMPTS_KEY, IN_PROGRESS_KEY } = store;

const result = (level, ability) => ({
    level,
    ability,
    correct: 12,
    total: 21,
    skills: [
        { skill: 'vocabulary', correct: 5, total: 7, ability, level, thin: false },
        { skill: 'grammar', correct: 4, total: 10, ability, level, thin: false },
        { skill: 'reading', correct: 3, total: 4, ability, level, thin: false },
    ],
    strengths: ['vocabulary'],
    weaknesses: ['reading'],
    recommendedLevel: level,
    startedAt: '2026-01-01T10:00:00.000Z',
    completedAt: '2026-01-01T10:09:00.000Z',
    seed: 'seed-a',
});

const attempt = (id, level, ability, completedAt) => ({
    id,
    testVersion: 1,
    seed: `seed-${id}`,
    selfLevel: 'A2',
    startedAt: '2026-01-01T10:00:00.000Z',
    completedAt,
    answers: [{ qid: 'g-a1-01', given: 0, correct: true }],
    result: { ...result(level, ability), completedAt },
});

test('a first run has no attempts and no draft attempt', () => {
    storage._map.clear();
    const list = store.loadAttempts();
    assert.equal(list.value, null);
    assert.equal(list.reason, 'missing');
    assert.equal(store.loadInProgress().value, null);
});

test('a retake adds to the history instead of replacing it', () => {
    storage._map.clear();
    store.appendAttempt(attempt('a1', 'A2', 1.2, '2026-01-01T10:09:00.000Z'));
    store.appendAttempt(attempt('a2', 'B1', 2.1, '2026-01-02T10:09:00.000Z'));
    const list = store.loadAttempts().value;
    assert.equal(list.length, 2);
    assert.equal(list[0].id, 'a2', 'newest first');
    assert.equal(list[1].id, 'a1', 'the older result is still there');
    assert.equal(list[1].result.level, 'A2');
});

test('the best result is the highest estimate, not the latest', () => {
    storage._map.clear();
    store.appendAttempt(attempt('a1', 'C1', 4.2, '2026-01-01T10:09:00.000Z'));
    store.appendAttempt(attempt('a2', 'A2', 1.1, '2026-01-02T10:09:00.000Z'));
    const best = store.bestResult(store.loadAttempts().value);
    assert.equal(best.id, 'a1');
    assert.equal(best.result.level, 'C1');
});

test('an attempt in progress is kept and can be cleared', () => {
    storage._map.clear();
    const state = { id: 'live', testVersion: 1, seed: 's', selfLevel: 'A2', startedAt: '2026-01-01T10:00:00.000Z', answers: [{ qid: 'v-a1-01', given: 0, correct: true }] };
    assert.equal(store.saveInProgress(state), true);
    assert.equal(store.loadInProgress().value.answers.length, 1);
    store.clearInProgress();
    assert.equal(store.loadInProgress().value, null);
    assert.equal(storage._map.has(IN_PROGRESS_KEY), false);
});

test('a corrupt history is set aside, not wiped', () => {
    storage._map.clear();
    storage.setItem(ATTEMPTS_KEY, '{not json');
    const r = store.loadAttempts();
    assert.equal(r.value, null);
    assert.equal(r.reason, 'corrupt');
    const quarantined = Array.from(storage._map.keys()).filter((k) => k.startsWith(ATTEMPTS_KEY + '.broken.'));
    assert.equal(quarantined.length, 1);
    assert.equal(storage.getItem(quarantined[0]), '{not json');
});

test('a malformed attempt is rejected by validation', () => {
    storage._map.clear();
    storage.setItem(ATTEMPTS_KEY, JSON.stringify([{ id: 'x', answers: [] }]));
    const r = store.loadAttempts();
    assert.equal(r.value, null);
    assert.equal(r.reason, 'corrupt');
});

test('writing history never throws when storage is full', () => {
    storage._map.clear();
    const real = storage.setItem;
    storage.setItem = () => {
        throw new Error('quota');
    };
    const out = store.appendAttempt(attempt('a9', 'B2', 3.1, '2026-01-03T10:09:00.000Z'));
    assert.equal(out.ok, false);
    assert.deepEqual(out.attempts, []);
    storage.setItem = real;
});
