/** B2, unit 2 — city and environment: the second conditional, an article, a discussion task. */
import type { Lesson } from './types';

export const B2_U2_LESSONS: Lesson[] = [
    {
        id: 'b2-u2-l1',
        level: 'B2',
        unitId: 'b2-u2',
        order: 1,
        title: { ar: 'الشرط التاني: لو كان', en: 'The second conditional' },
        skill: 'grammar',
        minutes: 18,
        difficulty: 3,
        objectives: [
            { ar: 'تتكلم عن موقف خيالي أو غير واقعي.', en: 'Talk about an imagined or unlikely situation.' },
            { ar: 'تستخدم would وcould في النتيجة.', en: 'Use would and could in the result.' },
            { ar: 'تفرّق بين الشرط الأول والتاني.', en: 'Tell the first conditional from the second.' },
        ],
        explanation: {
            ar: [
                'الشرط التاني: if + ماضي بسيط، والنتيجة would + فعل. If the city had more buses, fewer people would drive.',
                'معناه مش ماضي، معناه دلوقتي بس خيالي أو صعب: لو حصل كذا، كان زمان…',
                'في الشرط التاني بنقول if I were، مش if I was، في الرسمي.',
                'الشرط الأول واقعي (If it rains, we will stay)، والتاني خيالي (If it rained every day, we would move).',
            ],
            en: [
                'The second conditional is if + past simple, with would + verb in the result: If the city had more buses, fewer people would drive.',
                'It is not about the past; it is about now, imagined or unlikely.',
                'In formal writing the second conditional uses if I were, not if I was.',
                'The first conditional is real (If it rains, we will stay); the second is imagined (If it rained every day, we would move).',
            ],
        },
        examples: [
            { text: 'If I were the mayor, I would make the centre car-free.', note: { ar: 'if I were في الرسمي.', en: 'If I were in formal use.' } },
            { text: 'If the metro ran all night, people could leave their cars.', note: { ar: 'could في النتيجة.', en: 'Could in the result.' } },
            { text: 'If we planted trees here, the street would be cooler.', note: { ar: 'خيال قابل للتنفيذ.', en: 'An imagined change that could happen.' } },
        ],
        exercises: [
            { id: 'b2-u2-l1-e1', kind: 'choice', prompt: 'Which sentence is a second conditional?', options: ['If the city had more buses, fewer people would drive.', 'If the city has more buses, fewer people will drive.', 'If the city had more buses, fewer people drove.', 'If the city has more buses, fewer people drove.'], answer: 0, explanation: { ar: 'ماضي بسيط + would = شرط تاني.', en: 'Past simple plus would is the second conditional.' } },
            { id: 'b2-u2-l1-e2', kind: 'fill', prompt: 'Complete: If I ___ (be) the mayor, I would close the centre to cars.', accepted: ['were'], explanation: { ar: 'في الرسمي if I were.', en: 'Formal use takes if I were.' } },
            { id: 'b2-u2-l1-e3', kind: 'correction', prompt: 'Choose the correct sentence.', options: ['If we planted trees, the street will be cooler.', 'If we planted trees, the street would be cooler.', 'If we plant trees, the street would be cooler.', 'If we would plant trees, the street would be cooler.'], answer: 1, explanation: { ar: 'الشرط التاني بيتقفل بـwould.', en: 'The second conditional closes with would.' } },
            { id: 'b2-u2-l1-e4', kind: 'order', prompt: 'Put the words in order.', words: ['If', 'the', 'metro', 'ran', 'all', 'night', 'people', 'could', 'leave', 'their', 'cars'], answer: 'If the metro ran all night people could leave their cars', explanation: { ar: 'could بدل would للقدرة.', en: 'Could replaces would for ability.' } },
            { id: 'b2-u2-l1-e5', kind: 'choice', prompt: 'Which sentence is about a real possibility?', options: ['If it rains, the match will be cancelled.', 'If it rained, the match would be cancelled.', 'If it had rained, the match would have been cancelled.', 'If it rains, the match would be cancelled.'], answer: 0, explanation: { ar: 'الشرط الأول واقعي.', en: 'The first conditional is the real one.' } },
            { id: 'b2-u2-l1-e6', kind: 'fill', prompt: 'Complete: If the buses were free, more people ___ use them. (would)', accepted: ['would'], explanation: { ar: 'النتيجة الخيالية بـwould.', en: 'The imagined result takes would.' } },
            { id: 'b2-u2-l1-e7', kind: 'trueFalse', prompt: 'The second conditional describes a real, likely situation.', answer: false, explanation: { ar: 'التاني للخيالي أو غير المحتمل.', en: 'The second is for imagined or unlikely situations.' } },
        ],
        feedback: {
            ar: 'لو الجملة بتتكلم عن دنيا تانية، استخدم الشرط التاني. ولو بتتكلم عن بكرة، استخدم الأول.',
            en: 'If the sentence is about another world, use the second conditional. If it is about tomorrow, use the first.',
        },
    },
    {
        id: 'b2-u2-l2',
        level: 'B2',
        unitId: 'b2-u2',
        order: 2,
        title: { ar: 'قراءة: شوارع أقل عربيات', en: 'Reading: streets with fewer cars' },
        skill: 'reading',
        minutes: 18,
        difficulty: 3,
        objectives: [
            { ar: 'تقرا مقال عن قرار مدينة وتفهم نتايجه.', en: 'Read about a city decision and its results.' },
            { ar: 'تلاقي الأرقام اللي بتدعم الحجة.', en: 'Find the numbers that support the argument.' },
            { ar: 'تعرف التحفظات اللي الكاتب بيذكرها.', en: 'Spot the reservations the writer admits.' },
        ],
        explanation: {
            ar: [
                'المقال عن قرار مدينة بيجاوب تلات أسئلة: عملوا إيه، إيه اللي حصل، وإيه اللي مش عاجب الناس.',
                'الأرقام في المقال هي الدليل: before and after، percentages، عدد الأيام.',
                'لو الكاتب ذكر اعتراض، ده مش ضعف، ده دليل إنه قرا الموضوع كله. الاعتراض جزء من الفكرة.',
            ],
            en: [
                'An article about a city decision answers three questions: what they did, what happened, and what people still dislike.',
                'The numbers are the evidence: before and after, percentages, numbers of days.',
                'A stated objection is not weakness; it shows the writer read the whole issue. The objection is part of the argument.',
            ],
        },
        examples: [
            { text: 'Traffic in the centre fell by 30 per cent in one year.', note: { ar: 'رقم دليل.', en: 'A number as evidence.' } },
            { text: 'Shop owners say deliveries are now harder.', note: { ar: 'اعتراض.', en: 'An objection.' } },
            { text: 'Air quality improved, although the change is small so far.', note: { ar: 'نتيجة مع تحفظ.', en: 'A result with a reservation.' } },
        ],
        exercises: [
            { id: 'b2-u2-l2-e1', kind: 'reading', prompt: 'Read the article and answer.', passage: 'A year without cars in the old centre. Last spring the city closed eleven streets in the old centre to private cars, keeping them open for buses, bicycles and deliveries before ten in the morning. A year later, traffic inside the closed area has fallen by 30 per cent, and the air is measurably cleaner. Not everyone is pleased. Some shop owners say that customers who used to park outside now go to the mall instead, and that morning deliveries arrive late because the vans wait for the ten o’clock gate. The city has answered by adding two bus lines and a loading bay on each street. It is too early to call the scheme a success, but the streets are quieter and the buses are fuller, and that was the aim.', options: ['The scheme is working but has real problems to solve.', 'The scheme failed completely.', 'Nobody objected to the scheme.', 'Traffic rose after the streets closed.'], answer: 0, explanation: { ar: 'الكاتب بيقول إنه بدري، بس الهدف اتحقق.', en: 'The writer says it is early, but the aim is met.' } },
            { id: 'b2-u2-l2-e2', kind: 'fill', prompt: 'From the article: traffic inside the closed area fell by ___ per cent.', accepted: ['30', 'thirty'], explanation: { ar: 'الرقم مكتوب.', en: 'The number is in the text.' } },
            { id: 'b2-u2-l2-e3', kind: 'trueFalse', prompt: 'Deliveries are allowed in the closed streets before ten in the morning.', answer: true, explanation: { ar: 'مكتوب for deliveries before ten.', en: 'The text allows deliveries before ten.' } },
            { id: 'b2-u2-l2-e4', kind: 'choice', prompt: 'What do shop owners complain about?', options: ['Customers go elsewhere and deliveries arrive late.', 'The buses are too full.', 'The air is dirty.', 'The streets are too quiet.'], answer: 0, explanation: { ar: 'شكوتين: العملاء والتوصيل.', en: 'Two complaints: customers and deliveries.' } },
            { id: 'b2-u2-l2-e5', kind: 'choice', prompt: 'What did the city do about the complaints?', options: ['Added bus lines and loading bays.', 'Reopened the streets.', 'Cancelled the scheme.', 'Charged the shop owners.'], answer: 0, explanation: { ar: 'الحل: خطين أتوبيس ومنطقة تحميل.', en: 'The answer was two bus lines and loading bays.' } },
            { id: 'b2-u2-l2-e6', kind: 'match', prompt: 'Match each phrase with its role in the article.', pairs: [{ left: 'A year later', right: 'marks the result' }, { left: 'Not everyone is pleased', right: 'introduces the objection' }, { left: 'It is too early to call', right: 'keeps the judgement cautious' }], explanation: { ar: 'كل عبارة بتحرك الحجة خطوة.', en: 'Each phrase moves the argument one step.' } },
        ],
        feedback: {
            ar: 'المقال المحترم بيقول النتيجة والاعتراض. لو مقال مفيهوش اعتراض، خد بالك منه.',
            en: 'A fair article gives the result and the objection. An article with no objection deserves your suspicion.',
        },
    },
    {
        id: 'b2-u2-l3',
        level: 'B2',
        unitId: 'b2-u2',
        order: 3,
        title: { ar: 'مهمة كلام: نقاش عن المدينة', en: 'Speaking task: a city discussion' },
        skill: 'speaking',
        minutes: 20,
        difficulty: 3,
        objectives: [
            { ar: 'تعرض رأيك وتدعمه بدليل.', en: 'Present an opinion and support it with evidence.' },
            { ar: 'تعترف بالرأي التاني وترد عليه.', en: 'Acknowledge the other view and answer it.' },
            { ar: 'تحكم على محاولتك بقايمة.', en: 'Judge your attempt against a checklist.' },
        ],
        explanation: {
            ar: [
                'المهمة: دقيقتين عن قرار مدينة تغلق فيه الشوارع على العربيات. قول رأيك، دليلك، والاعتراض، وردك عليه.',
                'الهيكل اللي بيشتغل: I think… because… / Some people say… however… / So my position is…',
                'التطبيق مش بيصحح الكلام. سجّل، اسمع مرة، وقيس محاولتك بالقايمة.',
            ],
            en: [
                'The task: two minutes on a city closing its streets to cars. Give your view, your evidence, the objection, and your answer to it.',
                'The structure that works: I think… because… / Some people say… however… / So my position is…',
                'The app does not mark your speaking. Record, listen once, and measure your attempt against the checklist.',
            ],
        },
        examples: [
            { text: 'I think closing the centre is right, because the air is cleaner.', note: { ar: 'رأي + دليل.', en: 'Opinion plus evidence.' } },
            { text: 'Some people say shops will lose customers; however, the buses are fuller.', note: { ar: 'اعتراض + رد.', en: 'Objection plus answer.' } },
            { text: 'So my position is a mixed street: cars in the morning only.', note: { ar: 'موقف نهائي.', en: 'A settled position.' } },
        ],
        exercises: [],
        selfAssessment: {
            task: {
                ar: 'اتكلم دقيقتين: هل المدينة تعمل صح لما تقفل الشوارع على العربيات؟ رأيك، دليلك، الاعتراض، وردك.',
                en: 'Speak for two minutes: is a city right to close its streets to cars? Your view, your evidence, the objection, and your answer.',
            },
            modelAnswer:
                'I think closing the old centre to private cars is the right decision, because the streets are narrow and the air was getting worse every year. In the first year traffic inside the closed area fell by thirty per cent, and the buses are fuller, which means people did not simply stay at home. Some people say the shops lose customers, and I understand that, because a customer who used to park outside now drives to a mall. However, the city can answer that with loading bays and better buses, and it already started. So my position is not that cars should be banned everywhere. My position is that the centre should be for people first, with clear delivery hours and a bus that actually arrives.', 
            checklist: [
                { ar: 'قلت رأيك في أول جملتين؟', en: 'Did you state your view in the first two sentences?' },
                { ar: 'دعمت رأيك بدليل أو رقم؟', en: 'Did you support it with evidence or a number?' },
                { ar: 'ذكرت الاعتراض بكلمات زي Some people say؟', en: 'Did you name the objection with words like Some people say?' },
                { ar: 'رديت على الاعتراض، مش تجاهلته؟', en: 'Did you answer the objection instead of ignoring it?' },
                { ar: 'ختمت بموقف واضح ومحدد؟', en: 'Did you close with a clear, specific position?' },
                { ar: 'الكلام مفهوم من أول مرة؟', en: 'Was it understandable the first time?' },
            ],
        },
        feedback: {
            ar: 'النقاش القوي بيعترف بالاعتراض قبل ما يرد عليه. جرّب تقول رأي الطرف التاني بصوتك.',
            en: 'A strong discussion admits the objection before answering it. Try saying the other side out loud.',
        },
    },
];
