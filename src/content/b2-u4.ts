/** B2, unit 4 — society and relationships: relative clauses, deduction, an opinion piece, a debate. */
import type { Lesson } from './types';

export const B2_U4_LESSONS: Lesson[] = [
    {
        id: 'b2-u4-l1',
        level: 'B2',
        unitId: 'b2-u4',
        order: 1,
        title: { ar: 'الوصف والاستنتاج: who وmust be', en: 'Describing and deducing: who and must be' },
        skill: 'grammar',
        minutes: 18,
        difficulty: 4,
        objectives: [
            { ar: 'تضيف معلومة بجملة وصل.', en: 'Add information with a relative clause.' },
            { ar: 'تفرّق بين الجملة الواصلة المحددة وغير المحددة.', en: 'Tell a defining relative clause from a non-defining one.' },
            { ar: 'تستنتج بـmust وmight وcan’t.', en: 'Make deductions with must, might and can’t.' },
        ],
        explanation: {
            ar: [
                'الجملة الواصلة بتوصف الاسم: the neighbour who helped me. لو المعلومة ضرورية للتعريف، مفيش فاصلة.',
                'لو المعلومة إضافة مش ضرورية، بين فاصلتين: My brother, who lives in Cairo, is a teacher. ومعاها مبنستخدمش that.',
                'الاستنتاج: must be (متأكد)، might be (ممكن)، can’t be (مستحيل). He must be tired, he worked all night.',
                'مبنقولش must be لو إحنا شايفينه. must للاستنتاج من دليل مش للإعلان.',
            ],
            en: [
                'A relative clause describes a noun: the neighbour who helped me. If the information is needed to identify the person, there are no commas.',
                'If the information is an extra, put commas around it: My brother, who lives in Cairo, is a teacher. And never use that in this kind.',
                'Deduction: must be (certain), might be (possible), can’t be (impossible). He must be tired; he worked all night.',
                'Do not use must be for something you can see directly. Must marks a conclusion from evidence.',
            ],
        },
        examples: [
            { text: 'The woman who called you is my aunt.', note: { ar: 'واصلة محددة، من غير فاصلة.', en: 'A defining clause, no commas.' } },
            { text: 'My neighbour, who is a nurse, works nights.', note: { ar: 'إضافة بين فاصلتين.', en: 'Extra information between commas.' } },
            { text: 'She can’t be at home; her car is gone.', note: { ar: 'استنتاج بالاستحالة.', en: 'Deduction from impossibility.' } },
        ],
        exercises: [
            { id: 'b2-u4-l1-e1', kind: 'choice', prompt: 'Choose the sentence that needs commas.', options: ['My brother, who lives in Cairo, is a teacher.', 'The man who called is my brother.', 'The woman who helped me was kind.', 'The friend who moved away called.'], answer: 0, explanation: { ar: 'المعلومة إضافة مش تعريف.', en: 'The information is an extra, not an identifier.' } },
            { id: 'b2-u4-l1-e2', kind: 'fill', prompt: 'Complete: The woman ___ called you is my aunt.', accepted: ['who', 'that'], explanation: { ar: 'who/that للعاقل في الواصلة المحددة.', en: 'Who or that for a person in a defining clause.' } },
            { id: 'b2-u4-l1-e3', kind: 'correction', prompt: 'Choose the correct sentence.', options: ['My brother, that lives in Cairo, is a teacher.', 'My brother, who lives in Cairo, is a teacher.', 'My brother who lives in Cairo is a teacher, extra information.', 'My brother, which lives in Cairo, is a teacher.'], answer: 1, explanation: { ar: 'الإضافة بين فاصلتين بـwho مش that.', en: 'Extra information takes who, not that.' } },
            { id: 'b2-u4-l1-e4', kind: 'choice', prompt: 'He worked all night and has not slept. Choose the deduction.', options: ['He must be tired.', 'He can’t be tired.', 'He might be a doctor.', 'He must be sleeping now.'], answer: 0, explanation: { ar: 'دليل قوي = must.', en: 'Strong evidence takes must.' } },
            { id: 'b2-u4-l1-e5', kind: 'choice', prompt: 'Her car is gone and her coat is not here. Choose the deduction.', options: ['She can’t be at home.', 'She must be at home.', 'She might be at home.', 'She should be at home.'], answer: 0, explanation: { ar: 'الدليل بينفي = can’t.', en: 'Evidence against it takes can’t.' } },
            { id: 'b2-u4-l1-e6', kind: 'order', prompt: 'Put the words in order.', words: ['The', 'neighbour', 'who', 'helped', 'me', 'moved', 'away'], answer: 'The neighbour who helped me moved away', explanation: { ar: 'الواصلة بتوصف الفاعل.', en: 'The relative clause describes the subject.' } },
            { id: 'b2-u4-l1-e7', kind: 'trueFalse', prompt: 'You can use that after a comma in a non-defining clause.', answer: false, explanation: { ar: 'that ممنوعة في غير المحددة.', en: 'That is not used in a non-defining clause.' } },
        ],
        feedback: {
            ar: 'الفاصلة بتغير المعنى: بدونها بتعرّف، ومعاها بتضيف. اختار على حسب اللي عايزه.',
            en: 'The comma changes the meaning: without it you identify, with it you add. Choose the one you mean.',
        },
    },
    {
        id: 'b2-u4-l2',
        level: 'B2',
        unitId: 'b2-u4',
        order: 2,
        title: { ar: 'قراءة: مقال رأي', en: 'Reading: an opinion piece' },
        skill: 'reading',
        minutes: 18,
        difficulty: 4,
        objectives: [
            { ar: 'تقرا مقال رأي وتعرف موقف الكاتب.', en: 'Read an opinion piece and find the writer’s position.' },
            { ar: 'تفصل الحجة عن المثال.', en: 'Tell the argument from the example.' },
            { ar: 'تحكم على قوة الحجة.', en: 'Judge how strong the argument is.' },
        ],
        explanation: {
            ar: [
                'مقال الرأي مش خبر: الكاتب عايز يقنعك. موقفه بيبان في أول فقرة وآخر فقرة.',
                'المثال بيدعم الحجة مش بيبقى هو الحجة. لو شلت المثال والحجة لسه واقفة، يبقى مثال.',
                'الحجة القوية بترد على الاعتراض. الحجة الضعيفة بتتجاهله أو بتستهزئ بيه.',
            ],
            en: [
                'An opinion piece is not news: the writer wants to persuade you. The position shows in the first and last paragraphs.',
                'An example supports the argument; it is not the argument. If the point survives without the example, it was an example.',
                'A strong argument answers the objection. A weak one ignores it or mocks it.',
            ],
        },
        examples: [
            { text: 'My position is simple: a city that only moves cars moves nothing else.', note: { ar: 'موقف صريح.', en: 'A stated position.' } },
            { text: 'For example, the school street in Madrid cut morning traffic by half.', note: { ar: 'مثال.', en: 'An example.' } },
            { text: 'The usual objection is that shops will suffer, and it deserves an answer.', note: { ar: 'اعتراض بيتاخد بجدية.', en: 'An objection taken seriously.' } },
        ],
        exercises: [
            { id: 'b2-u4-l2-e1', kind: 'reading', prompt: 'Read the piece and answer.', passage: 'A street is not a car park. My position is simple: a street that only moves cars moves nothing else. A street where children can walk to school, where a neighbour can stand and talk, where a bus arrives on time, does more for a city than four lanes of traffic. The usual objection is that shops will suffer if cars cannot park outside. It deserves an answer rather than a shrug. Where cities have tried it, the shops that adapted, with loading bays and short walking distances from car parks, kept their customers; the ones that did nothing did not. That is not an argument against change. It is an argument for planning it properly.', options: ['The writer supports closing streets to cars if it is planned well.', 'The writer wants all cars banned everywhere.', 'The writer thinks shops always lose.', 'The writer thinks planning does not matter.'], answer: 0, explanation: { ar: 'الموقف: نعم بشرط التخطيط.', en: 'The position is yes, on condition of planning.' } },
            { id: 'b2-u4-l2-e2', kind: 'trueFalse', prompt: 'The writer dismisses the shop owners’ objection.', answer: false, explanation: { ar: 'الكاتب بيقول إن الاعتراض يستاهل رد.', en: 'The writer says the objection deserves an answer.' } },
            { id: 'b2-u4-l2-e3', kind: 'choice', prompt: 'Which sentence is the writer’s main claim?', options: ['A street that only moves cars moves nothing else.', 'Shops that adapted kept their customers.', 'The usual objection is about parking.', 'Planning matters.'], answer: 0, explanation: { ar: 'الجملة الأولى هي الحجة الأساسية.', en: 'The first sentence is the main claim.' } },
            { id: 'b2-u4-l2-e4', kind: 'choice', prompt: 'Which part is an example, not the argument?', options: ['Cities where shops adapted with loading bays kept their customers.', 'A street that only moves cars moves nothing else.', 'The objection deserves an answer.', 'It is an argument for planning.'], answer: 0, explanation: { ar: 'المثال بيبدأ من مدن جرّبت.', en: 'The example starts from cities that tried it.' } },
            { id: 'b2-u4-l2-e5', kind: 'fill', prompt: 'From the piece: the writer says the objection deserves an ___ rather than a shrug.', accepted: ['answer'], explanation: { ar: 'الكلمة مكتوبة في النص.', en: 'The word is in the text.' } },
            { id: 'b2-u4-l2-e6', kind: 'match', prompt: 'Match each move with the sentence that makes it.', pairs: [{ left: 'position', right: 'A street that only moves cars moves nothing else' }, { left: 'objection', right: 'shops will suffer if cars cannot park' }, { left: 'conclusion', right: 'an argument for planning it properly' }], explanation: { ar: 'المقال مبني من موقف واعتراض وخلاصة.', en: 'The piece is built from position, objection and conclusion.' } },
        ],
        feedback: {
            ar: 'لما تقرا مقال رأي، اكتب موقف الكاتب في جملة واحدة. لو مقدرتش، اقرا أول وآخر فقرة تاني.',
            en: 'When you read an opinion piece, write the writer’s position in one sentence. If you cannot, read the first and last paragraph again.',
        },
    },
    {
        id: 'b2-u4-l3',
        level: 'B2',
        unitId: 'b2-u4',
        order: 3,
        title: { ar: 'مهمة كلام: مناظرة قصيرة', en: 'Speaking task: a short debate' },
        skill: 'speaking',
        minutes: 20,
        difficulty: 4,
        objectives: [
            { ar: 'تدافع عن موقف ضد موقف تاني.', en: 'Defend a position against another one.' },
            { ar: 'تستخدم must be وmight be في الاستنتاج.', en: 'Use must be and might be to draw conclusions.' },
            { ar: 'تحكم على محاولتك بقايمة.', en: 'Judge your attempt against a checklist.' },
        ],
        explanation: {
            ar: [
                'المهمة: دقيقتين تدافع عن واحد من موقفين: «السوشيال ميديا قرّبت الناس» أو «باعدتهم». اختار واحد ودافع عنه.',
                'الهيكل: موقفك، سببين، مثال، والاعتراض اللي متوقع وردك عليه.',
                'التطبيق مش بيصحح الكلام. سجّل، اسمع مرة، وقيس محاولتك بالقايمة.',
            ],
            en: [
                'The task: two minutes defending one of two positions: "social media brought people closer" or "it pushed them apart". Choose one and defend it.',
                'The structure: your position, two reasons, an example, and the objection you expect plus your answer.',
                'The app does not mark your speaking. Record, listen once, and measure your attempt against the checklist.',
            ],
        },
        examples: [
            { text: 'My position is that it brought people closer, for two reasons.', note: { ar: 'موقف وعدد الأسباب.', en: 'Position and the number of reasons.' } },
            { text: 'Someone might say it isolates us; however, the calls are real.', note: { ar: 'اعتراض متوقع ورد.', en: 'An expected objection and an answer.' } },
            { text: 'So the tool is not the problem; the way we use it is.', note: { ar: 'خلاصة.', en: 'A closing conclusion.' } },
        ],
        exercises: [],
        selfAssessment: {
            task: {
                ar: 'اتكلم دقيقتين عن موقف واحد: السوشيال ميديا قرّبت الناس ولا باعدتهم؟ سببين، مثال، واعتراض وردك عليه.',
                en: 'Speak for two minutes on one position: has social media brought people closer or pushed them apart? Two reasons, an example, and an objection with your answer.',
            },
            modelAnswer:
                'My position is that social media has brought people closer, for two reasons. The first is distance: my aunt lives in another country, and I see her face every week, which was impossible when a phone call cost a fortune. The second is finding people: someone who moves to a new city can find a group that shares what they care about in a single evening. Someone might say that it isolates us, and there is truth in that, because a family can sit in one room and speak to nobody. However, the tool is not the problem; the way we use it is. So my position stands: it brings people closer when we use it to arrange real meetings, not instead of them.',
            checklist: [
                { ar: 'قلت موقفك في أول جملة؟', en: 'Did you state your position in the first sentence?' },
                { ar: 'اديت سببين واضحين؟', en: 'Did you give two clear reasons?' },
                { ar: 'ضربت مثال واحد على الأقل؟', en: 'Did you give at least one example?' },
                { ar: 'ذكرت الاعتراض ورديت عليه؟', en: 'Did you name the objection and answer it?' },
                { ar: 'استخدمت might أو must في استنتاج؟', en: 'Did you use might or must to draw a conclusion?' },
                { ar: 'الكلام مفهوم من أول مرة؟', en: 'Was it understandable the first time?' },
            ],
        },
        feedback: {
            ar: 'المناظرة مش خناقة. أقوى حجة هي اللي بتفهم الطرف التاني قبل ما ترد.',
            en: 'A debate is not a fight. The strongest case understands the other side before answering it.',
        },
    },
];
