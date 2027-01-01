// The daily reminder: a local wall-clock time that survives DST and a timezone move.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';

function makeStorage() {
    const map = new Map();
    return { getItem: (k) => (map.has(k) ? map.get(k) : null), setItem: (k, v) => map.set(k, String(v)), removeItem: (k) => map.delete(k), key: (i) => Array.from(map.keys())[i] ?? null, get length() { return map.size; } };
}
globalThis.window = { localStorage: makeStorage() };

const r = await import('/tmp/meshmesh-reminder.mjs');

test('the next occurrence is today if the time has not passed, tomorrow if it has', () => {
    const now = new Date(2027, 2, 10, 18, 0, 0);
    const today = r.nextOccurrence(now, 19, 30);
    assert.equal(today.getDate(), 10);
    assert.equal(today.getHours(), 19);
    assert.equal(today.getMinutes(), 30);

    const later = new Date(2027, 2, 10, 20, 0, 0);
    const tomorrow = r.nextOccurrence(later, 19, 30);
    assert.equal(tomorrow.getDate(), 11);
    assert.equal(tomorrow.getHours(), 19);
});

test('a reminder set for right now waits for tomorrow', () => {
    const now = new Date(2027, 2, 10, 19, 30, 0);
    const next = r.nextOccurrence(now, 19, 30);
    assert.equal(next.getDate(), 11);
});

test('minutes until the next fire is never negative', () => {
    const now = new Date(2027, 2, 10, 19, 0, 0);
    assert.equal(r.minutesUntil(now, 19, 30), 30);
    assert.equal(r.minutesUntil(now, 19, 0), 1440);
    assert.ok(r.minutesUntil(now, 18, 0) >= 0);
});

test('the clock string round trips', () => {
    assert.equal(r.clockOf(9, 5), '09:05');
    assert.deepEqual(r.parseClock('09:05'), { hour: 9, minute: 5 });
    assert.deepEqual(r.parseClock('19:30'), { hour: 19, minute: 30 });
    assert.equal(r.parseClock('24:00'), null);
    assert.equal(r.parseClock('9'), null);
    assert.equal(r.parseClock('nope'), null);
});

test('the reminder lands on the chosen wall-clock time across both Cairo DST changes', () => {
    const script = `
        const { nextOccurrence } = await import('/tmp/meshmesh-reminder.mjs');
        const out = {};
        // The night before the April change, the change itself, and the October one.
        for (const [label, y, m, d, hh, mm] of [
            ['springEve', 2027, 3, 29, 19, 0],
            ['springDay', 2027, 3, 30, 19, 0],
            ['autumnEve', 2027, 9, 27, 19, 0],
            ['autumnDay', 2027, 9, 28, 19, 0]
        ]) {
            const n = nextOccurrence(new Date(y, m, d, hh, mm, 0), 19, 30);
            out[label] = [n.getHours(), n.getMinutes(), n.getDate()];
        }
        console.log(JSON.stringify(out));
    `;
    const run = (tz) => {
        const res = spawnSync(process.execPath, ['-e', script], { env: { ...process.env, TZ: tz }, encoding: 'utf8' });
        assert.equal(res.status, 0, res.stderr);
        return JSON.parse(res.stdout.trim());
    };
    const cairo = run('Africa/Cairo');
    for (const key of Object.keys(cairo)) {
        assert.deepEqual(cairo[key].slice(0, 2), [19, 30], `${key} is not 19:30 in Cairo`);
    }
    const utc = run('UTC');
    for (const key of Object.keys(utc)) {
        assert.deepEqual(utc[key].slice(0, 2), [19, 30], `${key} is not 19:30 under another device timezone`);
    }
});

test('a timezone move keeps the wall-clock time, not the instant', () => {
    const script = `
        const { nextOccurrence } = await import('/tmp/meshmesh-reminder.mjs');
        const n = nextOccurrence(new Date(2027, 5, 10, 8, 0, 0), 19, 30);
        console.log(JSON.stringify([n.getHours(), n.getMinutes()]));
    `;
    for (const tz of ['Africa/Cairo', 'Europe/London', 'Asia/Tokyo', 'America/New_York']) {
        const res = spawnSync(process.execPath, ['-e', script], { env: { ...process.env, TZ: tz }, encoding: 'utf8' });
        assert.equal(res.status, 0, res.stderr);
        assert.deepEqual(JSON.parse(res.stdout.trim()), [19, 30], tz);
    }
});

test('the notification says something true, and never invents a number', () => {
    const due = r.reminderText({ streak: 4, dueWords: 12 });
    assert.match(due.body.ar, /12/);
    assert.match(due.body.en, /12 words/);

    const streak = r.reminderText({ streak: 4, dueWords: 0 });
    assert.match(streak.body.ar, /4/);
    assert.match(streak.body.en, /4 days/);

    const one = r.reminderText({ streak: 1, dueWords: 0 });
    assert.match(one.body.en, /One day/);

    const empty = r.reminderText({ streak: 0, dueWords: 0 });
    assert.ok(!/\d/.test(empty.body.ar), 'nothing recorded means no number in Arabic');
    assert.ok(!/\d/.test(empty.body.en), 'nothing recorded means no number in English');
    assert.match(empty.body.en, /Five minutes/);
});

test('the reminder state persists and corrupt data is set aside', () => {
    const state = { ...r.emptyReminder(), enabled: true, hour: 7, minute: 5 };
    assert.equal(r.saveReminder(state), true);
    assert.deepEqual(r.loadReminder(), state);
    window.localStorage.setItem(r.REMINDER_KEY, '{"schema":1,"enabled":true,"hour":99,"minute":0}');
    assert.deepEqual(r.loadReminder(), r.emptyReminder());
});

test('the default is an evening reminder', () => {
    const d = r.emptyReminder();
    assert.equal(d.enabled, false);
    assert.equal(d.hour, 19);
    assert.equal(d.minute, 30);
});
