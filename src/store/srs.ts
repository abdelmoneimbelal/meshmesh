/**
 * Spaced repetition over the vocabulary, stored on the device only.
 *
 * The scheduler is SM-2 (SuperMemo 2, Wozniak 1987), with the one addition the
 * spec asks for: a defined rule for missed days. Everything here works on local
 * calendar dates, not instants, so "due today" means the same thing at 00:05 and
 * at 23:55 in the learner's timezone.
 *
 * SM-2 in one paragraph. Every item carries an ease factor (EF, starts at 2.5)
 * and an interval in days. A review is rated: again (0), hard (3), good (4) or
 * easy (5). A rating below 3 is a lapse: the repetition count goes back to zero,
 * the item returns tomorrow, and the ease factor is left alone. A rating of 3 or
 * more increases the repetition count and the interval: 1 day for the first
 * successful review, 6 days for the second, and after that the previous interval
 * multiplied by EF. The ease factor then moves by 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02),
 * so "good" leaves it unchanged, "easy" raises it and "hard" lowers it, never
 * below 1.3.
 *
 * Missed days. Two things are true when a learner comes back after a gap, and
 * both are handled here. First, the next review is always counted from the day
 * of the review, never from the old due date, so a gap never inflates an
 * interval. Second, if the item is more than twice its interval overdue, the
 * memory is weaker than the schedule assumed, so the interval is halved before
 * the SM-2 step and the review is recorded as `recovered`. That keeps a long
 * absence from being rewarded with a longer interval.
 */
import { SCHEMA, readJson, remove, writeJson } from './storage';

export const SRS_KEY = 'meshmesh:srs.v1';
export const LEGACY_REVIEW_KEY = 'meshmesh:review.v1';

export const START_EASE = 2.5;
export const MIN_EASE = 1.3;

export type Rating = 'again' | 'hard' | 'good' | 'easy';
export type Status = 'new' | 'learning' | 'review';

export type Item = {
    id: string;
    ease: number;
    /** Days until the next review, as scheduled. 0 means it has never been scheduled. */
    interval: number;
    /** Successful reviews in a row. A lapse puts this back to 0. */
    reps: number;
    lapses: number;
    /** Local date keys, YYYY-MM-DD. */
    lastReview: string | null;
    nextReview: string;
    status: Status;
    saved: boolean;
    known: boolean;
    difficult: boolean;
    correct: number;
    wrong: number;
    lastRating: Rating | null;
};

export type SrsState = { schema: number; items: Item[] };

const RATINGS: Rating[] = ['again', 'hard', 'good', 'easy'];
const STATUSES: Status[] = ['new', 'learning', 'review'];

/** SM-2 quality for each rating. */
export const QUALITY: Record<Rating, number> = { again: 0, hard: 3, good: 4, easy: 5 };

const DAY_MS = 24 * 60 * 60 * 1000;

/** The learner's local date as YYYY-MM-DD. */
export function dateKey(d: Date): string {
    const y = d.getFullYear();
    const m = `${d.getMonth() + 1}`.padStart(2, '0');
    const day = `${d.getDate()}`.padStart(2, '0');
    return `${y}-${m}-${day}`;
}

export function addDays(key: string, days: number): string {
    const [y, m, d] = key.split('-').map(Number);
    const base = new Date(y, m - 1, d, 12, 0, 0, 0);
    return dateKey(new Date(base.getTime() + days * DAY_MS));
}

/** Whole days from `from` to `to`, both date keys. Negative means `to` is earlier. */
export function daysBetween(from: string, to: string): number {
    const parse = (k: string) => {
        const [y, m, d] = k.split('-').map(Number);
        return Date.UTC(y, m - 1, d);
    };
    return Math.round((parse(to) - parse(from)) / DAY_MS);
}

function isItem(v: unknown): v is Item {
    if (!v || typeof v !== 'object') return false;
    const i = v as Record<string, unknown>;
    return (
        typeof i.id === 'string' &&
        i.id.length > 0 &&
        typeof i.ease === 'number' &&
        i.ease >= MIN_EASE &&
        Number.isInteger(i.interval) &&
        (i.interval as number) >= 0 &&
        Number.isInteger(i.reps) &&
        Number.isInteger(i.lapses) &&
        (i.lastReview === null || typeof i.lastReview === 'string') &&
        typeof i.nextReview === 'string' &&
        /^\d{4}-\d{2}-\d{2}$/.test(i.nextReview as string) &&
        STATUSES.includes(i.status as Status) &&
        typeof i.saved === 'boolean' &&
        typeof i.known === 'boolean' &&
        typeof i.difficult === 'boolean' &&
        Number.isInteger(i.correct) &&
        Number.isInteger(i.wrong) &&
        (i.lastRating === null || RATINGS.includes(i.lastRating as Rating))
    );
}

