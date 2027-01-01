/**
 * Conversation history, stored on the device only.
 *
 * A session is one run through one scenario. It keeps the turns, the step it
 * reached and when it finished, so a learner can come back, restart, or delete
 * everything. Nothing here is sent anywhere.
 */
import { SCHEMA, readJson, remove, writeJson } from './storage';
import type { Turn } from '../tutor/types';

export const TUTOR_KEY = 'meshmesh:tutor.v1';

export type Session = {
    id: string;
    scenarioId: string;
    startedAt: string;
    updatedAt: string;
    completedAt: string | null;
    /** How many steps have been answered. */
    answered: number;
    turns: Turn[];
};

export type TutorState = { schema: number; sessions: Session[] };

function isTurn(v: unknown): v is Turn {
    if (!v || typeof v !== 'object') return false;
    const t = v as Record<string, unknown>;
    return (t.role === 'character' || t.role === 'learner') && typeof t.text === 'string' && typeof t.at === 'string';
}

function isSession(v: unknown): v is Session {
    if (!v || typeof v !== 'object') return false;
    const s = v as Record<string, unknown>;
    return (
        typeof s.id === 'string' &&
        s.id.length > 0 &&
        typeof s.scenarioId === 'string' &&
        typeof s.startedAt === 'string' &&
        typeof s.updatedAt === 'string' &&
        (s.completedAt === null || typeof s.completedAt === 'string') &&
        Number.isInteger(s.answered) &&
        (s.answered as number) >= 0 &&
        Array.isArray(s.turns) &&
        s.turns.every(isTurn)
    );
}

export function isTutorState(v: unknown): v is TutorState {
    if (!v || typeof v !== 'object') return false;
    const s = v as Record<string, unknown>;
    return s.schema === SCHEMA && Array.isArray(s.sessions) && s.sessions.every(isSession);
}

export function emptyTutor(): TutorState {
    return { schema: SCHEMA, sessions: [] };
}

export function loadTutor(): TutorState {
    return readJson(TUTOR_KEY, isTutorState).value || emptyTutor();
}

export function saveTutor(state: TutorState): boolean {
    return writeJson(TUTOR_KEY, state);
}

export function clearTutor(): void {
    remove(TUTOR_KEY);
}

export function startSession(state: TutorState, scenarioId: string, now: string): { state: TutorState; session: Session } {
    const session: Session = {
        id: `s-${now}-${Math.random().toString(36).slice(2, 8)}`,
        scenarioId,
        startedAt: now,
        updatedAt: now,
        completedAt: null,
        answered: 0,
        turns: [],
    };
    return { state: { schema: SCHEMA, sessions: [...state.sessions, session] }, session };
}

export function findSession(state: TutorState, id: string): Session | null {
    return state.sessions.find((s) => s.id === id) || null;
}

/** The most recent unfinished session for a scenario, if there is one. */
export function openSession(state: TutorState, scenarioId: string): Session | null {
    const open = state.sessions.filter((s) => s.scenarioId === scenarioId && s.completedAt === null);
    return open.length ? open[open.length - 1] : null;
}

export function addTurns(state: TutorState, id: string, turns: Turn[], answered: number, now: string, complete: boolean): TutorState {
    const sessions = state.sessions.map((s) =>
        s.id === id ? { ...s, turns: [...s.turns, ...turns], answered, updatedAt: now, completedAt: complete ? now : null } : s,
    );
    return { schema: SCHEMA, sessions };
}

export function restart(state: TutorState, scenarioId: string, now: string): { state: TutorState; session: Session } {
    return startSession(state, scenarioId, now);
}

export function deleteSession(state: TutorState, id: string): TutorState {
    return { schema: SCHEMA, sessions: state.sessions.filter((s) => s.id !== id) };
}

export function deleteAll(): TutorState {
    clearTutor();
    return emptyTutor();
}

export function completedSessions(state: TutorState): Session[] {
    return state.sessions.filter((s) => s.completedAt !== null).sort((a, b) => (a.completedAt || '').localeCompare(b.completedAt || '')).reverse();
}

export function history(state: TutorState): Session[] {
    return state.sessions.slice().sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}
