// The vocabulary review queue: boxes move, wrong words come back tomorrow.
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
    };
}

globalThis.window = { localStorage: makeStorage() };

const r = await import('/tmp/meshmesh-review.mjs');
const now = new Date('2026-01-10T09:00:00.000Z');
const day = (n) => new Date(now.getTime() + n * 86400000);

test('a new word is due at once and sits in box 0', () => {
    const c = r.newCard('a1-w-x', now);
    assert.equal(c.box, 0);
    assert.equal(Date.parse(c.due), now.getTime());
    assert.equal(c.correct, 0);
    assert.equal(c.wrong, 0);
});

test('a right answer moves the word up and pushes it a day out', () => {
    const c = r.grade(r.newCard('a1-w-x', now), true, now);
    assert.equal(c.box, 1);
    assert.equal(c.correct, 1);
    assert.equal(Date.parse(c.due), day(1).getTime());
});

test('a wrong answer sends the word back to the first box and tomorrow', () => {
    let c = r.newCard('a1-w-x', now);
    for (let i = 0; i < 4; i += 1) c = r.grade(c, true, now);
    assert.equal(c.box, 4);
    const back = r.grade(c, false, now);
    assert.equal(back.box, 1);
    assert.equal(back.wrong, 1);
    assert.equal(Date.parse(back.due), day(1).getTime());
});

test('the box never goes past the last interval', () => {
    let c = r.newCard('a1-w-x', now);
    for (let i = 0; i < 20; i += 1) c = r.grade(c, true, now);
    assert.equal(c.box, r.MAX_BOX);
    assert.equal(Date.parse(c.due), day(r.INTERVALS_DAYS[r.MAX_BOX]).getTime());
});

test('only words whose due date has passed are counted', () => {
    const cards = [r.grade(r.newCard('a', now), true, now), r.newCard('b', now)];
    assert.equal(r.dueCount(cards, now), 1);
    assert.equal(r.dueCount(cards, day(1)), 2);
    assert.deepEqual(r.dueCards(cards, now).map((c) => c.id), ['b']);
});

test('a session takes due words first, then fills with unseen words from the level', () => {
    const state = { schema: 1, cards: [r.newCard('due-1', now)] };
    const vocab = [
        { id: 'due-1', level: 'A1' },
        { id: 'a1-1', level: 'A1' },
        { id: 'a1-2', level: 'A1' },
        { id: 'b2-1', level: 'B2' },
    ];
    const s = r.startSession(state, vocab, 'A1', now, 3);
    assert.equal(s.ids[0], 'due-1');
    assert.equal(s.ids.length, 3);
    assert.ok(s.ids.includes('a1-1') && s.ids.includes('a1-2'));
    assert.ok(!s.ids.includes('b2-1'));
    assert.equal(s.state.cards.length, 3);
});

test('a session never asks for the same word twice', () => {
    const state = { schema: 1, cards: [] };
    const vocab = [{ id: 'a1-1', level: 'A1' }, { id: 'a1-1', level: 'A1' }];
    const s = r.startSession(state, vocab, 'A1', now, 5);
    assert.deepEqual(s.ids, ['a1-1']);
});

test('recording a session result keeps the other cards untouched', () => {
    const state = { schema: 1, cards: [r.newCard('a', now), r.newCard('b', now)] };
    const after = r.record(state, 'a', true, now);
    const b = after.cards.find((c) => c.id === 'b');
    assert.equal(b.box, 0);
    assert.equal(after.cards.find((c) => c.id === 'a').box, 1);
});

test('the state survives a save and a reload, and rejects junk', () => {
    const state = { schema: 1, cards: [r.newCard('a', now)] };
    assert.equal(r.saveReview(state), true);
    assert.equal(r.loadReview().cards.length, 1);
    window.localStorage.setItem(r.REVIEW_KEY, '{"schema":1,"cards":[{"id":""}]}');
    assert.equal(r.loadReview().cards.length, 0);
});

test('nextDue reports the soonest future sighting only', () => {
    const cards = [r.grade(r.newCard('a', now), true, now)];
    assert.equal(Date.parse(r.nextDue(cards, now)), day(1).getTime());
    assert.equal(r.nextDue([], now), null);
});
