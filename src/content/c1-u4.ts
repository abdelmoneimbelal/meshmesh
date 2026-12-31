/** C1, unit 4 — policy and environment: reported passives, a policy brief, a policy pitch. */
import type { Lesson } from './types';

export const C1_U4_LESSONS: Lesson[] = [
    {
        id: 'c1-u4-l1',
        level: 'C1',
        unitId: 'c1-u4',
        order: 1,
        title: { ar: 'النقل غير المباشر: it is said that', en: 'Reported passives' },
        skill: 'grammar',
        minutes: 20,
        difficulty: 4,
        objectives: [
            { ar: 'تنقل رأي جماعة من غير ما تتبناه.', en: 'Report a view without adopting it.' },
            { ar: 'تستخدم is believed to وis said to.', en: 'Use is believed to and is said to.' },
            { ar: 'تعترف بنقطة وترد عليها بـwhile وalbeit.', en: 'Concede a point with while and albeit.' },
        ],
        explanation: {
            ar: [
                'لما تنقل كلام ناس من غير ما تقول مين: It is said that the plan will cost too much. أو The plan is said to cost too much.',
                'الفايدة إنك بتتكلم بحياد: إنت مش بتقول إن الكلام صح، إنت بتنقله.',
                'التنازل: While the cost is high, the benefits are long-term. وalbeit بتيجي قبل صفة: a useful, albeit expensive, plan.',
            ],
            en: [
                'To report a view without naming who holds it: It is said that the plan will cost too much, or The plan is said to cost too much.',
                'The value is neutrality: you are not claiming it is true, you are reporting it.',
                'Concession: While the cost is high, the benefits are long-term. Albeit comes before an adjective: a useful, albeit expensive, plan.',
            ],
        },
        examples: [
            { text: 'The scheme is believed to be under review.', note: { ar: 'نقل بحياد.', en: 'Neutral reporting.' } },
            { text: 'It is said that the road will close for a year.', note: { ar: 'من غير ما تسمي مصدر.', en: 'Without naming a source.' } },
            { text: 'The plan is useful, albeit expensive.', note: { ar: 'albeit قبل صفة.', en: 'Albeit before an adjective.' } },
        ],
        exercises: [
            { id: 'c1-u4-l1-e1', kind: 'choice', prompt: 'Which sentence reports a view without adopting it?', options: ['The scheme is said to be under review.', 'The scheme is under review.', 'I think the scheme is under review.', 'The scheme must be under review.'], answer: 0, explanation: { ar: 'is said to بتنقل من غير ما تتبنى.', en: 'Is said to reports without adopting.' } },
            { id: 'c1-u4-l1-e2', kind: 'fill', prompt: 'Rewrite: People believe the bridge is unsafe. → The bridge is ___ to be unsafe.', accepted: ['believed'], explanation: { ar: 'is believed to.', en: 'Is believed to.' } },
            { id: 'c1-u4-l1-e3', kind: 'order', prompt: 'Put the words in order.', words: ['It', 'is', 'said', 'that', 'the', 'road', 'will', 'close'], answer: 'It is said that the road will close', explanation: { ar: 'it is said that + جملة.', en: 'It is said that plus a clause.' } },
            { id: 'c1-u4-l1-e4', kind: 'correction', prompt: 'Choose the correct sentence.', options: ['The plan is useful, albeit expensive.', 'The plan is useful, albeit it is expensive.', 'The plan is useful, albeit expensive it is.', 'The plan albeit useful is expensive.'], answer: 0, explanation: { ar: 'albeit قبل الصفة مباشرة.', en: 'Albeit goes directly before the adjective.' } },
            { id: 'c1-u4-l1-e5', kind: 'choice', prompt: 'Which sentence concedes a point before answering it?', options: ['While the cost is high, the benefits are long-term.', 'The cost is high, so the benefits are long-term.', 'The cost is high because the benefits are long-term.', 'The benefits are long-term.'], answer: 0, explanation: { ar: 'While = تنازل.', en: 'While opens a concession.' } },
            { id: 'c1-u4-l1-e6', kind: 'fill', prompt: 'Complete: The scheme ___ believed to be under review.', accepted: ['is'], explanation: { ar: 'المفرد بياخد is.', en: 'A singular subject takes is.' } },
            { id: 'c1-u4-l1-e7', kind: 'trueFalse', prompt: 'Reported passives are useful when you do not want to name a source.', answer: true, explanation: { ar: 'دي فايدتهم الأساسية.', en: 'That is their main use.' } },
        ],
        feedback: {
            ar: 'في السياسة العامة، النقل غير المباشر بيحميك من تهمة التبني، بس لو الكلام مش مؤكد قول كده صريح.',
            en: 'In policy writing, reported passives keep you from owning a claim, but say plainly when it is unconfirmed.',
        },
    },
    {
        id: 'c1-u4-l2',
        level: 'C1',
        unitId: 'c1-u4',
        order: 2,
        title: { ar: 'قراءة: ورقة سياسات', en: 'Reading: a policy brief' },
        skill: 'reading',
        minutes: 20,
        difficulty: 4,
        objectives: [
            { ar: 'تقرا ورقة سياسات وتلقط توصيتها.', en: 'Read a policy brief and find its recommendation.' },
            { ar: 'تفهم المقايضة بين التكلفة والفايدة.', en: 'Understand the trade-off between cost and benefit.' },
            { ar: 'تلقط الرقم اللي بيدعم التوصية.', en: 'Find the number behind the recommendation.' },
        ],
        explanation: {
            ar: [
                'ورقة السياسات بتبدأ بالمشكلة، وبتنتهي بتوصية واحدة واضحة. لو في أكتر من توصية، دي ورقة ضعيفة.',
                'المقايضة بتتكتب بـwhile أو although: الفايدة هنا، والتكلفة هناك. الورقة المحترمة بتقول الاتنين.',
                'الأرقام في الورقة بتتحول لمقاييس: cost per journey، years to repay. اقرا الوحدة مش الرقم بس.',
            ],
            en: [
                'A policy brief opens with the problem and ends with one clear recommendation. More than one recommendation is a weak brief.',
                'The trade-off is written with while or although: the benefit here, the cost there. A fair brief states both.',
                'Figures become measures: cost per journey, years to repay. Read the unit, not only the number.',
            ],
        },
        examples: [
            { text: 'We recommend one change: a night bus on two corridors.', note: { ar: 'توصية واحدة.', en: 'One recommendation.' } },
            { text: 'While the cost is high, the payback is under five years.', note: { ar: 'مقايضة.', en: 'A trade-off.' } },
            { text: 'The cost per journey falls as frequency rises.', note: { ar: 'مقياس بوحدة.', en: 'A measure with a unit.' } },
        ],
        exercises: [
            { id: 'c1-u4-l2-e1', kind: 'reading', prompt: 'Read the brief and answer.', passage: 'Brief: night transport. Problem. Two thirds of the city’s cleaners, nurses and kitchen staff finish work after eleven, when the last bus has gone. The cost of a taxi home is, on average, a fifth of a night’s pay. Recommendation. We recommend one change: a night bus on the two corridors where night work is concentrated, running every thirty minutes until four. Cost. The service is estimated at 1.8 million a year and is expected to carry 400,000 journeys, at about 4.5 per journey against a taxi fare of 60. While the cost is significant, the payback appears within five years once the saving in late-night taxi subsidies is counted. We do not recommend a city-wide night network, which would cost four times as much for a smaller share of workers.', options: ['One night bus on two corridors, because the need is concentrated.', 'A city-wide night network.', 'No change, because the cost is too high.', 'Free taxis for night workers.'], answer: 0, explanation: { ar: 'توصية واحدة: خطين.', en: 'One recommendation: two corridors.' } },
            { id: 'c1-u4-l2-e2', kind: 'fill', prompt: 'From the brief: the bus is expected to run every ___ minutes until four.', accepted: ['thirty', '30'], explanation: { ar: 'الرقم في التوصية.', en: 'The figure is in the recommendation.' } },
            { id: 'c1-u4-l2-e3', kind: 'trueFalse', prompt: 'The brief recommends a city-wide night network.', answer: false, explanation: { ar: 'قالت صريح إنها مش بتوصي بكده.', en: 'The brief says plainly it does not recommend that.' } },
            { id: 'c1-u4-l2-e4', kind: 'choice', prompt: 'What makes the cost figure meaningful?', options: ['It is given per journey next to the taxi fare', 'It is a big number', 'It comes from the city', 'It is annual'], answer: 0, explanation: { ar: 'المقارنة بالتكسي هي اللي بتديه معنى.', en: 'The comparison with the taxi fare is what gives it meaning.' } },
            { id: 'c1-u4-l2-e5', kind: 'choice', prompt: 'Which sentence states the trade-off?', options: ['While the cost is significant, the payback appears within five years.', 'The service is estimated at 1.8 million a year.', 'Two thirds of staff finish after eleven.', 'We recommend one change.'], answer: 0, explanation: { ar: 'While بتقدم التكلفة والفايدة.', en: 'While sets cost against benefit.' } },
            { id: 'c1-u4-l2-e6', kind: 'match', prompt: 'Match each part of the brief with its job.', pairs: [{ left: 'Two thirds of staff', right: 'states the problem' }, { left: 'We recommend one change', right: 'gives the recommendation' }, { left: '1.8 million a year', right: 'gives the cost' }, { left: 'payback within five years', right: 'gives the return' }], explanation: { ar: 'الورقة مبينة من أربع حركات.', en: 'The brief has four moves.' } },
        ],
        feedback: {
            ar: 'التوصية من غير رقم تبقى رأي، والرقم من غير وحدة يبقى ضوضاء. الاتنين مع بعض = ورقة سياسات.',
            en: 'A recommendation without a number is an opinion; a number without a unit is noise. Both together make a brief.',
        },
    },
    {
        id: 'c1-u4-l3',
        level: 'C1',
        unitId: 'c1-u4',
        order: 3,
        title: { ar: 'مهمة كلام: عرض سياسة', en: 'Speaking task: a policy pitch' },
        skill: 'speaking',
        minutes: 20,
        difficulty: 4,
        objectives: [
            { ar: 'تعرض قرار سياسة في دقيقتين.', en: 'Pitch a policy decision in two minutes.' },
            { ar: 'تذكر التكلفة والفايدة بصراحة.', en: 'State the cost and the benefit plainly.' },
            { ar: 'تحكم على محاولتك بقايمة.', en: 'Judge your attempt against a checklist.' },
        ],
        explanation: {
            ar: [
                'المهمة: دقيقتين تعرض توصية واحدة على مجلس مدينة، مع التكلفة والفايدة والاعتراض.',
                'الهيكل: المشكلة برقم، التوصية، التكلفة، الفايدة، والاعتراض اللي متوقع وردك.',
                'التطبيق مش بيصحح الكلام. سجّل، اسمع مرة، وقيس محاولتك بالقايمة.',
            ],
            en: [
                'The task: two minutes pitching one recommendation to a city council, with cost, benefit and the objection.',
                'The structure: the problem with a number, the recommendation, the cost, the benefit, the expected objection and your answer.',
                'The app does not mark your speaking. Record, listen once, and measure your attempt against the checklist.',
            ],
        },
        examples: [
            { text: 'Two thirds of night workers finish after the last bus.', note: { ar: 'المشكلة برقم.', en: 'The problem with a number.' } },
            { text: 'We recommend one line, not a network.', note: { ar: 'توصية محددة.', en: 'A specific recommendation.' } },
            { text: 'It costs 1.8 million a year, and it pays back in five.', note: { ar: 'تكلفة وفايدة.', en: 'Cost and return.' } },
        ],
        exercises: [],
        selfAssessment: {
            task: {
                ar: 'اتكلم دقيقتين: اعرض توصية واحدة على مجلس المدينة عن مواصلات الليل. المشكلة، التوصية، التكلفة، الفايدة، والاعتراض وردك.',
                en: 'Speak for two minutes: pitch one recommendation to a city council about night transport. Problem, recommendation, cost, benefit, objection and answer.',
            },
            modelAnswer:
                'Two thirds of the people who clean this city, staff its kitchens and work its hospital wards finish after eleven, when the last bus has gone. A taxi home costs them a fifth of a night’s pay. We recommend one change, not a network: a night bus on the two corridors where night work is concentrated, every thirty minutes until four. It is estimated at 1.8 million a year, and it carries about four hundred thousand journeys, which is roughly four and a half per journey against sixty for a taxi. While that cost is significant, the payback appears within five years once the late-night taxi subsidies are counted, and those subsidies are paid whether the bus runs or not. The objection I expect is that the bus will run empty. It may run empty on one corridor at three in the morning, and that is a cost worth paying for a nurse who has no other way home.',
            checklist: [
                { ar: 'بدأت بالمشكلة وبرقم؟', en: 'Did you open with the problem and a number?' },
                { ar: 'قلت توصية واحدة بس، مش قايمة؟', en: 'Did you give one recommendation, not a list?' },
                { ar: 'ذكرت التكلفة بوحدة (per journey / a year)؟', en: 'Did you give the cost with a unit (per journey, a year)?' },
                { ar: 'ذكرت الفايدة ومدة الاسترداد؟', en: 'Did you give the benefit and the payback?' },
                { ar: 'ذكرت الاعتراض ورديت عليه؟', en: 'Did you name the objection and answer it?' },
                { ar: 'النبرة هادية ومقنعة، من غير مبالغة؟', en: 'Was the tone calm and convincing, without overstatement?' },
            ],
        },
        feedback: {
            ar: 'العرض اللي بيقول التكلفة بصراحة بياخد ثقة أعلى من العرض اللي بيخبيها.',
            en: 'A pitch that states its cost plainly earns more trust than one that hides it.',
        },
    },
];
