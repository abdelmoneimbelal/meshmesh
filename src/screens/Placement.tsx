/**
 * Phase 03: the offline placement test.
 *
 * Intro -> 21 adaptive questions -> a result that is saved locally. Everything
 * runs from the bundled question bank: no network, no audio, no server.
 */
import React, { useEffect, useState } from 'react';
import { Mascot } from '../brand/mascot';
import { AppBar, Bar, Button, Card, Chip, Footer, Note, Screen } from '../ds/ui';
import { localeOf, num, t } from '../i18n';
import { PASSAGE_BY_ID } from '../test/questions';
import type { Level, Question, SkillArea } from '../test/questions';
import { LISTENING_ON, SECTIONS, SKILL_LABELS, TEST_LENGTH, feedbackFor, isCorrect, levelIndexOf, newSeed, questionById, scoreAttempt, selectNext } from '../test/engine';
import type { Answer, Result } from '../test/engine';
import { appendAttempt, clearInProgress, saveInProgress } from '../store/attempts';
import type { Attempt, InProgress } from '../store/attempts';
import type { Profile } from '../store/profile';

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

function sectionOf(index: number) {
    let n = 0;
    for (const s of SECTIONS) {
        if (index < n + s.count) return s;
        n += s.count;
    }
    return SECTIONS[SECTIONS.length - 1];
}

function SectionChip(props: { index: number }) {
    const s = sectionOf(props.index);
    return <Chip brand>{t(s.labelAr, s.labelEn)}</Chip>;
}

function QuestionView(props: {
    question: Question;
    given: number | string | null;
    onGiven: (value: number | string) => void;
}) {
    const q = props.question;
    const passage = q.passageId ? PASSAGE_BY_ID[q.passageId] : null;
    return (
        <>
            {q.audioId ? (
                <Card>
                    <p className="m-tiny">{t('اسمع السؤال', 'Listen')}</p>
                    <audio
                        controls
                        preload="auto"
                        src={`audio/${q.audioId}.wav`}
                        style={{ width: '100%', marginTop: 10 }}
                        aria-label={t('تسجيل صوتي للسؤال', 'Question audio')}
                    />
                    <p className="m-small" style={{ marginTop: 8 }}>{t('تقدر تسمعه أكتر من مرة.', 'You can play it more than once.')}</p>
                </Card>
            ) : null}
            {passage ? (
                <div className="m-passage" dir="ltr">
                    <p className="m-tiny" style={{ marginBottom: 8, textAlign: 'start' }}>{passage.title}</p>
                    <span style={{ display: 'block', textAlign: 'start' }}>{passage.text}</span>
                </div>
            ) : null}
            <Card>
                <p className="m-body" dir="ltr" style={{ color: 'var(--m-ink)', fontSize: 17, fontWeight: 700, textAlign: 'start' }}>
                    {q.prompt}
                </p>
                <div className="m-stack" style={{ marginTop: 14 }}>
                    {q.type === 'fill' ? (
                        <input
                            className="m-input"
                            dir="ltr"
                            value={typeof props.given === 'string' ? props.given : ''}
                            placeholder={t('اكتب الإجابة', 'Type your answer')}
                            onChange={(e) => props.onGiven(e.target.value)}
                            aria-label={t('الإجابة', 'Answer')}
                        />
                    ) : (
                        (q.options || []).map((opt, i) => (
                            <button
                                key={i}
                                type="button"
                                className="m-option"
                                aria-pressed={props.given === i}
                                onClick={() => props.onGiven(i)}
                            >
                                <span className="m-option-key" aria-hidden="true">{LETTERS[i]}</span>
                                <span dir="ltr" style={{ textAlign: 'start' }}>{opt}</span>
                            </button>
                        ))
                    )}
                </div>
            </Card>
        </>
    );
}

