/**
 * The checking rules for every exercise kind the curriculum uses.
 *
 * They live apart from the component so the runner and the tests agree on one
 * definition of a right answer, and so a kind cannot be rendered without a way
 * to check it.
 */
import type { Exercise } from '../content/types';

export type Given = {
    /** The chosen option index for the kinds that offer options. */
    picked: number | null;
    /** A typed answer. */
    typed: string;
    /** The words assembled in order. */
    built: string[];
    /** True or false for the trueFalse kind. */
    tf: boolean | null;
    /** For match: the right-hand index chosen for each left-hand row. */
    match: (number | null)[];
    /** For missingWords: the word put in each blank. */
    blanks: (string | null)[];
};

export function emptyGiven(): Given {
    return { picked: null, typed: '', built: [], tf: null, match: [], blanks: [] };
}

export function normalise(s: string): string {
    return s
        .toLowerCase()
        .replace(/[.,!?;:'"’‘]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

function shuffleOf(list: string[]): string[] {
    // The bank is shown in its stored order; matching is by text, not position.
    return list;
}

export function isCorrect(e: Exercise, g: Given): boolean {
    switch (e.kind) {
        case 'choice':
        case 'selectWord':
        case 'correction':
        case 'reading':
        case 'listen':
            return g.picked === e.answer;
        case 'fill':
        case 'translate':
            return e.accepted.some((a) => normalise(a) === normalise(g.typed));
        case 'order':
            return normalise(g.built.join(' ')) === normalise(e.answer);
        case 'trueFalse':
            return g.tf === e.answer;
        case 'match':
            return e.pairs.every((p, i) => {
                const chosen = g.match[i];
                if (chosen === null || chosen === undefined) return false;
                return normalise(e.pairs[chosen]?.right || '') === normalise(p.right);
            });
        case 'missingWords': {
            const answers = e.answer;
            return answers.every((a, i) => normalise(g.blanks[i] || '') === normalise(a));
        }
        default:
            return false;
    }
}

/** Whether there is enough of an answer to check. */
export function canCheck(e: Exercise, g: Given): boolean {
    switch (e.kind) {
        case 'choice':
        case 'selectWord':
        case 'correction':
        case 'reading':
        case 'listen':
            return g.picked !== null;
        case 'fill':
        case 'translate':
            return g.typed.trim().length > 0;
        case 'order':
            return g.built.length > 0;
        case 'trueFalse':
            return g.tf !== null;
        case 'match':
            return e.pairs.length > 0 && e.pairs.every((_, i) => g.match[i] !== null && g.match[i] !== undefined);
        case 'missingWords':
            return e.answer.every((_, i) => Boolean(g.blanks[i]));
        default:
            return false;
    }
}

/** The answer to show once the exercise is checked. */
export function answerOf(e: Exercise): string {
    switch (e.kind) {
        case 'choice':
        case 'selectWord':
        case 'correction':
        case 'reading':
        case 'listen':
            return e.options[e.answer] || '';
        case 'fill':
        case 'translate':
            return e.accepted[0] || '';
        case 'order':
            return e.answer;
        case 'trueFalse':
            return e.answer ? 'True' : 'False';
        case 'match':
            return e.pairs.map((p) => `${p.left} = ${p.right}`).join(' · ');
        case 'missingWords':
            return e.answer.join(' · ');
        default:
            return '';
    }
}

/** Options for the trueFalse kind, in the order the screen shows them. */
export const TRUE_FALSE: { value: boolean; label: { ar: string; en: string } }[] = [
    { value: true, label: { ar: 'صح', en: 'True' } },
    { value: false, label: { ar: 'غلط', en: 'False' } },
];

/** The bank for a missingWords exercise, as shown. */
export function bankOf(e: Exercise): string[] {
    return e.kind === 'missingWords' ? shuffleOf(e.bank) : [];
}
