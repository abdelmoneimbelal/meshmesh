/** C2, unit 4 — translation and meaning: idiom and false friends, a translated text, explaining an idiom. */
import type { Lesson } from './types';

export const C2_U4_LESSONS: Lesson[] = [
    {
        id: 'c2-u4-l1',
        level: 'C2',
        unitId: 'c2-u4',
        order: 1,
        title: { ar: 'الترجمة: التعبير مش الكلمة', en: 'Translation: the phrase, not the word' },
        skill: 'grammar',
        minutes: 20,
        difficulty: 5,
        objectives: [
            { ar: 'تترجم المعنى مش الكلمة.', en: 'Translate the meaning, not the word.' },
            { ar: 'تعرف الأصدقاء الكذابين بين اللغتين.', en: 'Spot false friends between the two languages.' },
            { ar: 'تلاقي مقابل إنجليزي لتعبير عربي.', en: 'Find an English equivalent for an Arabic phrase.' },
        ],
        explanation: {
            ar: [
                'التعبير الحرفي بيموت في الترجمة: «كسرت الدنيا» مش break the world. المقابل: it was a huge success.',
                'الأصدقاء الكذابين: كلمات بتشبه كلمة في لغتك ومعناها مختلف. اختبر الكلمة في جملة قبل ما تستخدمها.',
                'لو مفيش مقابل، اشرح المعنى في جملة قصيرة. الشرح أصدق من ترجمة حرفية غلط.',
            ],
            en: [
                'A literal phrase dies in translation: the Arabic image does not survive word for word. Say what it means.',
                'False friends are words that look like one in your language and mean something else. Test the word in a sentence before using it.',
                'When there is no equivalent, explain the meaning in a short sentence. An explanation is more honest than a wrong literal translation.',
            ],
        },
        examples: [
            { text: 'The event was a huge success, not a broken world.', note: { ar: 'معنى مش كلمة.', en: 'Meaning, not word.' } },
            { text: 'He is very sensitive about it.', note: { ar: 'sensitive ≠ sensible.', en: 'Sensitive is not sensible.' } },
            { text: 'It means something like a fresh start.', note: { ar: 'شرح بدل ترجمة.', en: 'An explanation instead of a translation.' } },
        ],
        exercises: [
            { id: 'c2-u4-l1-e1', kind: 'choice', prompt: 'Which is the better English for an Arabic phrase meaning the event was a great success?', options: ['The event was a huge success.', 'The event broke the world.', 'The event was a broken world.', 'The event did a big thing.'], answer: 0, explanation: { ar: 'المعنى مش الصورة الحرفية.', en: 'The meaning, not the literal image.' } },
            { id: 'c2-u4-l1-e2', kind: 'choice', prompt: 'Which pair are false friends?', options: ['sensible / sensitive', 'big / large', 'start / begin', 'cost / price'], answer: 0, explanation: { ar: 'sensible عاقل، sensitive حساس.', en: 'Sensible means reasonable; sensitive means easily affected.' } },
            { id: 'c2-u4-l1-e3', kind: 'fill', prompt: 'Complete: He is very ___ about his accent; do not mention it. (easily affected)', accepted: ['sensitive'], explanation: { ar: 'sensitive مش sensible.', en: 'Sensitive, not sensible.' } },
            { id: 'c2-u4-l1-e4', kind: 'choice', prompt: 'What do you do when a phrase has no English equivalent?', options: ['Explain the meaning in a short sentence', 'Translate it word for word', 'Leave it out', 'Use an Arabic word in the English text'], answer: 0, explanation: { ar: 'الشرح أصدق.', en: 'An explanation is the honest option.' } },
            { id: 'c2-u4-l1-e5', kind: 'order', prompt: 'Put the words in order.', words: ['It', 'means', 'something', 'like', 'a', 'fresh', 'start'], answer: 'It means something like a fresh start', explanation: { ar: 'صيغة شرح معنى.', en: 'A way of explaining a meaning.' } },
            { id: 'c2-u4-l1-e6', kind: 'trueFalse', prompt: 'A literal translation of an idiom is usually the safest choice.', answer: false, explanation: { ar: 'الحرفي غالبًا بيفقد المعنى.', en: 'A literal rendering usually loses the meaning.' } },
            { id: 'c2-u4-l1-e7', kind: 'match', prompt: 'Match each English word with its meaning.', pairs: [{ left: 'sensible', right: 'reasonable' }, { left: 'sensitive', right: 'easily affected' }, { left: 'sympathetic', right: 'showing you understand someone’s trouble' }], explanation: { ar: 'التلاتة قريبين في الشكل ومختلفين في المعنى.', en: 'Three close-looking words with different meanings.' } },
        ],
        feedback: {
            ar: 'المترجم مش بينقل كلمات، بينقل نية. اسأل: الكاتب عايز يوصل إيه؟',
            en: 'A translator moves intention, not words. Ask what the writer meant to do.',
        },
    },
    {
        id: 'c2-u4-l2',
        level: 'C2',
        unitId: 'c2-u4',
        order: 2,
        title: { ar: 'قراءة: نص مترجم فيه خطأ', en: 'Reading: a translation with a flaw' },
        skill: 'reading',
        minutes: 20,
        difficulty: 5,
        objectives: [
            { ar: 'تلاقي خطأ ترجمة في نص.', en: 'Find a translation error in a text.' },
            { ar: 'تفهم أثر الخطأ على المعنى.', en: 'Understand what the error does to the meaning.' },
            { ar: 'تقترح ترجمة أدق.', en: 'Suggest a more accurate rendering.' },
        ],
        explanation: {
            ar: [
                'أشهر أخطاء الترجمة: كلمة اترجمت بمعناها الشائع وهي هنا بمعنى تاني، أو نبرة اتحولت من هدوء لعدوان.',
                'قارن النبرة: لو الأصل بيقول «ممكن» والترجمة بتقول «لازم»، ده خطأ مش أسلوب.',
                'السؤال اللي بيسأل «إيه اللي اتغير؟» بيجاوب نفسه: مين اللي اتضر من الخطأ؟',
            ],
            en: [
                'The commonest translation errors: a word given its usual sense where another was meant, or a tone turned from calm to aggressive.',
                'Compare the force: if the original says may and the translation says must, that is an error, not a style.',
                'The question what changed answers itself: who is harmed by the error?',
            ],
        },
        examples: [
            { text: 'The original says may; the translation says must.', note: { ar: 'تغيير قوة الالتزام.', en: 'A change of obligation.' } },
            { text: 'A polite request rendered as an order.', note: { ar: 'تغيير نبرة.', en: 'A change of tone.' } },
            { text: 'The word was right; the sense was wrong.', note: { ar: 'صح في القاموس، غلط في السياق.', en: 'Right in the dictionary, wrong in context.' } },
        ],
        exercises: [
            { id: 'c2-u4-l2-e1', kind: 'reading', prompt: 'Read the two versions and answer.', passage: 'Original: The tenant may request a repair at any time, and the landlord shall respond within seven days. Translation: The tenant must request a repair at any time, and the landlord may respond within seven days. Note the second change especially: the translation gives the landlord permission where the original gives an obligation.', options: ['The translation turns a right into a duty and a duty into a right.', 'The translation is accurate.', 'Only one word changed, with no effect.', 'The translation shortens the period.'], answer: 0, explanation: { ar: 'may اتحولت must، وshall اتحولت may.', en: 'May became must, and shall became may.' } },
            { id: 'c2-u4-l2-e2', kind: 'fill', prompt: 'In the original, the landlord ___ respond within seven days.', accepted: ['shall', 'must'], explanation: { ar: 'shall = التزام.', en: 'Shall is the obligation.' } },
            { id: 'c2-u4-l2-e3', kind: 'trueFalse', prompt: 'The translation keeps the seven-day period.', answer: true, explanation: { ar: 'المدة زي ما هي.', en: 'The period is unchanged.' } },
            { id: 'c2-u4-l2-e4', kind: 'choice', prompt: 'Who is harmed by the second change?', options: ['The tenant, who loses a guaranteed response', 'The landlord, who loses a right', 'Nobody', 'Both sides equally'], answer: 0, explanation: { ar: 'المستأجر خسر حق الرد المضمون.', en: 'The tenant loses a guaranteed response.' } },
            { id: 'c2-u4-l2-e5', kind: 'choice', prompt: 'What kind of error is this?', options: ['A change of force, not of vocabulary', 'A spelling mistake', 'A missing sentence', 'A wrong number'], answer: 0, explanation: { ar: 'الكلمات موجودة، القوة اتغيرت.', en: 'The words are there; the force changed.' } },
            { id: 'c2-u4-l2-e6', kind: 'match', prompt: 'Match each modal with its force.', pairs: [{ left: 'may', right: 'permission' }, { left: 'shall', right: 'obligation' }, { left: 'need not', right: 'no obligation' }], explanation: { ar: 'قوة كل فعل بتغير الحقوق.', en: 'Each modal changes the rights.' } },
        ],
        feedback: {
            ar: 'خطأ الترجمة مش دايماً كلمة غلط. ساعات الكلمة صح والقوة غلط، وده أخطر.',
            en: 'A translation error is not always a wrong word. Sometimes the word is right and the force is wrong, which is worse.',
        },
    },
    {
        id: 'c2-u4-l3',
        level: 'C2',
        unitId: 'c2-u4',
        order: 3,
        title: { ar: 'مهمة كلام: تشرح تعبير مصري', en: 'Speaking task: explain an Egyptian idiom' },
        skill: 'speaking',
        minutes: 20,
        difficulty: 5,
        objectives: [
            { ar: 'تشرح تعبير عربي لإنجليزي مش عارفه.', en: 'Explain an Arabic expression to someone who does not know it.' },
            { ar: 'تستخدم الشرح مش الترجمة الحرفية.', en: 'Explain rather than translate literally.' },
            { ar: 'تحكم على محاولتك بقايمة.', en: 'Judge your attempt against a checklist.' },
        ],
        explanation: {
            ar: [
                'المهمة: دقيقتين تشرح تعبير مصري لشخص إنجليزي مش عارفه: معناها إيه، إمتى تتقال، ومثال.',
                'الهيكل: التعبير نفسه، المعنى في جملة، الموقف اللي بيتقال فيه، مثال، ومقابل إنجليزي قريب لو موجود.',
                'التطبيق مش بيصحح الكلام. سجّل، اسمع مرة، وقيس محاولتك بالقايمة.',
            ],
            en: [
                'The task: two minutes explaining an Egyptian expression to an English speaker who does not know it: what it means, when it is used, an example.',
                'The structure: the expression, its meaning in one sentence, the situation, an example, and a close English equivalent if one exists.',
                'The app does not mark your speaking. Record, listen once, and measure your attempt against the checklist.',
            ],
        },
        examples: [
            { text: 'It literally mentions a world, but it means a huge success.', note: { ar: 'المعنى مش الحرف.', en: 'The meaning, not the words.' } },
            { text: 'You would say it after an event that went very well.', note: { ar: 'الموقف.', en: 'The situation.' } },
            { text: 'The closest English idea is that it went down a storm.', note: { ar: 'مقابل قريب.', en: 'A close equivalent.' } },
        ],
        exercises: [],
        selfAssessment: {
            task: {
                ar: 'اتكلم دقيقتين: اشرح تعبير مصري لإنجليزي. المعنى، إمتى بيتقال، مثال، ومقابل إنجليزي قريب.',
                en: 'Speak for two minutes: explain an Egyptian expression to an English speaker. Meaning, when it is used, an example, and a close English equivalent.',
            },
            modelAnswer:
                'The expression I want to explain literally mentions breaking the world, and that is exactly why it is difficult to translate. It means that something was a huge success, usually an event, a party or a piece of work. You would say it afterwards, to a friend who was there, and the tone is warm rather than formal: it is praise with a smile in it. For example, after a wedding where everyone stayed until two in the morning, you would say it and everyone would nod. The closest English idea is that it went down a storm, though that carries a little more noise than the Arabic does. If I were translating a report, I would not use the image at all; I would write that the event was a great success and leave the picture out.',
            checklist: [
                { ar: 'قلت التعبير نفسه بوضوح؟', en: 'Did you state the expression itself clearly?' },
                { ar: 'شرحت المعنى في جملة واحدة؟', en: 'Did you explain the meaning in one sentence?' },
                { ar: 'قلت الموقف اللي بيتقال فيه؟', en: 'Did you say when it is used?' },
                { ar: 'اديت مثال محدد؟', en: 'Did you give a specific example?' },
                { ar: 'اقترحت مقابل إنجليزي قريب، وقلت إنه مش مطابق؟', en: 'Did you offer a close English equivalent and say it is not exact?' },
                { ar: 'قلت إمتى مش هتستخدم الترجمة الحرفية؟', en: 'Did you say when you would avoid the literal rendering?' },
            ],
        },
        feedback: {
            ar: 'شرح التعبير اختبار حقيقي للغة: لازم تفهمه قبل ما تقدر تشرحه لحد تاني.',
            en: 'Explaining an expression is a real test of a language: you have to understand it before you can hand it to someone else.',
        },
    },
];
