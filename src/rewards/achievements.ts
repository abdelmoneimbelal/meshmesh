/**
 * The achievement list. Each one has a unique id, a title and description in
 * both languages, an icon key, and a condition that is evaluated against a real
 * snapshot of what the learner has done. Nothing unlocks on a guess.
 */
import type { Snapshot } from '../store/rewards';

export type Achievement = {
    id: string;
    title: { ar: string; en: string };
    description: { ar: string; en: string };
    icon: 'flag' | 'star' | 'flame' | 'book' | 'trophy' | 'pen' | 'ear' | 'chat' | 'unit' | 'level';
    /** Progress towards the condition, for the gallery. */
    progress: (s: Snapshot) => { now: number; target: number };
};

export const ACHIEVEMENTS: Achievement[] = [
    {
        id: 'first-lesson',
        title: { ar: 'أول درس', en: 'First lesson' },
        description: { ar: 'خلّصت درس واحد كامل.', en: 'You finished one full lesson.' },
        icon: 'flag',
        progress: (s) => ({ now: s.lessons, target: 1 }),
    },
    {
        id: 'first-review',
        title: { ar: 'أول مراجعة', en: 'First review' },
        description: { ar: 'راجعت أول كلمة ليك.', en: 'You reviewed your first word.' },
        icon: 'star',
        progress: (s) => ({ now: s.reviews, target: 1 }),
    },
    {
        id: 'streak-3',
        title: { ar: 'تلاتة ورا بعض', en: 'Three in a row' },
        description: { ar: 'اتعلمت 3 أيام ورا بعض.', en: 'You learned three days in a row.' },
        icon: 'flame',
        progress: (s) => ({ now: s.streakLongest, target: 3 }),
    },
    {
        id: 'streak-7',
        title: { ar: 'أسبوع كامل', en: 'A full week' },
        description: { ar: 'اتعلمت 7 أيام ورا بعض.', en: 'You learned seven days in a row.' },
        icon: 'flame',
        progress: (s) => ({ now: s.streakLongest, target: 7 }),
    },
    {
        id: 'streak-30',
        title: { ar: 'شهر كامل', en: 'A full month' },
        description: { ar: 'اتعلمت 30 يوم ورا بعض.', en: 'You learned thirty days in a row.' },
        icon: 'flame',
        progress: (s) => ({ now: s.streakLongest, target: 30 }),
    },
    {
        id: 'first-unit',
        title: { ar: 'وحدة كاملة', en: 'A whole unit' },
        description: { ar: 'خلّصت كل دروس وحدة واحدة.', en: 'You finished every lesson in one unit.' },
        icon: 'unit',
        progress: (s) => ({ now: s.unitsCompleted, target: 1 }),
    },
    {
        id: 'first-level',
        title: { ar: 'مستوى كامل', en: 'A whole level' },
        description: { ar: 'خلّصت كل دروس مستوى كامل.', en: 'You finished every lesson in a whole level.' },
        icon: 'level',
        progress: (s) => ({ now: s.levelsCompleted, target: 1 }),
    },
    {
        id: 'reader-3',
        title: { ar: 'قاري', en: 'Reader' },
        description: { ar: 'خلصت 3 قطع قراءة.', en: 'You finished three reading passages.' },
        icon: 'book',
        progress: (s) => ({ now: s.reading, target: 3 }),
    },
    {
        id: 'writer-3',
        title: { ar: 'كاتب', en: 'Writer' },
        description: { ar: 'كتبت 3 تمارين كتابة.', en: 'You wrote three writing exercises.' },
        icon: 'pen',
        progress: (s) => ({ now: s.writing, target: 3 }),
    },
    {
        id: 'listener-5',
        title: { ar: 'سمّاع', en: 'Listener' },
        description: { ar: 'خلصت 5 تمارين استماع.', en: 'You finished five listening exercises.' },
        icon: 'ear',
        progress: (s) => ({ now: s.listening, target: 5 }),
    },
    {
        id: 'speaker-1',
        title: { ar: 'أول حوار', en: 'First conversation' },
        description: { ar: 'خلصت حوار كامل.', en: 'You finished a whole conversation.' },
        icon: 'chat',
        progress: (s) => ({ now: s.conversation, target: 1 }),
    },
    {
        id: 'consistent-10',
        title: { ar: 'مستمر', en: 'Consistent' },
        description: { ar: 'اتعلمت في 10 أيام مختلفة.', en: 'You learned on ten different days.' },
        icon: 'trophy',
        progress: (s) => ({ now: s.daysActive, target: 10 }),
    },
];

export const ACHIEVEMENT_BY_ID: Record<string, Achievement> = ACHIEVEMENTS.reduce<Record<string, Achievement>>((acc, a) => {
    acc[a.id] = a;
    return acc;
}, {});

/** Which achievements the snapshot satisfies. Pure: the caller unlocks them. */
export function earned(snapshot: Snapshot): string[] {
    return ACHIEVEMENTS.filter((a) => {
        const p = a.progress(snapshot);
        return p.now >= p.target;
    }).map((a) => a.id);
}
