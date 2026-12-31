/** Learn, Practice and Progress in Phase 01: real screens with honest empty states. */
import React from 'react';
import { Mascot } from '../brand/mascot';
import { Card, Chip, Empty, Note, Ring, Screen } from '../ds/ui';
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
    return (
        <Screen>
            <Header kicker={t('المنهج', 'Curriculum')} title={t('التعلّم', 'Learn')} />
            <Card>
                <Empty
                    title={t('المنهج لسه بيتجهز', 'The curriculum is not here yet')}
                    line={t('وحدات A1–C2 والدروس هتتبني في المرحلة الجاية. مفيش دروس وهمية هنا.', 'The A1–C2 units and lessons are built in the next phase. No placeholder lessons here.')}
                >
                    <Mascot mood="idle" size={104} />
                </Empty>
            </Card>

            <Card>
                <div className="m-spread" style={{ marginBottom: 12 }}>
                    <h3 className="m-head">{t('خريطة المنهج', 'The course map')}</h3>
                    <Chip>{t('لسه مش مبني', 'Not built yet')}</Chip>
                </div>
                <div className="m-stack">
                    {['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map((lvl) => (
                        <div key={lvl} className="m-spread" style={{ padding: '10px 0', borderBottom: '1px solid var(--m-line)' }}>
                            <span className="m-body" style={{ color: 'var(--m-ink)', fontWeight: 700 }}>{lvl}</span>
                            <Chip>{t('قريب', 'Soon')}</Chip>
                        </div>
                    ))}
                </div>
                <p className="m-small" style={{ marginTop: 12 }}>{t('كل مستوى فيه وحدات ودرس يومي واختبار. المحتوى نفسه هو أول حاجة في المرحلة الجاية.', 'Each level holds units, a daily lesson and a test. The content itself is the first thing in the next phase.')}</p>
            </Card>
            <Note>{t('الشاشة دي هتبقى خريطة المنهج: مستويات، وحدات، ودرس كل يوم.', 'This screen becomes the course map: levels, units, and one lesson a day.')}</Note>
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
