/** B1, unit 2 — work and interviews: experience, a job advert, an application email. */
import type { Lesson } from './types';

export const B1_U2_LESSONS: Lesson[] = [
    {
        id: 'b1-u2-l1',
        level: 'B1',
        unitId: 'b1-u2',
        order: 1,
        title: { ar: 'الخبرة: present perfect', en: 'Experience: the present perfect' },
        skill: 'grammar',
        minutes: 15,
        difficulty: 2,
        objectives: [
            { ar: 'تحكي عن خبرة شغل من غير ما تحدد وقت.', en: 'Talk about work experience without fixing a time.' },
            { ar: 'تفرّق بين I worked وI have worked.', en: 'Tell I worked from I have worked.' },
            { ar: 'تستخدم for وsince صح.', en: 'Use for and since correctly.' },
        ],
        explanation: {
            ar: [
                'الخبرة بنقولها بـhave/has + التصريف التالت: I have worked with children. Have you ever managed a team?',
                'الفرق اللي بيفرق: I worked in a bank سنة 2019 (وقت معروف وانتهى). I have worked in a bank (خبرة في حياتي، مش مهم امتى).',
                'for بتيجي مع المدة: for three years. وsince مع نقطة البداية: since 2021.',
                'الرد القصير على Have you ever…؟ بيبقى Yes, I have. أو No, I haven’t. مش Yes, I did.',
            ],
            en: [
                'Experience takes have/has + past participle: I have worked with children. Have you ever managed a team?',
                'The difference that matters: I worked in a bank in 2019 (a known, finished time). I have worked in a bank (some time in my life, the date is not the point).',
                'For goes with a length of time: for three years. Since goes with a starting point: since 2021.',
                'The short answer to Have you ever…? is Yes, I have. or No, I haven’t., not Yes, I did.',
            ],
        },
        examples: [
            { text: 'I have worked in customer service for four years.', note: { ar: 'خبرة + مدة.', en: 'Experience with a length of time.' } },
            { text: 'She has been a team leader since 2022.', note: { ar: 'since مع نقطة بداية.', en: 'Since with a starting point.' } },
            { text: 'I worked in a hotel in 2019, then I moved here.', note: { ar: 'وقت معروف وانتهى.', en: 'A finished time, so the past simple.' } },
        ],
        exercises: [
            { id: 'b1-u2-l1-e1', kind: 'choice', prompt: 'Which sentence is about experience at some time in your life?', options: ['I have worked in a bank.', 'I am working in a bank.', 'I worked in a bank yesterday.', 'I will work in a bank.'], answer: 0, explanation: { ar: 'have worked = خبرة، من غير وقت محدد.', en: 'Have worked is experience with no fixed time.' } },
            { id: 'b1-u2-l1-e2', kind: 'fill', prompt: 'Complete: She ___ (work) here since 2019.', accepted: ['has worked'], explanation: { ar: 'since + نقطة بداية، والفعل في التصريف التالت.', en: 'Since takes a starting point, and the verb is a past participle.' } },
            { id: 'b1-u2-l1-e3', kind: 'choice', prompt: 'I have known him ___ ten years.', options: ['for', 'since', 'during', 'from'], answer: 0, explanation: { ar: 'ten years مدة، فبتاخد for.', en: 'Ten years is a length of time, so it takes for.' } },
            { id: 'b1-u2-l1-e4', kind: 'order', prompt: 'Put the words in order.', words: ['Have', 'you', 'ever', 'worked', 'abroad'], answer: 'Have you ever worked abroad', explanation: { ar: 'سؤال الخبرة بـever.', en: 'The experience question with ever.' } },
            { id: 'b1-u2-l1-e5', kind: 'correction', prompt: 'Choose the correct sentence.', options: ['I have seen him yesterday.', 'I saw him yesterday.', 'I have saw him yesterday.', 'I seen him yesterday.'], answer: 1, explanation: { ar: 'yesterday وقت معروف، فالماضي البسيط.', en: 'Yesterday is a finished time, so the past simple.' } },
            { id: 'b1-u2-l1-e6', kind: 'fill', prompt: 'Complete: I have been in this job ___ 2021.', accepted: ['since'], explanation: { ar: '2021 نقطة بداية، فبتاخد since.', en: '2021 is a starting point, so it takes since.' } },
            { id: 'b1-u2-l1-e7', kind: 'choice', prompt: 'Someone asks: Have you ever managed a team? Give the short answer.', options: ['Yes, I have.', 'Yes, I did.', 'Yes, I do.', 'Yes, I am.'], answer: 0, explanation: { ar: 'السؤال بـhave، فالرد بـhave.', en: 'The question uses have, so the answer uses have.' } },
        ],
        feedback: {
            ar: 'لو ينفع تحط «امتى» في الجملة، يبقى ماضي بسيط. لو مش مهم امتى، يبقى present perfect.',
            en: 'If you can answer "when", use the past simple. If the date does not matter, use the present perfect.',
        },
    },
    {
        id: 'b1-u2-l2',
        level: 'B1',
        unitId: 'b1-u2',
        order: 2,
        title: { ar: 'قراءة: إعلان وظيفة', en: 'Reading: a job advert' },
        skill: 'reading',
        minutes: 15,
        difficulty: 2,
        objectives: [
            { ar: 'تفصل المطلوب عن المسؤوليات في إعلان وظيفة.', en: 'Separate requirements from duties in a job advert.' },
            { ar: 'تلاقي المعلومة في النص بسرعة.', en: 'Find information in a text quickly.' },
            { ar: 'تعرف لو ينفع تقدم ولا لأ.', en: 'Decide whether you can apply.' },
        ],
        explanation: {
            ar: [
                'إعلان الوظيفة عادةً فيه تلات حاجات: مين الشركة، إيه المطلوب منك (responsibilities)، وإيه الشروط (requirements).',
                'الكلمات اللي تلفت نظرك: must (لازم)، should (يفضل)، experience in، able to، a plus (ميزة إضافية).',
                'must أقوى من should: لو مكتوب must، ده شرط ومش هيتنازلوا عنه.',
            ],
            en: [
                'A job advert usually has three parts: who the company is, what you will do (responsibilities), and what they need (requirements).',
                'Watch these words: must (a condition), should (preferred), experience in, able to, a plus (a bonus).',
                'Must is stronger than should: if it says must, it is a condition they will not drop.',
            ],
        },
        examples: [
            { text: 'You must have two years of experience in customer service.', note: { ar: 'must = شرط.', en: 'Must marks a condition.' } },
            { text: 'Knowledge of Arabic and English is required.', note: { ar: 'required = مطلوب.', en: 'Required means it is needed.' } },
            { text: 'Experience with bookings is a plus.', note: { ar: 'a plus = ميزة مش شرط.', en: 'A plus is a bonus, not a condition.' } },
        ],
        exercises: [
            { id: 'b1-u2-l2-e1', kind: 'reading', prompt: 'Read the advert and answer.', passage: 'Front Desk Assistant — Nile View Hotel, Cairo. We are looking for a front desk assistant to welcome guests, answer the phone and manage bookings. You must have at least one year of experience in customer service and speak good English. Arabic is required. Experience with hotel booking systems is a plus. The role is full time, and the shift starts at 2 pm.', options: ['One year of customer service experience is a condition.', 'Hotel booking systems are a condition.', 'Arabic is a bonus.', 'The job is part time.'], answer: 0, explanation: { ar: 'must have one year = شرط. booking systems مكتوب عنها a plus.', en: 'Must have one year is the condition; booking systems is a plus.' } },
            { id: 'b1-u2-l2-e2', kind: 'trueFalse', prompt: 'The advert says the job is part time.', answer: false, explanation: { ar: 'مكتوب full time.', en: 'The advert says full time.' } },
            { id: 'b1-u2-l2-e3', kind: 'trueFalse', prompt: 'Experience with hotel booking systems helps but is not required.', answer: true, explanation: { ar: 'a plus يعني ميزة مش شرط.', en: 'A plus is a bonus, not a condition.' } },
            { id: 'b1-u2-l2-e4', kind: 'choice', prompt: 'In an advert, which word marks the strongest condition?', options: ['must', 'a plus', 'should', 'nice to have'], answer: 0, explanation: { ar: 'must أقوى كلمة شرط.', en: 'Must is the strongest condition word.' } },
            { id: 'b1-u2-l2-e5', kind: 'match', prompt: 'Match each advert word with what it means.', pairs: [{ left: 'must', right: 'a condition they will not drop' }, { left: 'a plus', right: 'a bonus, not required' }, { left: 'responsibilities', right: 'what you will do' }, { left: 'requirements', right: 'what you need to have' }], explanation: { ar: 'كل كلمة من دول بتقول درجة الإلزام.', en: 'Each word says how strongly something is required.' } },
            { id: 'b1-u2-l2-e6', kind: 'fill', prompt: 'From the advert: the shift starts at ___ pm.', accepted: ['2', 'two'], explanation: { ar: 'المعلومة مكتوبة في آخر سطر.', en: 'The time is in the last line.' } },
        ],
        feedback: {
            ar: 'قبل ما تقدم، اقرا الإعلان مرتين: مرة للمطلوب ومرة للمسؤوليات. أغلب الرفض سببه شرط فاتك.',
            en: 'Before you apply, read the advert twice: once for requirements, once for duties. Most rejections come from a condition you missed.',
        },
    },
    {
        id: 'b1-u2-l3',
        level: 'B1',
        unitId: 'b1-u2',
        order: 3,
        title: { ar: 'كتابة: إيميل تقديم على وظيفة', en: 'Writing: an application email' },
        skill: 'writing',
        minutes: 20,
        difficulty: 3,
        objectives: [
            { ar: 'تكتب إيميل تقديم قصير وواضح.', en: 'Write a short, clear application email.' },
            { ar: 'تربط خبرتك بالوظيفة.', en: 'Connect your experience to the job.' },
            { ar: 'تحكم على إيميلك بقايمة.', en: 'Judge your own email against a checklist.' },
        ],
        explanation: {
            ar: [
                'المهمة: اكتب إيميل تقديم على وظيفة Front Desk Assistant اللي قريتها في الدرس اللي فات.',
                'الإيميل القصير بيكسب: تحية، جملة تقول بتقدم على إيه، فقرة صغيرة عن خبرتك، طلب مقابلة، ختام.',
                'التطبيق مش بيصحح الكتابة. إنت اللي هتقارن إيميلك بالإيميل النموذجي والقايمة اللي تحت.',
            ],
            en: [
                'The task: write an application email for the Front Desk Assistant job you read about in the last lesson.',
                'Short wins: a greeting, one line naming the job, a short paragraph on your experience, a request for an interview, a closing.',
                'The app does not mark your writing. You compare your email with the model answer and the checklist below.',
            ],
        },
        examples: [
            { text: 'I am writing to apply for the front desk assistant position.', note: { ar: 'سطر الغرض.', en: 'The purpose line.' } },
            { text: 'I have worked in customer service for two years.', note: { ar: 'خبرة بـpresent perfect.', en: 'Experience in the present perfect.' } },
            { text: 'I would be grateful for the chance to discuss my application.', note: { ar: 'طلب مهذب.', en: 'A polite request.' } },
        ],
        exercises: [],
        selfAssessment: {
            task: {
                ar: 'اكتب إيميل تقديم على وظيفة Front Desk Assistant. من ٨٠ لـ١٢٠ كلمة، واذكر خبرتك بالإنجليزي، واطلب مقابلة.',
                en: 'Write an application email for the Front Desk Assistant job. 80 to 120 words, mention your experience in English, and ask for an interview.',
            },
            modelAnswer:
                'Dear Mr Hassan,\n\nI am writing to apply for the front desk assistant position at Nile View Hotel.\n\nI have worked in customer service for two years, first in a bookshop and then at a clinic reception. In both jobs I welcomed people, answered the phone and solved problems calmly when the day was busy. I speak Arabic and English, and I learn new booking systems quickly.\n\nI would be grateful for the chance to discuss my application in an interview.\n\nYours sincerely,\nNour Adel',
            checklist: [
                { ar: 'قلت في أول سطرين بتقدم على إيه؟', en: 'Did you name the job in the first two lines?' },
                { ar: 'استخدمت present perfect للخبرة (I have worked…)؟', en: 'Did you use the present perfect for experience (I have worked…)?' },
                { ar: 'ربطت خبرتك بالوظيفة نفسها، مش كلام عام؟', en: 'Did you connect your experience to this job, not write in general?' },
                { ar: 'طلبت مقابلة بأدب؟', en: 'Did you ask for an interview politely?' },
                { ar: 'ختمت باسمك وبختام يناسب الرسمية؟', en: 'Did you close with your name and a formal closing?' },
                { ar: 'الإيميل تحت ١٢٠ كلمة ومفيش جملة طويلة مش مفهومة؟', en: 'Is it under 120 words with no sentence you cannot follow?' },
            ],
        },
        feedback: {
            ar: 'الإيميل اللي بيتقرا في نص دقيقة هو اللي بيترد عليه. اقطع أي جملة مش بتضيف حاجة.',
            en: 'The email that reads in half a minute is the one that gets an answer. Cut any sentence that adds nothing.',
        },
    },
];