function ResultView(props: {
    result: Result;
    answers: Answer[];
    onAdopt: () => void;
    onRetake: () => void;
    onHome: () => void;
    adopted: boolean;
}) {
    const r = props.result;
    const [review, setReview] = useState(false);
    const fb = feedbackFor(r.level);
    return (
        <Screen>
            <div>
                <p className="m-tiny">{t('نتيجتك', 'Your result')}</p>
                <h1 className="m-display">{t('مستواك التقديري', 'Your estimated level')}</h1>
            </div>

            <Card hero>
                <div className="m-feedback">
                    <Mascot mood={levelIndexOf(r.level) >= 2 ? 'cheer' : 'calm'} size={92} />
                    <div className="m-grow">
                        <div className="m-level">
                            <span className="m-level-num" style={{ color: 'var(--m-on-brand)' }}>{r.level}</span>
                            <span style={{ color: 'var(--m-on-brand)', fontWeight: 700 }}>{t('من ٦ مستويات', 'of 6 levels')}</span>
                        </div>
                        <p style={{ margin: '8px 0 0', color: 'var(--m-on-brand)', fontSize: 14, lineHeight: 1.6 }}>{t(fb.ar, fb.en)}</p>
                    </div>
                </div>
            </Card>

            <Card>
                <div className="m-spread">
                    <h3 className="m-head">{t('التفصيل', 'Breakdown')}</h3>
                    <Chip>{t(`${r.correct} من ${r.total} صح`, `${r.correct} of ${r.total} correct`)}</Chip>
                </div>
                <div className="m-stack" style={{ marginTop: 14 }}>
                    {r.skills.map((s) => (
                        <div key={s.skill} className="m-skill-row">
                            <div className="m-skill-line">
                                <span className="m-body" style={{ color: 'var(--m-ink)' }}>{t(SKILL_LABELS[s.skill].ar, SKILL_LABELS[s.skill].en)}</span>
                                <span className="m-small">{s.level} · {s.correct}/{s.total}</span>
                            </div>
                            <Bar value={s.ability} max={6} />
                        </div>
                    ))}
                </div>
            </Card>

            <Card>
                <div className="m-stack">
                    <div className="m-spread">
                        <span className="m-body" style={{ color: 'var(--m-ink)' }}>{t('أقوى حاجة عندك', 'Strongest')}</span>
                        <span className="m-small">{r.strengths.map((x) => t(SKILL_LABELS[x].ar, SKILL_LABELS[x].en)).join(' · ')}</span>
                    </div>
                    <div className="m-spread">
                        <span className="m-body" style={{ color: 'var(--m-ink)' }}>{t('محتاجة شغل', 'Needs work')}</span>
                        <span className="m-small">
                            {r.weaknesses.length ? r.weaknesses.map((x) => t(SKILL_LABELS[x].ar, SKILL_LABELS[x].en)).join(' · ') : t('مستوي متوازن', 'Even across the board')}
                        </span>
                    </div>
                    <div className="m-spread">
                        <span className="m-body" style={{ color: 'var(--m-ink)' }}>{t('تبدأ منين', 'Start from')}</span>
                        <Chip brand>{r.recommendedLevel}</Chip>
                    </div>
                </div>
            </Card>

            <Note>{t('ده تقدير من اختبار قصير، مش شهادة CEFR رسمية. المستوى الحقيقي بيتأكد بالاستخدام والوقت.', 'This is an estimate from a short test, not an official CEFR certificate. A real level is confirmed by use over time.')}</Note>

            <Card>
                <div className="m-spread">
                    <div className="m-grow">
                        <h3 className="m-head">{t('راجع إجاباتك', 'Review your answers')}</h3>
                        <p className="m-small" style={{ marginTop: 4 }}>{t('كل سؤال مع شرح الإجابة الصح.', 'Every question with an explanation.')}</p>
                    </div>
                    <Button variant="quiet" onClick={() => setReview(!review)}>{review ? t('اقفل', 'Hide') : t('افتح', 'Open')}</Button>
                </div>
                {review ? (
                    <div className="m-stack" style={{ marginTop: 14 }}>
                        {props.answers.map((a, i) => (
                            <ReviewRow key={a.qid} index={i} answer={a} />
                        ))}
                    </div>
                ) : null}
            </Card>

            {props.adopted ? (
                <Note>{t('مستواك في حسابك بقى ' + r.level + '.', 'Your profile level is now ' + r.level + '.')}</Note>
            ) : (
                <Button block variant="brand" onClick={props.onAdopt}>{t('خلّي ده مستواك في حسابك', 'Use this as my profile level')}</Button>
            )}
            <Button block variant="quiet" onClick={props.onRetake}>{t('أعد الاختبار', 'Take it again')}</Button>
            <Button block variant="ghost" onClick={props.onHome}>{t('رجوع للرئيسية', 'Back home')}</Button>
        </Screen>
    );
}

function ReviewRow(props: { index: number; answer: Answer }) {
    const q: Question | undefined = questionById(props.answer.qid);
    if (!q) return null;
    const right = q.type === 'fill' ? (q.accepted || []).join(' / ') : (q.options || [])[q.answer ?? 0];
    const gave = q.type === 'fill' ? String(props.answer.given ?? '') : (q.options || [])[Number(props.answer.given)] || '';
    return (
        <div style={{ borderTop: '1px solid var(--m-line)', paddingTop: 12 }}>
            <div className="m-spread">
                <span className="m-tiny">{t(`سؤال ${props.index + 1}`, `Question ${props.index + 1}`)}</span>
                <Chip brand={props.answer.correct}>{props.answer.correct ? t('صح', 'Correct') : t('غلط', 'Wrong')}</Chip>
            </div>
            <p className="m-body" dir="ltr" style={{ marginTop: 6, color: 'var(--m-ink)', textAlign: 'start' }}>{q.prompt}</p>
            {!props.answer.correct ? (
                <p className="m-small" dir="ltr" style={{ marginTop: 4, textAlign: 'start' }}>{t('إجابتك', 'You')}: {gave || '—'} · {t('الصح', 'Correct')}: {right}</p>
            ) : null}
            <p className="m-small" style={{ marginTop: 6 }}>{t(q.explanation.ar, q.explanation.en)}</p>
        </div>
    );
}

