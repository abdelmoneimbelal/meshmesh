/** C2, unit 3 — precision: modal perfects, a contract clause, an email that corrects a misunderstanding. */
import type { Lesson } from './types';

export const C2_U3_LESSONS: Lesson[] = [
    {
        id: 'c2-u3-l1',
        level: 'C2',
        unitId: 'c2-u3',
        order: 1,
        title: { ar: 'الاستنتاج عن الماضي: must have', en: 'Modal perfects' },
        skill: 'grammar',
        minutes: 20,
        difficulty: 5,
        objectives: [
            { ar: 'تستنتج حاجة حصلت في الماضي.', en: 'Draw a conclusion about the past.' },
            { ar: 'تفرّق بين needn’t have وdidn’t need to.', en: 'Tell needn’t have from didn’t need to.' },
            { ar: 'تقول اللي كان المفروض يحصل.', en: 'Say what should have happened.' },
        ],
        explanation: {
            ar: [
                'must have + تصريف تالت: متأكد إنه حصل. The lights are off; they must have left.',
                'can’t have: مستحيل يكون حصل. He can’t have read it; the file was locked.',
                'needn’t have + تصريف تالت: عملته وهو مش لازم. وdidn’t need to: مكانش لازم، وممكن مكنش عمله.',
                'should have: كان المفروض، ومعناها إنه محصلش. ولو حصل: should have = نقد لطيف.',
            ],
            en: [
                'Must have plus a past participle: certain it happened. The lights are off; they must have left.',
                'Can’t have: impossible that it happened. He can’t have read it; the file was locked.',
                'Needn’t have plus a past participle: it was done and it was not necessary. Didn’t need to: it was not necessary, and possibly not done.',
                'Should have: it was the right thing and it did not happen, which carries criticism.',
            ],
        },
        examples: [
            { text: 'They must have left early.', note: { ar: 'استنتاج قوي.', en: 'A strong conclusion.' } },
            { text: 'You needn’t have waited; the meeting was cancelled.', note: { ar: 'حصل وهو مش لازم.', en: 'Done, and not necessary.' } },
            { text: 'We should have asked for it in writing.', note: { ar: 'نقد على الماضي.', en: 'Criticism of the past.' } },
        ],
        exercises: [
            { id: 'c2-u3-l1-e1', kind: 'choice', prompt: 'The lights are off and the door is locked. Which is right?', options: ['They must have left.', 'They can’t have left.', 'They needn’t have left.', 'They should have left.'], answer: 0, explanation: { ar: 'دليل قوي على إنهم مشيوا.', en: 'The evidence points to their leaving.' } },
            { id: 'c2-u3-l1-e2', kind: 'fill', prompt: 'Complete: He can’t ___ read it; the file was locked.', accepted: ['have'], explanation: { ar: 'can’t have + تصريف تالت.', en: 'Can’t have plus a past participle.' } },
            { id: 'c2-u3-l1-e3', kind: 'choice', prompt: 'You waited an hour and the meeting was cancelled. Which sentence is right?', options: ['You needn’t have waited.', 'You didn’t need to wait, and you did not.', 'You must have waited.', 'You can’t have waited.'], answer: 0, explanation: { ar: 'انتظرت فعلًا، وهو مش لازم.', en: 'The waiting happened, and it was unnecessary.' } },
            { id: 'c2-u3-l1-e4', kind: 'correction', prompt: 'Choose the correct sentence.', options: ['We should have asked for it in writing.', 'We should asked for it in writing.', 'We should have ask for it in writing.', 'We should have asking for it in writing.'], answer: 0, explanation: { ar: 'should have + تصريف تالت.', en: 'Should have plus a past participle.' } },
            { id: 'c2-u3-l1-e5', kind: 'choice', prompt: 'Which sentence says something was not necessary and probably did not happen?', options: ['I didn’t need to call.', 'I needn’t have called.', 'I must have called.', 'I should have called.'], answer: 0, explanation: { ar: 'didn’t need to من غير تصريف تالت.', en: 'Didn’t need to takes no perfect form.' } },
            { id: 'c2-u3-l1-e6', kind: 'order', prompt: 'Put the words in order.', words: ['She', 'must', 'have', 'forgotten', 'the', 'meeting'], answer: 'She must have forgotten the meeting', explanation: { ar: 'استنتاج عن الماضي.', en: 'A conclusion about the past.' } },
            { id: 'c2-u3-l1-e7', kind: 'trueFalse', prompt: 'Should have describes something that happened.', answer: false, explanation: { ar: 'should have بتقول إنه كان المفروض ومحصلش.', en: 'Should have says it was right and did not happen.' } },
        ],
        feedback: {
            ar: 'الفرق بين needn’t have وdidn’t need to فرق في الوقائع مش في الأسلوب. حدد الأول: حصل ولا لأ.',
            en: 'Needn’t have and didn’t need to differ on the facts, not the style. Decide first whether it happened.',
        },
    },
    {
        id: 'c2-u3-l2',
        level: 'C2',
        unitId: 'c2-u3',
        order: 2,
        title: { ar: 'قراءة: بند في عقد', en: 'Reading: a contract clause' },
        skill: 'reading',
        minutes: 20,
        difficulty: 5,
        objectives: [
            { ar: 'تقرا بند تعاقدي وتعرف الالتزام بالظبط.', en: 'Read a clause and find the exact obligation.' },
            { ar: 'تفهم shall وmay وprovided that.', en: 'Read shall, may and provided that.' },
            { ar: 'تلقط الاستثناء اللي بيغير المعنى.', en: 'Spot the exception that changes the meaning.' },
        ],
        explanation: {
            ar: [
                'في العقود shall = لازم، may = يجوز، provided that = بشرط إن. الفرق بينهم هو الفرق بين التزام وحق.',
                'الاستثناءات بتيجي بعد except، save for، provided that. الاستثناء بيقلب المعنى أكتر من أي كلمة تانية.',
                'المدد بتتكتب بصيغة محددة: within fourteen days of the date of notice. اقرا المدة من إمتى.',
            ],
            en: [
                'In contracts, shall means must, may means is permitted, provided that means on condition that. The difference is obligation against right.',
                'Exceptions follow except, save for, provided that. An exception changes meaning more than any other word.',
                'Periods are written precisely: within fourteen days of the date of notice. Read the period from when.',
            ],
        },
        examples: [
            { text: 'The tenant shall pay within fourteen days of the date of the invoice.', note: { ar: 'التزام ومدة.', en: 'An obligation and a period.' } },
            { text: 'The landlord may inspect the property, provided that notice is given.', note: { ar: 'حق بشرط.', en: 'A right with a condition.' } },
            { text: 'Either party may end the agreement, save for the first three months.', note: { ar: 'استثناء.', en: 'An exception.' } },
        ],
        exercises: [
            { id: 'c2-u3-l2-e1', kind: 'reading', prompt: 'Read the clause and answer.', passage: 'Clause 7. Payment. The tenant shall pay the rent within fourteen days of the date of each invoice. The landlord may charge interest on any sum unpaid after that period, at two per cent above the base rate. The tenant may end this agreement on thirty days’ written notice, provided that no sum remains unpaid at the date of the notice. Either party may request a repair, save for repairs caused by the tenant’s negligence, which remain the tenant’s responsibility.', options: ['The tenant can leave on thirty days’ notice only if nothing is owed.', 'The tenant can leave at any time without conditions.', 'Interest is charged from the first day of the month.', 'The landlord pays for repairs caused by the tenant.'], answer: 0, explanation: { ar: 'provided that no sum remains unpaid.', en: 'The condition is that nothing is owed.' } },
            { id: 'c2-u3-l2-e2', kind: 'fill', prompt: 'From the clause: the tenant shall pay within ___ days of the invoice date.', accepted: ['fourteen', '14'], explanation: { ar: 'المدة مكتوبة.', en: 'The period is written in the clause.' } },
            { id: 'c2-u3-l2-e3', kind: 'trueFalse', prompt: 'The tenant is responsible for repairs caused by the tenant’s negligence.', answer: true, explanation: { ar: 'الاستثناء بيحملها على المستأجر.', en: 'The exception keeps those repairs with the tenant.' } },
            { id: 'c2-u3-l2-e4', kind: 'choice', prompt: 'What does may mean in this clause?', options: ['It is permitted', 'It is required', 'It is forbidden', 'It is unlikely'], answer: 0, explanation: { ar: 'may = يجوز مش لازم.', en: 'May is permission, not obligation.' } },
            { id: 'c2-u3-l2-e5', kind: 'choice', prompt: 'When can the landlord charge interest?', options: ['On sums unpaid after the fourteen days', 'From the first day of the month', 'At any time', 'Only after a court order'], answer: 0, explanation: { ar: 'بعد المدة بس.', en: 'Only after the period has passed.' } },
            { id: 'c2-u3-l2-e6', kind: 'match', prompt: 'Match each contract word with its force.', pairs: [{ left: 'shall', right: 'an obligation' }, { left: 'may', right: 'a permission' }, { left: 'provided that', right: 'a condition' }, { left: 'save for', right: 'an exception' }], explanation: { ar: 'كل كلمة ليها قوة مختلفة.', en: 'Each word carries a different force.' } },
        ],
        feedback: {
            ar: 'في العقد، الاستثناء أهم من القاعدة. اقرا الجملة لآخرها قبل ما تقرر.',
            en: 'In a contract the exception matters more than the rule. Read to the end of the sentence before deciding.',
        },
    },
    {
        id: 'c2-u3-l3',
        level: 'C2',
        unitId: 'c2-u3',
        order: 3,
        title: { ar: 'كتابة: إيميل بيصحح سوء فهم', en: 'Writing: an email that corrects a misunderstanding' },
        skill: 'writing',
        minutes: 20,
        difficulty: 5,
        objectives: [
            { ar: 'تصحح معلومة غلط من غير ما تحرج حد.', en: 'Correct a wrong assumption without embarrassing anyone.' },
            { ar: 'تكتب بدقة: تواريخ وأرقام صريحة.', en: 'Write precisely: explicit dates and numbers.' },
            { ar: 'تحكم على إيميلك بقايمة.', en: 'Judge your email against a checklist.' },
        ],
        explanation: {
            ar: [
                'المهمة: إيميل 120–150 كلمة لعميل فهم إن التسليم في مايو، وهو في يونيو.',
                'التصحيح المهذب بيبدأ بفهم مش باتهام: I think we may have crossed messages. وبعدها الحقيقة بالتاريخ، وبعدها الحل.',
                'متكتبش «مش فاهم إزاي حصل كده». اكتب اللي حصل، والتاريخ الصح، وإيه اللي هتعمله.',
            ],
            en: [
                'The task: a 120 to 150 word email to a client who understood delivery as May, when it is June.',
                'A polite correction starts with understanding, not blame: I think we may have crossed messages. Then the fact with a date, then the fix.',
                'Do not write how did this happen. Write what happened, the correct date, and what you will do.',
            ],
        },
        examples: [
            { text: 'I think we may have crossed messages about the delivery date.', note: { ar: 'افتتاحية بلا اتهام.', en: 'An opening without blame.' } },
            { text: 'To be precise: the delivery is scheduled for 4 June, not 4 May.', note: { ar: 'تصحيح بالتاريخ.', en: 'A correction with the date.' } },
            { text: 'If June creates a problem, I can bring forward the first shipment.', note: { ar: 'حل.', en: 'A fix.' } },
        ],
        exercises: [],
        selfAssessment: {
            task: {
                ar: 'اكتب إيميل (120–150 كلمة) لعميل فاهم إن التسليم مايو وهو يونيو: صحح بلطف، حدد التاريخ، واقترح حل.',
                en: 'Write an email (120 to 150 words) to a client who understood delivery as May when it is June: correct it kindly, give the exact date, and offer a fix.',
            },
            modelAnswer:
                'Dear Ms Farida,\n\nThank you for your message, and for the clarity of your schedule. I think we may have crossed messages about the delivery date, and I would rather correct it now than in May.\n\nTo be precise: the second shipment is scheduled for 4 June, not 4 May. The first shipment, which we discussed in February, is on 4 May as planned. I am sorry if my earlier email left that unclear; I should have set the two dates side by side.\n\nIf June creates a problem for your opening, I can bring forward part of the second shipment to 20 May, though the full quantity cannot arrive before the end of the month.\n\nPlease tell me which of the two works better for you.\n\nKind regards,\nAbdelmoneim Belal',
            checklist: [
                { ar: 'بدأت بفهم مش باتهام؟', en: 'Did you open with understanding, not blame?' },
                { ar: 'التاريخ الصح مكتوب صريح؟', en: 'Is the correct date stated explicitly?' },
                { ar: 'قلت اللي كان ناقص في رسالتك القديمة من غير تبرير طويل؟', en: 'Did you name what your earlier message left unclear, without a long excuse?' },
                { ar: 'اقترحت حل عملي بموعد؟', en: 'Did you offer a practical fix with a date?' },
                { ar: 'استخدمت should have أو may have مرة واحدة على الأقل؟', en: 'Did you use should have or may have at least once?' },
                { ar: 'الإيميل بين 120 و150 كلمة؟', en: 'Is it between 120 and 150 words?' },
            ],
        },
        feedback: {
            ar: 'التصحيح اللي بيبدأ بالاتهام بيقفل المحادثة. اللي بيبدأ بالفهم بيفتحها.',
            en: 'A correction that starts with blame closes the conversation. One that starts with understanding opens it.',
        },
    },
];
