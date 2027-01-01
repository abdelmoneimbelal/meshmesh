/**
 * Every number the analytics screens show, computed from stored data and from
 * nothing else.
 *
 * Three kinds of claim are kept apart on purpose. ACTIVITY is what was done.
 * ASSESSMENT is what a check found when something was actually checked.
 * ESTIMATE is a level guess, and it only exists where the placement test
 * produced one with a sample big enough to stand on its own. A completed
 * activity is never presented as mastery.
 */
import { CONTENT } from '../content';
import { AUDIO_ASSETS } from '../content/audio-assets';
import { PASSAGES } from '../content/readings';
import { WRITINGS } from '../content/writings';
import { addDays, dateKey, daysBetween, dueItems, loadSrs } from '../store/srs';
import type { SrsState } from '../store/srs';
import { levelsCompleted, loadLessons, unitsCompleted } from '../store/lessons';
import type { LessonState } from '../store/lessons';
import { loadRewards } from '../store/rewards';
import type { RewardState } from '../store/rewards';
import { loadGrammar } from '../store/grammar';
import type { GrammarState } from '../store/grammar';
import { loadPractice, readingDone, writingDone } from '../store/practice';
import type { PracticeState } from '../store/practice';
import { loadAttempts } from '../store/attempts';
import type { Attempt } from '../store/attempts';
import { distinctRefs, loadSpeaking } from '../store/speaking';
import type { SpeakingState } from '../store/speaking';
import { daysTracked, loadTime, secondsOn, totalSeconds } from '../store/time';
import type { TimeState } from '../store/time';
import { loadProfile } from '../store/profile';

export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
export const SKILLS = ['vocabulary', 'grammar', 'listening', 'speaking', 'reading', 'writing'] as const;
export type SkillId = (typeof SKILLS)[number];

export type Totals = { words: number; grammarTopics: number; clips: number; passages: number; writings: number; lessons: number; units: number; levels: number };

export function totals(): Totals {
    const words = CONTENT.levels.reduce((n, p) => n + p.vocabulary.length, 0);
    const grammarTopics = CONTENT.levels.reduce((n, p) => n + p.grammar.length, 0);
    const lessons = CONTENT.levels.reduce((n, p) => n + p.lessons.length, 0);
    const units = CONTENT.levels.reduce((n, p) => n + p.units.length, 0);
    return { words, grammarTopics, clips: AUDIO_ASSETS.length, passages: PASSAGES.length, writings: WRITINGS.length, lessons, units, levels: CONTENT.levels.length };
}

export type Inputs = {
    level: string | null;
    rewards: RewardState;
    lessons: LessonState;
    srs: SrsState;
    grammar: GrammarState;
    practice: PracticeState;
    attempts: Attempt[];
    speaking: SpeakingState;
    time: TimeState;
};

export function loadInputs(): Inputs {
    const profile = loadProfile().value;
    return {
        level: profile ? profile.cefrLevel : null,
        rewards: loadRewards(),
        lessons: loadLessons(),
        srs: loadSrs(),
        grammar: loadGrammar(),
        practice: loadPractice(),
        attempts: loadAttempts().value || [],
        speaking: loadSpeaking(),
        time: loadTime(),
    };
}

/** The stable ids behind the XP keys, so activity is counted from what paid. */
export function awardedIds(rewards: RewardState, kind: string): string[] {
    const out = new Set<string>();
    for (const key of rewards.awarded) {
        const parts = key.split(':');
        if (parts[0] === kind && parts[1]) out.add(parts[1]);
    }
    return Array.from(out);
}

function lastDayFor(rewards: RewardState, kind: string): string | null {
    let last: string | null = null;
    for (const key of rewards.awarded) {
        const parts = key.split(':');
        if (parts[0] !== kind) continue;
        const day = parts[2] || null;
        if (day && (!last || day > last)) last = day;
    }
    return last;
}

export type SkillBlock = {
    id: SkillId;
    activity: { done: number; total: number | null };
    assessment: { correct: number; of: number } | null;
    estimate: { level: string; at: string } | null;
};

function estimateFor(attempts: Attempt[], skill: SkillId): { level: string; at: string } | null {
    const withSkill = attempts.filter((a) => a.result.skills.some((s) => s.skill === skill)).sort((a, b) => (a.completedAt < b.completedAt ? 1 : -1));
    const latest = withSkill[0];
    if (!latest) return null;
    const row = latest.result.skills.find((s) => s.skill === skill);
    if (!row || row.thin) return null;
    return { level: row.level, at: latest.completedAt };
}

