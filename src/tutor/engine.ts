/**
 * The conversation engine: evaluation and step progression.
 *
 * Everything here is deterministic. The learner's answer is compared with the
 * expressions the step declares, the words it requires and the grammar pattern
 * it names, and the feedback reports exactly those results. A dimension the step
 * does not declare is not commented on at all.
 */
import type { Bi, Expected, Feedback, Scenario, Step, Turn } from './types';

/** Lower case, no punctuation, single spaces, so matching is about words. */
export function normalise(text: string): string {
    return text
        .toLowerCase()
        .replace(/[.,!?;:'"’‘“”()[\]-]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

const ARABIC = /[\u0600-\u06FF]/;

export function evaluate(step: Step, answer: string): Feedback {
    const text = normalise(answer);
    const matched: string[] = [];
    const missing: string[] = [];

    if (!text) {
        return {
            matched: [],
            missing: step.expected.map((e) => e.label.en),
            requiredMissing: step.requiredWords || [],
            patternOk: step.pattern ? false : null,
            notes: [{ ar: 'مفيش إجابة، فمفيش حاجة أتفحصت.', en: 'There was no answer, so nothing was checked.' }],
            score: 0,
        };
    }

    if (ARABIC.test(answer)) {
        // The scenarios are English practice. Arabic is not scored as if it were English.
        return {
            matched: [],
            missing: step.expected.map((e) => e.label.en),
            requiredMissing: step.requiredWords || [],
            patternOk: step.pattern ? false : null,
            notes: [
                {
                    ar: 'الإجابة عربي، والتمرين على الإنجليزي. اكتب المحاولة بالإنجليزي وأنا أفحصها.',
                    en: 'The answer is in Arabic and the practice is in English. Write the attempt in English and it will be checked.',
                },
            ],
            score: 0,
        };
    }

    for (const e of step.expected) {
        const hit = e.any.some((phrase) => text.includes(normalise(phrase)));
        if (hit) matched.push(e.label.en);
        else missing.push(e.label.en);
    }

    const requiredMissing = (step.requiredWords || []).filter((w) => !text.includes(normalise(w)));

    let patternOk: boolean | null = null;
    if (step.pattern) {
        try {
            patternOk = new RegExp(step.pattern.regex, 'i').test(answer);
        } catch {
            patternOk = null;
        }
    }

    const notes: Bi[] = [];
    if (missing.length === 0) notes.push({ ar: 'جبت كل الحركات اللي الخطوة بتطلبها.', en: 'Every move this step asked for is there.' });
    else notes.push({ ar: `ناقص: ${missing.join('، ')}.`, en: `Missing: ${missing.join(', ')}.` });
    if (requiredMissing.length) {
        notes.push({ ar: `الكلمات دي لازم تكون في الجملة: ${requiredMissing.join('، ')}.`, en: `These words are needed in the sentence: ${requiredMissing.join(', ')}.` });
    }
    if (patternOk === true && step.pattern) notes.push({ ar: `التركيب المطلوب موجود: ${step.pattern.label.ar}.`, en: `The pattern is there: ${step.pattern.label.en}.` });
    if (patternOk === false && step.pattern) notes.push({ ar: `التركيب المطلوب مش موجود: ${step.pattern.label.ar}.`, en: `The pattern is not there: ${step.pattern.label.en}.` });

    const total = step.expected.length + (step.requiredWords?.length ? 1 : 0) + (step.pattern ? 1 : 0);
    const hits = matched.length + (requiredMissing.length === 0 && step.requiredWords?.length ? 1 : 0) + (patternOk ? 1 : 0);

    return { matched, missing, requiredMissing, patternOk, notes, score: total ? hits / total : 0 };
}

export function stepAt(scenario: Scenario, index: number): Step | null {
    return scenario.steps[index] || null;
}

export function stepById(scenario: Scenario, id: string): Step | null {
    return scenario.steps.find((s) => s.id === id) || null;
}

/** Steps completed once the learner has answered `answeredSteps` steps. */
export function isComplete(scenario: Scenario, answeredSteps: number): boolean {
    return answeredSteps >= scenario.steps.length;
}

/** A hint that names the move without giving the whole sentence away. */
export function hintFor(step: Step): Bi {
    return {
        ar: `الخطوة دي محتاجة: ${step.expected.map((e) => e.label.ar).join(' + ')}.`,
        en: `This step needs: ${step.expected.map((e) => e.label.en).join(' + ')}.`,
    };
}

/** Only the expressions that were matched, for a short summary line. */
export function summaryOf(turns: Turn[]): { turns: number; matched: number; missed: number } {
    let matched = 0;
    let missed = 0;
    for (const t of turns) {
        if (!t.feedback) continue;
        matched += t.feedback.matched.length;
        missed += t.feedback.missing.length;
    }
    return { turns: turns.filter((t) => t.role === 'learner').length, matched, missed };
}

export type { Expected };
