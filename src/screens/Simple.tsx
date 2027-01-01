/** Learn (the real curriculum), Practice and Progress. */
import React, { useState } from 'react';
import { Mascot } from '../brand/mascot';
import { BidiText, Button, Card, Chip, Dialog, Empty, Note, Ring, Screen } from '../ds/ui';
import { CONTENT } from '../content';
import { Player } from '../ds/player';
import type { Lesson } from '../content/types';
import type { Attempt } from '../store/attempts';
import { dueCount, loadReview } from '../store/review';
import { localeOf, t } from '../i18n';

function Header(props: { kicker: string; title: string }) {
    return (
        <div>
            <p className="m-tiny">{props.kicker}</p>
            <h1 className="m-display">{props.title}</h1>
        </div>
    );
}

export function Learn() {
    const [open, setOpen] = useState<Lesson | null>(null);
    const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    const totalLessons = CONTENT.levels.reduce((n, p) => n + p.lessons.length, 0);
    const totalExercises = CONTENT.levels.reduce((n, p) => n + p.lessons.reduce((m, l) => m + l.exercises.length, 0), 0);
    const have = new Set(CONTENT.levels.map((p) => p.level));

    return (
        <Screen>
            <Header kicker={t('المنهج', 'Curriculum')} title={t('التعلّم', 'Learn')} />

            <Card>
                <div className="m-spread">
                    <div className="m-grow">
                        <h3 className="m-head">{t('المنهج من A1 لـ C2', 'The course from A1 to C2')}</h3>
                        <p className="m-small" style={{ marginTop: 4 }}>
                            {t(
                                `${totalLessons} درس و${totalExercises} تمرين في ${CONTENT.levels.length} مستويات، وكلهم متخزنين جوه التطبيق.`,
                                `${totalLessons} lessons and ${totalExercises} exercises across ${CONTENT.levels.length} levels, all stored inside the app.`
                            )}
                        </p>
                    </div>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
                    {levels.map((l) => (
                        <span key={l} className={`m-chip${have.has(l as never) ? ' m-chip-brand' : ''}`}>
                            {l}
                            {have.has(l as never) ? '' : ` · ${t('قريب', 'soon')}`}
                        </span>
                    ))}
                </div>
            </Card>

            {CONTENT.levels.map((pkg) => (
                <React.Fragment key={pkg.level}>
                    <div className="m-spread" style={{ marginTop: 4 }}>
                        <div>
                            <h3 className="m-title">{pkg.level}</h3>
                            <p className="m-small">{t(pkg.title.ar, pkg.title.en)}</p>
                        </div>
                        <Chip brand>{pkg.lessons.length} {t('درس', 'lessons')}</Chip>
                    </div>
                    {pkg.units.map((unit) => (
                        <Card key={unit.id}>
                            <div className="m-spread" style={{ marginBottom: 10 }}>
                                <div className="m-grow">
                                    <h3 className="m-head">{t(unit.title.ar, unit.title.en)}</h3>
                                    <p className="m-small" style={{ marginTop: 4 }}>{t(unit.summary.ar, unit.summary.en)}</p>
                                </div>
                                <Chip>{unit.lessonIds.length}</Chip>
                            </div>
                            <div className="m-stack">
                                {unit.lessonIds.map((id) => {
                                    const lesson = pkg.lessons.find((l) => l.id === id);
                                    if (!lesson) return null;
                                    return (
                                        <button key={id} type="button" className="m-option" onClick={() => setOpen(lesson)} aria-label={t(lesson.title.ar, lesson.title.en)}>
                                            <span className="m-option-key" aria-hidden="true">{lesson.order}</span>
                                            <span className="m-grow" style={{ textAlign: 'start' }}>
                                                <span style={{ display: 'block', fontWeight: 700 }}>{t(lesson.title.ar, lesson.title.en)}</span>
                                                <span className="m-small">{lesson.minutes} {t('دقيقة', 'min')} · {lesson.exercises.length} {t('تمرين', 'exercises')}</span>
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </Card>
                    ))}
                </React.Fragment>
            ))}

            <Note>{t('المحتوى ده متخزن جوه التطبيق ومقروء من غير نت. التمارين التفاعلية بتيجي في المرحلة الجاية.', 'This content is stored inside the app and reads offline. The interactive exercises arrive in the next phase.')}</Note>

            <Dialog open={Boolean(open)} title={open ? t(open.title.ar, open.title.en) : ''} onClose={() => setOpen(null)}>
                {open ? (
                    <div className="m-stack">
                        <p className="m-tiny">{t('الأهداف', 'Objectives')}</p>
                        {open.objectives.map((o, i) => (
                            <p key={i} className="m-body">· {t(o.ar, o.en)}</p>
                        ))}
                        <p className="m-tiny" style={{ marginTop: 6 }}>{t('الشرح', 'Explanation')}</p>
                        {open.explanation.ar.map((para, i) => (
                            <BidiText key={i} className="m-body" text={t(para, open.explanation.en[i] || para)} />
                        ))}
                        <p className="m-tiny" style={{ marginTop: 6 }}>{t('أمثلة', 'Examples')}</p>
                        {open.examples.map((ex, i) => (
                            <p key={i} className="m-body" dir="ltr" style={{ textAlign: 'start' }}>{ex.text}</p>
                        ))}
                        {open.selfAssessment ? (
                            <div className="m-stack" style={{ marginTop: 8 }}>
                                <p className="m-tiny">{t('المهمة', 'The task')}</p>
                                <BidiText className="m-body" text={t(open.selfAssessment.task.ar, open.selfAssessment.task.en)} />
                                <p className="m-tiny">{t('إجابة نموذجية', 'A model answer')}</p>
                                <p className="m-body" dir="ltr" style={{ textAlign: 'start' }}>{open.selfAssessment.modelAnswer}</p>
                                <p className="m-tiny">{t('قايمتك', 'Your checklist')}</p>
                                {open.selfAssessment.checklist.map((c, i) => (
                                    <BidiText key={i} className="m-small" text={`· ${t(c.ar, c.en)}`} />
                                ))}
                                <Note>
                                    {t('التطبيق مش بيصحح الكلام ولا الكتابة. إنت اللي تحكم على محاولتك بالقايمة دي، وده مقصود: التصحيح الآلي للنطق أو الكتابة الحرة مش أمانة من غير مراجعة بشر.', 'The app does not mark your speaking or writing. You judge your own attempt against this checklist, on purpose: automatic marking of pronunciation or free writing would not be honest.')}
                                </Note>
                            </div>
                        ) : null}
                        {open.exercises.some((e) => e.kind === 'listen') ? (
                            <div className="m-stack" style={{ marginTop: 8 }}>
                                <p className="m-tiny">{t('تسجيلات الدرس', 'The lesson’s clips')}</p>
                                {Array.from(
                                    open.exercises
                                        .filter((e) => e.kind === 'listen')
                                        .reduce((byClip, e) => {
                                            const clip = (e as { audioId: string }).audioId;
                                            const list = byClip.get(clip) || [];
                                            list.push(e.prompt);
                                            byClip.set(clip, list);
                                            return byClip;
                                        }, new Map<string, string[]>())
                                ).map(([clip, prompts], clipIndex) => (
                                    <div key={clip}>
                                        <Player src={`audio/${clip}.wav`} label={t(`تسجيل ${clipIndex + 1}`, `Clip ${clipIndex + 1}`)} />
                                        <div className="m-stack" style={{ marginTop: 6 }}>
                                            {prompts.map((prompt, i) => (
                                                <p key={i} className="m-small" dir="auto" style={{ textAlign: 'start' }}>· {prompt}</p>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : null}
                        <div style={{ marginTop: 8 }}>
                            <Button block variant="quiet" disabled onClick={() => undefined}>
                                {t('التمارين التفاعلية في المرحلة الجاية', 'Interactive exercises arrive next phase')}
                            </Button>
                            <p className="m-small" style={{ marginTop: 6 }}>
                                {t('الدرس ده للقراءة بس دلوقتي: أهدافه وشرحه وأمثلته. التمارين هتتفتح هنا في المرحلة الجاية.', 'This lesson is reading only for now: objectives, explanation and examples. The exercises will open here in the next phase.')}
                            </p>
                        </div>
                        <Button block variant="quiet" onClick={() => setOpen(null)}>{t('اقفل', 'Close')}</Button>
                    </div>
                ) : null}
            </Dialog>
        </Screen>
    );
}

export function Practice(props: { onReview: () => void; onVocabulary: () => void; onGrammar: () => void; onListening: () => void; onSpeaking: () => void; onTutor: () => void; onReading: () => void; onWriting: () => void }) {
    const [due, setDue] = useState(0);
    const [ready, setReady] = useState(false);
    React.useEffect(() => {
        const state = loadReview();
        setDue(dueCount(state.cards, new Date()));
        setReady(true);
    }, []);
    return (
        <Screen>
            <Header kicker={t('تدريب', 'Practice')} title={t('تدريب سريع', 'Practice')} />
            <Card hero>
                <div className="m-spread" style={{ marginBottom: 8 }}>
                    <h3 className="m-head">{t('مراجعة الكلمات', 'Word review')}</h3>
                    <Chip brand>{ready ? t(`${due} مستحقة`, `${due} due`) : ''}</Chip>
                </div>
                <p className="m-body">
                    {t(
                        'الكلمات اللي اتعلمتها بترجعلك على مواعيد: اللي بتعرفها بتبعد، واللي بتغلط فيها بترجع بكرة.',
                        'Words you have learned come back on a schedule: the ones you know move further away, the ones you miss return tomorrow.',
                    )}
                </p>
                <div className="m-stack" style={{ marginTop: 12 }}>
                    <Button variant="brand" block onClick={props.onReview}>
                        {t('ابدأ المراجعة', 'Start the review')}
                    </Button>
                </div>
            </Card>

            <Card>
                <div className="m-spread" style={{ marginBottom: 8 }}>
                    <h3 className="m-head">{t('المكتبات', 'Libraries')}</h3>
                    <Chip>{t('١٤٣ كلمة · ٢٩ موضوع', '143 words · 29 topics')}</Chip>
                </div>
                <div className="m-stack">
                    <Button block variant="quiet" onClick={props.onVocabulary}>{t('مكتبة الكلمات', 'Word library')}</Button>
                    <Button block variant="quiet" onClick={props.onGrammar}>{t('مكتبة القواعد', 'Grammar library')}</Button>
                    <Button block variant="quiet" onClick={props.onListening}>{t('مكتبة الاستماع', 'Listening library')}</Button>
                    <Button block variant="quiet" onClick={props.onSpeaking}>{t('تدريب الكلام', 'Speaking practice')}</Button>
                    <Button block variant="quiet" onClick={props.onTutor}>{t('تدريب المحادثة', 'Conversation practice')}</Button>
                    <Button block variant="quiet" onClick={props.onReading}>{t('مكتبة القراءة', 'Reading library')}</Button>
                    <Button block variant="quiet" onClick={props.onWriting}>{t('مكتبة الكتابة', 'Writing library')}</Button>
                </div>
            </Card>

            <Card>
                <div className="m-spread" style={{ marginBottom: 12 }}>
                    <h3 className="m-head">{t('أنواع التدريب', 'Kinds of practice')}</h3>
                    <Chip>{t('لسه مش مبني', 'Not built yet')}</Chip>
                </div>
                <div className="m-stack">
                    {[
                        { ar: 'كلمات', en: 'Words', dar: 'معنى الكلمة في جملة', den: 'A word inside a sentence' },
                        { ar: 'مواقف', en: 'Situations', dar: 'مطار، مطعم، شغل', den: 'Airport, restaurant, work' },
                        { ar: 'استماع', en: 'Listening', dar: 'تسمع وتجاوب', den: 'Listen, then answer' },
                    ].map((row) => (
                        <div key={row.en} style={{ padding: '10px 0', borderBottom: '1px solid var(--m-line)' }}>
                            <div className="m-spread">
                                <span className="m-body" style={{ color: 'var(--m-ink)', fontWeight: 700 }}>{t(row.ar, row.en)}</span>
                                <Chip>{t('قريب', 'Soon')}</Chip>
                            </div>
                            <p className="m-small" style={{ marginTop: 4 }}>{t(row.dar, row.den)}</p>
                        </div>
                    ))}
                </div>
            </Card>
        </Screen>
    );
}

export function Progress(props: { lastAttempt?: Attempt | null }) {
    const last = props.lastAttempt || null;
    return (
        <Screen>
            <Header kicker={t('تقدّمك', 'Your progress')} title={t('تقدّمي', 'Progress')} />
            <Card>
                <div style={{ display: 'grid', placeItems: 'center', gap: 10 }}>
                    <Ring value={0} max={1} label="0%" size={112} />
                    <div>
                        <h3 className="m-head" style={{ textAlign: 'center' }}>{t('لسه مفيش بيانات', 'No data yet')}</h3>
                        <p className="m-small" style={{ marginTop: 4, textAlign: 'center' }}>
                            {t('أول ما تبدأ دروس، الأرقام دي هتبقى حقيقية: أيام متواصلة، كلمات، ووقت التعلّم.', 'Once lessons start, these become real numbers: streak, words, and study time.')}
                        </p>
                    </div>
                </div>
            </Card>
            {last ? (
                <Card>
                    <div className="m-spread">
                        <div className="m-grow">
                            <h3 className="m-head">{t('اختبار تحديد المستوى', 'Placement test')}</h3>
                            <p className="m-small" style={{ marginTop: 4 }}>
                                {new Date(last.completedAt).toLocaleDateString(localeOf())} · {last.result.correct}/{last.result.total}
                            </p>
                        </div>
                        <Chip brand>{last.result.level}</Chip>
                    </div>
                </Card>
            ) : null}
            <div className="m-stack">
                {[
                    { k: t('أيام متواصلة', 'Streak'), v: '0' },
                    { k: t('كلمات اتعلمتها', 'Words learned'), v: '0' },
                    { k: t('دقايق النهاردة', 'Minutes today'), v: '0' },
                ].map((row) => (
                    <Card key={row.k}>
                        <div className="m-spread">
                            <span className="m-body" style={{ color: 'var(--m-ink)' }}>{row.k}</span>
                            <Chip>{row.v}</Chip>
                        </div>
                    </Card>
                ))}
            </div>

            <Card>
                <div className="m-spread" style={{ marginBottom: 12 }}>
                    <h3 className="m-head">{t('هيتحسب إزاي', 'How it will count')}</h3>
                    <Chip>{t('لسه مش مبني', 'Not built yet')}</Chip>
                </div>
                <div className="m-stack">
                    {[
                        { ar: 'كل درس تخلصه', en: 'Every lesson you finish', dar: 'بيتحسب يوم في السلسلة', den: 'counts as a day in the streak' },
                        { ar: 'كل كلمة تعدي عليها', en: 'Every word you meet', dar: 'بتتسجل وتتراجع في وقتها', den: 'is recorded and reviewed on time' },
                        { ar: 'وقت التعلّم', en: 'Study time', dar: 'بيتجمع بالدقايق', den: 'adds up in minutes' },
                    ].map((row) => (
                        <div key={row.en} style={{ padding: '10px 0', borderBottom: '1px solid var(--m-line)' }}>
                            <span className="m-body" style={{ color: 'var(--m-ink)', fontWeight: 700 }}>{t(row.ar, row.en)}</span>
                            <p className="m-small" style={{ marginTop: 4 }}>{t(row.dar, row.den)}</p>
                        </div>
                    ))}
                </div>
            </Card>
            <Note>{t('الأصفار دي حقيقية: حساب جديد مفيهوش نشاط. مفيش أرقام مزوّقة.', 'These zeros are real: a new account has no activity. No invented numbers.')}</Note>
        </Screen>
    );
}
