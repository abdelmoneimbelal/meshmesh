import React from 'react';
import { AppBar, Card, Chip, Note, Seg, Screen, Button } from '../ds/ui';
import { t, setLang, useLang } from '../i18n';
import type { Lang } from '../i18n';
import { setTheme, useTheme } from '../i18n/theme';
import type { Theme } from '../i18n/theme';
import { GOALS } from '../store/profile';
import { clockOf, loadReminder, reminderText, saveReminder } from '../store/reminder';
import { disableReminder, enableReminder, nativeStatus, openSystemSettings } from '../store/reminder-native';
import { TimeSheet } from '../ds/time';
import type { ReminderStatus } from '../store/reminder-native';
import { loadRewards } from '../store/rewards';
import { dueItems, loadSrs, dateKey } from '../store/srs';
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
    const [reminder, setReminder] = React.useState(() => loadReminder());
    const [native, setNative] = React.useState<ReminderStatus>(() => nativeStatus(loadReminder()));
    const [picker, setPicker] = React.useState(false);

    // The shell answers after the system permission dialog, and the row must
    // show what the system actually said.
    React.useEffect(() => {
        const w = window as unknown as { __reminderAnswer?: (s: ReminderStatus) => void };
        w.__reminderAnswer = (next: ReminderStatus) => {
            setNative(next);
            setReminder((prev) => {
                const updated = { ...prev, enabled: next.enabled, hour: next.hour, minute: next.minute };
                saveReminder(updated);
                return updated;
            });
        };
        return () => {
            delete w.__reminderAnswer;
        };
    }, []);

    // The permission can change outside the app: the system settings screen, or
    // the user switching notifications off for the whole app. Ask again every
    // time the screen is looked at instead of trusting the answer from startup.
    React.useEffect(() => {
        const w = window as unknown as { __reminderRefresh?: (s: ReminderStatus) => void };
        w.__reminderRefresh = (next: ReminderStatus) => {
            setNative(next);
            setReminder((prev) => {
                const updated = { ...prev, enabled: next.enabled, hour: next.hour, minute: next.minute };
                saveReminder(updated);
                return updated;
            });
        };
        const recheck = () => {
            if (document.visibilityState === 'hidden') return;
            setNative(nativeStatus(loadReminder()));
        };
        document.addEventListener('visibilitychange', recheck);
        window.addEventListener('focus', recheck);
        window.addEventListener('pageshow', recheck);
        return () => {
            delete w.__reminderRefresh;
            document.removeEventListener('visibilitychange', recheck);
            window.removeEventListener('focus', recheck);
            window.removeEventListener('pageshow', recheck);
        };
    }, []);

    const facts = React.useMemo(() => {
        const today = dateKey(new Date());
        return { streak: loadRewards().streak.current, dueWords: dueItems(loadSrs(), today).length };
    }, []);

    const scheduleReminder = (hour: number, minute: number) => {
        const text = reminderText(facts);
        const next = enableReminder(hour, minute, text.title.ar, text.body.ar, { hour, minute });
        const state = { ...loadReminder(), enabled: next.enabled, hour, minute };
        saveReminder(state);
        setReminder(state);
        setNative(next);
    };

    const toggleReminder = (on: boolean) => {
        if (on) {
            scheduleReminder(reminder.hour, reminder.minute);
            return;
        }
        const next = disableReminder({ hour: reminder.hour, minute: reminder.minute });
        const state = { ...loadReminder(), enabled: false };
        saveReminder(state);
        setReminder(state);
        setNative(next);
    };

    const reminderLine = (() => {
        if (!native.available) return t('الإشعارات بتشتغل على الموبايل بس، مش في المتصفح.', 'Notifications work on the phone, not in the browser.');
        if (native.permission === 'denied') return t('الإشعارات مقفولة من إعدادات الموبايل.', 'Notifications are blocked in the phone settings.');
        if (native.enabled) return t(`هيوصلك تذكير كل يوم الساعة ${clockOf(reminder.hour, reminder.minute)}.`, `You get a reminder every day at ${clockOf(reminder.hour, reminder.minute)}.`);
        return t('مقفول. افتحه وهنبعتلك تذكير كل يوم.', 'Off. Turn it on and you get a reminder every day.');
    })();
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
                <p className="m-small" style={{ marginTop: 10 }}>{t('لغة الواجهة غير لغة التعلّم: التطبيق بيعلّم إنجليزي.', 'The interface language is separate from the learning language: the app teaches English.')}</p>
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
                    <div>
                        <div className="m-spread">
                            <div className="m-grow">
                                <span className="m-body" style={{ color: 'var(--m-ink)' }}>{t('تذكير يومي', 'Daily reminder')}</span>
                                <p className="m-small" style={{ marginTop: 2 }}>{reminderLine}</p>
                            </div>
                            <Toggle
                                on={native.enabled}
                                onChange={toggleReminder}
                                disabled={!native.available || native.permission === 'denied'}
                                label={t('تذكير يومي', 'Daily reminder')}
                            />
                        </div>
                        {native.available && native.permission !== 'denied' ? (
                            <div className="m-spread" style={{ marginTop: 10 }}>
                                <span className="m-small">{t('وقت التذكير', 'Reminder time')}</span>
                                <Button
                                    variant="quiet"
                                    onClick={() => setPicker(true)}
                                >
                                    {clockOf(reminder.hour, reminder.minute)}
                                </Button>
                            </div>
                        ) : null}
                        {native.permission === 'denied' ? (
                            <div style={{ marginTop: 10 }}>
                                <Button block variant="quiet" onClick={openSystemSettings}>{t('افتح إعدادات الإشعارات', 'Open notification settings')}</Button>
                            </div>
                        ) : null}
                        <TimeSheet
                            open={picker}
                            hour={reminder.hour}
                            minute={reminder.minute}
                            title={t('وقت التذكير', 'Reminder time')}
                            done={t('تم', 'Done')}
                            cancel={t('إلغاء', 'Cancel')}
                            hourLabel={t('الساعة', 'Hour')}
                            minuteLabel={t('الدقيقة', 'Minute')}
                            onClose={() => setPicker(false)}
                            onPick={(hour, minute) => {
                                setPicker(false);
                                if (native.enabled) scheduleReminder(hour, minute);
                                else {
                                    const state = { ...reminder, hour, minute };
                                    saveReminder(state);
                                    setReminder(state);
                                }
                            }}
                        />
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
