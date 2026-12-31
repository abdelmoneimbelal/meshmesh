/**
 * Grammar practice progress, stored on the device only.
 *
 * One row per topic: how many exercises were answered, how many were right, and
 * when it was last practised. Nothing here scores a learner; it records what
 * happened so the library can show which topics have been practised.
 */
import { SCHEMA, readJson, writeJson } from './storage';

export const GRAMMAR_KEY = 'meshmesh:grammar.v1';

export type TopicProgress = {
    topicId: string;
    correct: number;
    total: number;
    attempts: number;
    lastAt: string | null;
};

export type GrammarState = { schema: number; topics: TopicProgress[] };

function isTopic(v: unknown): v is TopicProgress {
    if (!v || typeof v !== 'object') return false;
    const t = v as Record<string, unknown>;
    return (
        typeof t.topicId === 'string' &&
        t.topicId.length > 0 &&
        Number.isInteger(t.correct) &&
        Number.isInteger(t.total) &&
        Number.isInteger(t.attempts) &&
        (t.lastAt === null || typeof t.lastAt === 'string')
    );
}

export function isGrammarState(v: unknown): v is GrammarState {
    if (!v || typeof v !== 'object') return false;
    const s = v as Record<string, unknown>;
    return s.schema === SCHEMA && Array.isArray(s.topics) && s.topics.every(isTopic);
}

export function loadGrammar(): GrammarState {
    return readJson(GRAMMAR_KEY, isGrammarState).value || { schema: SCHEMA, topics: [] };
}

export function saveGrammar(state: GrammarState): boolean {
    return writeJson(GRAMMAR_KEY, state);
}

export function progressOf(state: GrammarState, topicId: string): TopicProgress | null {
    return state.topics.find((t) => t.topicId === topicId) || null;
}

/** Record one finished run of a topic's exercises. */
export function recordPractice(state: GrammarState, topicId: string, correct: number, total: number, at: string): GrammarState {
    const existing = progressOf(state, topicId);
    const row: TopicProgress = existing
        ? { topicId, correct: existing.correct + correct, total: existing.total + total, attempts: existing.attempts + 1, lastAt: at }
        : { topicId, correct, total, attempts: 1, lastAt: at };
    const topics = existing ? state.topics.map((t) => (t.topicId === topicId ? row : t)) : [...state.topics, row];
    return { schema: SCHEMA, topics };
}

/** Practised topics as a share of the topics in a level, for the library header. */
export function levelProgress(state: GrammarState, topicIds: string[]): { practised: number; total: number; correct: number; answered: number } {
    const rows = state.topics.filter((t) => topicIds.includes(t.topicId));
    return {
        practised: rows.length,
        total: topicIds.length,
        correct: rows.reduce((n, r) => n + r.correct, 0),
        answered: rows.reduce((n, r) => n + r.total, 0),
    };
}
