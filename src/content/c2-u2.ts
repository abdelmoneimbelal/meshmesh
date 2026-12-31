/** C2, unit 2 — persuasion and rhetoric: rhetorical structures, a speech, a spoken pitch. */
import type { Lesson } from './types';

export const C2_U2_LESSONS: Lesson[] = [
    {
        id: 'c2-u2-l1',
        level: 'C2',
        unitId: 'c2-u2',
        order: 1,
        title: { ar: 'أدوات الإقناع: التثليث والمقابلة', en: 'Rhetoric: tricolon and antithesis' },
        skill: 'grammar',
        minutes: 20,
        difficulty: 5,
        objectives: [
            { ar: 'تستخدم التثليث لتقوية الجملة.', en: 'Use a tricolon to strengthen a sentence.' },
            { ar: 'تبني مقابلة بين فكرتين.', en: 'Build an antithesis between two ideas.' },
            { ar: 'تعترف ثم ترد في جملة واحدة.', en: 'Concede and answer in one sentence.' },
        ],
        explanation: {
            ar: [
                'التثليث: تلات حاجات ورا بعض بنفس الشكل: cheaper, faster, fairer. التلاتة بتفضل في الذاكرة.',
                'المقابلة: تقابل حاجتين متضادتين في جملة واحدة: not a cost, but an investment.',
                'الاعتراف والرد: Admittedly the price is high; yet the alternative costs more. الجملة دي أقوى من الرفض الصافي.',
            ],
            en: [
                'A tricolon is three items in the same shape: cheaper, faster, fairer. Three is what people remember.',
                'An antithesis sets two opposites in one sentence: not a cost, but an investment.',
                'Concession and reply: Admittedly the price is high; yet the alternative costs more. That is stronger than plain refusal.',
            ],
        },
        examples: [
            { text: 'The plan is cheaper, faster and fairer.', note: { ar: 'تثليث.', en: 'A tricolon.' } },
            { text: 'This is not a cost; it is an investment.', note: { ar: 'مقابلة.', en: 'An antithesis.' } },
            { text: 'Admittedly the price is high; yet the alternative costs more.', note: { ar: 'اعتراف ورد.', en: 'Concession and reply.' } },
        ],
        exercises: [
            { id: 'c2-u2-l1-e1', kind: 'choice', prompt: 'Which sentence uses a tricolon?', options: ['The plan is cheaper, faster and fairer.', 'The plan is cheaper than the last one.', 'The plan is cheap and fair.', 'The plan costs less.'], answer: 0, explanation: { ar: 'تلات عناصر بنفس الشكل.', en: 'Three items in the same shape.' } },
            { id: 'c2-u2-l1-e2', kind: 'choice', prompt: 'Which sentence is an antithesis?', options: ['This is not a cost; it is an investment.', 'This is a cost and an investment.', 'This costs money.', 'The investment is costly.'], answer: 0, explanation: { ar: 'نفي وإثبات في جملة.', en: 'A negation and an assertion in one sentence.' } },
            { id: 'c2-u2-l1-e3', kind: 'fill', prompt: 'Complete the concession: Admittedly the price is high; ___ the alternative costs more.', accepted: ['yet', 'but'], explanation: { ar: 'yet بعد الاعتراف.', en: 'Yet follows the concession.' } },
            { id: 'c2-u2-l1-e4', kind: 'order', prompt: 'Put the words in order.', words: ['It', 'is', 'not', 'a', 'delay', 'it', 'is', 'a', 'decision'], answer: 'It is not a delay it is a decision', explanation: { ar: 'مقابلة قصيرة وحاسمة.', en: 'A short, decisive antithesis.' } },
            { id: 'c2-u2-l1-e5', kind: 'correction', prompt: 'Choose the sentence that concedes and answers.', options: ['Admittedly the bus is slow, yet it is the only service that runs at night.', 'The bus is slow.', 'The bus is not slow.', 'Admittedly the bus is slow and that is the end of it.'], answer: 0, explanation: { ar: 'اعتراف + yet + رد.', en: 'Concession, yet, reply.' } },
            { id: 'c2-u2-l1-e6', kind: 'trueFalse', prompt: 'An antithesis puts two similar ideas together.', answer: false, explanation: { ar: 'المقابلة بين متضادين.', en: 'Antithesis pairs opposites.' } },
            { id: 'c2-u2-l1-e7', kind: 'choice', prompt: 'Why does a tricolon work?', options: ['Three items are easier to remember than four', 'It makes the sentence longer', 'It hides the main point', 'It avoids repetition'], answer: 0, explanation: { ar: 'التلاتة أسهل في الحفظ من أربعة.', en: 'Three is easier to hold than four.' } },
        ],
        feedback: {
            ar: 'الأدوات دي بتضخم الحجة، ومش بتصنعها. حجة ضعيفة بأسلوب قوي بتفضل ضعيفة.',
            en: 'These tools amplify an argument; they do not make one. A weak case in strong style stays weak.',
        },
    },
    {
        id: 'c2-u2-l2',
        level: 'C2',
        unitId: 'c2-u2',
        order: 2,
        title: { ar: 'قراءة: خطاب', en: 'Reading: a speech' },
        skill: 'reading',
        minutes: 20,
        difficulty: 5,
        objectives: [
            { ar: 'تقرا خطاب وتلقط هيكله.', en: 'Read a speech and map its structure.' },
            { ar: 'تفصل العاطفة عن الحجة.', en: 'Separate appeal from argument.' },
            { ar: 'تعرف الطلب اللي الخطاب بيطلبه.', en: 'Find what the speech actually asks for.' },
        ],
        explanation: {
            ar: [
                'الخطاب بيمشي على وتيرة: صورة، مشكلة، اعتراف، طلب. الطلب هو الهدف، ولو مش واضح الخطاب فاشل.',
                'العاطفة مش عيب، بس لوحدها مش حجة. اسأل: إيه الدليل اللي في الخطاب؟',
                'التكرار في الخطاب مقصود: الجملة اللي بتتكرر هي الرسالة.',
            ],
            en: [
                'A speech moves in a rhythm: image, problem, concession, ask. The ask is the purpose; a speech without a clear ask has failed.',
                'Appeal is not a flaw, but alone it is not an argument. Ask what evidence the speech contains.',
                'Repetition in a speech is deliberate: the sentence that repeats is the message.',
            ],
        },
        examples: [
            { text: 'We are asked to choose between speed and safety. We are asked the wrong question.', note: { ar: 'تكرار مقصود.', en: 'Deliberate repetition.' } },
            { text: 'Admittedly, a crossing costs money.', note: { ar: 'اعتراف.', en: 'A concession.' } },
            { text: 'So I ask the council for one thing: a date.', note: { ar: 'الطلب.', en: 'The ask.' } },
        ],
        exercises: [
            { id: 'c2-u2-l2-e1', kind: 'reading', prompt: 'Read the speech and answer.', passage: 'Mr Mayor, members of the council. Every morning, four hundred children cross that road to reach the school on the other side. Every morning, a lorry driver who cannot see them makes the same calculation. Admittedly, a crossing costs money, and I will not pretend it does not. Yet the alternative has already been paid for, in the only currency that matters, twice in six years. We are asked to choose between speed and safety. We are asked the wrong question: a crossing is not slower for the driver, it is slower for the street, and the street is where the children live. So I ask the council for one thing, and one thing only: a date.',
            options: ['The speaker asks the council for a date for a crossing.', 'The speaker asks for the road to close.', 'The speaker asks for lower speed limits everywhere.', 'The speaker asks for money for the school.'], answer: 0, explanation: { ar: 'الطلب في آخر جملة: a date.', en: 'The ask is in the last line: a date.' } },
            { id: 'c2-u2-l2-e2', kind: 'fill', prompt: 'From the speech: ___ hundred children cross that road every morning.', accepted: ['four', '400'], explanation: { ar: 'الرقم في أول جملة.', en: 'The number is in the first line.' } },
            { id: 'c2-u2-l2-e3', kind: 'trueFalse', prompt: 'The speaker denies that a crossing costs money.', answer: false, explanation: { ar: 'اعترف بصراحة: admittedly it costs money.', en: 'The speaker concedes that it costs money.' } },
            { id: 'c2-u2-l2-e4', kind: 'choice', prompt: 'What evidence does the speech give?', options: ['Two deaths in six years on that road', 'A survey of drivers', 'A cost estimate', 'A promise from the mayor'], answer: 0, explanation: { ar: 'الدليل: paid twice in six years.', en: 'The evidence is the two deaths in six years.' } },
            { id: 'c2-u2-l2-e5', kind: 'choice', prompt: 'Which device does the repeated sentence use?', options: ['Repetition to fix the message', 'A list of statistics', 'A quotation from a report', 'A joke'], answer: 0, explanation: { ar: 'التكرار لتثبيت الرسالة.', en: 'Repetition fixes the message.' } },
            { id: 'c2-u2-l2-e6', kind: 'match', prompt: 'Match each part of the speech with its move.', pairs: [{ left: 'four hundred children', right: 'opens with an image' }, { left: 'Admittedly, a crossing costs money', right: 'concedes' }, { left: 'the street is where the children live', right: 'reframes the question' }, { left: 'a date', right: 'makes the ask' }], explanation: { ar: 'الخطاب أربع حركات.', en: 'The speech has four moves.' } },
        ],
        feedback: {
            ar: 'لو قدرت تلخص طلب الخطاب في كلمتين، يبقى الخطاب محترم. لو لأ، الكاتب بيخبّي.',
            en: 'If you can state the speech’s ask in two words, it is a good speech. If not, the speaker is hiding it.',
        },
    },
    {
        id: 'c2-u2-l3',
        level: 'C2',
        unitId: 'c2-u2',
        order: 3,
        title: { ar: 'مهمة كلام: خطاب دقيقتين', en: 'Speaking task: a two-minute speech' },
        skill: 'speaking',
        minutes: 20,
        difficulty: 5,
        objectives: [
            { ar: 'تلقي خطاب دقيقتين بطلب واضح.', en: 'Deliver a two-minute speech with a clear ask.' },
            { ar: 'تستخدم الاعتراف والرد.', en: 'Use concession and reply.' },
            { ar: 'تحكم على محاولتك بقايمة.', en: 'Judge your attempt against a checklist.' },
        ],
        explanation: {
            ar: [
                'المهمة: خطاب دقيقتين لمجلس مدرسة أو مدينة عن حاجة واحدة محددة، وبآخر طلب واحد.',
                'الهيكل: صورة، مشكلة برقم، اعتراف، إعادة صياغة السؤال، طلب واحد.',
                'التطبيق مش بيصحح الكلام. سجّل، اسمع مرة، وقيس محاولتك بالقايمة.',
            ],
            en: [
                'The task: a two-minute speech to a school or city council about one specific thing, ending in one ask.',
                'The structure: an image, the problem with a number, a concession, a reframing, one ask.',
                'The app does not mark your speaking. Record, listen once, and measure your attempt against the checklist.',
            ],
        },
        examples: [
            { text: 'Every morning, four hundred children cross that road.', note: { ar: 'صورة برقم.', en: 'An image with a number.' } },
            { text: 'Admittedly, it costs money; yet the alternative has been paid for twice.', note: { ar: 'اعتراف ورد.', en: 'Concession and reply.' } },
            { text: 'So I ask for one thing: a date.', note: { ar: 'طلب واحد.', en: 'One ask.' } },
        ],
        exercises: [],
        selfAssessment: {
            task: {
                ar: 'اتكلم دقيقتين: خطاب لمجلس المدرسة أو المدينة عن حاجة واحدة، بصورة ومشكلة واعتراف وطلب واحد.',
                en: 'Speak for two minutes: a speech to a school or city council about one thing, with an image, a problem, a concession and one ask.',
            },
            modelAnswer:
                'Every morning, four hundred children cross the road outside this school. Every morning, a driver who cannot see them makes the same calculation. Admittedly, a crossing costs money, and I will not pretend otherwise. Yet the alternative has already been paid for, twice in six years, in the only currency that matters. We are told to choose between speed and safety. That is the wrong question: a crossing is not slower for the driver, it is slower for the street, and the street is where the children live. So I ask for one thing, and one thing only: a date. Not a study, not a meeting. A date, so that next September the parents standing here are not counting again.',
            checklist: [
                { ar: 'بدأت بصورة فيها رقم؟', en: 'Did you open with an image that contains a number?' },
                { ar: 'اعترفت بالتكلفة أو بالاعتراض؟', en: 'Did you concede the cost or the objection?' },
                { ar: 'أعدت صياغة السؤال بدل ما ترد عليه زي ما هو؟', en: 'Did you reframe the question instead of answering it as posed?' },
                { ar: 'في طلب واحد واضح في الآخر؟', en: 'Is there one clear ask at the end?' },
                { ar: 'استخدمت تكرار مقصود مرة واحدة على الأقل؟', en: 'Did you use deliberate repetition at least once?' },
                { ar: 'الدقيقتين مستغلتين، مفيش حشو؟', en: 'Did you use the two minutes, without padding?' },
            ],
        },
        feedback: {
            ar: 'الخطاب اللي بيطلب حاجة واحدة بيتنفذ. اللي بيطلب خمسة محدش بيعمله حاجة.',
            en: 'A speech that asks for one thing gets it done. One that asks for five gets nothing.',
        },
    },
];
