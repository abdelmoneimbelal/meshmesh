// Local persistence: first run, saving, corruption, drafts, validation.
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

const store = await import('/tmp/meshmesh-store.mjs');

const draft = {
    ...store.emptyDraft('ar'),
    step: 3,
    displayName: 'منعم',
    purposes: ['work'],
    skills: ['speaking'],
    cefrLevel: 'A2',
    dailyGoalMinutes: 15,
};

test('a first run is a first run, not an error', () => {
    storage._map.clear();
    const r = store.loadProfile();
    assert.equal(r.value, null);
    assert.equal(r.reason, 'missing');
    assert.equal(store.loadDraft().value, null);
});

test('a saved profile comes back intact', () => {
    storage._map.clear();
    const created = store.saveProfile(store.newProfile(draft));
    const back = store.loadProfile();
    assert.equal(back.reason, 'ok');
    assert.equal(back.value.displayName, 'منعم');
    assert.equal(back.value.dailyGoalMinutes, 15);
    assert.equal(back.value.cefrLevel, 'A2');
    assert.equal(back.value.onboardingCompleted, true);
    assert.equal(back.value.id, created.id);
});

test('saving again updates the same profile instead of making a new one', () => {
    const first = store.loadProfile().value;
    const updated = store.saveProfile({ ...first, displayName: 'منعم تاني', dailyGoalMinutes: 30 });
    const back = store.loadProfile().value;
    assert.equal(back.id, first.id);
    assert.equal(back.displayName, 'منعم تاني');
    assert.equal(back.dailyGoalMinutes, 30);
    assert.equal(back.createdAt, first.createdAt);
    assert.equal(updated.id, first.id);
});

test('a broken value is set aside, never used, never silently lost', () => {
    storage._map.clear();
    storage.setItem('meshmesh:profile.v1', '{"schema":1,"displayName":');
    const r = store.loadProfile();
    assert.equal(r.value, null);
    assert.equal(r.reason, 'corrupt');
    assert.equal(storage.getItem('meshmesh:profile.v1'), null);
    const brokenKey = Array.from(storage._map.keys()).find((k) => k.startsWith('meshmesh:profile.v1.broken.'));
    assert.ok(brokenKey, 'the broken payload is kept under a quarantine key');
    assert.ok(storage.getItem(brokenKey).startsWith('{"schema":1'));
});

test('a value from a future or unknown schema is treated as unreadable', () => {
    storage._map.clear();
    storage.setItem('meshmesh:profile.v1', JSON.stringify({ schema: 99, id: 'x', displayName: 'x', purposes: [], skills: [], dailyGoalMinutes: 10, onboardingCompleted: true }));
    const r = store.loadProfile();
    assert.equal(r.reason, 'corrupt');
    assert.equal(r.value, null);
});

test('an interrupted onboarding resumes at the step it stopped on', () => {
    storage._map.clear();
    store.saveDraft(draft);
    const resumed = store.loadDraft();
    assert.equal(resumed.value.step, 3);
    assert.equal(resumed.value.displayName, 'منعم');
    store.clearDraft();
    assert.equal(store.loadDraft().value, null);
});

test('finishing onboarding clears the draft and writes the profile', () => {
    storage._map.clear();
    store.saveDraft(draft);
    const created = store.saveProfile(store.newProfile(draft));
    store.clearDraft();
    assert.equal(store.loadDraft().value, null);
    assert.equal(store.loadProfile().value.id, created.id);
});

test('names are validated before anything is stored', () => {
    assert.equal(store.validName(''), false);
    assert.equal(store.validName('   '), false);
    assert.equal(store.validName('x'.repeat(31)), false);
    assert.equal(store.validName('منعم'), true);
    assert.equal(store.validName('x'.repeat(30)), true);
});
