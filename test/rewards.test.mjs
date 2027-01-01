// XP, streaks, achievements and challenges: no double pay, no broken dates.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';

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

const r = await import('/tmp/meshmesh-rewards.mjs');
const srs = await import('/tmp/meshmesh-srs.mjs');
const ach = await import('/tmp/meshmesh-achievements.mjs');
const ch = await import('/tmp/meshmesh-challenges.mjs');

const at = (y, m, d, h = 10) => new Date(y, m - 1, d, h, 0, 0);

test('a completed lesson pays once, and a replay pays nothing', () => {
    let state = r.emptyRewards();
    const first = r.award(state, 'lesson', 'a1-u1-l1', at(2027, 3, 1));
    state = first.state;
    assert.equal(first.xp, r.XP_RULES.lesson.xp);
    assert.equal(first.duplicate, false);
    const second = r.award(state, 'lesson', 'a1-u1-l1', at(2027, 3, 1));
    assert.equal(second.xp, 0);
    assert.equal(second.duplicate, true);
    assert.equal(second.state.xp, state.xp);
    assert.equal(second.state.days['2027-03-01'].lesson, 1);
});

test('a lesson pays once ever, not once a day', () => {
    let state = r.emptyRewards();
    state = r.award(state, 'lesson', 'a1-u1-l1', at(2027, 3, 1)).state;
    const later = r.award(state, 'lesson', 'a1-u1-l1', at(2027, 3, 5));
    assert.equal(later.xp, 0);
    assert.equal(later.duplicate, true);
});

test('a review pays once per word per day and again the next day', () => {
    let state = r.emptyRewards();
    state = r.award(state, 'review', 'a1-w-name', at(2027, 3, 1)).state;
    const again = r.award(state, 'review', 'a1-w-name', at(2027, 3, 1, 21));
    assert.equal(again.xp, 0);
    const nextDay = r.award(state, 'review', 'a1-w-name', at(2027, 3, 2));
    assert.equal(nextDay.xp, r.XP_RULES.review.xp);
});

test('a streak grows on consecutive days, holds on the same day, and starts again after a gap', () => {
    let state = r.emptyRewards();
    state = r.award(state, 'review', 'w1', at(2027, 3, 1)).state;
    assert.equal(state.streak.current, 1);
    state = r.award(state, 'review', 'w2', at(2027, 3, 1, 22)).state;
    assert.equal(state.streak.current, 1, 'a second activity on the same day does not add a day');
    state = r.award(state, 'review', 'w3', at(2027, 3, 2)).state;
    assert.equal(state.streak.current, 2);
    state = r.award(state, 'review', 'w4', at(2027, 3, 3)).state;
    assert.equal(state.streak.current, 3);
    assert.equal(state.streak.longest, 3);
    state = r.award(state, 'review', 'w5', at(2027, 3, 6)).state;
    assert.equal(state.streak.current, 1, 'a gap starts the streak again at one');
    assert.equal(state.streak.longest, 3, 'the longest streak is kept');
});

test('a duplicate activity does not move the streak', () => {
    let state = r.emptyRewards();
    state = r.award(state, 'lesson', 'l1', at(2027, 3, 1)).state;
    const dup = r.award(state, 'lesson', 'l1', at(2027, 3, 2));
    assert.equal(dup.streakChanged, false);
    assert.equal(dup.state.streak.lastActive, '2027-03-01');
});

