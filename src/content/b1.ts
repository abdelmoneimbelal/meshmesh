/** B1 — intermediate. Four units: opinion, work, health, travel problems. */
import type { LevelPackage } from './types';
import { B1_U1_LESSONS } from './b1-u1';
import { B1_U2_LESSONS } from './b1-u2';
import { B1_U3_LESSONS } from './b1-u3';
import { B1_U4_LESSONS } from './b1-u4';
import { B1_LISTENING_LESSONS } from './b1-listening';

export const B1: LevelPackage = {
    version: 3,
    level: 'B1',
    title: { ar: 'المستوى المتوسط', en: 'Intermediate' },
    units: [
        {
            id: 'b1-u1',
            level: 'B1',
            order: 1,
            title: { ar: 'الرأي والكلام', en: 'Opinion and speaking' },
            summary: { ar: 'تقول رأيك وتبرره، وتتكلم دقيقة عن نفسك، وتقرا رسالة رسمية.', en: 'Give and support an opinion, speak for a minute, and read a formal letter.' },
            lessonIds: [...B1_U1_LESSONS, ...B1_LISTENING_LESSONS.filter((l) => l.unitId === 'b1-u1')].map((l) => l.id),
        },
        {
            id: 'b1-u2',
            level: 'B1',
            order: 2,
            title: { ar: 'الشغل والمقابلة', en: 'Work and interviews' },
            summary: { ar: 'تحكي عن خبرتك، وتقرا إعلان وظيفة، وتكتب إيميل تقديم.', en: 'Talk about your experience, read a job advert, and write an application email.' },
            lessonIds: [...B1_U2_LESSONS, ...B1_LISTENING_LESSONS.filter((l) => l.unitId === 'b1-u2')].map((l) => l.id),
        },
        {
            id: 'b1-u3',
            level: 'B1',
            order: 3,
            title: { ar: 'الصحة والعادات', en: 'Health and habits' },
            summary: { ar: 'تنصح وتشرح شرط، وتقرا مقال عن النوم، وتحكي عن عادة غيرتها.', en: 'Give advice and state conditions, read an article on sleep, and talk about a habit you changed.' },
            lessonIds: [...B1_U3_LESSONS, ...B1_LISTENING_LESSONS.filter((l) => l.unitId === 'b1-u3')].map((l) => l.id),
        },
        {
            id: 'b1-u4',
            level: 'B1',
            order: 4,
            title: { ar: 'السفر ومشاكله', en: 'Travel problems' },
            summary: { ar: 'تحكي مشكلة بالترتيب، وتقرا تقييم فندق، وتكتب تقييم قصير.', en: 'Tell a problem in order, read a hotel review, and write a short review.' },
            lessonIds: [...B1_U4_LESSONS, ...B1_LISTENING_LESSONS.filter((l) => l.unitId === 'b1-u4')].map((l) => l.id),
        },
    ],
    lessons: [...B1_U1_LESSONS, ...B1_U2_LESSONS, ...B1_U3_LESSONS, ...B1_U4_LESSONS, ...B1_LISTENING_LESSONS],
    vocabulary: [
        { id: 'b1-w-opinion', level: 'B1', word: 'opinion', meaning: { ar: 'رأي' }, ipa: '/əˈpɪnjən/', example: 'In my opinion, the price is high.', category: 'discussion' },
        { id: 'b1-w-agree', level: 'B1', word: 'agree', meaning: { ar: 'يوافق' }, ipa: '/əˈɡriː/', example: 'I agree with you.', category: 'discussion' },
        { id: 'b1-w-disagree', level: 'B1', word: 'disagree', meaning: { ar: 'يختلف' }, ipa: '/ˌdɪsəˈɡriː/', example: 'I disagree with that idea.', category: 'discussion' },
        { id: 'b1-w-because', level: 'B1', word: 'because', meaning: { ar: 'لأن' }, ipa: '/bɪˈkɒz/', example: 'I stayed home because it was raining.', category: 'linking' },
        { id: 'b1-w-reason', level: 'B1', word: 'reason', meaning: { ar: 'سبب' }, ipa: '/ˈriːzn/', example: 'What is the reason for the delay?', category: 'discussion' },
        { id: 'b1-w-complain', level: 'B1', word: 'complain', meaning: { ar: 'يشتكي' }, ipa: '/kəmˈpleɪn/', example: 'I am writing to complain about an order.', category: 'formal' },
        { id: 'b1-w-refund', level: 'B1', word: 'refund', meaning: { ar: 'استرداد الفلوس' }, ipa: '/ˈriːfʌnd/', example: 'I would like a full refund.', category: 'shopping' },
        { id: 'b1-w-replacement', level: 'B1', word: 'replacement', meaning: { ar: 'بديل' }, ipa: '/rɪˈpleɪsmənt/', example: 'I asked for a replacement.', category: 'shopping' },
        { id: 'b1-w-disappointed', level: 'B1', word: 'disappointed', meaning: { ar: 'زعلان / مخذول' }, ipa: '/ˌdɪsəˈpɔɪntɪd/', example: 'I was disappointed with the service.', category: 'feelings' },
        { id: 'b1-w-grateful', level: 'B1', word: 'grateful', meaning: { ar: 'ممتن' }, ipa: '/ˈɡreɪtfl/', example: 'I would be grateful for a reply.', category: 'formal' },
        { id: 'b1-w-order', level: 'B1', word: 'order', meaning: { ar: 'طلب / طلبية' }, ipa: '/ˈɔːdə/', example: 'The order arrived on 3 May.', category: 'shopping' },
        { id: 'b1-w-service', level: 'B1', word: 'service', meaning: { ar: 'خدمة' }, ipa: '/ˈsɜːvɪs/', example: 'The service was slow.', category: 'daily' },
        { id: 'b1-w-delay', level: 'B1', word: 'delay', meaning: { ar: 'تأخير' }, ipa: '/dɪˈleɪ/', example: 'There was a long delay.', category: 'travel' },
        { id: 'b1-w-although', level: 'B1', word: 'although', meaning: { ar: 'رغم إن' }, ipa: '/ɔːlˈðəʊ/', example: 'Although it was raining, we went out.', category: 'linking' },
        { id: 'b1-w-advice', level: 'B1', word: 'advice', meaning: { ar: 'نصيحة' }, ipa: '/ədˈvaɪs/', example: 'Can I give you some advice?', category: 'discussion' },
        { id: 'b1-w-interview', level: 'B1', word: 'interview', meaning: { ar: 'مقابلة' }, ipa: '/ˈɪntəvjuː/', example: 'The interview is on Monday at ten.', category: 'work' },
        { id: 'b1-w-experience', level: 'B1', word: 'experience', meaning: { ar: 'خبرة' }, ipa: '/ɪkˈspɪəriəns/', example: 'I have five years of experience in hotels.', category: 'work' },
        { id: 'b1-w-requirement', level: 'B1', word: 'requirement', meaning: { ar: 'شرط / مطلب' }, ipa: '/rɪˈkwaɪəmənt/', example: 'Good English is a requirement for this job.', category: 'work' },
        { id: 'b1-w-shift', level: 'B1', word: 'shift', meaning: { ar: 'وردية' }, ipa: '/ʃɪft/', example: 'The night shift starts at ten.', category: 'work' },
        { id: 'b1-w-healthy', level: 'B1', word: 'healthy', meaning: { ar: 'صحي' }, ipa: '/ˈhelθi/', example: 'A short walk every day is healthy.', category: 'health' },
        { id: 'b1-w-habit', level: 'B1', word: 'habit', meaning: { ar: 'عادة' }, ipa: '/ˈhæbɪt/', example: 'Reading before bed is a good habit.', category: 'health' },
        { id: 'b1-w-tired', level: 'B1', word: 'tired', meaning: { ar: 'تعبان' }, ipa: '/ˈtaɪəd/', example: 'I was tired after the long drive.', category: 'health' },
        { id: 'b1-w-luggage', level: 'B1', word: 'luggage', meaning: { ar: 'شنط السفر' }, ipa: '/ˈlʌɡɪdʒ/', example: 'My luggage arrived two days late.', category: 'travel' },
        { id: 'b1-w-delayed', level: 'B1', word: 'delayed', meaning: { ar: 'متأخر' }, ipa: '/dɪˈleɪd/', example: 'The flight was delayed by three hours.', category: 'travel' },
        { id: 'b1-w-review', level: 'B1', word: 'review', meaning: { ar: 'تقييم' }, ipa: '/rɪˈvjuː/', example: 'I wrote a short review of the hotel.', category: 'travel' },
    ],
    grammar: [
        {
            id: 'b1-g-opinion',
            level: 'B1',
            title: { ar: 'التعبير عن الرأي', en: 'Expressing an opinion' },
            explanation: {
                ar: ['I think / In my opinion للرأي، وبعدهم جملة كاملة.', 'because للسبب وso للنتيجة، ومش بنستخدم الاتنين في نفس الجملة.'],
                en: ['I think and in my opinion take a full clause.', 'Because gives the reason, so gives the result, and they are not used together in one clause.'],
            },
            examples: ['I think it is a good idea.', 'In my opinion, the film is too long.', 'It was raining, so I stayed home.'],
            commonMistakes: [
                { wrong: 'I think it is good because so I bought it.', right: 'It is good, so I bought it.', why: { ar: 'because وso مينفعش يجتمعوا في نفس الربط.', en: 'Because and so cannot both link the same pair of clauses.' } },
                { wrong: 'In my opinion is expensive.', right: 'In my opinion, it is expensive.', why: { ar: 'بعد in my opinion لازم جملة كاملة.', en: 'In my opinion needs a full clause after it.' } },
            ],
            practiceIds: ['b1-u1-l1-e1', 'b1-u1-l1-e2', 'b1-u1-l1-e6'],
        },
        {
            id: 'b1-g-formal-letter',
            level: 'B1',
            title: { ar: 'الرسالة الرسمية', en: 'The formal letter' },
            explanation: {
                ar: ['Dear Sir or Madam للافتتاح، وYours sincerely للختام.', 'الغرض في أول سطر: I am writing to complain about…'],
                en: ['Open with Dear Sir or Madam and close with Yours sincerely.', 'State the purpose in the first line: I am writing to complain about…'],
            },
            examples: ['Dear Sir or Madam,', 'I am writing to complain about an order.', 'Yours sincerely,'],
            commonMistakes: [
                { wrong: 'Dear Sir or Madam, ... Love, Nadia', right: 'Dear Sir or Madam, ... Yours sincerely, Nadia', why: { ar: 'الختام لازم يطابق درجة الرسمية.', en: 'The closing must match the level of formality.' } },
            ],
            practiceIds: ['b1-u1-l3-e5', 'b1-u1-l3-e1'],
        },
        {
            id: 'b1-g-present-perfect',
            level: 'B1',
            title: { ar: 'الخبرة: present perfect', en: 'Experience: the present perfect' },
            explanation: {
                ar: ['have/has + التصريف التالت للخبرة من غير وقت محدد.', 'for مع المدة، وsince مع نقطة البداية.'],
                en: ['Have/has plus a past participle for experience with no fixed time.', 'For goes with a length of time, since with a starting point.'],
            },
            examples: ['I have worked in a bank for three years.', 'She has been a team leader since 2022.', 'Have you ever managed a team?'],
            commonMistakes: [
                { wrong: 'I have seen him yesterday.', right: 'I saw him yesterday.', why: { ar: 'yesterday وقت معروف، فالماضي البسيط.', en: 'Yesterday is a finished time, so the past simple.' } },
                { wrong: 'Yes, I did.', right: 'Yes, I have.', why: { ar: 'الرد القصير بيتبع الفعل المساعد في السؤال.', en: 'The short answer follows the auxiliary of the question.' } },
            ],
            practiceIds: ['b1-u2-l1-e2', 'b1-u2-l1-e5', 'b1-u2-l1-e7'],
        },
        {
            id: 'b1-g-advice-conditional',
            level: 'B1',
            title: { ar: 'النصيحة والشرط الأول', en: 'Advice and the first conditional' },
            explanation: {
                ar: ['should وshouldn’t للنصيحة.', 'if + مضارع بسيط، والنتيجة will + فعل. وunless = if not.'],
                en: ['Should and shouldn’t give advice.', 'If plus the present simple, with will plus a verb in the result. Unless means if not.'],
            },
            examples: ['You should sleep earlier.', 'If you walk every day, you will sleep better.', 'Unless you rest, the pain will come back.'],
            commonMistakes: [
                { wrong: 'If you will rest, you will feel better.', right: 'If you rest, you will feel better.', why: { ar: 'بعد if مضارع بسيط مش will.', en: 'The if-clause takes the present simple, not will.' } },
            ],
            practiceIds: ['b1-u3-l1-e2', 'b1-u3-l1-e3', 'b1-u3-l1-e4'],
        },
        {
            id: 'b1-g-past-continuous',
            level: 'B1',
            title: { ar: 'الخلفية والحدث', en: 'Background and event' },
            explanation: {
                ar: ['was/were + ing هي الخلفية، والماضي البسيط هو الحدث اللي قطعها.', 'while مع الخلفية، وwhen مع الحدث.'],
                en: ['Was/were plus ing is the background; the past simple is the event that cuts across it.', 'While goes with the background, when with the event.'],
            },
            examples: ['While we were checking in, the system stopped working.', 'I was walking to the station when it started to rain.'],
            commonMistakes: [
                { wrong: 'While I waited, the light went out.', right: 'While I was waiting, the light went out.', why: { ar: 'while محتاجة خلفية مستمرة.', en: 'While needs a continuous background.' } },
            ],
            practiceIds: ['b1-u4-l1-e2', 'b1-u4-l1-e3', 'b1-u4-l1-e6'],
        },
    ],
};
