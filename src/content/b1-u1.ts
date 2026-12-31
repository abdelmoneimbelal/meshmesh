/** B1, unit 1 — opinions, a speaking task judged by the learner, and a letter to read. */
import type { Lesson } from './types';

export const B1_U1_LESSONS: Lesson[] = [
    {
        id: 'b1-u1-l1',
        level: 'B1',
        unitId: 'b1-u1',
        order: 1,
        title: { ar: 'رأيي: I think وIn my opinion', en: 'Opinions: I think, in my opinion' },
        skill: 'grammar',
        minutes: 15,
        difficulty: 2,
        objectives: [
            { ar: 'تقول رأيك وتبرره.', en: 'Give an opinion and support it.' },
            { ar: 'توافق وتختلف بلطف.', en: 'Agree and disagree politely.' },
            { ar: 'تستخدم because وso للسبب والنتيجة.', en: 'Use because and so for reason and result.' },
        ],
        explanation: {
            ar: [
                'أبسط طريقة لرأي: I think + جملة. ولو عايز رسمي شوية: In my opinion, …',
                'الموافقة: I agree. أو That’s true. والاختلاف المهذب: I see your point, but… مش "you are wrong".',
                'because بتيجي قبل السبب، وso قبل النتيجة: I stayed home because it was raining. It was raining, so I stayed home.',
            ],
            en: [
                'The simplest opinion is "I think" + a clause. A little more formal: "In my opinion, …".',
                'Agreeing: "I agree." or "That\'s true." Disagreeing politely: "I see your point, but…", not "you are wrong".',
                'Because comes before the reason, so comes before the result: I stayed home because it was raining. It was raining, so I stayed home.',
            ],
        },
        examples: [
            { text: 'I think the train is better than the bus.', note: { ar: 'رأي بسيط.', en: 'A plain opinion.' } },
            { text: 'In my opinion, the price is too high.', note: { ar: 'رأي أكثر رسمية.', en: 'A more formal opinion.' } },
            { text: 'I see your point, but I disagree.', note: { ar: 'اختلاف مهذب.', en: 'A polite disagreement.' } },
        ],
        exercises: [
            { id: 'b1-u1-l1-e1', kind: 'choice', prompt: 'Which sentence gives an opinion?', options: ['I think the film is too long.', 'The film is two hours.', 'The film started at eight.', 'I watched the film.'], answer: 0, explanation: { ar: 'I think بتعلن إن ده رأي مش حقيقة.', en: 'I think marks it as an opinion, not a fact.' } },
            { id: 'b1-u1-l1-e2', kind: 'fill', prompt: 'Complete: I stayed home ___ it was raining. (reason)', accepted: ['because'], explanation: { ar: 'السبب بعد because.', en: 'Because introduces the reason.' } },
            { id: 'b1-u1-l1-e3', kind: 'choice', prompt: 'Choose the polite disagreement.', options: ['I see your point, but I think otherwise.', 'You are wrong.', 'That is a stupid idea.', 'No.'], answer: 0, explanation: { ar: 'الاختلاف المهذب بيعترف بالرأي التاني.', en: 'Polite disagreement acknowledges the other view.' } },
            { id: 'b1-u1-l1-e4', kind: 'order', prompt: 'Put the words in order.', words: ['In', 'my', 'opinion', 'the', 'price', 'is', 'high'], answer: 'In my opinion the price is high', explanation: { ar: 'صيغة الرأي الرسمية.', en: 'The formal opinion opener.' } },
            { id: 'b1-u1-l1-e5', kind: 'fill', prompt: 'Complete with the result linker: It was raining, ___ I stayed home.', accepted: ['so'], explanation: { ar: 'النتيجة بعد so.', en: 'So introduces the result.' } },
            { id: 'b1-u1-l1-e6', kind: 'choice', prompt: 'Choose the sentence with the correct link.', options: ['I agree with you because your example is clear.', 'I agree with you so your example is clear.', 'I agree with you but your example is clear.', 'I agree with you or your example is clear.'], answer: 0, explanation: { ar: 'because للسبب، وso للنتيجة.', en: 'Because gives the reason; so gives the result.' } },
        ],
        feedback: {
            ar: 'الرأي من غير سبب بيبقى صوت. كل رأي اكتب معاه because، وهتلاقي نفسك بتفكر أطول.',
            en: 'An opinion without a reason is just noise. Attach a because to every opinion and you will think for longer.',
        },
    },
    {
        id: 'b1-u1-l2',
        level: 'B1',
        unitId: 'b1-u1',
        order: 2,
        title: { ar: 'مهمة كلام: تتكلم دقيقة', en: 'Speaking task: one minute' },
        skill: 'speaking',
        minutes: 15,
        difficulty: 2,
        objectives: [
            { ar: 'تتكلم دقيقة كاملة عن موضوع مألوف.', en: 'Speak for a full minute on a familiar topic.' },
            { ar: 'تستخدم because وso وأمثلة.', en: 'Use because, so and examples.' },
            { ar: 'تحكم على محاولتك بقايمة واضحة.', en: 'Judge your own attempt against a clear checklist.' },
        ],
        explanation: {
            ar: [
                'المهمة: تتكلم دقيقة عن يوم في حياتك تحب تكرره، وتقول ليه.',
                'سجّل نفسك بالموبايل واسمع التسجيل مرة واحدة بس. مش لازم يكون كامل، لازم يكون مفهوم.',
                'التطبيق مش بيصحح الكلام. إنت اللي هتقيس محاولتك بالقايمة اللي تحت، وده أصدق من أي درجة آلية.',
            ],
            en: [
                'The task: speak for one minute about a day in your life you would like to repeat, and say why.',
                'Record yourself on the phone and listen once. It does not have to be perfect, it has to be understandable.',
                'The app does not mark your speaking. You measure your attempt against the checklist below, which is more honest than an automatic score.',
            ],
        },
        examples: [
            { text: 'The day I would repeat is my first day at university.', note: { ar: 'بداية واضحة.', en: 'A clear opening.' } },
            { text: 'I would repeat it because everything was new.', note: { ar: 'سبب بـbecause.', en: 'A reason with because.' } },
            { text: 'So I try to keep that feeling.', note: { ar: 'نتيجة بـso.', en: 'A result with so.' } },
        ],
        exercises: [],
        selfAssessment: {
            task: {
                ar: 'اتكلم دقيقة عن يوم في حياتك عايز تعيده، وقل ليه. سجّل نفسك واسمع التسجيل.',
                en: 'Speak for one minute about a day you would like to live again, and say why. Record yourself and listen back.',
            },
            modelAnswer:
                'The day I would repeat is my first day at university. I arrived early because I was nervous, and I did not know anyone. A student next to me asked my name, and by the end of the day we had lunch together. I would repeat it because everything was new: the place, the people, the feeling that something was starting. So when a week is hard now, I try to remember that day.',
            checklist: [
                { ar: 'تكلمت دقيقة كاملة من غير وقفة طويلة؟', en: 'Did you speak for a full minute without a long pause?' },
                { ar: 'قلت ليه بـbecause؟', en: 'Did you give a reason with because?' },
                { ar: 'استخدمت مثال أو تفصيلة واحدة على الأقل؟', en: 'Did you use at least one example or detail?' },
                { ar: 'ختمت بجملة نتجية بـso أو something similar؟', en: 'Did you close with a result sentence using so or similar?' },
                { ar: 'لو سمعت التسجيل، فهمت نفسك من غير مجهود؟', en: 'Listening back, could you understand yourself without effort?' },
            ],
        },
        feedback: {
            ar: 'الكلام بيتحسن لما تسمع نفسك. سجّل نفس الموضوع تاني بعد أسبوع وقارن.',
            en: 'Speaking improves when you hear yourself. Record the same topic again in a week and compare.',
        },
    },
    {
        id: 'b1-u1-l3',
        level: 'B1',
        unitId: 'b1-u1',
        order: 3,
        title: { ar: 'قراءة: رسالة شكوى', en: 'Reading: a letter of complaint' },
        skill: 'reading',
        minutes: 15,
        difficulty: 2,
        objectives: [
            { ar: 'تقرا رسالة رسمية وتعرف المطلوب.', en: 'Read a formal letter and find what is being asked.' },
            { ar: 'تفرّق بين الشكوى والطلب.', en: 'Tell the complaint from the request.' },
            { ar: 'تفهم النبرة الرسمية.', en: 'Read the formal tone.' },
        ],
        explanation: {
            ar: [
                'الرسالة الرسمية بتبدأ بـDear، وبتشرح المشكلة بالترتيب، وبتطلب حاجة واضحة، وبتقفل بـYours sincerely.',
                'الشكوى بتوصف اللي حصل، والطلب بيقول عايز إيه: a refund، a replacement، an apology.',
                'النبرة الرسمية معناها من غير غضب: I was disappointed، مش This is terrible.',
            ],
            en: [
                'A formal letter opens with Dear, explains the problem in order, asks for something clear, and closes with Yours sincerely.',
                'The complaint describes what happened; the request says what you want: a refund, a replacement, an apology.',
                'A formal tone carries no anger: "I was disappointed", not "This is terrible".',
            ],
        },
        examples: [
            { text: 'Dear Sir or Madam,', note: { ar: 'افتتاحية رسمية.', en: 'A formal opening.' } },
            { text: 'I am writing to complain about…', note: { ar: 'الغرض في أول سطر.', en: 'The purpose in the first line.' } },
            { text: 'I would be grateful for a full refund.', note: { ar: 'الطلب بلطف.', en: 'The request, politely.' } },
        ],
        exercises: [
            {
                id: 'b1-u1-l3-e1',
                kind: 'reading',
                prompt: 'What is the writer asking for?',
                passage: 'Dear Sir or Madam, I am writing to complain about an order I received on 3 May. The box contained two lamps, but one of them was broken. I called your office twice and spoke to nobody. I would be grateful for a replacement or a full refund. Yours sincerely, Nadia Ali',
                options: ['A replacement or a refund', 'A second lamp', 'An apology only', 'A new order'],
                answer: 0,
                explanation: { ar: 'الطلب واضح: replacement or a full refund.', en: 'The request is a replacement or a full refund.' },
            },
            {
                id: 'b1-u1-l3-e2',
                kind: 'reading',
                prompt: 'What exactly was wrong?',
                passage: 'Dear Sir or Madam, I am writing to complain about an order I received on 3 May. The box contained two lamps, but one of them was broken. I called your office twice and spoke to nobody. I would be grateful for a replacement or a full refund. Yours sincerely, Nadia Ali',
                options: ['One of the two lamps was broken', 'Both lamps were broken', 'The box was empty', 'The order arrived late'],
                answer: 0,
                explanation: { ar: 'one of them was broken: واحدة بس مكسورة.', en: 'One of them was broken, not both.' },
            },
            {
                id: 'b1-u1-l3-e3',
                kind: 'reading',
                prompt: 'What else is the writer complaining about?',
                passage: 'Dear Sir or Madam, I am writing to complain about an order I received on 3 May. The box contained two lamps, but one of them was broken. I called your office twice and spoke to nobody. I would be grateful for a replacement or a full refund. Yours sincerely, Nadia Ali',
                options: ['Nobody answered her calls', 'The price was too high', 'The delivery was slow', 'The lamps were the wrong colour'],
                answer: 0,
                explanation: { ar: 'I called twice and spoke to nobody.', en: 'She called twice and reached nobody.' },
            },
            { id: 'b1-u1-l3-e4', kind: 'fill', prompt: 'From the letter: she received the order on 3 ___.', accepted: ['may'], explanation: { ar: 'التاريخ 3 May.', en: 'The date given is 3 May.' } },
            { id: 'b1-u1-l3-e5', kind: 'choice', prompt: 'Which closing fits a formal letter you started with "Dear Sir or Madam"?', options: ['Yours sincerely', 'Love', 'See you', 'Bye'], answer: 0, explanation: { ar: 'الختام الرسمي Yours sincerely.', en: 'The formal closing is Yours sincerely.' } },
            { id: 'b1-u1-l3-e6', kind: 'order', prompt: 'Put the words in order from the letter.', words: ['I', 'am', 'writing', 'to', 'complain', 'about', 'an', 'order'], answer: 'I am writing to complain about an order', explanation: { ar: 'جملة الغرض.', en: 'The purpose sentence.' } },
        ],
        feedback: {
            ar: 'لاحظ إن الرسالة كلها هادية: مفيش كلمة غاضبة، وبرضه الطلب واضح. ده اللي بيميز الإنجليزي الرسمي.',
            en: 'Notice the whole letter is calm: no angry word, and the request is still clear. That is what formal English does.',
        },
    },
];
