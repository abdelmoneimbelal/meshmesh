/**
 * The placement test question bank.
 *
 * Every item is original, written for this app. Each one carries a stable id, a
 * CEFR level, a skill, a difficulty inside that level, the correct answer, an
 * explanation in both interface languages, and the metadata the selector needs.
 *
 * Nothing here is a placeholder: a question that is not finished does not ship.
 */

export type Level = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export type SkillArea = 'vocabulary' | 'grammar' | 'reading' | 'listening';
export type QType = 'mcq' | 'fill' | 'correction' | 'reading' | 'listening';

export const LEVELS: Level[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export type Passage = {
    id: string;
    level: Level;
    title: string;
    text: string;
};

export type Question = {
    id: string;
    level: Level;
    skill: SkillArea;
    type: QType;
    /** 1 (easiest inside the level) to 5 (hardest). */
    difficulty: number;
    prompt: string;
    passageId?: string;
    /** Listening items only: the bundled audio file that carries the question. */
    audioId?: string;
    options?: string[];
    /** Index into options for choice questions. */
    answer?: number;
    /** Accepted typed answers for fill questions, already normalised. */
    accepted?: string[];
    explanation: { ar: string; en: string };
};

export const PASSAGES: Passage[] = [
    {
        id: 'p-a2-01',
        level: 'A2',
        title: 'A note on the door',
        text:
            'Hello! The café is closed today because the water is off. We are sorry. We will open again tomorrow at eight in the morning. If you need bread, the shop next door is open until six. Thank you for understanding. — Nadia',
    },
    {
        id: 'p-b1-01',
        level: 'B1',
        title: 'An email about a trip',
        text:
            'Hi Omar, I booked the train for Monday at 7:15, not 9:00, because the later train arrives after the meeting starts. The ticket is in my name but you can travel with the booking number I sent you. Please print it, since the station wifi was down last week and I do not want to risk it. I will meet you at the platform at seven. — Hana',
    },
    {
        id: 'p-b2-01',
        level: 'B2',
        title: 'Why cities are slowing down',
        text:
            'For decades, city planners treated speed as the clearest sign of progress: wider roads, faster cars, shorter journeys. Several European cities have now reversed that assumption. By lowering speed limits in the centre and giving the space to buses, bicycles and pedestrians, they found that average journey times barely changed, while the number of serious accidents fell sharply. The lesson is not that speed is unimportant, but that a street designed for one fast car carries fewer people than the same street designed for many slower ones.',
    },
    {
        id: 'p-c1-01',
        level: 'C1',
        title: 'The cost of a constant audience',
        text:
            'It is often said that social platforms shorten attention spans. The evidence for that claim is thinner than the claim itself. What the platforms reliably do is make attention public: every pause is measured, every exit recorded, every half-read paragraph counted. The result is not that people cannot concentrate, but that concentration becomes something they must defend, deliberately and repeatedly, against a system built to interrupt it. The remedy, if there is one, is unlikely to be a setting.',
    },
    {
        id: 'p-c2-01',
        level: 'C2',
        title: 'On learning a language late',
        text:
            'The notion that adults cannot learn a language as children do rests on a comparison that flatters the child. A child acquires a language over years of uninterrupted exposure, with no obligation to be correct and no cost to being wrong. An adult, by contrast, is usually granted an hour a week, is graded from the first lesson, and is expected to conduct business in the language before the grammar has settled. Where adults fail, it is rarely because their minds have closed; it is because the conditions under which children succeed have quietly been withdrawn.',
    },
];

const Q = (q: Question): Question => q;

export const QUESTIONS: Question[] = [
    // ---------- Vocabulary ----------
    Q({ id: 'v-a1-01', level: 'A1', skill: 'vocabulary', type: 'mcq', difficulty: 1,
        prompt: 'Which word means the same as "big"?',
        options: ['large', 'small', 'fast', 'quiet'], answer: 0,
        explanation: { ar: '"big" و"large" معناهم واحد: كبير.', en: '"Big" and "large" mean the same thing.' } }),
    Q({ id: 'v-a1-02', level: 'A1', skill: 'vocabulary', type: 'mcq', difficulty: 2,
        prompt: 'My mother\'s brother is my ___.',
        options: ['uncle', 'aunt', 'cousin', 'niece'], answer: 0,
        explanation: { ar: 'أخو الأم هو الخال، وبالإنجليزي uncle.', en: 'Your mother\'s brother is your uncle.' } }),
    Q({ id: 'v-a1-03', level: 'A1', skill: 'vocabulary', type: 'mcq', difficulty: 1,
        prompt: 'Which word is a colour?',
        options: ['blue', 'table', 'seven', 'run'], answer: 0,
        explanation: { ar: 'blue = أزرق، وده لون.', en: 'Blue is a colour; the others are a thing, a number and a verb.' } }),
    Q({ id: 'v-a2-01', level: 'A2', skill: 'vocabulary', type: 'mcq', difficulty: 1,
        prompt: '"Cheap" is the opposite of ___.',
        options: ['expensive', 'quiet', 'early', 'empty'], answer: 0,
        explanation: { ar: 'cheap رخيص، وعكسها expensive غالي.', en: 'Cheap is the opposite of expensive.' } }),
    Q({ id: 'v-a2-02', level: 'A2', skill: 'vocabulary', type: 'mcq', difficulty: 2,
        prompt: 'We need to ___ a table for dinner tonight.',
        options: ['book', 'cook', 'carry', 'close'], answer: 0,
        explanation: { ar: 'بنحجز ترابيزة بـ book، مش بنطبخها ولا بنشيلها.', en: 'You book a table; you do not cook or carry it.' } }),
    Q({ id: 'v-a2-03', level: 'A2', skill: 'vocabulary', type: 'mcq', difficulty: 3,
        prompt: 'She was ___ after the long trip.',
        options: ['exhausted', 'exciting', 'expensive', 'ordinary'], answer: 0,
        explanation: { ar: 'exhausted يعني مرهق، وده اللي بيحصل بعد سفر طويل.', en: 'Exhausted means very tired, which is what a long trip does.' } }),
    Q({ id: 'v-b1-01', level: 'B1', skill: 'vocabulary', type: 'mcq', difficulty: 1,
        prompt: 'A "reliable" person is someone you can ___.',
        options: ['trust', 'avoid', 'teach', 'replace'], answer: 0,
        explanation: { ar: 'reliable يعني تقدر تعتمد عليه، أي تثق فيه.', en: 'Reliable means you can depend on them, so you trust them.' } }),
    Q({ id: 'v-b1-02', level: 'B1', skill: 'vocabulary', type: 'mcq', difficulty: 2,
        prompt: 'The manager asked for a ___ of the report: a short version with the main points.',
        options: ['summary', 'story', 'shelf', 'signal'], answer: 0,
        explanation: { ar: 'النسخة المختصرة بأهم النقط اسمها summary.', en: 'A short version with the main points is a summary.' } }),
    Q({ id: 'v-b1-03', level: 'B1', skill: 'vocabulary', type: 'mcq', difficulty: 3,
        prompt: 'He ___ the meeting because he was ill.',
        options: ['called off', 'called on', 'called up', 'called out'], answer: 0,
        explanation: { ar: 'call off = يلغي. call on = يزور، call up = يتصل، call out = ينادي.', en: 'To call off something is to cancel it.' } }),
    Q({ id: 'v-b2-01', level: 'B2', skill: 'vocabulary', type: 'mcq', difficulty: 1,
        prompt: '"Feasible" most nearly means ___.',
        options: ['possible to do', 'expensive', 'unlikely', 'illegal'], answer: 0,
        explanation: { ar: 'feasible يعني ممكن تنفيذه عمليًا.', en: 'Feasible means possible to do in practice.' } }),
    Q({ id: 'v-b2-02', level: 'B2', skill: 'vocabulary', type: 'mcq', difficulty: 2,
        prompt: 'The two designs are ___: you can barely tell them apart.',
        options: ['virtually identical', 'widely different', 'slightly damaged', 'carefully planned'], answer: 0,
        explanation: { ar: 'لو مش بتقدر تفرق بينهم، فهم virtually identical، أي شبه بعض تقريبًا.', en: 'If you can barely tell them apart, they are virtually identical.' } }),
    Q({ id: 'v-b2-03', level: 'B2', skill: 'vocabulary', type: 'mcq', difficulty: 3,
        prompt: 'She gave a ___ account of the events, leaving out nothing.',
        options: ['comprehensive', 'reluctant', 'accidental', 'temporary'], answer: 0,
        explanation: { ar: 'comprehensive يعني شامل، وده اللي مبيغفلش حاجة.', en: 'Comprehensive means complete, which matches leaving nothing out.' } }),
    Q({ id: 'v-c1-01', level: 'C1', skill: 'vocabulary', type: 'mcq', difficulty: 1,
        prompt: 'To "mitigate" a risk means to ___ it.',
        options: ['reduce', 'spread', 'ignore', 'describe'], answer: 0,
        explanation: { ar: 'mitigate = يخفف من حدة الخطر، مش يتجاهله.', en: 'To mitigate a risk is to make it less severe.' } }),
    Q({ id: 'v-c1-02', level: 'C1', skill: 'vocabulary', type: 'mcq', difficulty: 2,
        prompt: 'His argument was ___: every claim rested on an assumption he never defended.',
        options: ['tenuous', 'generous', 'deliberate', 'conventional'], answer: 0,
        explanation: { ar: 'tenuous يعني ضعيف وواهي، وده وصف الحجة المبنية على افتراض مش مدافع عنه.', en: 'Tenuous means weak and flimsy, which fits an argument built on undefended assumptions.' } }),
    Q({ id: 'v-c1-03', level: 'C1', skill: 'vocabulary', type: 'mcq', difficulty: 3,
        prompt: 'The report was ___ with errors, so it had to be rewritten.',
        options: ['riddled', 'crowded', 'bordered', 'wrapped'], answer: 0,
        explanation: { ar: 'riddled with errors تعبير ثابت معناه مليان أخطاء.', en: '"Riddled with errors" is the fixed expression for full of errors.' } }),
    Q({ id: 'v-c2-01', level: 'C2', skill: 'vocabulary', type: 'mcq', difficulty: 1,
        prompt: 'A "cursory glance" is ___.',
        options: ['quick and superficial', 'long and careful', 'angry and loud', 'grateful and warm'], answer: 0,
        explanation: { ar: 'cursory يعني سريع وسطحي، من غير تدقيق.', en: 'Cursory means quick and without attention to detail.' } }),
    Q({ id: 'v-c2-02', level: 'C2', skill: 'vocabulary', type: 'mcq', difficulty: 2,
        prompt: 'The policy was criticized as ___: it solved one problem by creating a worse one.',
        options: ['counterproductive', 'unprecedented', 'unanimous', 'meticulous'], answer: 0,
        explanation: { ar: 'counterproductive يعني بيجيب نتيجة عكس المطلوب.', en: 'Counterproductive means it produces the opposite of the intended result.' } }),

    // ---------- Grammar ----------
    Q({ id: 'g-a1-01', level: 'A1', skill: 'grammar', type: 'mcq', difficulty: 1,
        prompt: 'She ___ a teacher.',
        options: ['is', 'are', 'am', 'be'], answer: 0,
        explanation: { ar: 'مع she بنستخدم is.', en: 'With she we use is.' } }),
    Q({ id: 'g-a1-02', level: 'A1', skill: 'grammar', type: 'mcq', difficulty: 2,
        prompt: 'I have two ___.',
        options: ['brothers', 'brother', 'brother\'s', 'brothers\'s'], answer: 0,
        explanation: { ar: 'الجمع بياخد s: two brothers.', en: 'The plural takes an s: two brothers.' } }),
    Q({ id: 'g-a1-03', level: 'A1', skill: 'grammar', type: 'mcq', difficulty: 1,
        prompt: '___ you like coffee?',
        options: ['Do', 'Does', 'Are', 'Is'], answer: 0,
        explanation: { ar: 'مع you بنسأل بـ Do.', en: 'With you the question starts with Do.' } }),
    Q({ id: 'g-a2-01', level: 'A2', skill: 'grammar', type: 'mcq', difficulty: 1,
        prompt: 'Yesterday I ___ to the market.',
        options: ['went', 'go', 'gone', 'going'], answer: 0,
        explanation: { ar: 'مع yesterday بنستخدم الماضي البسيط: went.', en: 'Yesterday calls for the past simple: went.' } }),
    Q({ id: 'g-a2-02', level: 'A2', skill: 'grammar', type: 'mcq', difficulty: 2,
        prompt: 'There isn\'t ___ milk in the fridge.',
        options: ['any', 'some', 'many', 'a'], answer: 0,
        explanation: { ar: 'في النفي بنستخدم any، وmilk اسم غير معدود فمينفعش many.', en: 'In negatives we use any, and milk is uncountable, so many does not fit.' } }),
    Q({ id: 'g-a2-03', level: 'A2', skill: 'grammar', type: 'mcq', difficulty: 2,
        prompt: 'She is taller ___ her sister.',
        options: ['than', 'then', 'as', 'that'], answer: 0,
        explanation: { ar: 'المقارنة بـ than، وthen معناها بعدين.', en: 'Comparatives take than; then means next.' } }),
    Q({ id: 'g-b1-01', level: 'B1', skill: 'grammar', type: 'mcq', difficulty: 1,
        prompt: 'I ___ in Cairo since 2019.',
        options: ['have lived', 'live', 'lived', 'am living'], answer: 0,
        explanation: { ar: 'since بتطلب المضارع التام: have lived.', en: 'Since calls for the present perfect: have lived.' } }),
    Q({ id: 'g-b1-02', level: 'B1', skill: 'grammar', type: 'mcq', difficulty: 2,
        prompt: 'If it ___ tomorrow, we will cancel the trip.',
        options: ['rains', 'will rain', 'rained', 'raining'], answer: 0,
        explanation: { ar: 'الشرط الأول: المضارع البسيط بعد if، وwill في الجزء التاني.', en: 'First conditional: present simple after if, will in the other clause.' } }),
    Q({ id: 'g-b1-03', level: 'B1', skill: 'grammar', type: 'mcq', difficulty: 3,
        prompt: 'The book ___ I told you about is on the shelf.',
        options: ['that', 'what', 'whose', 'who'], answer: 0,
        explanation: { ar: 'للأشياء بنستخدم that أو which؛ what مابتوصلش بين جملتين كده.', en: 'For things we use that or which; what cannot join the clauses here.' } }),
    Q({ id: 'g-b2-01', level: 'B2', skill: 'grammar', type: 'mcq', difficulty: 1,
        prompt: 'By the time we arrived, the film ___.',
        options: ['had started', 'has started', 'starts', 'was starting'], answer: 0,
        explanation: { ar: 'حدث قبل حدث ماضي تاني، فبنستخدم الماضي التام: had started.', en: 'One past event before another takes the past perfect: had started.' } }),
    Q({ id: 'g-b2-02', level: 'B2', skill: 'grammar', type: 'mcq', difficulty: 2,
        prompt: 'She suggested ___ a break.',
        options: ['taking', 'to take', 'take', 'took'], answer: 0,
        explanation: { ar: 'suggest بياخد verb + ing: suggested taking.', en: 'Suggest takes the -ing form: suggested taking.' } }),
    Q({ id: 'g-b2-03', level: 'B2', skill: 'grammar', type: 'mcq', difficulty: 3,
        prompt: 'Hardly ___ the room when the phone rang.',
        options: ['had I entered', 'I had entered', 'did I entered', 'I entered'], answer: 0,
        explanation: { ar: 'Hardly في أول الجملة بتقلب الترتيب: Hardly had I entered.', en: 'Fronted hardly inverts the clause: hardly had I entered.' } }),
    Q({ id: 'g-c1-01', level: 'C1', skill: 'grammar', type: 'mcq', difficulty: 1,
        prompt: '___ more carefully, he would not have made that mistake.',
        options: ['Had he listened', 'If he listened', 'He had listened', 'Should he listen'], answer: 0,
        explanation: { ar: 'شرط مستحيل في الماضي مع حذف if: Had he listened.', en: 'A past unreal conditional with if dropped: had he listened.' } }),
    Q({ id: 'g-c1-02', level: 'C1', skill: 'grammar', type: 'mcq', difficulty: 2,
        prompt: 'The proposal, ___ was submitted last week, is still under review.',
        options: ['which', 'that', 'what', 'whose'], answer: 0,
        explanation: { ar: 'الجملة الوصفية غير المحددة بعد فاصلة بتاخد which، مش that.', en: 'A non-defining relative clause after a comma takes which, not that.' } }),
    Q({ id: 'g-c1-03', level: 'C1', skill: 'grammar', type: 'mcq', difficulty: 3,
        prompt: 'It is essential that every applicant ___ the form in person.',
        options: ['submit', 'submits', 'submitted', 'submitting'], answer: 0,
        explanation: { ar: 'بعد it is essential that بنستخدم الصيغة الأساسية: submit.', en: 'After "it is essential that" the base form is used: submit.' } }),
    Q({ id: 'g-c2-01', level: 'C2', skill: 'grammar', type: 'mcq', difficulty: 1,
        prompt: 'Not until the results were published ___ how serious the problem was.',
        options: ['did we realise', 'we realised', 'we did realise', 'realised we'], answer: 0,
        explanation: { ar: 'بعد Not until في أول الجملة بيحصل قلب: did we realise.', en: 'Fronted "not until" triggers inversion: did we realise.' } }),
    Q({ id: 'g-c2-02', level: 'C2', skill: 'grammar', type: 'mcq', difficulty: 2,
        prompt: 'Were it not for her support, the project ___ abandoned.',
        options: ['would have been', 'would be', 'had been', 'was'], answer: 0,
        explanation: { ar: 'شرط مستحيل في الماضي: were it not for ... would have been.', en: 'A past unreal condition: were it not for ... would have been.' } }),
    Q({ id: 'f-a2-01', level: 'A2', skill: 'grammar', type: 'fill', difficulty: 1,
        prompt: 'Complete with one word: I ___ very tired yesterday.',
        accepted: ['was'], explanation: { ar: 'مع I في الماضي: was.', en: 'With I in the past: was.' } }),
    Q({ id: 'f-b1-01', level: 'B1', skill: 'grammar', type: 'fill', difficulty: 2,
        prompt: 'Complete with one word: She has lived here ___ 2019.',
        accepted: ['since'], explanation: { ar: 'since مع نقطة بداية في الزمن، وfor مع المدة.', en: 'Since marks a starting point; for marks a length of time.' } }),
    Q({ id: 'f-b2-01', level: 'B2', skill: 'grammar', type: 'fill', difficulty: 3,
        prompt: 'Complete with two words: If I ___ earlier, I would have called.',
        accepted: ['had known'], explanation: { ar: 'الشرط التالت: had + التصريف التالت.', en: 'Third conditional: had + past participle.' } }),

    // ---------- Sentence correction ----------
    Q({ id: 'c-a2-01', level: 'A2', skill: 'grammar', type: 'correction', difficulty: 1,
        prompt: 'Choose the correct sentence.',
        options: ['He doesn\'t like tea.', 'He don\'t like tea.', 'He not like tea.', 'He no like tea.'], answer: 0,
        explanation: { ar: 'مع he بنستخدم doesn\'t.', en: 'With he the negative is doesn\'t.' } }),
    Q({ id: 'c-b1-01', level: 'B1', skill: 'grammar', type: 'correction', difficulty: 2,
        prompt: 'Choose the correct sentence.',
        options: ['She has been working here for three years.', 'She have been working here for three years.', 'She is been working here for three years.', 'She has working here for three years.'], answer: 0,
        explanation: { ar: 'مع she: has been + ing.', en: 'With she: has been + -ing.' } }),
    Q({ id: 'c-b1-02', level: 'B1', skill: 'grammar', type: 'correction', difficulty: 3,
        prompt: 'Choose the correct sentence.',
        options: ['I look forward to meeting you.', 'I look forward to meet you.', 'I look forward meeting you.', 'I look forward to met you.'], answer: 0,
        explanation: { ar: 'بعد to في look forward to بيجي verb + ing.', en: 'After "look forward to" the verb takes -ing.' } }),
    Q({ id: 'c-b2-01', level: 'B2', skill: 'grammar', type: 'correction', difficulty: 2,
        prompt: 'Choose the correct sentence.',
        options: ['The information you sent was useful.', 'The informations you sent were useful.', 'The informations you sent was useful.', 'The information you sent were useful.'], answer: 0,
        explanation: { ar: 'information اسم غير معدود: مفيش جمع، والفعل مفرد.', en: 'Information is uncountable: no plural, and the verb is singular.' } }),
    Q({ id: 'c-c1-01', level: 'C1', skill: 'grammar', type: 'correction', difficulty: 2,
        prompt: 'Choose the correct sentence.',
        options: ['Despite the rain, the match continued.', 'Despite of the rain, the match continued.', 'Despite the rain, the match was continued despite.', 'Despite from the rain, the match continued.'], answer: 0,
        explanation: { ar: 'despite مابتياخدش of؛ in spite of هي اللي بتاخدها.', en: 'Despite takes no of; "in spite of" does.' } }),
    Q({ id: 'c-c2-01', level: 'C2', skill: 'grammar', type: 'correction', difficulty: 3,
        prompt: 'Choose the correct sentence.',
        options: ['It is high time we went home.', 'It is high time we go home.', 'It is high time we will go home.', 'It is high time we going home.'], answer: 0,
        explanation: { ar: 'بعد it is high time بنستخدم الماضي: went.', en: 'After "it is high time" the past form is used: went.' } }),

    // ---------- Reading ----------
    Q({ id: 'r-a2-01', level: 'A2', skill: 'reading', type: 'reading', difficulty: 1, passageId: 'p-a2-01',
        prompt: 'Why is the café closed?',
        options: ['There is no water.', 'It is a holiday.', 'The staff are ill.', 'It is being painted.'], answer: 0,
        explanation: { ar: 'المكتوب: "the water is off" — المياه مقطوعة.', en: 'The note says the water is off.' } }),
    Q({ id: 'r-a2-02', level: 'A2', skill: 'reading', type: 'reading', difficulty: 2, passageId: 'p-a2-01',
        prompt: 'What time does the shop next door close?',
        options: ['At six', 'At eight', 'At seven', 'It is closed today'], answer: 0,
        explanation: { ar: 'المحل اللي جنبهم فاتح لحد الساعة ستة.', en: 'The shop next door is open until six.' } }),
    Q({ id: 'r-b1-01', level: 'B1', skill: 'reading', type: 'reading', difficulty: 1, passageId: 'p-b1-01',
        prompt: 'Why did Hana book the earlier train?',
        options: ['The later one arrives after the meeting starts.', 'It was cheaper.', 'Omar asked for it.', 'The later one was full.'], answer: 0,
        explanation: { ar: 'هي كتبت إن القطر المتأخر بيوصل بعد ما الاجتماع يبدأ.', en: 'She writes that the later train arrives after the meeting starts.' } }),
    Q({ id: 'r-b1-02', level: 'B1', skill: 'reading', type: 'reading', difficulty: 2, passageId: 'p-b1-01',
        prompt: 'Why should Omar print the ticket?',
        options: ['The station wifi failed before.', 'The ticket is in his name.', 'The train leaves very early.', 'Hana cannot print it.'], answer: 0,
        explanation: { ar: 'سبب الطباعة إن وايفاي المحطة كان واقع الأسبوع اللي فات.', en: 'The reason given is that the station wifi was down last week.' } }),
    Q({ id: 'r-b2-01', level: 'B2', skill: 'reading', type: 'reading', difficulty: 1, passageId: 'p-b2-01',
        prompt: 'What did the European cities find after lowering speed limits?',
        options: ['Journey times barely changed and accidents fell.', 'Journeys became much slower.', 'Accidents stayed the same.', 'Fewer people used buses.'], answer: 0,
        explanation: { ar: 'النص بيقول إن متوسط وقت الرحلة ماخدش فرق كبير، والحوادث الخطيرة قلت بشكل واضح.', en: 'The text says average journey times barely changed while serious accidents fell sharply.' } }),
    Q({ id: 'r-b2-02', level: 'B2', skill: 'reading', type: 'reading', difficulty: 3, passageId: 'p-b2-01',
        prompt: 'What is the writer\'s main point?',
        options: ['A street can carry more people when it is designed for slower travel.', 'Speed limits should be removed everywhere.', 'Cars are the most efficient way to move people.', 'City planners never change their minds.'], answer: 0,
        explanation: { ar: 'الخلاصة إن الشارع المصمم لعدد أكبر من الناس بسرعة أقل بيشيل ناس أكتر من شارع معدّي لعربية واحدة سريعة.', en: 'The closing line makes exactly that point about capacity, not speed.' } }),
    Q({ id: 'r-c1-01', level: 'C1', skill: 'reading', type: 'reading', difficulty: 2, passageId: 'p-c1-01',
        prompt: 'What does the writer say about the claim that platforms shorten attention spans?',
        options: ['The evidence for it is weaker than the claim.', 'It has been proved correct.', 'It was invented by the platforms.', 'It only applies to children.'], answer: 0,
        explanation: { ar: 'الكاتب بيقول إن الدليل على الادعاء أضعف من الادعاء نفسه.', en: 'The writer says the evidence is thinner than the claim itself.' } }),
    Q({ id: 'r-c1-02', level: 'C1', skill: 'reading', type: 'reading', difficulty: 3, passageId: 'p-c1-01',
        prompt: 'What does the writer suggest is the real change?',
        options: ['Attention has become public and must be defended.', 'People have lost the ability to concentrate.', 'Platforms have stopped measuring users.', 'Settings can solve the problem.'], answer: 0,
        explanation: { ar: 'التغيير الحقيقي إن الانتباه بقى ظاهر ومقاس، وبقى حاجة لازم تدافع عنها. والكاتب شايف إن الحل مش إعداد في التطبيق.', en: 'The change is that attention is now public and must be defended; the writer doubts a setting is the remedy.' } }),
    Q({ id: 'r-c2-01', level: 'C2', skill: 'reading', type: 'reading', difficulty: 2, passageId: 'p-c2-01',
        prompt: 'What is the comparison the writer calls flattering to the child?',
        options: ['That children learn better than adults under the same conditions.', 'That children learn faster than adults.', 'That adults need more lessons than children.', 'That children make fewer mistakes.'], answer: 0,
        explanation: { ar: 'المقارنة اللي بيمدح فيها الطفل هي إننا بنقارن ظروف مختلفة تمامًا ونقول الأطفال أحسن.', en: 'The comparison assumes the same conditions, when the conditions are the point.' } }),
    Q({ id: 'r-c2-02', level: 'C2', skill: 'reading', type: 'reading', difficulty: 3, passageId: 'p-c2-01',
        prompt: 'What reason does the writer give for adults failing?',
        options: ['The conditions that let children succeed are no longer there.', 'Adults cannot hear new sounds.', 'Adults are not motivated.', 'Adults start too late in life.'], answer: 0,
        explanation: { ar: 'الكاتب بيقول إن الظروف اللي بتنجح فيها الأطفال اتشالت بهدوء من قدام الكبار.', en: 'The writer says the conditions under which children succeed have been withdrawn.' } }),
];

export const QUESTION_BY_ID: Record<string, Question> = QUESTIONS.reduce<Record<string, Question>>((acc, q) => {
    acc[q.id] = q;
    return acc;
}, {});

export const PASSAGE_BY_ID: Record<string, Passage> = PASSAGES.reduce<Record<string, Passage>>((acc, p) => {
    acc[p.id] = p;
    return acc;
}, {});

/** Typed answers are compared after this, so casing and spacing never decide a score. */
export function normaliseAnswer(value: string): string {
    return value
        .toLowerCase()
        .replace(/[\u2018\u2019']/g, "'")
        .replace(/[.,!?;:"]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}
