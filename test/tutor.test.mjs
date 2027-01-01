// The conversation engine: what it checks, what it refuses to pretend.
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

const engine = await import('/tmp/meshmesh-tutor-engine.mjs');
const store = await import('/tmp/meshmesh-tutor-store.mjs');
const { SCENARIOS } = await import('/tmp/meshmesh-scenarios.mjs');
const providers = await import('/tmp/meshmesh-tutor-providers.mjs');

const step = {
    id: 's1',
    character: 'Hi!',
    task: { ar: 'قول اسمك', en: 'say your name' },
    expected: [
        { label: { ar: 'ذكر الاسم', en: 'state your name' }, any: ['my name is', 'i am'] },
        { label: { ar: 'سؤال متبادل', en: 'ask back' }, any: ['and you', 'what about you'] },
    ],
    requiredWords: ['name'],
    pattern: { label: { ar: 'مضارع بسيط', en: 'present simple' }, regex: '\\b(am|is)\\b' },
    suggestions: ['My name is Omar. And you?'],
};

test('a full answer matches every move and reports a full score', () => {
    const f = engine.evaluate(step, 'My name is Omar. And you?');
    assert.deepEqual(f.matched, ['state your name', 'ask back']);
    assert.deepEqual(f.missing, []);
    assert.equal(f.requiredMissing.length, 0);
    assert.equal(f.patternOk, true);
    assert.equal(f.score, 1);
});

test('punctuation and case do not change the result', () => {
    const f = engine.evaluate(step, '  my NAME is omar... and YOU?  ');
    assert.equal(f.score, 1);
});

test('a missing move is named, not guessed at', () => {
    const f = engine.evaluate(step, 'My name is Omar.');
    assert.deepEqual(f.matched, ['state your name']);
    assert.deepEqual(f.missing, ['ask back']);
    assert.ok(f.score < 1);
    assert.ok(f.notes.some((n) => n.en.includes('Missing')));
});

test('a required word that is absent is reported separately', () => {
    const f = engine.evaluate(step, 'I am Omar and you?');
    assert.deepEqual(f.requiredMissing, ['name']);
});

test('a declared grammar pattern is tested with a real expression', () => {
    const ok = engine.evaluate(step, 'My name is Omar and you?');
    assert.equal(ok.patternOk, true);
    const bad = engine.evaluate({ ...step, pattern: { label: { ar: 'ماضٍ', en: 'past' }, regex: '\\bwent\\b' } }, 'My name is Omar and you?');
    assert.equal(bad.patternOk, false);
});

test('an answer in Arabic is not scored as if it were English', () => {
    const f = engine.evaluate(step, 'اسمي عمر');
    assert.equal(f.score, 0);
    assert.ok(f.notes[0].en.includes('Arabic'));
});

test('an empty answer checks nothing and says so', () => {
    const f = engine.evaluate(step, '   ');
    assert.equal(f.score, 0);
    assert.ok(f.notes[0].en.includes('no answer'));
});

test('a dimension the step does not declare gets no comment', () => {
    const bare = { ...step, pattern: undefined, requiredWords: undefined };
    const f = engine.evaluate(bare, 'My name is Omar.');
    assert.equal(f.patternOk, null);
    assert.deepEqual(f.requiredMissing, []);
    assert.ok(!f.notes.some((n) => n.en.includes('pattern')));
});

