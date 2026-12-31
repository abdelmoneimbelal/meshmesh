/** A2, unit 4 — now or always: the continuous, describing, and a level review. */
import type { Lesson } from './types';

export const A2_U4_LESSONS: Lesson[] = [
    {
        id: 'a2-u4-l1',
        level: 'A2',
        unitId: 'a2-u4',
        order: 1,
        title: { ar: 'دلوقتي ولا دايمًا؟', en: 'Now or always?' },
        skill: 'grammar',
        minutes: 15,
        difficulty: 2,
        objectives: [
            { ar: 'تفرّق بين المضارع البسيط والمستمر.', en: 'Tell the present simple from the continuous.' },
            { ar: 'توصف حاجة بتحصل دلوقتي.', en: 'Describe something happening now.' },
            { ar: 'تعرف الأفعال اللي مش بتاخد ing.', en: 'Know the verbs that do not take -ing.' },
        ],
        explanation: {
            ar: [
                'البسيط للعادة: I work every day. والمستمر للحظة: I am working now.',
                'الصيغة: am/is/are + الفعل + ing. وبنسأل: What are you doing?',
                'أفعال زي know وlike وwant مش بتاخد ing: بنقول I know، مش I am knowing.',
            ],
            en: [
                'The simple is for a habit: I work every day. The continuous is for a moment: I am working now.',
                'The form is am/is/are + verb + -ing. The question: What are you doing?',
                'Verbs like know, like and want do not take -ing: "I know", never "I am knowing".',
            ],
        },
        examples: [
            { text: 'I am reading a book now.', note: { ar: 'لحظة الكلام.', en: 'The moment of speaking.' } },
            { text: 'I read every evening.', note: { ar: 'عادة متكررة.', en: 'A repeated habit.' } },
            { text: 'She wants a coffee.', note: { ar: 'want مش بتاخد ing.', en: 'Want takes no -ing.' } },
        ],
        exercises: [
            { id: 'a2-u4-l1-e1', kind: 'choice', prompt: 'Right now I ___ to music.', options: ['am listening', 'listen', 'listened', 'listening'], answer: 0, explanation: { ar: 'right now بتطلب المستمر.', en: 'Right now calls for the continuous.' } },
            { id: 'a2-u4-l1-e2', kind: 'fill', prompt: 'Complete: She ___ (work) every day. Use the simple.', accepted: ['works'], explanation: { ar: 'every day عادة، والفعل بياخد s مع she.', en: 'Every day is a habit, and she takes the s.' } },
            { id: 'a2-u4-l1-e3', kind: 'choice', prompt: 'Which sentence is wrong?', options: ['I am knowing the answer.', 'I know the answer.', 'I am reading now.', 'I read every night.'], answer: 0, explanation: { ar: 'know مش بتاخد ing.', en: 'Know does not take -ing.' } },
            { id: 'a2-u4-l1-e4', kind: 'order', prompt: 'Put the words in order.', words: ['What', 'are', 'you', 'doing', 'now'], answer: 'What are you doing now', explanation: { ar: 'سؤال المستمر.', en: 'The continuous question.' } },
            { id: 'a2-u4-l1-e5', kind: 'fill', prompt: 'Complete: They ___ playing football. (be)', accepted: ['are'], explanation: { ar: 'they بتاخد are.', en: 'They takes are.' } },
            { id: 'a2-u4-l1-e6', kind: 'choice', prompt: 'Which sentence describes a habit?', options: ['I go to work by bus.', 'I am going to work now.', 'I went to work yesterday.', 'I am at work.'], answer: 0, explanation: { ar: 'الروتين في البسيط.', en: 'A routine uses the simple.' } },
        ],
        feedback: {
            ar: 'سؤال واحد يفرّق: هل بتحصل دلوقتي ولا كل يوم؟ دلوقتي = مستمر، كل يوم = بسيط.',
            en: 'One question decides it: now, or every day? Now is continuous; every day is simple.',
        },
    },
    {
        id: 'a2-u4-l2',
        level: 'A2',
        unitId: 'a2-u4',
        order: 2,
        title: { ar: 'الوصف والجو', en: 'Describing and the weather' },
        skill: 'vocabulary',
        minutes: 12,
        difficulty: 2,
        objectives: [
            { ar: 'توصف مكان أو شخص بصفات بسيطة.', en: 'Describe a place or a person with simple adjectives.' },
            { ar: 'تحكي عن الجو.', en: 'Talk about the weather.' },
            { ar: 'تستخدم very وquite بشكل صحيح.', en: 'Use very and quite correctly.' },
        ],
        explanation: {
            ar: [
                'صفات مفيدة: hot, cold, busy, quiet, clean, noisy, friendly, crowded.',
                'الجو: It is hot today. It is raining. It was cold yesterday.',
                'very بتقوّي الصفة، وquite بتخففها: very hot أشد من quite hot.',
            ],
            en: [
                'Useful adjectives: hot, cold, busy, quiet, clean, noisy, friendly, crowded.',
                'Weather: It is hot today. It is raining. It was cold yesterday.',
                'Very strengthens an adjective and quite softens it: very hot is stronger than quite hot.',
            ],
        },
        examples: [
            { text: 'The market is very crowded.', note: { ar: 'very + صفة.', en: 'Very plus an adjective.' } },
            { text: 'It is quite cold today.', note: { ar: 'quite بتخفف.', en: 'Quite softens it.' } },
            { text: 'The street is quiet in the morning.', note: { ar: 'وصف مكان.', en: 'Describing a place.' } },
        ],
        exercises: [
            { id: 'a2-u4-l2-e1', kind: 'match', prompt: 'Match each adjective with its opposite.', pairs: [{ left: 'hot', right: 'cold' }, { left: 'busy', right: 'quiet' }, { left: 'clean', right: 'dirty' }, { left: 'cheap', right: 'expensive' }], explanation: { ar: 'الأضداد بتثبت الصفة في الذاكرة.', en: 'Opposites fix an adjective in memory.' } },
            { id: 'a2-u4-l2-e2', kind: 'choice', prompt: 'It is ___ today: 40 degrees.', options: ['very hot', 'quite cold', 'very cold', 'quiet'], answer: 0, explanation: { ar: '40 درجة = حر شديد.', en: 'Forty degrees is very hot.' } },
            { id: 'a2-u4-l2-e3', kind: 'fill', prompt: 'Complete: The street is ___ in the morning, with no cars.', accepted: ['quiet'], explanation: { ar: 'من غير عربيات = هادي.', en: 'No cars means quiet.' } },
            { id: 'a2-u4-l2-e4', kind: 'order', prompt: 'Put the words in order.', words: ['The', 'market', 'is', 'very', 'crowded'], answer: 'The market is very crowded', explanation: { ar: 'very + الصفة.', en: 'Very plus the adjective.' } },
            { id: 'a2-u4-l2-e5', kind: 'choice', prompt: 'Which sentence talks about the weather?', options: ['It is raining.', 'It is a market.', 'It is my bag.', 'It is ten pounds.'], answer: 0, explanation: { ar: 'raining = جو.', en: 'Raining is weather.' } },
            { id: 'a2-u4-l2-e6', kind: 'fill', prompt: 'Complete with the opposite of "noisy": The library is ___.', accepted: ['quiet'], explanation: { ar: 'عكس noisy هو quiet.', en: 'The opposite of noisy is quiet.' } },
        ],
        feedback: {
            ar: 'لو حفظت الصفة وضدها، هتستخدمها أسرع. جرّب توصف مكان بتحبه في ثلاث صفات.',
            en: 'If you learn an adjective with its opposite, you use it faster. Describe a place you like in three adjectives.',
        },
    },
    {
        id: 'a2-u4-l3',
        level: 'A2',
        unitId: 'a2-u4',
        order: 3,
        title: { ar: 'مراجعة A2: كل اللي فات', en: 'A2 review: everything so far' },
        skill: 'grammar',
        minutes: 12,
        difficulty: 3,
        objectives: [
            { ar: 'تراجع الماضي والمقارنة والخطط والوصف.', en: 'Revise the past, comparison, plans and description.' },
            { ar: 'تقيس اللي ثبت واللي محتاج تكرار.', en: 'Measure what stuck and what needs another pass.' },
        ],
        explanation: {
            ar: ['المراجعة دي بتجمع الأربع وحدات في أسئلة قصيرة.', 'أي غلطة، ارجع لدرسها. مش عيب ترجع، العيب تكمل وإنت مش فاهم.'],
            en: ['This review mixes the four units in short questions.', 'For any mistake, go back to its lesson. Going back is not a failure; moving on without understanding is.'],
        },
        examples: [
            { text: 'I went by train.', note: { ar: 'الماضي.', en: 'The past.' } },
            { text: 'It is cheaper than the hotel.', note: { ar: 'المقارنة.', en: 'Comparison.' } },
            { text: 'We are going to eat out.', note: { ar: 'الخطط.', en: 'Plans.' } },
        ],
        exercises: [
            { id: 'a2-u4-l3-e1', kind: 'choice', prompt: 'Choose the correct sentence.', options: ['We are going to visit Aswan next month.', 'We going to visit Aswan next month.', 'We are go to visit Aswan next month.', 'We visit Aswan next month.'], answer: 0, explanation: { ar: 'are + going to + الفعل.', en: 'Are + going to + the verb.' } },
            { id: 'a2-u4-l3-e2', kind: 'fill', prompt: 'Complete with the past of "buy": I ___ a ticket yesterday.', accepted: ['bought'], explanation: { ar: 'buy في الماضي bought.', en: 'The past of buy is bought.' } },
            { id: 'a2-u4-l3-e3', kind: 'choice', prompt: 'Which sentence is about now?', options: ['I am waiting for the bus.', 'I wait for the bus every day.', 'I waited for the bus.', 'I will wait for the bus.'], answer: 0, explanation: { ar: 'المستمر للحظة الحالية.', en: 'The continuous is the present moment.' } },
            { id: 'a2-u4-l3-e4', kind: 'fill', prompt: 'Complete with the comparative of "good": This one is ___ than that one.', accepted: ['better'], explanation: { ar: 'good → better.', en: 'Good becomes better.' } },
            { id: 'a2-u4-l3-e5', kind: 'order', prompt: 'Put the words in order.', words: ['Did', 'you', 'buy', 'the', 'tickets'], answer: 'Did you buy the tickets', explanation: { ar: 'سؤال ماضي بـDid والفعل أصلي.', en: 'A past question with Did and the base verb.' } },
            { id: 'a2-u4-l3-e6', kind: 'choice', prompt: 'Choose the correct sentence.', options: ['The clinic is closed on Friday.', 'The clinic closed on Friday every week.', 'The clinic is close on Friday.', 'The clinic are closed on Friday.'], answer: 0, explanation: { ar: 'closed صفة، وis مع المفرد.', en: 'Closed is the adjective, and is goes with the singular.' } },
        ],
        feedback: {
            ar: 'خلصت أربع وحدات من A2. لو عديت المراجعة، إنت جاهز للوحدة اللي بعدها في المستوى اللي بعده.',
            en: 'You finished four A2 units. Pass this review and you are ready for what comes next in the level above.',
        },
    },
];
