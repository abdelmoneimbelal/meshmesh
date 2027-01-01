/**
 * A record that speaking practice happened, and nothing more.
 *
 * The app does not score pronunciation, so this store keeps no score: it keeps
 * which word or line the learner practised and when. That is enough for the
 * dashboard to report speaking activity honestly, and not enough to pretend to
 * measure how well it went.
 */
import { SCHEMA, readJson, writeJson } from './storage';

export const SPEAKING_KEY = 'meshmesh:speaking.v1';
const MAX_ROWS = 500;

export type SpeakingAttempt = { ref: string; day: string; at: string };
export type SpeakingState = { schema: number; attempts: SpeakingAttempt[] };

export function emptySpeaking(): SpeakingState {
    return { schema: SCHEMA, attempts: [] };
}

export function isSpeakingState(v: unknown): v is SpeakingState {
    if (!v || typeof v !== 'object') return false;
    const s = v as Record<string, unknown>;
    if (s.schema !== SCHEMA || !Array.isArray(s.attempts)) return false;
    return s.attempts.every((a) => {
        if (!a || typeof a !== 'object') return false;
        const r = a as Record<string, unknown>;
        return typeof r.ref === 'string' && typeof r.day === 'string' && typeof r.at === 'string';
    });
}

export function loadSpeaking(): SpeakingState {
    return readJson(SPEAKING_KEY, isSpeakingState).value || emptySpeaking();
}

export function saveSpeaking(state: SpeakingState): boolean {
    return writeJson(SPEAKING_KEY, state);
}

/** One row per practice, newest last, capped so the store cannot grow forever. */
export function recordAttempt(state: SpeakingState, ref: string, at: Date): SpeakingState {
    const row: SpeakingAttempt = { ref, day: at.toISOString().slice(0, 10), at: at.toISOString() };
    const attempts = [...state.attempts, row].slice(-MAX_ROWS);
    return { ...state, attempts };
}

export function distinctRefs(state: SpeakingState): string[] {
    return Array.from(new Set(state.attempts.map((a) => a.ref)));
}

export function practisedOn(state: SpeakingState, day: string): number {
    return state.attempts.filter((a) => a.day === day).length;
}