export function isSrsState(v: unknown): v is SrsState {
    if (!v || typeof v !== 'object') return false;
    const s = v as Record<string, unknown>;
    return s.schema === SCHEMA && Array.isArray(s.items) && s.items.every(isItem);
}

export function emptyState(): SrsState {
    return { schema: SCHEMA, items: [] };
}

/**
 * The 5.2 queue stored boxes and a due instant. Its schedule is carried over as
 * an interval, so a learner who reviewed words before this build does not start
 * again from zero.
 */
const LEGACY_INTERVALS = [0, 1, 3, 7, 16, 35];

export function migrateLegacy(value: unknown, today: string): SrsState | null {
    if (!value || typeof value !== 'object') return null;
    const cards = (value as { cards?: unknown }).cards;
    if (!Array.isArray(cards)) return null;
    const items: Item[] = [];
    for (const c of cards) {
        if (!c || typeof c !== 'object') continue;
        const card = c as Record<string, unknown>;
        if (typeof card.id !== 'string' || !card.id) continue;
        const box = Number.isInteger(card.box) ? Math.max(0, Math.min(5, card.box as number)) : 0;
        const interval = LEGACY_INTERVALS[box];
        const due = typeof card.due === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(card.due) ? dateKey(new Date(card.due)) : today;
        items.push({
            id: card.id,
            ease: START_EASE,
            interval,
            reps: box,
            lapses: Number.isInteger(card.wrong) ? (card.wrong as number) : 0,
            lastReview: typeof card.lastSeen === 'string' ? dateKey(new Date(card.lastSeen)) : null,
            nextReview: due,
            status: box === 0 ? 'new' : 'review',
            saved: false,
            known: false,
            difficult: false,
            correct: Number.isInteger(card.correct) ? (card.correct as number) : 0,
            wrong: Number.isInteger(card.wrong) ? (card.wrong as number) : 0,
            lastRating: null,
        });
    }
    return { schema: SCHEMA, items };
}

export function loadSrs(today = dateKey(new Date())): SrsState {
    const stored = readJson(SRS_KEY, isSrsState);
    if (stored.value) return stored.value;
    const legacy = readJson(LEGACY_REVIEW_KEY, (v): v is { cards: unknown[] } => Boolean(v) && typeof v === 'object' && Array.isArray((v as { cards?: unknown }).cards));
    if (legacy.value) {
        const migrated = migrateLegacy(legacy.value, today);
        if (migrated && migrated.items.length) {
            writeJson(SRS_KEY, migrated);
            remove(LEGACY_REVIEW_KEY);
            return migrated;
        }
    }
    return emptyState();
}

export function saveSrs(state: SrsState): boolean {
    return writeJson(SRS_KEY, state);
}

export function newItem(id: string, today: string): Item {
    return {
        id,
        ease: START_EASE,
        interval: 0,
        reps: 0,
        lapses: 0,
        lastReview: null,
        nextReview: today,
        status: 'new',
        saved: false,
        known: false,
        difficult: false,
        correct: 0,
        wrong: 0,
        lastRating: null,
    };
}

/** Make sure a word has a row, without touching an existing one. */
export function ensureItem(state: SrsState, id: string, today: string): SrsState {
    if (findItem(state, id)) return state;
    return { schema: SCHEMA, items: [...state.items, newItem(id, today)] };
}

export function findItem(state: SrsState, id: string): Item | null {
    return state.items.find((i) => i.id === id) || null;
}

export type ReviewOutcome = { item: Item; overdue: boolean; recovered: boolean };

