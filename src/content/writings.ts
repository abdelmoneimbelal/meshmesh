/**
 * Writing exercises.
 *
 * Every exercise declares the checks it wants, and the evaluator reports exactly
 * those. Nothing here claims to judge meaning, style or professional quality.
 */
import type { Cefr } from './types';

export type WritingKind =
    | 'sentence'
    | 'missing'
    | 'rewrite'
    | 'correction'
    | 'guided'
    | 'paragraph'
    | 'email'
    | 'essay';

export type Check =
    | { kind: 'accepted'; label: { ar: string; en: string }; accepted: string[] }
    | { kind: 'expression'; label: { ar: string; en: string }; any: string[] }
    | { kind: 'keywords'; label: { ar: string; en: string }; words: string[] }
    | { kind: 'pattern'; label: { ar: string; en: string }; regex: string }
    | { kind: 'length'; label: { ar: string; en: string }; unit: 'words' | 'sentences'; min: number; max: number };

export type WritingExercise = {
    id: string;
    level: Cefr;
    kind: WritingKind;
    title: { ar: string; en: string };
    objective: { ar: string; en: string };
    instructions: { ar: string; en: string };
    /** The prompt or the sentence to work on, in English. */
    prompt: string;
    /** For missing-word exercises: the bank the learner picks from. */
    bank?: string[];
    checks: Check[];
    /** One good answer. Shown after checking, never as the only right one. */
    model: string;
    hints?: string[];
};