test('the streak survives the Cairo daylight-saving change in both directions', () => {
    const run = (tz, script) => {
        const out = spawnSync(process.execPath, ['-e', script], { env: { ...process.env, TZ: tz }, encoding: 'utf8' });
        assert.equal(out.status, 0, out.stderr);
        return out.stdout.trim();
    };
    const script = `
        const { dateKey, addDays, daysBetween } = await import('/tmp/meshmesh-srs.mjs');
        const spring = [dateKey(new Date(2027, 3, 29, 23, 30)), dateKey(new Date(2027, 3, 30, 0, 30)), addDays('2027-04-29', 1), daysBetween('2027-04-29', '2027-04-30')];
        const autumn = [dateKey(new Date(2027, 9, 28, 23, 30)), dateKey(new Date(2027, 9, 29, 0, 30)), addDays('2027-10-28', 1), daysBetween('2027-10-28', '2027-10-29')];
        console.log(JSON.stringify({ spring, autumn }));
    `;
    const cairo = JSON.parse(run('Africa/Cairo', script));
    const utc = JSON.parse(run('UTC', script));
    assert.deepEqual(cairo.spring, ['2027-04-29', '2027-04-30', '2027-04-30', 1]);
    assert.deepEqual(cairo.autumn, ['2027-10-28', '2027-10-29', '2027-10-29', 1]);
    assert.deepEqual(cairo, utc, 'the calendar keys do not depend on the device timezone');
});

test('a streak built across the DST boundary counts every day', () => {
    const { nextStreak } = r;
    let streak = { current: 0, longest: 0, lastActive: null };
    for (const day of ['2027-04-28', '2027-04-29', '2027-04-30', '2027-05-01']) streak = nextStreak(streak, day);
    assert.equal(streak.current, 4);
    for (const day of ['2027-10-27', '2027-10-28', '2027-10-29']) streak = nextStreak(streak, day);
    assert.equal(streak.current, 3, 'the summer gap restarts the streak; the October DST change does not break it');
    let autumn = { current: 0, longest: 0, lastActive: null };
    for (const day of ['2027-10-27', '2027-10-28', '2027-10-29', '2027-10-30']) autumn = nextStreak(autumn, day);
    assert.equal(autumn.current, 4);
});

test('an achievement unlocks once and keeps its date', () => {
    let state = r.emptyRewards();
    const first = r.unlock(state, 'first-lesson', '2027-03-01');
    assert.equal(first.unlocked, true);
    state = first.state;
    const again = r.unlock(state, 'second-lesson', '2027-03-02');
    const twice = r.unlock(again.state, 'first-lesson', '2027-03-09');
    assert.equal(twice.unlocked, false);
    assert.equal(twice.state.achievements['first-lesson'], '2027-03-01');
});

test('achievement conditions are real thresholds', () => {
    const base = { lessons: 0, reviews: 0, listening: 0, grammar: 0, reading: 0, writing: 0, conversation: 0, daysActive: 0, streakCurrent: 0, streakLongest: 0, unitsCompleted: 0, levelsCompleted: 0, xp: 0 };
    assert.deepEqual(ach.earned(base), []);
    assert.ok(ach.earned({ ...base, lessons: 1 }).includes('first-lesson'));
    assert.ok(!ach.earned({ ...base, streakLongest: 2 }).includes('streak-3'));
    assert.ok(ach.earned({ ...base, streakLongest: 3 }).includes('streak-3'));
    assert.ok(ach.earned({ ...base, streakLongest: 7 }).includes('streak-7'));
    assert.ok(ach.earned({ ...base, unitsCompleted: 1 }).includes('first-unit'));
    assert.ok(ach.earned({ ...base, levelsCompleted: 1 }).includes('first-level'));
    assert.ok(ach.earned({ ...base, reading: 3 }).includes('reader-3'));
    assert.ok(ach.earned({ ...base, writing: 3 }).includes('writer-3'));
    assert.ok(ach.earned({ ...base, listening: 5 }).includes('listener-5'));
    assert.ok(ach.earned({ ...base, daysActive: 10 }).includes('consistent-10'));
});

test('every achievement has the parts the spec asks for, and unique ids', () => {
    const ids = new Set();
    for (const a of ach.ACHIEVEMENTS) {
        assert.ok(!ids.has(a.id), `duplicate achievement id ${a.id}`);
        ids.add(a.id);
        assert.ok(a.title.ar && a.title.en);
        assert.ok(a.description.ar && a.description.en);
        assert.ok(a.icon);
        const p = a.progress({ lessons: 1, reviews: 1, listening: 1, grammar: 1, reading: 1, writing: 1, conversation: 1, daysActive: 1, streakCurrent: 1, streakLongest: 1, unitsCompleted: 1, levelsCompleted: 1, xp: 0 });
        assert.ok(p.target > 0 && p.now >= 0);
    }
});

