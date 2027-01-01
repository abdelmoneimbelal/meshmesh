/** C1, unit 3 — language and culture: cleft sentences, an essay on language change, a written essay. */
import type { Lesson } from './types';

export const C1_U3_LESSONS: Lesson[] = [
    {
        id: 'c1-u3-l1',
        level: 'C1',
        unitId: 'c1-u3',
        order: 1,
        title: { ar: 'التركيز: it was X that', en: 'Focus: it was X that' },
        skill: 'grammar',
        minutes: 20,
        difficulty: 4,
        objectives: [
            { ar: 'تركز على معلومة بجملة مشقوقة.', en: 'Focus on one piece of information with a cleft sentence.' },
            { ar: 'تستخدم روابط الحجة في الكتابة.', en: 'Use the linkers that hold an argument.' },
            { ar: 'تعرف امتى التركيز يبان طبيعي.', en: 'Know when focus sounds natural.' },
        ],
        explanation: {
            ar: [
                'الجملة المشقوقة بتقدم المعلومة المهمة: It was the teachers who asked for the change. مش The teachers asked for the change.',
                'فيها كمان what-cleft: What surprised me was the speed of the change.',
                'روابط الحجة: admittedly (أعترف)، that said (ومع كده)، in other words (يعني)، on balance (بعد الموازنة).',
            ],
            en: [
                'A cleft sentence puts the important information first: It was the teachers who asked for the change.',
                'There is also the what-cleft: What surprised me was the speed of the change.',
                'Argument linkers: admittedly, that said, in other words, on balance.',
            ],
        },
        examples: [
            { text: 'It was the parents, not the teachers, who asked for the change.', note: { ar: 'تركيز على الفاعل.', en: 'Focus on the doer.' } },
            { text: 'What matters here is the timing.', note: { ar: 'what-cleft.', en: 'A what-cleft.' } },
            { text: 'Admittedly, the evidence is thin; that said, the pattern is clear.', note: { ar: 'اعتراف ثم استدراك.', en: 'A concession, then a counterpoint.' } },
        ],
        exercises: [
            { id: 'c1-u3-l1-e1', kind: 'choice', prompt: 'Which sentence focuses on the parents?', options: ['It was the parents who asked for the change.', 'The parents asked for the change.', 'The change was asked for by the parents.', 'The parents were asking for change.'], answer: 0, explanation: { ar: 'It was… who بتركز على الفاعل.', en: 'It was… who puts the focus on the doer.' } },
            { id: 'c1-u3-l1-e2', kind: 'fill', prompt: 'Make a what-cleft: The speed of the change surprised me. → What surprised me ___ the speed of the change.', accepted: ['was'], explanation: { ar: 'what-cleft بـwas.', en: 'The what-cleft takes was.' } },
            { id: 'c1-u3-l1-e3', kind: 'order', prompt: 'Put the words in order.', words: ['What', 'matters', 'here', 'is', 'the', 'timing'], answer: 'What matters here is the timing', explanation: { ar: 'التركيز على المعلومة المهمة.', en: 'Focus on the key information.' } },
            { id: 'c1-u3-l1-e4', kind: 'choice', prompt: 'Which linker admits a weakness in your own argument?', options: ['Admittedly', 'Therefore', 'In addition', 'As a result'], answer: 0, explanation: { ar: 'Admittedly اعتراف.', en: 'Admittedly concedes a point.' } },
            { id: 'c1-u3-l1-e5', kind: 'choice', prompt: 'Which linker turns back after a concession?', options: ['That said', 'Moreover', 'For example', 'Firstly'], answer: 0, explanation: { ar: 'That said = ومع كده.', en: 'That said turns back.' } },
            { id: 'c1-u3-l1-e6', kind: 'correction', prompt: 'Choose the correct cleft sentence.', options: ['It was the teachers who asked for the change.', 'It was the teachers which asked for the change.', 'It were the teachers who asked for the change.', 'It was the teachers asked for the change.'], answer: 0, explanation: { ar: 'who للعاقل، وit was دايمًا.', en: 'Who for people, and it is always it was.' } },
            { id: 'c1-u3-l1-e7', kind: 'trueFalse', prompt: 'Cleft sentences are used to hide which part of the sentence matters.', answer: false, explanation: { ar: 'الغرض إظهار الأهم مش إخفاؤه.', en: 'Their purpose is to show what matters, not hide it.' } },
        ],
        feedback: {
            ar: 'التركيز أداة قوية، ولو استخدمتها كتير بتفقد معناها. مرة أو مرتين في الفقرة كفاية.',
            en: 'Focus is a strong tool, and used everywhere it loses its force. Once or twice a paragraph is enough.',
        },
    },
    {
        id: 'c1-u3-l2',
        level: 'C1',
        unitId: 'c1-u3',
        order: 2,
        title: { ar: 'قراءة: اللغة بتتغير', en: 'Reading: language changes' },
        skill: 'reading',
        minutes: 20,
        difficulty: 4,
        objectives: [
            { ar: 'تقرا مقال عن تغير اللغة وتلخص حجته.', en: 'Read an essay on language change and summarise its case.' },
            { ar: 'تفصل الوصف عن الحكم.', en: 'Tell description from judgement.' },
            { ar: 'تلقط موقف الكاتب من المخاوف الشائعة.', en: 'Catch the writer’s answer to common worries.' },
        ],
        explanation: {
            ar: [
                'المقال بيوصف ظاهرة، وبعدين بيرد على اللي خايفين منها. الرد هو الفكرة.',
                'كلمات الحكم: should، ought، a shame، worse. لو لقيتهم، الكاتب بيحكم مش بيوصف.',
                'الكلمات زي tends to وappears بتحفظ الحكم، والكاتب المحترم بيستخدمها.',
            ],
            en: [
                'The essay describes a change, then answers the people who fear it. The answer is the main idea.',
                'Judgement words: should, ought, a shame, worse. When you see them, the writer is judging, not describing.',
                'Words like tends to and appears hedge the judgement, and a careful writer uses them.',
            ],
        },
        examples: [
            { text: 'Languages tend to simplify what they borrow.', note: { ar: 'وصف متحفظ.', en: 'A hedged description.' } },
            { text: 'It would be a mistake to treat every change as loss.', note: { ar: 'حكم.', en: 'A judgement.' } },
            { text: 'What worries people is not change itself but speed.', note: { ar: 'تركيز على الفكرة.', en: 'Focus on the idea.' } },
        ],
        exercises: [
            { id: 'c1-u3-l2-e1', kind: 'reading', prompt: 'Read the essay and answer.', passage: 'A language that stops changing is a language that stops being used. Every living language borrows, shortens and shifts its grammar, and the shifts that alarm one generation are usually invisible to the next. What worries people, when you listen closely, is not change itself but speed: a new word every week feels like erosion, while a new word every decade feels like growth. It is worth saying plainly that not every change is neutral. A word that loses its precision, or a grammar that can no longer mark time clearly, costs the speaker something. That said, the usual fear, that young people are ruining the language, has been expressed in every century we have records for, and the language survived all of them.', options: ['Language change is normal, though some changes do cost precision.', 'All change is harmless.', 'Young people are ruining the language.', 'Languages should stop borrowing.'], answer: 0, explanation: { ar: 'الموقف: التغيير طبيعي بس مش كله محايد.', en: 'The position: change is normal, and not all of it is neutral.' } },
            { id: 'c1-u3-l2-e2', kind: 'choice', prompt: 'What does the writer say people actually fear?', options: ['The speed of change, not change itself', 'New words in general', 'Young people', 'Borrowed words'], answer: 0, explanation: { ar: 'الخوف من السرعة.', en: 'The fear is about speed.' } },
            { id: 'c1-u3-l2-e3', kind: 'trueFalse', prompt: 'The writer says every change is neutral.', answer: false, explanation: { ar: 'قال صريح إن مش كل تغيير محايد.', en: 'The writer says plainly that not every change is neutral.' } },
            { id: 'c1-u3-l2-e4', kind: 'choice', prompt: 'Which sentence is a judgement, not a description?', options: ['It is worth saying plainly that not every change is neutral.', 'Languages borrow and shorten.', 'The shifts alarm one generation.', 'Every century has records of this fear.'], answer: 0, explanation: { ar: 'الحكم بيبان في worth saying / should.', en: 'The judgement shows in worth saying.' } },
            { id: 'c1-u3-l2-e5', kind: 'fill', prompt: 'From the essay: a new word every week feels like ___.', accepted: ['erosion'], explanation: { ar: 'الكلمة مكتوبة في النص.', en: 'The word is in the text.' } },
            { id: 'c1-u3-l2-e6', kind: 'match', prompt: 'Match each phrase with its function.', pairs: [{ left: 'It is worth saying plainly', right: 'states a judgement' }, { left: 'That said', right: 'turns back after conceding' }, { left: 'tends to', right: 'hedges a claim' }], explanation: { ar: 'كل عبارة ليها وظيفة في الحجة.', en: 'Each phrase has a job in the argument.' } },
        ],
        feedback: {
            ar: 'الوصف بيقول إيه بيحصل، والحكم بيقول إيه المفروض. اخلطهم وإنت مش واخد بالك، والحجة تبقى ضعيفة.',
            en: 'Description says what happens; judgement says what should. Mix them unnoticed and the argument weakens.',
        },
    },
    {
        id: 'c1-u3-l3',
        level: 'C1',
        unitId: 'c1-u3',
        order: 3,
        title: { ar: 'كتابة: مقال قصير بموقف', en: 'Writing: a short essay with a stance' },
        skill: 'writing',
        minutes: 25,
        difficulty: 4,
        objectives: [
            { ar: 'تكتب مقال 200 كلمة فيه موقف واضح.', en: 'Write a 200 word essay with a clear stance.' },
            { ar: 'تعترف بنقطة ضدك وترد عليها.', en: 'Concede a point against you and answer it.' },
            { ar: 'تحكم على مقالك بقايمة.', en: 'Judge your essay against a checklist.' },
        ],
        explanation: {
            ar: [
                'المهمة: مقال 200–240 كلمة: هل تغيّر التكنولوجيا لغتنا للأحسن؟',
                'الهيكل: مقدمة بموقف، فقرتين بحجة ودليل، فقرة اعتراف ورد، خلاصة متحفظة.',
                'التطبيق مش بيصحح الكتابة. إنت اللي هتقارن بالقايمة والمقال النموذجي.',
            ],
            en: [
                'The task: a 200 to 240 word essay on whether technology is changing our language for the better.',
                'The structure: an opening with a stance, two paragraphs of argument and evidence, a concession and reply, a hedged conclusion.',
                'The app does not mark your writing. You compare with the checklist and the model essay.',
            ],
        },
        examples: [
            { text: 'On balance, technology has widened who gets to write.', note: { ar: 'موقف متحفظ.', en: 'A hedged stance.' } },
            { text: 'Admittedly, shorter messages lose some precision.', note: { ar: 'اعتراف.', en: 'A concession.' } },
            { text: 'That said, the same complaint met the telegram.', note: { ar: 'رد تاريخي.', en: 'A historical reply.' } },
        ],
        exercises: [],
        selfAssessment: {
            task: {
                ar: 'اكتب مقال (200–240 كلمة): هل التكنولوجيا بتغير لغتنا للأحسن؟ موقف، حجتين، اعتراف ورد، وخلاصة متحفظة.',
                en: 'Write an essay (200 to 240 words): is technology changing our language for the better? A stance, two arguments, a concession and reply, a hedged conclusion.',
            },
            modelAnswer:
                'On balance, technology has widened who gets to write, and that is the change that matters most. Two generations ago, most people wrote a handful of letters a year; now they write every day, and a language that is written every day tends to stay alive. The second gain is speed of adaptation. A word that a community needs appears within months, and dictionaries that once took decades to record it now record it while it is still in use. Admittedly, shorter messages lose some precision, and a grammar that cannot mark time clearly costs the speaker something. That said, the same complaint was made about the telegram and about the telephone, and the language absorbed both. It is worth saying plainly that not every change is neutral: a word that loses its meaning leaves a gap. What appears to be happening, though, is not loss but redistribution, with precision moving into the registers where it is needed. On balance, a language that more people write is in less danger than one that fewer people read.',
            checklist: [
                { ar: 'الموقف واضح في المقدمة؟', en: 'Is the stance clear in the opening?' },
                { ar: 'في حجتين، كل واحدة بدليل؟', en: 'Are there two arguments, each with evidence?' },
                { ar: 'في اعتراف حقيقي بنقطة ضدك؟', en: 'Is there a real concession against you?' },
                { ar: 'رديت على الاعتراف مش سيبته؟', en: 'Did you answer the concession?' },
                { ar: 'استخدمت رابطين على الأقل (admittedly, that said, on balance)؟', en: 'Did you use at least two linkers (admittedly, that said, on balance)?' },
                { ar: 'المقال بين 200 و240 كلمة؟', en: 'Is it between 200 and 240 words?' },
            ],
        },
        feedback: {
            ar: 'المقال بيكسب بالترتيب مش بالكلمات الكبيرة. مقدمة تقول موقفك، وباقي المقال يدعمه.',
            en: 'An essay wins on order, not on big words. The opening states the stance, and the rest supports it.',
        },
    },
];