export function Placement(props: {
    profile: Profile;
    attempts: Attempt[];
    onAttempts: (list: Attempt[]) => void;
    onAdoptLevel: (level: Level) => void;
    onBack: () => void;
    resumed?: InProgress | null;
}) {
    const [view, setView] = useState<'intro' | 'running' | 'result'>(() => (props.resumed ? 'intro' : 'intro'));
    const [run, setRun] = useState<InProgress | null>(props.resumed || null);
    const [result, setResult] = useState<Result | null>(null);
    const [adopted, setAdopted] = useState(false);
    const [saveError, setSaveError] = useState(false);
    // A typed answer is held here until the learner submits it, so no keystroke is scored.
    const [typed, setTyped] = useState('');

    const start = (resume: boolean) => {
        const existing = resume ? props.resumed || null : null;
        const next: InProgress = existing || {
            schema: 1,
            id: `attempt-${Date.now().toString(36)}`,
            testVersion: 1,
            seed: newSeed(),
            selfLevel: props.profile.cefrLevel,
            startedAt: new Date().toISOString(),
            answers: [],
        };
        setRun(next);
        saveInProgress(next);
        setResult(null);
        setAdopted(false);
        setView('running');
        window.scrollTo({ top: 0 });
    };

    const current = run ? selectNext(run.answers, run.seed, run.selfLevel) : null;

    useEffect(() => {
        setTyped('');
    }, [current?.id]);

    const answer = (given: number | string) => {
        if (!run || !current) return;
        const correct = isCorrect(current, given);
        const answers = [...run.answers, { qid: current.id, given, correct }];
        const next: InProgress = { ...run, answers };
        setRun(next);
        saveInProgress(next);
        window.scrollTo({ top: 0 });
        if (answers.length >= TEST_LENGTH) {
            const scored = scoreAttempt({
                answers,
                seed: run.seed,
                selfLevel: run.selfLevel,
                startedAt: run.startedAt,
                completedAt: new Date().toISOString(),
            });
            if (!scored) return;
            const saved = appendAttempt({
                id: run.id,
                testVersion: 1,
                seed: run.seed,
                selfLevel: run.selfLevel,
                startedAt: run.startedAt,
                completedAt: scored.completedAt,
                answers,
                result: scored,
            });
            setSaveError(!saved.ok);
            props.onAttempts(saved.attempts);
            clearInProgress();
            setResult(scored);
            setView('result');
            window.scrollTo({ top: 0 });
        }
    };

    const leave = () => {
        if (run && view === 'running') saveInProgress(run);
        props.onBack();
    };

    if (view === 'running' && run && current) {
        const given = current.type === 'fill' ? typed : null;
        const answered = String(typed).trim() !== '';
        return (
            <Screen>
                <AppBar title={t('اختبار تحديد المستوى', 'Placement test')} onBack={leave} backLabel={t('رجوع', 'Back')} right={<Chip>{`${run.answers.length + 1}/${TEST_LENGTH}`}</Chip>} />
                <div className="m-stack" style={{ gap: 8 }}>
                    <div className="m-q-meta">
                        <SectionChip index={run.answers.length} />
                        <span className="m-tiny">{t(`سؤال ${run.answers.length + 1} من ${TEST_LENGTH}`, `Question ${run.answers.length + 1} of ${TEST_LENGTH}`)}</span>
                    </div>
                    <Bar value={run.answers.length} max={TEST_LENGTH} />
                </div>
                <QuestionView question={current} given={given} onGiven={current.type === 'fill' ? (v) => setTyped(String(v)) : (v) => answer(v)} />
                {current.type === 'fill' ? (
                    <Footer>
                        <Button variant="brand" disabled={!answered} onClick={() => answer(typed)}>
                            {run.answers.length + 1 === TEST_LENGTH ? t('خلّص', 'Finish') : t('التالي', 'Next')}
                        </Button>
                    </Footer>
                ) : null}
                <div style={{ marginTop: 'auto' }}>
                    <Note>{t('الاختبار بيتبني سؤال بسؤال حسب إجاباتك، عشان كده الترتيب مش ثابت.', 'The test builds itself from your answers, so the order is not fixed.')}</Note>
                </div>
            </Screen>
        );
    }

    if (view === 'result' && result) {
        return (
            <ResultView
                result={result}
                answers={run ? run.answers : []}
                adopted={adopted}
                onAdopt={() => {
                    props.onAdoptLevel(result.level);
                    setAdopted(true);
                }}
                onRetake={() => start(false)}
                onHome={props.onBack}
            />
        );
    }

    const best = props.attempts.length
        ? [...props.attempts].sort((a, b) => b.result.ability - a.result.ability)[0]
        : null;
    const resume = props.resumed || null;

    return (
        <Screen>
            <AppBar title={t('اختبار تحديد المستوى', 'Placement test')} onBack={props.onBack} backLabel={t('رجوع', 'Back')} />
            <Card hero>
                <div className="m-feedback">
                    <Mascot mood="calm" size={92} />
                    <div className="m-grow">
                        <h2 className="m-title" style={{ color: 'var(--m-on-brand)' }}>{t('نعرف مستواك منين؟', 'Where do you stand?')}</h2>
                        <p style={{ margin: '8px 0 0', color: 'var(--m-on-brand)', fontSize: 14, lineHeight: 1.6 }}>
                            {t(
                                `${num(TEST_LENGTH)} سؤال في الكلمات والقواعد والقراءة والاستماع، بيتبنوا سؤال بسؤال حسب إجاباتك. من غير نت، والنتيجة بتتحفظ على الموبايل.`,
                                `${TEST_LENGTH} questions on vocabulary, grammar, reading and listening that build themselves from your answers. No network, and the result stays on this phone.`
                            )}
                        </p>
                    </div>
                </div>
            </Card>

            <Card>
                <div className="m-stack">
                    <div className="m-spread">
                        <span className="m-body" style={{ color: 'var(--m-ink)' }}>{t('عدد الأسئلة', 'Questions')}</span>
                        <Chip>{TEST_LENGTH}</Chip>
                    </div>
                    <div className="m-spread">
                        <span className="m-body" style={{ color: 'var(--m-ink)' }}>{t('الوقت', 'Time')}</span>
                        <span className="m-small">{t('حوالي ٧ دقايق', 'About 7 minutes')}</span>
                    </div>
                    <div className="m-spread">
                        <span className="m-body" style={{ color: 'var(--m-ink)' }}>{t('المهارات', 'Skills')}</span>
                        <span className="m-small">
                            {t('كلمات · قواعد · قراءة · استماع', 'Vocabulary · Grammar · Reading · Listening')}
                        </span>
                    </div>
                    {best ? (
                        <div className="m-spread">
                            <span className="m-body" style={{ color: 'var(--m-ink)' }}>{t('أفضل نتيجة', 'Best result')}</span>
                            <Chip brand>{best.result.level}</Chip>
                        </div>
                    ) : null}
                </div>
            </Card>

            <Note>
                {LISTENING_ON
                    ? t('كل سؤال استماع معاه تسجيله الصوتي جوه التطبيق، وبيشتغل من غير نت. تقدر تسمعه أكتر من مرة.', 'Every listening question carries its own audio inside the app. It plays offline, and you can hear it more than once.')
                    : t('مفيش استماع في النسخة دي: مفيش تسجيل صوتي حقيقي مدمج في التطبيق، ومش هنسألك على حاجة مش مسموعة.', 'There is no listening section in this build: no real audio is bundled, so you are not asked about something you cannot hear.')}
            </Note>

            {resume && resume.answers.length > 0 ? (
                <Button block variant="ghost" onClick={() => { clearInProgress(); start(false); }}>{t('ابدأ من الأول', 'Start over')}</Button>
            ) : null}
            <Footer>
                {resume && resume.answers.length > 0 ? (
                    <Button variant="brand" onClick={() => start(true)}>
                        {t(`كمّل المحاولة (${resume.answers.length} من ${TEST_LENGTH})`, `Continue the attempt (${resume.answers.length} of ${TEST_LENGTH})`)}
                    </Button>
                ) : (
                    <Button variant="brand" onClick={() => start(false)}>{t('ابدأ الاختبار', 'Start the test')}</Button>
                )}
            </Footer>

            {props.attempts.length > 0 ? (
                <Card>
                    <h3 className="m-head">{t('محاولاتك', 'Your attempts')}</h3>
                    <div className="m-stack" style={{ marginTop: 10 }}>
                        {props.attempts.slice(0, 6).map((a) => (
                            <div key={a.id} className="m-spread">
                                <span className="m-small">{new Date(a.completedAt).toLocaleDateString(localeOf())}</span>
                                <span className="m-small">{a.result.correct}/{a.result.total}</span>
                                <Chip brand>{a.result.level}</Chip>
                            </div>
                        ))}
                    </div>
                </Card>
            ) : null}
        </Screen>
    );
}