/** Apply one SM-2 review. Pure: returns the new item and what happened. */
export function schedule(item: Item, rating: Rating, today: string): ReviewOutcome {
    const q = QUALITY[rating];
    const overdueBy = daysBetween(item.nextReview, today);
    const overdue = overdueBy > 0;
    // A long gap weakens the memory, so the interval is halved before SM-2 runs.
    const recovered = overdue && item.interval > 0 && overdueBy > item.interval * 2;
    let interval = recovered ? Math.max(1, Math.round(item.interval / 2)) : item.interval;

    let reps = item.reps;
    let lapses = item.lapses;
    let ease = item.ease;
    let nextReview: string;
    let status: Status;

    if (q < 3) {
        reps = 0;
        lapses += 1;
        interval = 0;
        nextReview = addDays(today, 1);
        status = 'learning';
    } else {
        reps += 1;
        if (reps === 1) interval = 1;
        else if (reps === 2) interval = 6;
        else interval = Math.max(1, Math.round(Math.max(1, interval) * ease));
        ease = Math.max(MIN_EASE, ease + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
        nextReview = addDays(today, interval);
        status = 'review';
    }

    return {
        item: {
            ...item,
            ease,
            interval,
            reps,
            lapses,
            lastReview: today,
            nextReview,
            status,
            correct: item.correct + (q >= 3 ? 1 : 0),
            wrong: item.wrong + (q < 3 ? 1 : 0),
            lastRating: rating,
        },
        overdue,
        recovered,
    };
}

/** Record a review of one word, creating the item if it is the first time. */
export function review(state: SrsState, id: string, rating: Rating, today: string): { state: SrsState; outcome: ReviewOutcome } {
    const existing = findItem(state, id) || newItem(id, today);
    const outcome = schedule(existing, rating, today);
    const items = state.items.some((i) => i.id === id)
        ? state.items.map((i) => (i.id === id ? outcome.item : i))
        : [...state.items, outcome.item];
    return { state: { schema: SCHEMA, items }, outcome };
}

/** Everything due today or earlier, soonest first, then the longest overdue. */
export function dueItems(state: SrsState, today: string): Item[] {
    return state.items
        .filter((i) => !i.known && i.nextReview <= today)
        .sort((a, b) => (a.nextReview === b.nextReview ? a.id.localeCompare(b.id) : a.nextReview.localeCompare(b.nextReview)));
}

export function upcoming(state: SrsState, today: string, days = 7): Item[] {
    const until = addDays(today, days);
    return state.items
        .filter((i) => !i.known && i.nextReview > today && i.nextReview <= until)
        .sort((a, b) => a.nextReview.localeCompare(b.nextReview));
}

export function completedOn(state: SrsState, today: string): Item[] {
    return state.items.filter((i) => i.lastReview === today);
}

export function difficultItems(state: SrsState): Item[] {
    return state.items.filter((i) => i.difficult || i.lapses >= 2);
}

export function counts(state: SrsState, today: string) {
    return {
        due: dueItems(state, today).length,
        upcoming: upcoming(state, today).length,
        completed: completedOn(state, today).length,
        difficult: difficultItems(state).length,
        saved: state.items.filter((i) => i.saved).length,
        known: state.items.filter((i) => i.known).length,
        seen: state.items.filter((i) => i.lastReview !== null).length,
    };
}

function patch(state: SrsState, id: string, today: string, change: (item: Item) => Item): SrsState {
    const existing = findItem(state, id) || newItem(id, today);
    const next = change(existing);
    const items = state.items.some((i) => i.id === id) ? state.items.map((i) => (i.id === id ? next : i)) : [...state.items, next];
    return { schema: SCHEMA, items };
}

export function setSaved(state: SrsState, id: string, saved: boolean, today: string): SrsState {
    return patch(state, id, today, (i) => ({ ...i, saved }));
}

export function setKnown(state: SrsState, id: string, known: boolean, today: string): SrsState {
    return patch(state, id, today, (i) =>
        known ? { ...i, known: true, difficult: false, interval: Math.max(i.interval, 60), nextReview: addDays(today, Math.max(i.interval, 60)), status: 'review' as Status } : { ...i, known: false, nextReview: today },
    );
}

export function setDifficult(state: SrsState, id: string, difficult: boolean, today: string): SrsState {
    return patch(state, id, today, (i) =>
        difficult
            ? { ...i, difficult: true, known: false, interval: 1, nextReview: addDays(today, 1), status: i.lastReview ? ('review' as Status) : ('learning' as Status) }
            : { ...i, difficult: false },
    );
}
