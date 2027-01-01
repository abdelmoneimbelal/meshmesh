/**
 * Original reading passages, written for this app.
 *
 * Every passage is English only: the Arabic on the reading screen lives in its
 * own blocks (title, objective, glosses, explanations), so a paragraph never
 * mixes directions. A test enforces that.
 */
import type { Cefr } from './types';

export type Gloss = { word: string; meaning: { ar: string } };

export type ReadingQuestion = {
    id: string;
    prompt: string;
    options: string[];
    answer: number;
    explanation: { ar: string; en: string };
};

export type Passage = {
    id: string;
    level: Cefr;
    topic: { ar: string; en: string };
    title: { ar: string; en: string };
    /** Minutes a learner should expect to spend reading once, calmly. */
    minutes: number;
    objectives: { ar: string; en: string }[];
    paragraphs: string[];
    vocabulary: Gloss[];
    questions: ReadingQuestion[];
};

export const PASSAGES: Passage[] = [
    {
        id: 'rd-a1-morning',
        level: 'A1',
        topic: { ar: 'الحياة اليومية', en: 'Daily life' },
        title: { ar: 'صباحي', en: 'My morning' },
        minutes: 2,
        objectives: [
            { ar: 'تقرا روتين يومي بسيط وتفهم الترتيب.', en: 'Read a simple daily routine and follow the order.' },
            { ar: 'تلاقي الوقت في النص.', en: 'Find times in a text.' },
        ],
        paragraphs: [
            'I wake up at six. I drink water and open the window. My mother makes tea, and we sit in the kitchen for ten minutes. I go to work at seven. I take the bus because my office is far. The bus is full, but the driver is kind and he waits for everyone.',
        ],
        vocabulary: [
            { word: 'wake up', meaning: { ar: 'يصحى من النوم' } },
            { word: 'kitchen', meaning: { ar: 'المطبخ' } },
            { word: 'full', meaning: { ar: 'مليان' } },
        ],
        questions: [
            { id: 'rd-a1-morning-q1', prompt: 'What time does the writer wake up?', options: ['Six', 'Seven', 'Ten', 'Eight'], answer: 0, explanation: { ar: 'أول جملة: I wake up at six.', en: 'The first sentence says six.' } },
            { id: 'rd-a1-morning-q2', prompt: 'Why does the writer take the bus?', options: ['The office is far', 'The bus is cheap', 'The writer has no car key', 'It is raining'], answer: 0, explanation: { ar: 'مكتوب: because my office is far.', en: 'The text says the office is far.' } },
            { id: 'rd-a1-morning-q3', prompt: 'How long do they sit in the kitchen?', options: ['Ten minutes', 'Six minutes', 'An hour', 'Two minutes'], answer: 0, explanation: { ar: 'مكتوب: for ten minutes.', en: 'The text says ten minutes.' } },
        ],
    },
    {
        id: 'rd-a2-school',
        level: 'A2',
        topic: { ar: 'التعليم', en: 'Education' },
        title: { ar: 'مدرسة في القرية', en: 'A school in the village' },
        minutes: 3,
        objectives: [
            { ar: 'تقرا نص عن تغيير في مدرسة وتفهم السبب.', en: 'Read about a change at a school and understand the reason.' },
            { ar: 'تفرّق بين المشكلة والنتيجة.', en: 'Tell the problem from the result.' },
        ],
        paragraphs: [
            'Five years ago, the school in our village had one room and forty children. The teacher taught two classes at the same time, and the older children helped the younger ones. Then the village built two more rooms with money from a small factory.',
            'Now there are three teachers, and each class has its own room. The children still help each other, but the teacher has time to explain difficult words. The head teacher says the biggest change is not the rooms. It is that the children come to school in winter now, because the rooms are warm.',
        ],
        vocabulary: [
            { word: 'village', meaning: { ar: 'قرية' } },
            { word: 'head teacher', meaning: { ar: 'مدير المدرسة' } },
        ],
        questions: [
            { id: 'rd-a2-school-q1', prompt: 'How many rooms did the school have five years ago?', options: ['One', 'Two', 'Three', 'Forty'], answer: 0, explanation: { ar: 'أول سطر: one room.', en: 'The first line says one room.' } },
            { id: 'rd-a2-school-q2', prompt: 'What is the biggest change, according to the head teacher?', options: ['Children come in winter because the rooms are warm', 'There are forty children', 'The factory gave money', 'The older children left'], answer: 0, explanation: { ar: 'آخر جملة بتقول التغيير الأكبر هو الحضور في الشتا.', en: 'The last sentence names attendance in winter as the biggest change.' } },
            { id: 'rd-a2-school-q3', prompt: 'Where did the money for the new rooms come from?', options: ['A small factory', 'The government', 'The parents', 'A teacher'], answer: 0, explanation: { ar: 'مكتوب: money from a small factory.', en: 'The text names a small factory.' } },
        ],
    },
    {
        id: 'rd-a2-train',
        level: 'A2',
        topic: { ar: 'السفر', en: 'Travel' },
        title: { ar: 'قطر الليل', en: 'The night train' },
        minutes: 3,
        objectives: [
            { ar: 'تقرا تجربة سفر وتفهم نصيحة الكاتب.', en: 'Read a travel experience and find the writer’s advice.' },
            { ar: 'تلقط تفاصيل عملية: السعر، الوقت، الحجز.', en: 'Pick up practical details: price, time, booking.' },
        ],
        paragraphs: [
            'Last month I took the night train from Cairo to Aswan. I booked a bed two weeks before, because the beds are the first thing to go. The train left at nine in the evening and arrived at eight the next morning.',
            'I paid less than a flight, and I slept for six hours. The bed was small but clean, and the window was wide enough to watch the villages in the dark. My advice: take the night train if you have one full day to spend, not if you have a meeting in the morning.',
        ],
        vocabulary: [
            { word: 'booked', meaning: { ar: 'حجزت' } },
            { word: 'bed', meaning: { ar: 'سرير' } },
        ],
        questions: [
            { id: 'rd-a2-train-q1', prompt: 'When did the writer book the bed?', options: ['Two weeks before', 'The same day', 'One month before', 'At the station'], answer: 0, explanation: { ar: 'مكتوب: two weeks before.', en: 'The text says two weeks before.' } },
            { id: 'rd-a2-train-q2', prompt: 'What is the writer’s advice?', options: ['Take the night train when you have a full day to spend', 'Never take the night train', 'Book on the day', 'Take a flight instead'], answer: 0, explanation: { ar: 'النصيحة في آخر جملة.', en: 'The advice is in the last sentence.' } },
            { id: 'rd-a2-train-q3', prompt: 'How long did the writer sleep?', options: ['Six hours', 'Nine hours', 'Eight hours', 'Two hours'], answer: 0, explanation: { ar: 'مكتوب: I slept for six hours.', en: 'The text says six hours.' } },
        ],
    },
    {
        id: 'rd-b1-phone',
        level: 'B1',
        topic: { ar: 'التكنولوجيا', en: 'Technology' },
        title: { ar: 'تليفون عاش عشر سنين', en: 'The phone that lasted ten years' },
        minutes: 4,
        objectives: [
            { ar: 'تقرا مقال قصير عن قرار شراء وتفهم الحجة.', en: 'Read a short piece about a buying decision and follow the argument.' },
            { ar: 'تفصل بين الحقيقة والرأي.', en: 'Separate a fact from an opinion.' },
        ],
        paragraphs: [
            'My phone is ten years old. People laugh when they see it, and then they ask how I manage. The answer is simple: I replaced the battery twice and the screen once, and I stopped installing applications that I open less than once a month.',
            'The interesting part is what I lost. I lost the camera that makes every meal look professional, and I lost the speed that opens a map before I finish asking for directions. What I kept is a device that holds a charge for two days and never interrupts a conversation.',
            'I am not recommending this to everyone. If your work depends on your phone, buy a new one and stop thinking about it. But if your phone is only a tool, the question worth asking is not what the new one can do. It is what you actually do with the one in your hand.',
        ],
        vocabulary: [
            { word: 'charge', meaning: { ar: 'شحنة البطارية' } },
            { word: 'interrupts', meaning: { ar: 'يقاطع' } },
        ],
        questions: [
            { id: 'rd-b1-phone-q1', prompt: 'How many times was the battery replaced?', options: ['Twice', 'Once', 'Three times', 'Never'], answer: 0, explanation: { ar: 'مكتوب: replaced the battery twice.', en: 'The text says twice.' } },
            { id: 'rd-b1-phone-q2', prompt: 'Which sentence is a fact, not an opinion?', options: ['The battery was replaced twice', 'The camera makes meals look professional', 'The phone never interrupts a conversation', 'A new phone is worth buying'], answer: 0, explanation: { ar: 'الحقيقة هي اللي حصلت فعلًا.', en: 'The fact is the event that happened.' } },
            { id: 'rd-b1-phone-q3', prompt: 'Who does the writer say should buy a new phone?', options: ['Someone whose work depends on the phone', 'Everyone', 'Nobody', 'People who like cameras'], answer: 0, explanation: { ar: 'قال: لو شغلك معتمد على التليفون، اشتري جديد.', en: 'The writer says so for people whose work depends on it.' } },
        ],
    },
    {
        id: 'rd-b1-shop',
        level: 'B1',
        topic: { ar: 'الشغل', en: 'Business' },
        title: { ar: 'محل صغير وطلبية كبيرة', en: 'A small shop and a big order' },
        minutes: 4,
        objectives: [
            { ar: 'تقرا حالة شغل وتفهم المخاطرة والقرار.', en: 'Read a business case and understand the risk and the decision.' },
            { ar: 'تلقط الرقم اللي غيّر القرار.', en: 'Find the number that changed the decision.' },
        ],
        paragraphs: [
            'When the hotel asked for four hundred chairs, the carpenter said no. He had one workshop and three workers, and a large order in eight weeks would have meant buying a second machine and hiring two more people.',
            'His daughter, who runs the accounts, did the numbers on the back of an invoice. The order paid for the machine in eleven months, and the machine would still be there afterwards. The risk was not the machine. It was the two new workers, who would need work in the quiet season.',
            'He took the order, hired one worker instead of two, and asked the hotel for ten extra days. They agreed. He now says the order was not the risk he was afraid of. The risk was saying no and being right about it.',
        ],
        vocabulary: [
            { word: 'workshop', meaning: { ar: 'ورشة' } },
            { word: 'invoice', meaning: { ar: 'فاتورة' } },
            { word: 'quiet season', meaning: { ar: 'الموسم الهادي' } },
        ],
        questions: [
            { id: 'rd-b1-shop-q1', prompt: 'Why did the carpenter refuse at first?', options: ['The order needed a machine and more workers', 'The price was too low', 'He did not like the hotel', 'He had no wood'], answer: 0, explanation: { ar: 'السبب: ماكينة تانية وعمال جداد.', en: 'The text names a second machine and new workers.' } },
            { id: 'rd-b1-shop-q2', prompt: 'How long did the order take to pay for the machine?', options: ['Eleven months', 'Eight weeks', 'Ten days', 'Two years'], answer: 0, explanation: { ar: 'الرقم: eleven months.', en: 'The number is eleven months.' } },
            { id: 'rd-b1-shop-q3', prompt: 'What did he change about his plan?', options: ['He hired one worker instead of two and asked for ten more days', 'He cancelled the order', 'He bought two machines', 'He lowered the price'], answer: 0, explanation: { ar: 'عدّل الخطة: عامل واحد وعشرة أيام زيادة.', en: 'He hired one worker and asked for ten extra days.' } },
        ],
    },
    {
        id: 'rd-b2-weddings',
        level: 'B2',
        topic: { ar: 'الثقافة', en: 'Culture' },
        title: { ar: 'فرحين في مدينة واحدة', en: 'Two weddings in one city' },
        minutes: 5,
        objectives: [
            { ar: 'تقرا نص وصفي وتلقط الفرق والتشابه.', en: 'Read a descriptive text and pick out differences and similarities.' },
            { ar: 'تفهم نبرة الكاتب من اختيار الكلمات.', en: 'Read the writer’s tone from word choice.' },
        ],
        paragraphs: [
            'The first wedding was in a garden, with a list of guests at the gate and a band that played until midnight. The second was in a narrow street, where the neighbours brought chairs from their own homes and the music came from one speaker on a table.',
            'What the two had in common was the food and the noise. What they did not have in common was the guest list, and that difference told you almost everything. The garden wedding was a statement about who the family knew. The street wedding was a statement about who would help.',
            'I left the second one late, walking past men carrying chairs back to their flats. Nobody asked me who I was. That, I think, was the compliment.',
        ],
        vocabulary: [
            { word: 'guest list', meaning: { ar: 'قايمة المعازيم' } },
            { word: 'in common', meaning: { ar: 'مشترك' } },
        ],
        questions: [
            { id: 'rd-b2-weddings-q1', prompt: 'What did the two weddings share?', options: ['The food and the noise', 'The guest list', 'The place', 'The band'], answer: 0, explanation: { ar: 'القاسم المشترك: الأكل والزغروطة.', en: 'The text names the food and the noise.' } },
            { id: 'rd-b2-weddings-q2', prompt: 'What does the guest list reveal, according to the writer?', options: ['Who the family knows, or who would help', 'How much money was spent', 'Which band was hired', 'How old the couple is'], answer: 0, explanation: { ar: 'الكاتب بيقول إن القايمة بتقول مين تعرفهم أو مين هيساعد.', en: 'The list says who they know or who would help.' } },
            { id: 'rd-b2-weddings-q3', prompt: 'Why was nobody asking who the writer was a compliment?', options: ['It meant he belonged there', 'It meant he was late', 'It meant the wedding was small', 'It meant he was a guest of the band'], answer: 0, explanation: { ar: 'محدش سأل = كان واحد منهم.', en: 'Not being asked means he belonged.' } },
        ],
    },
    {
        id: 'rd-b2-memory',
        level: 'B2',
        topic: { ar: 'العلوم', en: 'Science' },
        title: { ar: 'ليه بننسى', en: 'Why we forget' },
        minutes: 5,
        objectives: [
            { ar: 'تقرا شرح علمي مبسط وتفهم الفكرة الأساسية.', en: 'Read a simplified scientific explanation and get the main idea.' },
            { ar: 'تلقط الفرق بين النسيان والضعف.', en: 'Tell forgetting from weakness.' },
        ],
        paragraphs: [
            'Forgetting is not a fault in the system. It is part of how the system works. A memory that stayed at full strength would compete with every new memory for the same attention, and the brain appears to have chosen usefulness over completeness.',
            'The evidence comes from what we forget best. We forget where we parked, not how to drive. We forget names, not faces. The pattern suggests that the brain keeps what it is asked to use and lets go of what it is only asked to store.',
            'That has a practical consequence. If you want to remember something, do not repeat it more. Use it: say it to someone, write it into a sentence, apply it once to a real problem. The memory that gets used is the memory that survives, and the one that is only stored is the one that goes quiet.',
        ],
        vocabulary: [
            { word: 'fault', meaning: { ar: 'عيب' } },
            { word: 'consequence', meaning: { ar: 'نتيجة / أثر' } },
        ],
        questions: [
            { id: 'rd-b2-memory-q1', prompt: 'What is the main claim?', options: ['Forgetting is part of how memory works', 'Memory is a fault', 'We forget names because they are hard', 'Repetition is the best method'], answer: 0, explanation: { ar: 'الفكرة الأولى: النسيان جزء من النظام.', en: 'The first sentence is the claim.' } },
            { id: 'rd-b2-memory-q2', prompt: 'What practical advice does the writer give?', options: ['Use the memory rather than repeat it', 'Repeat it ten times', 'Write it once and hide it', 'Avoid new memories'], answer: 0, explanation: { ar: 'النصيحة: استخدم المعلومة مش تكررها.', en: 'The advice is to use it, not repeat it.' } },
            { id: 'rd-b2-memory-q3', prompt: 'Which example supports the claim?', options: ['We forget where we parked, not how to drive', 'We forget nothing important', 'Names are longer than faces', 'The brain stores everything'], answer: 0, explanation: { ar: 'المثال بيبين إن اللي بنستخدمه بيفضل.', en: 'The example shows what we use survives.' } },
        ],
    },
    {
        id: 'rd-c1-email',
        level: 'C1',
        topic: { ar: 'التواصل المهني', en: 'Professional communication' },
        title: { ar: 'الإيميل اللي مكانش لازم يتبعت', en: 'The email that should not have been sent' },
        minutes: 6,
        objectives: [
            { ar: 'تقرا تحليل موقف مهني وتفهم الحكم.', en: 'Read an analysis of a professional situation and follow the judgement.' },
            { ar: 'تلاحظ النبرة والاختيارات اللغوية.', en: 'Notice tone and the language choices behind it.' },
        ],
        paragraphs: [
            'The email was four lines long and entirely accurate. It said the report would be late, that the delay was caused by another department, and that the sender had warned about it in November. Every sentence was true, and the project lost a week.',
            'What went wrong was not the content but the audience. A message written to protect the sender was read by a client who wanted to know when the report would arrive. Accuracy answered a question nobody had asked.',
            'The lesson is not that truth should be softened. It is that an email has two jobs, and only one of them is to be right. The other is to leave the reader with something they can act on. A sentence that only records blame is a sentence that has chosen the first job and abandoned the second.',
        ],
        vocabulary: [
            { word: 'accurate', meaning: { ar: 'دقيق / صح' } },
            { word: 'blame', meaning: { ar: 'لوم' } },
        ],
        questions: [
            { id: 'rd-c1-email-q1', prompt: 'What was wrong with the email?', options: ['It answered a question nobody had asked', 'It contained a lie', 'It was too long', 'It was sent to the wrong department'], answer: 0, explanation: { ar: 'المشكلة: إجابة على سؤال مش مطروح.', en: 'The problem was answering an unasked question.' } },
            { id: 'rd-c1-email-q2', prompt: 'What are the two jobs of an email, according to the writer?', options: ['To be right, and to leave the reader something to act on', 'To be short and polite', 'To record blame and to protect the sender', 'To warn and to delay'], answer: 0, explanation: { ar: 'الجملة الأخيرة: صح + حاجة يتصرف بها القارئ.', en: 'The last sentence names both jobs.' } },
            { id: 'rd-c1-email-q3', prompt: 'Which sentence best states the writer’s judgement?', options: ['A sentence that only records blame has chosen the first job and abandoned the second', 'Truth should be softened', 'The project lost a week', 'The sender had warned in November'], answer: 0, explanation: { ar: 'دي جملة الحكم، مش وصف حدث.', en: 'That is the judgement, not a report of an event.' } },
        ],
    },
];
