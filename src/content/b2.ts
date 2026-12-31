/** B2 — upper intermediate. Four units: work, city, news, society. */
import type { LevelPackage } from './types';
import { B2_U1_LESSONS } from './b2-u1';
import { B2_U2_LESSONS } from './b2-u2';
import { B2_U3_LESSONS } from './b2-u3';
import { B2_U4_LESSONS } from './b2-u4';
import { B2_LISTENING_LESSONS } from './b2-listening';

export const B2: LevelPackage = {
    version: 2,
    level: 'B2',
    title: { ar: 'المستوى فوق المتوسط', en: 'Upper intermediate' },
    units: [
        {
            id: 'b2-u1',
            level: 'B2',
            order: 1,
            title: { ar: 'الشغل والتواصل', en: 'Work and communication' },
            summary: { ar: 'تستخدم المجهول، وتقرا مقال عن الشغل من البيت، وتكتب إيميل رسمي.', en: 'Use the passive, read an article about working from home, and write a formal email.' },
            lessonIds: [...B2_U1_LESSONS, ...B2_LISTENING_LESSONS.filter((l) => l.unitId === 'b2-u1')].map((l) => l.id),
        },
        {
            id: 'b2-u2',
            level: 'B2',
            order: 2,
            title: { ar: 'المدينة والبيئة', en: 'City and environment' },
            summary: { ar: 'تتكلم عن موقف خيالي، وتقرا عن مدينة منعت العربيات، وتناقش قرار.', en: 'Talk about imagined situations, read about a city that closed streets to cars, and discuss a decision.' },
            lessonIds: [...B2_U2_LESSONS, ...B2_LISTENING_LESSONS.filter((l) => l.unitId === 'b2-u2')].map((l) => l.id),
        },
        {
            id: 'b2-u3',
            level: 'B2',
            order: 3,
            title: { ar: 'الأخبار والإعلام', en: 'News and media' },
            summary: { ar: 'تنقل كلام حد، وتقرا خبر وتعرف مصدره، وتلخص مقال.', en: 'Report what someone said, read a news report and its sources, and summarise an article.' },
            lessonIds: [...B2_U3_LESSONS, ...B2_LISTENING_LESSONS.filter((l) => l.unitId === 'b2-u3')].map((l) => l.id),
        },
        {
            id: 'b2-u4',
            level: 'B2',
            order: 4,
            title: { ar: 'المجتمع والعلاقات', en: 'Society and relationships' },
            summary: { ar: 'توصف وتستنتج، وتقرا مقال رأي، وتدافع عن موقف.', en: 'Describe and draw conclusions, read an opinion piece, and defend a position.' },
            lessonIds: [...B2_U4_LESSONS, ...B2_LISTENING_LESSONS.filter((l) => l.unitId === 'b2-u4')].map((l) => l.id),
        },
    ],
    lessons: [...B2_U1_LESSONS, ...B2_U2_LESSONS, ...B2_U3_LESSONS, ...B2_U4_LESSONS, ...B2_LISTENING_LESSONS],
    vocabulary: [
        { id: 'b2-w-output', level: 'B2', word: 'output', meaning: { ar: 'الإنتاج / المخرجات' }, ipa: '/ˈaʊtpʊt/', example: 'Output rose after the change.', category: 'work' },
        { id: 'b2-w-commute', level: 'B2', word: 'commute', meaning: { ar: 'مشوار الشغل' }, ipa: '/kəˈmjuːt/', example: 'My commute takes forty minutes.', category: 'work' },
        { id: 'b2-w-flexible', level: 'B2', word: 'flexible', meaning: { ar: 'مرن' }, ipa: '/ˈfleksəbl/', example: 'The hours are flexible.', category: 'work' },
        { id: 'b2-w-deadline', level: 'B2', word: 'deadline', meaning: { ar: 'آخر ميعاد' }, ipa: '/ˈdedlaɪn/', example: 'The deadline is Friday.', category: 'work' },
        { id: 'b2-w-evidence', level: 'B2', word: 'evidence', meaning: { ar: 'دليل' }, ipa: '/ˈevɪdəns/', example: 'The report gives evidence of change.', category: 'discussion' },
        { id: 'b2-w-traffic', level: 'B2', word: 'traffic', meaning: { ar: 'مرور / زحمة' }, ipa: '/ˈtræfɪk/', example: 'Traffic fell by thirty per cent.', category: 'city' },
        { id: 'b2-w-pollution', level: 'B2', word: 'pollution', meaning: { ar: 'تلوث' }, ipa: '/pəˈluːʃn/', example: 'Air pollution is worse in winter.', category: 'city' },
        { id: 'b2-w-pedestrian', level: 'B2', word: 'pedestrian', meaning: { ar: 'ماشي على رجليه' }, ipa: '/pəˈdestriən/', example: 'The street is open to pedestrians.', category: 'city' },
        { id: 'b2-w-scheme', level: 'B2', word: 'scheme', meaning: { ar: 'خطة / مشروع' }, ipa: '/skiːm/', example: 'The scheme started last spring.', category: 'city' },
        { id: 'b2-w-objection', level: 'B2', word: 'objection', meaning: { ar: 'اعتراض' }, ipa: '/əbˈdʒekʃn/', example: 'The main objection is cost.', category: 'discussion' },
        { id: 'b2-w-source', level: 'B2', word: 'source', meaning: { ar: 'مصدر' }, ipa: '/sɔːs/', example: 'Name your source in the report.', category: 'media' },
        { id: 'b2-w-claim', level: 'B2', word: 'claim', meaning: { ar: 'ادعاء / يزعم' }, ipa: '/kleɪm/', example: 'The claim was not confirmed.', category: 'media' },
        { id: 'b2-w-persuade', level: 'B2', word: 'persuade', meaning: { ar: 'يقنع' }, ipa: '/pəˈsweɪd/', example: 'He tried to persuade the council.', category: 'discussion' },
        { id: 'b2-w-isolate', level: 'B2', word: 'isolate', meaning: { ar: 'يعزل' }, ipa: '/ˈaɪsəleɪt/', example: 'Long hours isolate people.', category: 'society' },
        { id: 'b2-w-adapt', level: 'B2', word: 'adapt', meaning: { ar: 'يتكيف / يعدّل' }, ipa: '/əˈdæpt/', example: 'Shops adapted to the change.', category: 'society' },
        { id: 'b2-w-responsible', level: 'B2', word: 'responsible', meaning: { ar: 'مسؤول' }, ipa: '/rɪˈspɒnsəbl/', example: 'Who is responsible for the road?', category: 'society' },
    ],
    grammar: [
        {
            id: 'b2-g-passive',
            level: 'B2',
            title: { ar: 'المبني للمجهول', en: 'The passive' },
            explanation: {
                ar: ['be + التصريف التالت، وبنستخدمه لما الفاعل مش مهم أو مش معروف.', 'لو الفاعل مهم، قوله بـby.'],
                en: ['Be plus a past participle, used when the doer is unknown or unimportant.', 'If the doer matters, name it with by.'],
            },
            examples: ['The meeting was cancelled.', 'The report was sent yesterday.', 'The new system will be tested next week.'],
            commonMistakes: [
                { wrong: 'The report was wrote yesterday.', right: 'The report was written yesterday.', why: { ar: 'المجهول بياخد التصريف التالت مش الماضي.', en: 'The passive takes the past participle, not the past simple.' } },
            ],
            practiceIds: ['b2-u1-l1-e2', 'b2-u1-l1-e3', 'b2-u1-l1-e6'],
        },
        {
            id: 'b2-g-second-conditional',
            level: 'B2',
            title: { ar: 'الشرط التاني', en: 'The second conditional' },
            explanation: {
                ar: ['if + ماضي بسيط، والنتيجة would + فعل، للموقف الخيالي أو غير المحتمل.', 'في الرسمي بنقول if I were.'],
                en: ['If plus the past simple with would in the result, for imagined or unlikely situations.', 'Formal use takes if I were.'],
            },
            examples: ['If the city had more buses, fewer people would drive.', 'If I were the mayor, I would close the centre to cars.'],
            commonMistakes: [
                { wrong: 'If we planted trees, the street will be cooler.', right: 'If we planted trees, the street would be cooler.', why: { ar: 'الشرط التاني بيتقفل بـwould.', en: 'The second conditional closes with would.' } },
            ],
            practiceIds: ['b2-u2-l1-e1', 'b2-u2-l1-e2', 'b2-u2-l1-e3'],
        },
        {
            id: 'b2-g-reported-speech',
            level: 'B2',
            title: { ar: 'الكلام المنقول', en: 'Reported speech' },
            explanation: {
                ar: ['الزمن بيرجع خطوة بعد said/told، وtell بياخد مفعول.', 'السؤال بيتحول لجملة من غير did.'],
                en: ['The tense steps back after said or told, and tell takes a person.', 'A question becomes a statement with no did.'],
            },
            examples: ['She said she was tired.', 'She told me she had sent the report.', 'He asked where I lived.'],
            commonMistakes: [
                { wrong: 'She said me the news.', right: 'She told me the news.', why: { ar: 'say مش بتاخد مفعول، tell بتاخد.', en: 'Say takes no person; tell does.' } },
                { wrong: 'He asked when did the meeting start.', right: 'He asked when the meeting started.', why: { ar: 'السؤال المنقول مفيش فيه did.', en: 'Reported questions drop did.' } },
            ],
            practiceIds: ['b2-u3-l1-e1', 'b2-u3-l1-e4', 'b2-u3-l1-e5'],
        },
        {
            id: 'b2-g-relative-deduction',
            level: 'B2',
            title: { ar: 'الواصلة والاستنتاج', en: 'Relative clauses and deduction' },
            explanation: {
                ar: ['الواصلة المحددة بدون فاصلة، وغير المحددة بين فاصلتين ومفيش فيها that.', 'must be للاستنتاج القوي، might be للممكن، can’t be للمستحيل.'],
                en: ['A defining relative clause takes no commas; a non-defining one sits between commas and never takes that.', 'Must be is a strong conclusion, might be is possible, can’t be is impossible.'],
            },
            examples: ['The woman who called you is my aunt.', 'My neighbour, who is a nurse, works nights.', 'She can’t be at home; her car is gone.'],
            commonMistakes: [
                { wrong: 'My brother, that lives in Cairo, is a teacher.', right: 'My brother, who lives in Cairo, is a teacher.', why: { ar: 'الإضافة بين فاصلتين بتاخد who مش that.', en: 'Extra information between commas takes who, not that.' } },
            ],
            practiceIds: ['b2-u4-l1-e2', 'b2-u4-l1-e3', 'b2-u4-l1-e5'],
        },
    ],
};
