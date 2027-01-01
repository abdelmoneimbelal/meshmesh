/**
 * The one place a screen reports a finished activity.
 *
 * It pays the activity once, records the lesson if there is one, evaluates the
 * achievements against a snapshot of real counts, settles any daily challenge
 * that has just been met, and saves. Screens never write reward state directly,
 * so there is a single path where a double fire could pay twice, and that path
 * refuses to.
 */
import { CONTENT } from '../content';
import { dateKey } from '../store/srs';
import { award, awardDay, loadRewards, saveRewards, snapshotOf, todayCounts } from '../store/rewards';
import type { ActivityKind, RewardState, Snapshot } from '../store/rewards';
import { ACHIEVEMENTS, earned } from './achievements';
import { CHALLENGE_POOL, progressFor } from './challenges';
import { completeLesson, completedCount, levelsCompleted, loadLessons, saveLessons, unitsCompleted } from '../store/lessons';
import type { LessonState } from '../store/lessons';

export type EarnResult = { xp: number; duplicate: boolean; unlocked: string[]; day: string };

function snapshotOfAll(state: RewardState, lessons: LessonState): Snapshot {
    return snapshotOf(state, {
        unitsCompleted: unitsCompleted(lessons, CONTENT.levels),
        levelsCompleted: levelsCompleted(lessons, CONTENT.levels),
    });
}

function unlockAll(state: RewardState, lessons: LessonState, day: string): { state: RewardState; unlocked: string[] } {
    let next = state;
    const unlocked: string[] = [];
    for (const id of earned(snapshotOfAll(next, lessons))) {
        if (next.achievements[id]) continue;
        next = { ...next, achievements: { ...next.achievements, [id]: day } };
        unlocked.push(id);
    }
    return { state: next, unlocked };
}

/** Settle today's challenges: each one pays once on the day it was met. */
export function settleChallenges(state: RewardState, day: string): { state: RewardState; xp: number; settled: string[] } {
    let next = state;
    let xp = 0;
    const settled: string[] = [];
    for (const row of progressFor(day, todayCounts(state, day))) {
        if (!row.done) continue;
        const paid = awardDay(next, 'challenge', row.id, day);
        if (paid.duplicate) continue;
        next = paid.state;
        xp += paid.xp;
        settled.push(row.id);
    }
    return { state: next, xp, settled };
}

/**
 * Report a finished activity. `id` is the stable id of the thing that was done:
 * a lesson, a word, a clip, a topic, a passage, an exercise, a scenario.
 */
export function earn(kind: Exclude<ActivityKind, 'challenge'>, id: string, at: Date = new Date()): EarnResult {
    const day = dateKey(at);
    const lessons = loadLessons();
    let state = loadRewards();
    const paid = award(state, kind, id, at);
    state = paid.state;

    const settled = settleChallenges(state, day);
    state = settled.state;

    const unlocked = unlockAll(state, lessons, day);
    state = unlocked.state;

    saveRewards(state);
    return { xp: paid.xp + settled.xp, duplicate: paid.duplicate, unlocked: unlocked.unlocked, day };
}

/** A lesson the learner says they finished: recorded once, and paid once. */
export function earnLesson(lessonId: string, at: Date = new Date()): EarnResult & { alreadyDone: boolean } {
    const day = dateKey(at);
    const before = loadLessons();
    const finished = completeLesson(before, lessonId, day);
    if (!finished.already) saveLessons(finished.state);

    const result = earn('lesson', lessonId, at);
    return { ...result, alreadyDone: finished.already };
}

/** Read-only view for the rewards screen. */
export function rewardsView(at: Date = new Date()) {
    const day = dateKey(at);
    const lessons = loadLessons();
    const state = loadRewards();
    const snapshot = snapshotOfAll(state, lessons);
    return {
        day,
        state,
        snapshot,
        lessonsDone: completedCount(lessons),
        lessons,
        challenges: progressFor(day, todayCounts(state, day)).map((row) => {
            const meta = CHALLENGE_POOL.find((c) => c.id === row.id);
            return { ...row, title: meta ? meta.title : { ar: row.id, en: row.id } };
        }),
        achievements: ACHIEVEMENTS.map((a) => ({
            ...a,
            unlockedOn: state.achievements[a.id] || null,
            progress: a.progress(snapshot),
        })),
    };
}
