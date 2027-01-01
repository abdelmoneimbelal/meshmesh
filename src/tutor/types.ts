/**
 * The tutor's data model, kept separate from the screen that shows it.
 *
 * A scenario is a scripted conversation: a character says a line, the learner
 * answers, and the engine checks the answer against what the step expects. This
 * is structured conversation practice. It is not generative AI, and nothing in
 * this model pretends otherwise.
 */
import type { Cefr } from '../content/types';

export type Bi = { ar: string; en: string };

/** One expression a step expects, with the alternatives that count as the same move. */
export type Expected = {
    /** What the move is, for the learner's feedback. */
    label: Bi;
    /** Every wording that counts. Matched case- and punctuation-insensitively. */
    any: string[];
};

export type Step = {
    id: string;
    /** What the character says to open the step. */
    character: string;
    /** What the learner is asked to do, in plain words. */
    task: Bi;
    expected: Expected[];
    /** Words the answer must contain to count as complete. */
    requiredWords?: string[];
    /** A grammar pattern the scenario declares, tested with a real regular expression. */
    pattern?: { label: Bi; regex: string };
    /** Model answers the learner can reveal. Never presented as the only right answer. */
    suggestions: string[];
};

export type Scenario = {
    id: string;
    title: Bi;
    topic: Bi;
    objective: Bi;
    level: Cefr;
    character: { name: string; role: Bi };
    learnerRole: Bi;
    setting: Bi;
    steps: Step[];
    /** Shown when the last step is answered. */
    closing: Bi;
};

export type Turn = {
    role: 'character' | 'learner';
    text: string;
    at: string;
    stepId?: string;
    feedback?: Feedback;
};

/** What the checker found. Every field is produced by code that actually ran. */
export type Feedback = {
    matched: string[];
    missing: string[];
    requiredMissing: string[];
    patternOk: boolean | null;
    notes: Bi[];
    /** Share of the step's expected moves that were found, 0..1. */
    score: number;
};
