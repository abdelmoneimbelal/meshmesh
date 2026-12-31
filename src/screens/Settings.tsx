import React from 'react';
import { Card, Chip, Note, Seg, Screen, Button } from '../ds/ui';
import { t, setLang, useLang } from '../i18n';
import type { Lang } from '../i18n';
import { setTheme, useTheme } from '../i18n/theme';
import type { Theme } from '../i18n/theme';
import type { Route } from '../nav/tabbar';

export const APP_VERSION = '1.0';

export function Settings(props: { onBack: () => void; onGo: (r: Route) => void }) {
    const lang = useLang();
    const theme = useTheme();
    return (
        <Screen>
            <div className="m-row">
                <button type="button" className="m-icon-btn" aria-label={t('رجوع', 'Back')} onClick={props.onBack}>
                    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" style={{ transform: 'var(--m-back-flip, none)' }}>
                        <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>
                <h1 className="m-title">{t('الإعدادات', 'Settings')}</h1>
            </div>

            <Card>
                <p className="m-tiny">{t('لغة الواجهة', 'Interface language')}</p>
                <div style={{ marginTop: 10 }}>
                    <Seg<Lang>
                        value={lang}
                        options={[
                            { key: 'ar', label: t('العربية', 'Arabic') },
                            { key: 'en', label: 'English' },
                        ]}
                        onPick={(k) => setLang(k)}
                    />
                </div>
                <p className="m-small" style={{ marginTop: 10 }}>
                    {t('تغيير لغة الواجهة بيغيّر اتجاه الشاشة (RTL/LTR) على طول.', 'Changing the interface language flips the layout direction (RTL/LTR) immediately.')}
                </p>
            </Card>

            <Card>
                <p className="m-tiny">{t('المظهر', 'Appearance')}</p>
                <div style={{ marginTop: 10 }}>
                    <Seg<Theme>
                        value={theme}
                        options={[
                            { key: 'system', label: t('جهازك', 'System') },
                            { key: 'light', label: t('فاتح', 'Light') },
                            { key: 'dark', label: t('داكن', 'Dark') },
                        ]}
                        onPick={(k) => setTheme(k)}
                    />
                </div>
            </Card>

            <Card>
                <div className="m-spread">
                    <div className="m-grow">
                        <p className="m-tiny">{t('لغة التعلّم', 'Learning language')}</p>
                        <p className="m-body" style={{ marginTop: 6 }}>{t('إنجليزي — والشرح بالعربي المصري.', 'English, explained in Egyptian Arabic.')}</p>
                    </div>
                    <Chip>English</Chip>
                </div>
                <p className="m-small" style={{ marginTop: 10 }}>
                    {t('مفيش تبديل للغة التعلّم في المرحلة دي؛ التطبيق بيتعلم إنجليزي.', 'There is no learning-language switch in this phase; the app teaches English.')}
                </p>
            </Card>

            <Card>
                <div className="m-spread">
                    <span className="m-body" style={{ color: 'var(--m-ink)' }}>{t('الإصدار', 'Version')}</span>
                    <Chip>{APP_VERSION}</Chip>
                </div>
                <p className="m-small" style={{ marginTop: 8 }} dir="ltr" >{t('Learn English with Meshmesh!', 'Learn English with Meshmesh!')}</p>
            </Card>

            <Button variant="ghost" block onClick={() => props.onGo('home')}>{t('رجوع للرئيسية', 'Back to home')}</Button>
        </Screen>
    );
}
