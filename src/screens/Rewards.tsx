/**
 * The rewards screen: XP, the streak, today's challenges and the achievement
 * gallery. It reports what the learner did and nothing else. There is no loss
 * framing, no countdown, no "come back or else": a missed day simply ends the
 * streak and the screen says so plainly.
 */
import React, { useMemo } from 'react';
import { Mascot } from '../brand/mascot';
import { BackButton, Bar, Card, Chip, Note, Screen } from '../ds/ui';
import { localeOf, t } from '../i18n';
import { rewardsView } from '../rewards/earn';
import { XP_RULES } from '../store/rewards';
import type { ActivityKind } from '../store/rewards';

const ICON: Record<string, string> = {
    flag: 'M5 21V4m0 0 9 2-1.5 4L14 14H5',
    star: 'M12 3.5 14.4 9l5.6.6-4.2 3.9 1.2 5.5L12 16.2 7 19l1.2-5.5L4 9.6 9.6 9z',
    flame: 'M12 3s5 4.2 5 8.6A5 5 0 0 1 7 12c0-1.6.8-3 1.8-4.2C10 9.4 11 9 11 7.4 11 6 11.6 4.4 12 3z',
    book: 'M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5zM20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5A1.5 1.5 0 0 0 20 18.5z',
    trophy: 'M8 4h8v4a4 4 0 0 1-8 0zM8 6H5v1a3 3 0 0 0 3 3M16 6h3v1a3 3 0 0 1-3 3M12 12v5m-3 3h6',
    pen: 'M4 20l1-4 10-10 3 3-10 10zM14 6l3 3',
    ear: 'M8 9a4 4 0 1 1 8 0c0 2-2 2.5-2 5a2.5 2.5 0 0 1-5 0M11 18v1',
    chat: 'M4 5h16v10H9l-5 4z',
    unit: 'M4 6h16M4 12h16M4 18h10',
    level: 'M4 19V9m5 10V5m5 14v-7m5 7V8',
};

function formatDay(key: string): string {
    const [y, m, d] = key.split('-').map(Number);
    if (!y || !m || !d) return key;
    return new Date(y, m - 1, d).toLocaleDateString(localeOf());
}

function AchievementIcon(props: { icon: string; on: boolean }) {
    return (
        <span
            aria-hidden="true"
            style={{
                display: 'inline-grid',
                placeItems: 'center',
                width: 40,
                height: 40,
                borderRadius: 14,
                flex: '0 0 auto',
                background: props.on ? 'var(--m-brand)' : 'var(--m-line)',
                color: props.on ? 'var(--m-brand-ink)' : 'var(--m-ink-2)',
            }}
        >
            <svg viewBox="0 0 24 24" width="21" height="21">
                <path d={ICON[props.icon] || ICON.star} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </span>
    );
}

const RULE_ORDER: Exclude<ActivityKind, 'challenge'>[] = ['lesson', 'review', 'listening', 'grammar', 'reading', 'writing', 'conversation'];

