// Analytics: every number comes from stored data, and an empty app says so.
import test from 'node:test';
import assert from 'node:assert/strict';

function makeStorage() {
    const map = new Map();
    return { getItem: (k) => (map.has(k) ? map.get(k) : null), setItem: (k, v) => map.set(k, String(v)), removeItem: (k) => map.delete(k), key: (i) => Array.from(map.keys())[i] ?? null, get length() { return map.size; } };
}
globalThis.window = { localStorage: makeStorage() };

const time = await import('/tmp/meshmesh-time.mjs');
const speaking = await import('/tmp/meshmesh-speaking.mjs');
const m = await import('/tmp/meshmesh-metrics.mjs');

const day = '2027-03-10';

function blank() {
    return {
        level: null,
        rewards: { schema: 1, xp: 0, awarded: [], days: {}, streak: { current: 0, longest: 0, lastActive: null }, achievements: {}, challenges: null },
        lessons: { schema: 1, done: {} },
        srs: { schema: 1, items: [] },
        grammar: { schema: 1, topics: [] },
        practice: { schema: 1, reading: [], writing: [], drafts: {} },
        attempts: [],
        speaking: { schema: 1, attempts: [] },
        time: { schema: 1, days: {} },
    };
}

function srsItem(id, extra = {}) {
    return { id, ease: 2.5, interval: 3, reps: 2, lapses: 0, lastReview: '2027-03-09', nextReview: '2027-03-12', status: 'review', saved: false, known: false, difficult: false, correct: 3, wrong: 1, lastRating: 'good', ...extra };
}

function dayRow(day, extra = {}) {
    return { day, xp: 20, lesson: 1, review: 0, listening: 0, grammar: 0, reading: 0, writing: 0, conversation: 0, ...extra };
}

function attempt(level, correct, total, skills, at = '2027-03-01T10:00:00.000Z') {
    return {
        schema: 1,
        id: `att-${level}-${at}`,
        testVersion: 1,
        seed: 's',
        selfLevel: null,
        startedAt: at,
        completedAt: at,
        answers: [],
        result: { level, ability: 2, correct, total, skills, strengths: [], weaknesses: [], recommendedLevel: level, startedAt: at, completedAt: at, seed: 's' },
    };
}

test('learning time is added, never invented', () => {
    let state = time.emptyTime();
    assert.equal(time.totalSeconds(state), 0);
    state = time.addSeconds(state, day, 90);
    state = time.addSeconds(state, day, 30);
    state = time.addSeconds(state, '2027-03-11', 60);
    assert.equal(time.secondsOn(state, day), 120);
    assert.equal(time.totalSeconds(state), 180);
    assert.equal(time.daysTracked(state), 2);
    const same = time.addSeconds(state, day, 0);
    assert.equal(time.secondsOn(same, day), 120);
    const bad = time.addSeconds(state, day, Number.NaN);
    assert.equal(time.secondsOn(bad, day), 120);
    const negative = time.addSeconds(state, day, -30);
    assert.equal(time.secondsOn(negative, day), 120);
});

test('a corrupt time store is set aside', () => {
    window.localStorage.setItem(time.TIME_KEY, '{"schema":1,"days":{"2027-03-10":"lots"}}');
    assert.deepEqual(time.loadTime().days, {});
});

test('speaking keeps a record of practice and no score', () => {
    let state = speaking.emptySpeaking();
    state = speaking.recordAttempt(state, 'a1-w-name', new Date(2027, 2, 10, 9));
    state = speaking.recordAttempt(state, 'a1-w-name', new Date(2027, 2, 10, 10));
    state = speaking.recordAttempt(state, 'a1-w-age', new Date(2027, 2, 11, 10));
    assert.equal(state.attempts.length, 3);
    assert.deepEqual(speaking.distinctRefs(state).sort(), ['a1-w-age', 'a1-w-name']);
    assert.equal(speaking.practisedOn(state, '2027-03-10'), 2);
    assert.ok(!('score' in state.attempts[0]));
});

test('activity ids are read from the keys that actually paid', () => {
    const rewards = blank().rewards;
    rewards.awarded = ['listening:a1-lx-01:2027-03-01', 'listening:a1-lx-01:2027-03-02', 'listening:a2-lx-01:2027-03-02', 'lesson:a1-u1-l1'];
    assert.deepEqual(m.awardedIds(rewards, 'listening').sort(), ['a1-lx-01', 'a2-lx-01']);
    assert.deepEqual(m.awardedIds(rewards, 'lesson'), ['a1-u1-l1']);
    assert.deepEqual(m.awardedIds(rewards, 'reading'), []);
});

