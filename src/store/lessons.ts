/**
 * Which lessons the learner has finished, and which units and levels that
 * completes. A lesson is finished when the learner says they finished it: the
 * lessons in this build are read, not graded, so the app records the completion
 * the learner reports rather than inventing a score. The date is a local
 * calendar key, so it survives a timezone or daylight-saving change.
 */
import { SCHEMA, readJson, writeJson } from './storage';

export const LESSONS_KEY = 'meshmesh:lessons.v1';

export type LessonState = { schema: number; done: Record<string, string> };

export function emptyLessons(): LessonState {
    return { schema: SCHEMA, done: {} };
}

export function isLessonState(v: unknown): v is LessonState {
    if (!v || typeof v !== 'object') return false;
    const s = v as Record<string, unknown>;
    if (s.schema !== SCHEMA || !s.done || typeof s.done !== 'object') return false;
    return Object.values(s.done as Record<string, unknown>).every((d) => typeof d === 'string');
}

export function loadLessons(): LessonState {
    return readJson(LESSONS_KEY, isLessonState).value || emptyLessons();
}

export function saveLessons(state: LessonState): boolean {
    return writeJson(LESSONS_KEY, state);
}

export function isDone(state: LessonState, id: string): boolean {
    return Boolean(state.done[id]);
}

/** Mark a lesson finished. The first date is kept; finishing it again changes nothing. */
export function completeLesson(state: LessonState, id: string, day: string): { state: LessonState; already: boolean } {
    if (state.done[id]) return { state, already: true };
    return { state: { ...state, done: { ...state.done, [id]: day } }, already: false };
}

export function completedCount(state: LessonState): number {
    return Object.keys(state.done).length;
}

type UnitLike = { lessonIds: string[] };
type LevelLike = { units: UnitLike[] };

export function unitsCompleted(state: LessonState, levels: LevelLike[]): number {
    let n = 0;
    for (const level of levels) {
        for (const unit of level.units) {
            if (unit.lessonIds.length && unit.lessonIds.every((id) => Boolean(state.done[id]))) n += 1;
        }
    }
    return n;
}

export function levelsCompleted(state: LessonState, levels: LevelLike[]): number {
    let n = 0;
    for (const level of levels) {
        const ids = level.units.flatMap((u) => u.lessonIds);
        if (ids.length && ids.every((id) => Boolean(state.done[id]))) n += 1;
    }
    return n;
}
