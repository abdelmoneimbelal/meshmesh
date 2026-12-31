/**
 * The vocabulary review queue, stored on the device only.
 *
 * A word that has been taught does not disappear: it comes back on a schedule.
 * A correct answer moves the word up a box and pushes the next sighting further
 * out; a wrong answer sends it back to the first box, so it returns tomorrow.
 * The queue decides when a word is worth asking again. It never scores a
 * learner and never grades free production.
 */
import { SCHEMA, readJson, writeJson } from './storage';

export const REVIEW_KEY = 'meshmesh:review.v1';

/** Days until a word returns, by box. Box 0 is a word the learner has not met yet. */
export const INTERVALS_DAYS = [0, 1, 3, 7, 16, 35];
export const MAX_BOX = INTERVALS_DAYS.length - 1;
export const SESSION_SIZE = 10;

const DAY_MS = 24 * 60 * 60 * 1000;

export type Card = {
    id: string;
    box: number;
    /** ISO instant the word becomes due again. */
    due: string;
    correct: number;
    wrong: number;
    lastSeen: string | null;
};

export type ReviewState = { schema: number; cards: Card[] };

export function isCard(v: unknown): v is Card {
    if (!v || typeof v !== 'object') return false;
    const c = v as Record<string, unknown>;
    return (
        typeof c.id === 'string' &&
        c.id.length > 0 &&
        Number.isInteger(c.box) &&
        (c.box as number) >= 0 &&
        (c.box as number) <= MAX_BOX &&
        typeof c.due === 'string' &&
        !Number.isNaN(Date.parse(c.due)) &&
        Number.isInteger(c.correct) &&
        Number.isInteger(c.wrong) &&
        (c.lastSeen === null || (typeof c.lastSeen === 'string' && !Number.isNaN(Date.parse(c.lastSeen))))
    );
}

export function isReviewState(v: unknown): v is ReviewState {
    if (!v || typeof v !== 'object') return false;
    const s = v as Record<string, unknown>;
    return s.schema === SCHEMA && Array.isArray(s.cards) && s.cards.every(isCard);
}

export function emptyState(): ReviewState {
    return { schema: SCHEMA, cards: [] };
}

export function loadReview(): ReviewState {
    return readJson(REVIEW_KEY, isReviewState).value || emptyState();
}

export function saveReview(state: ReviewState): boolean {
    return writeJson(REVIEW_KEY, state);
}

export function newCard(id: string, now: Date): Card {
    return { id, box: 0, due: now.toISOString(), correct: 0, wrong: 0, lastSeen: null };
}

function dueAfter(now: Date, days: number): string {
    return new Date(now.getTime() + days * DAY_MS).toISOString();
}

/** A right answer moves the word up one box; a wrong answer puts it back in the first. */
export function grade(card: Card, right: boolean, now: Date): Card {
    const box = right ? Math.min(MAX_BOX, card.box + 1) : 1;
    return {
        id: card.id,
        box,
        due: dueAfter(now, INTERVALS_DAYS[box]),
        correct: card.correct + (right ? 1 : 0),
        wrong: card.wrong + (right ? 0 : 1),
        lastSeen: now.toISOString(),
    };
}

export function dueCards(cards: Card[], now: Date): Card[] {
    const t = now.getTime();
    return cards.filter((c) => Date.parse(c.due) <= t).sort((a, b) => Date.parse(a.due) - Date.parse(b.due));
}

export function dueCount(cards: Card[], now: Date): number {
    return dueCards(cards, now).length;
}

/** The soonest future sighting, for telling the learner when the queue returns. */
export function nextDue(cards: Card[], now: Date): string | null {
    const future = cards
        .map((c) => Date.parse(c.due))
        .filter((t) => t > now.getTime())
        .sort((a, b) => a - b);
    return future.length ? new Date(future[0]).toISOString() : null;
}

export type SeedWord = { id: string; level: string };

/**
 * Build one session: everything that is due, then unseen words from the
 * learner's level to fill the session, so the queue is usable on the first day.
 */
export function startSession(
    state: ReviewState,
    vocabulary: SeedWord[],
    level: string,
    now: Date,
    limit = SESSION_SIZE,
): { state: ReviewState; ids: string[] } {
    const cards = state.cards.slice();
    const ids = dueCards(cards, now).slice(0, limit).map((c) => c.id);

    if (ids.length < limit) {
        const known = new Set(cards.map((c) => c.id));
        const fresh = vocabulary.filter((w) => !known.has(w.id) && !ids.includes(w.id));
        const preferred = fresh.filter((w) => w.level === level);
        const rest = fresh.filter((w) => w.level !== level);
        const seen = new Set(ids);
        for (const w of [...preferred, ...rest]) {
            if (ids.length >= limit) break;
            if (seen.has(w.id)) continue;
            seen.add(w.id);
            cards.push(newCard(w.id, now));
            ids.push(w.id);
        }
    }

    return { state: { schema: SCHEMA, cards }, ids };
}

/** Record the result of one card in a session and return the new state. */
export function record(state: ReviewState, id: string, right: boolean, now: Date): ReviewState {
    const cards = state.cards.map((c) => (c.id === id ? grade(c, right, now) : c));
    return { schema: SCHEMA, cards };
}
