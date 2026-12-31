/** C1 — advanced. Four units: argument, negotiation, language, policy. */
import type { LevelPackage } from './types';
import { C1_U1_LESSONS } from './c1-u1';
import { C1_U2_LESSONS } from './c1-u2';
import { C1_U3_LESSONS } from './c1-u3';
import { C1_U4_LESSONS } from './c1-u4';
import { C1_LISTENING_LESSONS } from './c1-listening';

export const C1: LevelPackage = {
    version: 2,
    level: 'C1',
    title: { ar: 'المستوى المتقدم', en: 'Advanced' },
    units: [
        {
            id: 'c1-u1',
            level: 'C1',
            order: 1,
            title: { ar: 'الحجة والكتابة الأكاديمية', en: 'Argument and academic writing' },
            summary: { ar: 'تحوّل الفعل لاسم وتتحفظ في الحكم، وتقرا ملخص بحثي، وتكتب فقرة حجة.', en: 'Nominalise and hedge, read a research abstract, and write an argument paragraph.' },
            lessonIds: [...C1_U1_LESSONS, ...C1_LISTENING_LESSONS.filter((l) => l.unitId === 'c1-u1')].map((l) => l.id),
        },
        {
            id: 'c1-u2',
            level: 'C1',
            order: 2,
            title: { ar: 'التفاوض والشغل', en: 'Negotiation and work' },
            summary: { ar: 'تتكلم عن ماضٍ مستحيل تغييره، وتقرا حالة تفاوض، وتتفاوض بالإنجليزي.', en: 'Talk about an unchangeable past, read a negotiation case, and negotiate in English.' },
            lessonIds: [...C1_U2_LESSONS, ...C1_LISTENING_LESSONS.filter((l) => l.unitId === 'c1-u2')].map((l) => l.id),
        },
        {
            id: 'c1-u3',
            level: 'C1',
            order: 3,
            title: { ar: 'اللغة والثقافة', en: 'Language and culture' },
            summary: { ar: 'تركز على المعلومة المهمة، وتقرا مقال عن تغير اللغة، وتكتب مقال بموقف.', en: 'Focus information with cleft sentences, read an essay on language change, and write an essay with a stance.' },
            lessonIds: [...C1_U3_LESSONS, ...C1_LISTENING_LESSONS.filter((l) => l.unitId === 'c1-u3')].map((l) => l.id),
        },
        {
            id: 'c1-u4',
            level: 'C1',
            order: 4,
            title: { ar: 'السياسة العامة والبيئة', en: 'Policy and environment' },
            summary: { ar: 'تنقل الآراء بحياد، وتقرا ورقة سياسات، وتعرض توصية على مجلس.', en: 'Report views neutrally, read a policy brief, and pitch a recommendation to a council.' },
            lessonIds: [...C1_U4_LESSONS, ...C1_LISTENING_LESSONS.filter((l) => l.unitId === 'c1-u4')].map((l) => l.id),
        },
    ],
    lessons: [...C1_U1_LESSONS, ...C1_U2_LESSONS, ...C1_U3_LESSONS, ...C1_U4_LESSONS, ...C1_LISTENING_LESSONS],
    vocabulary: [
        { id: 'c1-w-nominalisation', level: 'C1', word: 'nominalisation', meaning: { ar: 'تحويل الفعل لاسم' }, ipa: '/ˌnɒmɪnəlaɪˈzeɪʃn/', example: 'Nominalisation makes a sentence more formal.', category: 'writing' },
        { id: 'c1-w-hedge', level: 'C1', word: 'hedge', meaning: { ar: 'يتحفظ في الحكم' }, ipa: '/hedʒ/', example: 'You can hedge a claim with may.', category: 'writing' },
        { id: 'c1-w-evidence', level: 'C1', word: 'evidence', meaning: { ar: 'دليل' }, ipa: '/ˈevɪdəns/', example: 'The evidence is thin but consistent.', category: 'argument' },
        { id: 'c1-w-abstract', level: 'C1', word: 'abstract', meaning: { ar: 'ملخص بحثي' }, ipa: '/ˈæbstrækt/', example: 'The abstract states the question and the limits.', category: 'academic' },
        { id: 'c1-w-sample', level: 'C1', word: 'sample', meaning: { ar: 'عينة' }, ipa: '/ˈsɑːmpl/', example: 'The sample was small and limited to one corridor.', category: 'academic' },
        { id: 'c1-w-negotiation', level: 'C1', word: 'negotiation', meaning: { ar: 'تفاوض' }, ipa: '/nɪˌɡəʊʃiˈeɪʃn/', example: 'The negotiation lasted two weeks.', category: 'work' },
        { id: 'c1-w-interest', level: 'C1', word: 'interest', meaning: { ar: 'مصلحة' }, ipa: '/ˈɪntrəst/', example: 'Their interest was a delivery date, not a price.', category: 'negotiation' },
        { id: 'c1-w-position', level: 'C1', word: 'position', meaning: { ar: 'موقف معلن' }, ipa: '/pəˈzɪʃn/', example: 'Their position was a lower price.', category: 'negotiation' },
        { id: 'c1-w-concession', level: 'C1', word: 'concession', meaning: { ar: 'تنازل / اعتراف بنقطة' }, ipa: '/kənˈseʃn/', example: 'The essay opens with a concession.', category: 'argument' },
        { id: 'c1-w-clause', level: 'C1', word: 'clause', meaning: { ar: 'بند في عقد' }, ipa: '/klɔːz/', example: 'Read the clause to the end before you sign.', category: 'law' },
        { id: 'c1-w-recommendation', level: 'C1', word: 'recommendation', meaning: { ar: 'توصية' }, ipa: '/ˌrekəmenˈdeɪʃn/', example: 'The brief makes one recommendation.', category: 'policy' },
        { id: 'c1-w-subsidy', level: 'C1', word: 'subsidy', meaning: { ar: 'دعم مالي' }, ipa: '/ˈsʌbsədi/', example: 'The taxi subsidy is paid every year.', category: 'policy' },
        { id: 'c1-w-register', level: 'C1', word: 'register', meaning: { ar: 'مستوى الأسلوب' }, ipa: '/ˈredʒɪstə/', example: 'The register is formal throughout the report.', category: 'writing' },
        { id: 'c1-w-precision', level: 'C1', word: 'precision', meaning: { ar: 'دقة' }, ipa: '/prɪˈsɪʒn/', example: 'A word can lose its precision over time.', category: 'language' },
        { id: 'c1-w-equivalence', level: 'C1', word: 'equivalence', meaning: { ar: 'تكافؤ في المعنى' }, ipa: '/ɪˈkwɪvələns/', example: 'Equivalence is not the same as word for word.', category: 'translation' },
        { id: 'c1-w-equivalent', level: 'C1', word: 'equivalent', meaning: { ar: 'مقابل' }, ipa: '/ɪˈkwɪvələnt/', example: 'There is no exact equivalent in English.', category: 'translation' },
    ],
    grammar: [
        {
            id: 'c1-g-nominalisation',
            level: 'C1',
            title: { ar: 'الاسمية والتحفظ', en: 'Nominalisation and hedging' },
            explanation: {
                ar: ['تحويل الفعل لاسم بيرفع مستوى الأسلوب، بشرط تسيب فعل واضح.', 'التحفظ (may, tends to, appears to) بيخلي الحكم في حدود الدليل.'],
                en: ['Turning verbs into nouns raises the register, provided one clear verb stays.', 'Hedging (may, tends to, appears to) keeps a claim inside its evidence.'],
            },
            examples: ['The rise in prices affected small shops.', 'The data suggest that the effect may be temporary.'],
            commonMistakes: [
                { wrong: 'The implementation of the reduction of costs was undertaken.', right: 'The committee reduced costs.', why: { ar: 'الاسمية الزايدة بتخفي الفاعل.', en: 'Too many nouns hide the doer.' } },
            ],
            practiceIds: ['c1-u1-l1-e1', 'c1-u1-l1-e2', 'c1-u1-l1-e3'],
        },
        {
            id: 'c1-g-unreal-past',
            level: 'C1',
            title: { ar: 'الشرط المستحيل', en: 'The unreal past conditional' },
            explanation: {
                ar: ['if + had + تصريف تالت، والنتيجة would have + تصريف تالت.', 'في الرسمي بنحذف if ونقلب: Had I known…'],
                en: ['If plus had plus a past participle, with would have in the result.', 'Formally, if is dropped and the order inverted: Had I known…'],
            },
            examples: ['If we had waited, we would have got a better price.', 'Had the client replied, we would have finished last week.'],
            commonMistakes: [
                { wrong: 'If I would have known, I would have called.', right: 'If I had known, I would have called.', why: { ar: 'would ممنوعة في جملة الشرط.', en: 'Would is not used in the if-clause.' } },
            ],
            practiceIds: ['c1-u2-l1-e1', 'c1-u2-l1-e2', 'c1-u2-l1-e3'],
        },
        {
            id: 'c1-g-cleft',
            level: 'C1',
            title: { ar: 'الجملة المشقوقة والتركيز', en: 'Cleft sentences and focus' },
            explanation: {
                ar: ['It was X who… وWhat matters is… بيركزوا على معلومة واحدة.', 'روابط الحجة: admittedly، that said، on balance.'],
                en: ['It was X who… and What matters is… focus one piece of information.', 'Argument linkers: admittedly, that said, on balance.'],
            },
            examples: ['It was the parents who asked for the change.', 'What matters here is the timing.'],
            commonMistakes: [
                { wrong: 'It was the teachers which asked for the change.', right: 'It was the teachers who asked for the change.', why: { ar: 'who للعاقل في الجملة المشقوقة.', en: 'Who is used for people in a cleft sentence.' } },
            ],
            practiceIds: ['c1-u3-l1-e1', 'c1-u3-l1-e2', 'c1-u3-l1-e5'],
        },
        {
            id: 'c1-g-reported-passive',
            level: 'C1',
            title: { ar: 'النقل غير المباشر والتنازل', en: 'Reported passives and concession' },
            explanation: {
                ar: ['It is said that / is believed to بتنقل الرأي من غير ما تتبناه.', 'while وalbeit للتنازل قبل الرد.'],
                en: ['It is said that and is believed to report a view without adopting it.', 'While and albeit concede a point before the reply.'],
            },
            examples: ['The scheme is believed to be under review.', 'While the cost is high, the benefits are long-term.'],
            commonMistakes: [
                { wrong: 'The plan is useful, albeit it is expensive.', right: 'The plan is useful, albeit expensive.', why: { ar: 'albeit بتيجي قبل الصفة مباشرة.', en: 'Albeit goes directly before the adjective.' } },
            ],
            practiceIds: ['c1-u4-l1-e1', 'c1-u4-l1-e2', 'c1-u4-l1-e4'],
        },
    ],
};
