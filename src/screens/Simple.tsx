/** Learn (the real curriculum), Practice and Progress. */
import React, { useState } from 'react';
import { Mascot } from '../brand/mascot';
import { BidiText, Button, Card, Chip, Dialog, Empty, Note, Ring, Screen } from '../ds/ui';
import { CONTENT } from '../content';
import { Player } from '../ds/player';
import type { Lesson } from '../content/types';
import type { Attempt } from '../store/attempts';
import { dueCount, loadReview } from '../store/review';
import { isDone, loadLessons } from '../store/lessons';
import { lessonFinishedNow } from '../rewards/celebrate';
import { ExerciseRunner } from '../ds/exercise';
import { rewardsView } from '../rewards/earn';
import { formatDate, t } from '../i18n';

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
    const [lessons, setLessons] = useState(() => loadLessons());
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
                                            {isDone(lessons, id) ? <span className="m-chip m-chip-brand">{t('خلصته', 'done')}</span> : null}
                                        </button>
                                    );
                                })}
                            </div>
                        </Card>
                    ))}
                </React.Fragment>
            ))}

            <Note>{t(`المحتوى ده متخزن جوه التطبيق ومقروء من غير نت. خلّصت ${Object.keys(lessons.done).length} من ${totalLessons} درس.`, `This content is stored inside the app and reads offline. You have finished ${Object.keys(lessons.done).length} of ${totalLessons} lessons.`)}</Note>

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
                            <div className="m-spread" style={{ marginBottom: 6 }}>
                                <p className="m-tiny">{t('تمارين الدرس', 'The lesson’s exercises')}</p>
                                {isDone(lessons, open.id) ? <Chip brand>{t('الدرس ده خلصته', 'You finished this lesson')}</Chip> : null}
                            </div>
                            <ExerciseRunner
                                exercises={open.exercises}
                                onFinish={() => {
                                    lessonFinishedNow(open.id);
                                    setLessons(loadLessons());
                                }}
                            />
                            <p className="m-small" style={{ marginTop: 6 }}>
                                {t(
                                    'الدرس بيتحسب خلص لما تجاوب آخر تمرين فيه، صح أو غلط. التصحيح بيفضل ظاهر، والتطبيق مش بيقول إنه قيّمك.',
                                    'The lesson counts as finished when you answer its last exercise, right or wrong. The correction stays visible, and the app does not claim to have graded you.',
                                )}
                            </p>
                        </div>
                        <Button block variant="quiet" onClick={() => setOpen(null)}>{t('اقفل', 'Close')}</Button>
                    </div>
                ) : null}
            </Dialog>
        </Screen>
    );
}

export function Practice(props: { onReview: () => void; onVocabulary: () => void; onGrammar: () => void; onListening: () => void; onSpeaking: () => void; onTutor: () => void; onReading: () => void; onWriting: () => void; onRewards: () => void }) {
    const [due, setDue] = useState(0);
    const [ready, setReady] = useState(false);
    const [view, setView] = useState(() => rewardsView());
    React.useEffect(() => {
        const state = loadReview();
        setDue(dueCount(state.cards, new Date()));
        setView(rewardsView());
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
                    <Chip>{t('143 كلمة · 29 موضوع', '143 words · 29 topics')}</Chip>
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
                <div className="m-spread" style={{ marginBottom: 8 }}>
                    <h3 className="m-head">{t('مكافآتي', 'My rewards')}</h3>
                    <Chip brand>{t(`${view.snapshot.xp} نقطة`, `${view.snapshot.xp} XP`)}</Chip>
                </div>
                <p className="m-body">
                    {view.snapshot.streakCurrent > 0
                        ? t(
                              `سلسلتك ${view.snapshot.streakCurrent} يوم، ومعاك ${view.achievements.filter((a) => a.unlockedOn).length} إنجاز.`,
                              `Your streak is ${view.snapshot.streakCurrent} days and you have ${view.achievements.filter((a) => a.unlockedOn).length} achievements.`,
                          )
                        : t('النقط والسلسلة والإنجازات كلهم في مكان واحد.', 'XP, the streak and the achievements all live in one place.')}
                </p>
                <div className="m-stack" style={{ marginTop: 12 }}>
                    <Button block variant="quiet" onClick={props.onRewards}>{t('افتح مكافآتي', 'Open my rewards')}</Button>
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

export function Progress(props: { lastAttempt?: Attempt | null; onRewards: () => void }) {
    const last = props.lastAttempt || null;
    const view = React.useMemo(() => rewardsView(), []);
    const { snapshot } = view;
    const totalLessons = CONTENT.levels.reduce((n, p) => n + p.lessons.length, 0);
    const doneLessons = Object.keys(view.lessons.done).length;
    const rows = [
        { k: t('مجموع النقط', 'Total XP'), v: String(snapshot.xp) },
        { k: t('أيام متواصلة', 'Streak'), v: t(`${snapshot.streakCurrent} يوم`, `${snapshot.streakCurrent} days`) },
        { k: t('أطول سلسلة', 'Longest streak'), v: t(`${snapshot.streakLongest} يوم`, `${snapshot.streakLongest} days`) },
        { k: t('دروس خلصتها', 'Lessons finished'), v: `${doneLessons} / ${totalLessons}` },
        { k: t('كلمات في المراجعة', 'Words reviewed'), v: String(snapshot.reviews) },
        { k: t('إنجازات', 'Achievements'), v: `${view.achievements.filter((a) => a.unlockedOn).length} / ${view.achievements.length}` },
    ];
    const share = totalLessons ? Math.round((doneLessons / totalLessons) * 100) : 0;
    return (
        <Screen>
            <Header kicker={t('تقدّمك', 'Your progress')} title={t('تقدّمي', 'Progress')} />
            <Card>
                <div style={{ display: 'grid', placeItems: 'center', gap: 10 }}>
                    <Ring value={doneLessons} max={totalLessons} label={`${share}%`} size={112} />
                    <div>
                        <h3 className="m-head" style={{ textAlign: 'center' }}>
                            {doneLessons ? t(`${doneLessons} درس من ${totalLessons}`, `${doneLessons} of ${totalLessons} lessons`) : t('لسه مفيش دروس', 'No lessons yet')}
                        </h3>
                        <p className="m-small" style={{ marginTop: 4, textAlign: 'center' }}>
                            {t(
                                'النسبة دي من الدروس اللي خلصتها فعلًا في المنهج، مش تقدير.',
                                'This percentage counts lessons you actually finished in the curriculum, not an estimate.',
                            )}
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
                                {formatDate(new Date(last.completedAt))} · {last.result.correct}/{last.result.total}
                            </p>
                        </div>
                        <Chip brand>{last.result.level}</Chip>
                    </div>
                </Card>
            ) : null}
            <div className="m-stack">
                {rows.map((row) => (
                    <Card key={row.k}>
                        <div className="m-spread">
                            <span className="m-body" style={{ color: 'var(--m-ink)' }}>{row.k}</span>
                            <Chip>{row.v}</Chip>
                        </div>
                    </Card>
                ))}
            </div>

            <Button block variant="brand" onClick={props.onRewards}>{t('افتح مكافآتي', 'Open my rewards')}</Button>

            <Note>
                {t(
                    'الأرقام دي من نشاطك الحقيقي على الجهاز: مفيش أرقام مزوّقة، ومفيش حساب على سيرفر.',
                    'These numbers come from your real activity on the device: nothing invented, and no account on a server.',
                )}
            </Note>
        </Screen>
    );
}
