// SM-2 scheduling: the steps, the ease factor, the lapses, and the missed days.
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

const s = await import('/tmp/meshmesh-srs.mjs');
const T = '2026-03-10';

test('a new word is due today and starts at ease 2.5', () => {
    const item = s.newItem('w1', T);
    assert.equal(item.nextReview, T);
    assert.equal(item.ease, s.START_EASE);
    assert.equal(item.reps, 0);
    assert.equal(item.status, 'new');
    assert.equal(s.dueItems({ schema: 1, items: [item] }, T).length, 1);
});

test('good reviews walk 1 day, 6 days, then interval times ease', () => {
    let item = s.newItem('w1', T);
    let out = s.schedule(item, 'good', T);
    assert.equal(out.item.interval, 1);
    assert.equal(out.item.nextReview, s.addDays(T, 1));
    item = out.item;
    out = s.schedule(item, 'good', s.addDays(T, 1));
    assert.equal(out.item.interval, 6);
    item = out.item;
    out = s.schedule(item, 'good', s.addDays(T, 7));
    assert.equal(out.item.interval, Math.round(6 * item.ease));
    assert.equal(out.item.ease, s.START_EASE, 'good leaves the ease factor alone');
});

test('easy raises the ease and hard lowers it, never below 1.3', () => {
    let item = s.newItem('w1', T);
    item = s.schedule(item, 'easy', T).item;
    assert.ok(item.ease > s.START_EASE);
    item = s.schedule(item, 'hard', item.nextReview).item;
    assert.ok(item.ease < s.START_EASE + 0.2);
    let floor = { ...s.newItem('w2', T), ease: 1.31, reps: 3, interval: 10 };
    floor = s.schedule(floor, 'hard', T).item;
    assert.ok(floor.ease >= s.MIN_EASE);
});

test('again is a lapse: back to tomorrow, reps zero, ease untouched', () => {
    let item = s.newItem('w1', T);
    item = s.schedule(item, 'good', T).item;
    const before = item.ease;
    const out = s.schedule(item, 'again', item.nextReview);
    assert.equal(out.item.reps, 0);
    assert.equal(out.item.lapses, 1);
    assert.equal(out.item.interval, 0);
    assert.equal(out.item.nextReview, s.addDays(item.nextReview, 1));
    assert.equal(out.item.status, 'learning');
    assert.equal(out.item.ease, before);
});

test('a review is counted from the day it happens, never from the old due date', () => {
    const item = { ...s.newItem('w1', T), reps: 2, interval: 6, nextReview: s.addDays(T, 6) };
    const late = s.addDays(T, 8);
    const out = s.schedule(item, 'good', late);
    assert.equal(out.overdue, true);
    assert.equal(out.item.nextReview, s.addDays(late, out.item.interval));
});

test('a gap longer than twice the interval halves it before the step', () => {
    const item = { ...s.newItem('w1', T), reps: 3, interval: 10, nextReview: s.addDays(T, 10) };
    const veryLate = s.addDays(T, 40);
    const out = s.schedule(item, 'good', veryLate);
    assert.equal(out.recovered, true);
    assert.ok(out.item.interval <= Math.round(5 * item.ease), 'the gap does not inflate the interval');
    const normal = s.schedule(item, 'good', s.addDays(T, 11));
    assert.equal(normal.recovered, false);
});

test('due today includes earlier days and excludes tomorrow', () => {
    const items = [
        { ...s.newItem('a', T), nextReview: s.addDays(T, -3) },
        { ...s.newItem('b', T), nextReview: T },
        { ...s.newItem('c', T), nextReview: s.addDays(T, 1) },
    ];
    assert.deepEqual(s.dueItems({ schema: 1, items }, T).map((i) => i.id), ['a', 'b']);
    assert.deepEqual(s.upcoming({ schema: 1, items }, T, 7).map((i) => i.id), ['c']);
});

test('a word marked known leaves the queue and can be brought back', () => {
    let state = { schema: 1, items: [s.newItem('w1', T)] };
    state = s.setKnown(state, 'w1', true, T);
    assert.equal(s.dueItems(state, T).length, 0);
    assert.equal(state.items[0].nextReview, s.addDays(T, 60));
    state = s.setKnown(state, 'w1', false, T);
    assert.equal(s.dueItems(state, T).length, 1);
});

test('a word marked difficult comes back tomorrow and clears known', () => {
    let state = { schema: 1, items: [s.newItem('w1', T)] };
    state = s.setKnown(state, 'w1', true, T);
    state = s.setDifficult(state, 'w1', true, T);
    assert.equal(state.items[0].known, false);
    assert.equal(state.items[0].difficult, true);
    assert.equal(state.items[0].nextReview, s.addDays(T, 1));
    assert.equal(s.counts(state, T).difficult, 1);
});

test('saving a word is independent of its schedule', () => {
    let state = { schema: 1, items: [] };
    state = s.setSaved(state, 'w1', true, T);
    assert.equal(state.items[0].saved, true);
    assert.equal(state.items[0].status, 'new');
    assert.equal(s.counts(state, T).saved, 1);
});

test('reviewing twice in one day does not move the interval twice', () => {
    let state = { schema: 1, items: [] };
    state = s.review(state, 'w1', 'good', T).state;
    const afterFirst = state.items[0].nextReview;
    state = s.review(state, 'w1', 'good', T).state;
    assert.ok(state.items[0].nextReview >= afterFirst, 'the second review is still scheduled from today');
    assert.equal(s.completedOn(state, T).length, 1);
});

test('state survives a save and a reload, and junk is set aside', () => {
    let state = { schema: 1, items: [] };
    state = s.review(state, 'w1', 'good', T).state;
    assert.equal(s.saveSrs(state), true);
    assert.equal(s.loadSrs(T).items.length, 1);
    window.localStorage.setItem(s.SRS_KEY, '{"schema":1,"items":[{"id":"x"}]}');
    assert.equal(s.loadSrs(T).items.length, 0);
});

test('the 5.2 queue is carried over instead of starting from zero', () => {
    const legacy = { schema: 1, cards: [{ id: 'w9', box: 3, due: '2026-03-20T09:00:00.000Z', correct: 3, wrong: 1, lastSeen: '2026-03-12T09:00:00.000Z' }] };
    const migrated = s.migrateLegacy(legacy, T);
    assert.equal(migrated.items.length, 1);
    assert.equal(migrated.items[0].interval, 7);
    assert.equal(migrated.items[0].reps, 3);
    assert.equal(migrated.items[0].nextReview, '2026-03-20');
    assert.equal(migrated.items[0].status, 'review');
});
