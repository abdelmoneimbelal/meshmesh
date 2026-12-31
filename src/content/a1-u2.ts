/** A1, unit 2 — at home: family, there is / there are, and in / on / at. */
import type { Lesson } from './types';

export const A1_U2_LESSONS: Lesson[] = [
    {
        id: 'a1-u2-l1',
        level: 'A1',
        unitId: 'a1-u2',
        order: 1,
        title: { ar: 'العيلة', en: 'Family' },
        skill: 'vocabulary',
        minutes: 12,
        difficulty: 1,
        objectives: [
            { ar: 'تسمّي أفراد العيلة بالإنجليزي.', en: 'Name the people in a family in English.' },
            { ar: 'تقول مين معاك في البيت.', en: 'Say who lives with you.' },
            { ar: 'تفرّق بين his وher.', en: 'Tell his and her apart.' },
        ],
        explanation: {
            ar: [
                'أفراد العيلة الأساسيين: mother, father, sister, brother, son, daughter.',
                'his مع الولد، وher مع البنت: his sister، her brother.',
                'لو بتتكلم عن أكتر من واحد، استخدم they: They live with me.',
            ],
            en: [
                'The core family words: mother, father, sister, brother, son, daughter.',
                'His goes with a male owner, her with a female owner: his sister, her brother.',
                'For more than one person use they: They live with me.',
            ],
        },
        examples: [
            { text: 'This is my father.', note: { ar: 'my مع كل الضمائر في الملكية.', en: 'My works for any owner.' } },
            { text: 'Her brother is a doctor.', note: { ar: 'her لأن صاحب الأخ بنت.', en: 'Her, because the brother belongs to a woman.' } },
            { text: 'They live with me.', note: { ar: 'they لأكتر من واحد.', en: 'They for more than one person.' } },
        ],
        exercises: [
            { id: 'a1-u2-l1-e1', kind: 'choice', prompt: 'My mother’s son is my ___.', options: ['brother', 'sister', 'father', 'uncle'], answer: 0, explanation: { ar: 'ابن أمك هو أخوك.', en: 'Your mother’s son is your brother.' } },
            { id: 'a1-u2-l1-e2', kind: 'fill', prompt: 'Complete with one word: My father’s daughter is my ___.', accepted: ['sister'], explanation: { ar: 'بنت أبوك هي أختك.', en: 'Your father’s daughter is your sister.' } },
            { id: 'a1-u2-l1-e3', kind: 'choice', prompt: 'Sara has a brother. ___ brother is ten.', options: ['Her', 'His', 'Their', 'My'], answer: 0, explanation: { ar: 'سارة بنت، فبنقول her.', en: 'Sara is female, so it is her.' } },
            { id: 'a1-u2-l1-e4', kind: 'order', prompt: 'Put the words in order.', words: ['My', 'sister', 'lives', 'with', 'us'], answer: 'My sister lives with us', explanation: { ar: 'lives مع الفاعل المفرد.', en: 'Lives goes with a singular subject.' } },
            { id: 'a1-u2-l1-e5', kind: 'choice', prompt: 'Which sentence is correct?', options: ['They live with me.', 'They lives with me.', 'They is with me.', 'They living with me.'], answer: 0, explanation: { ar: 'مع they الفعل بيبقى live من غير s.', en: 'With they the verb is live, without s.' } },
            { id: 'a1-u2-l1-e6', kind: 'fill', prompt: 'Complete: This is Ali and this is ___ wife.', accepted: ['his'], explanation: { ar: 'علي راجل، فبنقول his.', en: 'Ali is male, so it is his.' } },
        ],
        feedback: {
            ar: 'ارسم شجرة عيلتك واكتب كل اسم بالإنجليزي. الرسمة دي هتفضل معاك.',
            en: 'Draw your family tree and write every name in English. That drawing will stay with you.',
        },
    },
    {
        id: 'a1-u2-l2',
        level: 'A1',
        unitId: 'a1-u2',
        order: 2,
        title: { ar: 'فيه وهناك: there is / there are', en: 'There is / there are' },
        skill: 'grammar',
        minutes: 14,
        difficulty: 2,
        objectives: [
            { ar: 'توصف اللي موجود في مكان.', en: 'Describe what is in a place.' },
            { ar: 'تختار is أو are حسب العدد.', en: 'Choose is or are by number.' },
            { ar: 'تنفي وت سأل بالصيغة دي.', en: 'Make negatives and questions with it.' },
        ],
        explanation: {
            ar: [
                'there is للمفرد: There is a table in the room.',
                'there are للجمع: There are two chairs.',
                'النفي: There isn’t / There aren’t. السؤال: Is there…? / Are there…?',
            ],
            en: [
                'There is for one thing: There is a table in the room.',
                'There are for more than one: There are two chairs.',
                'Negative: there isn’t / there aren’t. Question: is there…? / are there…?',
            ],
        },
        examples: [
            { text: 'There is a book on the table.', note: { ar: 'مفرد، فـis.', en: 'One thing, so is.' } },
            { text: 'There are three windows.', note: { ar: 'جمع، فـare.', en: 'More than one, so are.' } },
            { text: 'Is there a bank near here?', note: { ar: 'السؤال بتبدأ بالفعل.', en: 'The question starts with the verb.' } },
        ],
        exercises: [
            { id: 'a1-u2-l2-e1', kind: 'choice', prompt: '___ a lamp in my room.', options: ['There is', 'There are', 'There have', 'It is'], answer: 0, explanation: { ar: 'lamp مفرد، فـthere is.', en: 'Lamp is singular, so there is.' } },
            { id: 'a1-u2-l2-e2', kind: 'fill', prompt: 'Complete: There ___ two cats in the garden.', accepted: ['are'], explanation: { ar: 'cats جمع، فـare.', en: 'Cats is plural, so are.' } },
            { id: 'a1-u2-l2-e3', kind: 'choice', prompt: 'Which question is correct?', options: ['Is there a bank near here?', 'There is a bank near here?', 'Is a bank there near here?', 'Does there a bank near here?'], answer: 0, explanation: { ar: 'السؤال: Is there + الاسم.', en: 'The question form is "Is there + noun".' } },
            { id: 'a1-u2-l2-e4', kind: 'fill', prompt: 'Make it negative: There ___ any milk. (is/are + n’t)', accepted: ['isn’t', "isn't"], explanation: { ar: 'milk غير معدود، فبنستخدم isn’t.', en: 'Milk is uncountable, so it takes isn’t.' } },
            { id: 'a1-u2-l2-e5', kind: 'order', prompt: 'Put the words in order.', words: ['There', 'are', 'two', 'chairs', 'in', 'the', 'kitchen'], answer: 'There are two chairs in the kitchen', explanation: { ar: 'there are + العدد + الاسم + المكان.', en: 'There are + number + noun + place.' } },
            { id: 'a1-u2-l2-e6', kind: 'choice', prompt: 'Choose the correct sentence.', options: ['There isn’t a sofa in the room.', 'There not a sofa in the room.', 'There aren’t a sofa in the room.', 'There is no a sofa in the room.'], answer: 0, explanation: { ar: 'النفي: there isn’t + مفرد.', en: 'The negative is "there isn’t + singular".' } },
        ],
        feedback: {
            ar: 'القاعدة بسيطة: عدّ الحاجة الأول، وبعدين اختار is أو are.',
            en: 'The rule is simple: count first, then choose is or are.',
        },
    },
    {
        id: 'a1-u2-l3',
        level: 'A1',
        unitId: 'a1-u2',
        order: 3,
        title: { ar: 'in و on و at', en: 'in, on and at' },
        skill: 'grammar',
        minutes: 14,
        difficulty: 2,
        objectives: [
            { ar: 'تختار حرف المكان الصح.', en: 'Choose the right place preposition.' },
            { ar: 'تفرّق بين in the box وon the box.', en: 'Tell "in the box" from "on the box".' },
            { ar: 'تستخدم at مع الأماكن العامة والوقت.', en: 'Use at with public places and times.' },
        ],
        explanation: {
            ar: [
                'in جوه حاجة أو داخل مكان كبير: in the box, in Cairo.',
                'on على سطح: on the table, on the wall.',
                'at عند نقطة محددة أو مكان عام: at the door, at school، وكذلك مع الوقت: at seven.',
            ],
            en: [
                'In means inside something or within a big place: in the box, in Cairo.',
                'On means on a surface: on the table, on the wall.',
                'At is a point or a public place: at the door, at school, and with clock times: at seven.',
            ],
        },
        examples: [
            { text: 'The keys are in my bag.', note: { ar: 'جوه الشنطة.', en: 'Inside the bag.' } },
            { text: 'The cup is on the table.', note: { ar: 'على السطح.', en: 'On the surface.' } },
            { text: 'I will see you at the station.', note: { ar: 'مكان عام محدد.', en: 'A specific public place.' } },
        ],
        exercises: [
            { id: 'a1-u2-l3-e1', kind: 'choice', prompt: 'The book is ___ the table.', options: ['on', 'in', 'at', 'to'], answer: 0, explanation: { ar: 'على سطح، فـon.', en: 'On a surface, so on.' } },
            { id: 'a1-u2-l3-e2', kind: 'fill', prompt: 'Complete: The milk is ___ the fridge.', accepted: ['in'], explanation: { ar: 'جوه التلاجة، فـin.', en: 'Inside the fridge, so in.' } },
            { id: 'a1-u2-l3-e3', kind: 'choice', prompt: 'I meet my friend ___ school.', options: ['at', 'in', 'on', 'from'], answer: 0, explanation: { ar: 'at مع الأماكن العامة زي المدرسة.', en: 'At is used with public places like school.' } },
            { id: 'a1-u2-l3-e4', kind: 'order', prompt: 'Put the words in order.', words: ['My', 'phone', 'is', 'in', 'my', 'bag'], answer: 'My phone is in my bag', explanation: { ar: 'in لأن التليفون جوه الشنطة.', en: 'In, because the phone is inside the bag.' } },
            { id: 'a1-u2-l3-e5', kind: 'choice', prompt: 'Which is correct?', options: ['The picture is on the wall.', 'The picture is in the wall.', 'The picture is at the wall.', 'The picture is to the wall.'], answer: 0, explanation: { ar: 'الصورة على الحيطة، فـon.', en: 'A picture is on a wall.' } },
            { id: 'a1-u2-l3-e6', kind: 'fill', prompt: 'Complete: The bus stops ___ the corner.', accepted: ['at'], explanation: { ar: 'at مع نقطة محددة زي الناصية.', en: 'At marks a point, like the corner.' } },
        ],
        feedback: {
            ar: 'لو محتار: اسأل نفسك "جوه ولا على ولا عند نقطة؟" والإجابة هتحدد الحرف.',
            en: 'If you hesitate, ask yourself: inside, on a surface, or at a point? The answer picks the word.',
        },
    },
];
