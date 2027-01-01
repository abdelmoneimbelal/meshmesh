/** C2, unit 1 — style and register: ellipsis, inversion, a literary review, a review with a stance. */
import type { Lesson } from './types';

export const C2_U1_LESSONS: Lesson[] = [
    {
        id: 'c2-u1-l1',
        level: 'C2',
        unitId: 'c2-u1',
        order: 1,
        title: { ar: 'الحذف والقلب: rarely have I', en: 'Ellipsis and inversion' },
        skill: 'grammar',
        minutes: 20,
        difficulty: 5,
        objectives: [
            { ar: 'تحذف المكرر من غير ما تخسر المعنى.', en: 'Drop what repeats without losing the meaning.' },
            { ar: 'تقلب الترتيب بعد النفي في الأول.', en: 'Invert after a negative opener.' },
            { ar: 'تعرف الفرق بين الأسلوب الرسمي والعادي.', en: 'Tell formal style from ordinary style.' },
        ],
        explanation: {
            ar: [
                'الحذف (ellipsis) معناه تسيب المكرر: I can play the oud and she can (play the oud). المعنى زي ما هو.',
                'الاستبدال: بدل ما تعيد الاسم، استخدم one أو do: I prefer the short route, the one by the river.',
                'القلب بعد النفي: Rarely have I seen such patience. Not only did he apologise, but he also paid.',
            ],
            en: [
                'Ellipsis means leaving out what repeats: I can play the oud and she can. The meaning is unchanged.',
                'Substitution replaces the noun: I prefer the short route, the one by the river. Or the verb: she can, and so can I.',
                'Inversion after a negative opener: Rarely have I seen such patience. Not only did he apologise, but he also paid.',
            ],
        },
        examples: [
            { text: 'She can drive, and so can her brother.', note: { ar: 'استبدال بالفعل المساعد.', en: 'Substitution with the auxiliary.' } },
            { text: 'Never had the street been so quiet.', note: { ar: 'قلب بعد النفي.', en: 'Inversion after a negative.' } },
            { text: 'Not only did they arrive late, but they also left early.', note: { ar: 'not only + قلب.', en: 'Not only with inversion.' } },
        ],
        exercises: [
            { id: 'c2-u1-l1-e1', kind: 'choice', prompt: 'Which sentence uses ellipsis?', options: ['I can play the oud and she can.', 'I can play the oud and she can play the oud.', 'I can play the oud, and so can she play it.', 'She plays the oud well.'], answer: 0, explanation: { ar: 'الحذف ساب الفعل المساعد بس.', en: 'Ellipsis keeps only the auxiliary.' } },
            { id: 'c2-u1-l1-e2', kind: 'fill', prompt: 'Complete with inversion: Rarely ___ I seen such patience. (have)', accepted: ['have'], explanation: { ar: 'Rarely have I seen.', en: 'Rarely have I seen.' } },
            { id: 'c2-u1-l1-e3', kind: 'correction', prompt: 'Choose the correct sentence.', options: ['Never had the street been so quiet.', 'Never the street had been so quiet.', 'Never had been the street so quiet.', 'Never the street been had so quiet.'], answer: 0, explanation: { ar: 'القلب بعد never إجباري في الرسمي.', en: 'Never forces inversion in formal style.' } },
            { id: 'c2-u1-l1-e4', kind: 'order', prompt: 'Put the words in order.', words: ['Not', 'only', 'did', 'they', 'arrive', 'late', 'but', 'they', 'also', 'left', 'early'], answer: 'Not only did they arrive late but they also left early', explanation: { ar: 'did قبل الفاعل بعد not only.', en: 'Did comes before the subject after not only.' } },
            { id: 'c2-u1-l1-e5', kind: 'choice', prompt: 'Which substitution replaces a noun phrase?', options: ['I prefer the short route, the one by the river.', 'I prefer the short route because it is short.', 'I prefer to go by the river.', 'The route is short.'], answer: 0, explanation: { ar: 'the one بتحل محل الاسم.', en: 'The one stands in for the noun.' } },
            { id: 'c2-u1-l1-e6', kind: 'fill', prompt: 'Complete the short answer: She can drive, and so ___ her brother.', accepted: ['can'], explanation: { ar: 'so can + فاعل.', en: 'So can plus the subject.' } },
            { id: 'c2-u1-l1-e7', kind: 'trueFalse', prompt: 'Inversion after a negative opener belongs mostly to formal or literary style.', answer: true, explanation: { ar: 'في الكلام العادي بيبقى غريب.', en: 'In ordinary speech it sounds strange.' } },
        ],
        feedback: {
            ar: 'الحذف بيخلي الأسلوب أسرع، والقلب بيخليه أرسم. الاتنين مقصودين، ومش كل جملة تستاهلهم.',
            en: 'Ellipsis makes style faster; inversion makes it more formal. Both are deliberate, and not every sentence deserves them.',
        },
    },
    {
        id: 'c2-u1-l2',
        level: 'C2',
        unitId: 'c2-u1',
        order: 2,
        title: { ar: 'قراءة: مراجعة أدبية', en: 'Reading: a literary review' },
        skill: 'reading',
        minutes: 20,
        difficulty: 5,
        objectives: [
            { ar: 'تقرا مراجعة وتعرف نبرة الكاتب.', en: 'Read a review and find the reviewer’s tone.' },
            { ar: 'تفصل بين الحكم على الكتاب والحكم على الكاتب.', en: 'Tell a judgement of the book from one about the writer.' },
            { ar: 'تلقط الملاحظة اللي بتقلب التقييم.', en: 'Spot the remark that turns the verdict.' },
        ],
        explanation: {
            ar: [
                'المراجعة مش تلخيص. الكاتب بيحكم، والحكم بيبان في الصفات المختارة مش في كلمة «حلو».',
                'خد بالك من الفرق: «الكتاب طويل» وصف، «الكتاب طويل بلا داعي» حكم.',
                'غالباً في جملة واحدة بتقلب التقييم: for all that، even so، a lesser book would have… اقراها مرتين.',
            ],
            en: [
                'A review is not a summary. The reviewer judges, and the judgement shows in the adjectives chosen, not in the word good.',
                'Watch the difference: the book is long is description; the book is long for no reason is judgement.',
                'Usually one sentence turns the verdict: for all that, even so, a lesser book would have… Read it twice.',
            ],
        },
        examples: [
            { text: 'The prose is spare, almost stubbornly so.', note: { ar: 'حكم من خلال الصفة.', en: 'A judgement through an adjective.' } },
            { text: 'For all its slowness, the novel earns its ending.', note: { ar: 'جملة بتقلب التقييم.', en: 'The sentence that turns the verdict.' } },
            { text: 'A lesser writer would have explained; this one trusts the reader.', note: { ar: 'مدح بالمقارنة.', en: 'Praise through comparison.' } },
        ],
        exercises: [
            { id: 'c2-u1-l2-e1', kind: 'reading', prompt: 'Read the review and answer.', passage: 'A novel of few events. The prose here is spare, almost stubbornly so: whole years pass in a paragraph, and a single afternoon takes forty pages. A reader looking for plot will be restless. For all its slowness, though, the novel earns its ending, and the last thirty pages are as controlled as anything published this year. The weakness is not the pace but the dialogue, which occasionally explains what the scene has already shown. A lesser writer would have explained everything; this one trusts the reader, and when the trust pays off it pays off completely.', options: ['The novel is slow but its ending earns the patience, though the dialogue is a weakness.', 'The novel is fast and the dialogue is its strength.', 'The reviewer found nothing to criticise.', 'The reviewer stopped reading.'], answer: 0, explanation: { ar: 'الحكم: بطء مبرر، والعيب في الحوار.', en: 'The verdict: earned slowness, with dialogue as the weakness.' } },
            { id: 'c2-u1-l2-e2', kind: 'choice', prompt: 'Which sentence is description rather than judgement?', options: ['Whole years pass in a paragraph.', 'The prose is almost stubbornly spare.', 'The dialogue occasionally explains what we have seen.', 'The novel earns its ending.'], answer: 0, explanation: { ar: 'الوصف بيقول إيه بيحصل.', en: 'Description says what happens.' } },
            { id: 'c2-u1-l2-e3', kind: 'trueFalse', prompt: 'The reviewer names the dialogue as the novel’s weakness.', answer: true, explanation: { ar: 'قال صريح: the weakness is not the pace but the dialogue.', en: 'The review names the dialogue as the weakness.' } },
            { id: 'c2-u1-l2-e4', kind: 'choice', prompt: 'What does the reviewer praise most?', options: ['The control of the last thirty pages', 'The plot', 'The dialogue', 'The length'], answer: 0, explanation: { ar: 'آخر تلاتين صفحة هي موضع المدح.', en: 'The last thirty pages carry the praise.' } },
            { id: 'c2-u1-l2-e5', kind: 'fill', prompt: 'From the review: a single afternoon takes ___ pages.', accepted: ['forty', '40'], explanation: { ar: 'الرقم في أول سطرين.', en: 'The number is in the first two sentences.' } },
            { id: 'c2-u1-l2-e6', kind: 'match', prompt: 'Match each phrase with its tone.', pairs: [{ left: 'almost stubbornly so', right: 'critical admiration' }, { left: 'will be restless', right: 'a warning to readers' }, { left: 'pays off completely', right: 'wholehearted praise' }], explanation: { ar: 'النبرة بتتقرا من الكلمات مش من علامات الترقيم.', en: 'Tone is read from the words, not the punctuation.' } },
        ],
        feedback: {
            ar: 'المراجعة اللي بتقول الكتاب حلو ومش حلو في نفس الوقت هي اللي بتتقرا. المديح الكامل مش مراجعة.',
            en: 'The review that says both good and bad is the one that gets read. Unmixed praise is not a review.',
        },
    },
    {
        id: 'c2-u1-l3',
        level: 'C2',
        unitId: 'c2-u1',
        order: 3,
        title: { ar: 'كتابة: مراجعة بموقف', en: 'Writing: a review with a stance' },
        skill: 'writing',
        minutes: 25,
        difficulty: 5,
        objectives: [
            { ar: 'تكتب مراجعة 220 كلمة بموقف واضح.', en: 'Write a 220 word review with a clear stance.' },
            { ar: 'تستخدم الوصف والحكم في مكانهم.', en: 'Use description and judgement in their places.' },
            { ar: 'تحكم على مراجعتك بقايمة.', en: 'Judge your review against a checklist.' },
        ],
        explanation: {
            ar: [
                'المهمة: اكتب مراجعة 220–260 كلمة لكتاب أو فيلم أو مطعم، بموقف واضح وعيب حقيقي.',
                'الهيكل: وصف قصير، جملة تقلب التقييم، عيب واحد محدد، وحكم نهائي متحفظ.',
                'التطبيق مش بيصحح الكتابة. إنت اللي هتقارن بالقايمة والمراجعة النموذجية.',
            ],
            en: [
                'The task: write a 220 to 260 word review of a book, film or restaurant, with a clear stance and a real flaw.',
                'The structure: a short description, the sentence that turns the verdict, one specific flaw, and a hedged final judgement.',
                'The app does not mark your writing. You compare with the checklist and the model review.',
            ],
        },
        examples: [
            { text: 'It is a quiet book, and quieter than it needs to be.', note: { ar: 'حكم من خلال المقارنة.', en: 'A judgement through comparison.' } },
            { text: 'The flaw is not the length but the last chapter.', note: { ar: 'عيب محدد.', en: 'A specific flaw.' } },
            { text: 'It is worth your evening, though perhaps not your weekend.', note: { ar: 'حكم متحفظ.', en: 'A hedged judgement.' } },
        ],
        exercises: [],
        selfAssessment: {
            task: {
                ar: 'اكتب مراجعة (220–260 كلمة) لكتاب أو فيلم أو مطعم: وصف قصير، حكم، عيب محدد، وحكم نهائي متحفظ.',
                en: 'Write a review (220 to 260 words) of a book, film or restaurant: short description, judgement, one specific flaw, hedged verdict.',
            },
            modelAnswer:
                'This is a quiet restaurant, and quieter than the food deserves. The room seats twenty, the menu changes weekly, and the kitchen does one thing at a time, which means the pace is unhurried and the plates arrive hot. The cooking is confident: a lentil soup that tastes of the afternoon it was made, and a grilled fish that needs nothing on it. The flaw is not the price, although it is not low, but the service at the turn of the evening, when the same two people cover twenty seats and the second glass of water never comes. That is a small thing and it is the kind of small thing a restaurant either fixes in a year or does not. For all that, the room earns its reputation, and the lentil soup alone is worth the trip across town. It is worth your evening, though perhaps not your weekend.',
            checklist: [
                { ar: 'في وصف قصير واضح للمكان أو العمل؟', en: 'Is there a short, clear description?' },
                { ar: 'في عيب واحد محدد، مش شكوى عامة؟', en: 'Is there one specific flaw, not a general complaint?' },
                { ar: 'في جملة بتقلب التقييم (for all that / though)?', en: 'Is there a sentence that turns the verdict (for all that, though)?' },
                { ar: 'الحكم النهائي متحفظ، مش مطلق؟', en: 'Is the final judgement hedged, not absolute?' },
                { ar: 'الوصف والحكم منفصلين، مش مخلوطين؟', en: 'Are description and judgement kept apart?' },
                { ar: 'المراجعة بين 220 و260 كلمة؟', en: 'Is it between 220 and 260 words?' },
            ],
        },
        feedback: {
            ar: 'المراجعة بتصدق لما تقول العيب اللي حد هيشوفه بنفسه. المديح من غير عيب بيبان إعلان.',
            en: 'A review earns trust by naming the flaw the reader will see for themselves. Praise without a flaw reads as advertising.',
        },
    },
];
