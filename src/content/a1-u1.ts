/**
 * A1, unit 1 — first words. Six lessons: introductions, numbers and age,
 * a/an, plurals, a short reading, and a review that mixes everything.
 */
import type { Lesson } from './types';

export const A1_U1_LESSONS: Lesson[] = [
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
            { id: 'a1-u1-l1-e1', kind: 'choice', prompt: 'Complete: ___ am Sami.', options: ['I', 'You', 'He', 'They'], answer: 0, explanation: { ar: 'am بتيجي مع I بس، فالجملة لازم تبدأ بـ I.', en: 'Am belongs with I, so the sentence has to start with I.' } },
            { id: 'a1-u1-l1-e2', kind: 'choice', prompt: 'Which sentence asks for a name?', options: ['What’s your name?', 'How old are you?', 'Where are you from?', 'How are you?'], answer: 0, explanation: { ar: 'What’s your name? معناها إيه اسمك. الباقي بيسأل عن السن أو البلد أو الحال.', en: 'It asks for the name; the others ask about age, place or mood.' } },
            { id: 'a1-u1-l1-e3', kind: 'fill', prompt: 'Complete with one word: You ___ Ali.', accepted: ['are'], explanation: { ar: 'مع you بنستخدم are، مش am.', en: 'With you the verb is are, not am.' } },
            { id: 'a1-u1-l1-e4', kind: 'order', prompt: 'Put the words in order to introduce yourself.', words: ['I', 'am', 'from', 'Cairo'], answer: 'I am from Cairo', explanation: { ar: 'الترتيب: الفاعل، الفعل، ثم المكان.', en: 'Subject, verb, then place.' } },
            { id: 'a1-u1-l1-e5', kind: 'choice', prompt: 'Someone says "I am Hana." What do you say back?', options: ['Nice to meet you.', 'You are welcome.', 'I am sorry.', 'See you later.'], answer: 0, explanation: { ar: 'أول مرة تقابل حد بتقول Nice to meet you، ومعناها تشرّفنا.', en: '"Nice to meet you" is what you say on meeting someone for the first time.' } },
            { id: 'a1-u1-l1-e6', kind: 'fill', prompt: 'Complete the question with one word: What’s ___ name?', accepted: ['your'], explanation: { ar: 'بتسأل عن اسم اللي قدامك، فبتستخدم your.', en: 'You are asking about the other person, so it is your.' } },
        ],
        feedback: {
            ar: 'لو عرفت تعرّف بنفسك وتسأل عن الاسم، إنت خلصت أهم خطوة في أول مستوى. كرّر الجُمل بصوت عالي مرة كل يوم.',
            en: 'If you can introduce yourself and ask a name, you have done the most important step of the first level. Say the sentences out loud once a day.',
        },
    },
    {
        id: 'a1-u1-l2',
        level: 'A1',
        unitId: 'a1-u1',
        order: 2,
        title: { ar: 'الأرقام والسن', en: 'Numbers and age' },
        skill: 'vocabulary',
        minutes: 12,
        difficulty: 1,
        objectives: [
            { ar: 'تقول الأرقام من واحد لعشرة.', en: 'Say the numbers from one to ten.' },
            { ar: 'تسأل عن السن وتجاوب.', en: 'Ask about age and answer.' },
            { ar: 'تسمع رقم وتكتبه صح.', en: 'Hear a number and write it correctly.' },
        ],
        explanation: {
            ar: [
                'الأرقام من واحد لعشرة: one, two, three, four, five, six, seven, eight, nine, ten.',
                'سؤال السن ثابت: How old are you? والجواب: I am + الرقم + years old.',
                'خد بالك: بنقول I am twenty-five، والرقم بييجي بعد الفعل على طول.',
            ],
            en: [
                'The numbers one to ten: one, two, three, four, five, six, seven, eight, nine, ten.',
                'Asking age is fixed: "How old are you?" The answer is "I am + number + years old".',
                'Note the order: "I am twenty-five" — the number comes straight after the verb.',
            ],
        },
        examples: [
            { text: 'I am twenty-five years old.', note: { ar: 'الطريقة الكاملة والواضحة.', en: 'The full, clear way.' } },
            { text: 'How old is your brother?', note: { ar: 'نفس السؤال بس عن حد تاني.', en: 'The same question about someone else.' } },
            { text: 'I have two sisters.', note: { ar: 'الرقم بيوصف عدد الناس.', en: 'The number describes how many people.' } },
        ],
        exercises: [
            { id: 'a1-u1-l2-e1', kind: 'match', prompt: 'Match each number with its word.', pairs: [{ left: '3', right: 'three' }, { left: '5', right: 'five' }, { left: '8', right: 'eight' }, { left: '10', right: 'ten' }], explanation: { ar: 'الأرقام المكتوبة بالحروف لازم تتقري بسرعة من غير تفكير.', en: 'Number words should be recognised instantly, without counting.' } },
            { id: 'a1-u1-l2-e2', kind: 'choice', prompt: 'How do you answer "How old are you?"', options: ['I am ten years old.', 'I have ten years.', 'I am ten years.', 'My age ten.'], answer: 0, explanation: { ar: 'الصيغة الصح: I am + الرقم + years old.', en: 'The correct form is "I am + number + years old".' } },
            { id: 'a1-u1-l2-e3', kind: 'fill', prompt: 'Write the number in words: I have ___ brothers. (3)', accepted: ['three'], explanation: { ar: 'الرقم 3 بيتكتب three.', en: 'The number 3 is written three.' } },
            { id: 'a1-u1-l2-e4', kind: 'choice', prompt: 'Which sentence is correct?', options: ['She is seven years old.', 'She have seven years.', 'She is seven years.', 'She seven years old.'], answer: 0, explanation: { ar: 'مع she بنستخدم is، وyears old بتكمل الجملة.', en: 'She takes is, and "years old" completes the phrase.' } },
            { id: 'a1-u1-l2-e5', kind: 'order', prompt: 'Put the words in order.', words: ['My', 'sister', 'is', 'six'], answer: 'My sister is six', explanation: { ar: 'الترتيب: صاحب الجملة، الفعل، الرقم.', en: 'The order is: who, the verb, the number.' } },
            { id: 'a1-u1-l2-e6', kind: 'fill', prompt: 'Complete the question: How ___ are you?', accepted: ['old'], explanation: { ar: 'السؤال عن السن بيبقى How old.', en: 'Age is asked with "how old".' } },
        ],
        feedback: {
            ar: 'الأرقام هترجع كتير في كل درس جاي، خصوصًا في الوقت والفلوس. لو لخبطت، عدّ من واحد بصوت عالي قبل ما تجاوب.',
            en: 'Numbers come back in every later lesson, especially with times and prices. If you hesitate, count from one out loud before answering.',
        },
    },
    {
        id: 'a1-u1-l3',
        level: 'A1',
        unitId: 'a1-u1',
        order: 3,
        title: { ar: 'a و an و the', en: 'a, an and the' },
        skill: 'grammar',
        minutes: 14,
        difficulty: 2,
        objectives: [
            { ar: 'تختار بين a وan حسب الصوت الأول للكلمة.', en: 'Choose between a and an by the first sound of the word.' },
            { ar: 'تعرف إمتى تستخدم the.', en: 'Know when to use the.' },
            { ar: 'تصلّح جملة ناقصة أداة.', en: 'Fix a sentence with a missing article.' },
        ],
        explanation: {
            ar: [
                'a بتيجي قبل الكلمة اللي بتبدأ بصوت ساكن: a book, a car, a teacher.',
                'an بتيجي قبل الصوت المتحرك: an apple, an egg, an hour. خد بالك: hour بتبدأ بصوت متحرك رغم إن حرفها h.',
                'the بنستخدمها لما الحاجة معروفة للطرفين: the book on the table. أول مرة تذكر حاجة استخدم a، وتاني مرة the.',
            ],
            en: [
                'A comes before a consonant sound: a book, a car, a teacher.',
                'An comes before a vowel sound: an apple, an egg, an hour. Note that hour starts with a vowel sound even though it begins with h.',
                'The is for something both of you already know: the book on the table. Mention it first with a, and again with the.',
            ],
        },
        examples: [
            { text: 'I have a pen and an eraser.', note: { ar: 'a قبل الصوت الساكن، an قبل المتحرك.', en: 'A before a consonant sound, an before a vowel sound.' } },
            { text: 'She is an engineer.', note: { ar: 'engineer بتبدأ بصوت متحرك.', en: 'Engineer begins with a vowel sound.' } },
            { text: 'The teacher is here.', note: { ar: 'مدرّس معروف للطرفين.', en: 'A teacher both people already know.' } },
        ],
        exercises: [
            { id: 'a1-u1-l3-e1', kind: 'choice', prompt: 'Choose the correct article: I need ___ umbrella.', options: ['an', 'a', 'the', '—'], answer: 0, explanation: { ar: 'umbrella بتبدأ بصوت متحرك، فبنستخدم an.', en: 'Umbrella starts with a vowel sound, so it takes an.' } },
            { id: 'a1-u1-l3-e2', kind: 'fill', prompt: 'Complete with a or an: She is ___ doctor.', accepted: ['a'], explanation: { ar: 'doctor بتبدأ بصوت ساكن، فبنستخدم a.', en: 'Doctor starts with a consonant sound, so it takes a.' } },
            { id: 'a1-u1-l3-e3', kind: 'choice', prompt: 'Which is correct?', options: ['an hour', 'a hour', 'an hours', 'a hours'], answer: 0, explanation: { ar: 'hour بتبدأ بصوت متحرك لأن الـh مش بتنطق.', en: 'Hour starts with a vowel sound because the h is silent.' } },
            { id: 'a1-u1-l3-e4', kind: 'fill', prompt: 'Complete: I have ___ apple and ___ banana. (two words, in order)', accepted: ['an a', 'an, a'], explanation: { ar: 'apple بصوت متحرك (an)، وbanana بصوت ساكن (a).', en: 'Apple takes an, banana takes a.' } },
            { id: 'a1-u1-l3-e5', kind: 'order', prompt: 'Put the words in order.', words: ['She', 'is', 'an', 'engineer'], answer: 'She is an engineer', explanation: { ar: 'engineer بصوت متحرك، فـan قبلها.', en: 'Engineer begins with a vowel sound, so an comes before it.' } },
            { id: 'a1-u1-l3-e6', kind: 'choice', prompt: 'Second time you mention the same book, you say:', options: ['the book', 'a book', 'an book', 'book'], answer: 0, explanation: { ar: 'تاني مرة بنستخدم the لأن الحاجة بقت معروفة.', en: 'The second mention takes the, because the thing is now known.' } },
        ],
        feedback: {
            ar: 'القاعدة مش على الحرف، على الصوت. لو الكلمة بتبدأ بصوت متحرك، خد an.',
            en: 'The rule follows the sound, not the letter. If a word starts with a vowel sound, it takes an.',
        },
    },
    {
        id: 'a1-u1-l4',
        level: 'A1',
        unitId: 'a1-u1',
        order: 4,
        title: { ar: 'المفرد والجمع', en: 'One and many' },
        skill: 'grammar',
        minutes: 14,
        difficulty: 2,
        objectives: [
            { ar: 'تعمل جمع الكلمة بإضافة s.', en: 'Form a plural by adding s.' },
            { ar: 'تعرف الجموع الشاذة اللي بتتغير.', en: 'Know the irregular plurals that change.' },
            { ar: 'تطابق الفعل مع الجمع.', en: 'Match the verb to a plural subject.' },
        ],
        explanation: {
            ar: [
                'أغلب الأسماء بتاخد s في الجمع: book → books، وfriend → friends.',
                'في شوية جموع شاذة لازم تحفظها: man → men، woman → women، child → children، person → people.',
                'مع الجمع الفعل بيبقى are أو have، مش is أو has: They are here. They have two cars.',
            ],
            en: [
                'Most nouns take s in the plural: book → books, friend → friends.',
                'A few plurals change and have to be learned: man → men, woman → women, child → children, person → people.',
                'With a plural subject the verb is are or have, not is or has: They are here. They have two cars.',
            ],
        },
        examples: [
            { text: 'I have two brothers.', note: { ar: 'الجمع بـs والفعل have.', en: 'Plural with s, and the verb is have.' } },
            { text: 'The children are at school.', note: { ar: 'child جمعها children، والفعل are.', en: 'The plural of child is children, and the verb is are.' } },
            { text: 'Three people are waiting.', note: { ar: 'person جمعها people.', en: 'The plural of person is people.' } },
        ],
        exercises: [
            { id: 'a1-u1-l4-e1', kind: 'fill', prompt: 'Write the plural: one friend, two ___.', accepted: ['friends'], explanation: { ar: 'الجمع بإضافة s.', en: 'The plural adds s.' } },
            { id: 'a1-u1-l4-e2', kind: 'choice', prompt: 'What is the plural of "child"?', options: ['children', 'childs', 'childes', 'child'], answer: 0, explanation: { ar: 'child جمعها شاذة: children.', en: 'Child has an irregular plural: children.' } },
            { id: 'a1-u1-l4-e3', kind: 'choice', prompt: 'Which sentence is correct?', options: ['The men are here.', 'The men is here.', 'The mans are here.', 'The man are here.'], answer: 0, explanation: { ar: 'men جمع، فالفعل are.', en: 'Men is plural, so the verb is are.' } },
            { id: 'a1-u1-l4-e4', kind: 'fill', prompt: 'Write the plural of "person": three ___.', accepted: ['people'], explanation: { ar: 'person جمعها people مش persons في الكلام العادي.', en: 'The everyday plural of person is people.' } },
            { id: 'a1-u1-l4-e5', kind: 'order', prompt: 'Put the words in order.', words: ['The', 'children', 'are', 'at', 'school'], answer: 'The children are at school', explanation: { ar: 'children جمع، فالفعل are.', en: 'Children is plural, so the verb is are.' } },
            { id: 'a1-u1-l4-e6', kind: 'choice', prompt: 'Complete: I ___ two sisters.', options: ['have', 'has', 'is', 'am'], answer: 0, explanation: { ar: 'مع I بنستخدم have.', en: 'With I the verb is have.' } },
        ],
        feedback: {
            ar: 'خد بالك من الجموع الشاذة، هي اللي بتوقع الناس في الامتحانات. اكتبها في ورقة وكرّرها.',
            en: 'Irregular plurals are where people lose marks. Write them on a card and go over them.',
        },
    },

    {
        id: 'a1-u1-l5',
        level: 'A1',
        unitId: 'a1-u1',
        order: 5,
        title: { ar: 'قراءة قصيرة: في الكافيه', en: 'A short reading: at the cafe' },
        skill: 'reading',
        minutes: 15,
        difficulty: 2,
        objectives: [
            { ar: 'تقرأ إعلان قصير وتلاقي المعلومة اللي محتاجها.', en: 'Read a short notice and find the fact you need.' },
            { ar: 'تفهم كلمات الوقت والفلوس في سياق.', en: 'Understand time and price words in context.' },
            { ar: 'تجاوب على سؤال من غير ما تترجم كل كلمة.', en: 'Answer a question without translating every word.' },
        ],
        explanation: {
            ar: [
                'القراءة في المستوى الأول مش امتحان ترجمة. إنت بتدور على معلومة واحدة: السعر، الوقت، أو المكان.',
                'اقرا السؤال الأول، وبعدين اقرا النص وإنت بتدور على الكلمة اللي تجاوب عليه.',
                'أرقام الوقت والفلوس بتتكتب بأشكال مختلفة: 9:00، nine o’clock، 15 pounds، fifteen.',
            ],
            en: [
                'Reading at this level is not a translation test. You are looking for one fact: a price, a time or a place.',
                'Read the question first, then read the text looking for the words that answer it.',
                'Times and prices appear in several forms: 9:00, nine o’clock, 15 pounds, fifteen.',
            ],
        },
        examples: [
            { text: 'Open from nine to five.', note: { ar: 'من تسعة لخمسة.', en: 'From nine until five.' } },
            { text: 'A coffee is fifteen pounds.', note: { ar: 'السعر بعد الفعل is.', en: 'The price comes after is.' } },
            { text: 'Closed on Friday.', note: { ar: 'مقفول يوم الجمعة.', en: 'Not open on Friday.' } },
        ],
        exercises: [
            {
                id: 'a1-u1-l5-e1',
                kind: 'reading',
                prompt: 'What time does the cafe open?',
                passage: 'Cafe Nadia. Open from nine in the morning to five in the afternoon. A coffee is fifteen pounds. We are closed on Friday.',
                options: ['Nine in the morning', 'Five in the afternoon', 'Ten in the morning', 'It does not say'],
                answer: 0,
                explanation: { ar: 'النص بيقول "Open from nine in the morning"، يعني بتفتح تسعة.', en: 'The notice says "open from nine in the morning".' },
            },
            {
                id: 'a1-u1-l5-e2',
                kind: 'reading',
                prompt: 'How much is a coffee?',
                passage: 'Cafe Nadia. Open from nine in the morning to five in the afternoon. A coffee is fifteen pounds. We are closed on Friday.',
                options: ['Fifteen pounds', 'Five pounds', 'Nine pounds', 'Fifty pounds'],
                answer: 0,
                explanation: { ar: 'السعر مكتوب: fifteen pounds. رقم خمسة اللي في النص ده وقت مش سعر.', en: 'The price is fifteen pounds; the five in the text is a time.' },
            },
            {
                id: 'a1-u1-l5-e3',
                kind: 'reading',
                prompt: 'When is the cafe closed?',
                passage: 'Cafe Nadia. Open from nine in the morning to five in the afternoon. A coffee is fifteen pounds. We are closed on Friday.',
                options: ['Friday', 'Sunday', 'Monday', 'Every evening'],
                answer: 0,
                explanation: { ar: 'آخر جملة: "We are closed on Friday".', en: 'The last line says they are closed on Friday.' },
            },
            { id: 'a1-u1-l5-e4', kind: 'fill', prompt: 'From the notice: a coffee is fifteen ___.', accepted: ['pounds'], explanation: { ar: 'العملة في النص هي pounds.', en: 'The currency in the notice is pounds.' } },
            { id: 'a1-u1-l5-e5', kind: 'choice', prompt: 'In the notice, "closed" means:', options: ['not open', 'very cheap', 'very big', 'near the bank'], answer: 0, explanation: { ar: 'closed يعني مقفول، عكس open.', en: 'Closed is the opposite of open.' } },
            { id: 'a1-u1-l5-e6', kind: 'order', prompt: 'Put the words in order to make a sentence from the notice.', words: ['The', 'cafe', 'is', 'closed', 'on', 'Friday'], answer: 'The cafe is closed on Friday', explanation: { ar: 'نفس تركيب الجملة في النص.', en: 'The same shape as the sentence in the notice.' } },
        ],
        feedback: {
            ar: 'لو جاوبت من غير ما تترجم كل كلمة، إنت عملت اللي المفروض. القراءة كده: تدور على المعلومة وتلاقيها.',
            en: 'If you answered without translating every word, you did it right. That is what reading is: find the fact you need.',
        },
    },
    {
        id: 'a1-u1-l6',
        level: 'A1',
        unitId: 'a1-u1',
        order: 6,
        title: { ar: 'مراجعة الوحدة الأولى', en: 'Unit one review' },
        skill: 'grammar',
        minutes: 12,
        difficulty: 2,
        objectives: [
            { ar: 'تراجع الاسم والسن والأدوات والجمع في درس واحد.', en: 'Revise names, age, articles and plurals in one place.' },
            { ar: 'تلاقي الغلطة وتصلّحها.', en: 'Spot the mistake and fix it.' },
        ],
        explanation: {
            ar: [
                'المراجعة مش درس جديد، دي فرصة تشوف اللي ثبت واللي محتاج تكرار.',
                'لو غلطت في سؤال، ارجع للدرس بتاعه قبل ما تكمل.',
            ],
            en: [
                'A review is not a new lesson; it shows what stuck and what needs another pass.',
                'If you miss a question, go back to its lesson before moving on.',
            ],
        },
        examples: [
            { text: 'I am ten years old.', note: { ar: 'من درس الأرقام.', en: 'From the numbers lesson.' } },
            { text: 'She is an engineer.', note: { ar: 'من درس الأدوات.', en: 'From the articles lesson.' } },
            { text: 'The children are here.', note: { ar: 'من درس الجمع.', en: 'From the plurals lesson.' } },
        ],
        exercises: [
            { id: 'a1-u1-l6-e1', kind: 'choice', prompt: 'Choose the correct sentence.', options: ['I am from Egypt.', 'I from Egypt.', 'I is from Egypt.', 'I are from Egypt.'], answer: 0, explanation: { ar: 'مع I بنستخدم am، ومينفعش نحذف الفعل.', en: 'I takes am, and the verb cannot be dropped.' } },
            { id: 'a1-u1-l6-e2', kind: 'fill', prompt: 'Complete: She is ___ teacher. (a or an)', accepted: ['a'], explanation: { ar: 'teacher بصوت ساكن، فـa.', en: 'Teacher begins with a consonant sound, so a.' } },
            { id: 'a1-u1-l6-e3', kind: 'choice', prompt: 'What is the plural of "woman"?', options: ['women', 'womans', 'womens', 'woman'], answer: 0, explanation: { ar: 'woman جمعها women، وبنطقها مختلفة.', en: 'The plural of woman is women, and it is pronounced differently.' } },
            { id: 'a1-u1-l6-e4', kind: 'fill', prompt: 'Complete: How ___ are you?', accepted: ['old'], explanation: { ar: 'سؤال السن: How old.', en: 'Age is asked with "how old".' } },
            { id: 'a1-u1-l6-e5', kind: 'order', prompt: 'Put the words in order.', words: ['I', 'have', 'two', 'brothers'], answer: 'I have two brothers', explanation: { ar: 'الفاعل، الفعل، الرقم، الاسم.', en: 'Subject, verb, number, noun.' } },
            { id: 'a1-u1-l6-e6', kind: 'choice', prompt: 'Which word completes the sentence: ___ apple a day is good.', options: ['An', 'A', 'The', 'Two'], answer: 0, explanation: { ar: 'apple بصوت متحرك، فـan.', en: 'Apple begins with a vowel sound, so an.' } },
        ],
        feedback: {
            ar: 'خلصت الوحدة الأولى. لو لقيت سؤال صعب، ده مش فشل، ده المكان اللي هترجع له.',
            en: 'You finished unit one. A hard question is not a failure; it shows you where to go back.',
        },
    },
];