test('an empty app reports zeros, not guesses', async () => {
    const d = m.dashboard(blank(), day);
    assert.equal(d.xp, 0);
    assert.equal(d.lessons.done, 0);
    const { CONTENT } = await import('/tmp/meshmesh-content.mjs');
    const totalLessons = CONTENT.levels.reduce((n, p) => n + p.lessons.length, 0);
    assert.equal(d.lessons.total, totalLessons); // derived from the content package, never hard-coded
    assert.equal(d.time.totalSeconds, 0);
    assert.equal(d.activeDays, 0);
    assert.equal(d.assessments, 0);
    for (const block of d.skills) {
        assert.equal(block.activity.done, 0);
        assert.equal(block.assessment, null, `${block.id} claims an assessment with no data`);
        assert.equal(block.estimate, null, `${block.id} claims a level with no data`);
    }
    const series = m.dailySeries(blank(), day, 14);
    assert.equal(series.length, 14);
    assert.ok(series.every((p) => p.empty && p.xp === 0 && p.seconds === 0));
});

test('skill blocks keep activity, assessment and estimate apart', () => {
    const input = blank();
    input.rewards.days[day] = dayRow(day);
    input.rewards.awarded = ['listening:a1-lx-01:2027-03-01', 'listening:a2-lx-01:2027-03-01'];
    input.srs.items = [srsItem('a'), srsItem('b', { correct: 1, wrong: 3, difficult: true })];
    input.grammar.topics = [{ topicId: 'present-simple', correct: 4, total: 6, attempts: 1, lastAt: '2027-03-09T10:00:00.000Z' }];
    input.practice.reading = [{ id: 'r1', passageId: 'p1', answers: [0, 1], correct: 1, total: 2, at: '2027-03-09T10:00:00.000Z' }];
    input.practice.writing = [{ id: 'w1', exerciseId: 'e1', text: 'x', score: 0.5, passed: 2, total: 4, at: '2027-03-09T10:00:00.000Z' }];
    input.speaking.attempts = [{ ref: 'a1-w-name', day, at: '2027-03-10T09:00:00.000Z' }];

    const blocks = Object.fromEntries(m.skillBlocks(input).map((b) => [b.id, b]));
    assert.equal(blocks.vocabulary.activity.done, 2);
    assert.deepEqual(blocks.vocabulary.assessment, { correct: 4, of: 8 });
    assert.equal(blocks.grammar.activity.done, 1);
    assert.deepEqual(blocks.grammar.assessment, { correct: 4, of: 6 });
    assert.equal(blocks.listening.activity.done, 2);
    assert.equal(blocks.listening.assessment, null, 'listening questions are not stored as scores');
    assert.equal(blocks.speaking.activity.done, 1);
    assert.equal(blocks.speaking.assessment, null, 'speaking is never scored');
    assert.deepEqual(blocks.reading.assessment, { correct: 1, of: 2 });
    assert.deepEqual(blocks.writing.assessment, { correct: 2, of: 4 });
    for (const b of Object.values(blocks)) assert.equal(b.estimate, null);
});

test('an estimate appears only from a placement section with enough items', () => {
    const input = blank();
    input.level = 'A2';
    input.attempts = [
        attempt('B1', 13, 21, [
            { skill: 'vocabulary', correct: 6, total: 7, ability: 2.6, level: 'B2', thin: false },
            { skill: 'grammar', correct: 5, total: 10, ability: 2, level: 'B1', thin: true },
        ]),
    ];
    const blocks = Object.fromEntries(m.skillBlocks(input).map((b) => [b.id, b]));
    assert.deepEqual(blocks.vocabulary.estimate, { level: 'B2', at: '2027-03-01T10:00:00.000Z' });
    assert.equal(blocks.grammar.estimate, null, 'a thin section is not an estimate');
    assert.equal(blocks.reading.estimate, null);
});

test('the daily series fills every day and marks the quiet ones', () => {
    const input = blank();
    input.rewards.days['2027-03-09'] = dayRow('2027-03-09', { xp: 25, lesson: 1, review: 1 });
    input.time.days['2027-03-10'] = 300;
    const series = m.dailySeries(input, day, 3);
    assert.deepEqual(series.map((p) => p.day), ['2027-03-08', '2027-03-09', '2027-03-10']);
    assert.equal(series[0].empty, true);
    assert.equal(series[1].xp, 25);
    assert.equal(series[1].activities, 2);
    assert.equal(series[2].seconds, 300);
    assert.equal(series[2].empty, false);
});

test('weeks run Monday to Sunday and add up what is inside them', () => {
    const input = blank();
    // 2027-03-08 is a Monday.
    input.rewards.days['2027-03-08'] = dayRow('2027-03-08', { xp: 20 });
    input.rewards.days['2027-03-14'] = dayRow('2027-03-14', { xp: 30 });
    input.rewards.days['2027-03-15'] = dayRow('2027-03-15', { xp: 40 });
    input.time.days['2027-03-10'] = 600;
    const weeks = m.weeklySeries(input, day, 2);
    assert.deepEqual(weeks.map((w) => w.start), ['2027-03-01', '2027-03-08'], 'the last week is the one that holds the day');
    assert.equal(weeks[0].end, '2027-03-07');
    assert.equal(weeks[0].xp, 0);
    assert.equal(weeks[1].end, '2027-03-14');
    assert.equal(weeks[1].xp, 50);
    assert.equal(weeks[1].seconds, 600);
    assert.equal(weeks[1].daysActive, 3);
    const next = m.weeklySeries(input, '2027-03-15', 2);
    assert.deepEqual(next.map((w) => w.start), ['2027-03-08', '2027-03-15']);
    assert.equal(next[1].xp, 40);
});

