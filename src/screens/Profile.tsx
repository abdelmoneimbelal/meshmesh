import React from 'react';
import { Mascot } from '../brand/mascot';
import { Button, Card, Chip, Note, Screen } from '../ds/ui';
import { t, useLang } from '../i18n';
import { useTheme } from '../i18n/theme';
import type { Route } from '../nav/tabbar';

export function Profile(props: { onGo: (r: Route) => void }) {
    const lang = useLang();
    const theme = useTheme();
    return (
        <Screen>
            <div>
                <p className="m-tiny">{t('بياناتك', 'Your details')}</p>
                <h1 className="m-display">{t('حسابي', 'Profile')}</h1>
            </div>

            <Card>
                <div className="m-row" style={{ gap: 14 }}>
                    <Mascot mood="happy" size={72} />
                    <div className="m-grow">
                        <h3 className="m-head">{t('ضيف في مشمش', 'Guest on Meshmesh')}</h3>
                        <p className="m-small" style={{ marginTop: 4 }}>
                            {t('الحساب والتزامن بين الأجهزة هييجوا في مرحلة جاية. بياناتك دلوقتي على الموبايل بس.', 'Accounts and sync arrive in a later phase. For now your data stays on this phone.')}
                        </p>
                    </div>
                </div>
            </Card>

            <Card>
                <div className="m-stack">
                    <div className="m-spread">
                        <span className="m-body" style={{ color: 'var(--m-ink)' }}>{t('لغة الواجهة', 'Interface language')}</span>
                        <Chip brand>{lang === 'ar' ? t('العربية', 'Arabic') : t('English', 'English')}</Chip>
                    </div>
                    <div className="m-spread">
                        <span className="m-body" style={{ color: 'var(--m-ink)' }}>{t('المظهر', 'Theme')}</span>
                        <Chip>{theme === 'system' ? t('جهازك', 'System') : theme === 'dark' ? t('داكن', 'Dark') : t('فاتح', 'Light')}</Chip>
                    </div>
                    <div className="m-spread">
                        <span className="m-body" style={{ color: 'var(--m-ink)' }}>{t('لغة التعلّم', 'Learning language')}</span>
                        <Chip>English</Chip>
                    </div>
                </div>
                <div style={{ marginTop: 14 }}>
                    <Button block variant="quiet" onClick={() => props.onGo('settings')}>{t('افتح الإعدادات', 'Open settings')}</Button>
                </div>
            </Card>

            <Note>{t('لغة الواجهة مستقلة عن لغة التعلّم: تقدر تقرا التطبيق بالعربي وتتعلم إنجليزي.', 'The interface language is independent of the learning language: Arabic UI, English learning.')}</Note>
        </Screen>
    );
}
