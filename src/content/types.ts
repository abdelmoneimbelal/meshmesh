/**
 * The content package format.
 *
 * A package is plain data: levels, units, lessons, activities, questions,
 * vocabulary and grammar topics. It is versioned, it is separate from anything
 * the learner does, and it is validated before it can ship. Progress never lives
 * here, and content never reads progress.
 */

export type Cefr = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export type SkillKey = 'vocabulary' | 'grammar' | 'listening' | 'speaking' | 'reading' | 'writing';

export type Objective = { ar: string; en: string };

export type Example = { text: string; note?: { ar: string; en: string } };

export type Exercise =
    | {
          id: string;
          kind: 'choice';
          prompt: string;
          options: string[];
          answer: number;
          explanation: { ar: string; en: string };
      }
    | {
          id: string;
          kind: 'fill';
          prompt: string;
          accepted: string[];
          explanation: { ar: string; en: string };
      }
    | {
          id: string;
          kind: 'order';
          prompt: string;
          /** The words in the correct order; the UI shuffles them. */
          words: string[];
          answer: string;
          explanation: { ar: string; en: string };
      }
    | {
          id: string;
          kind: 'listen';
          prompt: string;
          /** Stable id of a bundled audio asset; validated against the asset manifest. */
          audioId: string;
          options: string[];
          answer: number;
          explanation: { ar: string; en: string };
      }
    | {
          id: string;
          kind: 'selectWord';
          prompt: string;
          options: string[];
          answer: number;
          explanation: { ar: string; en: string };
      }
    | {
          id: string;
          kind: 'correction';
          prompt: string;
          options: string[];
          answer: number;
          explanation: { ar: string; en: string };
      }
    | {
          id: string;
          kind: 'trueFalse';
          prompt: string;
          answer: boolean;
          explanation: { ar: string; en: string };
      }
    | {
          id: string;
          kind: 'match';
          prompt: string;
          pairs: { left: string; right: string }[];
          explanation: { ar: string; en: string };
      }
    | {
          id: string;
          kind: 'missingWords';
          prompt: string;
          /** The text with two blanks written as {{1}} and {{2}}. */
          text: string;
          bank: string[];
          answer: [string, string];
          explanation: { ar: string; en: string };
      }
    | {
          id: string;
          kind: 'translate';
          prompt: string;
          /** The Arabic sentence the learner turns into English. */
          source: string;
          accepted: string[];
          explanation: { ar: string; en: string };
      }
    | {
          id: string;
          kind: 'reading';
          prompt: string;
          passage: string;
          options: string[];
          answer: number;
          explanation: { ar: string; en: string };
      };

/** Every activity kind the engine can render and check. */
export const EXERCISE_KINDS = [
    'choice',
    'selectWord',
    'fill',
    'match',
    'order',
    'correction',
    'trueFalse',
    'missingWords',
    'translate',
    'reading',
    'listen',
] as const;

export type Lesson = {
    id: string;
    level: Cefr;
    unitId: string;
    order: number;
    title: { ar: string; en: string };
    skill: SkillKey;
    /** Minutes a learner should expect to spend. */
    minutes: number;
    /** 1 easiest to 5 hardest inside the level. */
    difficulty: number;
    objectives: Objective[];
    /** The teaching body: short paragraphs, in the interface language. */
    explanation: { ar: string[]; en: string[] };
    examples: Example[];
    exercises: Exercise[];
    /**
     * Speaking and writing lessons only. Offline there is no honest way to grade
     * free production, so the learner does the task and judges it against a model
     * answer and a checklist. The app never pretends to mark it.
     */
    selfAssessment?: {
        task: { ar: string; en: string };
        modelAnswer: string;
        checklist: { ar: string; en: string }[];
    };
    /** Shown after the exercises, whatever the score. */
    feedback: { ar: string; en: string };
};

export type VocabularyEntry = {
    id: string;
    level: Cefr;
    word: string;
    meaning: { ar: string };
    /** IPA when it is known; empty string when it is not. Never invented. */
    ipa: string;
    example: string;
    category: string;
};

export type GrammarTopic = {
    id: string;
    level: Cefr;
    title: { ar: string; en: string };
    explanation: { ar: string[]; en: string[] };
    examples: string[];
    commonMistakes: { wrong: string; right: string; why: { ar: string; en: string } }[];
    practiceIds: string[];
};

export type Unit = {
    id: string;
    level: Cefr;
    order: number;
    title: { ar: string; en: string };
    summary: { ar: string; en: string };
    lessonIds: string[];
};

export type LevelPackage = {
    /** Bumped whenever the content of this level changes. */
    version: number;
    level: Cefr;
    title: { ar: string; en: string };
    units: Unit[];
    lessons: Lesson[];
    vocabulary: VocabularyEntry[];
    grammar: GrammarTopic[];
};

export type ContentPackage = {
    /** The package format version, not the content version. */
    formatVersion: number;
    generatedAt: string;
    levels: LevelPackage[];
};
