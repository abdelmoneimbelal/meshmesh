// Backup and restore, proven rather than described.
import test from 'node:test';
import assert from 'node:assert/strict';

function makeStorage() {
    const map = new Map();
    return { getItem: (k) => (map.has(k) ? map.get(k) : null), setItem: (k, v) => map.set(k, String(v)), removeItem: (k) => map.delete(k), key: (i) => Array.from(map.keys())[i] ?? null, get length() { return map.size; }, clear: () => map.clear() };
}
globalThis.window = { localStorage: makeStorage() };
const ls = window.localStorage;

const b = await import('/tmp/meshmesh-backup.mjs');

const profile = { schema: 1, id: 'local-1', displayName: 'منعم', avatar: 'ember', interfaceLanguage: 'ar', purposes: ['work'], skills: ['speaking'], cefrLevel: 'A2', dailyGoalMinutes: 15, soundEffects: true, reminders: false, reduceMotion: false, largeText: false, onboardingCompleted: true, createdAt: '2026-01-01T00:00:00.000Z', updatedAt: '2026-01-01T00:00:00.000Z' };
const rewards = { schema: 1, xp: 145, awarded: ['lesson:a1-u1-l1'], days: { '2027-03-01': { day: '2027-03-01', xp: 20, lesson: 1, review: 0, listening: 0, grammar: 0, reading: 0, writing: 0, conversation: 0 } }, streak: { current: 2, longest: 4, lastActive: '2027-03-01' }, achievements: { 'first-lesson': '2027-03-01' }, challenges: null };
const lessons = { schema: 1, done: { 'a1-u1-l1': '2027-03-01' } };

function seedDevice() {
    ls.setItem('meshmesh:profile.v1', JSON.stringify(profile));
    ls.setItem('meshmesh:rewards.v1', JSON.stringify(rewards));
    ls.setItem('meshmesh:lessons.v1', JSON.stringify(lessons));
    ls.setItem('meshmesh:lang.v1', JSON.stringify('ar'));
}

function wipe() {
    ls.clear();
}

test('an export is a real file with a format, a version and a checksum', () => {
    wipe();
    seedDevice();
    const out = b.exportBackup(new Date('2027-03-02T10:00:00.000Z'), '11.0');
    const parsed = JSON.parse(out.json);
    assert.equal(parsed.format, 'meshmesh-backup');
    assert.equal(parsed.version, 1);
    assert.equal(parsed.createdAt, '2027-03-02T10:00:00.000Z');
    assert.match(parsed.checksum, /^[0-9a-f]{16}$/);
    assert.ok(out.keys.includes('meshmesh:profile.v1'));
    assert.ok(out.keys.includes('meshmesh:rewards.v1'));
    assert.ok(out.bytes > 200);
    const seen = b.inspectBackup(out.json);
    assert.equal(seen.ok, true);
    assert.equal(seen.problem, 'ok');
    assert.equal(seen.version, 1);
    assert.ok(seen.summary.some((row) => row.key === 'meshmesh:rewards.v1'));
});

test('restoring into a fresh device brings the progress back', () => {
    wipe();
    seedDevice();
    const json = b.exportBackup(new Date(), '11.0').json;
    wipe();
    assert.equal(ls.getItem('meshmesh:profile.v1'), null);
    const result = b.restoreBackup(json);
    assert.equal(result.ok, true);
    assert.equal(JSON.parse(ls.getItem('meshmesh:profile.v1')).displayName, 'منعم');
    assert.equal(JSON.parse(ls.getItem('meshmesh:rewards.v1')).xp, 145);
    assert.equal(JSON.parse(ls.getItem('meshmesh:lessons.v1')).done['a1-u1-l1'], '2027-03-01');
});

