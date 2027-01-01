/** C1, unit 1 — argument and academic writing: nominalisation, hedging, an abstract, an argument paragraph. */
import type { Lesson } from './types';

export const C1_U1_LESSONS: Lesson[] = [
    {
        id: 'c1-u1-l1',
        level: 'C1',
        unitId: 'c1-u1',
        order: 1,
        title: { ar: 'الاسمية والتحفظ في الكلام الأكاديمي', en: 'Nominalisation and hedging' },
        skill: 'grammar',
        minutes: 20,
        difficulty: 4,
        objectives: [
            { ar: 'تحول الفعل لاسم عشان الجملة تبقى أكاديمية.', en: 'Turn a verb into a noun so the sentence reads academically.' },
            { ar: 'تخفف الحكم بـmay وtends to.', en: 'Soften a claim with may and tends to.' },
            { ar: 'تعرف إمتى الاسمية بتخنق الجملة.', en: 'Know when nominalisation suffocates a sentence.' },
        ],
        explanation: {
            ar: [
                'في الكتابة الأكاديمية بنحوّل الفعل لاسم: prices rose ← the rise in prices. الجملة بتبقى أهدى وأكتر رسمية.',
                'التحفظ (hedging) معناه إنك متدعيش اليقين: may، tends to، appears to، is likely to. ده مش ضعف، ده دقة.',
                'خد بالك: لو حوّلت كل حاجة لاسم، الجملة بتفقد الفاعل ومحدش يعرف مين عمل إيه. سيب فعل واحد واضح على الأقل.',
            ],
            en: [
                'Academic writing turns verbs into nouns: prices rose becomes the rise in prices. The sentence becomes calmer and more formal.',
                'Hedging means not claiming certainty: may, tends to, appears to, is likely to. That is precision, not weakness.',
                'Careful: if everything becomes a noun, the sentence loses its doer. Keep at least one clear verb.',
            ],
        },
        examples: [
            { text: 'The rise in prices affected small shops first.', note: { ar: 'اسم بدل فعل.', en: 'A noun instead of a verb.' } },
            { text: 'The data suggest that the effect may be temporary.', note: { ar: 'تحفظ.', en: 'Hedging.' } },
            { text: 'The committee decided to delay the plan.', note: { ar: 'فعل واضح، مفيش اسمية زايدة.', en: 'One clear verb, no extra nouns.' } },
        ],
        exercises: [
            { id: 'c1-u1-l1-e1', kind: 'choice', prompt: 'Which version is the nominalised one?', options: ['The rise in prices affected small shops.', 'Prices rose and small shops were affected.', 'Prices are rising now.', 'Small shops were affected by prices.'], answer: 0, explanation: { ar: 'the rise اسم، وrose فعل.', en: 'The rise is a noun; rose is a verb.' } },
            { id: 'c1-u1-l1-e2', kind: 'fill', prompt: 'Nominalise it: The city expanded quickly. → The rapid ___ of the city changed the roads.', accepted: ['expansion'], explanation: { ar: 'expand ← expansion.', en: 'Expand becomes expansion.' } },
            { id: 'c1-u1-l1-e3', kind: 'choice', prompt: 'Which sentence is properly hedged?', options: ['The results may not apply to larger groups.', 'The results do not apply to larger groups.', 'The results never apply to larger groups.', 'The results prove everything.'], answer: 0, explanation: { ar: 'may بتخفف الحكم.', en: 'May softens the claim.' } },
            { id: 'c1-u1-l1-e4', kind: 'correction', prompt: 'Choose the sentence that keeps a clear doer.', options: ['The implementation of the reduction of costs was undertaken by the committee.', 'The committee reduced costs.', 'The undertaking of the committee was a reduction.', 'The reduction was of the committee undertaking.'], answer: 1, explanation: { ar: 'الاسمية الزايدة خنقت الجملة، والفعل الواضح أنقذها.', en: 'Too many nouns suffocate the sentence; one clear verb saves it.' } },
            { id: 'c1-u1-l1-e5', kind: 'order', prompt: 'Put the words in order.', words: ['The', 'data', 'suggest', 'that', 'the', 'effect', 'may', 'be', 'temporary'], answer: 'The data suggest that the effect may be temporary', explanation: { ar: 'suggest + may = حكم متحفظ.', en: 'Suggest plus may is a hedged claim.' } },
            { id: 'c1-u1-l1-e6', kind: 'choice', prompt: 'Which verb is the most cautious?', options: ['appears to', 'proves', 'shows beyond doubt', 'guarantees'], answer: 0, explanation: { ar: 'appears to أهدى الأفعال.', en: 'Appears to is the most cautious of these.' } },
            { id: 'c1-u1-l1-e7', kind: 'trueFalse', prompt: 'Hedging makes a claim weaker than the evidence supports.', answer: false, explanation: { ar: 'التحفظ بيمنعك تقول أكتر من اللي الدليل بيسمح بيه.', en: 'Hedging keeps the claim inside what the evidence supports.' } },
        ],
        feedback: {
            ar: 'الاسمية بتعمل نبرة، والتحفظ بيعمل مصداقية. الاتنين أدوات، مش عادة تكتب بيها كل جملة.',
            en: 'Nominalisation sets the tone; hedging buys credibility. Both are tools, not a habit for every sentence.',
        },
    },
    {
        id: 'c1-u1-l2',
        level: 'C1',
        unitId: 'c1-u1',
        order: 2,
        title: { ar: 'قراءة: ملخص بحثي', en: 'Reading: a research abstract' },
        skill: 'reading',
        minutes: 20,
        difficulty: 4,
        objectives: [
            { ar: 'تقرا ملخص بحث وتعرف السؤال والنتيجة.', en: 'Read an abstract and find the question and the result.' },
            { ar: 'تفرّق بين النتيجة والتحفظ اللي حواليها.', en: 'Tell the result from the hedge around it.' },
            { ar: 'تعرف حدود الدراسة.', en: 'Find the limits of the study.' },
        ],
        explanation: {
            ar: [
                'الملخص البحثي أربع حركات: المشكلة، الطريقة، النتيجة، الحدود. لو لقيت الأربعة، فهمت الملخص كله.',
                'الحدود بتتكتب بكلمات زي however، limited to، the sample was small. دي أهم حتة في الملخص لأنها بتقولك امتى النتيجة تنفع.',
                'النتيجة من غير حدود بتتحول لدعاية. البحث المحترم بيقول حدوده.',
            ],
            en: [
                'An abstract moves in four steps: problem, method, result, limits. Find the four and you have the abstract.',
                'Limits are marked with however, limited to, the sample was small. That is the most useful part, because it tells you when the result holds.',
                'A result without limits turns into advertising. Good research states its limits.',
            ],
        },
        examples: [
            { text: 'The study followed 120 commuters for six months.', note: { ar: 'الطريقة.', en: 'The method.' } },
            { text: 'Participants reported shorter journeys, although the sample was small.', note: { ar: 'النتيجة مع حدود.', en: 'A result with its limit.' } },
            { text: 'The findings may not extend to rural areas.', note: { ar: 'حدود صريحة.', en: 'An explicit limit.' } },
        ],
        exercises: [
            { id: 'c1-u1-l2-e1', kind: 'reading', prompt: 'Read the abstract and answer.', passage: 'Abstract. This study examines whether a new bus lane reduces journey times for commuters in a mid-sized city. Data were collected from 120 commuters over six months, using travel diaries and automatic counters. Journey times fell by an average of eleven minutes, although the reduction was smaller during school holidays. The findings may not extend to rural routes, where buses run less often, and the sample was limited to one corridor. We conclude that a dedicated lane can reduce journey times, provided that bus frequency is maintained.', options: ['A dedicated bus lane can shorten journeys if the buses stay frequent.', 'Bus lanes never help.', 'The study covered the whole country.', 'Journey times rose during the study.'], answer: 0, explanation: { ar: 'الخلاصة بشرط: provided that bus frequency is maintained.', en: 'The conclusion carries a condition about frequency.' } },
            { id: 'c1-u1-l2-e2', kind: 'fill', prompt: 'From the abstract: journey times fell by an average of ___ minutes.', accepted: ['eleven', '11'], explanation: { ar: 'الرقم مكتوب صريح.', en: 'The figure is stated outright.' } },
            { id: 'c1-u1-l2-e3', kind: 'trueFalse', prompt: 'The study says its findings apply to rural routes.', answer: false, explanation: { ar: 'قالت إنها قد لا تمتد للمناطق الريفية.', en: 'It says they may not extend to rural routes.' } },
            { id: 'c1-u1-l2-e4', kind: 'choice', prompt: 'Which sentence states a limit of the study?', options: ['The sample was limited to one corridor.', 'Journey times fell by eleven minutes.', 'Data came from travel diaries.', 'The study lasted six months.'], answer: 0, explanation: { ar: 'الحدود مكتوبة بكلمة limited.', en: 'The limit is marked by limited.' } },
            { id: 'c1-u1-l2-e5', kind: 'match', prompt: 'Match each part of the abstract with its job.', pairs: [{ left: 'This study examines', right: 'states the question' }, { left: 'Data were collected', right: 'describes the method' }, { left: 'Journey times fell', right: 'gives the result' }, { left: 'may not extend', right: 'sets a limit' }], explanation: { ar: 'أربع حركات في الملخص.', en: 'The four moves of an abstract.' } },
            { id: 'c1-u1-l2-e6', kind: 'choice', prompt: 'Why does the abstract mention school holidays?', options: ['To show the result is not uniform', 'To praise the schools', 'To explain the method', 'To give the sample size'], answer: 0, explanation: { ar: 'الاستثناء بيبين إن النتيجة مش واحدة في كل وقت.', en: 'The exception shows the result is not uniform.' } },
        ],
        feedback: {
            ar: 'اقرا الحدود الأول، وبعدين النتيجة. النتيجة من غير حدود بتضللك.',
            en: 'Read the limits first, then the result. A result without limits will mislead you.',
        },
    },
    {
        id: 'c1-u1-l3',
        level: 'C1',
        unitId: 'c1-u1',
        order: 3,
        title: { ar: 'كتابة: فقرة حجة', en: 'Writing: an argument paragraph' },
        skill: 'writing',
        minutes: 25,
        difficulty: 4,
        objectives: [
            { ar: 'تكتب فقرة فيها ادعاء ودليل واعتراض ورد.', en: 'Write a paragraph with a claim, evidence, an objection and a reply.' },
            { ar: 'تستخدم التحفظ بدل المبالغة.', en: 'Use hedging instead of overstatement.' },
            { ar: 'تحكم على فقرتك بقايمة.', en: 'Judge your paragraph against a checklist.' },
        ],
        explanation: {
            ar: [
                'المهمة: اكتب فقرة من 180 لـ220 كلمة عن السؤال: هل تمنع المدن العربيات من وسط البلد؟',
                'الترتيب: ادعاء، دليل برقم، اعتراض حقيقي، رد، وخلاصة بتحفظ (may / tends to).',
                'التطبيق مش بيصحح الكتابة. إنت اللي هتقارن بالقايمة والفقرة النموذجية.',
            ],
            en: [
                'The task: write a 180 to 220 word paragraph on whether cities should ban cars from their centres.',
                'The order: claim, evidence with a number, a real objection, a reply, and a hedged conclusion (may, tends to).',
                'The app does not mark your writing. You compare with the checklist and the model paragraph.',
            ],
        },
        examples: [
            { text: 'There is a case for closing the centre, though not for every city.', note: { ar: 'ادعاء بتحفظ.', en: 'A hedged claim.' } },
            { text: 'A year-long trial in one city cut traffic by thirty per cent.', note: { ar: 'دليل برقم.', en: 'Evidence with a number.' } },
            { text: 'The objection that shops will lose customers deserves an answer.', note: { ar: 'اعتراض بجدية.', en: 'An objection taken seriously.' } },
        ],
        exercises: [],
        selfAssessment: {
            task: {
                ar: 'اكتب فقرة حجة (180–220 كلمة): هل تمنع المدن العربيات من وسط البلد؟ ادعاء، دليل، اعتراض، رد، وخلاصة متحفظة.',
                en: 'Write an argument paragraph (180 to 220 words): should cities ban cars from their centres? Claim, evidence, objection, reply, hedged conclusion.',
            },
            modelAnswer:
                'There is a case for closing the centre of a dense city to private cars, though not for every city. The evidence from one-year trials is consistent: where streets were closed, traffic inside the closed area fell by around a third, and the air became measurably cleaner. The strongest objection is economic rather than environmental. Shop owners in several cities reported losing customers who used to park outside, and a shop that loses a third of its customers does not care that the air is cleaner. That objection deserves an answer rather than a shrug, and the answer that appears to work is practical: loading bays, short walking distances from car parks, and a bus that arrives often enough to be worth waiting for. Where cities added these, the shops that adapted tended to keep their customers. The conclusion, then, is conditional. A car-free centre may improve a city, but it tends to do so only where the alternative is already in place before the cars are removed.',
            checklist: [
                { ar: 'في ادعاء واضح في أول جملتين؟', en: 'Is the claim in the first two sentences?' },
                { ar: 'في دليل برقم أو دراسة، مش رأي بس؟', en: 'Is there evidence with a number or a study, not just opinion?' },
                { ar: 'ذكرت أقوى اعتراض بجدية؟', en: 'Did you state the strongest objection seriously?' },
                { ar: 'رديت على الاعتراض بحل عملي؟', en: 'Did you answer it with a practical solution?' },
                { ar: 'الخلاصة متحفظة (may / tends to) مش مطلقة؟', en: 'Is the conclusion hedged (may, tends to), not absolute?' },
                { ar: 'الفقرة بين 180 و220 كلمة؟', en: 'Is it between 180 and 220 words?' },
            ],
        },
        feedback: {
            ar: 'الحجة بتبان قوية لما تعترف بأقوى اعتراض. لو خصمك يقدر يقول اعتراضك أحسن منك، فقرتك ضعيفة.',
            en: 'An argument looks strong when it states its strongest objection. If your opponent can put your objection better than you did, the paragraph is weak.',
        },
    },
];
