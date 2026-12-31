import React from 'react';
import { Mascot } from '../brand/mascot';
import { Button, Card, Chip, Empty, Note, Screen } from '../ds/ui';
import { t } from '../i18n';
import type { Route } from '../nav/tabbar';

import type { Profile as ProfileModel } from '../store/profile';

export function Home(props: { profile: ProfileModel; onGo: (r: Route) => void }) {
    const hour = new Date().getHours();
    const hello = hour >= 5 && hour < 12 ? t('صباح الخير', 'Good morning') : t('مساء الخير', 'Good evening');
    const first = props.profile.displayName.split(' ')[0];
    return (
        <Screen>
            <div className="m-spread">
                <div>
                    <p className="m-tiny">{hello}</p>
                    <h1 className="m-display">{t(`أهلاً ${first}`, `Hi ${first}`)}</h1>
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
                    <h3 className="m-head">{t('يومك', 'Your day')}</h3>
                    <Chip>{t('لسه فاضي', 'Nothing yet')}</Chip>
                </div>
                <Empty
                    title={t('مفيش درس النهاردة', 'No lesson today')}
                    line={t('المحتوى التعليمي بيتبني في مرحلة جاية. الشاشة دي هتعرض درسك اليومي أول ما يوصل.', 'The learning content arrives in a later phase. This card will hold your daily lesson once it does.')}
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

            <Note>{t('دي نسخة الأساس: الهوية والتصميم والتنقل. الدروس والمحتوى والذكاء الاصطناعي مش جزء من المرحلة دي.', 'This is the foundation build: identity, design system and navigation. Lessons, content and AI are not part of this phase.')}</Note>
        </Screen>
    );
}
