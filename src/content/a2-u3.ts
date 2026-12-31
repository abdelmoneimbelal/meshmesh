/** A2, unit 3 — plans, health, and a notice to read. */
import type { Lesson } from './types';

export const A2_U3_LESSONS: Lesson[] = [
    {
        id: 'a2-u3-l1',
        level: 'A2',
        unitId: 'a2-u3',
        order: 1,
        title: { ar: 'الخطط: going to', en: 'Plans: going to' },
        skill: 'grammar',
        minutes: 15,
        difficulty: 2,
        objectives: [
            { ar: 'تحكي عن خطة عملتها.', en: 'Talk about a plan you have made.' },
            { ar: 'تفرّق بين going to وwill.', en: 'Tell going to from will.' },
            { ar: 'تسأل حد عن خططه.', en: 'Ask someone about their plans.' },
        ],
        explanation: {
            ar: [
                'going to للخطة اللي اتقررت قبل الكلام: I am going to travel next week.',
                'الصيغة: am/is/are + going to + الفعل الأصلي.',
                'will للقرار اللي بيتاخد في نفس اللحظة أو للوعد. لو الخطة موجودة في دماغك، going to أأمن.',
            ],
            en: [
                'Going to is for a plan already decided before you speak: I am going to travel next week.',
                'The form is am/is/are + going to + the base verb.',
                'Will is for a decision made in the moment, or a promise. If the plan already exists, going to is the safer choice.',
            ],
        },
        examples: [
            { text: 'I am going to study tonight.', note: { ar: 'خطة موجودة.', en: 'A plan that exists.' } },
            { text: 'She is going to visit her aunt.', note: { ar: 'is مع she.', en: 'Is with she.' } },
            { text: 'Are you going to come?', note: { ar: 'السؤال بتبدأ بـAre.', en: 'The question starts with Are.' } },
        ],
        exercises: [
            { id: 'a2-u3-l1-e1', kind: 'choice', prompt: 'Choose the correct sentence.', options: ['I am going to travel next week.', 'I going to travel next week.', 'I am go to travel next week.', 'I am going travel next week.'], answer: 0, explanation: { ar: 'am + going to + الفعل.', en: 'Am + going to + the base verb.' } },
            { id: 'a2-u3-l1-e2', kind: 'fill', prompt: 'Complete: She ___ going to visit us.', accepted: ['is'], explanation: { ar: 'she بتاخد is.', en: 'She takes is.' } },
            { id: 'a2-u3-l1-e3', kind: 'choice', prompt: 'Which question is correct?', options: ['Are you going to come?', 'Do you going to come?', 'Are you go to come?', 'You are going to come?'], answer: 0, explanation: { ar: 'السؤال: Are you going to…?', en: 'The question is "Are you going to…?"' } },
            { id: 'a2-u3-l1-e4', kind: 'order', prompt: 'Put the words in order.', words: ['We', 'are', 'going', 'to', 'eat', 'out', 'tonight'], answer: 'We are going to eat out tonight', explanation: { ar: 'are + going to + الفعل.', en: 'Are + going to + the verb.' } },
            { id: 'a2-u3-l1-e5', kind: 'fill', prompt: 'Complete: They ___ going to move house. (be)', accepted: ['are'], explanation: { ar: 'they بتاخد are.', en: 'They takes are.' } },
            { id: 'a2-u3-l1-e6', kind: 'choice', prompt: 'You already decided to study tonight. What do you say?', options: ['I am going to study tonight.', 'I will study tonight, maybe.', 'I study tonight.', 'I studied tonight.'], answer: 0, explanation: { ar: 'القرار موجود، فـgoing to.', en: 'The decision exists, so going to.' } },
        ],
        feedback: {
            ar: 'لو الخطة في دماغك من امبارح، استخدم going to. لو بتقرر دلوقتي، will.',
            en: 'If the plan was in your head yesterday, use going to. If you are deciding now, will.',
        },
    },
    {
        id: 'a2-u3-l2',
        level: 'A2',
        unitId: 'a2-u3',
        order: 2,
        title: { ar: 'الصحة والجسم', en: 'Health and the body' },
        skill: 'vocabulary',
        minutes: 12,
        difficulty: 2,
        objectives: [
            { ar: 'تسمّي أعضاء الجسم الأساسية.', en: 'Name the main parts of the body.' },
            { ar: 'تقول إيه اللي وجعك.', en: 'Say what hurts.' },
            { ar: 'تحجز ميعاد عند دكتور.', en: 'Book an appointment with a doctor.' },
        ],
        explanation: {
            ar: [
                'أعضاء الجسم: head, arm, leg, back, stomach, tooth.',
                'الشكوى: My head hurts. أو I have a headache. ولو حاجة بتوجعك من مدة: It has hurt for two days.',
                'حجز الميعاد: I would like an appointment, please. Can I see the doctor today?',
            ],
            en: [
                'Body parts: head, arm, leg, back, stomach, tooth.',
                'Complaining: "My head hurts" or "I have a headache". If it has lasted: "It has hurt for two days".',
                'Booking: "I would like an appointment, please." "Can I see the doctor today?"',
            ],
        },
        examples: [
            { text: 'My back hurts.', note: { ar: 'hurts مع الجزء اللي بيوجع.', en: 'Hurts goes with the part that aches.' } },
            { text: 'I have a headache.', note: { ar: 'a headache اسم الشكوى.', en: 'A headache names the complaint.' } },
            { text: 'Can I see the doctor today?', note: { ar: 'سؤال ميعاد.', en: 'Asking for an appointment.' } },
        ],
        exercises: [
            { id: 'a2-u3-l2-e1', kind: 'match', prompt: 'Match each word with its meaning.', pairs: [{ left: 'head', right: 'راس' }, { left: 'back', right: 'ضهر' }, { left: 'stomach', right: 'معدة' }, { left: 'tooth', right: 'سنة' }], explanation: { ar: 'أعضاء الجسم الأساسية.', en: 'The core body words.' } },
            { id: 'a2-u3-l2-e2', kind: 'choice', prompt: 'My head ___.', options: ['hurts', 'hurt', 'hurting', 'is hurt'], answer: 0, explanation: { ar: 'مع my head (مفرد) الفعل بياخد s.', en: 'With my head (singular) the verb takes s.' } },
            { id: 'a2-u3-l2-e3', kind: 'fill', prompt: 'Complete: I have a ___. (pain in the head)', accepted: ['headache'], explanation: { ar: 'صداع = headache.', en: 'A pain in the head is a headache.' } },
            { id: 'a2-u3-l2-e4', kind: 'order', prompt: 'Put the words in order.', words: ['I', 'would', 'like', 'an', 'appointment'], answer: 'I would like an appointment', explanation: { ar: 'طلب ميعاد بلطف.', en: 'Asking for an appointment politely.' } },
            { id: 'a2-u3-l2-e5', kind: 'choice', prompt: 'You want to see the doctor today. What do you ask?', options: ['Can I see the doctor today?', 'Do I see the doctor today?', 'I see the doctor today?', 'Am I see the doctor today?'], answer: 0, explanation: { ar: 'Can I…? هي الصيغة المهذبة.', en: '"Can I…?" is the polite form.' } },
            { id: 'a2-u3-l2-e6', kind: 'fill', prompt: 'Complete: My ___ hurts. (the part you walk with)', accepted: ['leg'], explanation: { ar: 'الجزء اللي بتمشي بيه هو leg.', en: 'The part you walk with is the leg.' } },
        ],
        feedback: {
            ar: 'لو عرفت تقول فين الوجع وتحجز ميعاد، إنت تقدر تتعامل مع دكتور في أي بلد.',
            en: 'If you can say where it hurts and book an appointment, you can deal with a doctor anywhere.',
        },
    },
    {
        id: 'a2-u3-l3',
        level: 'A2',
        unitId: 'a2-u3',
        order: 3,
        title: { ar: 'قراءة: إعلان عيادة', en: 'Reading: a clinic notice' },
        skill: 'reading',
        minutes: 15,
        difficulty: 2,
        objectives: [
            { ar: 'تقرا إعلان وتستخرج المواعيد.', en: 'Read a notice and pull out the hours.' },
            { ar: 'تعرف إمتى المكان مقفول.', en: 'Find when the place is closed.' },
            { ar: 'تجاوب على سؤال بسيط من الإعلان.', en: 'Answer a plain question from the notice.' },
        ],
        explanation: {
            ar: [
                'الإعلانات بتكتب المعلومة في سطور قصيرة، وكل سطر غالبًا حاجة واحدة.',
                'لو السؤال بيسأل عن يوم، دور على اسم اليوم. ولو بيسأل عن وقت، دور على رقم.',
                'خد بالك من الكلمات اللي بتقلب المعنى: closed, only, except.',
            ],
            en: [
                'Notices put facts in short lines, usually one per line.',
                'If the question asks about a day, look for the day name. If it asks about a time, look for a number.',
                'Watch for words that reverse the meaning: closed, only, except.',
            ],
        },
        examples: [
            { text: 'Open Saturday to Thursday.', note: { ar: 'يعني الجمعة مقفول.', en: 'Which means Friday is closed.' } },
            { text: 'Appointments only.', note: { ar: 'بميعاد مسبق.', en: 'By appointment only.' } },
            { text: 'Except Friday.', note: { ar: 'استثناء واضح.', en: 'A clear exception.' } },
        ],
        exercises: [
            {
                id: 'a2-u3-l3-e1',
                kind: 'reading',
                prompt: 'Which day is the clinic closed?',
                passage: 'Nile Clinic. Open Saturday to Thursday, nine in the morning to five in the afternoon. Closed on Friday. Appointments only: please call before you come. Children under twelve see Doctor Hana.',
                options: ['Friday', 'Saturday', 'Thursday', 'Sunday'],
                answer: 0,
                explanation: { ar: 'الإعلان بيقول Closed on Friday.', en: 'The notice says closed on Friday.' },
            },
            {
                id: 'a2-u3-l3-e2',
                kind: 'reading',
                prompt: 'What must you do before you go?',
                passage: 'Nile Clinic. Open Saturday to Thursday, nine in the morning to five in the afternoon. Closed on Friday. Appointments only: please call before you come. Children under twelve see Doctor Hana.',
                options: ['Call for an appointment', 'Pay first', 'Bring a friend', 'Come at nine'],
                answer: 0,
                explanation: { ar: 'Appointments only: please call before you come.', en: 'Appointments only, so you call first.' },
            },
            {
                id: 'a2-u3-l3-e3',
                kind: 'reading',
                prompt: 'Who sees children under twelve?',
                passage: 'Nile Clinic. Open Saturday to Thursday, nine in the morning to five in the afternoon. Closed on Friday. Appointments only: please call before you come. Children under twelve see Doctor Hana.',
                options: ['Doctor Hana', 'Doctor Ali', 'Nobody', 'The nurse'],
                answer: 0,
                explanation: { ar: 'آخر سطر: Children under twelve see Doctor Hana.', en: 'The last line names Doctor Hana.' },
            },
            { id: 'a2-u3-l3-e4', kind: 'fill', prompt: 'From the notice: the clinic opens at ___ in the morning.', accepted: ['nine', '9'], explanation: { ar: 'من تسعة الصبح.', en: 'From nine in the morning.' } },
            { id: 'a2-u3-l3-e5', kind: 'choice', prompt: 'It is Friday. Can you visit the clinic?', options: ['No, it is closed.', 'Yes, until five.', 'Yes, in the morning.', 'Only with an appointment.'], answer: 0, explanation: { ar: 'الجمعة مقفول خالص.', en: 'Friday is closed entirely.' } },
            { id: 'a2-u3-l3-e6', kind: 'order', prompt: 'Put the words in order from the notice.', words: ['The', 'clinic', 'is', 'closed', 'on', 'Friday'], answer: 'The clinic is closed on Friday', explanation: { ar: 'نفس الجملة اللي في الإعلان.', en: 'The same sentence as the notice.' } },
        ],
        feedback: {
            ar: 'الإعلانات أسهل قراءة من الحكايات: سطر واحد لكل معلومة. دور على السطر اللي فيه كلمة السؤال.',
            en: 'Notices are easier than stories: one fact per line. Find the line holding the word from the question.',
        },
    },
];
