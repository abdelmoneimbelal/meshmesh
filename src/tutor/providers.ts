/**
 * The provider boundary.
 *
 * The screen talks to a TutorProvider, never to a model. Today exactly one
 * provider exists: the offline scenario provider, which reads written scenarios
 * and checks answers with the rules each step declares. The other three kinds are
 * declared so the boundary is real, and each one says plainly that it is not
 * implemented and why. None of them contains a network call, a key or a stub that
 * pretends to work.
 */
import { SCENARIOS } from '../content/scenarios';
import { evaluate } from './engine';
import type { Bi, Feedback, Scenario, Step } from './types';

export type ProviderKind = 'offline-scenario' | 'local-rule' | 'on-device-ai' | 'remote-ai';

export type ProviderInfo = {
    kind: ProviderKind;
    label: Bi;
    available: boolean;
    /** What it does, or why it is not here. Shown to the learner, in both languages. */
    reason: Bi;
};

export interface TutorProvider {
    readonly kind: ProviderKind;
    readonly info: ProviderInfo;
    scenarios(): Scenario[];
    /** Check one answer against what the step declares. */
    check(step: Step, answer: string): Feedback;
}

export class OfflineScenarioProvider implements TutorProvider {
    readonly kind: ProviderKind = 'offline-scenario';
    readonly info: ProviderInfo = {
        kind: 'offline-scenario',
        label: { ar: 'حوار مُعد مسبقًا', en: 'Structured conversation practice' },
        available: true,
        reason: {
            ar: 'الحوار مكتوب، والتقييم بقواعد مكتوبة في كل خطوة. مفيش ذكاء اصطناعي هنا، ومفيش نت.',
            en: 'The conversation is written, and the checking follows rules written into each step. No AI is involved and nothing goes online.',
        },
    };

    scenarios(): Scenario[] {
        return SCENARIOS;
    }

    check(step: Step, answer: string): Feedback {
        return evaluate(step, answer);
    }
}

/**
 * Every provider the architecture allows, with the honest state of each.
 * Only the first is available; the rest exist so a future build can implement
 * one behind the same interface without changing the screen.
 */
export const PROVIDERS: ProviderInfo[] = [
    {
        kind: 'offline-scenario',
        label: { ar: 'حوار مُعد مسبقًا', en: 'Structured conversation practice' },
        available: true,
        reason: {
            ar: 'شغال دلوقتي، من غير نت، والتقييم بقواعد مكتوبة.',
            en: 'Running now, offline, checked against written rules.',
        },
    },
    {
        kind: 'local-rule',
        label: { ar: 'قواعد محلية موسّعة', en: 'Extended local rules' },
        available: false,
        reason: {
            ar: 'مش مبني. نفس فكرة الحوار المُعد، بس بقواعد أوسع للحوار الحر.',
            en: 'Not built. Same idea as the written scenarios, with wider rules for free conversation.',
        },
    },
    {
        kind: 'on-device-ai',
        label: { ar: 'موديل على الجهاز', en: 'On-device model' },
        available: false,
        reason: {
            ar: 'مش موجود. مفيش موديل لغوي متضمّن في التطبيق، ومش هنقول إن فيه.',
            en: 'Not present. There is no language model bundled with the app, and the app will not claim one.',
        },
    },
    {
        kind: 'remote-ai',
        label: { ar: 'موديل على سيرفر', en: 'Remote model' },
        available: false,
        reason: {
            ar: 'مش مستخدم. محتاج نت ومفتاح وحساب، والتطبيق بيشتغل من غيرهم.',
            en: 'Not used. It would need a network, a key and an account; the app runs without any of them.',
        },
    },
];

export const ACTIVE_PROVIDER = new OfflineScenarioProvider();
