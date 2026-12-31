/**
 * A1 — beginner. Two units written at full depth so far; the rest of the level
 * follows in the same phase. Every lesson teaches, every exercise has a key.
 */
import type { LevelPackage } from './types';
import { A1_U1_LESSONS } from './a1-u1';
import { A1_U2_LESSONS } from './a1-u2';

export const A1: LevelPackage = {
    version: 2,
    level: 'A1',
    title: { ar: 'المستوى المبتدئ', en: 'Beginner' },
    units: [
        {
            id: 'a1-u1',
            level: 'A1',
            order: 1,
            title: { ar: 'أول كلام', en: 'First words' },
            summary: { ar: 'تعرّف بنفسك، وتسلّم على الناس، وتقول إنت منين، وتعدّ للعشرة.', en: 'Introduce yourself, greet people, say where you are from and count to ten.' },
            lessonIds: A1_U1_LESSONS.map((l) => l.id),
        },
        {
            id: 'a1-u2',
            level: 'A1',
            order: 2,
            title: { ar: 'في البيت', en: 'At home' },
            summary: { ar: 'العيلة، واللي موجود في البيت، وحروف المكان.', en: 'Family, what is in the house, and place prepositions.' },
            lessonIds: A1_U2_LESSONS.map((l) => l.id),
        },
    ],
    lessons: [...A1_U1_LESSONS, ...A1_U2_LESSONS],
    vocabulary: [
        { id: 'a1-w-name', level: 'A1', word: 'name', meaning: { ar: 'اسم' }, ipa: '/neɪm/', example: 'My name is Omar.', category: 'introductions' },
        { id: 'a1-w-hello', level: 'A1', word: 'hello', meaning: { ar: 'أهلاً / سلام' }, ipa: '/həˈləʊ/', example: 'Hello, I am Sara.', category: 'greetings' },
        { id: 'a1-w-meet', level: 'A1', word: 'meet', meaning: { ar: 'يقابل' }, ipa: '/miːt/', example: 'Nice to meet you.', category: 'greetings' },
        { id: 'a1-w-from', level: 'A1', word: 'from', meaning: { ar: 'من' }, ipa: '/frɒm/', example: 'I am from Egypt.', category: 'introductions' },
        { id: 'a1-w-friend', level: 'A1', word: 'friend', meaning: { ar: 'صاحب' }, ipa: '/frend/', example: 'This is my friend Ali.', category: 'people' },
        { id: 'a1-w-teacher', level: 'A1', word: 'teacher', meaning: { ar: 'مدرّس' }, ipa: '/ˈtiːtʃə/', example: 'She is a teacher.', category: 'people' },
        { id: 'a1-w-city', level: 'A1', word: 'city', meaning: { ar: 'مدينة' }, ipa: '/ˈsɪti/', example: 'Cairo is a big city.', category: 'places' },
        { id: 'a1-w-thanks', level: 'A1', word: 'thank you', meaning: { ar: 'شكرًا' }, ipa: '/ˈθæŋk juː/', example: 'Thank you very much.', category: 'greetings' },
        { id: 'a1-w-three', level: 'A1', word: 'three', meaning: { ar: 'ثلاثة' }, ipa: '/θriː/', example: 'I have three books.', category: 'numbers' },
        { id: 'a1-w-seven', level: 'A1', word: 'seven', meaning: { ar: 'سبعة' }, ipa: '/ˈsevn/', example: 'She is seven years old.', category: 'numbers' },
        { id: 'a1-w-year', level: 'A1', word: 'year', meaning: { ar: 'سنة' }, ipa: '/jɪə/', example: 'He is ten years old.', category: 'time' },
        { id: 'a1-w-old', level: 'A1', word: 'old', meaning: { ar: 'قديم / عجوز (في السن)' }, ipa: '/əʊld/', example: 'How old are you?', category: 'time' },
        { id: 'a1-w-mother', level: 'A1', word: 'mother', meaning: { ar: 'أم' }, ipa: '/ˈmʌðə/', example: 'My mother is a doctor.', category: 'family' },
        { id: 'a1-w-father', level: 'A1', word: 'father', meaning: { ar: 'أب' }, ipa: '/ˈfɑːðə/', example: 'His father works here.', category: 'family' },
        { id: 'a1-w-sister', level: 'A1', word: 'sister', meaning: { ar: 'أخت' }, ipa: '/ˈsɪstə/', example: 'My sister is six.', category: 'family' },
        { id: 'a1-w-brother', level: 'A1', word: 'brother', meaning: { ar: 'أخ' }, ipa: '/ˈbrʌðə/', example: 'I have two brothers.', category: 'family' },
        { id: 'a1-w-house', level: 'A1', word: 'house', meaning: { ar: 'بيت' }, ipa: '/haʊs/', example: 'Our house is small.', category: 'home' },
        { id: 'a1-w-table', level: 'A1', word: 'table', meaning: { ar: 'ترابيزة' }, ipa: '/ˈteɪbl/', example: 'The book is on the table.', category: 'home' },
        { id: 'a1-w-chair', level: 'A1', word: 'chair', meaning: { ar: 'كرسي' }, ipa: '/tʃeə/', example: 'There are two chairs.', category: 'home' },
        { id: 'a1-w-kitchen', level: 'A1', word: 'kitchen', meaning: { ar: 'مطبخ' }, ipa: '/ˈkɪtʃɪn/', example: 'The milk is in the kitchen.', category: 'home' },
        { id: 'a1-w-door', level: 'A1', word: 'door', meaning: { ar: 'باب' }, ipa: '/dɔː/', example: 'She is at the door.', category: 'home' },
        { id: 'a1-w-coffee', level: 'A1', word: 'coffee', meaning: { ar: 'قهوة' }, ipa: '/ˈkɒfi/', example: 'A coffee is fifteen pounds.', category: 'food' },
        { id: 'a1-w-open', level: 'A1', word: 'open', meaning: { ar: 'يفتح / مفتوح' }, ipa: '/ˈəʊpən/', example: 'The cafe is open at nine.', category: 'daily' },
        { id: 'a1-w-closed', level: 'A1', word: 'closed', meaning: { ar: 'مقفول' }, ipa: '/kləʊzd/', example: 'We are closed on Friday.', category: 'daily' },
    ],
    grammar: [
        {
            id: 'a1-g-be',
            level: 'A1',
            title: { ar: 'فعل be: am / is / are', en: 'The verb be: am / is / are' },
            explanation: {
                ar: ['فعل be هو أول فعل في الإنجليزي، وليه شكل مختلف مع كل ضمير.', 'I معاها am، وyou وwe وthey معاهم are، وhe وshe وit معاهم is.', 'الفعل ده مش بنحذفه: الجملة الإسمية في الإنجليزي لازم يكون فيها فعل.'],
                en: ['Be is the first verb in English, and it changes with the subject.', 'I takes am, you/we/they take are, and he/she/it take is.', 'It cannot be left out: an English sentence needs a verb.'],
            },
            examples: ['I am ready.', 'You are late.', 'She is a doctor.', 'They are here.'],
            commonMistakes: [
                { wrong: 'I from Egypt.', right: 'I am from Egypt.', why: { ar: 'نسيت فعل be؛ من غير am الجملة مش كاملة.', en: 'The verb be is missing; without am the sentence is incomplete.' } },
                { wrong: 'He are my friend.', right: 'He is my friend.', why: { ar: 'he بتاخد is مش are.', en: 'He takes is, not are.' } },
            ],
            practiceIds: ['a1-u1-l1-e1', 'a1-u1-l1-e3', 'a1-u1-l6-e1'],
        },
        {
            id: 'a1-g-articles',
            level: 'A1',
            title: { ar: 'a و an و the', en: 'a, an and the' },
            explanation: {
                ar: ['a قبل الصوت الساكن، وan قبل الصوت المتحرك.', 'the لما الحاجة معروفة للطرفين، أو اتذكرت قبل كده.'],
                en: ['A before a consonant sound, an before a vowel sound.', 'The when both people know the thing, or it was already mentioned.'],
            },
            examples: ['a book', 'an apple', 'an hour', 'the book on the table'],
            commonMistakes: [
                { wrong: 'a hour', right: 'an hour', why: { ar: 'hour بتبدأ بصوت متحرك لأن الـh مش بتنطق.', en: 'Hour starts with a vowel sound because the h is silent.' } },
                { wrong: 'an university', right: 'a university', why: { ar: 'university بتبدأ بصوت "يو" الساكن.', en: 'University starts with the consonant sound "y".' } },
            ],
            practiceIds: ['a1-u1-l3-e1', 'a1-u1-l3-e2', 'a1-u1-l3-e3'],
        },
        {
            id: 'a1-g-plural',
            level: 'A1',
            title: { ar: 'الجمع', en: 'Plurals' },
            explanation: {
                ar: ['أغلب الأسماء بتاخد s، وفيه جموع شاذة لازم تتحفظ.', 'مع الجمع الفعل بيبقى are أو have.'],
                en: ['Most nouns add s; a few plurals are irregular and must be learned.', 'With a plural subject the verb is are or have.'],
            },
            examples: ['books', 'children', 'men', 'people'],
            commonMistakes: [
                { wrong: 'three childs', right: 'three children', why: { ar: 'child جمعها children.', en: 'The plural of child is children.' } },
                { wrong: 'The men is here.', right: 'The men are here.', why: { ar: 'men جمع فالفعل are.', en: 'Men is plural, so the verb is are.' } },
            ],
            practiceIds: ['a1-u1-l4-e2', 'a1-u1-l4-e3', 'a1-u1-l6-e3'],
        },
        {
            id: 'a1-g-there',
            level: 'A1',
            title: { ar: 'there is / there are', en: 'there is / there are' },
            explanation: {
                ar: ['there is للمفرد، وthere are للجمع.', 'النفي isn’t / aren’t، والسؤال بيبدأ بـIs/Are there.'],
                en: ['There is for one thing, there are for more than one.', 'Negative isn’t / aren’t; questions start with Is/Are there.'],
            },
            examples: ['There is a lamp.', 'There are two chairs.', 'Is there a bank near here?'],
            commonMistakes: [
                { wrong: 'There are a lamp.', right: 'There is a lamp.', why: { ar: 'lamp مفرد فالفعل is.', en: 'Lamp is singular, so the verb is is.' } },
                { wrong: 'There have two cats.', right: 'There are two cats.', why: { ar: 'الصيغة there are مش there have.', en: 'The form is there are, not there have.' } },
            ],
            practiceIds: ['a1-u2-l2-e1', 'a1-u2-l2-e2', 'a1-u2-l2-e3'],
        },
        {
            id: 'a1-g-prepositions',
            level: 'A1',
            title: { ar: 'حروف المكان: in / on / at', en: 'Place prepositions: in, on, at' },
            explanation: {
                ar: ['in جوه، on على السطح، at عند نقطة أو مكان عام.', 'نفس الحروف بتيجي مع الوقت كمان: at seven, in the morning.'],
                en: ['In is inside, on is on a surface, at is a point or a public place.', 'The same words appear with time: at seven, in the morning.'],
            },
            examples: ['in the box', 'on the table', 'at the door', 'at seven'],
            commonMistakes: [
                { wrong: 'on the fridge (for milk)', right: 'in the fridge', why: { ar: 'اللبن جوه التلاجة مش على سطحها.', en: 'Milk is inside the fridge, not on its surface.' } },
                { wrong: 'in school (meeting a friend)', right: 'at school', why: { ar: 'at مع الأماكن العامة زي المدرسة.', en: 'At is used for public places like school.' } },
            ],
            practiceIds: ['a1-u2-l3-e1', 'a1-u2-l3-e2', 'a1-u2-l3-e3'],
        },
    ],
};