test('months are grouped from the local keys', () => {
    const input = blank();
    input.rewards.days['2027-02-27'] = dayRow('2027-02-27', { xp: 10 });
    input.rewards.days['2027-03-02'] = dayRow('2027-03-02', { xp: 15 });
    input.time.days['2027-03-03'] = 120;
    const months = m.monthlySeries(input, day, 3);
    assert.deepEqual(months.map((x) => x.month), ['2027-01', '2027-02', '2027-03']);
    assert.equal(months[1].xp, 10);
    assert.equal(months[2].xp, 15);
    assert.equal(months[2].seconds, 120);
    assert.equal(months[2].daysActive, 2);
});

test('assessment history is newest first and keeps the skill detail', () => {
    const input = blank();
    input.attempts = [
        attempt('A2', 10, 21, [{ skill: 'grammar', correct: 4, total: 10, ability: 1.8, level: 'A2', thin: false }], '2027-02-01T10:00:00.000Z'),
        attempt('B1', 13, 21, [{ skill: 'grammar', correct: 7, total: 10, ability: 2.4, level: 'B1', thin: false }], '2027-03-01T10:00:00.000Z'),
    ];
    const rows = m.assessmentHistory(input);
    assert.deepEqual(rows.map((r) => r.level), ['B1', 'A2']);
    assert.equal(rows[0].skills[0].correct, 7);
});

test('recommendations fire only from real rules and say why', () => {
    const input = blank();
    assert.deepEqual(m.recommendations(input, day), [], 'nothing stored means nothing to recommend');

    input.srs.items = [srsItem('a', { difficult: true }), srsItem('b', { wrong: 3, correct: 1 })];
    const recs = m.recommendations(input, day);
    assert.equal(recs[0].id, 'difficult-words');
    assert.match(recs[0].reason.ar, /2 كلمة/);
    assert.match(recs[0].reason.en, /2 words/);
});

test('a weak grammar topic is named with its own numbers', () => {
    const input = blank();
    input.grammar.topics = [
        { topicId: 'present-simple', correct: 2, total: 6, attempts: 2, lastAt: '2027-03-09T10:00:00.000Z' },
        { topicId: 'past-simple', correct: 5, total: 6, attempts: 1, lastAt: '2027-03-09T10:00:00.000Z' },
    ];
    const recs = m.recommendations(input, day);
    const weak = recs.find((r) => r.id === 'weak-grammar');
    assert.ok(weak);
    assert.match(weak.reason.en, /2 of 6/);
});

test('a listening gap only fires when there is something to build on', () => {
    const input = blank();
    assert.ok(!m.recommendations(input, day).some((r) => r.id === 'listening-gap'), 'no lessons, no nudge');
    input.lessons.done['a1-u1-l1'] = '2027-02-01';
    const recs = m.recommendations(input, day);
    const gap = recs.find((r) => r.id === 'listening-gap');
    assert.ok(gap);
    assert.match(gap.reason.en, /have not done a listening exercise/);

    input.rewards.awarded = ['listening:a1-lx-01:2027-03-08'];
    assert.ok(!m.recommendations(input, day).some((r) => r.id === 'listening-gap'), 'listening two days ago is not a gap');
});

test('the promotion rule is written down and never automatic', () => {
    const strong = attempt('B1', 13, 21, [{ skill: 'grammar', correct: 7, total: 10, ability: 2.4, level: 'B1', thin: false }]);
    assert.equal(m.promotionSuggestion('A2', strong).suggest, true);
    assert.equal(m.promotionSuggestion('B1', strong).suggest, false, 'the same level is not a promotion');
    const weak = attempt('B1', 9, 21, [{ skill: 'grammar', correct: 4, total: 10, ability: 2, level: 'B1', thin: false }]);
    assert.equal(m.promotionSuggestion('A2', weak).suggest, false, 'below 60% does not promote');
    const thin = attempt('B1', 13, 21, [{ skill: 'grammar', correct: 2, total: 3, ability: 2.4, level: 'B1', thin: true }]);
    assert.equal(m.promotionSuggestion('A2', thin).suggest, false, 'a thin section does not promote');
    assert.match(m.promotionSuggestion('A2', strong).reason.ar, /مستوى كامل أعلى|تقدر تعتمد/);
    assert.equal(m.promotionSuggestion('A2', null).suggest, false);
});
