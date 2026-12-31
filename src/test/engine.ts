/**
 * The placement engine: question selection and scoring.
 *
 * Both halves are pure functions of the answers, the seed and the learner's
 * self-declared level, so the same input always produces the same test and the
 * same result. The method is written up in docs/phase-03.md.
 */
import { LEVELS, PASSAGES, QUESTIONS, normaliseAnswer } from './questions';
import type { Level, Passage, QType, Question, SkillArea } from './questions';
import { LISTENING } from './listening';
import { AUDIO_IDS } from './audio-manifest';

/** Listening ships only when every item has its own bundled audio file. */
export const LISTENING_ON = LISTENING.length > 0 && AUDIO_IDS.length === LISTENING.length;

const LISTENING_QUESTIONS: Question[] = LISTENING_ON
    ? LISTENING.map((item) => ({
          id: item.id,
          level: item.level,
          skill: 'listening' as SkillArea,
          type: 'listening' as QType,
          difficulty: item.difficulty,
          prompt: item.prompt,
          options: item.options,
          answer: item.answer,
          audioId: item.audioId,
          explanation: item.explanation,
      }))
    : [];

/** Everything the selector may draw from. */
export const ALL_QUESTIONS: Question[] = [...QUESTIONS, ...LISTENING_QUESTIONS];
const BY_ID: Record<string, Question> = ALL_QUESTIONS.reduce<Record<string, Question>>((acc, q) => {
    acc[q.id] = q;
    return acc;
}, {});
export const questionById = (id: string): Question | undefined => BY_ID[id];

export const TEST_VERSION = 1;

export type Section = {
    key: 'vocabulary' | 'grammar' | 'correction' | 'reading' | 'listening';
    labelAr: string;
    labelEn: string;
    skill: SkillArea;
    types: QType[];
    count: number;
};

/** Fixed shape of every attempt. 7 + 7 + 3 + 4 = 21 items. */
export const SECTIONS: Section[] = [
    { key: 'vocabulary', labelAr: 'الكلمات', labelEn: 'Vocabulary', skill: 'vocabulary', types: ['mcq'], count: 7 },
    { key: 'grammar', labelAr: 'القواعد', labelEn: 'Grammar', skill: 'grammar', types: ['mcq', 'fill'], count: 7 },
    { key: 'correction', labelAr: 'تصحيح الجملة', labelEn: 'Sentence correction', skill: 'grammar', types: ['correction'], count: 3 },
    { key: 'reading', labelAr: 'القراءة', labelEn: 'Reading', skill: 'reading', types: ['reading'], count: 4 },
    ...(LISTENING_ON
        ? [{ key: 'listening' as const, labelAr: 'الاستماع', labelEn: 'Listening', skill: 'listening' as SkillArea, types: ['listening' as QType], count: 4 }]
        : []),
];

export const TEST_LENGTH = SECTIONS.reduce((n, s) => n + s.count, 0);

export type Answer = {
    qid: string;
    /** The option index, or the typed text for a fill item. */
    given: number | string | null;
    correct: boolean;
};

export type SkillResult = {
    skill: SkillArea;
    correct: number;
    total: number;
    ability: number;
    level: Level;
    /** True when the section had too few items to stand on its own. */
    thin: boolean;
};

export type Result = {
    level: Level;
    ability: number;
    correct: number;
    total: number;
    skills: SkillResult[];
    strengths: SkillArea[];
    weaknesses: SkillArea[];
    recommendedLevel: Level;
    startedAt: string;
    completedAt: string;
    seed: string;
};

export const SKILL_LABELS: Record<SkillArea, { ar: string; en: string }> = {
    vocabulary: { ar: 'الكلمات', en: 'Vocabulary' },
    grammar: { ar: 'القواعد', en: 'Grammar' },
    reading: { ar: 'القراءة', en: 'Reading' },
    listening: { ar: 'الاستماع', en: 'Listening' },
};

export function levelIndexOf(level: Level): number {
    const i = LEVELS.indexOf(level);
    return i < 0 ? 0 : i;
}

export function levelOfIndex(index: number): Level {
    return LEVELS[Math.max(0, Math.min(LEVELS.length - 1, Math.round(index)))];
}

/** A question's position on the one continuous scale the model uses: 0 (A1, easiest) to 5.8 (C2, hardest). */
export function difficultyValue(q: Question): number {
    const within = Math.max(1, Math.min(5, q.difficulty));
    return levelIndexOf(q.level) + (within - 1) / 5;
}

/** Where an attempt starts: the level the learner chose in onboarding, or A2 when they skipped it. */
export function startAbility(selfLevel: Level | null): number {
    return selfLevel ? levelIndexOf(selfLevel) : 1;
}

