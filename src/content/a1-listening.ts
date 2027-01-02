/**
 * A1 listening lessons. Every item points at a bundled clip that exists; the
 * validator refuses the build if one is missing, and the questions ask only for
 * facts that are said outright in the audio.
 */
import type { Lesson } from './types';

export const A1_LISTENING_LESSONS: Lesson[] = [
    {
        id: 'a1-u3-l4',
        level: 'A1',
        unitId: 'a1-u3',
        order: 4,
        title: { ar: 'استماع: في الكافيه', en: 'Listening: at the cafe' },
        skill: 'listening',
        minutes: 14,
        difficulty: 2,
        objectives: [
            { ar: 'تسمع طلب وتفهمه.', en: 'Hear an order and understand it.' },
            { ar: 'تلقط رقم من الكلام المسموع.', en: 'Catch a number from speech.' },
            { ar: 'تعرف مواعيد المكان من تسجيل قصير.', en: 'Get a place’s hours from a short clip.' },
        ],
        explanation: {
            ar: [
                'الاستماع مهارة مختلفة عن القراءة: الكلام بيمشي، ومش هتقدر ترجع لكلمة زي ما بتعمل في نص مكتوب. عشان كده بنسمع مرة للفكرة، ومرة للأرقام.',
                'قبل ما تشغّل، اقرا السؤال. وإنت بتسمع، استنى الكلمة اللي في السؤال أو رقم قريب منها.',
                'التسجيلات هنا أبطأ من الكلام الطبيعي شوية، وفيهم وقفة بين الجُمل. تقدر تسمع أكتر من مرة.',
            ],
            en: [
                'Listening is a different skill from reading: speech moves on, and you cannot look back at a word the way you can in a text. So listen once for the idea, and once for the numbers.',
                'Read the question before you play the clip. While it plays, wait for the word in the question or a number near it.',
                'These clips are a little slower than natural speech, with a pause between sentences. You can play them more than once.',
            ],
        },
        examples: [
            { text: 'We want two coffees, please.', note: { ar: 'العدد هنا مهم.', en: 'The number matters here.' } },
            { text: 'The shop opens at nine.', note: { ar: 'at + الوقت.', en: 'At + the time.' } },
            { text: 'He lives in Cairo.', note: { ar: 'مكان، مش رقم.', en: 'A place, not a number.' } },
        ],
        exercises: [
            { id: 'a1-u3-l4-e1', kind: 'listen', prompt: 'How many coffees do they want?', audioId: 'a1-lx-01', options: ['Two', 'Three', 'One', 'Four'], answer: 0, explanation: { ar: 'التسجيل بيقول "two coffees".', en: 'The clip says two coffees.' } },
            { id: 'a1-u3-l4-e2', kind: 'listen', prompt: 'Who is with the speaker?', audioId: 'a1-lx-01', options: ['Her sister', 'Her brother', 'Her mother', 'Nobody'], answer: 0, explanation: { ar: 'قال "with my sister".', en: 'The clip says "with my sister".' } },
            { id: 'a1-u3-l4-e3', kind: 'listen', prompt: 'What time does the shop open?', audioId: 'a1-lx-02', options: ['Nine', 'Six', 'Ten', 'Seven'], answer: 0, explanation: { ar: 'opens at nine، وcloses at six.', en: 'It opens at nine and closes at six.' } },
            { id: 'a1-u3-l4-e4', kind: 'listen', prompt: 'When is the shop closed?', audioId: 'a1-lx-02', options: ['Sunday', 'Friday', 'Saturday', 'Monday'], answer: 0, explanation: { ar: 'آخر جملة: closed on Sunday.', en: 'The last sentence says closed on Sunday.' } },
            { id: 'a1-u3-l4-e5', kind: 'listen', prompt: 'Where does the brother live?', audioId: 'a1-lx-03', options: ['In Cairo', 'In Alexandria', 'In London', 'In the city centre'], answer: 0, explanation: { ar: 'قال "lives in Cairo".', en: 'The clip says he lives in Cairo.' } },
            { id: 'a1-u3-l4-e6', kind: 'fill', prompt: 'From the first clip: they want two ___.', accepted: ['coffees'], explanation: { ar: 'الكلمة اللي سمعتها: coffees.', en: 'The word you heard was coffees.' } },
            { id: 'a1-u3-l4-e7', kind: 'listen', prompt: 'Listen: where are they?', audioId: 'a1-lx-01', options: ['At a cafe', 'At a station', 'At a school', 'At home'], answer: 0, explanation: { ar: 'التسجيل بيقول I am at the cafe.', en: 'The clip says "I am at the cafe".' } },
            { id: 'a1-u3-l4-e8', kind: 'listen', prompt: 'Listen: what time does the shop open?', audioId: 'a1-lx-02', options: ['Nine', 'Six', 'Ten', 'Seven'], answer: 0, explanation: { ar: 'المقطع بيقول opens at nine.', en: 'The clip says it opens at nine.' } },
            { id: 'a1-u3-l4-e9', kind: 'listen', prompt: 'Listen: which day is the shop closed?', audioId: 'a1-lx-02', options: ['Sunday', 'Friday', 'Monday', 'Saturday'], answer: 0, explanation: { ar: 'It is closed on Sunday — يوم الأحد.', en: 'The clip says closed on Sunday.' } },
        ],
        feedback: {
            ar: 'لو عرفت تجاوب من أول مرة، جرّب في المرة الجاية تسمع من غير ما تقرا السؤال الأول. ده اللي بيحصل في الحياة.',
            en: 'If you answered first time, try next time listening before reading the question. That is what real life is like.',
        },
    },
    {
        id: 'a1-u4-l4',
        level: 'A1',
        unitId: 'a1-u4',
        order: 4,
        title: { ar: 'استماع: مواعيد', en: 'Listening: times and places' },
        skill: 'listening',
        minutes: 15,
        difficulty: 2,
        objectives: [
            { ar: 'تتبع اتجاهات بسيطة من الكلام.', en: 'Follow simple directions from speech.' },
            { ar: 'تلقط أكتر من وقت في تسجيل واحد.', en: 'Catch more than one time in one clip.' },
            { ar: 'تعرف ميعاد قطر من الإعلان.', en: 'Get a train time from an announcement.' },
        ],
        explanation: {
            ar: [
                'لما التسجيل فيه أكتر من وقت، اكتبهم وإنت بتسمع. الأرقام هي أول حاجة بتضيع.',
                'اتجاهات زي go straight وturn left بتيجي مع مكان landmark زي the bank.',
                'الإعلانات في المحطات بتبدأ بالمعلومة المهمة: الميعاد. بعدها نصيحة زي be early.',
            ],
            en: [
                'When a clip holds more than one time, note them as you listen. Numbers are the first thing to slip.',
                'Directions like "go straight" and "turn left" come with a landmark, like the bank.',
                'Station announcements start with the important fact, the time, then a piece of advice like being early.',
            ],
        },
        examples: [
            { text: 'Go straight, then turn left at the bank.', note: { ar: 'اتجاهين ورا بعض.', en: 'Two directions in a row.' } },
            { text: 'English at ten, Arabic at one.', note: { ar: 'وقتين في جملة واحدة.', en: 'Two times in one sentence.' } },
            { text: 'The train leaves at seven thirty.', note: { ar: 'الميعاد في أول الجملة.', en: 'The time comes early.' } },
        ],
        exercises: [
            { id: 'a1-u4-l4-e1', kind: 'listen', prompt: 'Where should you turn left?', audioId: 'a1-lx-04', options: ['At the bank', 'At the station', 'At the cafe', 'At the school'], answer: 0, explanation: { ar: 'قال "turn left at the bank".', en: 'The clip says turn left at the bank.' } },
            { id: 'a1-u4-l4-e2', kind: 'listen', prompt: 'How many classes does the speaker have today?', audioId: 'a1-lx-05', options: ['Three', 'Two', 'Four', 'One'], answer: 0, explanation: { ar: 'قال "three classes".', en: 'The clip says three classes.' } },
            { id: 'a1-u4-l4-e3', kind: 'listen', prompt: 'What time does the English class start?', audioId: 'a1-lx-05', options: ['At ten', 'At one', 'At four', 'At three'], answer: 0, explanation: { ar: 'English at ten، وهي أول وقت في التسجيل.', en: 'English is at ten, the first time mentioned.' } },
            { id: 'a1-u4-l4-e4', kind: 'listen', prompt: 'What time does the train leave?', audioId: 'a1-lx-06', options: ['Seven thirty', 'Seven fifteen', 'Eight thirty', 'Six thirty'], answer: 0, explanation: { ar: 'قال "at seven thirty".', en: 'The clip says seven thirty.' } },
            { id: 'a1-u4-l4-e5', kind: 'listen', prompt: 'How early should you be at the platform?', audioId: 'a1-lx-06', options: ['Ten minutes', 'Five minutes', 'Twenty minutes', 'Thirty minutes'], answer: 0, explanation: { ar: 'قال "ten minutes early".', en: 'The clip says ten minutes early.' } },
            { id: 'a1-u4-l4-e6', kind: 'fill', prompt: 'From the last clip: the train leaves at seven ___.', accepted: ['thirty'], explanation: { ar: 'الكلمة اللي سمعتها: thirty.', en: 'The word you heard was thirty.' } },
            { id: 'a1-u4-l4-e7', kind: 'listen', prompt: 'Listen: what time does the train leave?', audioId: 'a1-lx-06', options: ['Seven thirty', 'Seven thirteen', 'Six thirty', 'Eight thirty'], answer: 0, explanation: { ar: 'المقطع بيقول seven thirty.', en: 'The clip says seven thirty.' } },
            { id: 'a1-u4-l4-e8', kind: 'listen', prompt: 'Listen: how early should you be at the platform?', audioId: 'a1-lx-06', options: ['Ten minutes', 'Two minutes', 'Twenty minutes', 'One hour'], answer: 0, explanation: { ar: 'ten minutes early.', en: 'The clip says ten minutes early.' } },
            { id: 'a1-u4-l4-e9', kind: 'listen', prompt: 'Listen: which classes does the speaker have today?', audioId: 'a1-lx-05', options: ['English, Arabic and maths', 'English and maths', 'Arabic and science', 'One class only'], answer: 0, explanation: { ar: 'المقطع بيعدّ التلاتة: English, Arabic, maths.', en: 'The clip lists English, Arabic and maths.' } },
        ],
        feedback: {
            ar: 'الاستماع بيتحسن بالتكرار مش بالسرعة. اسمع نفس التسجيل تاني بعد يوم، هتلاقيه أسهل.',
            en: 'Listening improves with repetition, not speed. Play the same clip again a day later and it will feel easier.',
        },
    },
    {
        id: 'a1-u5-l4',
        level: 'A1',
        unitId: 'a1-u5',
        order: 4,
        title: { ar: 'استماع: حكاية شغل', en: 'Listening: a story about work' },
        skill: 'listening',
        minutes: 14,
        difficulty: 2,
        objectives: [
            { ar: 'تسمع حد بيوصف شغله وتفهم المهنة والمكان.', en: 'Hear someone describe their job and get the job and the place.' },
            { ar: 'تلقط الأوقات وعدد أيام الشغل من الكلام.', en: 'Catch the times and the number of work days from speech.' },
            { ar: 'تفهم كلام عن شغل حد تاني في نفس التسجيل.', en: 'Understand a second person\u2019s job in the same clip.' },
        ],
        explanation: {
            ar: [
                'التسجيل هنا حكاية قصيرة: واحدة بتقول اسمها وشغلها وميعادها، وبعدين بتتكلم عن أخوها. الحكاية بتمشي بترتيب، والترتيب نفسه بيساعدك.',
                'قبل ما تشغّل، اقرا الأسئلة. إنت مش بتحفظ التسجيل، إنت بتدور على معلومة واحدة في المرة.',
                'الأرقام هي أصعب حاجة في الاستماع: seven و three قريبين في السرعة. ركّز على الكلمة اللي قبل الرقم (start أو finish) عشان تعرف الرقم ده بتاع إيه.',
            ],
            en: [
                'The clip is a short story: a woman gives her name, her job and her hours, then talks about her brother. A story moves in order, and the order helps you.',
                'Read the questions before you play it. You are not memorising the clip, you are looking for one fact at a time.',
                'Numbers are the hardest part of listening: seven and three pass quickly. Listen for the word before the number (start or finish) so you know what the number belongs to.',
            ],
        },
        examples: [
            { text: 'I start work at seven.', note: { ar: 'start + الرقم اللي بتدوّر عليه.', en: 'Start plus the number you need.' } },
            { text: 'I work five days a week.', note: { ar: 'عدد الأيام بييجي قبل days.', en: 'The number comes before days.' } },
            { text: 'My brother is a driver.', note: { ar: 'شغل شخص تاني في نفس التسجيل.', en: 'A second person\u2019s job in the same clip.' } },
        ],
        exercises: [
            { id: 'a1-u5-l4-e1', kind: 'listen', prompt: 'What is Hana\u2019s job?', audioId: 'a1-lx-07', options: ['A nurse', 'A driver', 'A manager', 'An engineer'], answer: 0, explanation: { ar: 'قالت I am a nurse في أول التسجيل.', en: 'She says I am a nurse at the start.' } },
            { id: 'a1-u5-l4-e2', kind: 'listen', prompt: 'Where does Hana work?', audioId: 'a1-lx-07', options: ['In a small hospital', 'In a big office', 'In a school', 'In a shop'], answer: 0, explanation: { ar: 'قالت at a small hospital in Cairo.', en: 'She says at a small hospital in Cairo.' } },
            { id: 'a1-u5-l4-e3', kind: 'listen', prompt: 'What time does Hana start work?', audioId: 'a1-lx-07', options: ['Seven', 'Three', 'Five', 'Nine'], answer: 0, explanation: { ar: 'I start work at seven in the morning.', en: 'She says she starts at seven in the morning.' } },
            { id: 'a1-u5-l4-e4', kind: 'listen', prompt: 'What time does Hana finish work?', audioId: 'a1-lx-07', options: ['Three', 'Seven', 'Five', 'Nine'], answer: 0, explanation: { ar: 'وfinish at three — التلاتة بعد الضهر.', en: 'She finishes at three in the afternoon.' } },
            { id: 'a1-u5-l4-e5', kind: 'listen', prompt: 'How many days a week does Hana work?', audioId: 'a1-lx-07', options: ['Five', 'Six', 'Seven', 'Four'], answer: 0, explanation: { ar: 'I work five days a week.', en: 'She works five days a week.' } },
            { id: 'a1-u5-l4-e6', kind: 'listen', prompt: 'Which day is Hana free?', audioId: 'a1-lx-07', options: ['Friday', 'Sunday', 'Monday', 'Saturday'], answer: 0, explanation: { ar: 'وقالت I am free on Friday.', en: 'She says she is free on Friday.' } },
            { id: 'a1-u5-l4-e7', kind: 'listen', prompt: 'What does Hana\u2019s brother do?', audioId: 'a1-lx-07', options: ['He is a driver', 'He is a nurse', 'He is a manager', 'He is a teacher'], answer: 0, explanation: { ar: 'My brother is a driver — الشغل التاني في التسجيل.', en: 'She says her brother is a driver.' } },
            { id: 'a1-u5-l4-e8', kind: 'listen', prompt: 'Where does Hana\u2019s brother work?', audioId: 'a1-lx-07', options: ['In the city centre', 'In a hospital', 'In an office', 'At a school'], answer: 0, explanation: { ar: 'آخر جملة: he works in the city centre.', en: 'The last line says he works in the city centre.' } },
            { id: 'a1-u5-l4-e9', kind: 'fill', prompt: 'From the clip: Hana is a ___. (her job)', accepted: ['nurse'], explanation: { ar: 'الكلمة اللي سمعتها: nurse.', en: 'The word you heard was nurse.' } },
        ],
        feedback: {
            ar: 'لو عرفت تجاوب على الأرقام من أول مرة، جرّب تسمع التسجيل كله من غير ما توقف. ده أقرب لحاجة حقيقية.',
            en: 'If you got the numbers first time, try listening to the whole clip without pausing. That is closer to real life.',
        },
    },
    {
        id: 'a1-u6-l4',
        level: 'A1',
        unitId: 'a1-u6',
        order: 4,
        title: { ar: 'استماع: أسأل عن المحطة', en: 'Listening: asking for the station' },
        skill: 'listening',
        minutes: 14,
        difficulty: 2,
        objectives: [
            { ar: 'تسمع سؤال عن مكان وتفهمه.', en: 'Hear a question about a place and understand it.' },
            { ar: 'تلقط اتجاهين في نفس الجملة.', en: 'Catch two directions in one sentence.' },
            { ar: 'تعرف المكان اللي عندنا بنلف.', en: 'Know the place where the turn happens.' },
        ],
        explanation: {
            ar: [
                'التسجيل ده حوار قصير جدًا في الشارع: واحد بيسأل عن المحطة، وواحد تاني بيرد بخطوتين. الخطوتين هما كل حاجة.',
                'الرد في الشارع بيتقال بسرعة، فمش مطلوب منك تفهم كل كلمة. مطلوب تلقط الفعل والاتجاه: go straight، turn left.',
                'استنى كلمة at في آخر الرد: هي اللي بتقول لك عند أي مكان هتلف. من غيرها الاتجاه مش كامل.',
            ],
            en: [
                'This clip is a very short street exchange: one person asks for the station, another answers with two steps. The two steps are everything.',
                'Street answers come fast, so you are not expected to catch every word. You need the verb and the direction: go straight, turn left.',
                'Wait for at at the end of the answer: it names the place where you turn. Without it the direction is not complete.',
            ],
        },
        examples: [
            { text: 'Where is the station?', note: { ar: 'السؤال المباشر عن المكان.', en: 'The direct question about a place.' } },
            { text: 'Go straight.', note: { ar: 'الخطوة الأولى.', en: 'The first step.' } },
            { text: 'Turn left at the bank.', note: { ar: 'الاتجاه + المكان.', en: 'The direction plus the place.' } },
        ],
        exercises: [
            { id: 'a1-u6-l4-e1', kind: 'listen', prompt: 'What is the person looking for?', audioId: 'a1-lx-04', options: ['The station', 'The bank', 'The square', 'The metro'], answer: 0, explanation: { ar: 'أول جملة: where is the station.', en: 'The first line asks where the station is.' } },
            { id: 'a1-u6-l4-e2', kind: 'listen', prompt: 'Which way do they go first?', audioId: 'a1-lx-04', options: ['Straight', 'Left', 'Right', 'Back'], answer: 0, explanation: { ar: 'الرد بيبدأ بـgo straight.', en: 'The answer starts with go straight.' } },
            { id: 'a1-u6-l4-e3', kind: 'listen', prompt: 'Where do they turn left?', audioId: 'a1-lx-04', options: ['At the bank', 'At the station', 'At the square', 'At the corner'], answer: 0, explanation: { ar: 'آخر الرد: turn left at the bank.', en: 'The end of the answer says at the bank.' } },
            { id: 'a1-u6-l4-e4', kind: 'listen', prompt: 'What comes right after go straight?', audioId: 'a1-lx-04', options: ['Turn left', 'Turn right', 'Take the metro', 'Go back'], answer: 0, explanation: { ar: 'بعدها على طول turn left.', en: 'Turn left follows straight away.' } },
            { id: 'a1-u6-l4-e5', kind: 'listen', prompt: 'How many steps does the answer give?', audioId: 'a1-lx-04', options: ['Two', 'One', 'Three', 'Four'], answer: 0, explanation: { ar: 'خطوتين: على طول، وبعدها شمال.', en: 'Two: straight, then left.' } },
            { id: 'a1-u6-l4-e6', kind: 'fill', prompt: 'From the clip: go ___ and then turn left.', accepted: ['straight'], explanation: { ar: 'الكلمة اللي سمعتها: straight.', en: 'The word you heard was straight.' } },
            { id: 'a1-u6-l4-e7', kind: 'trueFalse', prompt: 'The clip says to turn right.', answer: false, explanation: { ar: 'التسجيل بيقول turn left، مش right.', en: 'The clip says turn left, not right.' } },
            { id: 'a1-u6-l4-e8', kind: 'order', prompt: 'Put the directions in the order you hear them.', words: ['Go', 'straight', 'and', 'turn', 'left'], answer: 'Go straight and turn left', explanation: { ar: 'نفس ترتيب التسجيل.', en: 'The same order as the clip.' } },
            { id: 'a1-u6-l4-e9', kind: 'translate', prompt: 'Translate into English: امشي على طول وبعدها خد شمال عند البنك.', source: 'امشي على طول وبعدها خد شمال عند البنك.', accepted: ['Go straight and then turn left at the bank', 'Go straight, then turn left at the bank'], explanation: { ar: 'نفس الرد اللي في التسجيل.', en: 'The same answer as the clip.' } },
        ],
        feedback: {
            ar: 'لو عرفت تجيب الخطوتين من أول مرة، جرّب تسمع من غير ما توقف. الشارع كده بالظبط.',
            en: 'If you got both steps first time, try listening without pausing. That is the street exactly.',
        },
    },
    {
        id: 'a1-u7-l4',
        level: 'A1',
        unitId: 'a1-u7',
        order: 4,
        title: { ar: 'استماع: في المحل', en: 'Listening: in the shop' },
        skill: 'listening',
        minutes: 14,
        difficulty: 2,
        objectives: [
            { ar: 'تسمع حوار شراء وتفهم السعر.', en: 'Hear a purchase and understand the price.' },
            { ar: 'تلقط الألوان المتاحة في المحل.', en: 'Catch which colours the shop has.' },
            { ar: 'تعرف طريقة الدفع من الكلام.', en: 'Get the payment method from the words.' },
        ],
        explanation: {
            ar: [
                'الحوار ده فيه تلات حاجات بيتسألوا في أي محل: بكام، وفيه إيه، وهتدفع إزاي. كل واحدة ليها سطر.',
                'السعر بييجي بعد how much على طول، فلو سمعت how much، استنى الرقم في الجملة اللي بعدها.',
                'آخر جملة here is your change بتقول إن الدفع خلص، والبايع بيرجع الباقي. مش محتاج تفهم كل كلمة، المهم الرقم وطريقة الدفع.',
            ],
            en: [
                'This dialogue holds the three things every shop asks: how much, what we have, and how you pay. One line each.',
                'The price comes straight after how much, so when you hear it, wait for the number in the next sentence.',
                'The last line, here is your change, says the payment is done and the seller is returning the difference. You do not need every word; the number and the payment method matter.',
            ],
        },
        examples: [
            { text: 'How much is this bag?', note: { ar: 'السؤال الأول في الحوار.', en: 'The first question of the dialogue.' } },
            { text: 'We have black and brown.', note: { ar: 'الألوان المتاحة.', en: 'The colours available.' } },
            { text: 'Here is your change.', note: { ar: 'آخر خطوة في الدفع.', en: 'The last step of paying.' } },
        ],
        exercises: [
            { id: 'a1-u7-l4-e1', kind: 'listen', prompt: 'What is the customer asking about?', audioId: 'a1-lx-08', options: ['A bag', 'A shirt', 'Shoes', 'A ticket'], answer: 0, explanation: { ar: 'السؤال الأول عن الشنتة.', en: 'The first question is about the bag.' } },
            { id: 'a1-u7-l4-e2', kind: 'listen', prompt: 'How much is the bag?', audioId: 'a1-lx-08', options: ['Two hundred pounds', 'One hundred pounds', 'Two hundred and fifty pounds', 'Three hundred pounds'], answer: 0, explanation: { ar: 'الرد: two hundred pounds.', en: 'The answer is two hundred pounds.' } },
            { id: 'a1-u7-l4-e3', kind: 'listen', prompt: 'Which colours does the shop have?', audioId: 'a1-lx-08', options: ['Black and brown', 'Black and blue', 'Brown and white', 'Only black'], answer: 0, explanation: { ar: 'قال black and brown.', en: 'The seller says black and brown.' } },
            { id: 'a1-u7-l4-e4', kind: 'listen', prompt: 'Which one does the customer take?', audioId: 'a1-lx-08', options: ['The black one', 'The brown one', 'Both of them', 'Neither of them'], answer: 0, explanation: { ar: 'قال I take the black one.', en: 'The customer says I take the black one.' } },
            { id: 'a1-u7-l4-e5', kind: 'listen', prompt: 'How does the customer pay?', audioId: 'a1-lx-08', options: ['In cash', 'By card', 'By phone', 'With a ticket'], answer: 0, explanation: { ar: 'الرد: cash, please.', en: 'The answer is cash, please.' } },
            { id: 'a1-u7-l4-e6', kind: 'fill', prompt: 'From the dialogue: the bag costs two ___ pounds.', accepted: ['hundred'], explanation: { ar: 'الرقم اللي سمعته: two hundred.', en: 'The number you heard was two hundred.' } },
            { id: 'a1-u7-l4-e7', kind: 'trueFalse', prompt: 'The shop has no brown bags.', answer: false, explanation: { ar: 'المحل عنده أسود وبني.', en: 'The shop has black and brown.' } },
            { id: 'a1-u7-l4-e8', kind: 'order', prompt: 'Put the question in the order you hear it.', words: ['How', 'much', 'is', 'this', 'bag'], answer: 'How much is this bag', explanation: { ar: 'نفس ترتيب السؤال في الحوار.', en: 'The same order as the question in the dialogue.' } },
            { id: 'a1-u7-l4-e9', kind: 'translate', prompt: 'Translate into English: بكام الشنتة دي؟', source: 'بكام الشنتة دي؟', accepted: ['How much is this bag?', 'How much is this bag'], explanation: { ar: 'how much + is + this bag.', en: 'How much, is, this bag.' } },
        ],
        feedback: {
            ar: 'لو جبت السعر وطريقة الدفع من أول مرة، جرّب تسمع تاني وإنت مش بتبص على الأسئلة. ده اللي بيحصل في المحل.',
            en: 'If you got the price and the payment first time, listen again without looking at the questions. That is what a shop is like.',
        },
    },
];
