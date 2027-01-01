/**
 * Daily challenges, chosen locally from the date itself.
 *
 * The same date always produces the same three challenges, so nothing has to be
 * stored to keep them stable, and a device that is offline gets the same set.
 */
import type { DayRow } from '../store/rewards';

export type Challenge = {
    id: string;
    title: { ar: string; en: string };
    target: number;
    counter: keyof Pick<DayRow, 'lesson' | 'review' | 'listening' | 'grammar' | 'reading' | 'writing' | 'conversation'>;
};

export const CHALLENGE_POOL: Challenge[] = [
    { id: 'two-lessons', title: { ar: 'خلّص درسين', en: 'Finish two lessons' }, target: 2, counter: 'lesson' },
    { id: 'review-ten', title: { ar: 'راجع 10 كلمات', en: 'Review ten words' }, target: 10, counter: 'review' },
    { id: 'listen-one', title: { ar: 'تمرين استماع واحد', en: 'One listening exercise' }, target: 1, counter: 'listening' },
    { id: 'grammar-one', title: { ar: 'تمرين قواعد واحد', en: 'One grammar practice' }, target: 1, counter: 'grammar' },
    { id: 'read-one', title: { ar: 'قطعة قراءة', en: 'One passage' }, target: 1, counter: 'reading' },
    { id: 'write-one', title: { ar: 'تمرين كتابة', en: 'One writing exercise' }, target: 1, counter: 'writing' },
    { id: 'talk-one', title: { ar: 'حوار واحد', en: 'One conversation' }, target: 1, counter: 'conversation' },
    { id: 'review-five', title: { ar: 'راجع 5 كلمات', en: 'Review five words' }, target: 5, counter: 'review' },
];

function hash(text: string): number {
    let h = 2166136261;
    for (let i = 0; i < text.length; i += 1) {
        h ^= text.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
}

/** Three challenges for a local date, stable for that date. */
export function challengesFor(day: string): Challenge[] {
    const pool = CHALLENGE_POOL.slice();
    const picked: Challenge[] = [];
    let seed = hash(day);
    while (picked.length < 3 && pool.length) {
        seed = (seed * 1103515245 + 12345) % 2147483648;
        const index = seed % pool.length;
        picked.push(pool.splice(index, 1)[0]);
    }
    return picked;
}

export type ChallengeRow = { id: string; target: number; progress: number; done: boolean };

export function progressFor(day: string, counts: DayRow): ChallengeRow[] {
    return challengesFor(day).map((c) => {
        const value = Number(counts[c.counter] || 0);
        const progress = Math.min(c.target, value);
        return { id: c.id, target: c.target, progress, done: progress >= c.target };
    });
}
