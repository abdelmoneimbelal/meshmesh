/** B1, unit 4 — travel problems: past continuous, a hotel review, a written review. */
import type { Lesson } from './types';

export const B1_U4_LESSONS: Lesson[] = [
    {
        id: 'b1-u4-l1',
        level: 'B1',
        unitId: 'b1-u4',
        order: 1,
        title: { ar: 'الحدث والخلفية: past continuous', en: 'Event and background: the past continuous' },
        skill: 'grammar',
        minutes: 15,
        difficulty: 3,
        objectives: [
            { ar: 'تحكي حكاية: حدث طويل وحدث قصير.', en: 'Tell a story: a long action and a short one.' },
            { ar: 'تستخدم while وwhen صح.', en: 'Use while and when correctly.' },
            { ar: 'توصف مشكلة في السفر بالترتيب.', en: 'Describe a travel problem in order.' },
        ],
        explanation: {
            ar: [
                'الماضي المستمر (was/were + ing) هو الخلفية: I was waiting at the gate.',
                'الماضي البسيط هو الحدث اللي قطع الخلفية: my phone rang.',
                'while بتيجي مع الخلفية الطويلة: While I was waiting, my phone rang. وwhen بتيجي مع الحدث القصير: I was waiting when my phone rang.',
                'مش كل حكاية محتاجة الاثنين: لو الأحداث ورا بعض بنستخدم ماضي بسيط بس: I arrived, I checked in, I went up.',
            ],
            en: [
                'The past continuous (was/were + ing) is the background: I was waiting at the gate.',
                'The past simple is the event that cut across it: my phone rang.',
                'While goes with the long background: While I was waiting, my phone rang. When goes with the short event: I was waiting when my phone rang.',
                'Not every story needs both: for a list of steps, use the past simple: I arrived, I checked in, I went up.',
            ],
        },
        examples: [
            { text: 'While we were checking in, the system stopped working.', note: { ar: 'خلفية + حدث.', en: 'Background plus event.' } },
            { text: 'I was walking to the station when it started to rain.', note: { ar: 'الحدث قطع الخلفية.', en: 'The event cut across the background.' } },
            { text: 'We arrived, took the key and went up to the room.', note: { ar: 'خطوات ورا بعض.', en: 'Steps in order.' } },
        ],
        exercises: [
            { id: 'b1-u4-l1-e1', kind: 'choice', prompt: 'Which sentence describes the background of a story?', options: ['I was waiting at the gate.', 'I lost my ticket.', 'I called the airline.', 'I bought a coffee.'], answer: 0, explanation: { ar: 'was waiting خلفية مستمرة.', en: 'Was waiting is a continuing background.' } },
            { id: 'b1-u4-l1-e2', kind: 'fill', prompt: 'Complete: While I ___ (wait) at the gate, my phone rang.', accepted: ['was waiting'], explanation: { ar: 'while + خلفية في الماضي المستمر.', en: 'While takes the past continuous background.' } },
            { id: 'b1-u4-l1-e3', kind: 'correction', prompt: 'Choose the correct sentence.', options: ['While I waited, the light went out.', 'While I was waiting, the light went out.', 'While I was waiting, the light was going out.', 'While I wait, the light went out.'], answer: 1, explanation: { ar: 'while + خلفية مستمرة، والحدث ماضي بسيط.', en: 'While takes a continuous background, and the event is past simple.' } },
            { id: 'b1-u4-l1-e4', kind: 'order', prompt: 'Put the words in order.', words: ['We', 'were', 'checking', 'in', 'when', 'the', 'system', 'stopped'], answer: 'We were checking in when the system stopped', explanation: { ar: 'خلفية + when + حدث.', en: 'Background, then when, then the event.' } },
            { id: 'b1-u4-l1-e5', kind: 'choice', prompt: 'Choose the sentence that lists steps in order.', options: ['We arrived, took the key and went up.', 'We were arriving, taking the key and going up.', 'We were arrived, took the key and went up.', 'We arrive, took the key and went up.'], answer: 0, explanation: { ar: 'خطوات ورا بعض = ماضي بسيط.', en: 'Steps in order take the past simple.' } },
            { id: 'b1-u4-l1-e6', kind: 'fill', prompt: 'Complete: I was walking to the station ___ it started to rain.', accepted: ['when'], explanation: { ar: 'الحدث القصير بعد when.', en: 'The short event follows when.' } },
            { id: 'b1-u4-l1-e7', kind: 'trueFalse', prompt: 'The past continuous can describe a finished list of steps.', answer: false, explanation: { ar: 'الخطوات ورا بعض ماضي بسيط.', en: 'A list of steps takes the past simple.' } },
        ],
        feedback: {
            ar: 'قبل ما تحكي مشكلة، حدد الخلفية والحدث. الحكاية اللي فيها الاتنين بتتفهم أسرع.',
            en: 'Before you tell a problem, mark the background and the event. A story with both is understood faster.',
        },
    },
    {
        id: 'b1-u4-l2',
        level: 'B1',
        unitId: 'b1-u4',
        order: 2,
        title: { ar: 'قراءة: تقييم فندق', en: 'Reading: a hotel review' },
        skill: 'reading',
        minutes: 15,
        difficulty: 2,
        objectives: [
            { ar: 'تقرا تقييم وتعرف صاحبه راضي ولا لأ.', en: 'Read a review and tell whether the writer was satisfied.' },
            { ar: 'تفصل المشكلة عن الحل اللي اتعرض.', en: 'Separate the problem from the solution offered.' },
            { ar: 'تاخد قرار من التقييم.', en: 'Make a decision from a review.' },
        ],
        explanation: {
            ar: [
                'التقييم الجيد بيقول حاجة حلوة وحاجة وحشة، وبعدين قرار: هيرجع ولا لأ.',
                'دور على كلمات المشكلة: but، however، unfortunately. وبعديها كلمات الحل: they offered، they moved us، they refunded.',
                'لو التقييم بيقول «المشكلة اتحلت» ده مش زي «المشكلة موجودة». الفرق بيفرق في القرار.',
            ],
            en: [
                'A useful review gives one good point, one bad point, then a decision: would they return.',
                'Look for problem words: but, however, unfortunately. Then solution words: they offered, they moved us, they refunded.',
                'The review that says the problem was solved is not the same as the problem still being there. That difference decides.',
            ],
        },
        examples: [
            { text: 'The room was small; however, it was spotless.', note: { ar: 'however بتقلب الاتجاه.', en: 'However turns the direction.' } },
            { text: 'Unfortunately, the air conditioning did not work.', note: { ar: 'كلمة مشكلة.', en: 'A problem word.' } },
            { text: 'They moved us to another room within an hour.', note: { ar: 'حل اتعرض.', en: 'A solution offered.' } },
        ],
        exercises: [
            { id: 'b1-u4-l2-e1', kind: 'reading', prompt: 'Read the review and answer.', passage: 'Two nights at the Cedar Hotel. The location is excellent, five minutes from the sea, and the staff were kind from the first minute. Unfortunately, the air conditioning in our room did not work, and the first night was very hot. We told reception in the morning; they moved us to another room within an hour and did not charge us for the first night. Breakfast is simple but fresh. Would I return? Yes, but I would ask for a room on the quiet side.', options: ['The writer would return with a small condition.', 'The writer would never return.', 'The writer had no problem at all.', 'The writer complained about the staff.'], answer: 0, explanation: { ar: 'قال Yes, but… يعني هيرجع بشرط.', en: 'Yes, but… means they would return with a condition.' } },
            { id: 'b1-u4-l2-e2', kind: 'trueFalse', prompt: 'The hotel charged for the first night.', answer: false, explanation: { ar: 'مكتوب did not charge us.', en: 'The review says they did not charge for it.' } },
            { id: 'b1-u4-l2-e3', kind: 'fill', prompt: 'From the review: the hotel is ___ minutes from the sea.', accepted: ['five', '5'], explanation: { ar: 'المعلومة في أول سطر.', en: 'The detail is in the first line.' } },
            { id: 'b1-u4-l2-e4', kind: 'choice', prompt: 'Which words show the problem in the review?', options: ['Unfortunately and did not work', 'Excellent and kind', 'Fresh and simple', 'Would I return'], answer: 0, explanation: { ar: 'كلمات المشكلة بتبدأ بـUnfortunately.', en: 'The problem starts with Unfortunately.' } },
            { id: 'b1-u4-l2-e5', kind: 'match', prompt: 'Match each review word with its job.', pairs: [{ left: 'however', right: 'turns to the other side' }, { left: 'unfortunately', right: 'introduces a problem' }, { left: 'they moved us', right: 'describes a solution' }], explanation: { ar: 'كل كلمة بتعمل شغل مختلف في التقييم.', en: 'Each word does a different job in a review.' } },
            { id: 'b1-u4-l2-e6', kind: 'choice', prompt: 'What did the hotel do about the problem?', options: ['Moved the guests to another room.', 'Gave them a free dinner.', 'Nothing at all.', 'Asked them to leave.'], answer: 0, explanation: { ar: 'الحل كان تغيير الغرفة.', en: 'The solution was a different room.' } },
        ],
        feedback: {
            ar: 'التقييم اللي بيقول المشكلة والحل مع بعض هو اللي ينفع تعتمد عليه.',
            en: 'A review that gives both the problem and the solution is the one worth trusting.',
        },
    },
    {
        id: 'b1-u4-l3',
        level: 'B1',
        unitId: 'b1-u4',
        order: 3,
        title: { ar: 'كتابة: تقييم قصير', en: 'Writing: a short review' },
        skill: 'writing',
        minutes: 20,
        difficulty: 3,
        objectives: [
            { ar: 'تكتب تقييم قصير لمكان زرته.', en: 'Write a short review of a place you visited.' },
            { ar: 'تذكر ميزة وعيب وقرار.', en: 'Give one good point, one problem, one decision.' },
            { ar: 'تحكم على تقييمك بقايمة.', en: 'Judge your review against a checklist.' },
        ],
        explanation: {
            ar: [
                'المهمة: اكتب تقييم من ٩٠ لـ١٢٠ كلمة لمكان زرته (فندق، مطعم، كافيه) فيه ميزة وعيب وقرار.',
                'الترتيب اللي بيشتغل: جملة افتتاحية بالمكان، الميزة، العيب بـUnfortunately أو However، اللي اتعمل، والقرار.',
                'التطبيق مش بيصحح الكتابة. إنت اللي هتقارن بالتقييم النموذجي والقايمة.',
            ],
            en: [
                'The task: write a 90 to 120 word review of a place you visited (hotel, restaurant, cafe) with one good point, one problem and a decision.',
                'The order that works: an opening line with the place, the good point, the problem with Unfortunately or However, what was done, and the decision.',
                'The app does not mark your writing. You compare your review with the model and the checklist.',
            ],
        },
        examples: [
            { text: 'We stayed at the Cedar Hotel for two nights in March.', note: { ar: 'افتتاحية بالمكان والوقت.', en: 'An opening with the place and time.' } },
            { text: 'However, the room was on the street side.', note: { ar: 'العيب.', en: 'The problem.' } },
            { text: 'I would go back, but I would book earlier.', note: { ar: 'القرار.', en: 'The decision.' } },
        ],
        exercises: [],
        selfAssessment: {
            task: {
                ar: 'اكتب تقييم قصير (٩٠–١٢٠ كلمة) لمكان زرته: ميزة، عيب، واللي اتعمل، وهترجع تاني ولا لأ.',
                en: 'Write a short review (90 to 120 words) of a place you visited: one good point, one problem, what was done, and whether you would return.',
            },
            modelAnswer:
                'We stayed at the Cedar Hotel for two nights in March. The location is excellent, five minutes from the sea, and the staff were kind from the first minute. Unfortunately, the air conditioning in our room did not work, and the first night was very hot. We told reception in the morning, and they moved us to another room within an hour. Breakfast is simple but fresh. Would I return? Yes, but I would ask for a room on the quiet side and I would book earlier, because the better rooms go first.',
            checklist: [
                { ar: 'ذكرت المكان وامتى كنت فيه؟', en: 'Did you name the place and when you were there?' },
                { ar: 'قلت ميزة واحدة واضحة؟', en: 'Did you give one clear good point?' },
                { ar: 'قلت عيب واحد واستخدمت Unfortunately أو However؟', en: 'Did you give one problem with Unfortunately or However?' },
                { ar: 'قلت اللي اتعمل حيال العيب؟', en: 'Did you say what was done about it?' },
                { ar: 'ختمت بقرار واضح (هترجع ولا لأ)؟', en: 'Did you close with a clear decision (would you return)?' },
                { ar: 'التقييم بين ٩٠ و١٢٠ كلمة؟', en: 'Is it between 90 and 120 words?' },
            ],
        },
        feedback: {
            ar: 'التقييم من غير قرار مالوش لازمة. القارئ عايز يعرف تروح ولا لأ.',
            en: 'A review without a decision is useless. The reader wants to know whether to go.',
        },
    },
];
