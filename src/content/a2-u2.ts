/** A2, unit 2 — comparing, shopping, and a review of the level so far. */
import type { Lesson } from './types';

import { A2_LISTENING_LESSONS } from './a2-listening';

export const A2_U2_LESSONS: Lesson[] = [
    {
        id: 'a2-u2-l1',
        level: 'A2',
        unitId: 'a2-u2',
        order: 1,
        title: { ar: 'المقارنة: bigger وbetter', en: 'Comparing: bigger, better' },
        skill: 'grammar',
        minutes: 15,
        difficulty: 2,
        objectives: [
            { ar: 'تقارن بين حاجتين.', en: 'Compare two things.' },
            { ar: 'تعرف الصفات اللي بتاخد er واللي بتاخد more.', en: 'Know which adjectives take -er and which take more.' },
            { ar: 'تستخدم than صح.', en: 'Use than correctly.' },
        ],
        explanation: {
            ar: [
                'الصفة القصيرة بتاخد er + than: cheap → cheaper than، big → bigger than (بنضاعف الحرف الأخير).',
                'الصفة الطويلة بتاخد more: expensive → more expensive than.',
                'فيه شواذ: good → better، bad → worse. ودول لازم تتحفظ.',
            ],
            en: [
                'A short adjective takes -er + than: cheap → cheaper than, big → bigger than (the last letter doubles).',
                'A long adjective takes more: expensive → more expensive than.',
                'A few are irregular: good → better, bad → worse. Learn them as they are.',
            ],
        },
        examples: [
            { text: 'This bag is cheaper than that one.', note: { ar: 'صفة قصيرة + er.', en: 'A short adjective with -er.' } },
            { text: 'The train is more comfortable than the bus.', note: { ar: 'صفة طويلة + more.', en: 'A long adjective with more.' } },
            { text: 'Today is better than yesterday.', note: { ar: 'good بقت better.', en: 'Good becomes better.' } },
        ],
        exercises: [
            { id: 'a2-u2-l1-e1', kind: 'choice', prompt: 'This phone is ___ than that one.', options: ['cheaper', 'more cheap', 'cheapest', 'cheap'], answer: 0, explanation: { ar: 'cheap صفة قصيرة، فبتاخد er.', en: 'Cheap is short, so it takes -er.' } },
            { id: 'a2-u2-l1-e2', kind: 'fill', prompt: 'Complete: The hotel is ___ expensive than the hostel.', accepted: ['more'], explanation: { ar: 'expensive صفة طويلة، فبتاخد more.', en: 'Expensive is long, so it takes more.' } },
            { id: 'a2-u2-l1-e3', kind: 'choice', prompt: 'What is the comparative of "good"?', options: ['better', 'gooder', 'more good', 'best'], answer: 0, explanation: { ar: 'good شاذة: better.', en: 'Good is irregular: better.' } },
            { id: 'a2-u2-l1-e4', kind: 'order', prompt: 'Put the words in order.', words: ['Cairo', 'is', 'bigger', 'than', 'Aswan'], answer: 'Cairo is bigger than Aswan', explanation: { ar: 'bigger than للمقارنة.', en: 'Bigger than makes the comparison.' } },
            { id: 'a2-u2-l1-e5', kind: 'fill', prompt: 'Complete with the comparative of "bad": This road is ___ than the other one.', accepted: ['worse'], explanation: { ar: 'bad شاذة: worse.', en: 'Bad is irregular: worse.' } },
            { id: 'a2-u2-l1-e6', kind: 'choice', prompt: 'Choose the correct sentence.', options: ['The bus is slower than the train.', 'The bus is more slow than the train.', 'The bus is slow than the train.', 'The bus is slower that the train.'], answer: 0, explanation: { ar: 'slow قصيرة → slower، ومعاها than مش that.', en: 'Slow is short, so slower, and the word is than.' } },
        ],
        feedback: {
            ar: 'قاعدة سريعة: كلمة من مقطع واحد خد er، وكلمة طويلة خد more. والشواذ اتحفظهم وخلاص.',
            en: 'A quick rule: one-syllable adjectives take -er, long ones take more. The irregulars you simply learn.',
        },
    },
    {
        id: 'a2-u2-l2',
        level: 'A2',
        unitId: 'a2-u2',
        order: 2,
        title: { ar: 'الشراء والفلوس', en: 'Shopping and money' },
        skill: 'vocabulary',
        minutes: 12,
        difficulty: 2,
        objectives: [
            { ar: 'تسأل عن السعر وتفاصل بلطف.', en: 'Ask a price and negotiate politely.' },
            { ar: 'تستخدم كلمات المقاس والدفع.', en: 'Use size and payment words.' },
            { ar: 'تفهم إعلان تخفيض بسيط.', en: 'Understand a simple discount notice.' },
        ],
        explanation: {
            ar: [
                'كلمات الشراء: price, size, cash, card, change, discount, receipt.',
                'أسئلة السوق: How much is this? Do you have a bigger size? Can I pay by card?',
                'change معناه الباقي، مش التغيير. لو دفعت 50 وحاجة بـ40، الباقي 10.',
            ],
            en: [
                'Shopping words: price, size, cash, card, change, discount, receipt.',
                'Market questions: How much is this? Do you have a bigger size? Can I pay by card?',
                'Change here means the money back, not a modification. Pay 50 for something costing 40 and your change is 10.',
            ],
        },
        examples: [
            { text: 'Do you have this in a bigger size?', note: { ar: 'سؤال المقاس.', en: 'Asking about size.' } },
            { text: 'Can I pay by card?', note: { ar: 'طريقة الدفع.', en: 'Asking about payment.' } },
            { text: 'Keep the change.', note: { ar: 'سيب الباقي.', en: 'Keep the money back.' } },
        ],
        exercises: [
            { id: 'a2-u2-l2-e1', kind: 'match', prompt: 'Match each word with its meaning.', pairs: [{ left: 'price', right: 'سعر' }, { left: 'cash', right: 'كاش' }, { left: 'change', right: 'الباقي' }, { left: 'receipt', right: 'فاتورة' }], explanation: { ar: 'كلمات بتسمعها عند الكاشير.', en: 'Words you hear at the till.' } },
            { id: 'a2-u2-l2-e2', kind: 'choice', prompt: 'You pay 50 pounds for a shirt that costs 40. What is the change?', options: ['10 pounds', '40 pounds', '50 pounds', '90 pounds'], answer: 0, explanation: { ar: 'الباقي 50 − 40 = 10.', en: 'The change is 50 minus 40.' } },
            { id: 'a2-u2-l2-e3', kind: 'fill', prompt: 'Complete: Can I pay ___ card?', accepted: ['by'], explanation: { ar: 'الدفع بالكارت: pay by card.', en: 'Paying with a card is "pay by card".' } },
            { id: 'a2-u2-l2-e4', kind: 'choice', prompt: 'Which question asks about size?', options: ['Do you have a bigger size?', 'How much is it?', 'Can I pay by card?', 'Where is the till?'], answer: 0, explanation: { ar: 'السؤال عن المقاس.', en: 'That one asks about size.' } },
            { id: 'a2-u2-l2-e5', kind: 'order', prompt: 'Put the words in order.', words: ['How', 'much', 'is', 'this', 'bag'], answer: 'How much is this bag', explanation: { ar: 'سؤال السعر.', en: 'Asking the price.' } },
            { id: 'a2-u2-l2-e6', kind: 'fill', prompt: 'Complete: Can I have the ___, please? (the paper you get after paying)', accepted: ['receipt'], explanation: { ar: 'الورقة اللي بتاخدها بعد الدفع هي receipt.', en: 'The paper you get after paying is the receipt.' } },
        ],
        feedback: {
            ar: 'لو عرفت تسأل عن السعر والمقاس وتدفع بالكارت، إنت تقدر تشتري لوحدك في أي بلد.',
            en: 'If you can ask a price, ask for a size and pay by card, you can shop on your own anywhere.',
        },
    },
    {
        id: 'a2-u2-l3',
        level: 'A2',
        unitId: 'a2-u2',
        order: 3,
        title: { ar: 'مراجعة A2', en: 'A2 review' },
        skill: 'grammar',
        minutes: 12,
        difficulty: 2,
        objectives: [
            { ar: 'تراجع الماضي والمقارنة وكلمات السفر في درس واحد.', en: 'Revise the past, comparison and travel words together.' },
            { ar: 'تلاقي الغلطة وتصلّحها.', en: 'Find the mistake and fix it.' },
        ],
        explanation: {
            ar: ['المراجعة بتختبر اللي فات مش حاجة جديدة.', 'أي سؤال تغلط فيه، ارجع لدرسه قبل ما تكمل.'],
            en: ['A review tests what came before, not something new.', 'For any question you miss, go back to its lesson before moving on.'],
        },
        examples: [
            { text: 'I went by train.', note: { ar: 'من درس السفر.', en: 'From the travel lesson.' } },
            { text: 'It is cheaper than the hotel.', note: { ar: 'من درس المقارنة.', en: 'From the comparison lesson.' } },
            { text: 'Did you see the film?', note: { ar: 'من درس الماضي.', en: 'From the past lesson.' } },
        ],
        exercises: [
            { id: 'a2-u2-l3-e1', kind: 'choice', prompt: 'Choose the correct sentence.', options: ['We went to Aswan last year.', 'We go to Aswan last year.', 'We did go to Aswan last year.', 'We are go to Aswan last year.'], answer: 0, explanation: { ar: 'last year بتطلب الماضي.', en: 'Last year needs the past.' } },
            { id: 'a2-u2-l3-e2', kind: 'fill', prompt: 'Complete with the comparative of "cheap": The bus is ___ than the plane.', accepted: ['cheaper'], explanation: { ar: 'cheap → cheaper.', en: 'Cheap becomes cheaper.' } },
            { id: 'a2-u2-l3-e3', kind: 'choice', prompt: 'Which question is correct?', options: ['Did you buy the ticket?', 'Did you bought the ticket?', 'Do you bought the ticket?', 'You bought the ticket?'], answer: 0, explanation: { ar: 'بعد did الفعل أصلي.', en: 'After did the verb is in its base form.' } },
            { id: 'a2-u2-l3-e4', kind: 'fill', prompt: 'Complete: I paid 60 and the shirt was 50, so the change is ___ pounds.', accepted: ['10', 'ten'], explanation: { ar: '60 − 50 = 10.', en: '60 minus 50 is 10.' } },
            { id: 'a2-u2-l3-e5', kind: 'order', prompt: 'Put the words in order.', words: ['The', 'train', 'is', 'more', 'comfortable', 'than', 'the', 'bus'], answer: 'The train is more comfortable than the bus', explanation: { ar: 'صفة طويلة + more + than.', en: 'A long adjective with more and than.' } },
            { id: 'a2-u2-l3-e6', kind: 'choice', prompt: 'Choose the correct sentence.', options: ['She didn’t come yesterday.', 'She didn’t came yesterday.', 'She don’t come yesterday.', 'She not come yesterday.'], answer: 0, explanation: { ar: 'didn’t + الفعل الأصلي.', en: 'Didn’t + the base verb.' } },
        ],
        feedback: {
            ar: 'لو عديت المراجعة، إنت جاهز للوحدة اللي بعدها. لو لأ، الدرس اللي غلطت فيه هو خطوتك الجاية.',
            en: 'If you passed the review, you are ready for the next unit. If not, the lesson you missed is your next step.',
        },
    },
    ...A2_LISTENING_LESSONS.filter((l) => l.unitId === 'a2-u2'),
];
