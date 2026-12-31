/** C1, unit 2 — negotiation and work: unreal past conditionals, a case study, a negotiation task. */
import type { Lesson } from './types';

export const C1_U2_LESSONS: Lesson[] = [
    {
        id: 'c1-u2-l1',
        level: 'C1',
        unitId: 'c1-u2',
        order: 1,
        title: { ar: 'الشرط المستحيل: had I known', en: 'Unreal conditions: had I known' },
        skill: 'grammar',
        minutes: 20,
        difficulty: 4,
        objectives: [
            { ar: 'تتكلم عن ماضٍ مستحيل تغييره.', en: 'Talk about a past that cannot be changed.' },
            { ar: 'تستخدم الشرط المختلط صح.', en: 'Use the mixed conditional correctly.' },
            { ar: 'تحذف if وتقلب الترتيب.', en: 'Drop if and invert the order.' },
        ],
        explanation: {
            ar: [
                'الشرط التالت: if + had + تصريف تالت، والنتيجة would have + تصريف تالت. If we had waited, we would have got a better price.',
                'المختلط: ماضي في الشرط وحاضر في النتيجة. If I had taken that job, I would be in Dubai now.',
                'في الرسمي بنحذف if ونقلب: Had I known, I would have called. مفيش if خالص.',
            ],
            en: [
                'The third conditional: if + had + past participle, with would have + past participle. If we had waited, we would have got a better price.',
                'The mixed conditional: a past condition with a present result. If I had taken that job, I would be in Dubai now.',
                'Formally, if is dropped and the order inverts: Had I known, I would have called. There is no if at all.',
            ],
        },
        examples: [
            { text: 'If we had signed in March, the price would have been lower.', note: { ar: 'شرط تالت.', en: 'A third conditional.' } },
            { text: 'Had the client replied, we would have finished last week.', note: { ar: 'بدون if.', en: 'No if, inverted.' } },
            { text: 'If I had known the terms, I would not be asking now.', note: { ar: 'شرط مختلط.', en: 'A mixed conditional.' } },
        ],
        exercises: [
            { id: 'c1-u2-l1-e1', kind: 'choice', prompt: 'Which sentence is a third conditional?', options: ['If we had waited, we would have got a better price.', 'If we wait, we will get a better price.', 'If we waited, we would get a better price.', 'We waited and got a better price.'], answer: 0, explanation: { ar: 'had + تصريف تالت في الشرط والنتيجة.', en: 'Had plus past participle on both sides.' } },
            { id: 'c1-u2-l1-e2', kind: 'fill', prompt: 'Complete: Had I ___ (know), I would have called you.', accepted: ['known'], explanation: { ar: 'had + known، ومن غير if.', en: 'Had known, with no if.' } },
            { id: 'c1-u2-l1-e3', kind: 'correction', prompt: 'Choose the correct sentence.', options: ['If I would have known, I would have called.', 'If I had known, I would have called.', 'If I had known, I would called.', 'If I knew, I would have called.'], answer: 1, explanation: { ar: 'would ممنوعة في الشرط.', en: 'Would is not used in the if-clause.' } },
            { id: 'c1-u2-l1-e4', kind: 'order', prompt: 'Put the words in order.', words: ['Had', 'the', 'client', 'replied', 'we', 'would', 'have', 'finished', 'last', 'week'], answer: 'Had the client replied we would have finished last week', explanation: { ar: 'الترتيب المقلوب بدل if.', en: 'The inverted form replaces if.' } },
            { id: 'c1-u2-l1-e5', kind: 'choice', prompt: 'Which sentence mixes a past condition with a present result?', options: ['If I had taken that job, I would be in Dubai now.', 'If I took that job, I would be in Dubai.', 'If I take that job, I will be in Dubai.', 'I took that job and I am in Dubai.'], answer: 0, explanation: { ar: 'had taken (ماضي) + would be now (حاضر).', en: 'Had taken is past; would be now is present.' } },
            { id: 'c1-u2-l1-e6', kind: 'fill', prompt: 'Complete: If we ___ (sign) in March, the price would have been lower.', accepted: ['had signed'], explanation: { ar: 'الشرط التالت بـhad signed.', en: 'The third conditional takes had signed.' } },
            { id: 'c1-u2-l1-e7', kind: 'trueFalse', prompt: 'The third conditional describes something that can still be changed.', answer: false, explanation: { ar: 'التالت عن ماضي مستحيل تغييره.', en: 'The third conditional is about a past that cannot change.' } },
        ],
        feedback: {
            ar: 'الشرط المستحيل بيستخدم في التفاوض عشان تقول «لو عملنا كذا»، وبعدها تقترح اللي تعمله دلوقتي.',
            en: 'The unreal conditional is a negotiation tool: say what would have happened, then propose what to do now.',
        },
    },
    {
        id: 'c1-u2-l2',
        level: 'C1',
        unitId: 'c1-u2',
        order: 2,
        title: { ar: 'قراءة: حالة تفاوض', en: 'Reading: a negotiation case' },
        skill: 'reading',
        minutes: 20,
        difficulty: 4,
        objectives: [
            { ar: 'تقرا حالة وتعرف مصلحة كل طرف.', en: 'Read a case and find each side’s interest.' },
            { ar: 'تفرّق بين الموقف والمصلحة.', en: 'Tell a position from an interest.' },
            { ar: 'تعرف ليه الاتفاق اشتغل.', en: 'Understand why the deal worked.' },
        ],
        explanation: {
            ar: [
                'الموقف هو اللي بيقوله الطرف (عايز سعر أقل). المصلحة هي السبب اللي تحته (عايز يسلم في الميعاد).',
                'الاتفاق بيمشي لما الطرفين يسيبوا المواقف ويتكلموا في المصالح.',
                'في الحالة عادةً في رقم وتاريخ. الاتنين هما اللي بيتسألوا عنهم.',
            ],
            en: [
                'A position is what a side says it wants; an interest is the reason underneath it.',
                'Deals move when both sides leave their positions and talk about interests.',
                'A case study usually contains a number and a date. Those are what the questions ask about.',
            ],
        },
        examples: [
            { text: 'Their position was a lower price; their interest was a delivery date.', note: { ar: 'موقف ومصلحة.', en: 'A position and an interest.' } },
            { text: 'The supplier offered a later date at the old price.', note: { ar: 'تبادل.', en: 'A trade.' } },
            { text: 'Both sides gained something they had not asked for.', note: { ar: 'نتيجة الاتفاق.', en: 'The outcome of the deal.' } },
        ],
        exercises: [
            { id: 'c1-u2-l2-e1', kind: 'reading', prompt: 'Read the case and answer.', passage: 'A hotel and a laundry. The hotel asked its laundry for a fifteen per cent discount, and the laundry refused: its position was that the price was already low. The talks stalled for two weeks. The hotel then explained its real problem: it was opening forty new rooms in June and could not afford a gap in service. The laundry had a different problem: its machines were idle on Sundays. The deal they reached kept the price and moved the hotel’s weekly volume to Sunday collection, with a penalty for late delivery in either direction. Neither side got what it had asked for at the start, and both got what they needed.', options: ['They traded price for timing, because each needed what the other had spare.', 'The laundry gave the discount in the end.', 'The hotel found another laundry.', 'The talks failed.'], answer: 0, explanation: { ar: 'الاتفاق على التوقيت مش على السعر.', en: 'The deal was about timing, not price.' } },
            { id: 'c1-u2-l2-e2', kind: 'fill', prompt: 'From the case: the hotel was opening ___ new rooms in June.', accepted: ['forty', '40'], explanation: { ar: 'الرقم في النص.', en: 'The number is in the text.' } },
            { id: 'c1-u2-l2-e3', kind: 'trueFalse', prompt: 'The laundry accepted the fifteen per cent discount.', answer: false, explanation: { ar: 'السعر فضل زي ما هو.', en: 'The price stayed the same.' } },
            { id: 'c1-u2-l2-e4', kind: 'choice', prompt: 'What was the laundry’s interest?', options: ['Using its machines on a day they sat idle', 'A higher price', 'More hotels as clients', 'Fewer deliveries'], answer: 0, explanation: { ar: 'المصلحة: الماكينات فاضية يوم الحد.', en: 'Its interest was idle machines on Sundays.' } },
            { id: 'c1-u2-l2-e5', kind: 'choice', prompt: 'What made the talks move?', options: ['The hotel explained its real problem', 'The hotel paid more', 'The laundry apologised', 'A third company joined'], answer: 0, explanation: { ar: 'لما الطرف قال مشكلته الحقيقية.', en: 'The talks moved when the real problem was named.' } },
            { id: 'c1-u2-l2-e6', kind: 'match', prompt: 'Match each term with the case.', pairs: [{ left: 'position', right: 'a fifteen per cent discount' }, { left: 'interest', right: 'no gap in service in June' }, { left: 'trade', right: 'Sunday collection at the same price' }], explanation: { ar: 'المصطلحات بتتطبق على الحالة.', en: 'The terms map onto the case.' } },
        ],
        feedback: {
            ar: 'لما حد يرفض طلبك، اسأل عن المشكلة اللي ورا الطلب. الرفض على الموقف مش على المصلحة.',
            en: 'When someone refuses your request, ask about the problem behind it. They refused the position, not the interest.',
        },
    },
    {
        id: 'c1-u2-l3',
        level: 'C1',
        unitId: 'c1-u2',
        order: 3,
        title: { ar: 'مهمة كلام: تفاوض', en: 'Speaking task: a negotiation' },
        skill: 'speaking',
        minutes: 20,
        difficulty: 4,
        objectives: [
            { ar: 'تدير تفاوض قصير باللغة الإنجليزية.', en: 'Run a short negotiation in English.' },
            { ar: 'تستخدم الشرط المستحيل بلباقة.', en: 'Use the unreal conditional politely.' },
            { ar: 'تحكم على محاولتك بقايمة.', en: 'Judge your attempt against a checklist.' },
        ],
        explanation: {
            ar: [
                'المهمة: دقيقتين تفاوض على سعر وميعاد تسليم. إنت المشتري، والطرف التاني رفض الخصم.',
                'اللغة: If we had agreed earlier, we would have avoided this. / Would you consider…? / What if we moved the date instead?',
                'التطبيق مش بيصحح الكلام. سجّل، اسمع مرة، وقيس محاولتك بالقايمة.',
            ],
            en: [
                'The task: two minutes negotiating a price and a delivery date. You are the buyer, and the other side has refused the discount.',
                'The language: If we had agreed earlier, we would have avoided this. / Would you consider…? / What if we moved the date instead?',
                'The app does not mark your speaking. Record, listen once, and measure your attempt against the checklist.',
            ],
        },
        examples: [
            { text: 'I understand the price is fixed; could we look at the delivery date?', note: { ar: 'تحويل للمصلحة.', en: 'Moving to the interest.' } },
            { text: 'Had we known about the June opening, we would have planned earlier.', note: { ar: 'شرط مستحيل بلباقة.', en: 'A polite unreal condition.' } },
            { text: 'What if we took Sunday collection at the same price?', note: { ar: 'اقتراح تبادل.', en: 'A trade proposal.' } },
        ],
        exercises: [],
        selfAssessment: {
            task: {
                ar: 'اتكلم دقيقتين: تفاوض على سعر وميعاد تسليم. الطرف التاني رفض الخصم. اعرف مشكلته واقترح تبادل.',
                en: 'Speak for two minutes: negotiate a price and a delivery date. The other side refused the discount. Find their problem and propose a trade.',
            },
            modelAnswer:
                'Thank you for being clear about the price, so let us leave the discount aside for a moment. My problem is not the price itself; it is that we open forty rooms in June and I cannot have a gap in service. If we had known about your Sunday capacity earlier, we would have planned around it, so let me ask directly: what would make Sunday collection work for you? Would you consider taking the same weekly volume on Sunday at the price we pay now, with a penalty on both sides if a collection is late? That gives you the day your machines are free, and it gives me a service I can rely on in June. If Sunday is impossible, I would rather hear it now than in May.',
            checklist: [
                { ar: 'سِبت موقفك وانتقلت للمصلحة؟', en: 'Did you leave your position and move to the interest?' },
                { ar: 'استخدمت شرط مستحيل واحد بلباقة (Had we known… / If we had…)?', en: 'Did you use one polite unreal conditional (Had we known… / If we had…)?' },
                { ar: 'سألت الطرف التاني عن مشكلته؟', en: 'Did you ask the other side about their problem?' },
                { ar: 'اقترحت تبادل واضح مش طلب خصم؟', en: 'Did you propose a clear trade rather than repeat the discount?' },
                { ar: 'قلت إيه اللي مش ممكن عندك بوضوح؟', en: 'Did you say plainly what you cannot do?' },
                { ar: 'النبرة محترمة من غير تهديد؟', en: 'Was the tone firm without a threat?' },
            ],
        },
        feedback: {
            ar: 'التفاوض مش إقناع، هو بحث عن تبادل. لو مفيش تبادل، يبقى مفيش اتفاق، وده نتيجة مقبولة.',
            en: 'Negotiation is not persuasion; it is a search for a trade. No trade means no deal, and that is an acceptable result.',
        },
    },
];
