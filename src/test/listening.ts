/**
 * Listening items.
 *
 * Each one is a short English line, bundled with the app as a local audio file,
 * and one question whose answer is said outright in that line. A listening item
 * without its audio file is never shipped: the build drops the whole section
 * rather than ship a question nobody can hear.
 */
import type { Level } from './questions';

export type ListeningItem = {
    id: string;
    audioId: string;
    level: Level;
    difficulty: number;
    /** Exactly what the audio says. Kept for the answer key and the tests. */
    transcript: string;
    prompt: string;
    options: string[];
    answer: number;
    /** The words in the line that carry the answer. */
    keyPhrase: string;
    explanation: { ar: string; en: string };
};

export const LISTENING: ListeningItem[] = [
    {
        id: 'l-a2-01', audioId: 'lx-a2-01', level: 'A2', difficulty: 1,
        transcript: 'The cafe closes at four on Sundays.',
        prompt: 'What time does the cafe close on Sundays?',
        options: ['Four', 'Six', 'Eight', 'Twelve'], answer: 0, keyPhrase: 'four',
        explanation: { ar: 'الجملة بتقول "closes at four" — أربعة.', en: 'The line says the cafe closes at four.' },
    },
    {
        id: 'l-a2-02', audioId: 'lx-a2-02', level: 'A2', difficulty: 2,
        // The script wrote 7:00; the voice says "seven o'clock".
        transcript: "I would like two tickets for the seven o'clock show, please.",
        prompt: 'Which show does the speaker want?',
        options: ['The seven o\'clock show', 'The eight o\'clock show', 'The nine o\'clock show', 'The six o\'clock show'], answer: 0, keyPhrase: "seven o'clock",
        explanation: { ar: 'الطلب على عرض الساعة سبعة، والتذكرتين عدد مش وقت.', en: 'The tickets are for the seven o\'clock show; two is the number of tickets.' },
    },
    {
        id: 'l-b1-01', audioId: 'lx-b1-01', level: 'B1', difficulty: 1,
        // The script wrote 10:00; the voice says "ten".
        transcript: 'The meeting has been moved from Tuesday to Thursday at ten.',
        prompt: 'When is the meeting now?',
        options: ['Thursday at ten', 'Tuesday at ten', 'Thursday at two', 'Tuesday at two'], answer: 0, keyPhrase: 'Thursday at ten',
        explanation: { ar: 'الاجتماع اتنقل من الثلاثاء للخميس الساعة عشرة.', en: 'It moved from Tuesday to Thursday, and the time is ten.' },
    },
    {
        id: 'l-b1-02', audioId: 'lx-b1-02', level: 'B1', difficulty: 2,
        transcript: 'Take the number nine bus and get off at the third stop.',
        prompt: 'Which bus should you take?',
        options: ['Number nine', 'Number five', 'Number three', 'Number twelve'], answer: 0, keyPhrase: 'number nine',
        explanation: { ar: 'الرقم nine للباص، وthree عدد المحطات.', en: 'Nine is the bus; three is the stop count.' },
    },
    {
        id: 'l-b2-01', audioId: 'lx-b2-01', level: 'B2', difficulty: 1,
        transcript: 'I booked a table for six, but I will be about twenty minutes late.',
        prompt: 'How late will the speaker be?',
        options: ['About twenty minutes', 'About six minutes', 'About twelve minutes', 'About thirty minutes'], answer: 0, keyPhrase: 'twenty minutes',
        explanation: { ar: 'التأخير حوالي عشرين دقيقة، وستة هو ميعاد الحجز.', en: 'The delay is about twenty minutes; six is the booking time.' },
    },
    {
        id: 'l-b2-02', audioId: 'lx-b2-02', level: 'B2', difficulty: 2,
        transcript: 'The museum is free on Fridays, but you still need to book a slot online.',
        prompt: 'What do you still have to do on Fridays?',
        options: ['Book a slot online', 'Pay at the door', 'Come before noon', 'Call the museum'], answer: 0, keyPhrase: 'book a slot online',
        explanation: { ar: 'الدخول مجاني يوم الجمعة، بس لازم تحجز ميعاد أونلاين.', en: 'Entry is free, but a slot still has to be booked online.' },
    },
];

export const LISTENING_BY_ID: Record<string, ListeningItem> = LISTENING.reduce<Record<string, ListeningItem>>((acc, item) => {
    acc[item.id] = item;
    return acc;
}, {});
