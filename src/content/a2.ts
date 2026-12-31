/** A2 — elementary. Two units written; the level grows in the same phase. */
import type { LevelPackage } from './types';
import { A2_U1_LESSONS } from './a2-u1';
import { A2_U2_LESSONS } from './a2-u2';

export const A2: LevelPackage = {
    version: 1,
    level: 'A2',
    title: { ar: 'المستوى الأساسي', en: 'Elementary' },
    units: [
        {
            id: 'a2-u1',
            level: 'A2',
            order: 1,
            title: { ar: 'الماضي', en: 'The past' },
            summary: { ar: 'تحكي عن حاجة حصلت: مشيت، شفت، واكلت. وكلمات السفر.', en: 'Talk about what happened: went, saw, ate. Plus travel words.' },
            lessonIds: A2_U1_LESSONS.map((l) => l.id),
        },
        {
            id: 'a2-u2',
            level: 'A2',
            order: 2,
            title: { ar: 'المقارنة والشراء', en: 'Comparing and shopping' },
            summary: { ar: 'تقارن بين حاجتين، وتشتري، وتفهم إعلان تخفيض.', en: 'Compare two things, shop, and read a discount notice.' },
            lessonIds: A2_U2_LESSONS.map((l) => l.id),
        },
    ],
    lessons: [...A2_U1_LESSONS, ...A2_U2_LESSONS],
    vocabulary: [
        { id: 'a2-w-ticket', level: 'A2', word: 'ticket', meaning: { ar: 'تذكرة' }, ipa: '/ˈtɪkɪt/', example: 'The ticket was 200 pounds.', category: 'travel' },
        { id: 'a2-w-luggage', level: 'A2', word: 'luggage', meaning: { ar: 'شنط السفر' }, ipa: '/ˈlʌɡɪdʒ/', example: 'My luggage is heavy.', category: 'travel' },
        { id: 'a2-w-station', level: 'A2', word: 'station', meaning: { ar: 'محطة' }, ipa: '/ˈsteɪʃn/', example: 'The train leaves from the station.', category: 'travel' },
        { id: 'a2-w-airport', level: 'A2', word: 'airport', meaning: { ar: 'مطار' }, ipa: '/ˈeəpɔːt/', example: 'We arrived at the airport early.', category: 'travel' },
        { id: 'a2-w-arrive', level: 'A2', word: 'arrive', meaning: { ar: 'يوصل' }, ipa: '/əˈraɪv/', example: 'I arrived in Aswan on Friday.', category: 'travel' },
        { id: 'a2-w-stay', level: 'A2', word: 'stay', meaning: { ar: 'يقعد / يقيم' }, ipa: '/steɪ/', example: 'I am staying for three nights.', category: 'travel' },
        { id: 'a2-w-buy', level: 'A2', word: 'buy', meaning: { ar: 'يشتري' }, ipa: '/baɪ/', example: 'I want to buy a ticket.', category: 'shopping' },
        { id: 'a2-w-pay', level: 'A2', word: 'pay', meaning: { ar: 'يدفع' }, ipa: '/peɪ/', example: 'Can I pay by card?', category: 'shopping' },
        { id: 'a2-w-price', level: 'A2', word: 'price', meaning: { ar: 'سعر' }, ipa: '/praɪs/', example: 'The price is too high.', category: 'shopping' },
        { id: 'a2-w-size', level: 'A2', word: 'size', meaning: { ar: 'مقاس' }, ipa: '/saɪz/', example: 'Do you have a bigger size?', category: 'shopping' },
        { id: 'a2-w-change', level: 'A2', word: 'change', meaning: { ar: 'الباقي' }, ipa: '/tʃeɪndʒ/', example: 'Here is your change.', category: 'shopping' },
        { id: 'a2-w-receipt', level: 'A2', word: 'receipt', meaning: { ar: 'فاتورة' }, ipa: '/rɪˈsiːt/', example: 'Can I have the receipt?', category: 'shopping' },
        { id: 'a2-w-cheaper', level: 'A2', word: 'cheaper', meaning: { ar: 'أرخص' }, ipa: '/ˈtʃiːpə/', example: 'This bag is cheaper.', category: 'comparing' },
        { id: 'a2-w-better', level: 'A2', word: 'better', meaning: { ar: 'أفضل' }, ipa: '/ˈbetə/', example: 'Today is better than yesterday.', category: 'comparing' },
        { id: 'a2-w-expensive', level: 'A2', word: 'expensive', meaning: { ar: 'غالي' }, ipa: '/ɪkˈspensɪv/', example: 'The hotel is more expensive.', category: 'comparing' },
        { id: 'a2-w-comfortable', level: 'A2', word: 'comfortable', meaning: { ar: 'مريح' }, ipa: '/ˈkʌmftəbl/', example: 'The train is more comfortable.', category: 'comparing' },
        { id: 'a2-w-yesterday', level: 'A2', word: 'yesterday', meaning: { ar: 'امبارح' }, ipa: '/ˈjestədeɪ/', example: 'I saw him yesterday.', category: 'time' },
        { id: 'a2-w-week', level: 'A2', word: 'week', meaning: { ar: 'أسبوع' }, ipa: '/wiːk/', example: 'I went last week.', category: 'time' },
        { id: 'a2-w-river', level: 'A2', word: 'river', meaning: { ar: 'نهر' }, ipa: '/ˈrɪvə/', example: 'The river is beautiful.', category: 'places' },
        { id: 'a2-w-weather', level: 'A2', word: 'weather', meaning: { ar: 'جو' }, ipa: '/ˈweðə/', example: 'The weather is hot.', category: 'daily' },
    ],
    grammar: [
        {
            id: 'a2-g-past-simple',
            level: 'A2',
            title: { ar: 'الماضي البسيط', en: 'The past simple' },
            explanation: {
                ar: ['للحاجة اللي خلصت: I went, she saw.', 'النفي والسؤال بـdid + الفعل الأصلي.'],
                en: ['For something finished: I went, she saw.', 'Negatives and questions use did + the base verb.'],
            },
            examples: ['I went to Alexandria.', 'She didn’t come.', 'Did you see the film?'],
            commonMistakes: [
                { wrong: 'Did you went?', right: 'Did you go?', why: { ar: 'بعد did الفعل أصلي.', en: 'After did the verb is in its base form.' } },
                { wrong: 'I didn’t went.', right: 'I didn’t go.', why: { ar: 'نفس السبب في النفي.', en: 'The same rule in the negative.' } },
            ],
            practiceIds: ['a2-u1-l1-e1', 'a2-u1-l1-e3', 'a2-u2-l3-e6'],
        },
        {
            id: 'a2-g-comparatives',
            level: 'A2',
            title: { ar: 'المقارنة', en: 'Comparatives' },
            explanation: {
                ar: ['صفة قصيرة + er + than، وصفة طويلة + more + than.', 'شواذ: good → better، bad → worse.'],
                en: ['Short adjective + er + than; long adjective + more + than.', 'Irregulars: good → better, bad → worse.'],
            },
            examples: ['cheaper than', 'more expensive than', 'better than'],
            commonMistakes: [
                { wrong: 'more cheaper', right: 'cheaper', why: { ar: 'مينفعش تجمع er وmore في نفس الكلمة.', en: 'You cannot use -er and more together.' } },
                { wrong: 'bigger that', right: 'bigger than', why: { ar: 'الكلمة than مش that.', en: 'The word is than, not that.' } },
            ],
            practiceIds: ['a2-u2-l1-e1', 'a2-u2-l1-e4', 'a2-u2-l1-e6'],
        },
        {
            id: 'a2-g-travel-prepositions',
            level: 'A2',
            title: { ar: 'حروف السفر: by / from / at', en: 'Travel prepositions' },
            explanation: {
                ar: ['by للوسيلة: by train. from للمصدر: leaves from the station. at للنقطة: at the airport.'],
                en: ['By for the means: by train. From for the origin: leaves from the station. At for a point: at the airport.'],
            },
            examples: ['by bus', 'from the station', 'at the airport'],
            commonMistakes: [
                { wrong: 'I go with train.', right: 'I go by train.', why: { ar: 'الوسيلة بـby.', en: 'The means takes by.' } },
            ],
            practiceIds: ['a2-u1-l2-e2', 'a2-u1-l2-e5'],
        },
    ],
};
