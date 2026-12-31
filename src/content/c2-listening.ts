/**
 * C2 listening. One clip per unit, three questions on facts stated outright,
 * and three exercises on the language the clip uses.
 */
import type { Lesson } from './types';

export const C2_LISTENING_LESSONS: Lesson[] = [
    {
        id: 'c2-u1-l4',
        level: 'C2',
        unitId: 'c2-u1',
        order: 4,
        title: { ar: 'استماع: مراجعة بتتقلب', en: 'Listening: a review that turns' },
        skill: 'listening',
        minutes: 20,
        difficulty: 5,
        objectives: [
            { ar: 'تلقط الحكم اللي بيتقلب في النص.', en: 'Catch the verdict as it turns in the clip.' },
            { ar: 'تفصل العيب عن المدح.', en: 'Separate the flaw from the praise.' },
            { ar: 'تلقط رقم من الوصف.', en: 'Catch a number from the description.' },
        ],
        explanation: {
            ar: [
                'المراجعة بتوصف الأول (spare, stubbornly so)، وبعدها بتقلب بـFor all its slowness.',
                'العيب بيتقال صريح: the weakness is not the pace. it is the dialogue.',
                'الرقم (forty pages) وصف مش حكم، والسؤال بيسأل عنه زي ما هو.',
            ],
            en: [
                'The review describes first (spare, stubbornly so), then turns with For all its slowness.',
                'The flaw is stated plainly: the weakness is not the pace, it is the dialogue.',
                'The number (forty pages) is description, not judgement, and the question asks for it as it stands.',
            ],
        },
        examples: [
            { text: 'The prose is spare, almost stubbornly so.', note: { ar: 'حكم في صفة.', en: 'A judgement inside an adjective.' } },
            { text: 'For all its slowness, the novel earns its ending.', note: { ar: 'القلب.', en: 'The turn.' } },
            { text: 'The weakness is not the pace; it is the dialogue.', note: { ar: 'العيب صريح.', en: 'The flaw, stated.' } },
        ],
        exercises: [
            { id: 'c2-u1-l4-e1', kind: 'listen', prompt: 'How many pages does a single afternoon take?', audioId: 'c2-lx-01', options: ['Forty', 'Thirty', 'Fourteen', 'Four'], answer: 0, explanation: { ar: 'قال forty pages، وتلاتين هي عدد صفحات النهاية.', en: 'Forty pages for the afternoon; thirty is the closing section.' } },
            { id: 'c2-u1-l4-e2', kind: 'listen', prompt: 'What does the reviewer name as the weakness?', audioId: 'c2-lx-01', options: ['The dialogue', 'The pace', 'The ending', 'The length'], answer: 0, explanation: { ar: 'قال the weakness is not the pace but the dialogue.', en: 'The weakness is the dialogue, not the pace.' } },
            { id: 'c2-u1-l4-e3', kind: 'listen', prompt: 'What does the reviewer say about the ending?', audioId: 'c2-lx-01', options: ['The novel earns it', 'It arrives too early', 'It is the weakest part', 'It is missing'], answer: 0, explanation: { ar: 'قال the novel earns its ending.', en: 'The novel earns its ending.' } },
            { id: 'c2-u1-l4-e4', kind: 'fill', prompt: 'From the review: the last ___ pages are as controlled as anything published this year.', accepted: ['thirty', '30'], explanation: { ar: 'الرقم في النص.', en: 'The number is in the clip.' } },
            { id: 'c2-u1-l4-e5', kind: 'choice', prompt: 'Which phrase turns the verdict?', options: ['For all its slowness', 'almost stubbornly so', 'a reader looking for plot', 'the weakness is'], answer: 0, explanation: { ar: 'For all its slowness هي اللفة.', en: 'For all its slowness is the turn.' } },
            { id: 'c2-u1-l4-e6', kind: 'trueFalse', prompt: 'The reviewer praises the prose without any reservation.', answer: false, explanation: { ar: 'قال almost stubbornly so، وده تحفظ.', en: 'Almost stubbornly so carries a reservation.' } },
        ],
        feedback: {
            ar: 'المراجعة بتتقرا من جملة اللفة. لو مش لاقيها، اقرا تاني، هي موجودة.',
            en: 'A review is read from its turning sentence. If you cannot find it, read again; it is there.',
        },
    },
    {
        id: 'c2-u2-l4',
        level: 'C2',
        unitId: 'c2-u2',
        order: 4,
        title: { ar: 'استماع: خطاب وطلب واحد', en: 'Listening: a speech with one ask' },
        skill: 'listening',
        minutes: 20,
        difficulty: 5,
        objectives: [
            { ar: 'تلقط الطلب الواحد من خطاب.', en: 'Catch the single ask of a speech.' },
            { ar: 'تفهم إعادة صياغة السؤال.', en: 'Follow the reframing of the question.' },
            { ar: 'تلقط رقم من الحجة.', en: 'Catch a number from the argument.' },
        ],
        explanation: {
            ar: [
                'الخطاب بيبدأ باعتراف (admittedly)، وبعدها Yet، وبعدها إعادة صياغة السؤال.',
                'إعادة الصياغة هي الحجة: هو مش بيرد على السؤال، هو بيقول إنه سؤال غلط.',
                'الطلب في آخر جملة، ومفرد: a date.',
            ],
            en: [
                'The speech opens with a concession (admittedly), then Yet, then a reframing of the question.',
                'The reframing is the argument: the speaker does not answer the question, he says it is the wrong one.',
                'The ask is in the last sentence, and it is a single thing: a date.',
            ],
        },
        examples: [
            { text: 'Admittedly, a crossing costs money.', note: { ar: 'اعتراف.', en: 'A concession.' } },
            { text: 'That is the wrong question.', note: { ar: 'إعادة صياغة.', en: 'A reframing.' } },
            { text: 'So I ask for one thing: a date.', note: { ar: 'الطلب.', en: 'The ask.' } },
        ],
        exercises: [
            { id: 'c2-u2-l4-e1', kind: 'listen', prompt: 'What is the speaker asking for?', audioId: 'c2-lx-02', options: ['A date', 'A crossing', 'A study', 'More money'], answer: 0, explanation: { ar: 'الطلب في آخر جملة: a date.', en: 'The ask is a date.' } },
            { id: 'c2-u2-l4-e2', kind: 'listen', prompt: 'How often has the alternative been paid for?', audioId: 'c2-lx-02', options: ['Twice in six years', 'Once in two years', 'Twice in sixteen years', 'Never'], answer: 0, explanation: { ar: 'قال twice in six years.', en: 'The clip says twice in six years.' } },
            { id: 'c2-u2-l4-e3', kind: 'listen', prompt: 'What does the speaker say about the choice between speed and safety?', audioId: 'c2-lx-02', options: ['It is the wrong question', 'Safety must win', 'Speed must win', 'It is a fair choice'], answer: 0, explanation: { ar: 'قال إنه سؤال غلط.', en: 'He calls it the wrong question.' } },
            { id: 'c2-u2-l4-e4', kind: 'fill', prompt: 'From the speech: a crossing is not slower for the driver, it is slower for the ___.', accepted: ['street'], explanation: { ar: 'الكلمة في إعادة الصياغة.', en: 'The word is in the reframing.' } },
            { id: 'c2-u2-l4-e5', kind: 'choice', prompt: 'What does the concession do in this speech?', options: ['It shows the speaker is fair before he pushes back', 'It weakens the ask', 'It repeats the ask', 'It ends the speech'], answer: 0, explanation: { ar: 'الاعتراف بيكسب ثقة قبل الدفع.', en: 'The concession buys trust before the push.' } },
            { id: 'c2-u2-l4-e6', kind: 'trueFalse', prompt: 'The speaker asks for a study before a decision.', answer: false, explanation: { ar: 'قال مش دراسة: a date.', en: 'He refuses a study and asks for a date.' } },
        ],
        feedback: {
            ar: 'الخطاب القوي بيعترف قبل ما يطلب. والطلب اللي بيتقال في جملة واحدة بيتنفذ.',
            en: 'A strong speech concedes before it asks, and an ask in one sentence gets done.',
        },
    },
    {
        id: 'c2-u3-l4',
        level: 'C2',
        unitId: 'c2-u3',
        order: 4,
        title: { ar: 'استماع: إشعار قانوني', en: 'Listening: a legal notice' },
        skill: 'listening',
        minutes: 20,
        difficulty: 5,
        objectives: [
            { ar: 'تلقط مدتين مختلفتين في إشعار واحد.', en: 'Catch two different periods in one notice.' },
            { ar: 'تفهم شرط إنهاء العقد.', en: 'Understand the condition for ending the agreement.' },
            { ar: 'تلقط الاستثناء اللي بيحمي المستأجر.', en: 'Spot the exception that protects the tenant.' },
        ],
        explanation: {
            ar: [
                'في الإشعار مدة دفع (fourteen days) ومدة إنهاء (30 days written notice). متخلطهمش.',
                'الإنهاء مشروط: provided that no sum remains unpaid at the date of the notice.',
                'الاستثناء في آخر النص: save for sums disputed in writing before that date. ده اللي بيحمي المستأجر.',
            ],
            en: [
                'The notice has a payment period (fourteen days) and a notice period (30 days written notice). Do not merge them.',
                'Ending the agreement is conditional: provided that no sum remains unpaid at the date of the notice.',
                'The exception closes the notice: save for sums disputed in writing before that date. That is what protects the tenant.',
            ],
        },
        examples: [
            { text: 'The tenant shall pay within fourteen days of the invoice date.', note: { ar: 'مدة الدفع.', en: 'The payment period.' } },
            { text: 'The tenant may end the agreement on 30 days written notice.', note: { ar: 'مدة الإنذار كما تُقال.', en: 'The notice period as spoken.' } },
            { text: 'Save for sums disputed in writing before that date.', note: { ar: 'الاستثناء.', en: 'The exception.' } },
        ],
        exercises: [
            { id: 'c2-u3-l4-e1', kind: 'listen', prompt: 'How many days does the tenant have to pay?', audioId: 'c2-lx-03', options: ['Fourteen', 'Thirty', 'Forty', 'Four'], answer: 0, explanation: { ar: 'الدفع في أربعتاشر يوم، والإنهاء بتلاتين.', en: 'Payment is fourteen days; ending the agreement is thirty.' } },
            { id: 'c2-u3-l4-e2', kind: 'listen', prompt: 'How much notice does the tenant give to end the agreement?', audioId: 'c2-lx-03', options: ['30 days written notice', '14 days written notice', '30 days verbal notice', 'Three months'], answer: 0, explanation: { ar: 'قال 30 days written notice، من غير ملكية.', en: 'The clip says 30 days written notice.' } },
            { id: 'c2-u3-l4-e3', kind: 'listen', prompt: 'Which sums are excluded from the condition?', audioId: 'c2-lx-03', options: ['Sums disputed in writing before that date', 'Sums below forty pounds', 'Sums paid in cash', 'Sums for repairs'], answer: 0, explanation: { ar: 'الاستثناء: المبالغ المتنازع عليها كتابةً.', en: 'The exception covers sums disputed in writing.' } },
            { id: 'c2-u3-l4-e4', kind: 'fill', prompt: 'From the notice: the landlord may charge ___ on any sum unpaid after that period.', accepted: ['interest'], explanation: { ar: 'الكلمة في الإشعار.', en: 'The word is in the notice.' } },
            { id: 'c2-u3-l4-e5', kind: 'choice', prompt: 'What does provided that introduce?', options: ['A condition on the right to end the agreement', 'A new payment period', 'A rent increase', 'An apology'], answer: 0, explanation: { ar: 'provided that = بشرط إن.', en: 'Provided that introduces a condition.' } },
            { id: 'c2-u3-l4-e6', kind: 'trueFalse', prompt: 'The notice allows the tenant to end the agreement while owing money.', answer: false, explanation: { ar: 'الشرط: مفيش مبالغ مستحقة غير متنازع عليها.', en: 'The condition is that nothing is owed undisputed.' } },
        ],
        feedback: {
            ar: 'في النصوص القانونية، كل مدة ليها وظيفة. اكتب المدد على ورقة قبل ما تجاوب.',
            en: 'In legal texts every period has a job. Write the periods down before you answer.',
        },
    },
    {
        id: 'c2-u4-l4',
        level: 'C2',
        unitId: 'c2-u4',
        order: 4,
        title: { ar: 'استماع: مترجم بيشرح اختياره', en: 'Listening: a translator explains a choice' },
        skill: 'listening',
        minutes: 20,
        difficulty: 5,
        objectives: [
            { ar: 'تفهم ليه الترجمة الحرفية بتفشل.', en: 'Understand why a literal rendering fails.' },
            { ar: 'تلقط إيه اللي اتحفظ وإيه اللي اتحذف.', en: 'Catch what was kept and what was lost.' },
            { ar: 'تعرف إمتى المترجم يشرح بدل ما يترجم.', en: 'Know when a translator explains instead of translating.' },
        ],
        explanation: {
            ar: [
                'المترجم بيقول القرار صريح: خد المعنى وساب الصورة. ده اختيار مش خطأ.',
                'كلمة nonsense هي الحكم على الترجمة الحرفية، وهي المفتاح في السؤال.',
                'الشرط في آخر جملة: لو الصورة أهم، كان شرحها في جملة. ده معيار القرار.',
            ],
            en: [
                'The translator states the choice plainly: he kept the meaning and dropped the picture. That is a choice, not an error.',
                'Nonsense is the verdict on a literal rendering, and it is the key to the question.',
                'The condition is in the last sentence: if the picture mattered more, he would explain it in a clause. That is the test.',
            ],
        },
        examples: [
            { text: 'A literal rendering would be nonsense in English.', note: { ar: 'حكم على الحرفي.', en: 'A verdict on the literal.' } },
            { text: 'I lost the picture and kept the meaning.', note: { ar: 'القرار.', en: 'The choice.' } },
            { text: 'I would have explained it in a clause.', note: { ar: 'شرح بدل ترجمة.', en: 'An explanation instead of a translation.' } },
        ],
        exercises: [
            { id: 'c2-u4-l4-e1', kind: 'listen', prompt: 'What did the translator keep?', audioId: 'c2-lx-04', options: ['The meaning', 'The picture', 'The word order', 'The rhythm'], answer: 0, explanation: { ar: 'قال lost the picture and kept the meaning.', en: 'He kept the meaning and lost the picture.' } },
            { id: 'c2-u4-l4-e2', kind: 'listen', prompt: 'What would a literal rendering be, in his words?', audioId: 'c2-lx-04', options: ['Nonsense', 'Poetic', 'Clear', 'Shorter'], answer: 0, explanation: { ar: 'قال nonsense.', en: 'He says nonsense.' } },
            { id: 'c2-u4-l4-e3', kind: 'listen', prompt: 'What would he do if the picture mattered more than the meaning?', audioId: 'c2-lx-04', options: ['Explain it in a clause', 'Keep the picture only', 'Refuse the job', 'Translate it word for word'], answer: 0, explanation: { ar: 'قال he would have explained it in a clause.', en: 'He would explain it in a clause.' } },
            { id: 'c2-u4-l4-e4', kind: 'fill', prompt: 'From the clip: the Arabic image mentions breaking a ___.', accepted: ['world'], explanation: { ar: 'الصورة العربية في أول جملة.', en: 'The image is named in the first line.' } },
            { id: 'c2-u4-l4-e5', kind: 'choice', prompt: 'How does he describe the choice he made?', options: ['A choice a translator makes every page', 'A mistake he would fix', 'The publisher’s decision', 'An accident'], answer: 0, explanation: { ar: 'قال it is the choice a translator makes every page.', en: 'He calls it the choice a translator makes every page.' } },
            { id: 'c2-u4-l4-e6', kind: 'trueFalse', prompt: 'He translated the Arabic image word for word.', answer: false, explanation: { ar: 'قال إن الحرفي بيبقى nonsense.', en: 'He says the literal version would be nonsense.' } },
        ],
        feedback: {
            ar: 'الترجمة قرار متكرر: كل جملة تسأل نفسك، أهم الصورة ولا المعنى؟',
            en: 'Translation is a repeated decision: for every sentence, does the picture or the meaning matter more?',
        },
    },
];
