/** B2, unit 3 — news and media: reported speech, a news report, a written summary. */
import type { Lesson } from './types';

export const B2_U3_LESSONS: Lesson[] = [
    {
        id: 'b2-u3-l1',
        level: 'B2',
        unitId: 'b2-u3',
        order: 1,
        title: { ar: 'الكلام المنقول: reported speech', en: 'Reported speech' },
        skill: 'grammar',
        minutes: 18,
        difficulty: 3,
        objectives: [
            { ar: 'تنقل كلام حد وتظبط الزمن.', en: 'Report what someone said and shift the tense.' },
            { ar: 'تستخدم say وtell صح.', en: 'Use say and tell correctly.' },
            { ar: 'تحوّل سؤال لكلام منقول.', en: 'Turn a question into reported speech.' },
        ],
        explanation: {
            ar: [
                'لما تنقل كلام حد بعد said أو told، الزمن بيرجع خطوة: “I am tired” ← She said she was tired.',
                'tell بياخد مفعول: She told me. وsay من غير مفعول: She said. مبنقولش She said me.',
                'السؤال بيتحول لجملة، ومن غير سؤال: “Where do you live?” ← He asked where I lived. مش He asked where did I live.',
                'لو الخبر لسه جديد، ينفع تسيب الزمن زي ما هو: He says the road is closed.',
            ],
            en: [
                'When you report after said or told, the tense steps back: “I am tired” becomes She said she was tired.',
                'Tell takes a person: She told me. Say does not: She said. Never She said me.',
                'A question becomes a statement with no question form: “Where do you live?” becomes He asked where I lived, not He asked where did I live.',
                'If the news is still true, you can keep the tense: He says the road is closed.',
            ],
        },
        examples: [
            { text: 'The minister said the bridge would reopen in June.', note: { ar: 'will ← would.', en: 'Will becomes would.' } },
            { text: 'She told me she had sent the report.', note: { ar: 'tell + مفعول.', en: 'Tell takes a person.' } },
            { text: 'He asked when the meeting would start.', note: { ar: 'سؤال بقى جملة.', en: 'A question became a statement.' } },
        ],
        exercises: [
            { id: 'b2-u3-l1-e1', kind: 'choice', prompt: 'Report this: “I am tired,” she said.', options: ['She said she was tired.', 'She said she is tired tomorrow.', 'She told she was tired.', 'She said me she was tired.'], answer: 0, explanation: { ar: 'am ← was بعد said.', en: 'Am becomes was after said.' } },
            { id: 'b2-u3-l1-e2', kind: 'correction', prompt: 'Choose the correct sentence.', options: ['She said me the news.', 'She told me the news.', 'She told the news to me she said.', 'She said to me the news told.'], answer: 1, explanation: { ar: 'tell + مفعول، say من غير مفعول.', en: 'Tell takes a person; say does not.' } },
            { id: 'b2-u3-l1-e3', kind: 'fill', prompt: 'Report it: “The bridge will reopen in June,” he said. → He said the bridge ___ reopen in June.', accepted: ['would'], explanation: { ar: 'will ← would.', en: 'Will becomes would.' } },
            { id: 'b2-u3-l1-e4', kind: 'order', prompt: 'Put the words in order.', words: ['He', 'asked', 'where', 'I', 'lived'], answer: 'He asked where I lived', explanation: { ar: 'السؤال المنقول مفيش فيه did.', en: 'Reported questions drop did.' } },
            { id: 'b2-u3-l1-e5', kind: 'choice', prompt: 'Report this question: “When does the meeting start?”', options: ['He asked when the meeting started.', 'He asked when did the meeting start.', 'He asked when does the meeting start.', 'He asked when the meeting starts did.'], answer: 0, explanation: { ar: 'الترتيب بيبقى جملة عادية.', en: 'The word order becomes a plain statement.' } },
            { id: 'b2-u3-l1-e6', kind: 'fill', prompt: 'Complete: She told ___ she had sent the report.', accepted: ['me', 'him', 'her', 'us', 'them'], explanation: { ar: 'tell لازم مفعول.', en: 'Tell needs a person.' } },
            { id: 'b2-u3-l1-e7', kind: 'trueFalse', prompt: 'In reported speech, a present tense can stay present when the fact is still true.', answer: true, explanation: { ar: 'لو الخبر لسه صحيح، الزمن يفضل.', en: 'If the fact still holds, the tense can stay.' } },
        ],
        feedback: {
            ar: 'قبل ما تنقل كلام، اسأل نفسك: الحكاية انتهت ولا لسه؟ ده اللي بيحدد الزمن.',
            en: 'Before you report, ask whether the story is over or still true. That decides the tense.',
        },
    },
    {
        id: 'b2-u3-l2',
        level: 'B2',
        unitId: 'b2-u3',
        order: 2,
        title: { ar: 'قراءة: خبر وتفاصيله', en: 'Reading: a news report' },
        skill: 'reading',
        minutes: 18,
        difficulty: 3,
        objectives: [
            { ar: 'تقرا خبر وتعرف مين قال إيه.', en: 'Read a report and tell who said what.' },
            { ar: 'تفصل الخبر عن التصريح.', en: 'Separate the event from the statement about it.' },
            { ar: 'تلاحظ الكلمات اللي بتبين المصدر.', en: 'Notice the words that mark a source.' },
        ],
        explanation: {
            ar: [
                'الخبر بيبدأ بأهم حاجة: مين عمل إيه وامتى. التفاصيل بعد كده.',
                'التصريح بيتكتب بكلمات زي said، according to، a spokesperson for. الكلمات دي بتقولك المصدر مش الكاتب.',
                'لو الخبر بيقول «حسب مسؤول»، يبقى المعلومة مش مؤكدة من الكاتب. ده فرق مهم في القراءة.',
            ],
            en: [
                'A news report starts with the most important thing: who did what, and when. Details come later.',
                'A statement is marked with words like said, according to, a spokesperson for. Those words name the source, not the writer.',
                'If the report says "according to an official", the writer has not confirmed it. That distinction matters when you read.',
            ],
        },
        examples: [
            { text: 'The city announced on Monday that two bus lines would be added.', note: { ar: 'الحدث والزمن في أول جملة.', en: 'The event and the time come first.' } },
            { text: 'According to a spokesperson, the work will take six months.', note: { ar: 'مصدر التصريح.', en: 'The source of the statement.' } },
            { text: 'Residents said the noise had started in April.', note: { ar: 'كلام السكان مش كلام الكاتب.', en: 'The residents’ words, not the writer’s.' } },
        ],
        exercises: [
            { id: 'b2-u3-l2-e1', kind: 'reading', prompt: 'Read the report and answer.', passage: 'Two bus lines for the eastern district. The city announced on Monday that two new bus lines would serve the eastern district from September. The lines will run every fifteen minutes until midnight. According to a spokesperson for the transport authority, the change follows a survey in which 68 per cent of residents said they would use a bus if one came every quarter of an hour. Residents we spoke to were cautious: one shopkeeper said the old line had been promised twice before and never arrived. The authority said the new timetable would be published in August.', options: ['The promise is new but residents remember older ones.', 'The buses started in September.', 'Residents asked for fewer buses.', 'The timetable is already published.'], answer: 0, explanation: { ar: 'الخبر جديد، وأهل المنطقة فاكرين وعود قديمة.', en: 'The promise is new; residents remember earlier ones.' } },
            { id: 'b2-u3-l2-e2', kind: 'fill', prompt: 'From the report: the buses will run every ___ minutes.', accepted: ['15', 'fifteen'], explanation: { ar: 'المدة مكتوبة: every fifteen minutes.', en: 'The report says every fifteen minutes.' } },
            { id: 'b2-u3-l2-e3', kind: 'trueFalse', prompt: 'The report says the buses have already started running.', answer: false, explanation: { ar: 'هيبدأوا من سبتمبر.', en: 'They start in September.' } },
            { id: 'b2-u3-l2-e4', kind: 'choice', prompt: 'Who said 68 per cent of residents would use a bus?', options: ['A spokesperson for the transport authority', 'The shopkeeper', 'The writer', 'The residents we spoke to'], answer: 0, explanation: { ar: 'الرقم في تصريح المسؤول.', en: 'The figure comes in the spokesperson’s statement.' } },
            { id: 'b2-u3-l2-e5', kind: 'choice', prompt: 'Which words show that a claim comes from a source, not the writer?', options: ['According to', 'will run', 'on Monday', 'every fifteen minutes'], answer: 0, explanation: { ar: 'According to بتسمي المصدر.', en: 'According to names the source.' } },
            { id: 'b2-u3-l2-e6', kind: 'match', prompt: 'Match each part of the report with what it does.', pairs: [{ left: 'The city announced', right: 'states the event' }, { left: 'According to a spokesperson', right: 'names a source' }, { left: 'Residents were cautious', right: 'adds the reaction' }, { left: 'would be published in August', right: 'gives the next step' }], explanation: { ar: 'الخبر مبني من أجزاء ليها وظايف.', en: 'A report is built from parts with jobs.' } },
        ],
        feedback: {
            ar: 'لما تقرا خبر، اسأل: مين قال ده؟ لو الكاتب مش عارف، الخبر مش مؤكد.',
            en: 'When you read news, ask who said it. If the writer does not know, the claim is not confirmed.',
        },
    },
    {
        id: 'b2-u3-l3',
        level: 'B2',
        unitId: 'b2-u3',
        order: 3,
        title: { ar: 'كتابة: تلخيص مقال', en: 'Writing: a summary' },
        skill: 'writing',
        minutes: 20,
        difficulty: 4,
        objectives: [
            { ar: 'تلخص مقال في ٨٠ كلمة.', en: 'Summarise an article in 80 words.' },
            { ar: 'تحافظ على الفكرة الأساسية بس.', en: 'Keep the main idea and nothing else.' },
            { ar: 'تحكم على تلخيصك بقايمة.', en: 'Judge your summary against a checklist.' },
        ],
        explanation: {
            ar: [
                'المهمة: لخص مقال «شوارع أقل عربيات» اللي قريته في الوحدة اللي فاتت في ٨٠ كلمة.',
                'التلخيص مش نسخ: خد الفكرة والنتيجة والاعتراض، واكتبهم بكلامك من غير أرقام كتير.',
                'التطبيق مش بيصحح الكتابة. إنت اللي هتقارن بالقايمة والتلخيص النموذجي.',
            ],
            en: [
                'The task: summarise the "streets with fewer cars" article from the last unit in 80 words.',
                'A summary is not a copy: take the idea, the result and the objection, and write them in your own words without every number.',
                'The app does not mark your writing. You compare with the checklist and the model summary.',
            ],
        },
        examples: [
            { text: 'The article describes a year-long trial in which the city closed eleven streets to cars.', note: { ar: 'افتتاحية بتقول الموضوع.', en: 'An opening that names the subject.' } },
            { text: 'Traffic fell and the air improved, but shop owners reported lost customers.', note: { ar: 'النتيجة والاعتراض في جملة.', en: 'Result and objection in one sentence.' } },
            { text: 'The writer judges the scheme promising but unfinished.', note: { ar: 'حكم الكاتب.', en: 'The writer’s judgement.' } },
        ],
        exercises: [],
        selfAssessment: {
            task: {
                ar: 'لخص المقال في ٨٠ كلمة (٧٠–٩٠ مقبول): إيه اللي المدينة عملته، إيه اللي حصل، وإيه الاعتراض.',
                en: 'Summarise the article in 80 words (70 to 90 is fine): what the city did, what happened, and the objection.',
            },
            modelAnswer:
                'The article describes a year-long trial in which the city closed eleven streets in the old centre to private cars. Traffic inside the closed area fell by about a third and the air became cleaner. Some shop owners, however, reported losing customers to a nearby mall and complained that deliveries arrived late. The city responded with extra bus lines and loading bays. The writer judges the scheme promising but not yet proven.',
            checklist: [
                { ar: 'قلت إيه اللي المدينة عملته؟', en: 'Did you say what the city did?' },
                { ar: 'قلت النتيجة الأساسية؟', en: 'Did you give the main result?' },
                { ar: 'ذكرت الاعتراض؟', en: 'Did you include the objection?' },
                { ar: 'التلخيص بكلامك، مش منقول حرفيًا من المقال؟', en: 'Is it in your own words, not copied from the article?' },
                { ar: 'التلخيص بين ٧٠ و٩٠ كلمة؟', en: 'Is it between 70 and 90 words?' },
                { ar: 'مفيش تفصيلة مش موجودة في المقال؟', en: 'Is there no detail that is not in the article?' },
            ],
        },
        feedback: {
            ar: 'التلخيص اللي بيدخل فيه كل حاجة مش تلخيص. اختار أهم تلات حاجات وسيب الباقي.',
            en: 'A summary that holds everything is not a summary. Keep the three most important things and leave the rest.',
        },
    },
];