export function Rewards(props: { onBack: () => void }) {
    const view = useMemo(() => rewardsView(), []);
    const { state, snapshot, challenges } = view;
    const unlocked = view.achievements.filter((a) => a.unlockedOn);
    const locked = view.achievements.filter((a) => !a.unlockedOn);

    return (
        <Screen>
            <BackButton label={t('رجوع للتدريب', 'Back to practice')} onClick={props.onBack} />
            <div>
                <p className="m-tiny">{t('المكافآت', 'Rewards')}</p>
                <h1 className="m-display">{t('مكافآتي', 'My rewards')}</h1>
            </div>

            <Card hero>
                <div className="m-spread">
                    <div className="m-grow">
                        <p className="m-tiny">{t('مجموع النقط', 'Total XP')}</p>
                        <p className="m-display" style={{ marginTop: 2 }}>
                            {snapshot.xp} <span className="m-small">{t('نقطة', 'XP')}</span>
                        </p>
                    </div>
                    <Mascot mood={state.streak.current > 0 ? 'happy' : 'idle'} size={72} />
                </div>
                <div className="m-stack" style={{ marginTop: 10 }}>
                    <div className="m-spread">
                        <span className="m-body" style={{ color: 'var(--m-ink)' }}>{t('السلسلة', 'Streak')}</span>
                        <Chip brand>{t(`${state.streak.current} يوم`, `${state.streak.current} days`)}</Chip>
                    </div>
                    <p className="m-small">
                        {state.streak.current > 0
                            ? t(
                                  `أطول سلسلة ليك ${state.streak.longest} يوم. آخر يوم نشاط: ${state.streak.lastActive ? formatDay(state.streak.lastActive) : ''}.`,
                                  `Your longest streak is ${state.streak.longest} days. Last active day: ${state.streak.lastActive ? formatDay(state.streak.lastActive) : ''}.`,
                              )
                            : t('لسه مفيش سلسلة. أول نشاط النهاردة يبدأها.', 'No streak yet. Your first activity today starts it.')}
                    </p>
                    <p className="m-tiny">
                        {t(
                            'لو يوم عدى من غير نشاط، السلسلة بتبدأ من جديد وخلاص. مفيش عقاب ومفيش خسارة حاجة.',
                            'If a day passes with no activity the streak starts again, that is all. Nothing is taken away and nothing is punished.',
                        )}
                    </p>
                </div>
            </Card>

            <Card>
                <div className="m-spread" style={{ marginBottom: 10 }}>
                    <h3 className="m-head">{t('تحديات النهاردة', 'Today’s challenges')}</h3>
                    <Chip>{formatDay(view.day)}</Chip>
                </div>
                <div className="m-stack">
                    {challenges.map((row) => {
                        return (
                            <div key={row.id} style={{ padding: '10px 0', borderBottom: '1px solid var(--m-line)' }}>
                                <div className="m-spread">
                                    <span className="m-body" style={{ color: 'var(--m-ink)', fontWeight: 700 }}>
                                        {t(row.title.ar, row.title.en)}
                                    </span>
                                    {row.done ? <Chip brand>{t('خلص', 'Done')}</Chip> : null}
                                </div>
                                <div style={{ marginTop: 8 }}>
                                    <Bar value={row.progress} max={row.target} />
                                </div>
                                <p className="m-small" style={{ marginTop: 6 }}>
                                    {t(`${row.progress} من ${row.target}`, `${row.progress} of ${row.target}`)}
                                </p>
                            </div>
                        );
                    })}
                </div>
                <Note>
                    {t(
                        'التحديات بتتغير كل يوم لوحدها، وبتتحسب من نشاطك الحقيقي. مفيش زرار تستلم بيه حاجة.',
                        'The challenges change each day on their own and count your real activity. There is no claim button.',
                    )}
                </Note>
            </Card>

            <Card>
                <div className="m-spread" style={{ marginBottom: 10 }}>
                    <h3 className="m-head">{t('الإنجازات', 'Achievements')}</h3>
                    <Chip>{t(`${unlocked.length} من ${view.achievements.length}`, `${unlocked.length} of ${view.achievements.length}`)}</Chip>
                </div>
                <div className="m-stack">
                    {[...unlocked, ...locked].map((a) => (
                        <div key={a.id} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: '10px 0', borderBottom: '1px solid var(--m-line)' }}>
                            <AchievementIcon icon={a.icon} on={Boolean(a.unlockedOn)} />
                            <div className="m-grow">
                                <div className="m-spread">
                                    <span className="m-body" style={{ color: 'var(--m-ink)', fontWeight: 700 }}>{t(a.title.ar, a.title.en)}</span>
                                    {a.unlockedOn ? <Chip brand>{formatDay(a.unlockedOn)}</Chip> : <Chip>{t(`${a.progress.now} من ${a.progress.target}`, `${a.progress.now} of ${a.progress.target}`)}</Chip>}
                                </div>
                                <p className="m-small" style={{ marginTop: 4 }}>{t(a.description.ar, a.description.en)}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>

            <Card>
                <div className="m-spread" style={{ marginBottom: 10 }}>
                    <h3 className="m-head">{t('النقط بتتحسب إزاي', 'How XP is counted')}</h3>
                    <Chip>{t('قواعد ثابتة', 'Fixed rules')}</Chip>
                </div>
                <div className="m-stack">
                    {RULE_ORDER.map((kind) => (
                        <div key={kind} className="m-spread" style={{ padding: '8px 0', borderBottom: '1px solid var(--m-line)' }}>
                            <div className="m-grow">
                                <span className="m-body" style={{ color: 'var(--m-ink)' }}>{t(XP_RULES[kind].label.ar, XP_RULES[kind].label.en)}</span>
                                <p className="m-small" style={{ marginTop: 2 }}>
                                    {XP_RULES[kind].once === 'ever' ? t('مرة واحدة بس', 'once only') : t('مرة في اليوم', 'once a day')}
                                </p>
                            </div>
                            <Chip brand>{`+${XP_RULES[kind].xp}`}</Chip>
                        </div>
                    ))}
                    <div className="m-spread" style={{ padding: '8px 0' }}>
                        <div className="m-grow">
                            <span className="m-body" style={{ color: 'var(--m-ink)' }}>{t(XP_RULES.challenge.label.ar, XP_RULES.challenge.label.en)}</span>
                            <p className="m-small" style={{ marginTop: 2 }}>{t('مرة في اليوم لكل تحدي', 'once a day per challenge')}</p>
                        </div>
                        <Chip brand>{`+${XP_RULES.challenge.xp}`}</Chip>
                    </div>
                </div>
            </Card>

            <Note>
                {t(
                    'كل ده متخزن على الجهاز لوحده: مفيش حساب ومفيش سيرفر. النقط والسلسلة بيتقاسوا من نشاطك اللي عملته فعلًا، وكل نشاط بيتحسب مرة واحدة.',
                    'All of this is stored on the device alone: no account and no server. XP and the streak measure activity you really did, and each activity pays once.',
                )}
            </Note>
        </Screen>
    );
}
