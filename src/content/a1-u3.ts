/** A1, unit 3 — food and drink: ordering, likes, and a menu to read. */
import type { Lesson } from './types';

import { A1_LISTENING_LESSONS } from './a1-listening';

export const A1_U3_LESSONS: Lesson[] = [
    {
        id: 'a1-u3-l1',
        level: 'A1',
        unitId: 'a1-u3',
        order: 1,
        title: { ar: 'أكل وشرب', en: 'Food and drink' },
        skill: 'vocabulary',
        minutes: 12,
        difficulty: 1,
        objectives: [
            { ar: 'تسمّي أكل وشرب أساسي.', en: 'Name basic food and drink.' },
            { ar: 'تقول عايز إيه في كافيه.', en: 'Say what you want in a cafe.' },
            { ar: 'تسأل عن السعر.', en: 'Ask for the price.' },
        ],
        explanation: {
            ar: [
                'أساسيات الأكل: bread, rice, chicken, fish, egg, cheese. والشرب: water, tea, coffee, juice.',
                'الطلب المهذب بيبقى: I would like… أو I’d like…، وأبسط منها Can I have…?',
                'السؤال عن السعر: How much is it? والجواب: It is ten pounds.',
            ],
            en: [
                'Food basics: bread, rice, chicken, fish, egg, cheese. Drink: water, tea, coffee, juice.',
                'A polite order is "I would like…" or "I\'d like…"; simpler still is "Can I have…?"',
                'Asking a price: "How much is it?" The answer: "It is ten pounds."',
            ],
        },
        examples: [
            { text: 'I’d like a coffee, please.', note: { ar: 'الطلب المهذب، وplease بتخليه ألطف.', en: 'A polite order, and please softens it.' } },
            { text: 'Can I have the chicken?', note: { ar: 'مباشرة ومقبولة في أي كافيه.', en: 'Direct and perfectly acceptable in a cafe.' } },
            { text: 'How much is the juice?', note: { ar: 'سؤال السعر.', en: 'Asking the price.' } },
        ],
        exercises: [
            { id: 'a1-u3-l1-e1', kind: 'match', prompt: 'Match each word with its Arabic meaning.', pairs: [{ left: 'bread', right: 'عيش' }, { left: 'water', right: 'مياه' }, { left: 'chicken', right: 'فراخ' }, { left: 'tea', right: 'شاي' }], explanation: { ar: 'دي كلمات هتسمعها كل يوم، احفظها كوحدة واحدة.', en: 'These come up every day; learn them as one set.' } },
            { id: 'a1-u3-l1-e2', kind: 'choice', prompt: 'Which is the polite way to order?', options: ['I’d like a tea, please.', 'Give me tea.', 'Tea now.', 'I tea.'], answer: 0, explanation: { ar: 'I’d like + please هي الصيغة المهذبة.', en: '"I’d like … please" is the polite form.' } },
            { id: 'a1-u3-l1-e3', kind: 'fill', prompt: 'Complete the question: How ___ is the coffee?', accepted: ['much'], explanation: { ar: 'السعر بنسأل عنه بـhow much.', en: 'Prices are asked with "how much".' } },
            { id: 'a1-u3-l1-e4', kind: 'order', prompt: 'Put the words in order.', words: ['I', 'would', 'like', 'a', 'coffee'], answer: 'I would like a coffee', explanation: { ar: 'would like + الاسم.', en: 'Would like + the thing.' } },
            { id: 'a1-u3-l1-e5', kind: 'choice', prompt: 'You want fish, not chicken. What do you say?', options: ['Can I have the fish, please?', 'Can I have the chicken, please?', 'I am fish.', 'The fish is me.'], answer: 0, explanation: { ar: 'بتطلب اللي إنت عايزه بالاسم.', en: 'You order the thing you actually want.' } },
            { id: 'a1-u3-l1-e6', kind: 'fill', prompt: 'Complete: It is ten ___ (money).', accepted: ['pounds'], explanation: { ar: 'الجنيه المصري في الكلام اليومي pounds.', en: 'In everyday speech the currency is pounds.' } },
        ],
        feedback: {
            ar: 'اطلب حاجة بالإنجليزي المرة الجاية وإنت في كافيه، حتى لو في سرك. الطلب بيتحسن بالتكرار.',
            en: 'Order something in English next time you are in a cafe, even silently. Ordering improves with repetition.',
        },
    },
    {
        id: 'a1-u3-l2',
        level: 'A1',
        unitId: 'a1-u3',
        order: 2,
        title: { ar: 'أحب وماحبش', en: 'I like and I don’t like' },
        skill: 'grammar',
        minutes: 14,
        difficulty: 2,
        objectives: [
            { ar: 'تقول بتحب إيه وبتحبش إيه.', en: 'Say what you like and do not like.' },
            { ar: 'تستخدم don’t مع I وyou وwe وthey.', en: 'Use don’t with I, you, we and they.' },
            { ar: 'تسأل حد ب يحب إيه.', en: 'Ask someone what they like.' },
        ],
        explanation: {
            ar: [
                'الإيجاب: I like coffee. والفعل بياخد ing لو جاي بعده فعل تاني: I like reading.',
                'النفي: I don’t like tea. وdon’t بتيجي مع I وyou وwe وthey، وdoesn’t مع he وshe وit.',
                'السؤال: Do you like fish? والجواب القصير: Yes, I do. أو No, I don’t.',
            ],
            en: [
                'Positive: I like coffee. If a verb follows, it takes -ing: I like reading.',
                'Negative: I don’t like tea. Don’t goes with I/you/we/they; doesn’t goes with he/she/it.',
                'Question: Do you like fish? Short answer: Yes, I do. / No, I don’t.',
            ],
        },
        examples: [
            { text: 'I like tea but I don’t like coffee.', note: { ar: 'الإيجاب والنفي في جملة واحدة.', en: 'Positive and negative in one sentence.' } },
            { text: 'She doesn’t like fish.', note: { ar: 'she بتاخد doesn’t.', en: 'She takes doesn’t.' } },
            { text: 'Do you like reading?', note: { ar: 'سؤال بـDo، والفعل بـing.', en: 'A Do question, with the verb in -ing.' } },
        ],
        exercises: [
            { id: 'a1-u3-l2-e1', kind: 'choice', prompt: 'Choose the correct sentence.', options: ['I don’t like tea.', 'I not like tea.', 'I doesn’t like tea.', 'I no like tea.'], answer: 0, explanation: { ar: 'مع I بنستخدم don’t.', en: 'With I the negative is don’t.' } },
            { id: 'a1-u3-l2-e2', kind: 'fill', prompt: 'Complete: She ___ like fish. (negative, one word)', accepted: ['doesn’t', "doesn't"], explanation: { ar: 'مع she بنستخدم doesn’t.', en: 'With she the negative is doesn’t.' } },
            { id: 'a1-u3-l2-e3', kind: 'choice', prompt: 'Which question is correct?', options: ['Do you like coffee?', 'You like coffee?', 'Are you like coffee?', 'Does you like coffee?'], answer: 0, explanation: { ar: 'مع you السؤال بيبدأ بـDo.', en: 'With you the question starts with Do.' } },
            { id: 'a1-u3-l2-e4', kind: 'order', prompt: 'Put the words in order.', words: ['I', 'like', 'reading', 'books'], answer: 'I like reading books', explanation: { ar: 'like + الفعل بـing.', en: 'Like + verb in -ing.' } },
            { id: 'a1-u3-l2-e5', kind: 'fill', prompt: 'Answer with two words: Do you like tea? (yes)', accepted: ['yes i do', 'yes, i do'], explanation: { ar: 'الجواب القصير: Yes, I do.', en: 'The short answer is "Yes, I do".' } },
            { id: 'a1-u3-l2-e6', kind: 'choice', prompt: 'Choose the correct sentence.', options: ['They don’t like coffee.', 'They doesn’t like coffee.', 'They not like coffee.', 'They no like coffee.'], answer: 0, explanation: { ar: 'مع they بنستخدم don’t.', en: 'With they the negative is don’t.' } },
        ],
        feedback: {
            ar: 'القاعدة كلها في سطر: don’t مع I وyou وwe وthey، وdoesn’t مع he وshe وit.',
            en: 'The whole rule is one line: don’t with I/you/we/they, doesn’t with he/she/it.',
        },
    },
    {
        id: 'a1-u3-l3',
        level: 'A1',
        unitId: 'a1-u3',
        order: 3,
        title: { ar: 'قراءة قصيرة: منيو', en: 'A short reading: the menu' },
        skill: 'reading',
        minutes: 15,
        difficulty: 2,
        objectives: [
            { ar: 'تقرا منيو وتلاقي السعر.', en: 'Read a menu and find a price.' },
            { ar: 'تفرّق بين الأكل والشرب في قائمة.', en: 'Tell food from drink in a list.' },
            { ar: 'تجاوب على سؤالين من نص واحد.', en: 'Answer two questions from one text.' },
        ],
        explanation: {
            ar: [
                'المنيو قائمة قصيرة، مش نص أدبي. دور على الكلمة اللي في السؤال واقرا اللي جنبها.',
                'السعر بيبقى جنب اسم الأكلة، والعملة بعد الرقم.',
                'لو السؤال بيسأل عن الأرخص، قارن الأرقام مش الأسماء.',
            ],
            en: [
                'A menu is a short list, not a story. Find the word from the question and read what is next to it.',
                'The price sits beside the dish name, with the currency after the number.',
                'If the question asks for the cheapest, compare numbers, not names.',
            ],
        },
        examples: [
            { text: 'Tea — 8 pounds', note: { ar: 'الاسم الأول وبعده السعر.', en: 'The name first, the price after.' } },
            { text: 'Chicken and rice — 45 pounds', note: { ar: 'طبق كامل بسعر واحد.', en: 'A full dish at one price.' } },
            { text: 'Water — 5 pounds', note: { ar: 'أرخص حاجة في القائمة.', en: 'The cheapest thing on the list.' } },
        ],
        exercises: [
            {
                id: 'a1-u3-l3-e1',
                kind: 'reading',
                prompt: 'How much is the chicken and rice?',
                passage: 'Menu. Tea 8 pounds. Coffee 12 pounds. Water 5 pounds. Bread 4 pounds. Chicken and rice 45 pounds. Fish and rice 50 pounds.',
                options: ['45 pounds', '50 pounds', '12 pounds', '4 pounds'],
                answer: 0,
                explanation: { ar: 'جنب Chicken and rice مكتوب 45.', en: 'The line for chicken and rice says 45.' },
            },
            {
                id: 'a1-u3-l3-e2',
                kind: 'reading',
                prompt: 'What is the cheapest drink?',
                passage: 'Menu. Tea 8 pounds. Coffee 12 pounds. Water 5 pounds. Bread 4 pounds. Chicken and rice 45 pounds. Fish and rice 50 pounds.',
                options: ['Water', 'Tea', 'Coffee', 'Bread'],
                answer: 0,
                explanation: { ar: 'أرخص شراب هو المياه بـ5. العيش أرخص بس ده أكل مش شراب.', en: 'Water is the cheapest drink at 5; bread is cheaper but it is food, not a drink.' },
            },
            {
                id: 'a1-u3-l3-e3',
                kind: 'reading',
                prompt: 'Which two dishes cost the most?',
                passage: 'Menu. Tea 8 pounds. Coffee 12 pounds. Water 5 pounds. Bread 4 pounds. Chicken and rice 45 pounds. Fish and rice 50 pounds.',
                options: ['Fish and rice, then chicken and rice', 'Tea and coffee', 'Water and bread', 'Chicken and rice, then fish and rice'],
                answer: 0,
                explanation: { ar: 'الأغلى Fish and rice بـ50، وبعده Chicken and rice بـ45.', en: 'Fish and rice is 50, then chicken and rice at 45.' },
            },
            { id: 'a1-u3-l3-e4', kind: 'fill', prompt: 'From the menu: a coffee is twelve ___.', accepted: ['pounds'], explanation: { ar: 'العملة pounds.', en: 'The currency is pounds.' } },
            { id: 'a1-u3-l3-e5', kind: 'choice', prompt: 'You have ten pounds and you are thirsty. What can you buy?', options: ['Tea', 'Coffee', 'Fish and rice', 'Chicken and rice'], answer: 0, explanation: { ar: 'الشاي بـ8، يعني في حدود العشرة. القهوة بـ12 أغلى من اللي معاك.', en: 'Tea is 8, within ten. Coffee at 12 is more than you have.' } },
            { id: 'a1-u3-l3-e6', kind: 'order', prompt: 'Put the words in order to order politely.', words: ['Can', 'I', 'have', 'a', 'tea', 'please'], answer: 'Can I have a tea please', explanation: { ar: 'الصيغة المهذبة للطلب.', en: 'The polite ordering form.' } },
        ],
        feedback: {
            ar: 'المنيو أسهل قراءة في التطبيق: بتدور على كلمة واحدة وتقرا اللي جنبها. جرّب ده على أي قائمة قدامك.',
            en: 'A menu is the easiest reading there is: find one word, read what is next to it. Try it on any list you meet.',
        },
    },
    ...A1_LISTENING_LESSONS.filter((l) => l.unitId === 'a1-u3'),
];
