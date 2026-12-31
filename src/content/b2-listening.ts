/**
 * B2 listening. One clip per unit, three questions on stated facts, and three
 * exercises on the language the clip uses.
 */
import type { Lesson } from './types';

export const B2_LISTENING_LESSONS: Lesson[] = [
    {
        id: 'b2-u1-l4',
        level: 'B2',
        unitId: 'b2-u1',
        order: 4,
        title: { ar: 'استماع: تغيير في نظام الشغل', en: 'Listening: a change to the working week' },
        skill: 'listening',
        minutes: 18,
        difficulty: 3,
        objectives: [
            { ar: 'تلقط الأيام والقرار من كلام مدير.', en: 'Catch the days and the decision in a manager’s update.' },
            { ar: 'تعرف سبب القرار.', en: 'Find the reason behind the decision.' },
            { ar: 'تفهم طلب صغير جوّه الكلام.', en: 'Follow a small request inside the update.' },
        ],
        explanation: {
            ar: [
                'كلام المدير بيبدأ بالتغيير نفسه: مين فين وامتى. الأيام بتيجي في أول جملتين.',
                'السبب بييجي في الآخر وبصيغة تانية: the survey showed…, and that is the reason.',
                'في طلب صغير في النص: Tuesday mornings are for training، فخليها فاضية من مكالمات العملاء.',
            ],
            en: [
                'A manager’s update opens with the change itself: who, where, when. The days come in the first two sentences.',
                'The reason comes at the end in another form: the survey showed…, and that is the reason.',
                'There is a small request in the middle: Tuesday mornings are for training, so keep them free of client calls.',
            ],
        },
        examples: [
            { text: 'The team will be in the office on Tuesdays and Wednesdays.', note: { ar: 'التغيير.', en: 'The change.' } },
            { text: 'Tuesday mornings are for training.', note: { ar: 'الطلب.', en: 'The request.' } },
            { text: 'That is the reason for the change.', note: { ar: 'السبب.', en: 'The reason.' } },
        ],
        exercises: [
            { id: 'b2-u1-l4-e1', kind: 'listen', prompt: 'Which days will the team be in the office?', audioId: 'b2-lx-01', options: ['Tuesdays and Wednesdays', 'Mondays and Tuesdays', 'Wednesdays and Fridays', 'Every day'], answer: 0, explanation: { ar: 'قال Tuesday وWednesday، والباقي من البيت.', en: 'The clip names Tuesday and Wednesday; the rest is at home.' } },
            { id: 'b2-u1-l4-e2', kind: 'listen', prompt: 'What are Tuesday mornings for?', audioId: 'b2-lx-01', options: ['Training', 'Client calls', 'The weekly report', 'Meetings with new staff'], answer: 0, explanation: { ar: 'قال for training، ومكالمات العملاء تفضل بعيد عنها.', en: 'The clip says training, and asks for client calls to be kept out.' } },
            { id: 'b2-u1-l4-e3', kind: 'listen', prompt: 'What did the March survey show?', audioId: 'b2-lx-01', options: ['New staff learn faster when they sit with someone', 'Staff work better at home', 'Client calls take too long', 'The office is too small'], answer: 0, explanation: { ar: 'السبب: الموظفين الجدد بيتعلموا أسرع وهما قاعدين مع حد.', en: 'The reason given is that new staff learn faster sitting with someone.' } },
            { id: 'b2-u1-l4-e4', kind: 'fill', prompt: 'From the clip: the change starts next ___.', accepted: ['month'], explanation: { ar: 'قال from next month.', en: 'The clip says from next month.' } },
            { id: 'b2-u1-l4-e5', kind: 'choice', prompt: 'Why does the manager give a reason at all?', options: ['To explain a decision the team did not choose', 'To praise the team', 'To announce a new client', 'To change the training room'], answer: 0, explanation: { ar: 'لما القرار مش بإيد الفريق، السبب بيخفف الرفض.', en: 'When a team did not choose a decision, a reason softens it.' } },
            { id: 'b2-u1-l4-e6', kind: 'trueFalse', prompt: 'The team will be at home for three days a week.', answer: true, explanation: { ar: 'يومين في المكتب وتلاتة في البيت.', en: 'Two office days leave three at home.' } },
        ],
        feedback: {
            ar: 'لو سمعت السبب قبل القرار، ارجع للقرار. القرار هو اللي بيتسأل عنه.',
            en: 'If you hear the reason before the decision, go back for the decision. That is what gets asked.',
        },
    },
    {
        id: 'b2-u2-l4',
        level: 'B2',
        unitId: 'b2-u2',
        order: 4,
        title: { ar: 'استماع: نشرة عن الشوارع المقفولة', en: 'Listening: a bulletin on closed streets' },
        skill: 'listening',
        minutes: 18,
        difficulty: 3,
        objectives: [
            { ar: 'تلقط نسبة وموعد من نشرة.', en: 'Catch a percentage and a date from a bulletin.' },
            { ar: 'تفرّق بين كلام المسؤول وكلام أصحاب المحلات.', en: 'Tell the authority’s words from the shop owners’.' },
            { ar: 'تفهم اللي هيتعمل جوه النشرة.', en: 'Follow what will be done next.' },
        ],
        explanation: {
            ar: [
                'النشرة بتقول رقم كبير أول حاجة: نسبة المرور اللي نزلت. الرقم ده بيتسأل عنه كتير.',
                'according to بتقولك المصدر: المسؤول مش المذيع.',
                'في آخر النشرة وعد: loading bay على كل شارع قبل آخر الصيف.',
            ],
            en: [
                'The bulletin leads with the big number: the drop in traffic. That number is what questions ask about.',
                'According to names the source: the authority, not the reader.',
                'The bulletin ends with a promise: a loading bay on each street before the end of the summer.',
            ],
        },
        examples: [
            { text: 'Traffic has fallen by thirty per cent.', note: { ar: 'النسبة.', en: 'The percentage.' } },
            { text: 'According to a spokesperson, two bus lines will be added.', note: { ar: 'المصدر.', en: 'The source.' } },
            { text: 'A loading bay will open on each street.', note: { ar: 'الوعد.', en: 'The promise.' } },
        ],
        exercises: [
            { id: 'b2-u2-l4-e1', kind: 'listen', prompt: 'By how much has traffic fallen inside the closed streets?', audioId: 'b2-lx-02', options: ['Thirty per cent', 'Thirteen per cent', 'Fifty per cent', 'Three per cent'], answer: 0, explanation: { ar: 'قال thirty per cent في أول السنة.', en: 'The clip says thirty per cent in the first year.' } },
            { id: 'b2-u2-l4-e2', kind: 'listen', prompt: 'When will two bus lines be added?', audioId: 'b2-lx-02', options: ['In September', 'In the summer', 'In December', 'Next month'], answer: 0, explanation: { ar: 'الخطين في سبتمبر، وloading bays قبل آخر الصيف.', en: 'The bus lines come in September; the loading bays before the end of summer.' } },
            { id: 'b2-u2-l4-e3', kind: 'listen', prompt: 'What do some shop owners say?', audioId: 'b2-lx-02', options: ['Deliveries still arrive late', 'The streets are too quiet', 'The buses are empty', 'The shops have closed'], answer: 0, explanation: { ar: 'شكوتهم: التوصيل لسه متأخر.', en: 'Their complaint is that deliveries still arrive late.' } },
            { id: 'b2-u2-l4-e4', kind: 'fill', prompt: 'From the bulletin: a loading bay will open on each ___ before the end of the summer.', accepted: ['street'], explanation: { ar: 'قال on each street.', en: 'The clip says on each street.' } },
            { id: 'b2-u2-l4-e5', kind: 'choice', prompt: 'Who gave the figure about the bus lines?', options: ['A spokesperson for the transport authority', 'A shop owner', 'The person reading the news', 'A resident'], answer: 0, explanation: { ar: 'according to a spokesperson، يعني المصدر مسؤول النقل.', en: 'According to a spokesperson means the transport authority is the source.' } },
            { id: 'b2-u2-l4-e6', kind: 'trueFalse', prompt: 'The shop owners’ complaint is ignored in the bulletin.', answer: false, explanation: { ar: 'النشرة ذكرت الشكوى ووعد بحل.', en: 'The bulletin reports the complaint and a promise.' } },
        ],
        feedback: {
            ar: 'في النشرة، الرقم والمصدر أهم من الكلام حواليهم. امسك الاتنين.',
            en: 'In a bulletin the number and the source matter more than the words around them. Hold both.',
        },
    },
    {
        id: 'b2-u3-l4',
        level: 'B2',
        unitId: 'b2-u3',
        order: 4,
        title: { ar: 'استماع: خبر مصنع جديد', en: 'Listening: a report on a new factory' },
        skill: 'listening',
        minutes: 18,
        difficulty: 3,
        objectives: [
            { ar: 'تلقط موعد ورقم من تقرير.', en: 'Catch a date and a number from a report.' },
            { ar: 'تفرّق بين ادعاء الشركة وتأكيد السلطة.', en: 'Tell a company claim from a confirmed fact.' },
            { ar: 'تعرف سؤال السكان.', en: 'Find what the residents asked about.' },
        ],
        explanation: {
            ar: [
                'التقرير بيبدأ بالخبر والموعد: المصنع هيفتح في إبريل.',
                'claims كلمة مهمة: معناها الشركة بتقول، ومش متأكد. بعدها على طول says the figure has not been confirmed.',
                'سؤال السكان في آخر جملة، وهو مش سؤال عن الفلوس، سؤال عن المرور.',
            ],
            en: [
                'The report opens with the news and its date: the factory opens in April.',
                'Claims is the key word: the company says it, and it is not confirmed. It is followed at once by the figure not being confirmed.',
                'The residents’ question closes the report, and it is about traffic, not money.',
            ],
        },
        examples: [
            { text: 'The company claims the factory will employ four hundred people.', note: { ar: 'ادعاء.', en: 'A claim.' } },
            { text: 'The figure has not been confirmed.', note: { ar: 'مش مؤكد.', en: 'Not confirmed.' } },
            { text: 'Residents asked about the traffic.', note: { ar: 'سؤال السكان.', en: 'The residents’ question.' } },
        ],
        exercises: [
            { id: 'b2-u3-l4-e1', kind: 'listen', prompt: 'When will the factory open?', audioId: 'b2-lx-03', options: ['In April', 'In December', 'In August', 'Next week'], answer: 0, explanation: { ar: 'الفتح في إبريل، والبناء خلص في ديسمبر.', en: 'It opens in April; the building work finished in December.' } },
            { id: 'b2-u3-l4-e2', kind: 'listen', prompt: 'How many people does the company say it will employ?', audioId: 'b2-lx-03', options: ['Four hundred', 'Forty', 'Four thousand', 'Fourteen'], answer: 0, explanation: { ar: 'الرقم أربعمية، بس الشركة اللي بتقوله.', en: 'Four hundred, and it is the company’s figure.' } },
            { id: 'b2-u3-l4-e3', kind: 'listen', prompt: 'What did the residents ask about?', audioId: 'b2-lx-03', options: ['The traffic', 'The pay', 'The opening date', 'The building work'], answer: 0, explanation: { ar: 'سألوا عن المرور اللي المكان الجديد هيجيبه.', en: 'They asked about the traffic the new site will bring.' } },
            { id: 'b2-u3-l4-e4', kind: 'fill', prompt: 'From the report: the building work was finished in ___.', accepted: ['december'], explanation: { ar: 'قال finished in December.', en: 'The clip says December.' } },
            { id: 'b2-u3-l4-e5', kind: 'choice', prompt: 'Which part of the report is not confirmed?', options: ['The number of jobs', 'The opening month', 'The end of the building work', 'The district'], answer: 0, explanation: { ar: 'عدد الوظايف ادعاء الشركة، والسلطة مشأكدته.', en: 'The jobs figure is the company’s claim, not confirmed.' } },
            { id: 'b2-u3-l4-e6', kind: 'trueFalse', prompt: 'The local authority confirmed the number of jobs.', answer: false, explanation: { ar: 'قال has not been confirmed by the local authority.', en: 'The clip says it was not confirmed by the authority.' } },
        ],
        feedback: {
            ar: 'كل مرة تسمع claims أو according to، اعرف إن اللي بعدها مش حقيقة مؤكدة.',
            en: 'Every time you hear claims or according to, what follows is not a confirmed fact.',
        },
    },
    {
        id: 'b2-u4-l4',
        level: 'B2',
        unitId: 'b2-u4',
        order: 4,
        title: { ar: 'استماع: رأي في السوشيال ميديا', en: 'Listening: an opinion on social media' },
        skill: 'listening',
        minutes: 18,
        difficulty: 4,
        objectives: [
            { ar: 'تلقط موقف المتكلم من أول جملتين.', en: 'Catch the speaker’s position in the first two sentences.' },
            { ar: 'تفهم المثال اللي بيستخدمه.', en: 'Follow the example the speaker uses.' },
            { ar: 'تفصل الموقف النهائي عن المقدمة.', en: 'Separate the closing position from the opening.' },
        ],
        explanation: {
            ar: [
                'المتكلم بيبدأ بـI do not think، يعني بيرفض فكرة شائعة. ده موقفه.',
                'المثال بتاعه أخوه في بلد تانية، وبيشوفه كل أسبوع. المثال بيدعم الموقف مش بيغيره.',
                'الخلاصة في آخر جملتين: الأداة مش المشكلة، طريقة استخدامنا هي المشكلة. دي أهم جملة في التسجيل.',
            ],
            en: [
                'The speaker opens with I do not think, refusing a common view. That is the position.',
                'The example is a brother in another country, seen every week. The example supports the position; it does not change it.',
                'The conclusion is in the last two sentences: the tool is not the problem, the way we use it is. That is the key line.',
            ],
        },
        examples: [
            { text: 'I do not think social media pushed people apart.', note: { ar: 'الموقف.', en: 'The position.' } },
            { text: 'My brother lives in another country, and I see his face every week.', note: { ar: 'المثال.', en: 'The example.' } },
            { text: 'The tool is not the problem; the way we hold it is.', note: { ar: 'الخلاصة.', en: 'The conclusion.' } },
        ],
        exercises: [
            { id: 'b2-u4-l4-e1', kind: 'listen', prompt: 'What is the speaker’s position?', audioId: 'b2-lx-04', options: ['Social media did not push people apart', 'Social media should be closed', 'Social media is only for families', 'Social media pushed people apart'], answer: 0, explanation: { ar: 'قال I do not think… pushed people apart.', en: 'The clip refuses the idea that it pushed people apart.' } },
            { id: 'b2-u4-l4-e2', kind: 'listen', prompt: 'Where does the speaker’s brother live?', audioId: 'b2-lx-04', options: ['In another country', 'In the same street', 'In another city nearby', 'Abroad for one year'], answer: 0, explanation: { ar: 'قال in another country.', en: 'The clip says another country.' } },
            { id: 'b2-u4-l4-e3', kind: 'listen', prompt: 'What is the speaker’s conclusion?', audioId: 'b2-lx-04', options: ['The tool is fine; the way we use it is the problem', 'The tool is the problem', 'Families should not use it', 'It was better twenty years ago'], answer: 0, explanation: { ar: 'الخلاصة: الأداة مش المشكلة.', en: 'The conclusion puts the problem on use, not the tool.' } },
            { id: 'b2-u4-l4-e4', kind: 'fill', prompt: 'From the clip: a family can sit in one room and speak to ___.', accepted: ['nobody'], explanation: { ar: 'قال speak to nobody.', en: 'The clip says speak to nobody.' } },
            { id: 'b2-u4-l4-e5', kind: 'choice', prompt: 'How does the speaker support the position?', options: ['With one personal example', 'With a survey', 'With a number from a study', 'With a quotation from a manager'], answer: 0, explanation: { ar: 'مثال شخصي واحد، مفيش أرقام.', en: 'One personal example, with no figures.' } },
            { id: 'b2-u4-l4-e6', kind: 'trueFalse', prompt: 'The speaker admits that the tool can be used badly.', answer: true, explanation: { ar: 'قال what I do think is that we use it badly.', en: 'The clip says we use it badly.' } },
        ],
        feedback: {
            ar: 'الموقف مش دايماً في آخر جملة. هنا بدأ بيه وختم بيه، والمثال في النص.',
            en: 'The position is not always last. Here it opens and closes the clip, with the example in the middle.',
        },
    },
];