test('daily challenges are stable for a date and differ across dates', () => {
    const a = ch.challengesFor('2027-03-01');
    const b = ch.challengesFor('2027-03-01');
    assert.deepEqual(a.map((c) => c.id), b.map((c) => c.id));
    assert.equal(a.length, 3);
    assert.equal(new Set(a.map((c) => c.id)).size, 3);
    const other = ch.challengesFor('2027-03-02').map((c) => c.id);
    assert.notDeepEqual(a.map((c) => c.id), other);
});

test('challenge progress is capped at the target and marks completion', () => {
    const day = '2027-03-01';
    const picks = ch.challengesFor(day);
    const counts = { day, xp: 0, lesson: 99, review: 99, listening: 99, grammar: 99, reading: 99, writing: 99, conversation: 99 };
    const rows = ch.progressFor(day, counts);
    assert.equal(rows.length, picks.length);
    for (const row of rows) {
        assert.equal(row.progress, row.target);
        assert.equal(row.done, true);
    }
    const empty = ch.progressFor(day, { day, xp: 0, lesson: 0, review: 0, listening: 0, grammar: 0, reading: 0, writing: 0, conversation: 0 });
    assert.ok(empty.every((row) => row.progress === 0 && !row.done));
});

test('a challenge pays once per day even if it is claimed twice', () => {
    let state = r.emptyRewards();
    const first = r.award(state, 'challenge', 'two-lessons', at(2027, 3, 1));
    assert.equal(first.xp, r.XP_RULES.challenge.xp);
    const again = r.award(first.state, 'challenge', 'two-lessons', at(2027, 3, 1, 20));
    assert.equal(again.xp, 0);
});

test('rewards persist, and corrupt data is set aside', () => {
    let state = r.emptyRewards();
    state = r.award(state, 'lesson', 'l1', at(2027, 3, 1)).state;
    state = r.unlock(state, 'first-lesson', '2027-03-01').state;
    assert.equal(r.saveRewards(state), true);
    const loaded = r.loadRewards();
    assert.equal(loaded.xp, 20);
    assert.equal(loaded.achievements['first-lesson'], '2027-03-01');
    assert.equal(loaded.awarded.length, 1);
    window.localStorage.setItem(r.REWARDS_KEY, '{"schema":1,"xp":"lots"}');
    assert.equal(r.loadRewards().xp, 0);
});

test('the snapshot counts what actually happened', () => {
    let state = r.emptyRewards();
    state = r.award(state, 'lesson', 'l1', at(2027, 3, 1)).state;
    state = r.award(state, 'review', 'w1', at(2027, 3, 1)).state;
    state = r.award(state, 'review', 'w2', at(2027, 3, 2)).state;
    const snap = r.snapshotOf(state, { unitsCompleted: 0, levelsCompleted: 0 });
    assert.equal(snap.lessons, 1);
    assert.equal(snap.reviews, 2);
    assert.equal(snap.daysActive, 2);
    assert.equal(snap.streakCurrent, 2);
    assert.equal(snap.xp, 20 + 5 + 5);
});

test('the calendar helpers agree with each other', () => {
    assert.equal(srs.addDays('2027-12-31', 1), '2028-01-01');
    assert.equal(srs.daysBetween('2028-02-28', '2028-03-01'), 2, '2028 is a leap year');
    assert.equal(srs.daysBetween('2027-02-28', '2027-03-01'), 1);
});

// ---- lessons, and the one path every screen uses to report an activity ----
const lessonsStore = await import('/tmp/meshmesh-lessons.mjs');
const earnMod = await import('/tmp/meshmesh-earn.mjs');

function resetAll() {
    for (const key of [r.REWARDS_KEY, lessonsStore.LESSONS_KEY]) window.localStorage.removeItem(key);
}

