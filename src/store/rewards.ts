/**
 * XP, streaks, achievements and daily challenges, stored on the device only.
 *
 * Two rules keep this honest. XP is paid once per activity key: a lesson or a
 * scenario pays once ever, a review or a listening clip pays once per local day,
 * so a replayed session cannot farm it. And every date here is a local calendar
 * key (YYYY-MM-DD), never an instant, so a timezone change or a daylight-saving
 * change cannot invent or destroy a day.
 */
import { SCHEMA, readJson, writeJson } from './storage';
import { addDays, dateKey, daysBetween } from './srs';

export const REWARDS_KEY = 'meshmesh:rewards.v1';

export type ActivityKind = 'lesson' | 'review' | 'listening' | 'grammar' | 'reading' | 'writing' | 'conversation' | 'challenge';

export const XP_RULES: Record<ActivityKind, { xp: number; once: 'ever' | 'per-day'; label: { ar: string; en: string } }> = {
    lesson: { xp: 20, once: 'ever', label: { ar: 'درس كامل', en: 'a completed lesson' } },
    review: { xp: 5, once: 'per-day', label: { ar: 'كلمة في المراجعة', en: 'a word reviewed' } },
    listening: { xp: 10, once: 'per-day', label: { ar: 'تمرين استماع', en: 'a listening exercise' } },
    grammar: { xp: 10, once: 'per-day', label: { ar: 'تمرين قواعد', en: 'grammar practice' } },
    reading: { xp: 15, once: 'ever', label: { ar: 'قطعة قراءة كاملة', en: 'a finished passage' } },
    writing: { xp: 12, once: 'per-day', label: { ar: 'تمرين كتابة', en: 'a writing exercise' } },
    conversation: { xp: 15, once: 'ever', label: { ar: 'حوار كامل', en: 'a finished conversation' } },
    challenge: { xp: 25, once: 'per-day', label: { ar: 'تحدي اليوم', en: 'a daily challenge' } },
};

export type DayRow = {
    day: string;
    xp: number;
    lesson: number;
    review: number;
    listening: number;
    grammar: number;
    reading: number;
    writing: number;
    conversation: number;
};

export type Streak = { current: number; longest: number; lastActive: string | null };

export type RewardState = {
    schema: number;
    xp: number;
    /** Every activity key that has already paid, so nothing pays twice. */
    awarded: string[];
    days: Record<string, DayRow>;
    streak: Streak;
    /** Achievement id -> the local date it unlocked. */
    achievements: Record<string, string>;
    challenges: { day: string; items: { id: string; target: number; progress: number; done: boolean }[] } | null;
};

export function emptyRewards(): RewardState {
    return { schema: SCHEMA, xp: 0, awarded: [], days: {}, streak: { current: 0, longest: 0, lastActive: null }, achievements: {}, challenges: null };
}

function isDayRow(v: unknown): v is DayRow {
    if (!v || typeof v !== 'object') return false;
    const d = v as Record<string, unknown>;
    return typeof d.day === 'string' && typeof d.xp === 'number';
}

export function isRewardState(v: unknown): v is RewardState {
    if (!v || typeof v !== 'object') return false;
    const s = v as Record<string, unknown>;
    const streak = s.streak as Record<string, unknown> | undefined;
    return (
        s.schema === SCHEMA &&
        typeof s.xp === 'number' &&
        Array.isArray(s.awarded) &&
        Boolean(s.days) &&
        typeof s.days === 'object' &&
        Object.values(s.days as Record<string, unknown>).every(isDayRow) &&
        Boolean(streak) &&
        typeof streak?.current === 'number' &&
        typeof streak?.longest === 'number' &&
        (streak?.lastActive === null || typeof streak?.lastActive === 'string') &&
        Boolean(s.achievements) &&
        typeof s.achievements === 'object'
    );
}

export function loadRewards(): RewardState {
    return readJson(REWARDS_KEY, isRewardState).value || emptyRewards();
}

export function saveRewards(state: RewardState): boolean {
    return writeJson(REWARDS_KEY, state);
}

