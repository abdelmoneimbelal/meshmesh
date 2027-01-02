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
];