test('every scenario has the parts the spec asks for', () => {
    assert.ok(SCENARIOS.length >= 8);
    const ids = new Set();
    for (const s of SCENARIOS) {
        assert.ok(!ids.has(s.id), `duplicate scenario id ${s.id}`);
        ids.add(s.id);
        assert.ok(s.objective.ar && s.objective.en);
        assert.ok(['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].includes(s.level));
        assert.ok(s.character.name && s.character.role.ar);
        assert.ok(s.learnerRole.ar);
        assert.ok(s.steps.length >= 3, `${s.id} has too few steps`);
        assert.ok(s.closing.ar);
        for (const st of s.steps) {
            assert.ok(st.character.trim(), `${s.id}/${st.id} has no character line`);
            assert.ok(st.task.ar && st.task.en);
            assert.ok(st.expected.length > 0, `${s.id}/${st.id} expects nothing`);
            for (const e of st.expected) assert.ok(e.any.length > 0);
            assert.ok(st.suggestions.length > 0, `${s.id}/${st.id} has no suggestions`);
        }
    }
});

test('a suggestion for a step passes that step', () => {
    for (const s of SCENARIOS) {
        for (const st of s.steps) {
            for (const suggestion of st.suggestions) {
                const f = engine.evaluate(st, suggestion);
                assert.ok(f.score >= 0.5, `${s.id}/${st.id}: the suggestion "${suggestion}" only scores ${f.score}`);
            }
        }
    }
});

test('exactly one provider is available and it does no networking', () => {
    const available = providers.PROVIDERS.filter((p) => p.available);
    assert.equal(available.length, 1);
    assert.equal(available[0].kind, 'offline-scenario');
    assert.equal(providers.ACTIVE_PROVIDER.kind, 'offline-scenario');
    for (const p of providers.PROVIDERS) assert.ok(p.reason.ar && p.reason.en);
});

test('the provider checks through the same engine the tests use', () => {
    const f = providers.ACTIVE_PROVIDER.check(step, 'My name is Omar. And you?');
    assert.equal(f.score, 1);
    assert.equal(providers.ACTIVE_PROVIDER.scenarios().length, SCENARIOS.length);
});

test('a session keeps its turns and completes on the last step', () => {
    let state = store.emptyTutor();
    const started = store.startSession(state, 'meet-someone', '2027-01-01T10:00:00.000Z');
    state = started.state;
    const id = started.session.id;
    assert.equal(store.openSession(state, 'meet-someone').id, id);
    state = store.addTurns(state, id, [{ role: 'learner', text: 'My name is Omar', at: '2027-01-01T10:01:00.000Z' }], 1, '2027-01-01T10:01:00.000Z', false);
    assert.equal(store.findSession(state, id).answered, 1);
    assert.equal(store.findSession(state, id).completedAt, null);
    state = store.addTurns(state, id, [], 4, '2027-01-01T10:05:00.000Z', true);
    assert.ok(store.findSession(state, id).completedAt);
    assert.equal(store.completedSessions(state).length, 1);
    assert.equal(store.openSession(state, 'meet-someone'), null);
});

test('restart opens a new session and keeps the old one', () => {
    let state = store.emptyTutor();
    const first = store.startSession(state, 'order-food', '2027-01-01T10:00:00.000Z');
    state = store.addTurns(first.state, first.session.id, [], 4, '2027-01-01T10:09:00.000Z', true);
    const again = store.restart(state, 'order-food', '2027-01-02T09:00:00.000Z');
    assert.notEqual(again.session.id, first.session.id);
    assert.equal(store.history(again.state).length, 2);
    assert.equal(store.openSession(again.state, 'order-food').id, again.session.id);
});

test('history survives a save and a reload, and can be deleted', () => {
    let state = store.emptyTutor();
    const s = store.startSession(state, 'shopping', '2027-01-01T10:00:00.000Z');
    state = s.state;
    assert.equal(store.saveTutor(state), true);
    assert.equal(store.loadTutor().sessions.length, 1);
    const deleted = store.deleteSession(store.loadTutor(), s.session.id);
    assert.equal(deleted.sessions.length, 0);
    assert.equal(store.saveTutor(deleted), true);
    assert.equal(store.deleteAll().sessions.length, 0);
    assert.equal(store.loadTutor().sessions.length, 0);
});

test('corrupt history is set aside rather than crashing', () => {
    window.localStorage.setItem(store.TUTOR_KEY, '{"schema":1,"sessions":[{"id":""}]}');
    assert.equal(store.loadTutor().sessions.length, 0);
});
