/** A1, unit 4 — time and days: the week, the clock, and a daily routine. */
import type { Lesson } from './types';

import { A1_LISTENING_LESSONS } from './a1-listening';

export const A1_U4_LESSONS: Lesson[] = [
    {
        id: 'a1-u4-l1',
        level: 'A1',
        unitId: 'a1-u4',
        order: 1,
        title: { ar: 'أيام الأسبوع', en: 'Days of the week' },
        skill: 'vocabulary',
        minutes: 12,
        difficulty: 1,
        objectives: [
            { ar: 'تقول أيام الأسبوع بالترتيب.', en: 'Say the days of the week in order.' },
            { ar: 'تستخدم on مع الأيام.', en: 'Use on with days.' },
            { ar: 'تسأل النهاردة إيه.', en: 'Ask what day it is.' },
        ],
        explanation: {
            ar: [
                'الأيام: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.',
                'مع الأيام بنستخدم on: on Monday، on Friday.',
                'السؤال: What day is it today? والجواب: It is Tuesday.',
            ],
            en: [
                'The days: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.',
                'Days take on: on Monday, on Friday.',
                'Question: "What day is it today?" Answer: "It is Tuesday."',
            ],
        },
        examples: [
            { text: 'I work on Sunday.', note: { ar: 'on مع اليوم.', en: 'On with a day.' } },
            { text: 'The shop is closed on Friday.', note: { ar: 'نفس الحرف مع يوم تاني.', en: 'The same word with another day.' } },
            { text: 'It is Tuesday today.', note: { ar: 'الجواب على سؤال اليوم.', en: 'The answer to the day question.' } },
        ],
        exercises: [
            { id: 'a1-u4-l1-e1', kind: 'match', prompt: 'Match each day with its Arabic meaning.', pairs: [{ left: 'Monday', right: 'الاتنين' }, { left: 'Friday', right: 'الجمعة' }, { left: 'Saturday', right: 'السبت' }, { left: 'Sunday', right: 'الحد' }], explanation: { ar: 'أيام الأسبوع بتتحفظ كمجموعة.', en: 'The days are learned as one set.' } },
            { id: 'a1-u4-l1-e2', kind: 'choice', prompt: 'Choose the correct preposition: I study ___ Monday.', options: ['on', 'in', 'at', 'to'], answer: 0, explanation: { ar: 'on مع الأيام.', en: 'Days take on.' } },
            { id: 'a1-u4-l1-e3', kind: 'fill', prompt: 'Complete: What ___ is it today?', accepted: ['day'], explanation: { ar: 'السؤال عن اليوم بيبقى what day.', en: 'The day question uses "what day".' } },
            { id: 'a1-u4-l1-e4', kind: 'order', prompt: 'Put the words in order.', words: ['The', 'shop', 'is', 'closed', 'on', 'Friday'], answer: 'The shop is closed on Friday', explanation: { ar: 'on + اليوم في آخر الجملة.', en: 'On + the day at the end.' } },
            { id: 'a1-u4-l1-e5', kind: 'choice', prompt: 'Which day comes after Tuesday?', options: ['Wednesday', 'Monday', 'Thursday', 'Sunday'], answer: 0, explanation: { ar: 'بعد الثلاثاء الأربع.', en: 'Wednesday follows Tuesday.' } },
            { id: 'a1-u4-l1-e6', kind: 'fill', prompt: 'Complete: I work ___ Sunday. (one word)', accepted: ['on'], explanation: { ar: 'on مع الأيام دايمًا.', en: 'Days always take on.' } },
        ],
        feedback: {
            ar: 'اكتب أيام الأسبوع على ورقة وعلّقها. أسبوع واحد وهتبقى تلقائية.',
            en: 'Write the days on a card and keep it in sight. One week and they become automatic.',
        },
    },
    {
        id: 'a1-u4-l2',
        level: 'A1',
        unitId: 'a1-u4',
        order: 2,
        title: { ar: 'الساعة', en: 'Telling the time' },
        skill: 'grammar',
        minutes: 15,
        difficulty: 2,
        objectives: [
            { ar: 'تسأل عن الوقت وتفهم الجواب.', en: 'Ask the time and understand the answer.' },
            { ar: 'تستخدم at مع الساعة.', en: 'Use at with clock times.' },
            { ar: 'تفرّق بين half past وquarter past.', en: 'Tell half past from quarter past.' },
        ],
        explanation: {
            ar: [
                'السؤال: What time is it? أو What’s the time?',
                'أسهل طريقة: تقرا الرقم زي ما هو — seven fifteen، seven thirty.',
                'الطريقة الكلاسيكية: half past seven (٧:٣٠)، quarter past seven (٧:١٥)، quarter to eight (٧:٤٥). ومع الوقت بنستخدم at: at seven.',
            ],
            en: [
                'The question: "What time is it?" or "What\'s the time?"',
                'The easy way is to read the numbers: seven fifteen, seven thirty.',
                'The classic way: half past seven (7:30), quarter past seven (7:15), quarter to eight (7:45). Times take at: at seven.',
            ],
        },
        examples: [
            { text: 'It is seven thirty.', note: { ar: 'أسهل وأوضح شكل.', en: 'The simplest, clearest form.' } },
            { text: 'The class starts at nine.', note: { ar: 'at مع الوقت.', en: 'At with a clock time.' } },
            { text: 'It is quarter to eight.', note: { ar: '٧:٤٥، أي ربع قبل التمانية.', en: '7:45, a quarter before eight.' } },
        ],
        exercises: [
            { id: 'a1-u4-l2-e1', kind: 'choice', prompt: 'What time is it? The clock shows 7:30.', options: ['Half past seven', 'Quarter past seven', 'Quarter to seven', 'Half past eight'], answer: 0, explanation: { ar: '٧:٣٠ هي half past seven.', en: '7:30 is half past seven.' } },
            { id: 'a1-u4-l2-e2', kind: 'fill', prompt: 'Complete: The class starts ___ nine. (one word)', accepted: ['at'], explanation: { ar: 'at مع الساعة.', en: 'Clock times take at.' } },
            { id: 'a1-u4-l2-e3', kind: 'choice', prompt: 'Which is 7:45?', options: ['Quarter to eight', 'Quarter past seven', 'Half past seven', 'Quarter to seven'], answer: 0, explanation: { ar: '٧:٤٥ ربع قبل التمانية.', en: '7:45 is a quarter to eight.' } },
            { id: 'a1-u4-l2-e4', kind: 'order', prompt: 'Put the words in order.', words: ['What', 'time', 'is', 'it'], answer: 'What time is it', explanation: { ar: 'السؤال عن الوقت.', en: 'The time question.' } },
            { id: 'a1-u4-l2-e5', kind: 'fill', prompt: 'Write the time in numbers: half past nine = 9:___', accepted: ['30'], explanation: { ar: 'half past = ٣٠ دقيقة.', en: 'Half past means thirty minutes.' } },
            { id: 'a1-u4-l2-e6', kind: 'choice', prompt: 'Choose the correct sentence.', options: ['The train leaves at seven.', 'The train leaves in seven.', 'The train leaves on seven.', 'The train leaves to seven.'], answer: 0, explanation: { ar: 'at مع الوقت المحدد.', en: 'At with a specific time.' } },
        ],
        feedback: {
            ar: 'لو النسخة الرقمية أسهل، استخدمها. المهم إنك تفهم وتتفهم، مش إنك تقول الشكل الكلاسيكي.',
            en: 'If the digital form is easier, use it. What matters is being understood, not the classic wording.',
        },
    },
    {
        id: 'a1-u4-l3',
        level: 'A1',
        unitId: 'a1-u4',
        order: 3,
        title: { ar: 'يومي', en: 'My day' },
        skill: 'grammar',
        minutes: 15,
        difficulty: 2,
        objectives: [
            { ar: 'تحكي يومك في جمل قصيرة.', en: 'Describe your day in short sentences.' },
            { ar: 'تستخدم المضارع البسيط مع I.', en: 'Use the present simple with I.' },
            { ar: 'تستخدم and وthen لترتيب الأحداث.', en: 'Use and and then to order events.' },
        ],
        explanation: {
            ar: [
                'المضارع البسيط بيوصف الروتين: I wake up at seven. I go to work at eight.',
                'مع I وyou وwe وthey الفعل بيبقى زي ما هو، ومن غير s.',
                'لترتيب الأحداث: first، then، after that. وand بتربط جملتين في نفس الوقت.',
            ],
            en: [
                'The present simple describes a routine: I wake up at seven. I go to work at eight.',
                'With I/you/we/they the verb stays as it is, with no s.',
                'To order events: first, then, after that. And joins two things happening together.',
            ],
        },
        examples: [
            { text: 'I wake up at seven and I have breakfast.', note: { ar: 'and بتربط عادتين.', en: 'And joins two habits.' } },
            { text: 'First I study, then I go out.', note: { ar: 'ترتيب واضح.', en: 'A clear order.' } },
            { text: 'I work on Sunday.', note: { ar: 'روتين أسبوعي.', en: 'A weekly routine.' } },
        ],
        exercises: [
            { id: 'a1-u4-l3-e1', kind: 'choice', prompt: 'Choose the correct sentence.', options: ['I wake up at seven.', 'I wakes up at seven.', 'I waking up at seven.', 'I am wake up at seven.'], answer: 0, explanation: { ar: 'مع I الفعل من غير s.', en: 'With I the verb takes no s.' } },
            { id: 'a1-u4-l3-e2', kind: 'fill', prompt: 'Complete: I ___ to work at eight. (go)', accepted: ['go'], explanation: { ar: 'مع I بنقول go.', en: 'With I the verb is go.' } },
            { id: 'a1-u4-l3-e3', kind: 'order', prompt: 'Put the words in order.', words: ['First', 'I', 'study', 'then', 'I', 'go', 'out'], answer: 'First I study then I go out', explanation: { ar: 'first ثم then لترتيب الحدثين.', en: 'First, then, to order the two events.' } },
            { id: 'a1-u4-l3-e4', kind: 'choice', prompt: 'Which sentence describes a routine?', options: ['I have breakfast at eight.', 'I am having breakfast now.', 'I had breakfast yesterday.', 'I will have breakfast.'], answer: 0, explanation: { ar: 'الروتين في المضارع البسيط.', en: 'A routine uses the present simple.' } },
            { id: 'a1-u4-l3-e5', kind: 'fill', prompt: 'Complete: I ___ up at seven. (wake)', accepted: ['wake'], explanation: { ar: 'wake up = يصحى.', en: 'Wake up means to get out of sleep.' } },
            { id: 'a1-u4-l3-e6', kind: 'choice', prompt: 'Choose the correct sentence.', options: ['I go to bed at eleven.', 'I goes to bed at eleven.', 'I going to bed at eleven.', 'I am go to bed at eleven.'], answer: 0, explanation: { ar: 'مع I الفعل go.', en: 'With I the verb is go.' } },
        ],
        feedback: {
            ar: 'اكتب يومك في خمس جمل بالإنجليزي. ده أول نص حقيقي بتكتبه بنفسك.',
            en: 'Write your day in five English sentences. That is the first real text you write yourself.',
        },
    },
    ...A1_LISTENING_LESSONS.filter((l) => l.unitId === 'a1-u4'),
];
