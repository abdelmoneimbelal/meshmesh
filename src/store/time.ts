/**
 * Time spent learning, measured rather than guessed.
 *
 * The app adds real seconds while a learning screen is open and the app is in
 * front of the learner. Nothing is estimated from lesson counts, and days before
 * this store existed hold nothing at all, which the screen says plainly.
 */
import { SCHEMA, readJson, writeJson } from './storage';

export const TIME_KEY = 'meshmesh:time.v1';

export type TimeState = { schema: number; days: Record<string, number> };

export function emptyTime(): TimeState {
    return { schema: SCHEMA, days: {} };
}

export function isTimeState(v: unknown): v is TimeState {
    if (!v || typeof v !== 'object') return false;
    const s = v as Record<string, unknown>;
    if (s.schema !== SCHEMA || !s.days || typeof s.days !== 'object') return false;
    return Object.values(s.days as Record<string, unknown>).every((n) => typeof n === 'number' && Number.isFinite(n) && n >= 0);
}

export function loadTime(): TimeState {
    return readJson(TIME_KEY, isTimeState).value || emptyTime();
}

export function saveTime(state: TimeState): boolean {
    return writeJson(TIME_KEY, state);
}

/** Add measured seconds to a local day. A bad value adds nothing. */
export function addSeconds(state: TimeState, day: string, seconds: number): TimeState {
    const n = Math.round(seconds);
    if (!Number.isFinite(n) || n <= 0) return state;
    const before = state.days[day] || 0;
    return { ...state, days: { ...state.days, [day]: before + n } };
}

export function secondsOn(state: TimeState, day: string): number {
    return state.days[day] || 0;
}

export function totalSeconds(state: TimeState): number {
    return Object.values(state.days).reduce((n, v) => n + v, 0);
}

export function daysTracked(state: TimeState): number {
    return Object.values(state.days).filter((n) => n > 0).length;
}