/** Deterministic hash, so a seed plus an id always breaks a tie the same way. */
function hash(seed: string, id: string): number {
    let h = 2166136261;
    const s = `${seed}:${id}`;
    for (let i = 0; i < s.length; i++) {
        h ^= s.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return (h >>> 0) / 4294967296;
}

const GRID_STEP = 0.05;
const GRID_MAX = 6;
const PRIOR_SD = 1.2;

function logLikelihood(theta: number, answers: Answer[], priorCentre: number, priorSd = PRIOR_SD): number {
    let sum = 0;
    for (const a of answers) {
        const q = BY_ID[a.qid];
        if (!q) continue;
        const d = difficultyValue(q);
        // 1PL: the chance of a correct answer rises smoothly with ability minus difficulty.
        const p = 1 / (1 + Math.exp(-(theta - d)));
        const clamped = Math.min(1 - 1e-6, Math.max(1e-6, p));
        sum += a.correct ? Math.log(clamped) : Math.log(1 - clamped);
    }
    const z = (theta - priorCentre) / priorSd;
    return sum - 0.5 * z * z;
}

/**
 * Ability estimate: the highest-likelihood point on a fixed grid, with a weak
 * prior around where the attempt started. Ties go to the lower estimate, so the
 * function is single-valued.
 */
export function estimateAbility(answers: Answer[], priorCentre: number, priorSd = PRIOR_SD): number {
    let best = 0;
    let bestScore = -Infinity;
    for (let theta = 0; theta <= GRID_MAX + 1e-9; theta += GRID_STEP) {
        const score = logLikelihood(theta, answers, priorCentre, priorSd);
        if (score > bestScore + 1e-9) {
            bestScore = score;
            best = theta;
        }
    }
    return Math.round(best * 100) / 100;
}

/** CEFR band from the continuous estimate: each band is the half-point around its index. */
export function bandOf(ability: number): Level {
    return levelOfIndex(Math.floor(ability + 0.5));
}

function sectionForIndex(index: number): Section {
    let n = 0;
    for (const s of SECTIONS) {
        if (index < n + s.count) return s;
        n += s.count;
    }
    return SECTIONS[SECTIONS.length - 1];
}

function sectionStartIndex(key: Section['key']): number {
    let n = 0;
    for (const s of SECTIONS) {
        if (s.key === key) return n;
        n += s.count;
    }
    return 0;
}

/** The two passages a reading section uses: the ones closest to where the learner is. */
export function passagesFor(ability: number): Passage[] {
    return [...PASSAGES]
        .sort((a, b) => {
            const da = Math.abs(levelIndexOf(a.level) - ability);
            const db = Math.abs(levelIndexOf(b.level) - ability);
            if (da !== db) return da - db;
            return a.id < b.id ? -1 : 1;
        })
        .slice(0, 2)
        .sort((a, b) => levelIndexOf(a.level) - levelIndexOf(b.level));
}

function candidates(section: Section, answers: Answer[], seed: string, selfLevel: Level | null): Question[] {
    const used = new Set(answers.map((a) => a.qid));
    if (section.key === 'reading') {
        const start = sectionStartIndex('reading');
        const abilityAtStart = estimateAbility(answers.slice(0, start), startAbility(selfLevel));
        const allowed = new Set(passagesFor(abilityAtStart).map((p) => p.id));
        return ALL_QUESTIONS.filter((q) => q.type === 'reading' && q.passageId && allowed.has(q.passageId) && !used.has(q.id)).sort(
            (a, b) => (hash(seed, a.id) < hash(seed, b.id) ? -1 : 1)
        );
    }
    return ALL_QUESTIONS.filter((q) => section.types.includes(q.type) && q.skill === section.skill && !used.has(q.id));
}

/**
 * The next question. Each answer moves the estimate; the next item is the unseen
 * one whose difficulty sits closest to it. Ties break on the attempt seed, so two
 * learners with the same answers see the same paper and a retake does not.
 */
export function selectNext(answers: Answer[], seed: string, selfLevel: Level | null): Question | null {
    if (answers.length >= TEST_LENGTH) return null;
    const section = sectionForIndex(answers.length);
    const start = sectionStartIndex(section.key);
    const inSection = answers.slice(start, start + section.count);
    const ability = estimateAbility(answers, startAbility(selfLevel), PRIOR_SD);
    const pool = candidates(section, answers, seed, selfLevel);
    if (pool.length === 0) {
        // The pool for a section ran dry: fall back to any unseen item of the same type.
        const used = new Set(answers.map((a) => a.qid));
        const fallback = ALL_QUESTIONS.filter((q) => section.types.includes(q.type) && !used.has(q.id));
        if (fallback.length === 0) return null;
        return fallback[0];
    }
    const lastType = inSection.length > 0 ? BY_ID[inSection[inSection.length - 1].qid]?.type : null;
    const ranked = [...pool].sort((a, b) => {
        const da = Math.abs(difficultyValue(a) - ability);
        const db = Math.abs(difficultyValue(b) - ability);
        if (da !== db) return da - db;
        const ra = a.type === lastType ? 1 : 0;
        const rb = b.type === lastType ? 1 : 0;
        if (ra !== rb) return ra - rb;
        const ha = hash(seed, a.id);
        const hb = hash(seed, b.id);
        if (ha !== hb) return ha - hb;
        return a.id < b.id ? -1 : 1;
    });
    return ranked[0];
}

export function isCorrect(q: Question, given: number | string | null): boolean {
    if (given === null || given === undefined) return false;
    if (q.type === 'fill') {
        const value = normaliseAnswer(String(given));
        if (!value) return false;
        return (q.accepted || []).some((a) => normaliseAnswer(a) === value);
    }
    return typeof given === 'number' && given === q.answer;
}

/**
 * The score. Skill by skill the same estimator runs again, with the overall
 * estimate as its prior, so a short section cannot swing far on its own.
 */
export function scoreAttempt(input: {
    answers: Answer[];
    seed: string;
    selfLevel: Level | null;
    startedAt: string;
    completedAt: string;
}): Result | null {
    const { answers, seed, selfLevel, startedAt, completedAt } = input;
    if (answers.length < TEST_LENGTH) return null;
    const prior = startAbility(selfLevel);
    const ability = estimateAbility(answers, prior);
    const level = bandOf(ability);

    const skillOrder: SkillArea[] = [];
    for (const s of SECTIONS) if (!skillOrder.includes(s.skill)) skillOrder.push(s.skill);
    const skills: SkillResult[] = skillOrder.map((skill) => {
        const items = answers.filter((a) => BY_ID[a.qid]?.skill === skill);
        const correct = items.filter((a) => a.correct).length;
        const thin = items.length < 3;
        const sAbility = thin ? ability : estimateAbility(items, ability, 0.9);
        return { skill, correct, total: items.length, ability: sAbility, level: bandOf(sAbility), thin };
    });

    const ranked = [...skills].sort((a, b) => {
        if (Math.abs(a.ability - b.ability) > 0.05) return b.ability - a.ability;
        return b.correct / Math.max(1, b.total) - a.correct / Math.max(1, a.total);
    });
    const spread = ranked.length > 1 ? ranked[0].ability - ranked[ranked.length - 1].ability : 0;
    const strengths = spread >= 0.4 ? [ranked[0].skill] : ranked.map((s) => s.skill);
    const weaknesses = spread >= 0.4 ? [ranked[ranked.length - 1].skill] : [];

    const weakest = ranked[ranked.length - 1];
    const weakAccuracy = weakest.correct / Math.max(1, weakest.total);
    const recommendedIndex = levelIndexOf(level) - (weakAccuracy < 0.5 && levelIndexOf(level) > 0 ? 1 : 0);

    return {
        level,
        ability,
        correct: answers.filter((a) => a.correct).length,
        total: answers.length,
        skills,
        strengths,
        weaknesses,
        recommendedLevel: levelOfIndex(recommendedIndex),
        startedAt,
        completedAt,
        seed,
    };
}

/** A fresh seed for each attempt: the retake draws a different paper from the same bank. */
export function newSeed(): string {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function feedbackFor(level: Level): { ar: string; en: string } {
    switch (level) {
        case 'A1':
            return { ar: 'إنت في أول الطريق، وده مش عيب. هنبدأ من الأساسيات: كلمات قليلة كل يوم وجُمل بسيطة.', en: 'You are at the start, and that is fine. We begin with the basics: a few words a day and simple sentences.' };
        case 'A2':
            return { ar: 'عندك أساس بيتحرك. اللي ناقصك هو الثقة في الجمل الطويلة، وهنبنيها بالتدريب القصير.', en: 'You have a base that works. What is missing is confidence in longer sentences, and short practice builds it.' };
        case 'B1':
            return { ar: 'بتفهم وتعبّر، وده مستوى كويس. الشغل الحقيقي بقى في الدقة: القواعد الصغيرة والكلمات الأدق.', en: 'You understand and you express yourself. The real work now is precision: small grammar and sharper words.' };
        case 'B2':
            return { ar: 'مستواك بيتحرك بثقة. هنشتغل على اللي بيفرق فعلاً: التعبير عن فكرة معقدة من غير ما تتوه.', en: 'You move with confidence. We work on what actually separates levels: carrying a complex idea without losing it.' };
        case 'C1':
            return { ar: 'إنجليزيتك قوية. الباقي تفاصيل: اختيار الكلمة الصح في السياق الصح، والنبرة.', en: 'Your English is strong. What remains is detail: the right word in the right context, and tone.' };
        default:
            return { ar: 'مستوى متقدم جدًا. الأفضل بقى إننا نشتغل على النصوص الطويلة والأسلوب، مش على القواعد.', en: 'A very advanced level. From here the work is long texts and style, not grammar rules.' };
    }
}