test('a finished lesson is recorded once and paid once', () => {
    resetAll();
    const first = earnMod.earnLesson('a1-u1-l1', at(2027, 3, 1));
    assert.equal(first.xp, r.XP_RULES.lesson.xp);
    assert.equal(first.alreadyDone, false);
    assert.deepEqual(first.unlocked, ['first-lesson']);
    const again = earnMod.earnLesson('a1-u1-l1', at(2027, 3, 1, 18));
    assert.equal(again.xp, 0);
    assert.equal(again.alreadyDone, true);
    assert.deepEqual(again.unlocked, []);
    assert.equal(lessonsStore.loadLessons().done['a1-u1-l1'], '2027-03-01');
    assert.equal(r.loadRewards().xp, r.XP_RULES.lesson.xp);
});

test('an activity reported twice through the screen path pays once', () => {
    resetAll();
    const first = earnMod.earn('grammar', 'present-simple', at(2027, 3, 1));
    const second = earnMod.earn('grammar', 'present-simple', at(2027, 3, 1, 15));
    assert.equal(first.xp, r.XP_RULES.grammar.xp);
    assert.equal(second.xp, 0);
    assert.equal(second.duplicate, true);
    assert.equal(r.loadRewards().xp, r.XP_RULES.grammar.xp);
});

test('a unit and a level count only when every lesson in them is finished', () => {
    const levels = [{ units: [{ lessonIds: ['a', 'b'] }, { lessonIds: ['c'] }] }];
    let state = lessonsStore.emptyLessons();
    assert.equal(lessonsStore.unitsCompleted(state, levels), 0);
    state = lessonsStore.completeLesson(state, 'a', '2027-03-01').state;
    assert.equal(lessonsStore.unitsCompleted(state, levels), 0);
    state = lessonsStore.completeLesson(state, 'b', '2027-03-01').state;
    assert.equal(lessonsStore.unitsCompleted(state, levels), 1);
    assert.equal(lessonsStore.levelsCompleted(state, levels), 0);
    state = lessonsStore.completeLesson(state, 'c', '2027-03-02').state;
    assert.equal(lessonsStore.levelsCompleted(state, levels), 1);
});

test('a challenge pays the day it is met, once', () => {
    const day = '2027-03-01';
    const picks = ch.challengesFor(day).map((c) => c.id);
    const state = r.emptyRewards();
    state.days[day] = { ...r.todayCounts(state, day), lesson: 9, review: 20, listening: 9, grammar: 9, reading: 9, writing: 9, conversation: 9 };
    const first = earnMod.settleChallenges(state, day);
    assert.equal(first.settled.length, picks.length, 'every met challenge pays');
    assert.equal(first.xp, picks.length * r.XP_RULES.challenge.xp);
    const again = earnMod.settleChallenges(first.state, day);
    assert.equal(again.xp, 0);
    assert.equal(again.settled.length, 0);
    const tomorrow = earnMod.settleChallenges(first.state, '2027-03-02');
    assert.equal(tomorrow.settled.length, 0, 'yesterday’s counters do not pay today');
});

test('the rewards view reports what is really stored', () => {
    resetAll();
    earnMod.earnLesson('a1-u1-l1', at(2027, 3, 1));
    earnMod.earn('review', 'a1-w-name', at(2027, 3, 1));
    const view = earnMod.rewardsView(at(2027, 3, 1, 20));
    assert.equal(view.snapshot.xp, r.XP_RULES.lesson.xp + r.XP_RULES.review.xp);
    assert.equal(view.lessonsDone, 1);
    assert.equal(view.challenges.length, 3);
    assert.ok(view.achievements.find((a) => a.id === 'first-lesson').unlockedOn === '2027-03-01');
    assert.ok(view.achievements.find((a) => a.id === 'streak-30').unlockedOn === null);
});

test('a corrupt lesson store is set aside instead of crashing', () => {
    window.localStorage.setItem(lessonsStore.LESSONS_KEY, '{"schema":1,"done":{"a":5}}');
    assert.equal(lessonsStore.loadLessons().done.a, undefined);
});
