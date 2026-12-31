/**
 * A2 listening. Two lessons, four clips, two questions each, and every question
 * asks for one fact that is said outright in the line.
 */
import type { Lesson } from './types';

export const A2_LISTENING_LESSONS: Lesson[] = [
    {
        id: 'a2-u1-l4',
        level: 'A2',
        unitId: 'a2-u1',
        order: 4,
        title: { ar: 'استماع: رحلة', en: 'Listening: a trip' },
        skill: 'listening',
        minutes: 15,
        difficulty: 2,
        objectives: [
            { ar: 'تلقط يوم ورقم من كلام عادي.', en: 'Catch a day and a number from ordinary speech.' },
            { ar: 'تفرّق بين ميعاد القيام وميعاد الوصول.', en: 'Tell a departure time from an arrival time.' },
            { ar: 'تفهم مدة الرحلة من التسجيل.', en: 'Get the length of a journey from the clip.' },
        ],
        explanation: {
            ar: [
                'التسجيلات هنا أسرع شوية من المستوى اللي فات، وده مقصود: A2 أسرع من A1.',
                'ركّز على كلمة واحدة في السؤال. لو السؤال عن اليوم، اسمع اليوم؛ لو عن ميعاد، اسمع الرقم.',
                'خد بالك من فرق بين leaves وarrives: الأول قيام والتاني وصول.',
            ],
            en: [
                'These clips are a little faster than the level before, on purpose: A2 runs faster than A1.',
                'Hold one word from the question. If it asks a day, listen for the day; if a time, listen for the number.',
                'Watch the difference between leaves and arrives: departure and arrival.',
            ],
        },
        examples: [
            { text: 'Last Friday I went to the market.', note: { ar: 'اليوم في أول الجملة.', en: 'The day comes early.' } },
            { text: 'It leaves at six fifteen.', note: { ar: 'ميعاد القيام.', en: 'The departure time.' } },
            { text: 'It arrives at nine.', note: { ar: 'ميعاد الوصول.', en: 'The arrival time.' } },
        ],
        exercises: [
            { id: 'a2-u1-l4-e1', kind: 'listen', prompt: 'When did the speaker go to the market?', audioId: 'a2-lx-01', options: ['Last Friday', 'Last Monday', 'Yesterday', 'This morning'], answer: 0, explanation: { ar: 'أول كلمة: Last Friday.', en: 'The clip opens with last Friday.' } },
            { id: 'a2-u1-l4-e2', kind: 'listen', prompt: 'Who went with the speaker?', audioId: 'a2-lx-01', options: ['His brother', 'His sister', 'His friend', 'Nobody'], answer: 0, explanation: { ar: 'قال with my brother.', en: 'The clip says with my brother.' } },
            { id: 'a2-u1-l4-e3', kind: 'listen', prompt: 'What time does the train leave?', audioId: 'a2-lx-02', options: ['Six fifteen', 'Nine', 'Six fifty', 'Three'], answer: 0, explanation: { ar: 'leaves at six fifteen، وnine ميعاد الوصول.', en: 'It leaves at six fifteen; nine is the arrival.' } },
            { id: 'a2-u1-l4-e4', kind: 'listen', prompt: 'How long is the journey?', audioId: 'a2-lx-02', options: ['About three hours', 'About two hours', 'About nine hours', 'About one hour'], answer: 0, explanation: { ar: 'قال about three hours.', en: 'The clip says about three hours.' } },
            { id: 'a2-u1-l4-e5', kind: 'fill', prompt: 'From the first clip: they bought bread, cheese and two kilos of ___.', accepted: ['tomatoes'], explanation: { ar: 'الكلمة اللي سمعتها: tomatoes.', en: 'The word you heard was tomatoes.' } },
            { id: 'a2-u1-l4-e6', kind: 'choice', prompt: 'Which platform does the train leave from?', options: ['Two', 'Three', 'Six', 'Nine'], answer: 0, explanation: { ar: 'قال from platform two.', en: 'The clip says platform two.' } },
        ],
        feedback: {
            ar: 'لو فرّقت بين القيام والوصول من أول مرة، إنت سمعت زي واحد بيتكلم إنجليزي عادي.',
            en: 'If you separated departure from arrival first time, you listened the way people actually speak.',
        },
    },
    {
        id: 'a2-u2-l4',
        level: 'A2',
        unitId: 'a2-u2',
        order: 4,
        title: { ar: 'استماع: الشراء', en: 'Listening: shopping' },
        skill: 'listening',
        minutes: 15,
        difficulty: 2,
        objectives: [
            { ar: 'تلقط رقمين وتفرّق بينهم.', en: 'Catch two numbers and tell them apart.' },
            { ar: 'تفهم مقارنة من الكلام.', en: 'Understand a comparison from speech.' },
            { ar: 'تعرف سبب الشكوى.', en: 'Get the reason for a complaint.' },
        ],
        explanation: {
            ar: [
                'لما التسجيل فيه رقمين، اكتبهم وإنت بتسمع. الفرق بينهم هو الإجابة غالبًا.',
                'المقارنة بتتسمع من كلمات زي more expensive وfaster وlonger.',
                'مش كل كلمة مهمة: the old one وthe new one بيرجّعوك للمقارنة بس.',
            ],
            en: [
                'When a clip holds two numbers, note both. The difference between them is usually the answer.',
                'Comparisons are heard in words like more expensive, faster and longer.',
                'Not every word matters: the old one and the new one only frame the comparison.',
            ],
        },
        examples: [
            { text: 'I paid forty pounds.', note: { ar: 'اللي دفعته.', en: 'What was paid.' } },
            { text: 'The receipt says thirty.', note: { ar: 'اللي مكتوب.', en: 'What is written.' } },
            { text: 'It is much faster.', note: { ar: 'مقارنة.', en: 'A comparison.' } },
        ],
        exercises: [
            { id: 'a2-u2-l4-e1', kind: 'listen', prompt: 'How much did the speaker pay for the shirt?', audioId: 'a2-lx-03', options: ['Forty pounds', 'Thirty pounds', 'Fourteen pounds', 'Thirteen pounds'], answer: 0, explanation: { ar: 'دفع أربعين، والفاتورة بتقول تلاتين.', en: 'He paid forty; the receipt says thirty.' } },
            { id: 'a2-u2-l4-e2', kind: 'listen', prompt: 'What does the receipt say?', audioId: 'a2-lx-03', options: ['Thirty pounds', 'Forty pounds', 'Three pounds', 'Thirteen pounds'], answer: 0, explanation: { ar: 'الفاتورة بتقول تلاتين.', en: 'The receipt says thirty.' } },
            { id: 'a2-u2-l4-e3', kind: 'listen', prompt: 'What is wrong?', audioId: 'a2-lx-03', options: ['The shop made a mistake', 'The shirt is too small', 'The shop is closed', 'The receipt is missing'], answer: 0, explanation: { ar: 'قال I think the shop made a mistake.', en: 'He says the shop made a mistake.' } },
            { id: 'a2-u2-l4-e4', kind: 'listen', prompt: 'Which phone is more expensive?', audioId: 'a2-lx-04', options: ['The new one', 'The old one', 'They cost the same', 'It does not say'], answer: 0, explanation: { ar: 'قال my new phone was more expensive.', en: 'The clip says the new phone was more expensive.' } },
            { id: 'a2-u2-l4-e5', kind: 'listen', prompt: 'What lasts longer?', audioId: 'a2-lx-04', options: ['The battery', 'The screen', 'The old phone', 'The shop'], answer: 0, explanation: { ar: 'قال the battery lasts longer.', en: 'The clip says the battery lasts longer.' } },
            { id: 'a2-u2-l4-e6', kind: 'fill', prompt: 'From the last clip: the new phone is much ___.', accepted: ['faster'], explanation: { ar: 'الكلمة اللي سمعتها: faster.', en: 'The word you heard was faster.' } },
        ],
        feedback: {
            ar: 'لو لقيت الرقمين وعرفت الفرق بينهم، إنت بتسمع تفاصيل مش كلمات بس.',
            en: 'If you caught both numbers and the gap between them, you are hearing detail, not just words.',
        },
    },
];
