/** A2, unit 1 — the past: where you went, what you did, and a trip to read. */
import type { Lesson } from './types';

import { A2_LISTENING_LESSONS } from './a2-listening';

export const A2_U1_LESSONS: Lesson[] = [
    {
        id: 'a2-u1-l1',
        level: 'A2',
        unitId: 'a2-u1',
        order: 1,
        title: { ar: 'الماضي البسيط: went وsaw', en: 'The past simple: went, saw' },
        skill: 'grammar',
        minutes: 15,
        difficulty: 2,
        objectives: [
            { ar: 'تحكي عن حاجة حصلت وخلصت.', en: 'Talk about something that happened and finished.' },
            { ar: 'تعرف شكل الماضي للأفعال الشائعة.', en: 'Know the past form of common verbs.' },
            { ar: 'تنفي وت سأل في الماضي.', en: 'Make negatives and questions in the past.' },
        ],
        explanation: {
            ar: [
                'الماضي البسيط للحاجة اللي خلصت: I went to Alexandria last week.',
                'أفعال كتير بتاخد ed: work → worked، play → played. وفيه أفعال شاذة لازم تتحفظ: go → went، see → saw، eat → ate، have → had.',
                'النفي والسؤال بيستخدموا did: I didn’t go. Did you go? ولما did تيجي، الفعل يرجع لأصله: Did you go? مش Did you went?',
            ],
            en: [
                'The past simple is for something finished: I went to Alexandria last week.',
                'Many verbs add -ed: work → worked, play → played. Some are irregular and must be learned: go → went, see → saw, eat → ate, have → had.',
                'Negatives and questions use did: I didn’t go. Did you go? After did the verb returns to its base form: Did you go? not Did you went?',
            ],
        },
        examples: [
            { text: 'I went to the market yesterday.', note: { ar: 'فعل شاذ + وقت ماضي.', en: 'An irregular verb with a past time.' } },
            { text: 'She didn’t come to the party.', note: { ar: 'النفي بـdidn’t والفعل أصلي.', en: 'Negative with didn’t and the base verb.' } },
            { text: 'Did you see the film?', note: { ar: 'السؤال بـDid والفعل أصلي.', en: 'Question with Did and the base verb.' } },
        ],
        exercises: [
            { id: 'a2-u1-l1-e1', kind: 'choice', prompt: 'Choose the correct sentence.', options: ['I went to Cairo last week.', 'I go to Cairo last week.', 'I did went to Cairo last week.', 'I am went to Cairo last week.'], answer: 0, explanation: { ar: 'last week بتطلب الماضي: went.', en: 'Last week needs the past: went.' } },
            { id: 'a2-u1-l1-e2', kind: 'fill', prompt: 'Complete with the past of "see": I ___ my friend yesterday.', accepted: ['saw'], explanation: { ar: 'see في الماضي saw.', en: 'The past of see is saw.' } },
            { id: 'a2-u1-l1-e3', kind: 'choice', prompt: 'Which question is correct?', options: ['Did you go to the market?', 'Did you went to the market?', 'Do you went to the market?', 'You did go to the market?'], answer: 0, explanation: { ar: 'بعد did الفعل بيرجع لأصله.', en: 'After did the verb goes back to its base form.' } },
            { id: 'a2-u1-l1-e4', kind: 'fill', prompt: 'Make it negative: I ___ (not / go) to work yesterday.', accepted: ['didn’t go', "didn't go"], explanation: { ar: 'didn’t + الفعل الأصلي.', en: 'Didn’t + the base verb.' } },
            { id: 'a2-u1-l1-e5', kind: 'order', prompt: 'Put the words in order.', words: ['She', 'didn’t', 'eat', 'breakfast', 'today'], answer: 'She didn’t eat breakfast today', explanation: { ar: 'didn’t ثم الفعل الأصلي.', en: 'Didn’t then the base verb.' } },
            { id: 'a2-u1-l1-e6', kind: 'choice', prompt: 'What is the past of "have"?', options: ['had', 'haved', 'have', 'has'], answer: 0, explanation: { ar: 'have في الماضي had.', en: 'The past of have is had.' } },
        ],
        feedback: {
            ar: 'الخبر الحلو إن القاعدة واحدة لكل الأفعال: did + الفعل الأصلي. الشاذة بس هي اللي تتحفظ.',
            en: 'The good news is one rule covers every verb: did + the base form. Only the irregular forms need learning.',
        },
    },
    {
        id: 'a2-u1-l2',
        level: 'A2',
        unitId: 'a2-u1',
        order: 2,
        title: { ar: 'السفر والرحلة', en: 'Travel and trips' },
        skill: 'vocabulary',
        minutes: 12,
        difficulty: 2,
        objectives: [
            { ar: 'تستخدم كلمات السفر الأساسية.', en: 'Use the core travel words.' },
            { ar: 'تحكي عن رحلة في جمل قصيرة.', en: 'Describe a trip in short sentences.' },
            { ar: 'تسأل عن ميعاد وسعر تذكرة.', en: 'Ask about a time and a ticket price.' },
        ],
        explanation: {
            ar: [
                'كلمات السفر: ticket, train, bus, plane, station, airport, luggage, passport.',
                'الأسئلة اللي بتتكرر: How much is a ticket? What time does it leave? Where do I change?',
                'بنقول by للوسيلة: by train، by bus، by plane. وon foot للمشي.',
            ],
            en: [
                'Travel words: ticket, train, bus, plane, station, airport, luggage, passport.',
                'The questions you repeat: How much is a ticket? What time does it leave? Where do I change?',
                'By marks the means: by train, by bus, by plane. On foot for walking.',
            ],
        },
        examples: [
            { text: 'I travelled by train.', note: { ar: 'by + الوسيلة.', en: 'By + the means.' } },
            { text: 'How much is a ticket to Aswan?', note: { ar: 'سؤال سعر لتذكرة.', en: 'Asking a ticket price.' } },
            { text: 'The bus leaves from the station.', note: { ar: 'leaves from + المكان.', en: 'Leaves from + the place.' } },
        ],
        exercises: [
            { id: 'a2-u1-l2-e1', kind: 'match', prompt: 'Match each word with its meaning.', pairs: [{ left: 'ticket', right: 'تذكرة' }, { left: 'luggage', right: 'شنط' }, { left: 'airport', right: 'مطار' }, { left: 'station', right: 'محطة' }], explanation: { ar: 'دي كلمات هتلاقيها في أي رحلة.', en: 'These come up on any trip.' } },
            { id: 'a2-u1-l2-e2', kind: 'choice', prompt: 'I go to Alexandria ___ train.', options: ['by', 'in', 'on', 'with'], answer: 0, explanation: { ar: 'by + وسيلة المواصلات.', en: 'By + the means of transport.' } },
            { id: 'a2-u1-l2-e3', kind: 'fill', prompt: 'Complete the question: How much is a ___ to Aswan?', accepted: ['ticket'], explanation: { ar: 'اللي بنشتريه للسفر هو ticket.', en: 'The thing you buy for travel is a ticket.' } },
            { id: 'a2-u1-l2-e4', kind: 'order', prompt: 'Put the words in order.', words: ['What', 'time', 'does', 'the', 'train', 'leave'], answer: 'What time does the train leave', explanation: { ar: 'السؤال عن ميعاد القيام.', en: 'Asking the departure time.' } },
            { id: 'a2-u1-l2-e5', kind: 'choice', prompt: 'Where do you show your passport?', options: ['At the airport', 'At the market', 'At the cafe', 'At the school'], answer: 0, explanation: { ar: 'الجواز بيتشاف في المطار.', en: 'A passport is checked at the airport.' } },
            { id: 'a2-u1-l2-e6', kind: 'fill', prompt: 'Complete: I put my clothes in the ___.', accepted: ['luggage', 'suitcase', 'bag'], explanation: { ar: 'الشنط اللي بتسافر معاك هي luggage.', en: 'The bags you travel with are luggage.' } },
        ],
        feedback: {
            ar: 'لو هتسافر قريب، جرّب تسأل عن التذكرة بالإنجليزي في المحطة. سؤال واحد كفاية.',
            en: 'If you travel soon, ask for a ticket in English at the station. One question is enough.',
        },
    },
    {
        id: 'a2-u1-l3',
        level: 'A2',
        unitId: 'a2-u1',
        order: 3,
        title: { ar: 'قراءة: إيميل عن رحلة', en: 'Reading: an email about a trip' },
        skill: 'reading',
        minutes: 15,
        difficulty: 2,
        objectives: [
            { ar: 'تقرا إيميل قصير وتلقط التفاصيل.', en: 'Read a short email and catch the details.' },
            { ar: 'تفرّق بين المعلومة الأساسية والتفصيلة.', en: 'Tell the main fact from a detail.' },
            { ar: 'تجاوب على أسئلة من نص واحد.', en: 'Answer several questions from one text.' },
        ],
        explanation: {
            ar: [
                'الإيميل القصير ليه شكل ثابت: تحية، سبب الرسالة، تفاصيل، وسلام.',
                'أول ما تقرا، دوّر على: مين، إمتى، فين، وبكام. الأربعة دول بيجاوبوا على أغلب الأسئلة.',
                'مش كل كلمة مهمة. الكلمات اللي زي "thanks" و"see you" مش هتتسأل عنها.',
            ],
            en: [
                'A short email has a fixed shape: a greeting, why it is written, the details, and a sign-off.',
                'On the first read, look for who, when, where and how much. Those four answer most questions.',
                'Not every word matters. Words like "thanks" and "see you" will not be asked about.',
            ],
        },
        examples: [
            { text: 'I arrived in Aswan on Friday.', note: { ar: 'مين وإمتى وفين في جملة.', en: 'Who, when and where in one line.' } },
            { text: 'The ticket was 200 pounds.', note: { ar: 'السعر بعد was.', en: 'The price follows was.' } },
            { text: 'See you next week.', note: { ar: 'سلام، مش معلومة.', en: 'A sign-off, not information.' } },
        ],
        exercises: [
            {
                id: 'a2-u1-l3-e1',
                kind: 'reading',
                prompt: 'When did Hana arrive in Aswan?',
                passage: 'Hi Omar, I arrived in Aswan on Friday, not Saturday, because the train was earlier than I thought. The ticket was 200 pounds. I am staying near the station for three nights. The weather is hot but the river is beautiful. See you next week. Hana',
                options: ['Friday', 'Saturday', 'Sunday', 'Next week'],
                answer: 0,
                explanation: { ar: 'أول جملة: arrived on Friday.', en: 'The first line says she arrived on Friday.' },
            },
            {
                id: 'a2-u1-l3-e2',
                kind: 'reading',
                prompt: 'How much was the ticket?',
                passage: 'Hi Omar, I arrived in Aswan on Friday, not Saturday, because the train was earlier than I thought. The ticket was 200 pounds. I am staying near the station for three nights. The weather is hot but the river is beautiful. See you next week. Hana',
                options: ['200 pounds', '100 pounds', '20 pounds', '300 pounds'],
                answer: 0,
                explanation: { ar: 'التذكرة كانت 200 جنيه.', en: 'The ticket was 200 pounds.' },
            },
            {
                id: 'a2-u1-l3-e3',
                kind: 'reading',
                prompt: 'How long is she staying?',
                passage: 'Hi Omar, I arrived in Aswan on Friday, not Saturday, because the train was earlier than I thought. The ticket was 200 pounds. I am staying near the station for three nights. The weather is hot but the river is beautiful. See you next week. Hana',
                options: ['Three nights', 'Two nights', 'A week', 'One night'],
                answer: 0,
                explanation: { ar: 'قالت three nights.', en: 'She says three nights.' },
            },
            {
                id: 'a2-u1-l3-e4',
                kind: 'reading',
                prompt: 'Why did she arrive on Friday instead of Saturday?',
                passage: 'Hi Omar, I arrived in Aswan on Friday, not Saturday, because the train was earlier than I thought. The ticket was 200 pounds. I am staying near the station for three nights. The weather is hot but the river is beautiful. See you next week. Hana',
                options: ['The train was earlier than she thought', 'The ticket was cheap', 'The hotel was full', 'The weather was hot'],
                answer: 0,
                explanation: { ar: 'السبب مكتوب: the train was earlier than I thought.', en: 'The reason is given: the train was earlier than she thought.' },
            },
            { id: 'a2-u1-l3-e5', kind: 'fill', prompt: 'From the email: she is staying near the ___.', accepted: ['station'], explanation: { ar: 'قالت near the station.', en: 'She says near the station.' } },
            { id: 'a2-u1-l3-e6', kind: 'choice', prompt: 'Who wrote the email?', options: ['Hana', 'Omar', 'Aswan', 'The station'], answer: 0, explanation: { ar: 'الإيميل موقّع Hana.', en: 'The email is signed Hana.' } },
        ],
        feedback: {
            ar: 'دوّر على الأربعة: مين، إمتى، فين، وبكام. لو لقيتهم، إنت فهمت الإيميل.',
            en: 'Look for four things: who, when, where, how much. Find them and you have understood the email.',
        },
    },
    ...A2_LISTENING_LESSONS.filter((l) => l.unitId === 'a2-u1'),
];
