/** B1, unit 3 — health and habits: advice, conditions, an article, a speaking task. */
import type { Lesson } from './types';

export const B1_U3_LESSONS: Lesson[] = [
    {
        id: 'b1-u3-l1',
        level: 'B1',
        unitId: 'b1-u3',
        order: 1,
        title: { ar: 'النصيحة والشرط: should وif', en: 'Advice and conditions: should and if' },
        skill: 'grammar',
        minutes: 15,
        difficulty: 2,
        objectives: [
            { ar: 'تنصح حد بـshould وshouldn’t.', en: 'Give advice with should and shouldn’t.' },
            { ar: 'تبني جملة شرط أولى بـif.', en: 'Build a first conditional with if.' },
            { ar: 'تفرّق بين النصيحة والشرط.', en: 'Tell advice from a condition.' },
        ],
        explanation: {
            ar: [
                'should للنصيحة: You should sleep earlier. وshouldn’t للتحذير: You shouldn’t drink coffee at night.',
                'الجملة الشرطية الأولى: if + مضارع بسيط، وبعدها will + فعل. If you go to bed early, you will feel better.',
                'لاحظ: مبنقولش if you will go. الشرط بياخد مضارع بسيط دايمًا.',
                'unless = if not: Unless you rest, you will get sick.',
            ],
            en: [
                'Should gives advice: You should sleep earlier. Shouldn’t warns: You shouldn’t drink coffee at night.',
                'The first conditional: if + present simple, then will + verb. If you go to bed early, you will feel better.',
                'Note: never if you will go. The if-clause takes the present simple.',
                'Unless means if not: Unless you rest, you will get sick.',
            ],
        },
        examples: [
            { text: 'You should drink more water.', note: { ar: 'نصيحة مباشرة.', en: 'Direct advice.' } },
            { text: 'If you walk every day, you will sleep better.', note: { ar: 'شرط ونتيجة.', en: 'A condition and its result.' } },
            { text: 'Unless you rest, the pain will come back.', note: { ar: 'unless = if not.', en: 'Unless means if not.' } },
        ],
        exercises: [
            { id: 'b1-u3-l1-e1', kind: 'choice', prompt: 'Which sentence gives advice?', options: ['You should see a doctor.', 'You saw a doctor.', 'You will see a doctor.', 'You are seeing a doctor.'], answer: 0, explanation: { ar: 'should للنصيحة.', en: 'Should gives advice.' } },
            { id: 'b1-u3-l1-e2', kind: 'fill', prompt: 'Complete: If you sleep late, you ___ be tired tomorrow. (will)', accepted: ['will'], explanation: { ar: 'النتيجة في الشرط الأول بـwill.', en: 'The result in the first conditional takes will.' } },
            { id: 'b1-u3-l1-e3', kind: 'correction', prompt: 'Choose the correct sentence.', options: ['If you will rest, you will feel better.', 'If you rest, you will feel better.', 'If you rested, you will feel better.', 'If you rest, you would feel better.'], answer: 1, explanation: { ar: 'بعد if مضارع بسيط، مش will.', en: 'After if we use the present simple, not will.' } },
            { id: 'b1-u3-l1-e4', kind: 'choice', prompt: 'Choose the sentence with the right meaning: Unless you eat, you will be weak.', options: ['If you do not eat, you will be weak.', 'If you eat, you will be weak.', 'You will eat and be weak.', 'You should not eat.'], answer: 0, explanation: { ar: 'unless = if not.', en: 'Unless means if not.' } },
            { id: 'b1-u3-l1-e5', kind: 'order', prompt: 'Put the words in order.', words: ['You', 'should', 'not', 'drink', 'coffee', 'at', 'night'], answer: 'You should not drink coffee at night', explanation: { ar: 'النفي بيجي بعد should.', en: 'The negative goes after should.' } },
            { id: 'b1-u3-l1-e6', kind: 'fill', prompt: 'Complete the advice: You ___ go to bed before midnight. (strong advice)', accepted: ['should'], explanation: { ar: 'should للنصيحة.', en: 'Should gives advice.' } },
            { id: 'b1-u3-l1-e7', kind: 'trueFalse', prompt: 'In the first conditional, the if-clause can take will.', answer: false, explanation: { ar: 'if بتاخد مضارع بسيط.', en: 'The if-clause takes the present simple.' } },
        ],
        feedback: {
            ar: 'النصيحة من غير سبب ضعيفة. قول should، وبعدها السبب بـbecause.',
            en: 'Advice without a reason is weak. Say should, then give the reason with because.',
        },
    },
    {
        id: 'b1-u3-l2',
        level: 'B1',
        unitId: 'b1-u3',
        order: 2,
        title: { ar: 'قراءة: النوم في المدينة', en: 'Reading: sleep in the city' },
        skill: 'reading',
        minutes: 15,
        difficulty: 2,
        objectives: [
            { ar: 'تقرا مقال قصير وتطلع الفكرة الأساسية.', en: 'Read a short article and find the main idea.' },
            { ar: 'تفصل الحقيقة عن رأي الكاتب.', en: 'Separate a fact from the writer’s opinion.' },
            { ar: 'تلاقي تفصيلة في النص.', en: 'Find a detail in the text.' },
        ],
        explanation: {
            ar: [
                'المقال القصير عادةً بيعرض مشكلة، وبعدين سبب، وبعدين حل أو نصيحة. لو لقيت الحل، لقيت الفكرة.',
                'الحقيقة رقم أو دراسة أو حاجة تحصل. رأي الكاتب كلمات زي I think، probably، should.',
                'متقفش عند أول جملة. سؤال «إيه اللي الكاتب عايزني أعمله؟» بيوصلك للنصيحة.',
            ],
            en: [
                'A short article usually gives a problem, a reason, then a solution or advice. Find the solution and you have the main idea.',
                'A fact is a number, a study, or something that happens. An opinion shows in words like I think, probably, should.',
                'Do not stop at the first sentence. The question "what does the writer want me to do?" leads to the advice.',
            ],
        },
        examples: [
            { text: 'Studies show that city noise delays sleep.', note: { ar: 'حقيقة بدراسة.', en: 'A fact with a study behind it.' } },
            { text: 'I think the city should close busy roads at night.', note: { ar: 'رأي.', en: 'An opinion.' } },
            { text: 'The writer advises a dark, quiet room.', note: { ar: 'النصيحة.', en: 'The advice.' } },
        ],
        exercises: [
            { id: 'b1-u3-l2-e1', kind: 'reading', prompt: 'Read the article and answer.', passage: 'Why cities sleep badly. In a noisy street, people take longer to fall asleep and wake up more often. A study of 400 residents found that those near a main road slept about forty minutes less than those on quiet streets. Light matters too: the glow of a phone screen tells the brain that the day is not over. The good news is that small changes help. A dark room, a fixed bedtime and no screen for thirty minutes before bed make a real difference.', options: ['City noise and screens make sleep shorter and lighter.', 'People in cities do not need much sleep.', 'Only light affects sleep.', 'The study looked at one hundred residents.'], answer: 0, explanation: { ar: 'المقال بيتكلم عن الضوضاء والنور مع بعض.', en: 'The article covers both noise and screen light.' } },
            { id: 'b1-u3-l2-e2', kind: 'fill', prompt: 'From the article: the study looked at ___ residents.', accepted: ['400', 'four hundred'], explanation: { ar: 'الرقم مكتوب في النص.', en: 'The number is in the text.' } },
            { id: 'b1-u3-l2-e3', kind: 'trueFalse', prompt: 'The writer says the problem cannot be fixed.', answer: false, explanation: { ar: 'الكاتب بيقول small changes help.', en: 'The writer says small changes help.' } },
            { id: 'b1-u3-l2-e4', kind: 'choice', prompt: 'Which detail is a fact from the study?', options: ['People near a main road slept about forty minutes less.', 'The city should close the roads at night.', 'Phones are the worst problem.', 'Quiet streets are the best streets in the world.'], answer: 0, explanation: { ar: 'التفصيلة اللي جاية من الدراسة هي الحقيقة.', en: 'The detail that comes from the study is the fact.' } },
            { id: 'b1-u3-l2-e5', kind: 'match', prompt: 'Match each word from the article with its meaning.', pairs: [{ left: 'glow', right: 'soft light from a screen' }, { left: 'fixed bedtime', right: 'the same time every night' }, { left: 'residents', right: 'people who live there' }], explanation: { ar: 'كلمات المقال بترجع في أسئلة القراءة.', en: 'The article’s words come back in the questions.' } },
            { id: 'b1-u3-l2-e6', kind: 'choice', prompt: 'What does the writer want the reader to do?', options: ['Make small changes to the room and the bedtime.', 'Move out of the city.', 'Stop using the phone forever.', 'Sleep in the afternoon.'], answer: 0, explanation: { ar: 'النصيحة في آخر سطرين.', en: 'The advice is in the last two lines.' } },
        ],
        feedback: {
            ar: 'المقال مش لازم تفهم كل كلمة فيه. امسك الفكرة، وارجع للتفصيلة بس لما السؤال يطلبها.',
            en: 'You do not need every word of an article. Take the main idea, and go back for a detail only when a question asks for it.',
        },
    },
    {
        id: 'b1-u3-l3',
        level: 'B1',
        unitId: 'b1-u3',
        order: 3,
        title: { ar: 'مهمة كلام: عادة غيّرتها', en: 'Speaking task: a habit you changed' },
        skill: 'speaking',
        minutes: 15,
        difficulty: 2,
        objectives: [
            { ar: 'تحكي عن عادة قديمة وازاي غيرتها.', en: 'Talk about an old habit and how you changed it.' },
            { ar: 'تستخدم used to وshould.', en: 'Use used to and should.' },
            { ar: 'تحكم على محاولتك بقايمة.', en: 'Judge your attempt against a checklist.' },
        ],
        explanation: {
            ar: [
                'المهمة: اتكلم دقيقة ونص عن عادة كنت بتعملها وبطّلت، وإيه اللي خلاك تغيرها، ولو رجعت ليها.',
                'أدوات الحكاية: used to للعادة القديمة (I used to sleep at two), وshould للنصيحة اللي كنت محتاجها.',
                'التطبيق مش بيصحح الكلام. سجّل، اسمع مرة، وقيس محاولتك بالقايمة اللي تحت.',
            ],
            en: [
                'The task: speak for a minute and a half about a habit you had and stopped, what made you change, and whether it came back.',
                'The tools: used to for the old habit (I used to sleep at two), and should for the advice you needed.',
                'The app does not mark your speaking. Record, listen once, and measure your attempt against the checklist below.',
            ],
        },
        examples: [
            { text: 'I used to sleep at two in the morning.', note: { ar: 'عادة قديمة.', en: 'An old habit.' } },
            { text: 'I should have stopped earlier.', note: { ar: 'نصيحة على الماضي.', en: 'Advice about the past.' } },
            { text: 'So I moved my phone out of the bedroom.', note: { ar: 'نتيجة عملية.', en: 'A practical result.' } },
        ],
        exercises: [],
        selfAssessment: {
            task: {
                ar: 'اتكلم دقيقة ونص عن عادة بطّلتها: إيه كانت، إيه اللي خلاك تبطلها، وإيه اللي اتغير. سجّل نفسك واسمع.',
                en: 'Speak for a minute and a half about a habit you stopped: what it was, what made you stop, and what changed. Record yourself and listen.',
            },
            modelAnswer:
                'I used to sleep at two in the morning almost every night. I told myself I was working, but most of the time I was watching something on my phone. Then one month I was tired every single day, and I could not focus in the morning. My sister told me I should leave the phone outside the bedroom, and I did not believe it would help, but I tried. The first week was hard because I kept looking for the phone. After that I started sleeping at eleven, and I woke up before my alarm. So now I keep the phone in the kitchen, and if I forget it there, I take it as a good sign.',
            checklist: [
                { ar: 'استخدمت used to للعادة القديمة؟', en: 'Did you use used to for the old habit?' },
                { ar: 'قلت إيه اللي خلاك تغيرها (سبب واضح)؟', en: 'Did you say what made you change (a clear reason)?' },
                { ar: 'قولت إيه اللي اتغير بعد كده؟', en: 'Did you say what changed afterwards?' },
                { ar: 'استخدمت should أو نصيحة حد لك؟', en: 'Did you use should or someone’s advice to you?' },
                { ar: 'الكلام مفهوم من أول مرة سمعته فيها؟', en: 'Was it understandable the first time you listened?' },
            ],
        },
        feedback: {
            ar: 'لو عادة رجعتلك، ده جزء من الحكاية مش فشل. احكيها، الحكاية الصادقة أسهل في الكلام.',
            en: 'If the habit came back, that is part of the story, not a failure. Say it: an honest story is easier to speak.',
        },
    },
];
