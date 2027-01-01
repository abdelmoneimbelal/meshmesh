/**
 * The evaluator boundary.
 *
 * One evaluator ships: the written-rule one. The other kinds are declared with
 * an honest reason and `available: false`, so a future build can add a real
 * model behind the same interface without changing the screen. Nothing here
 * contains a network call or a key.
 */
import type { Bi } from '../tutor/types';
import type { WritingExercise } from '../content/writings';
import { evaluateWriting } from './evaluator';
import type { WritingResult } from './evaluator';

export type EvaluatorKind = 'rule-based' | 'on-device-model' | 'remote-model';

export type EvaluatorInfo = { kind: EvaluatorKind; label: Bi; available: boolean; reason: Bi };

export interface WritingEvaluator {
    readonly kind: EvaluatorKind;
    readonly info: EvaluatorInfo;
    evaluate(exercise: WritingExercise, text: string): WritingResult;
}

export class RuleBasedEvaluator implements WritingEvaluator {
    readonly kind: EvaluatorKind = 'rule-based';
    readonly info: EvaluatorInfo = {
        kind: 'rule-based',
        label: { ar: 'فحص بقواعد مكتوبة', en: 'Written-rule checking' },
        available: true,
        reason: {
            ar: 'بيفحص اللي التمرين بيطلبه: صيغة مقبولة، تعبير، كلمات مطلوبة، تركيب، وطول. مش بيحكم على المعنى ولا الأسلوب.',
            en: 'It checks what the exercise declares: an accepted wording, an expression, required words, a pattern, a length. It does not judge meaning or style.',
        },
    };

    evaluate(exercise: WritingExercise, text: string): WritingResult {
        return evaluateWriting(exercise, text);
    }
}

export const EVALUATORS: EvaluatorInfo[] = [
    {
        kind: 'rule-based',
        label: { ar: 'فحص بقواعد مكتوبة', en: 'Written-rule checking' },
        available: true,
        reason: { ar: 'شغال دلوقتي، من غير نت، والتقييم على اللي التمرين بيطلبه بس.', en: 'Running now, offline, and only against what the exercise declares.' },
    },
    {
        kind: 'on-device-model',
        label: { ar: 'موديل على الجهاز', en: 'On-device model' },
        available: false,
        reason: { ar: 'مش موجود. مفيش موديل متضمّن، ومش هنقول إن فيه.', en: 'Not present. No model is bundled, and the app will not pretend one is.' },
    },
    {
        kind: 'remote-model',
        label: { ar: 'موديل على سيرفر', en: 'Remote model' },
        available: false,
        reason: { ar: 'مش مستخدم. محتاج نت ومفتاح وحساب، والتطبيق بيشتغل من غيرهم.', en: 'Not used. It needs a network, a key and an account; the app runs without them.' },
    },
];

export const ACTIVE_EVALUATOR = new RuleBasedEvaluator();
