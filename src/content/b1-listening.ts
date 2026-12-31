/**
 * B1 listening. One clip per unit, three questions on facts that are said
 * outright, and three exercises on the language the clip uses.
 */
import type { Lesson } from './types';

export const B1_LISTENING_LESSONS: Lesson[] = [
    {
        id: 'b1-u1-l4',
        level: 'B1',
        unitId: 'b1-u1',
        order: 4,
        title: { ar: 'استماع: رأي في خط أتوبيس', en: 'Listening: an opinion about a bus line' },
        skill: 'listening',
        minutes: 15,
        difficulty: 2,
        objectives: [
            { ar: 'تلقط رأي المتكلم ودليله.', en: 'Catch the speaker’s opinion and the evidence.' },
            { ar: 'تفهم كلام معترض عليه ورد.', en: 'Follow a view that is being argued against.' },
            { ar: 'تلقط طلب واضح في آخر الكلام.', en: 'Catch a clear request at the end.' },
        ],
        explanation: {
            ar: [
                'المتحدث بيبدأ برأي ناس تانية، وبعدين يقول I disagree. أول كلمة رفض هي المفتاح.',
                'الدليل بتاعه رقمين: المحطة اللي الباص بيتملي عندها، وسعر الرحلة بالنسبة للتاكسي.',
                'الطلب في آخر جملة: إيه اللي عايز المدينة تعمله؟ اسمع آخر عشر ثواني كويس.',
            ],
            en: [
                'The speaker opens with other people’s view, then says I disagree. That first refusal is the key.',
                'The evidence is two numbers: the stop where the bus fills, and the cost against a taxi.',
                'The request is in the last sentence: what does the speaker want the city to do? Listen to the last ten seconds.',
            ],
        },
        examples: [
            { text: 'People say the new line is a waste of money. I disagree.', note: { ar: 'رأي الناس ثم رفض.', en: 'The common view, then a refusal.' } },
            { text: 'It is full by the third stop.', note: { ar: 'دليل برقم.', en: 'Evidence with a number.' } },
            { text: 'The city should add two more lines.', note: { ar: 'الطلب.', en: 'The request.' } },
        ],
        exercises: [
            { id: 'b1-u1-l4-e1', kind: 'listen', prompt: 'What do people say about the new bus line?', audioId: 'b1-lx-04', options: ['It is a waste of money', 'It is too fast', 'It is always empty', 'It is too expensive'], answer: 0, explanation: { ar: 'قال إن الناس بتقول إنه فلوس ضايعة، وهو مش موافق.', en: 'The clip reports people calling it a waste of money, and the speaker disagrees.' } },
            { id: 'b1-u1-l4-e2', kind: 'listen', prompt: 'Where is the bus full?', audioId: 'b1-lx-04', options: ['By the third stop', 'At the first stop', 'After the centre', 'At the last stop'], answer: 0, explanation: { ar: 'قال full by the third stop.', en: 'The clip says full by the third stop.' } },
            { id: 'b1-u1-l4-e3', kind: 'listen', prompt: 'What does the speaker want the city to do?', audioId: 'b1-lx-04', options: ['Add two more lines', 'Cancel the line', 'Raise the fare', 'Buy more taxis'], answer: 0, explanation: { ar: 'الطلب في آخر جملة: خطين كمان.', en: 'The last sentence asks for two more lines.' } },
            { id: 'b1-u1-l4-e4', kind: 'fill', prompt: 'From the clip: the bus costs a ___ of a taxi.', accepted: ['quarter'], explanation: { ar: 'قال a quarter of a taxi.', en: 'The clip says a quarter of a taxi.' } },
            { id: 'b1-u1-l4-e5', kind: 'choice', prompt: 'How does the speaker answer the people who call the line a waste?', options: ['I disagree, and I use it every morning.', 'I agree, and I never use it.', 'I do not know.', 'The city should decide.'], answer: 0, explanation: { ar: 'الرفض + دليل من حياته.', en: 'A refusal plus evidence from daily use.' } },
            { id: 'b1-u1-l4-e6', kind: 'trueFalse', prompt: 'The speaker says the bus is slow in the centre.', answer: true, explanation: { ar: 'قال it is slow in the centre.', en: 'The clip admits it is slow in the centre.' } },
        ],
        feedback: {
            ar: 'الرأي اللي معاه رقم واحد أقوى من عشرة آراء من غير دليل.',
            en: 'One opinion with a number behind it is stronger than ten without.',
        },
    },
    {
        id: 'b1-u2-l4',
        level: 'B1',
        unitId: 'b1-u2',
        order: 4,
        title: { ar: 'استماع: ميعاد المقابلة اتغير', en: 'Listening: the interview time changed' },
        skill: 'listening',
        minutes: 15,
        difficulty: 2,
        objectives: [
            { ar: 'تلقط يوم وميعاد جديد في رسالة صوتية.', en: 'Catch a day and a changed time in a voicemail.' },
            { ar: 'تفهم اللي مطلوب تجيبه معاك.', en: 'Understand what you are asked to bring.' },
            { ar: 'تعرف الموعد النهائي للرد.', en: 'Find the deadline for replying.' },
        ],
        explanation: {
            ar: [
                'الرسالة الصوتية بتبدأ بمين بيتكلم ولية. المعلومة المهمة بعد كده.',
                'خد بالك من كلمة changed: الميعاد القديم اتقال وبعده الجديد، والسؤال بيسأل عن الجديد.',
                'الموعد النهائي بييجي في آخر جملة: before Wednesday.',
            ],
            en: [
                'A voicemail opens with who is calling and why. The important detail follows.',
                'Watch the word changed: the old time is said, then the new one, and the question asks for the new one.',
                'The deadline comes in the last sentence: before Wednesday.',
            ],
        },
        examples: [
            { text: 'The time has changed from ten to half past eleven.', note: { ar: 'القديم ثم الجديد.', en: 'The old time, then the new.' } },
            { text: 'Please bring your passport.', note: { ar: 'المطلوب.', en: 'What to bring.' } },
            { text: 'Call me back before Wednesday.', note: { ar: 'الموعد النهائي.', en: 'The deadline.' } },
        ],
        exercises: [
            { id: 'b1-u2-l4-e1', kind: 'listen', prompt: 'Which day is the interview?', audioId: 'b1-lx-01', options: ['Thursday', 'Tuesday', 'Wednesday', 'Monday'], answer: 0, explanation: { ar: 'قال Thursday، وWednesday آخر ميعاد للرد.', en: 'The interview is Thursday; Wednesday is the deadline to reply.' } },
            { id: 'b1-u2-l4-e2', kind: 'listen', prompt: 'What is the new time of the interview?', audioId: 'b1-lx-01', options: ['Half past eleven', 'Ten o’clock', 'Half past ten', 'Eleven at night'], answer: 0, explanation: { ar: 'اتنقل من عشرة لنص قبل الظهر.', en: 'It moved from ten to half past eleven.' } },
            { id: 'b1-u2-l4-e3', kind: 'listen', prompt: 'What should you bring?', audioId: 'b1-lx-01', options: ['Your passport', 'Your CV', 'A photo', 'Your contract'], answer: 0, explanation: { ar: 'قال bring your passport.', en: 'The clip asks for the passport.' } },
            { id: 'b1-u2-l4-e4', kind: 'fill', prompt: 'From the clip: the office is on the ___ floor.', accepted: ['second', '2nd', '2'], explanation: { ar: 'قال the second floor.', en: 'The clip says the second floor.' } },
            { id: 'b1-u2-l4-e5', kind: 'choice', prompt: 'What should you do if the new time is difficult?', options: ['Call back before Wednesday', 'Come on Thursday anyway', 'Send an email', 'Wait for another call'], answer: 0, explanation: { ar: 'قال call me back before Wednesday.', en: 'The clip asks for a call back before Wednesday.' } },
            { id: 'b1-u2-l4-e6', kind: 'trueFalse', prompt: 'The interview is in a different office from before.', answer: false, explanation: { ar: 'قال in the same office.', en: 'The clip says the same office.' } },
        ],
        feedback: {
            ar: 'في المكالمات، الرقم اللي بعده كلمة changed هو اللي يهمك.',
            en: 'On a call, the number that follows the word changed is the one that matters.',
        },
    },
    {
        id: 'b1-u3-l4',
        level: 'B1',
        unitId: 'b1-u3',
        order: 4,
        title: { ar: 'استماع: عادة القهوة', en: 'Listening: the coffee habit' },
        skill: 'listening',
        minutes: 15,
        difficulty: 2,
        objectives: [
            { ar: 'تلقط عدد ونصيحة من حكاية قصيرة.', en: 'Catch a number and a piece of advice in a short story.' },
            { ar: 'تفهم used to عن عادة قديمة.', en: 'Understand used to for an old habit.' },
            { ar: 'تعرف إيه اللي اتغير في الآخر.', en: 'Find what changed in the end.' },
        ],
        explanation: {
            ar: [
                'الحكاية بتمشي في ترتيب: عادة قديمة، مشكلة، نصيحة، نتيجة.',
                'used to بتقولك إن الحاجة دي مش موجودة دلوقتي، فمتخلطش بين الماضي والحاضر.',
                'السؤال عن «دلوقتي» بيتجاوب من آخر جملتين، والسؤال عن «قبل» من أول جملة.',
            ],
            en: [
                'The story moves in order: old habit, problem, advice, result.',
                'Used to tells you the thing is not true now, so do not mix the past with the present.',
                'A question about now is answered in the last two sentences; a question about before is in the first.',
            ],
        },
        examples: [
            { text: 'I used to drink three cups before noon.', note: { ar: 'عادة قديمة.', en: 'An old habit.' } },
            { text: 'My doctor told me to stop after eleven.', note: { ar: 'النصيحة.', en: 'The advice.' } },
            { text: 'Now I sleep at eleven every night.', note: { ar: 'النتيجة.', en: 'The result.' } },
        ],
        exercises: [
            { id: 'b1-u3-l4-e1', kind: 'listen', prompt: 'How many cups of coffee did the speaker drink before noon?', audioId: 'b1-lx-02', options: ['Three', 'One', 'Two', 'Four'], answer: 0, explanation: { ar: 'قال three cups، ودلوقتي كوباية واحدة.', en: 'The clip says three cups; now it is one.' } },
            { id: 'b1-u3-l4-e2', kind: 'listen', prompt: 'What did the doctor say?', audioId: 'b1-lx-02', options: ['Stop coffee after eleven', 'Stop coffee completely', 'Drink more water at noon', 'Sleep in the afternoon'], answer: 0, explanation: { ar: 'النصيحة: بلاش قهوة بعد الساعة حداشر.', en: 'The advice was no coffee after eleven.' } },
            { id: 'b1-u3-l4-e3', kind: 'listen', prompt: 'How many cups does the speaker drink now?', audioId: 'b1-lx-02', options: ['One', 'Three', 'None', 'Two'], answer: 0, explanation: { ar: 'قال I still drink one cup.', en: 'The clip says one cup, in the morning.' } },
            { id: 'b1-u3-l4-e4', kind: 'fill', prompt: 'From the clip: for two weeks the speaker was tired and ___.', accepted: ['angry'], explanation: { ar: 'قال tired and angry.', en: 'The clip says tired and angry.' } },
            { id: 'b1-u3-l4-e5', kind: 'choice', prompt: 'What does the speaker do now in the morning?', options: ['Drinks one cup of coffee', 'Drinks three cups', 'Drinks nothing at all', 'Sleeps until noon'], answer: 0, explanation: { ar: 'كوباية واحدة في الصبح.', en: 'One cup, and only in the morning.' } },
            { id: 'b1-u3-l4-e6', kind: 'trueFalse', prompt: 'The speaker wakes up after the alarm now.', answer: false, explanation: { ar: 'قال wakes up before my alarm.', en: 'The clip says before the alarm.' } },
        ],
        feedback: {
            ar: 'الحكاية الشخصية أسهل في الاستماع لما تعرف ترتيبها: كان، حصل، اتعمل، بقى.',
            en: 'A personal story is easier to hear once you know its order: was, happened, was done, is now.',
        },
    },
    {
        id: 'b1-u4-l4',
        level: 'B1',
        unitId: 'b1-u4',
        order: 4,
        title: { ar: 'استماع: إعلان في المحطة', en: 'Listening: a station announcement' },
        skill: 'listening',
        minutes: 15,
        difficulty: 3,
        objectives: [
            { ar: 'تلقط تأخير ومدة من إعلان.', en: 'Catch a delay and its length from an announcement.' },
            { ar: 'تعرف الرصيف الصح.', en: 'Find the right platform.' },
            { ar: 'تفهم إن التغيير مجاني.', en: 'Understand that changing a ticket is free.' },
        ],
        explanation: {
            ar: [
                'إعلان المحطة بيبدأ بالخدمة اللي اتغيرت: الساعة كام ورايحة فين. بعدها السبب، وبعدها المدة.',
                'delayed by forty minutes يعني التأخير أربعين دقيقة، مش إن القطر هيقوم بعد أربعين دقيقة من دلوقتي.',
                'آخر جملة فيها معلومة بتريح المسافر: تذاكر تتغير من غير فلوس.',
            ],
            en: [
                'An announcement opens with the service that changed: the time and the destination. Then the reason, then the length.',
                'Delayed by forty minutes means the delay is forty minutes, not that the train leaves forty minutes from now.',
                'The last sentence has the useful detail: tickets can be changed without a fee.',
            ],
        },
        examples: [
            { text: 'The eight fifteen service is delayed by forty minutes.', note: { ar: 'الخدمة والتأخير.', en: 'The service and the delay.' } },
            { text: 'Passengers should wait on platform four.', note: { ar: 'الرصيف.', en: 'The platform.' } },
            { text: 'Tickets can be changed without a fee.', note: { ar: 'مجانًا.', en: 'Free of charge.' } },
        ],
        exercises: [
            { id: 'b1-u4-l4-e1', kind: 'listen', prompt: 'How long is the delay?', audioId: 'b1-lx-03', options: ['Forty minutes', 'Fifteen minutes', 'Fourteen minutes', 'Four hours'], answer: 0, explanation: { ar: 'قال delayed by forty minutes.', en: 'The clip says forty minutes.' } },
            { id: 'b1-u4-l4-e2', kind: 'listen', prompt: 'Which platform should passengers wait on?', audioId: 'b1-lx-03', options: ['Four', 'Fourteen', 'One', 'Eight'], answer: 0, explanation: { ar: 'قال platform four.', en: 'The clip says platform four.' } },
            { id: 'b1-u4-l4-e3', kind: 'listen', prompt: 'What does it cost to change a ticket?', audioId: 'b1-lx-03', options: ['Nothing', 'Forty pounds', 'A quarter of the price', 'Fifteen pounds'], answer: 0, explanation: { ar: 'قال without a fee، يعني ببلاش.', en: 'The clip says without a fee, so nothing.' } },
            { id: 'b1-u4-l4-e4', kind: 'fill', prompt: 'From the clip: the train goes to ___.', accepted: ['alexandria'], explanation: { ar: 'المدينة في أول جملة.', en: 'The destination is in the first line.' } },
            { id: 'b1-u4-l4-e5', kind: 'choice', prompt: 'Why is the train late?', options: ['Work on the line', 'Bad weather', 'A broken engine', 'Too many passengers'], answer: 0, explanation: { ar: 'السبب: work on the line.', en: 'The reason given is work on the line.' } },
            { id: 'b1-u4-l4-e6', kind: 'trueFalse', prompt: 'The café on the platform closes at ten.', answer: true, explanation: { ar: 'قال stays open until ten.', en: 'The clip says it stays open until ten.' } },
        ],
        feedback: {
            ar: 'في الإعلانات، الرقم اللي بعد by هو المدة. خد بالك منه، هو اللي بيتسأل عنه.',
            en: 'In announcements, the number after by is the length. That is the one questions ask about.',
        },
    },
];