test('a file cut short is refused and nothing is written', () => {
    wipe();
    seedDevice();
    const json = b.exportBackup(new Date(), '11.0').json;
    const broken = json.slice(0, Math.floor(json.length / 2));
    const seen = b.inspectBackup(broken);
    assert.equal(seen.ok, false);
    assert.equal(seen.problem, 'not-json');
    wipe();
    const result = b.restoreBackup(broken);
    assert.equal(result.ok, false);
    assert.deepEqual(result.written, []);
    assert.equal(ls.length, 0, 'a refused file leaves the device untouched');
});

test('a file that is not a backup is refused', () => {
    const seen = b.inspectBackup(JSON.stringify({ hello: 'world' }));
    assert.equal(seen.problem, 'not-a-backup');
    assert.equal(b.restoreBackup(JSON.stringify({ hello: 'world' })).ok, false);
});

test('a newer backup is refused with a clear reason', () => {
    const newer = JSON.stringify({ format: 'meshmesh-backup', version: 99, createdAt: '2028-01-01T00:00:00.000Z', checksum: 'x', data: {} });
    const seen = b.inspectBackup(newer);
    assert.equal(seen.problem, 'newer-version');
    assert.equal(seen.version, 99);
    assert.equal(b.restoreBackup(newer).ok, false);
});

test('an edited file fails its checksum', () => {
    wipe();
    seedDevice();
    const parsed = JSON.parse(b.exportBackup(new Date(), '11.0').json);
    parsed.data['meshmesh:rewards.v1'].xp = 999999;
    const seen = b.inspectBackup(JSON.stringify(parsed));
    assert.equal(seen.problem, 'checksum');
    assert.equal(b.restoreBackup(JSON.stringify(parsed)).ok, false);
});

test('a value that fails its own validator stops the whole restore', () => {
    wipe();
    seedDevice();
    const parsed = JSON.parse(b.exportBackup(new Date(), '11.0').json);
    parsed.data['meshmesh:rewards.v1'].xp = 'lots';
    parsed.checksum = b.checksum(JSON.stringify(parsed.data));
    const seen = b.inspectBackup(JSON.stringify(parsed));
    assert.equal(seen.ok, false);
    assert.equal(seen.problem, 'bad-row');
    assert.deepEqual(seen.badKeys, ['meshmesh:rewards.v1']);
    wipe();
    const result = b.restoreBackup(JSON.stringify(parsed));
    assert.equal(result.ok, false);
    assert.equal(ls.length, 0, 'one bad row refuses the file instead of half restoring it');
});

test('keys the app does not know are ignored, not written', () => {
    wipe();
    seedDevice();
    const parsed = JSON.parse(b.exportBackup(new Date(), '11.0').json);
    parsed.data['something:else.v1'] = { nope: true };
    parsed.checksum = b.checksum(JSON.stringify(parsed.data));
    const seen = b.inspectBackup(JSON.stringify(parsed));
    assert.equal(seen.ok, true);
    assert.ok(!seen.keys.includes('something:else.v1'));
    const result = b.restoreBackup(JSON.stringify(parsed));
    assert.equal(result.ok, true);
    assert.equal(ls.getItem('something:else.v1'), null);
});

test('restoring replaces what was there', () => {
    wipe();
    seedDevice();
    const json = b.exportBackup(new Date(), '11.0').json;
    ls.setItem('meshmesh:profile.v1', JSON.stringify({ ...profile, displayName: 'حد تاني' }));
    assert.equal(JSON.parse(ls.getItem('meshmesh:profile.v1')).displayName, 'حد تاني');
    assert.equal(b.restoreBackup(json).ok, true);
    assert.equal(JSON.parse(ls.getItem('meshmesh:profile.v1')).displayName, 'منعم');
});

test('an empty device has nothing to back up, and says so', () => {
    wipe();
    const out = b.exportBackup(new Date(), '11.0');
    assert.deepEqual(out.keys, []);
    const seen = b.inspectBackup(out.json);
    assert.equal(seen.ok, false);
    assert.equal(seen.problem, 'no-data');
    assert.deepEqual(b.contentsSummary(), []);
});
