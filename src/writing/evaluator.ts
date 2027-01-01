/**
 * The offline writing evaluator.
 *
 * It reports only what its declared checks found: an accepted wording, an
 * expression, required keywords, a declared pattern, a length. It does not judge
 * meaning, style or professional quality, and it never invents a correction. A
 * dimension an exercise does not declare is not mentioned.
 */
import type { Bi } from '../tutor/types';
import type { Check, WritingExercise } from '../content/writings';
import { normalise } from '../tutor/engine';

export type CheckResult = { label: Bi; ok: boolean; detail?: Bi };

export type WritingResult = {
    checks: CheckResult[];
    /** Share of declared checks that passed, 0..1. */
    score: number;
    wordCount: number;
    sentenceCount: number;
    notes: Bi[];
    /** True when the text contains Arabic letters, so it was not checked as English. */
    refused: boolean;
};

const ARABIC = /[\u0600-\u06FF]/;

export function wordCount(text: string): number {
    const t = text.trim();
    return t ? t.split(/\s+/).length : 0;
}

export function sentenceCount(text: string): number {
    const t = text.trim();
    if (!t) return 0;
    return t.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
}

function checkOne(check: Check, text: string, words: number, sentences: number): CheckResult {
    const t = normalise(text);
    switch (check.kind) {
        case 'accepted': {
            const ok = check.accepted.some((a) => normalise(a) === t);
            return { label: check.label, ok, detail: ok ? undefined : { ar: `المقبول هنا: ${check.accepted[0]}`, en: `An accepted version: ${check.accepted[0]}` } };
        }
        case 'expression': {
            const ok = check.any.some((a) => t.includes(normalise(a)));
            return { label: check.label, ok };
        }
        case 'keywords': {
            const missing = check.words.filter((w) => !t.includes(normalise(w)));
            return { label: check.label, ok: missing.length === 0, detail: missing.length ? { ar: `ناقص: ${missing.join('، ')}`, en: `Missing: ${missing.join(', ')}` } : undefined };
        }
        case 'pattern': {
            let ok = false;
            try {
                ok = new RegExp(check.regex, 'i').test(text);
            } catch {
                ok = false;
            }
            return { label: check.label, ok };
        }
        case 'length': {
            const value = check.unit === 'words' ? words : sentences;
            const ok = value >= check.min && value <= check.max;
            return {
                label: check.label,
                ok,
                detail: ok
                    ? undefined
                    : {
                          ar: `المطلوب ${check.min}–${check.max} ${check.unit === 'words' ? 'كلمة' : 'جملة'}، وإنت كتبت ${value}.`,
                          en: `Expected ${check.min} to ${check.max} ${check.unit}; you wrote ${value}.`,
                      },
            };
        }
        default:
            return { label: { ar: 'فحص غير معروف', en: 'unknown check' }, ok: false };
    }
}

export function evaluateWriting(exercise: WritingExercise, text: string): WritingResult {
    const words = wordCount(text);
    const sentences = sentenceCount(text);

    if (!text.trim()) {
        return {
            checks: exercise.checks.map((c) => ({ label: c.label, ok: false })),
            score: 0,
            wordCount: 0,
            sentenceCount: 0,
            notes: [{ ar: 'مفيش نص، فمفيش حاجة اتفحصت.', en: 'There is no text, so nothing was checked.' }],
            refused: false,
        };
    }

    if (ARABIC.test(text)) {
        return {
            checks: exercise.checks.map((c) => ({ label: c.label, ok: false })),
            score: 0,
            wordCount: words,
            sentenceCount: sentences,
            notes: [
                {
                    ar: 'النص عربي والتمرين على الإنجليزي. اكتب المحاولة بالإنجليزي وأنا أفحصها.',
                    en: 'The text is in Arabic and the exercise is in English. Write the attempt in English and it will be checked.',
                },
            ],
            refused: true,
        };
    }

    const checks = exercise.checks.map((c) => checkOne(c, text, words, sentences));
    const passed = checks.filter((c) => c.ok).length;
    const notes: Bi[] = [];
    const failed = checks.filter((c) => !c.ok);
    if (!failed.length) notes.push({ ar: 'كل الفحوص اللي التمرين بيطلبها نجحت.', en: 'Every check this exercise declares passed.' });
    else notes.push({ ar: `اللي مش ناقص: ${failed.map((f) => f.label.ar).join('، ')}.`, en: `Not yet: ${failed.map((f) => f.label.en).join(', ')}.` });
    notes.push({
        ar: 'ده فحص قواعد مكتوبة، مش حكم على المعنى ولا على الأسلوب.',
        en: 'This is a written-rule check, not a judgement of meaning or style.',
    });

    return { checks, score: checks.length ? passed / checks.length : 0, wordCount: words, sentenceCount: sentences, notes, refused: false };
}
