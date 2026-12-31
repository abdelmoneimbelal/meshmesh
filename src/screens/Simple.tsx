/** Learn (the real curriculum), Practice and Progress. */
import React, { useState } from 'react';
import { Mascot } from '../brand/mascot';
import { BidiText, Button, Card, Chip, Dialog, Empty, Note, Ring, Screen } from '../ds/ui';
import { CONTENT } from '../content';
import { Player } from '../ds/player';
import type { Lesson } from '../content/types';
import type { Attempt } from '../store/attempts';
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
    const pkg = CONTENT.levels[0];
    const lessons = pkg ? pkg.lessons.length : 0;
    const exercises = pkg ? pkg.lessons.reduce((n, l) => n + l.exercises.length, 0) : 0;

    return (
        <Screen>
            <Header kicker={t('المنهج', 'Curriculum')} title={t('التعلّم', 'Learn')} />

            <Card>
                <div className="m-spread">
                    <div className="m-grow">
                        <h3 className="m-head">{t('المنهج من A1 لـ C2', 'The course from A1 to C2')}</h3>
                        <p className="m-small" style={{ marginTop: 4 }}>
                            {t(
                                `${lessons} درس و${exercises} تمرين في المستوى الأول، وكلهم متخزنين جوه التطبيق.`,
                                `${lessons} lessons and ${exercises} exercises in the first level, all stored inside the app.`
                            )}
                        </p>
                    </div>
                    <Chip brand>A1</Chip>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
                    {levels.map((l) => (
                        <span key={l} className={`m-chip${l === 'A1' ? ' m-chip-brand' : ''}`}>
                            {l}
                            {l !== 'A1' ? ` · ${t('قريب', 'soon')}` : ''}
                        </span>
                    ))}
                </div>
            </Card>

            {pkg
                ? pkg.units.map((unit) => (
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
                                      <button
                                          key={id}
                                          type="button"
                                          className="m-option"
                                          onClick={() => setOpen(lesson)}
                                          aria-label={t(lesson.title.ar, lesson.title.en)}
                                      >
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
                  ))
                : null}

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
                        {open.exercises.some((e) => e.kind === 'listen') ? (
                            <div className="m-stack" style={{ marginTop: 8 }}>
                                <p className="m-tiny">{t('تسجيلات الدرس', 'The lesson’s clips')}</p>
                                {open.exercises
                                    .filter((e) => e.kind === 'listen')
                                    .map((e) => (
                                        <Player key={e.id} src={`audio/${(e as { audioId: string }).audioId}.wav`} label={e.prompt} />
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

export function Practice() {
    return (
        <Screen>
            <Header kicker={t('تدريب', 'Practice')} title={t('تدريب سريع', 'Practice')} />
            <Card>
                <Empty
                    title={t('مفيش تدريبات لسه', 'No exercises yet')}
                    line={t('هنا هتلاقي تدريبات قصيرة على اللي اتعلمته: كلمات، ومواقف، واستماع. لسه مش مبني.', 'Short exercises on what you have learned will live here: words, situations, listening. Not built yet.')}
                >
                    <Mascot mood="idle" size={104} />
                </Empty>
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