export function skillBlocks(inputs: Inputs, t: Totals = totals()): SkillBlock[] {
    const srsReviewed = inputs.srs.items.filter((i) => i.lastReview !== null);
    const correct = srsReviewed.reduce((n, i) => n + i.correct, 0);
    const wrong = srsReviewed.reduce((n, i) => n + i.wrong, 0);
    const grammarAnswered = inputs.grammar.topics.reduce((n, topic) => n + topic.total, 0);
    const grammarCorrect = inputs.grammar.topics.reduce((n, topic) => n + topic.correct, 0);
    const readingCorrect = inputs.practice.reading.reduce((n, a) => n + a.correct, 0);
    const readingTotal = inputs.practice.reading.reduce((n, a) => n + a.total, 0);
    const writingPassed = inputs.practice.writing.reduce((n, a) => n + a.passed, 0);
    const writingTotal = inputs.practice.writing.reduce((n, a) => n + a.total, 0);

    return [
        {
            id: 'vocabulary',
            activity: { done: srsReviewed.length, total: t.words },
            assessment: correct + wrong > 0 ? { correct, of: correct + wrong } : null,
            estimate: estimateFor(inputs.attempts, 'vocabulary'),
        },
        {
            id: 'grammar',
            activity: { done: inputs.grammar.topics.filter((x) => x.attempts > 0).length, total: t.grammarTopics },
            assessment: grammarAnswered > 0 ? { correct: grammarCorrect, of: grammarAnswered } : null,
            estimate: estimateFor(inputs.attempts, 'grammar'),
        },
        {
            id: 'listening',
            activity: { done: awardedIds(inputs.rewards, 'listening').length, total: t.clips },
            assessment: null,
            estimate: estimateFor(inputs.attempts, 'listening'),
        },
        {
            id: 'speaking',
            activity: { done: distinctRefs(inputs.speaking).length, total: null },
            assessment: null,
            estimate: null,
        },
        {
            id: 'reading',
            activity: { done: readingDone(inputs.practice).length, total: t.passages },
            assessment: readingTotal > 0 ? { correct: readingCorrect, of: readingTotal } : null,
            estimate: estimateFor(inputs.attempts, 'reading'),
        },
        {
            id: 'writing',
            activity: { done: writingDone(inputs.practice).length, total: t.writings },
            assessment: writingTotal > 0 ? { correct: writingPassed, of: writingTotal } : null,
            estimate: null,
        },
    ];
}

export type Dashboard = {
    day: string;
    level: string | null;
    xp: number;
    streak: { current: number; longest: number };
    lessons: { done: number; total: number };
    units: { done: number; total: number };
    levels: { done: number; total: number };
    time: { totalSeconds: number; last7Seconds: number; daysTracked: number };
    skills: SkillBlock[];
    activeDays: number;
    reviews: { seen: number; dueToday: number; difficult: number; accuracy: { correct: number; of: number } | null };
    assessments: number;
};

export function dashboard(inputs: Inputs, day: string): Dashboard {
    const t = totals();
    const srsReviewed = inputs.srs.items.filter((i) => i.lastReview !== null);
    const correct = srsReviewed.reduce((n, i) => n + i.correct, 0);
    const wrong = srsReviewed.reduce((n, i) => n + i.wrong, 0);
    let last7 = 0;
    for (let i = 0; i < 7; i += 1) last7 += secondsOn(inputs.time, addDays(day, -i));
    const activeDays = new Set<string>([...Object.keys(inputs.rewards.days), ...Object.keys(inputs.time.days).filter((d) => inputs.time.days[d] > 0)]).size;

    return {
        day,
        level: inputs.level,
        xp: inputs.rewards.xp,
        streak: { current: inputs.rewards.streak.current, longest: inputs.rewards.streak.longest },
        lessons: { done: Object.keys(inputs.lessons.done).length, total: t.lessons },
        units: { done: unitsCompleted(inputs.lessons, CONTENT.levels), total: t.units },
        levels: { done: levelsCompleted(inputs.lessons, CONTENT.levels), total: t.levels },
        time: { totalSeconds: totalSeconds(inputs.time), last7Seconds: last7, daysTracked: daysTracked(inputs.time) },
        skills: skillBlocks(inputs, t),
        activeDays,
        reviews: {
            seen: srsReviewed.length,
            dueToday: dueItems(inputs.srs, day).length,
            difficult: inputs.srs.items.filter((i) => i.difficult).length,
            accuracy: correct + wrong > 0 ? { correct, of: correct + wrong } : null,
        },
        assessments: inputs.attempts.length,
    };
}

function activitiesOn(rewards: RewardState, day: string): number {
    const row = rewards.days[day];
    if (!row) return 0;
    return row.lesson + row.review + row.listening + row.grammar + row.reading + row.writing + row.conversation;
}

export type DayPoint = { day: string; xp: number; activities: number; seconds: number; empty: boolean };

