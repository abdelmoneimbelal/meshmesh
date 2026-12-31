/** C2 — mastery. Four units: style, rhetoric, precision, translation. */
import type { LevelPackage } from './types';
import { C2_U1_LESSONS } from './c2-u1';
import { C2_U2_LESSONS } from './c2-u2';
import { C2_U3_LESSONS } from './c2-u3';
import { C2_U4_LESSONS } from './c2-u4';
import { C2_LISTENING_LESSONS } from './c2-listening';

export const C2: LevelPackage = {
    version: 2,
    level: 'C2',
    title: { ar: 'المستوى الاحترافي', en: 'Mastery' },
    units: [
        {
            id: 'c2-u1',
            level: 'C2',
            order: 1,
            title: { ar: 'الأسلوب والنبرة', en: 'Style and tone' },
            summary: { ar: 'تحذف المكرر وتقلب الترتيب، وتقرا مراجعة أدبية، وتكتب مراجعة بموقف.', en: 'Cut repetition and invert for effect, read a literary review, and write a review with a stance.' },
            lessonIds: [...C2_U1_LESSONS, ...C2_LISTENING_LESSONS.filter((l) => l.unitId === 'c2-u1')].map((l) => l.id),
        },
        {
            id: 'c2-u2',
            level: 'C2',
            order: 2,
            title: { ar: 'الإقناع والخطابة', en: 'Persuasion and speech' },
            summary: { ar: 'تستخدم التثليث والمقابلة، وتقرا خطاب، وتلقي خطاب دقيقتين.', en: 'Use tricolon and antithesis, read a speech, and deliver a two-minute speech.' },
            lessonIds: [...C2_U2_LESSONS, ...C2_LISTENING_LESSONS.filter((l) => l.unitId === 'c2-u2')].map((l) => l.id),
        },
        {
            id: 'c2-u3',
            level: 'C2',
            order: 3,
            title: { ar: 'الدقة والفروق', en: 'Precision and nuance' },
            summary: { ar: 'تستنتج عن الماضي، وتقرا بند في عقد، وتصحح سوء فهم بإيميل.', en: 'Draw conclusions about the past, read a contract clause, and correct a misunderstanding by email.' },
            lessonIds: [...C2_U3_LESSONS, ...C2_LISTENING_LESSONS.filter((l) => l.unitId === 'c2-u3')].map((l) => l.id),
        },
        {
            id: 'c2-u4',
            level: 'C2',
            order: 4,
            title: { ar: 'الترجمة والمعنى', en: 'Translation and meaning' },
            summary: { ar: 'تترجم المعنى مش الكلمة، وتلاقي خطأ في ترجمة، وتشرح تعبير مصري بالإنجليزي.', en: 'Translate meaning rather than words, find a translation error, and explain an Egyptian idiom in English.' },
            lessonIds: [...C2_U4_LESSONS, ...C2_LISTENING_LESSONS.filter((l) => l.unitId === 'c2-u4')].map((l) => l.id),
        },
    ],
    lessons: [...C2_U1_LESSONS, ...C2_U2_LESSONS, ...C2_U3_LESSONS, ...C2_U4_LESSONS, ...C2_LISTENING_LESSONS],
    vocabulary: [
        { id: 'c2-w-ellipsis', level: 'C2', word: 'ellipsis', meaning: { ar: 'حذف المكرر' }, ipa: '/ɪˈlɪpsɪs/', example: 'Ellipsis drops what the sentence already said.', category: 'style' },
        { id: 'c2-w-inversion', level: 'C2', word: 'inversion', meaning: { ar: 'قلب ترتيب الجملة' }, ipa: '/ɪnˈvɜːʃn/', example: 'Inversion follows a negative opener.', category: 'style' },
        { id: 'c2-w-tricolon', level: 'C2', word: 'tricolon', meaning: { ar: 'تثليث: تلات عناصر' }, ipa: '/traɪˈkəʊlɒn/', example: 'A tricolon has three parts of the same shape.', category: 'rhetoric' },
        { id: 'c2-w-antithesis', level: 'C2', word: 'antithesis', meaning: { ar: 'مقابلة بين ضدين' }, ipa: '/ænˈtɪθəsɪs/', example: 'The antithesis sets two ideas against each other.', category: 'rhetoric' },
        { id: 'c2-w-rhetoric', level: 'C2', word: 'rhetoric', meaning: { ar: 'البلاغة / الإقناع' }, ipa: '/ˈretərɪk/', example: 'Rhetoric is the craft of persuasion, not decoration.', category: 'rhetoric' },
        { id: 'c2-w-repetition', level: 'C2', word: 'repetition', meaning: { ar: 'تكرار' }, ipa: '/ˌrepəˈtɪʃn/', example: 'Repetition in a speech fixes the message.', category: 'rhetoric' },
        { id: 'c2-w-verdict', level: 'C2', word: 'verdict', meaning: { ar: 'حكم نهائي' }, ipa: '/ˈvɜːdɪkt/', example: 'The verdict is hedged rather than absolute.', category: 'review' },
        { id: 'c2-w-stance', level: 'C2', word: 'stance', meaning: { ar: 'موقف' }, ipa: '/stɑːns/', example: 'The stance is clear in the opening.', category: 'argument' },
        { id: 'c2-w-flaw', level: 'C2', word: 'flaw', meaning: { ar: 'عيب' }, ipa: '/flɔː/', example: 'The flaw is in the dialogue, not the pace.', category: 'review' },
        { id: 'c2-w-modal', level: 'C2', word: 'modal', meaning: { ar: 'فعل مساعد' }, ipa: '/ˈməʊdl/', example: 'A modal changes the force of a sentence.', category: 'grammar' },
        { id: 'c2-w-obligation', level: 'C2', word: 'obligation', meaning: { ar: 'التزام' }, ipa: '/ˌɒblɪˈɡeɪʃn/', example: 'Shall marks an obligation in a contract.', category: 'law' },
        { id: 'c2-w-permission', level: 'C2', word: 'permission', meaning: { ar: 'إذن / جواز' }, ipa: '/pəˈmɪʃn/', example: 'May marks permission, not duty.', category: 'law' },
        { id: 'c2-w-exception', level: 'C2', word: 'exception', meaning: { ar: 'استثناء' }, ipa: '/ɪkˈsepʃn/', example: 'The exception matters more than the rule.', category: 'law' },
        { id: 'c2-w-idiom', level: 'C2', word: 'idiom', meaning: { ar: 'تعبير اصطلاحي' }, ipa: '/ˈɪdiəm/', example: 'An idiom rarely translates word for word.', category: 'translation' },
        { id: 'c2-w-literal', level: 'C2', word: 'literal', meaning: { ar: 'حرفي' }, ipa: '/ˈlɪtərəl/', example: 'A literal translation loses the meaning.', category: 'translation' },
        { id: 'c2-w-nuance', level: 'C2', word: 'nuance', meaning: { ar: 'فرق دقيق في المعنى' }, ipa: '/ˈnjuːɑːns/', example: 'The nuance is lost when you translate quickly.', category: 'translation' },
    ],
    grammar: [
        {
            id: 'c2-g-ellipsis',
            level: 'C2',
            title: { ar: 'الحذف والقلب', en: 'Ellipsis and inversion' },
            explanation: {
                ar: ['الحذف بيسيب الفعل المساعد بس: I can play the oud and she can.', 'النفي في أول الجملة بيقلب الترتيب: Rarely have I seen…'],
                en: ['Ellipsis keeps only the auxiliary: I can play the oud and she can.', 'A negative opener inverts the order: Rarely have I seen…'],
            },
            examples: ['I can play the oud and she can.', 'Never had the street been so quiet.'],
            commonMistakes: [
                { wrong: 'Never the street had been so quiet.', right: 'Never had the street been so quiet.', why: { ar: 'بعد never لازم قلب.', en: 'Never forces inversion.' } },
            ],
            practiceIds: ['c2-u1-l1-e1', 'c2-u1-l1-e2', 'c2-u1-l1-e3'],
        },
        {
            id: 'c2-g-rhetoric',
            level: 'C2',
            title: { ar: 'أدوات الإقناع', en: 'Rhetorical structures' },
            explanation: {
                ar: ['التثليث تلات عناصر بنفس الشكل، والمقابلة بتقابل ضدين.', 'الاعتراف ثم الرد أقوى من الرفض الصافي.'],
                en: ['A tricolon is three items in one shape; an antithesis sets two opposites together.', 'Concession then reply is stronger than plain refusal.'],
            },
            examples: ['The plan is cheaper, faster and fairer.', 'This is not a cost; it is an investment.'],
            commonMistakes: [
                { wrong: 'This is a cost and an investment.', right: 'This is not a cost; it is an investment.', why: { ar: 'المقابلة محتاجة نفي وإثبات.', en: 'Antithesis needs a negation and an assertion.' } },
            ],
            practiceIds: ['c2-u2-l1-e1', 'c2-u2-l1-e2', 'c2-u2-l1-e3'],
        },
        {
            id: 'c2-g-modal-perfect',
            level: 'C2',
            title: { ar: 'الاستنتاج عن الماضي', en: 'Modal perfects' },
            explanation: {
                ar: ['must have للاستنتاج القوي، can’t have للمستحيل، needn’t have للي حصل وهو مش لازم.', 'should have لللي كان المفروض ومحصلش.'],
                en: ['Must have is a strong conclusion, can’t have is impossible, needn’t have is done and unnecessary.', 'Should have is what was right and did not happen.'],
            },
            examples: ['They must have left early.', 'You needn’t have waited; the meeting was cancelled.'],
            commonMistakes: [
                { wrong: 'We should asked for it in writing.', right: 'We should have asked for it in writing.', why: { ar: 'should have + تصريف تالت.', en: 'Should have plus a past participle.' } },
            ],
            practiceIds: ['c2-u3-l1-e1', 'c2-u3-l1-e3', 'c2-u3-l1-e4'],
        },
        {
            id: 'c2-g-translation',
            level: 'C2',
            title: { ar: 'المعنى مش الكلمة', en: 'Meaning, not words' },
            explanation: {
                ar: ['التعبير بيتترجم بمعناه، ولو مفيش مقابل اشرحه.', 'الأصدقاء الكذابين زي sensible وsensitive بتحتاج اختبار في جملة.'],
                en: ['An expression is translated by its meaning, and explained when no equivalent exists.', 'False friends such as sensible and sensitive need a test in a sentence.'],
            },
            examples: ['The event was a huge success.', 'He is very sensitive about it.'],
            commonMistakes: [
                { wrong: 'The event broke the world.', right: 'The event was a huge success.', why: { ar: 'الصورة العربية مش بتشتغل بالإنجليزي حرفيًا.', en: 'The Arabic image does not work literally in English.' } },
            ],
            practiceIds: ['c2-u4-l1-e1', 'c2-u4-l1-e2', 'c2-u4-l1-e4'],
        },
    ],
};
