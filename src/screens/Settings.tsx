import React from 'react';
import { AppBar, Card, Chip, Note, Seg, Screen, Button } from '../ds/ui';
import { t, setLang, useLang } from '../i18n';
import type { Lang } from '../i18n';
import { setTheme, useTheme } from '../i18n/theme';
import type { Theme } from '../i18n/theme';
import { GOALS } from '../store/profile';
import type { Profile } from '../store/profile';
import type { Route } from '../nav/tabbar';

declare const __APP_VERSION__: string | undefined;
/** Fed by the build (--define:__APP_VERSION__), so the number can never disagree with the apk. */
export const APP_VERSION = typeof __APP_VERSION__ === 'string' ? __APP_VERSION__ : 'dev';

function Toggle(props: { on: boolean; onChange: (v: boolean) => void; disabled?: boolean; label: string }) {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={props.on}
            aria-label={props.label}
            disabled={props.disabled}
            onClick={() => props.onChange(!props.on)}
            style={{
                width: 52,
                height: 30,
                borderRadius: 999,
                border: 0,
                cursor: props.disabled ? 'default' : 'pointer',
                opacity: props.disabled ? 0.45 : 1,
                background: props.on ? 'var(--m-brand)' : 'var(--m-surface-2)',
                position: 'relative',
            }}
        >
            <span style={{ position: 'absolute', top: 3, insetInlineStart: props.on ? 25 : 3, width: 24, height: 24, borderRadius: 999, background: 'var(--m-surface)', transition: 'inset-inline-start .15s ease' }} />
        </button>
    );
}

export function Settings(props: { profile: Profile; onSave: (next: Profile) => void; onBack: () => void; onGo: (r: Route) => void }) {
    const lang = useLang();
    const theme = useTheme();
    const p = props.profile;
    const patch = (next: Partial<Profile>) => props.onSave({ ...p, ...next });

    return (
        <Screen>
            <AppBar title={t('الإعدادات', 'Settings')} onBack={props.onBack} backLabel={t('رجوع', 'Back')} />

            <Card>
                <p className="m-tiny">{t('لغة الواجهة', 'Interface language')}</p>
                <div style={{ marginTop: 10 }}>
                    <Seg<Lang> value={lang} options={[{ key: 'ar', label: 'العربية' }, { key: 'en', label: 'English' }]} onPick={(k) => { setLang(k); patch({ interfaceLanguage: k }); }} />
                </div>
                <p className="m-small" style={{ marginTop: 10 }}>{t('لغة الواجهة غير لغة التعلّم: التطبيق بيتعلم إنجليزي.', 'The interface language is separate from the learning language: the app teaches English.')}</p>
            </Card>

            <Card>
                <p className="m-tiny">{t('المظهر', 'Appearance')}</p>
                <div style={{ marginTop: 10 }}>
                    <Seg<Theme> value={theme} options={[{ key: 'system', label: t('جهازك', 'System') }, { key: 'light', label: t('فاتح', 'Light') }, { key: 'dark', label: t('داكن', 'Dark') }]} onPick={(k) => setTheme(k)} />
                </div>
            </Card>

            <Card>
                <p className="m-tiny">{t('الهدف اليومي', 'Daily goal')}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
                    {GOALS.map((g) => (
                        <button key={g} type="button" aria-pressed={p.dailyGoalMinutes === g} onClick={() => patch({ dailyGoalMinutes: g })}
                            className={`m-chip${p.dailyGoalMinutes === g ? ' m-chip-brand' : ''}`} style={{ cursor: 'pointer', border: 0, font: 'inherit' }}>
                            {g} {t('دقيقة', 'min')}
                        </button>
                    ))}
                </div>
            </Card>

            <Card>
                <p className="m-tiny">{t('الصوت والتذكير', 'Sound and reminders')}</p>
                <div className="m-stack" style={{ marginTop: 10 }}>
                    <div className="m-spread">
                        <span className="m-body" style={{ color: 'var(--m-ink)' }}>{t('أصوات', 'Sound effects')}</span>
                        <Toggle on={p.soundEffects} onChange={(v) => patch({ soundEffects: v })} label={t('أصوات', 'Sound effects')} />
                    </div>
                    <div className="m-spread">
                        <div>
                            <span className="m-body" style={{ color: 'var(--m-ink)' }}>{t('تذكير يومي', 'Daily reminder')}</span>
                            <p className="m-small" style={{ marginTop: 2 }}>{t('مش متاح في النسخة دي', 'not available in this build')}</p>
                        </div>
                        <Toggle on={false} onChange={() => undefined} disabled label={t('تذكير يومي', 'Daily reminder')} />
                    </div>
                </div>
            </Card>

            <Card>
                <p className="m-tiny">{t('سهولة الوصول', 'Accessibility')}</p>
                <div className="m-stack" style={{ marginTop: 10 }}>
                    <div className="m-spread">
                        <span className="m-body" style={{ color: 'var(--m-ink)' }}>{t('تقليل الحركة', 'Reduce motion')}</span>
                        <Toggle on={p.reduceMotion} onChange={(v) => patch({ reduceMotion: v })} label={t('تقليل الحركة', 'Reduce motion')} />
                    </div>
                    <div className="m-spread">
                        <span className="m-body" style={{ color: 'var(--m-ink)' }}>{t('خط أكبر', 'Larger text')}</span>
                        <Toggle on={p.largeText} onChange={(v) => patch({ largeText: v })} label={t('خط أكبر', 'Larger text')} />
                    </div>
                </div>
            </Card>

            <Card>
                <div className="m-spread">
                    <span className="m-body" style={{ color: 'var(--m-ink)' }}>{t('الإصدار', 'Version')}</span>
                    <Chip>{APP_VERSION}</Chip>
                </div>
                <p className="m-small" style={{ marginTop: 8 }} dir="ltr">Learn English with Meshmesh!</p>
            </Card>

            <Card>
                <div className="m-spread" style={{ marginBottom: 8 }}>
                    <h3 className="m-head">{t('النسخة الاحتياطية', 'Backup and restore')}</h3>
                    <Chip>{t('على جهازك', 'on your device')}</Chip>
                </div>
                <p className="m-small">
                    {t(
                        'صدّر كل بياناتك في نص واحد تحفظه، وارجعها في أي وقت على نفس الجهاز أو جهاز تاني.',
                        'Export everything you have as one text you can keep, and restore it any time on this device or another.',
                    )}
                </p>
                <div style={{ marginTop: 10 }}>
                    <Button block variant="quiet" onClick={() => props.onGo('backup')}>{t('افتح النسخ الاحتياطي', 'Open backup and restore')}</Button>
                </div>
            </Card>

            <Note>{t('مفيش تسجيل دخول ولا سيرفر: كل الإعدادات دي على الموبايل وبتفضل بعد ما تقفل التطبيق.', 'No sign-in and no server: these settings live on the phone and survive a restart.')}</Note>

            <Button variant="ghost" block onClick={() => props.onGo('profile')}>{t('رجوع للحساب', 'Back to profile')}</Button>
        </Screen>
    );
}
