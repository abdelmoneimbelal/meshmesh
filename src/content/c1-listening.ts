/**
 * C1 listening. One clip per unit, three questions on facts stated outright,
 * and three exercises on the language the clip uses.
 */
import type { Lesson } from './types';

export const C1_LISTENING_LESSONS: Lesson[] = [
    {
        id: 'c1-u1-l4',
        level: 'C1',
        unitId: 'c1-u1',
        order: 4,
        title: { ar: 'استماع: نتيجة بحث وتحفظها', en: 'Listening: a result and its hedge' },
        skill: 'listening',
        minutes: 20,
        difficulty: 4,
        objectives: [
            { ar: 'تلقط مدة الدراسة ونتيجتها.', en: 'Catch the length of a study and its result.' },
            { ar: 'تفصل بين «فشل» و«محتاج خطوة تانية».', en: 'Tell failure from a need for a second step.' },
            { ar: 'تلاحظ التحفظ في كلام الباحث.', en: 'Notice the hedge in the researcher’s claim.' },
        ],
        explanation: {
            ar: [
                'الباحث بيبدأ بالنتيجة نفسها: الأثر مؤقت. بعدها المدة والعدد، وبعدها الاستنتاج.',
                'خد بالك من I would not claim: ده تحفظ مقصود. هو بينفي الفشل مش بينفي المشكلة.',
                'الاستنتاج بيتقال في آخر جملة بصيغة عامة: a one-off intervention tends to need a second one.',
            ],
            en: [
                'The researcher opens with the result itself: the effect is temporary. Then the length and the number, then the conclusion.',
                'Watch I would not claim: that is a deliberate hedge. It refuses the word failure, not the finding.',
                'The conclusion comes in the last sentence in general form: a one-off intervention tends to need a second one.',
            ],
        },
        examples: [
            { text: 'The effect may be temporary.', note: { ar: 'تحفظ بـmay.', en: 'A hedge with may.' } },
            { text: 'We followed two hundred households for a year.', note: { ar: 'الطريقة.', en: 'The method.' } },
            { text: 'I would not claim that the policy failed.', note: { ar: 'رفض الحكم المطلق.', en: 'Refusing the absolute verdict.' } },
        ],
        exercises: [
            { id: 'c1-u1-l4-e1', kind: 'listen', prompt: 'How long were the households followed?', audioId: 'c1-lx-01', options: ['A year', 'Six months', 'Two years', 'Three months'], answer: 0, explanation: { ar: 'قال a year، وستة شهور هي مدة ثبات الأثر.', en: 'A year is the study; six months is how long the effect held.' } },
            { id: 'c1-u1-l4-e2', kind: 'listen', prompt: 'How long did the reduction in energy use hold?', audioId: 'c1-lx-01', options: ['The first six months', 'The whole year', 'Two years', 'One month'], answer: 0, explanation: { ar: 'قال held for the first six months before it began to fade.', en: 'It held for the first six months, then faded.' } },
            { id: 'c1-u1-l4-e3', kind: 'listen', prompt: 'What does the speaker claim?', audioId: 'c1-lx-01', options: ['A one-off intervention tends to need a second one', 'The policy failed', 'The data are wrong', 'Households did not take part'], answer: 0, explanation: { ar: 'رفض كلمة failed، وقال إن التدخل بيحتاج خطوة تانية.', en: 'The speaker refuses failed and says a second step is needed.' } },
            { id: 'c1-u1-l4-e4', kind: 'fill', prompt: 'From the clip: the study followed ___ hundred households.', accepted: ['two', '2'], explanation: { ar: 'العدد في النص.', en: 'The number is in the clip.' } },
            { id: 'c1-u1-l4-e5', kind: 'choice', prompt: 'Which words carry the speaker’s hedge?', options: ['may be and tends to', 'failed and wrong', 'two hundred and a year', 'began and came'], answer: 0, explanation: { ar: 'may وtends to هما التحفظ.', en: 'May and tends to are the hedge.' } },
            { id: 'c1-u1-l4-e6', kind: 'trueFalse', prompt: 'The speaker says the second intervention is cheaper if it comes early.', answer: true, explanation: { ar: 'قال إن التانية أرخص لو جت بدري.', en: 'The clip says the second one is cheaper if it comes early.' } },
        ],
        feedback: {
            ar: 'التحفظ في البحث مش تردد. هو اللي بيمنعك تقول أكتر من اللي الدليل بيسمح بيه.',
            en: 'A hedge in research is not hesitation. It is what keeps the claim inside the evidence.',
        },
    },
    {
        id: 'c1-u2-l4',
        level: 'C1',
        unitId: 'c1-u2',
        order: 4,
        title: { ar: 'استماع: عرض بسعر مشروط', en: 'Listening: a price with a condition' },
        skill: 'listening',
        minutes: 20,
        difficulty: 4,
        objectives: [
            { ar: 'تلقط الشرط اللي السعر معلق عليه.', en: 'Catch the condition the price depends on.' },
            { ar: 'تفهم شرط مستحيل في كلام تجاري.', en: 'Follow an unreal condition in a business call.' },
            { ar: 'تعرف المقترح الأخير.', en: 'Find the closing proposal.' },
        ],
        explanation: {
            ar: [
                'العرض التجاري بيبدأ باللي هيتعمل (hold the price) وبعده الشرط (provided that).',
                'الشرط المستحيل هنا بيستخدم للملامة اللطيفة: if you had told me in December… ومش بيتحول لخناقة.',
                'المقترح الأخير هو المهم: a price that holds, and a review in April.',
            ],
            en: [
                'A commercial offer gives what will be done (hold the price) and then the condition (provided that).',
                'The unreal condition here is gentle blame: if you had told me in December…, and it does not become a quarrel.',
                'The closing proposal is what matters: a price that holds, and a review in April.',
            ],
        },
        examples: [
            { text: 'I can hold the price until March, provided that the order stays above four hundred units.', note: { ar: 'عرض وشرط.', en: 'An offer and a condition.' } },
            { text: 'If you had told me in December, we would have written a different clause.', note: { ar: 'شرط مستحيل.', en: 'An unreal condition.' } },
            { text: 'A price that holds, and a review in April.', note: { ar: 'المقترح.', en: 'The proposal.' } },
        ],
        exercises: [
            { id: 'c1-u2-l4-e1', kind: 'listen', prompt: 'Until when can the supplier hold the price?', audioId: 'c1-lx-02', options: ['March', 'April', 'December', 'June'], answer: 0, explanation: { ar: 'السعر لمارس، والمراجعة في إبريل.', en: 'The price holds to March; the review is in April.' } },
            { id: 'c1-u2-l4-e2', kind: 'listen', prompt: 'What must the order stay above?', audioId: 'c1-lx-02', options: ['Four hundred units', 'Forty units', 'Four thousand units', 'One hundred units'], answer: 0, explanation: { ar: 'قال above four hundred units.', en: 'The clip says above four hundred units.' } },
            { id: 'c1-u2-l4-e3', kind: 'listen', prompt: 'What happens below that number?', audioId: 'c1-lx-02', options: ['The margin disappears and the price is revisited', 'The order is cancelled', 'The delivery moves to April', 'Nothing changes'], answer: 0, explanation: { ar: 'قال the margin disappears.', en: 'The clip says the margin disappears.' } },
            { id: 'c1-u2-l4-e4', kind: 'fill', prompt: 'From the call: the review is in ___.', accepted: ['april'], explanation: { ar: 'الشهر في آخر جملة.', en: 'The month is in the last sentence.' } },
            { id: 'c1-u2-l4-e5', kind: 'choice', prompt: 'What is the purpose of if you had told me in December?', options: ['Gentle blame that leads to a new clause', 'A threat to cancel', 'An apology', 'A price increase'], answer: 0, explanation: { ar: 'ملامة لطيفة بتفتح الطريق لشرط جديد.', en: 'Gentle blame that opens the way to a new clause.' } },
            { id: 'c1-u2-l4-e6', kind: 'trueFalse', prompt: 'The supplier refuses to hold the price at all.', answer: false, explanation: { ar: 'وافق بشرط.', en: 'The offer stands, with a condition.' } },
        ],
        feedback: {
            ar: 'في الشغل، الشرط مش رفض. لو سمعت provided that، يبقى في اتفاق ممكن.',
            en: 'At work, a condition is not a refusal. When you hear provided that, a deal is still possible.',
        },
    },
    {
        id: 'c1-u3-l4',
        level: 'C1',
        unitId: 'c1-u3',
        order: 4,
        title: { ar: 'استماع: رأي في تغير اللغة', en: 'Listening: a view on language change' },
        skill: 'listening',
        minutes: 20,
        difficulty: 4,
        objectives: [
            { ar: 'تلقط الاعتراف والاستدراك في رأي.', en: 'Catch a concession and its turn in an opinion.' },
            { ar: 'تعرف مصدر قلق المتكلم الحقيقي.', en: 'Find what actually worries the speaker.' },
            { ar: 'تفصل الشكوى الشائعة عن رأيه.', en: 'Tell the common complaint from his own view.' },
        ],
        explanation: {
            ar: [
                'المتكلم بيعرض الشكوى الشائعة أول، وبعدها Admittedly (اعتراف)، وبعدها that said (استدراك).',
                'القلق الحقيقي في آخر جملة: المدارس اللي بطلت تعلّم الشكل الطويل. دي الفكرة.',
                'السؤال «إيه اللي بيقلقه؟» بيتجاوب من آخر عشر ثواني، مش من أول الجملة.',
            ],
            en: [
                'The speaker gives the common complaint first, then Admittedly (a concession), then that said (the turn).',
                'The real worry is in the last sentence: schools that stopped teaching the long form. That is the idea.',
                'The question what worries him is answered in the last ten seconds, not the first sentence.',
            ],
        },
        examples: [
            { text: 'Admittedly, a short message loses some precision.', note: { ar: 'اعتراف.', en: 'A concession.' } },
            { text: 'That said, more people write every day.', note: { ar: 'استدراك.', en: 'The turn.' } },
            { text: 'What worries me is the schools.', note: { ar: 'القلق الحقيقي.', en: 'The real worry.' } },
        ],
        exercises: [
            { id: 'c1-u3-l4-e1', kind: 'listen', prompt: 'What does the speaker admit?', audioId: 'c1-lx-03', options: ['A short message loses some precision', 'The language is being ruined', 'Nobody writes any more', 'Schools teach too much grammar'], answer: 0, explanation: { ar: 'الاعتراف: الرسالة القصيرة بتفقد دقة.', en: 'The concession is about lost precision.' } },
            { id: 'c1-u3-l4-e2', kind: 'listen', prompt: 'What actually worries the speaker?', audioId: 'c1-lx-03', options: ['Schools that stopped teaching the long form', 'Short messages', 'New words', 'Dictionaries'], answer: 0, explanation: { ar: 'القلق في آخر جملة.', en: 'The worry is in the last sentence.' } },
            { id: 'c1-u3-l4-e3', kind: 'listen', prompt: 'What does he say about a language written every day?', audioId: 'c1-lx-03', options: ['It tends to survive', 'It tends to disappear', 'It becomes formal', 'It loses its grammar'], answer: 0, explanation: { ar: 'قال tends to survive، وبتحفظ.', en: 'He says it tends to survive, hedged.' } },
            { id: 'c1-u3-l4-e4', kind: 'fill', prompt: 'From the clip: more people write every day than at any point in our ___.', accepted: ['history'], explanation: { ar: 'الكلمة مكتوبة في النص.', en: 'The word is in the clip.' } },
            { id: 'c1-u3-l4-e5', kind: 'choice', prompt: 'Which word marks the turn in his argument?', options: ['that said', 'admittedly', 'people say', 'what worries me'], answer: 0, explanation: { ar: 'that said هو الاستدراك.', en: 'That said is the turn.' } },
            { id: 'c1-u3-l4-e6', kind: 'trueFalse', prompt: 'The speaker agrees that the language is being ruined by messages.', answer: false, explanation: { ar: 'عرض الشكوى بس مش تبنّاها.', en: 'He reports the complaint without adopting it.' } },
        ],
        feedback: {
            ar: 'في أي رأي، اعرف مين صاحب الكلام: اللي بيقوله المتكلم ولا اللي بينقله؟',
            en: 'In any opinion, know whose words you are hearing: the speaker’s, or the ones he is reporting?',
        },
    },
    {
        id: 'c1-u4-l4',
        level: 'C1',
        unitId: 'c1-u4',
        order: 4,
        title: { ar: 'استماع: كلمة أمام المجلس', en: 'Listening: a statement to the council' },
        skill: 'listening',
        minutes: 20,
        difficulty: 4,
        objectives: [
            { ar: 'تلقط تكلفة سنوية ومدة استرداد.', en: 'Catch an annual cost and a payback period.' },
            { ar: 'تعرف الطلب النهائي بالظبط.', en: 'Find the exact final ask.' },
            { ar: 'تفهم المقايضة اللي بيقدمها.', en: 'Follow the trade-off being offered.' },
        ],
        explanation: {
            ar: [
                'الخطاب بيبدأ بالأرقام: تكلفة سنوية وعدد رحلات، وبعدها المقارنة.',
                'المقايضة بتتقال بـWhile: التكلفة كبيرة، بس الاسترداد في خمس سنين.',
                'الطلب في آخر جملتين: مش شبكة، خطين وميعاد. خد بالك من النفي: I am not asking for a network.',
            ],
            en: [
                'The statement opens with figures: an annual cost and a journey count, then the comparison.',
                'The trade-off comes with While: the cost is significant, but the payback is within five years.',
                'The ask is in the last two sentences: not a network, two corridors and a date. Mind the negation: I am not asking for a network.',
            ],
        },
        examples: [
            { text: 'The scheme costs 1.8 million a year.', note: { ar: 'التكلفة السنوية.', en: 'The annual cost.' } },
            { text: 'The payback appears within five years.', note: { ar: 'الاسترداد.', en: 'The payback.' } },
            { text: 'Two corridors and a date.', note: { ar: 'الطلب.', en: 'The ask.' } },
        ],
        exercises: [
            { id: 'c1-u4-l4-e1', kind: 'listen', prompt: 'What does the scheme cost a year?', audioId: 'c1-lx-04', options: ['1.8 million', '18 million', '8 million', '1.8 thousand'], answer: 0, explanation: { ar: 'قال 1.8 million a year.', en: 'The clip says 1.8 million a year.' } },
            { id: 'c1-u4-l4-e2', kind: 'listen', prompt: 'When does the payback appear?', audioId: 'c1-lx-04', options: ['Within five years', 'Within two years', 'Within ten years', 'Never'], answer: 0, explanation: { ar: 'قال within five years بعد حساب الدعم.', en: 'Within five years, once subsidies are counted.' } },
            { id: 'c1-u4-l4-e3', kind: 'listen', prompt: 'What is the speaker asking for?', audioId: 'c1-lx-04', options: ['Two corridors and a date', 'A city-wide network', 'A new taxi subsidy', 'A study'], answer: 0, explanation: { ar: 'نفى الشبكة وطلب خطين وميعاد.', en: 'He refuses a network and asks for two corridors and a date.' } },
            { id: 'c1-u4-l4-e4', kind: 'fill', prompt: 'From the statement: the scheme carries about four hundred thousand ___.', accepted: ['journeys'], explanation: { ar: 'عدد الرحلات في النص.', en: 'The journey count is in the clip.' } },
            { id: 'c1-u4-l4-e5', kind: 'choice', prompt: 'Which word carries the trade-off?', options: ['While', 'So', 'Because', 'Also'], answer: 0, explanation: { ar: 'While بتقدم التكلفة والفايدة.', en: 'While sets the cost against the benefit.' } },
            { id: 'c1-u4-l4-e6', kind: 'trueFalse', prompt: 'The speaker asks for a city-wide network.', answer: false, explanation: { ar: 'قال I am not asking for a network.', en: 'He says plainly he is not asking for a network.' } },
        ],
        feedback: {
            ar: 'الطلب المحدد بيتنفذ. لو العرض قال «شبكة» محدش هيعمل حاجة، ولو قال «خطين وميعاد» فيه قرار ممكن.',
            en: 'A specific ask gets done. A network gets nothing; two corridors and a date can be decided.',
        },
    },
];