export const WRITINGS: WritingExercise[] = [
    {
        id: 'wr-a1-build',
        level: 'A1',
        kind: 'sentence',
        title: { ar: 'كوّن جملة', en: 'Build a sentence' },
        objective: { ar: 'ترتب الكلمات في جملة إنجليزية سليمة.', en: 'Put words in a correct English order.' },
        instructions: { ar: 'اكتب الجملة بترتيب سليم: الفاعل، الفعل، الباقي.', en: 'Write the sentence in a correct order: subject, verb, then the rest.' },
        prompt: 'tea / I / in the morning / drink',
        checks: [{ kind: 'accepted', label: { ar: 'ترتيب سليم', en: 'correct order' }, accepted: ['i drink tea in the morning'] }],
        model: 'I drink tea in the morning.',
        hints: ['الفاعل أول: I.', 'بعد الفعل بتيجي التفاصيل: in the morning.'],
    },
    {
        id: 'wr-a2-missing',
        level: 'A2',
        kind: 'missing',
        title: { ar: 'كمّل الكلمات الناقصة', en: 'Fill the missing words' },
        objective: { ar: 'تستخدم المضارع البسيط في جملة عن الروتين.', en: 'Use the present simple in a routine sentence.' },
        instructions: { ar: 'اكتب الجملة كاملة بالكلمتين الناقصتين.', en: 'Write the whole sentence with the two missing words.' },
        prompt: 'She ___ to work by bus, and she ___ home at six.',
        bank: ['goes', 'comes', 'go', 'come'],
        checks: [
            { kind: 'accepted', label: { ar: 'الجملة كاملة', en: 'the whole sentence' }, accepted: ['she goes to work by bus and she comes home at six'] },
            { kind: 'pattern', label: { ar: 'الفعل مع she', en: 'the verb with she' }, regex: '\\bgoes\\b[\\s\\S]*\\bcomes\\b' },
        ],
        model: 'She goes to work by bus, and she comes home at six.',
        hints: ['مع she الفعل بياخد s.'],
    },
    {
        id: 'wr-b1-rewrite',
        level: 'B1',
        kind: 'rewrite',
        title: { ar: 'أعد كتابة الجملة', en: 'Rewrite the sentence' },
        objective: { ar: 'تحول جملة لمضارع تام مع since.', en: 'Turn a sentence into the present perfect with since.' },
        instructions: { ar: 'اكتب نفس المعنى في جملة واحدة تبدأ بـI have.', en: 'Write the same meaning in one sentence starting with I have.' },
        prompt: 'I started working here in 2020 and I still work here.',
        checks: [
            { kind: 'pattern', label: { ar: 'المضارع التام', en: 'the present perfect' }, regex: '\\bhave (worked|been working)\\b' },
            { kind: 'keywords', label: { ar: 'كلمة since', en: 'the word since' }, words: ['since'] },
        ],
        model: 'I have worked here since 2020.',
        hints: ['since + نقطة بداية، for + مدة.'],
    },
    {
        id: 'wr-b1-correct',
        level: 'B1',
        kind: 'correction',
        title: { ar: 'صحّح الجملة', en: 'Correct the sentence' },
        objective: { ar: 'تصحح الفعل المساعد مع she.', en: 'Correct the auxiliary with she.' },
        instructions: { ar: 'اكتب الجملة صحيحة.', en: 'Write the sentence correctly.' },
        prompt: 'She don’t like coffee.',
        checks: [
            { kind: 'accepted', label: { ar: 'تصحيح صحيح', en: 'a correct version' }, accepted: ["she doesn't like coffee", 'she does not like coffee'] },
            { kind: 'pattern', label: { ar: 'الفعل المساعد', en: 'the auxiliary' }, regex: '\\bdoes(n.t| not)\\b' },
        ],
        model: "She doesn't like coffee.",
        hints: ['مع she: does not.'],
    },
    {
        id: 'wr-a2-short',
        level: 'A2',
        kind: 'guided',
        title: { ar: 'اكتب جملتين عن يومك', en: 'Two sentences about your day' },
        objective: { ar: 'تكتب جملتين في الماضي عن يوم عادي.', en: 'Write two sentences in the past about an ordinary day.' },
        instructions: { ar: 'اكتب من ١٢ لـ٤٠ كلمة، بفعلين في الماضي على الأقل.', en: 'Write 12 to 40 words, with at least two past verbs.' },
        prompt: 'What did you do yesterday?',
        checks: [
            { kind: 'length', label: { ar: 'الطول', en: 'length' }, unit: 'words', min: 12, max: 40 },
            { kind: 'pattern', label: { ar: 'أفعال في الماضي', en: 'past verbs' }, regex: '\\b(woke|went|had|drank|ate|worked|studied|met|bought|watched)\\b' },
            { kind: 'length', label: { ar: 'جملتين على الأقل', en: 'at least two sentences' }, unit: 'sentences', min: 2, max: 8 },
        ],
        model: 'I woke up at seven and drank tea. Then I went to work and met a friend for lunch.',
        hints: ['ابدأ بالوقت: I woke up at…'],
    },
    {
        id: 'wr-b2-paragraph',
        level: 'B2',
        kind: 'paragraph',
        title: { ar: 'فقرة عن مدينة اتغيرت', en: 'A paragraph about a changing city' },
        objective: { ar: 'تكتب فقرة فيها ميزة وعيب برابط اعتراض.', en: 'Write a paragraph with a benefit and a drawback, using a concession linker.' },
        instructions: { ar: 'اكتب من ٧٠ لـ١٣٠ كلمة، ٤ جمل على الأقل، وفيه however أو although.', en: 'Write 70 to 130 words, at least four sentences, including however or although.' },
        prompt: 'How has your city changed in the last ten years?',
        checks: [
            { kind: 'length', label: { ar: 'الطول', en: 'length' }, unit: 'words', min: 70, max: 130 },
            { kind: 'length', label: { ar: 'عدد الجمل', en: 'sentence count' }, unit: 'sentences', min: 4, max: 12 },
            { kind: 'expression', label: { ar: 'رابط اعتراض', en: 'a concession linker' }, any: ['however', 'although', 'on the other hand'] },
        ],
        model: 'My city has changed quickly in the last ten years. The metro now reaches the airport, which has cut an hour from every trip, and two new bus lines run until midnight. However, the old market has lost many of its customers to a new mall outside the ring road, and some shopkeepers say the rents in the centre are the real problem. I think the transport is much better and the centre is worse, and the city has not yet found a way to keep both.',
        hints: ['ميزة واحدة، عيب واحد، ورابط بينهم.'],
    },
    {
        id: 'wr-b1-email',
        level: 'B1',
        kind: 'email',
        title: { ar: 'إيميل شكوى', en: 'A complaint email' },
        objective: { ar: 'تكتب إيميل رسمي بتحية وطلب وختام.', en: 'Write a formal email with a greeting, a request and a closing.' },
        instructions: { ar: 'اكتب من ٧٠ لـ١٣٠ كلمة: تحية، المشكلة، طلب واضح، وختام رسمي.', en: 'Write 70 to 130 words: a greeting, the problem, a clear request, and a formal closing.' },
        prompt: 'Write to a shop about an order that arrived damaged.',
        checks: [
            { kind: 'length', label: { ar: 'الطول', en: 'length' }, unit: 'words', min: 70, max: 130 },
            { kind: 'expression', label: { ar: 'تحية', en: 'a greeting' }, any: ['dear sir', 'dear madam', 'dear mr', 'dear ms', 'hello'] },
            { kind: 'expression', label: { ar: 'طلب', en: 'a request' }, any: ['i would like', 'could you', 'please send', 'i am writing to'] },
            { kind: 'expression', label: { ar: 'ختام', en: 'a closing' }, any: ['yours sincerely', 'kind regards', 'regards', 'best wishes'] },
        ],
        model: 'Dear Sir or Madam,\n\nI am writing to report a problem with order 4482. The box arrived open and two of the four glasses were broken.\n\nThe delivery note was signed by the driver before I opened the box, so I photographed the box exactly as it arrived. I would like a replacement for the two broken glasses, or a refund for that part of the order, whichever is easier for you. I can send the photo by email today if that helps.\n\nYours sincerely,\nOmar Adel',
        hints: ['الغرض في أول سطرين.', 'الطلب محدد: بديل ولا فلوس.'],
    },
    {
        id: 'wr-c1-essay',
        level: 'C1',
        kind: 'essay',
        title: { ar: 'مقال قصير', en: 'A short essay' },
        objective: { ar: 'تكتب مقال بموقف واضح واعتراف ودليل.', en: 'Write an essay with a clear stance, a concession and evidence.' },
        instructions: { ar: 'اكتب من ١٤٠ لـ٢٢٠ كلمة: موقف، اعتراف، دليل، وخلاصة.', en: 'Write 140 to 220 words: a stance, a concession, evidence, and a conclusion.' },
        prompt: 'Should cities make public transport free?',
        checks: [
            { kind: 'length', label: { ar: 'الطول', en: 'length' }, unit: 'words', min: 140, max: 220 },
            { kind: 'expression', label: { ar: 'موقف', en: 'a stance' }, any: ['i argue', 'in my view', 'this essay argues', 'i would argue'] },
            { kind: 'expression', label: { ar: 'اعتراف', en: 'a concession' }, any: ['admittedly', 'although', 'while it is true'] },
            { kind: 'expression', label: { ar: 'دليل أو مثال', en: 'evidence or an example' }, any: ['for example', 'the evidence', 'a study', 'in one city'] },
        ],
        model: 'This essay argues that free public transport is worth its cost in dense cities, but only where the network is already good enough to use.\n\nAdmittedly, the money is real. A free network in a mid-sized city costs more than the fares it replaces, and that money has to come from somewhere. Yet the evidence from cities that tried it is consistent: ridership rises sharply, and the rise is largest among people who were paying the most, namely commuters who change buses twice.\n\nFor example, one city that made buses free on weekends reported a third more journeys within a year. The lesson is not that fares are evil. It is that a fare is a small barrier with a large effect, and a city that removes it buys something it cannot buy any other way: streets with fewer cars on them.',
        hints: ['الموقف مش لازم يكون مطلق.', 'الاعتراف بيقوي الحجة مش بيضعفها.'],
    },
];
