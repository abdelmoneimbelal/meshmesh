import React from 'react';
import { Mascot } from '../brand/mascot';
import { Button, Card, Chip, Empty, Note, Screen } from '../ds/ui';
import { greetingWithName, num, t } from '../i18n';
import type { Route } from '../nav/tabbar';
import type { Level } from '../test/questions';
import { TEST_LENGTH } from '../test/engine';

import type { Profile as ProfileModel } from '../store/profile';

export function Home(props: { profile: ProfileModel; onGo: (r: Route) => void; bestLevel?: Level | null }) {
    const hour = new Date().getHours();
    const hello = hour >= 5 && hour < 12 ? t('صباح الخير', 'Good morning') : t('مساء الخير', 'Good evening');
    // A name from another script stays in its own run, so nothing reshapes it.
    const greet = greetingWithName(props.profile.displayName);
    return (
        <Screen>
            <div className="m-spread">
                <div className="m-grow">
                    <p className="m-tiny">{hello}</p>
                    <h1 className="m-display">{greet.line}</h1>
                    {greet.name ? <p className="m-body" style={{ marginTop: 2 }}><bdi dir="auto">{greet.name}</bdi></p> : null}
                </div>
                <button type="button" className="m-icon-btn" aria-label={t('الإعدادات', 'Settings')} onClick={() => props.onGo('settings')}>
                    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                        <path d="M4 7h10M18 7h2M4 12h4M12 12h8M4 17h12M20 17h0" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
                        <circle cx="16" cy="7" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.9" />
                        <circle cx="10" cy="12" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.9" />
                        <circle cx="18" cy="17" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.9" />
                    </svg>
                </button>
            </div>

            <Card hero>
                <div className="m-spread" style={{ alignItems: 'flex-start' }}>
                    <div className="m-grow">
                        <span className="m-chip" style={{ background: 'color-mix(in srgb, var(--m-on-brand) 22%, transparent)', color: 'var(--m-on-brand)' }}>
                            {t('مرحبًا بيك', 'Welcome')}
                        </span>
                        <h2 className="m-title" style={{ color: 'var(--m-on-brand)', marginTop: 10 }}>
                            {t('اتعلم إنجليزي مع مشمش', 'Learn English with Meshmesh')}
                        </h2>
                        <p style={{ margin: '8px 0 0', fontSize: 14, lineHeight: 1.6, color: 'color-mix(in srgb, var(--m-on-brand) 90%, transparent)' }}>
                            {t('رفيقك اليومي للإنجليزي، من أول كلمة لحد الطلاقة.', 'Your daily English companion, from the first word to fluency.')}
                        </p>
                    </div>
                    <Mascot mood="cheer" size={104} />
                </div>
            </Card>

            <Card>
                <div className="m-spread" style={{ marginBottom: 10 }}>
                    <h3 className="m-head">{t('اختبار تحديد المستوى', 'Placement test')}</h3>
                    {props.bestLevel ? <Chip brand>{props.bestLevel}</Chip> : <Chip>{t('لسه معملتهوش', 'Not taken yet')}</Chip>}
                </div>
                <p className="m-small" style={{ marginBottom: 12 }}>
                    {props.bestLevel
                        ? t('آخر نتيجة محفوظة عندك. تقدر تعيده في أي وقت، والنتايج القديمة بتفضل.', 'Your saved result. You can retake it any time and the older results stay.')
                        : t(
                              `${num(TEST_LENGTH)} سؤال في الكلمات والقواعد والقراءة والاستماع، من غير نت، والنتيجة بتتحفظ على الموبايل.`,
                              `${TEST_LENGTH} questions on vocabulary, grammar, reading and listening, offline, saved on this phone.`
                          )}
                </p>
                <Button block variant="brand" onClick={() => props.onGo('placement')}>
                    {props.bestLevel ? t('افتح نتيجتك', 'Open your result') : t('ابدأ الاختبار', 'Start the test')}
                </Button>
            </Card>

            <Card>
                <div className="m-spread" style={{ marginBottom: 10 }}>
                    <h3 className="m-head">{t('يومك', 'Your day')}</h3>
                    <Chip>{t('لسه فاضي', 'Nothing yet')}</Chip>
                </div>
                <Empty
                    title={t('مفيش درس النهاردة', 'No lesson today')}
                    line={t('الدروس بتيجي في مرحلة جاية. الشاشة دي هتعرض درسك اليومي أول ما يوصل.', 'Lessons arrive in a later phase. This card will hold your daily lesson once they do.')}
                />
            </Card>

            <div className="m-stack">
                <Card>
                    <div className="m-spread">
                        <div className="m-grow">
                            <h3 className="m-head">{t('المسار', 'Learn')}</h3>
                            <p className="m-small" style={{ marginTop: 4 }}>{t('المنهج من A1 لـ C2', 'The course from A1 to C2')}</p>
                        </div>
                        <Button variant="quiet" onClick={() => props.onGo('learn')}>{t('افتح', 'Open')}</Button>
                    </div>
                </Card>
                <Card>
                    <div className="m-spread">
                        <div className="m-grow">
                            <h3 className="m-head">{t('تدريب سريع', 'Quick practice')}</h3>
                            <p className="m-small" style={{ marginTop: 4 }}>{t('كلمات ومواقف على السريع', 'Words and situations, fast')}</p>
                        </div>
                        <Button variant="quiet" onClick={() => props.onGo('practice')}>{t('افتح', 'Open')}</Button>
                    </div>
                </Card>
            </div>

            <Note>{t('الاختبار شغال بالكامل من غير نت. الدروس والمحتوى اليومي والذكاء الاصطناعي لسه مش جزء من النسخة دي.', 'The test runs fully offline. Lessons, daily content and AI are not part of this build yet.')}</Note>
        </Screen>
    );
}
