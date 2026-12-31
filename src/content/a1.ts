/**
 * A1 — first package. Real content only: every lesson here teaches something,
 * every exercise has a checkable answer key, and the Arabic is written as a
 * teacher would say it, not translated word for word.
 */
import type { LevelPackage } from './types';

export const A1: LevelPackage = {
    version: 1,
    level: 'A1',
    title: { ar: 'المستوى المبتدئ', en: 'Beginner' },
    units: [
        {
            id: 'a1-u1',
            level: 'A1',
            order: 1,
            title: { ar: 'أول كلام', en: 'First words' },
            summary: { ar: 'تعرّف بنفسك، وتسلّم على الناس، وتقول إنت منين.', en: 'Introduce yourself, greet people, and say where you are from.' },
            lessonIds: ['a1-u1-l1'],
        },
    ],
    lessons: [
        {
            id: 'a1-u1-l1',
            level: 'A1',
            unitId: 'a1-u1',
            order: 1,
            title: { ar: 'إزيك؟ أنا…', en: 'Hello, I am…' },
            skill: 'vocabulary',
            minutes: 12,
            difficulty: 1,
            objectives: [
                { ar: 'تسلّم وتقول اسمك في جملة قصيرة.', en: 'Greet someone and give your name in a short sentence.' },
                { ar: 'تسأل حد اسمه إيه.', en: 'Ask someone their name.' },
                { ar: 'تفرّق بين "I am" و"You are".', en: 'Tell "I am" apart from "you are".' },
            ],
            explanation: {
                ar: [
                    'أول حاجة في أي لغة هي إنك تعرّف نفسك. في الإنجليزي أبسط شكل هو: I am + اسمك.',
                    'كلمة am بتيجي مع I بس. لو بتكلم حد تاني، بتقول you are.',
                    'السؤال عن الاسم بيتقال بطريقتين: What is your name? وهي الرسمية شوية، أو What’s your name? وهي اللي بتسمعها كل يوم.',
                ],
                en: [
                    'The first thing anyone needs in a language is to say who they are. The simplest English form is: I am + your name.',
                    'The word am goes with I only. When you speak about the other person, it is you are.',
                    'There are two ways to ask a name: "What is your name?" is a little more formal, and "What\'s your name?" is what you hear every day.',
                ],
            },
            examples: [
                { text: 'I am Nadia.', note: { ar: 'بسيطة ومباشرة، ومناسبة في أي مكان.', en: 'Simple and direct, and it works anywhere.' } },
                { text: 'You are Ali, right?', note: { ar: 'بتتأكد من الاسم بلطف.', en: 'Checking the name politely.' } },
                { text: 'What’s your name?', note: { ar: 'السؤال الأكثر استخدامًا.', en: 'The most common way to ask.' } },
            ],
            exercises: [
                {
                    id: 'a1-u1-l1-e1',
                    kind: 'choice',
                    prompt: 'Complete: ___ am Sami.',
                    options: ['I', 'You', 'He', 'They'],
                    answer: 0,
                    explanation: { ar: 'am بتيجي مع I بس، فالجملة لازم تبدأ بـ I.', en: 'Am belongs with I, so the sentence has to start with I.' },
                },
                {
                    id: 'a1-u1-l1-e2',
                    kind: 'choice',
                    prompt: 'Which sentence asks for a name?',
                    options: ['What’s your name?', 'How old are you?', 'Where are you from?', 'How are you?'],
                    answer: 0,
                    explanation: { ar: 'What’s your name? معناها إيه اسمك. الباقي بيسأل عن السن أو البلد أو الحال.', en: 'It asks for the name; the others ask about age, place or mood.' },
                },
                {
                    id: 'a1-u1-l1-e3',
                    kind: 'fill',
                    prompt: 'Complete with one word: You ___ Ali.',
                    accepted: ['are'],
                    explanation: { ar: 'مع you بنستخدم are، مش am.', en: 'With you the verb is are, not am.' },
                },
                {
                    id: 'a1-u1-l1-e4',
                    kind: 'order',
                    prompt: 'Put the words in order to introduce yourself.',
                    words: ['I', 'am', 'from', 'Cairo'],
                    answer: 'I am from Cairo',
                    explanation: { ar: 'الترتيب: الفاعل، الفعل، ثم المكان.', en: 'Subject, verb, then place.' },
                },
                {
                    id: 'a1-u1-l1-e5',
                    kind: 'choice',
                    prompt: 'Someone says "I am Hana." What do you say back?',
                    options: ['Nice to meet you.', 'You are welcome.', 'I am sorry.', 'See you later.'],
                    answer: 0,
                    explanation: { ar: 'أول مرة تقابل حد بتقول Nice to meet you، ومعناها تشرّفنا.', en: '"Nice to meet you" is what you say on meeting someone for the first time.' },
                },
                {
                    id: 'a1-u1-l1-e6',
                    kind: 'fill',
                    prompt: 'Complete the question with one word: What’s ___ name?',
                    accepted: ['your'],
                    explanation: { ar: 'بتسأل عن اسم اللي قدامك، فبتستخدم your.', en: 'You are asking about the other person, so it is your.' },
                },
            ],
            feedback: {
                ar: 'لو عرفت تعرّف بنفسك وتسأل عن الاسم، إنت خلصت أهم خطوة في أول مستوى. كرّر الجُمل بصوت عالي مرة كل يوم.',
                en: 'If you can introduce yourself and ask a name, you have done the most important step of the first level. Say the sentences out loud once a day.',
            },
        },
    ],
    vocabulary: [
        { id: 'a1-w-name', level: 'A1', word: 'name', meaning: { ar: 'اسم' }, ipa: '/neɪm/', example: 'My name is Omar.', category: 'introductions' },
        { id: 'a1-w-hello', level: 'A1', word: 'hello', meaning: { ar: 'أهلاً / سلام' }, ipa: '/həˈləʊ/', example: 'Hello, I am Sara.', category: 'greetings' },
        { id: 'a1-w-meet', level: 'A1', word: 'meet', meaning: { ar: 'يقابل' }, ipa: '/miːt/', example: 'Nice to meet you.', category: 'greetings' },
        { id: 'a1-w-from', level: 'A1', word: 'from', meaning: { ar: 'من' }, ipa: '/frɒm/', example: 'I am from Egypt.', category: 'introductions' },
        { id: 'a1-w-friend', level: 'A1', word: 'friend', meaning: { ar: 'صاحب' }, ipa: '/frend/', example: 'This is my friend Ali.', category: 'people' },
        { id: 'a1-w-teacher', level: 'A1', word: 'teacher', meaning: { ar: 'مدرّس' }, ipa: '/ˈtiːtʃə/', example: 'She is a teacher.', category: 'people' },
        { id: 'a1-w-city', level: 'A1', word: 'city', meaning: { ar: 'مدينة' }, ipa: '/ˈsɪti/', example: 'Cairo is a big city.', category: 'places' },
        { id: 'a1-w-thanks', level: 'A1', word: 'thank you', meaning: { ar: 'شكرًا' }, ipa: '/ˈθæŋk juː/', example: 'Thank you very much.', category: 'greetings' },
    ],
    grammar: [
        {
            id: 'a1-g-be',
            level: 'A1',
            title: { ar: 'فعل be: am / is / are', en: 'The verb be: am / is / are' },
            explanation: {
                ar: [
                    'فعل be هو أول فعل في الإنجليزي، وليه شكل مختلف مع كل ضمير.',
                    'I معاها am، وyou وwe وthey معاهم are، وhe وshe وit معاهم is.',
                    'الفعل ده مش بنحذفه: الجملة الإسمية في الإنجليزي لازم يكون فيها فعل.',
                ],
                en: [
                    'Be is the first verb in English, and it changes with the subject.',
                    'I takes am, you/we/they take are, and he/she/it take is.',
                    'It cannot be left out: an English sentence needs a verb.',
                ],
            },
            examples: ['I am ready.', 'You are late.', 'She is a doctor.', 'They are here.'],
            commonMistakes: [
                { wrong: 'I from Egypt.', right: 'I am from Egypt.', why: { ar: 'نسيت فعل be؛ من غير am الجملة مش كاملة.', en: 'The verb be is missing; without am the sentence is incomplete.' } },
                { wrong: 'He are my friend.', right: 'He is my friend.', why: { ar: 'he بتاخد is مش are.', en: 'He takes is, not are.' } },
            ],
            practiceIds: ['a1-u1-l1-e1', 'a1-u1-l1-e3'],
        },
    ],
};