/** The last `count` days, oldest first. A day with nothing in it says so. */
export function dailySeries(inputs: Inputs, day: string, count = 14): DayPoint[] {
    const out: DayPoint[] = [];
    for (let i = count - 1; i >= 0; i -= 1) {
        const key = addDays(day, -i);
        const row = inputs.rewards.days[key];
        const seconds = secondsOn(inputs.time, key);
        const activities = activitiesOn(inputs.rewards, key);
        out.push({ day: key, xp: row ? row.xp : 0, activities, seconds, empty: activities === 0 && seconds === 0 });
    }
    return out;
}

function weekStart(day: string): string {
    const [y, m, d] = day.split('-').map(Number);
    const date = new Date(y, m - 1, d, 12, 0, 0);
    const dow = date.getDay();
    return addDays(day, -(dow === 0 ? 6 : dow - 1));
}

export type WeekPoint = { start: string; end: string; xp: number; activities: number; seconds: number; daysActive: number };

/** Monday to Sunday weeks, newest last. */
export function weeklySeries(inputs: Inputs, day: string, count = 6): WeekPoint[] {
    const starts: string[] = [];
    let start = weekStart(day);
    for (let i = 0; i < count; i += 1) {
        starts.unshift(start);
        start = addDays(start, -7);
    }
    return starts.map((s) => {
        let xp = 0;
        let activities = 0;
        let seconds = 0;
        let daysActive = 0;
        for (let i = 0; i < 7; i += 1) {
            const key = addDays(s, i);
            const row = inputs.rewards.days[key];
            xp += row ? row.xp : 0;
            activities += activitiesOn(inputs.rewards, key);
            const secs = secondsOn(inputs.time, key);
            seconds += secs;
            if (row || secs > 0) daysActive += 1;
        }
        return { start: s, end: addDays(s, 6), xp, activities, seconds, daysActive };
    });
}

export type MonthPoint = { month: string; xp: number; activities: number; seconds: number; daysActive: number };

export function monthlySeries(inputs: Inputs, day: string, count = 6): MonthPoint[] {
    const months: string[] = [];
    let [y, m] = day.split('-').map(Number);
    for (let i = 0; i < count; i += 1) {
        months.unshift(`${y}-${String(m).padStart(2, '0')}`);
        m -= 1;
        if (m === 0) {
            m = 12;
            y -= 1;
        }
    }
    return months.map((month) => {
        let xp = 0;
        let activities = 0;
        let seconds = 0;
        let daysActive = 0;
        for (const [key, row] of Object.entries(inputs.rewards.days)) {
            if (!key.startsWith(month)) continue;
            xp += row.xp;
            activities += activitiesOn(inputs.rewards, key);
        }
        for (const [key, secs] of Object.entries(inputs.time.days)) {
            if (key.startsWith(month)) seconds += secs;
        }
        for (const key of new Set([...Object.keys(inputs.rewards.days), ...Object.keys(inputs.time.days)])) {
            if (key.startsWith(month) && (inputs.rewards.days[key] || inputs.time.days[key] > 0)) daysActive += 1;
        }
        return { month, xp, activities, seconds, daysActive };
    });
}

export type AssessmentRow = { id: string; at: string; level: string; correct: number; total: number; skills: { skill: string; correct: number; total: number; level: string; thin: boolean }[] };

export function assessmentHistory(inputs: Inputs): AssessmentRow[] {
    return inputs.attempts
        .slice()
        .sort((a, b) => (a.completedAt < b.completedAt ? 1 : -1))
        .map((a) => ({
            id: a.id,
            at: a.completedAt,
            level: a.result.level,
            correct: a.result.correct,
            total: a.result.total,
            skills: a.result.skills.map((s) => ({ skill: s.skill, correct: s.correct, total: s.total, level: s.level, thin: s.thin })),
        }));
}

export type Recommendation = { id: string; title: { ar: string; en: string }; reason: { ar: string; en: string }; route: string };

/**
 * Recommendations, each from a rule written here and each saying why it fired.
 * When no rule fires the list is empty and the screen says so.
 */
