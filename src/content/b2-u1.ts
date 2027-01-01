/** B2, unit 1 — work and communication: the passive, an article, a formal email. */
import type { Lesson } from './types';

export const B2_U1_LESSONS: Lesson[] = [
    {
        id: 'b2-u1-l1',
        level: 'B2',
        unitId: 'b2-u1',
        order: 1,
        title: { ar: 'المبني للمجهول: passive', en: 'The passive voice' },
        skill: 'grammar',
        minutes: 18,
        difficulty: 3,
        objectives: [
            { ar: 'تحول الجملة للمجهول لما الفاعل مش مهم.', en: 'Turn a sentence into the passive when the doer does not matter.' },
            { ar: 'تستخدم passive في الكلام الرسمي والتقارير.', en: 'Use the passive in formal writing and reports.' },
            { ar: 'تعرف امتى تتجنبه.', en: 'Know when to avoid it.' },
        ],
        explanation: {
            ar: [
                'المجهول: be + التصريف التالت. They cancelled the meeting ← The meeting was cancelled.',
                'بنستخدمه لما الفاعل مش معروف أو مش مهم أو واضح: The report was sent yesterday.',
                'لو الفاعل مهم، قوله: The report was sent by the finance team. ولو مش مهم، سيبك منه.',
                'في الرسمي المجهول بيبان محايد: Mistakes were made. لكن في الكلام العادي، الفاعل بيبان أكتر وبيبقى أوضح.',
            ],
            en: [
                'The passive is be + past participle. They cancelled the meeting becomes The meeting was cancelled.',
                'We use it when the doer is unknown, unimportant, or obvious: The report was sent yesterday.',
                'If the doer matters, name it: The report was sent by the finance team. If it does not, leave it out.',
                'In formal writing the passive sounds neutral: Mistakes were made. In everyday speech an active sentence is usually clearer.',
            ],
        },
        examples: [
            { text: 'The invoice was paid on Monday.', note: { ar: 'الفاعل مش مهم.', en: 'The doer does not matter.' } },
            { text: 'The new system will be tested next week.', note: { ar: 'مجهول في المستقبل.', en: 'A future passive.' } },
            { text: 'The team was asked to send a summary.', note: { ar: 'الفاعل المهم هو اللي اتعمل معاه.', en: 'The important element is who received the action.' } },
        ],
        exercises: [
            { id: 'b2-u1-l1-e1', kind: 'choice', prompt: 'Which sentence is passive?', options: ['The invoice was paid on Monday.', 'The finance team paid the invoice.', 'The invoice arrived on Monday.', 'They paid the invoice.'], answer: 0, explanation: { ar: 'was paid = be + تصريف تالت.', en: 'Was paid is be plus a past participle.' } },
            { id: 'b2-u1-l1-e2', kind: 'fill', prompt: 'Make it passive: They cancelled the meeting. → The meeting ___ cancelled.', accepted: ['was'], explanation: { ar: 'الماضي المجهول بـwas/were.', en: 'The past passive takes was or were.' } },
            { id: 'b2-u1-l1-e3', kind: 'correction', prompt: 'Choose the correct passive sentence.', options: ['The report was wrote yesterday.', 'The report was written yesterday.', 'The report was write yesterday.', 'The report written yesterday.'], answer: 1, explanation: { ar: 'التصريف التالت من write هو written.', en: 'The past participle of write is written.' } },
            { id: 'b2-u1-l1-e4', kind: 'order', prompt: 'Put the words in order.', words: ['The', 'new', 'system', 'will', 'be', 'tested', 'next', 'week'], answer: 'The new system will be tested next week', explanation: { ar: 'will be + تصريف تالت.', en: 'Will be plus a past participle.' } },
            { id: 'b2-u1-l1-e5', kind: 'choice', prompt: 'When is the passive the better choice?', options: ['When the doer is unknown or unimportant.', 'When you want a longer sentence.', 'When the doer is the point of the sentence.', 'When you are writing to a friend.'], answer: 0, explanation: { ar: 'المجهول بيركز على اللي حصل مش على مين عمله.', en: 'The passive focuses on what happened, not on who did it.' } },
            { id: 'b2-u1-l1-e6', kind: 'fill', prompt: 'Complete the passive: Mistakes ___ made in the first draft. (past, plural)', accepted: ['were'], explanation: { ar: 'الجمع في الماضي بـwere.', en: 'A plural past passive takes were.' } },
            { id: 'b2-u1-l1-e7', kind: 'trueFalse', prompt: 'In an active sentence the doer is the subject.', answer: true, explanation: { ar: 'الفاعل هو اللي بيعمل الفعل.', en: 'The doer is the subject in an active sentence.' } },
        ],
        feedback: {
            ar: 'المجهول أداة مش عادة. استخدمه لما الفاعل مش مهم، وارجع للفاعل في الكلام العادي.',
            en: 'The passive is a tool, not a habit. Use it when the doer does not matter, and go back to the active in speech.',
        },
    },
    {
        id: 'b2-u1-l2',
        level: 'B2',
        unitId: 'b2-u1',
        order: 2,
        title: { ar: 'قراءة: الشغل عن بعد', en: 'Reading: working from home' },
        skill: 'reading',
        minutes: 18,
        difficulty: 3,
        objectives: [
            { ar: 'تقرا مقال وتلخص حجته.', en: 'Read an article and summarise its argument.' },
            { ar: 'تفصل بين الدليل والرأي.', en: 'Separate evidence from opinion.' },
            { ar: 'تلاحظ الكلمات اللي بتربط الحجة.', en: 'Notice the words that hold an argument together.' },
        ],
        explanation: {
            ar: [
                'المقال في B2 مش بيقول رأي وخلاص، بيقول رأي ويدعمه، وبعدين يعترف بالرأي التاني.',
                'كلمات الحجة: however (لكن)، although (رغم إن)، as a result (نتيجة لكده)، on the other hand (من الناحية التانية).',
                'لما تلاقي however، اعرف إن الكاتب هيلف. اللفة دي هي أهم حاجة في المقال.',
            ],
            en: [
                'A B2 article does not just state a view; it supports it, then acknowledges the other side.',
                'The words that carry the argument: however, although, as a result, on the other hand.',
                'When you see however, expect a turn. That turn is usually the most important part of the article.',
            ],
        },
        examples: [
            { text: 'However, not every job can be done from home.', note: { ar: 'لفة في الحجة.', en: 'A turn in the argument.' } },
            { text: 'As a result, the office is now used for meetings only.', note: { ar: 'نتيجة.', en: 'A result.' } },
            { text: 'Although the team is spread out, it meets every Monday.', note: { ar: 'تنازل ثم استدراك.', en: 'A concession, then a counterpoint.' } },
        ],
        exercises: [
            { id: 'b2-u1-l2-e1', kind: 'reading', prompt: 'Read the article and answer.', passage: 'Five years of the home office. When companies first sent staff home, many managers expected a drop in output. The opposite happened: in a survey of 900 employees, most reported finishing their main tasks faster, mainly because the daily commute disappeared. However, the same survey found that new staff learned far more slowly, because the small questions that used to be answered across a desk were now never asked. As a result, several firms have moved to a mixed week: three days at home, two in the office, with the office days kept for training and meetings. Although no arrangement suits every team, the mixed week is the one that keeps both speed and learning.', options: ['Mixed working weeks keep the speed of home work and the learning of the office.', 'Working from home is bad for everyone.', 'Offices should close completely.', 'New staff learn faster at home.'], answer: 0, explanation: { ar: 'الخلاصة في آخر سطر: الاتنين مع بعض.', en: 'The conclusion is in the last line: both together.' } },
            { id: 'b2-u1-l2-e2', kind: 'trueFalse', prompt: 'The survey found that output dropped when people worked from home.', answer: false, explanation: { ar: 'المقال بيقول The opposite happened.', en: 'The article says the opposite happened.' } },
            { id: 'b2-u1-l2-e3', kind: 'fill', prompt: 'From the article: the survey covered ___ employees.', accepted: ['900', 'nine hundred'], explanation: { ar: 'الرقم في النص.', en: 'The number is in the text.' } },
            { id: 'b2-u1-l2-e4', kind: 'choice', prompt: 'Why did new staff learn more slowly at home?', options: ['The small questions were never asked.', 'They had no computer.', 'The commute was long.', 'They worked too fast.'], answer: 0, explanation: { ar: 'السبب مذكور صريح: small questions.', en: 'The article names the cause: the small questions.' } },
            { id: 'b2-u1-l2-e5', kind: 'choice', prompt: 'Which word introduces the writer’s concession?', options: ['Although', 'As a result', 'Mainly', 'Several'], answer: 0, explanation: { ar: 'Although بتبدأ التنازل.', en: 'Although opens the concession.' } },
            { id: 'b2-u1-l2-e6', kind: 'match', prompt: 'Match each linking word with its job in an argument.', pairs: [{ left: 'however', right: 'introduces the turn' }, { left: 'as a result', right: 'gives the consequence' }, { left: 'although', right: 'concedes a point' }, { left: 'on the other hand', right: 'adds the opposite side' }], explanation: { ar: 'الروابط هي هيكل الحجة.', en: 'The linkers are the structure of the argument.' } },
        ],
        feedback: {
            ar: 'المقال بيتفهم من الروابط. اقرا تاني وبص على however وalthough بس، هتلاقي الحجة ظهرت.',
            en: 'An article is held together by its linkers. Read again looking only at however and although, and the argument appears.',
        },
    },
    {
        id: 'b2-u1-l3',
        level: 'B2',
        unitId: 'b2-u1',
        order: 3,
        title: { ar: 'كتابة: إيميل رسمي عن مشكلة', en: 'Writing: a formal email about a problem' },
        skill: 'writing',
        minutes: 20,
        difficulty: 3,
        objectives: [
            { ar: 'تكتب إيميل رسمي واضح المشكلة والطلب.', en: 'Write a formal email with a clear problem and request.' },
            { ar: 'تستخدم المجهول والنبرة المحايدة.', en: 'Use the passive and a neutral tone.' },
            { ar: 'تحكم على إيميلك بقايمة.', en: 'Judge your email against a checklist.' },
        ],
        explanation: {
            ar: [
                'المهمة: اكتب إيميل رسمي لشركة إنترنت عن انقطاع الخدمة أسبوع، واطلب تعويض.',
                'الرسمي المحترم بيقول الحقائق بالترتيب من غير غضب: I am writing to report… / The service was interrupted on… / I would like to request…',
                'التطبيق مش بيصحح الكتابة. إنت اللي هتقارن بالقايمة والنموذج.',
            ],
            en: [
                'The task: write a formal email to an internet company about a week without service, and ask for compensation.',
                'A formal email gives the facts in order without anger: I am writing to report… / The service was interrupted on… / I would like to request…',
                'The app does not mark your writing. You compare with the checklist and the model.',
            ],
        },
        examples: [
            { text: 'I am writing to report a problem with my internet service.', note: { ar: 'سطر الغرض.', en: 'The purpose line.' } },
            { text: 'The service was interrupted on 3 March and has not returned.', note: { ar: 'مجهول محايد.', en: 'A neutral passive.' } },
            { text: 'I would like to request a refund for the lost week.', note: { ar: 'طلب واضح.', en: 'A clear request.' } },
        ],
        exercises: [],
        selfAssessment: {
            task: {
                ar: 'اكتب إيميل رسمي (120–150 كلمة) لشركة إنترنت: الخدمة انقطعت أسبوع، اتصلت مرتين ومفيش حل، واطلب تعويض.',
                en: 'Write a formal email (120 to 150 words) to an internet company: service has been down for a week, you called twice with no result, and you want compensation.',
            },
            modelAnswer:
                'Dear Customer Service,\n\nI am writing to report a problem with my home internet service, account 44821.\n\nThe service was interrupted on 3 March and has not returned. I called your support line twice, on 4 and 6 March, and was told each time that the issue would be fixed within 24 hours. It was not. I work from home, so the interruption has cost me three days of work.\n\nI would like to request a refund for the lost week and a clear date for the repair. If the service cannot be restored this week, I would be grateful if you could tell me how to end the contract without a penalty.\n\nI look forward to your reply.\n\nYours sincerely,\nAbdelmoneim Belal',
            checklist: [
                { ar: 'قلت الغرض في أول سطرين (I am writing to report…)؟', en: 'Did you state the purpose in the first two lines (I am writing to report…)?' },
                { ar: 'الحقائق بالترتيب: امتى بدأت المشكلة، عملت إيه، والنتيجة؟', en: 'Are the facts in order: when it started, what you did, the result?' },
                { ar: 'استخدمت مجهول واحد على الأقل (was interrupted / was told)؟', en: 'Did you use at least one passive (was interrupted / was told)?' },
                { ar: 'الطلب واضح ومحدد، مش «اعملوا حاجة»؟', en: 'Is the request specific, not just "do something"?' },
                { ar: 'النبرة محترمة من غير غضب؟', en: 'Is the tone firm but calm?' },
                { ar: 'ختمت بـYours sincerely واسمك؟', en: 'Did you close with Yours sincerely and your name?' },
            ],
        },
        feedback: {
            ar: 'الإيميل الرسمي بيكسب بالترتيب مش بالكلام الكبير. حقائق، طلب، ختام.',
            en: 'A formal email wins on order, not on big words. Facts, request, closing.',
        },
    },
];
