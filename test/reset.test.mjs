// Starting over must clear every store, must restore from a backup taken before
// it, and must be impossible to trigger without the typed word.
import test from 'node:test';
import assert from 'node:assert/strict';

const map = new Map();
globalThis.localStorage = {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k),
    key: (i) => Array.from(map.keys())[i] ?? null,
    get length() {
        return map.size;
    },
    clear: () => map.clear(),
};
globalThis.window = { localStorage: globalThis.localStorage };

const reset = await import('/tmp/meshmesh-reset.mjs');
const backup = await import('/tmp/meshmesh-backup.mjs');
const lessons = await import('/tmp/meshmesh-store.mjs');

const seed = () => {
    map.clear();
    localStorage.setItem('meshmesh:lessons.v1', JSON.stringify({ schema: 1, done: { 'a1-u1-l1': '2027-01-01' } }));
    localStorage.setItem('meshmesh:rewards.v1', JSON.stringify({ schema: 1, xp: 145, streak: { current: 4, longest: 9 } }));
    localStorage.setItem('meshmesh:review.v1', JSON.stringify({ schema: 1, wrong: {} }));
    localStorage.setItem('meshmesh:srs.v1', JSON.stringify({ schema: 1, items: {} }));
    localStorage.setItem('meshmesh:profile.v1', JSON.stringify({ schema: 1, displayName: 'منعم' }));
    localStorage.setItem('something-else', 'not ours');
};

test('the word is required: a stray call cannot wipe anything', () => {
    seed();
    const before = reset.storeKeys().length;
    assert.ok(before >= 5);
    for (const word of ['', ' ', 'مسح', 'erase', 'امسح!']) {
        const out = reset.resetAccount(word);
        assert.equal(out.ok, false, `"${word}" must not reset`);
        assert.equal(out.cleared.length, 0);
    }
    assert.equal(reset.storeKeys().length, before);
});

test('with the word, every store the app owns is gone and nothing else is touched', () => {
    seed();
    const out = reset.resetAccount('امسح');
    assert.equal(out.ok, true);
    assert.equal(out.cleared.length >= 5, true);
    assert.deepEqual(reset.storeKeys(), []);
    assert.deepEqual(out.left, []);
    assert.equal(localStorage.getItem('something-else'), 'not ours');
});

test('after the reset the app reports the first-run state, not leftovers', () => {
    seed();
    reset.resetAccount('امسح');
    const state = lessons.loadProfile();
    assert.equal(state.value, null, 'no profile survives the reset');
    assert.equal(state.reason, 'missing');
});

test('a backup taken before the reset brings the old state back', () => {
    map.clear();
    localStorage.setItem('meshmesh:attempts.v1', JSON.stringify([{ schema: 1, level: 'B1', correct: 13, total: 21, completedAt: '2027-01-01T09:00:00Z' }]));
    localStorage.setItem('meshmesh:lang.v1', 'ar');
    localStorage.setItem('meshmesh:theme.v1', 'dark');
    const out = backup.exportBackup(new Date('2027-01-02T10:00:00Z'), '13.7');
    assert.ok(out.keys.length >= 1);

    reset.resetAccount('امسح');
    assert.deepEqual(reset.storeKeys(), []);
    assert.equal(localStorage.getItem('meshmesh:attempts.v1'), null);

    const back = backup.restoreBackup(out.json);
    assert.equal(back.ok, true);
    assert.equal(JSON.parse(localStorage.getItem('meshmesh:attempts.v1')).length, 1);
});