/** The key that decides whether an activity has already been paid. */
export function activityKey(kind: ActivityKind, id: string, day: string): string {
    return XP_RULES[kind].once === 'ever' ? `${kind}:${id}` : `${kind}:${id}:${day}`;
}

function emptyDay(day: string): DayRow {
    return { day, xp: 0, lesson: 0, review: 0, listening: 0, grammar: 0, reading: 0, writing: 0, conversation: 0 };
}

/** Streak after one active day. Same day again changes nothing; a gap starts again at one. */
export function nextStreak(streak: Streak, day: string): Streak {
    if (streak.lastActive === day) return streak;
    const continuous = streak.lastActive !== null && daysBetween(streak.lastActive, day) === 1;
    const current = continuous ? streak.current + 1 : 1;
    return { current, longest: Math.max(streak.longest, current), lastActive: day };
}

export type Award = { state: RewardState; xp: number; duplicate: boolean; streakChanged: boolean };

/**
 * Pay an activity once. A repeated key pays nothing and leaves the streak alone,
 * which is what stops a replay from being worth anything.
 */
export function award(state: RewardState, kind: Exclude<ActivityKind, 'challenge'>, id: string, at: Date): Award {
    return awardDay(state, kind, id, dateKey(at));
}

/** The same award, when the caller already holds the local calendar day. */
export function awardDay(state: RewardState, kind: ActivityKind, id: string, day: string): Award {
    const key = activityKey(kind, id, day);
    if (state.awarded.includes(key)) {
        return { state, xp: 0, duplicate: true, streakChanged: false };
    }
    const xp = XP_RULES[kind].xp;
    const row = state.days[day] ? { ...state.days[day] } : emptyDay(day);
    row.xp += xp;
    if (kind !== 'challenge') row[kind] += 1;
    const streak = nextStreak(state.streak, day);
    return {
        state: {
            ...state,
            xp: state.xp + xp,
            awarded: [...state.awarded, key],
            days: { ...state.days, [day]: row },
            streak,
        },
        xp,
        duplicate: false,
        streakChanged: streak.lastActive !== state.streak.lastActive || streak.current !== state.streak.current,
    };
}

/** Unlock an achievement once, and only when its condition is met. */
export function unlock(state: RewardState, id: string, day: string): { state: RewardState; unlocked: boolean } {
    if (state.achievements[id]) return { state, unlocked: false };
    return { state: { ...state, achievements: { ...state.achievements, [id]: day } }, unlocked: true };
}

export type Snapshot = {
    lessons: number;
    reviews: number;
    listening: number;
    grammar: number;
    reading: number;
    writing: number;
    conversation: number;
    daysActive: number;
    streakCurrent: number;
    streakLongest: number;
    unitsCompleted: number;
    levelsCompleted: number;
    xp: number;
};

export function snapshotOf(state: RewardState, extra: { unitsCompleted: number; levelsCompleted: number }): Snapshot {
    const days = Object.values(state.days);
    return {
        lessons: days.reduce((n, d) => n + d.lesson, 0),
        reviews: days.reduce((n, d) => n + d.review, 0),
        listening: days.reduce((n, d) => n + d.listening, 0),
        grammar: days.reduce((n, d) => n + d.grammar, 0),
        reading: days.reduce((n, d) => n + d.reading, 0),
        writing: days.reduce((n, d) => n + d.writing, 0),
        conversation: days.reduce((n, d) => n + d.conversation, 0),
        daysActive: days.length,
        streakCurrent: state.streak.current,
        streakLongest: state.streak.longest,
        unitsCompleted: extra.unitsCompleted,
        levelsCompleted: extra.levelsCompleted,
        xp: state.xp,
    };
}

/** Today's counters, for the challenge cards. */
export function todayCounts(state: RewardState, day: string): DayRow {
    return state.days[day] || emptyDay(day);
}

/** The next local date after `day`, used only for display of "tomorrow". */
export function tomorrow(day: string): string {
    return addDays(day, 1);
}