export function recommendations(inputs: Inputs, day: string): Recommendation[] {
    const out: Recommendation[] = [];
    const lessonsDone = Object.keys(inputs.lessons.done).length;

    const due = dueItems(inputs.srs, day).length;
    const difficult = inputs.srs.items.filter((i) => i.difficult || (i.wrong > i.correct && i.correct + i.wrong > 0)).length;
    if (difficult > 0) {
        out.push({
            id: 'difficult-words',
            title: { ar: 'راجع الكلمات الصعبة', en: 'Review the difficult words' },
            reason: {
                ar: `عندك ${difficult} كلمة غلطت فيها أكتر مما عرفت، أو علّمتها صعبة بنفسك.`,
                en: `${difficult} words you got wrong more often than right, or marked difficult yourself.`,
            },
            route: 'review',
        });
    } else if (due > 0) {
        out.push({
            id: 'due-words',
            title: { ar: 'راجع الكلمات المستحقة', en: 'Review the words that are due' },
            reason: { ar: `ميعاد ${due} كلمة وصل النهاردة.`, en: `${due} words reached their review date today.` },
            route: 'review',
        });
    }

    const weak = inputs.grammar.topics
        .filter((x) => x.total >= 5 && x.correct / x.total < 0.6)
        .sort((a, b) => a.correct / a.total - b.correct / b.total)[0];
    if (weak) {
        out.push({
            id: 'weak-grammar',
            title: { ar: 'راجع قاعدة ضعيفة', en: 'Practise a weak grammar topic' },
            reason: { ar: `جبت ${weak.correct} من ${weak.total} في آخر تدريب على القاعدة دي.`, en: `You scored ${weak.correct} of ${weak.total} on that topic.` },
            route: 'grammar',
        });
    }

    const lastListening = lastDayFor(inputs.rewards, 'listening');
    if (lessonsDone > 0 && (!lastListening || daysBetween(lastListening, day) >= 7)) {
        out.push({
            id: 'listening-gap',
            title: { ar: 'اعمل تمرين استماع', en: 'Do a listening exercise' },
            reason: lastListening
                ? { ar: `آخر تمرين استماع كان من ${daysBetween(lastListening, day)} يوم.`, en: `Your last listening exercise was ${daysBetween(lastListening, day)} days ago.` }
                : { ar: 'لسه معملتش ولا تمرين استماع.', en: 'You have not done a listening exercise yet.' },
            route: 'listening',
        });
    }

    if (lessonsDone >= 5 && readingDone(inputs.practice).length === 0) {
        out.push({
            id: 'reading-gap',
            title: { ar: 'جرّب قطعة قراءة', en: 'Try a reading passage' },
            reason: { ar: `خلصت ${lessonsDone} درس ومجربتش قراءة لسه.`, en: `You finished ${lessonsDone} lessons and have not tried a passage yet.` },
            route: 'reading',
        });
    }

    const lastAttempt = inputs.attempts.slice().sort((a, b) => (a.completedAt < b.completedAt ? 1 : -1))[0];
    const stale = lastAttempt ? daysBetween(lastAttempt.completedAt.slice(0, 10), day) >= 30 : lessonsDone >= 10;
    if (stale) {
        out.push({
            id: 'assessment-stale',
            title: { ar: 'أعد اختبار تحديد المستوى', en: 'Retake the placement test' },
            reason: lastAttempt
                ? {
                      ar: `آخر محاولة كانت من ${daysBetween(lastAttempt.completedAt.slice(0, 10), day)} يوم، والقاعدة إنه بيتعاد كل 30 يوم.`,
                      en: `Your last attempt was ${daysBetween(lastAttempt.completedAt.slice(0, 10), day)} days ago, and the rule is to retake it every 30 days.`,
                  }
                : { ar: `خلصت ${lessonsDone} درس من غير ما تعمل اختبار تحديد المستوى.`, en: `You finished ${lessonsDone} lessons without a placement test.` },
            route: 'placement',
        });
    }

    return out.slice(0, 4);
}

/**
 * The promotion rule, written down: a placement result suggests a higher level
 * only when it lands a whole level above the current one, at least 60% of the
 * test was right, and no skill it leans on was thin. It suggests; the learner
 * adopts. Nothing is promoted automatically.
 */
export function promotionSuggestion(current: string | null, attempt: Attempt | null): { suggest: boolean; reason: { ar: string; en: string } } {
    if (!attempt) return { suggest: false, reason: { ar: '', en: '' } };
    const now = current ? LEVELS.indexOf(current) : -1;
    const then = LEVELS.indexOf(attempt.result.level);
    const share = attempt.result.total ? attempt.result.correct / attempt.result.total : 0;
    const thin = attempt.result.skills.some((s) => s.thin);
    if (then > now && share >= 0.6 && !thin) {
        return {
            suggest: true,
            reason: {
                ar: `النتيجة ${attempt.result.level} وجبت ${attempt.result.correct} من ${attempt.result.total}، وكل الأقسام فيها أسئلة كفاية. تقدر تعتمد المستوى بنفسك.`,
                en: `The result is ${attempt.result.level} with ${attempt.result.correct} of ${attempt.result.total}, and every section had enough items. You can adopt that level yourself.`,
            },
        };
    }
    return {
        suggest: false,
        reason: {
            ar: 'القاعدة: الترقية بتحتاج مستوى كامل أعلى، و60% إجابات صح على الأقل، وأقسام فيها أسئلة كفاية. التطبيق مش بيرقّي حد لوحده.',
            en: 'The rule: a promotion needs a whole level higher, at least 60% correct, and sections with enough items. The app never promotes anyone by itself.',
        },
    };
}

export function todayKey(now: Date = new Date()): string {
    return dateKey(now);
}
