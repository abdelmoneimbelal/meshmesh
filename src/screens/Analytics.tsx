/**
 * History and assessments: what happened on which day, and what each placement
 * test found. Nothing here is smoothed into a trend line or filled in with an
 * average; a quiet day is written as a quiet day.
 */
import React, { useMemo } from 'react';
import { BackButton, Card, Chip, Note, Screen } from '../ds/ui';
import { formatDate, t } from '../i18n';
import { assessmentHistory, dailySeries, loadInputs, monthlySeries, promotionSuggestion, todayKey, weeklySeries } from '../analytics/metrics';
import { formatDuration } from '../analytics/clock';
import { CONTENT } from '../content';

function dayLabel(key: string): string {
    const [y, m, d] = key.split('-').map(Number);
    return formatDate(new Date(y, m - 1, d));
}

const SKILL_NAME: Record<string, { ar: string; en: string }> = {
    vocabulary: { ar: 'كلمات', en: 'Vocabulary' },
    grammar: { ar: 'قواعد', en: 'Grammar' },
    listening: { ar: 'استماع', en: 'Listening' },
    reading: { ar: 'قراءة', en: 'Reading' },
    writing: { ar: 'كتابة', en: 'Writing' },
    speaking: { ar: 'كلام', en: 'Speaking' },
};

export function Analytics(props: { onBack: () => void; level: string | null }) {
    const view = useMemo(() => {
        const day = todayKey();
        const inputs = loadInputs();
        const lessons = Object.entries(inputs.lessons.done)
            .map(([id, when]) => ({ id, when }))
            .sort((a, b) => (a.when < b.when ? 1 : -1));
        const titles: Record<string, { ar: string; en: string }> = {};
        for (const level of CONTENT.levels) for (const lesson of level.lessons) titles[lesson.id] = lesson.title;
        return {
            day,
            inputs,
            daily: dailySeries(inputs, day, 14),
            weeks: weeklySeries(inputs, day, 6),
            months: monthlySeries(inputs, day, 6),
            assessments: assessmentHistory(inputs),
            lessons,
            titles,
        };
    }, []);

    const latest = view.inputs.attempts.slice().sort((a, b) => (a.completedAt < b.completedAt ? 1 : -1))[0] || null;
    const promotion = promotionSuggestion(props.level, latest);
    const anyDay = view.daily.some((p) => !p.empty);

    return (
        <Screen>
            <BackButton label={t('رجوع لتقدّمي', 'Back to progress')} onClick={props.onBack} />
            <div>
                <p className="m-tiny">{t('السجل', 'History')}</p>
                <h1 className="m-display">{t('التفاصيل', 'Details')}</h1>
            </div>

            <Card>
                <div className="m-spread" style={{ marginBottom: 8 }}>
                    <h3 className="m-head">{t('آخر 14 يوم', 'The last 14 days')}</h3>
                    <Chip>{t('أنشطة · نقط · وقت', 'activities · XP · time')}</Chip>
                </div>
                {anyDay ? (
                    <div className="m-stack">
                        {view.daily
                            .slice()
                            .reverse()
                            .map((p) => (
                                <div key={p.day} className="m-spread" style={{ padding: '6px 0', borderBottom: '1px solid var(--m-line)' }}>
                                    <span className="m-small">{dayLabel(p.day)}</span>
                                    <span className="m-small">
                                        {p.empty
                                            ? t('مفيش نشاط', 'no activity')
                                            : t(
                                                  `${p.activities} نشاط · ${p.xp} نقطة · ${t(formatDuration(p.seconds).ar, formatDuration(p.seconds).en)}`,
                                                  `${p.activities} activities · ${p.xp} XP · ${t(formatDuration(p.seconds).ar, formatDuration(p.seconds).en)}`,
                                              )}
                                    </span>
                                </div>
                            ))}
                    </div>
                ) : (
                    <p className="m-small">{t('مفيش أي نشاط متسجل لحد دلوقتي.', 'No activity recorded yet.')}</p>
                )}
            </Card>

            <Card>
                <h3 className="m-head">{t('ملخص أسبوعي', 'Weekly summary')}</h3>
                <p className="m-small" style={{ marginTop: 4 }}>
                    {t('الأسبوع من الاثنين للأحد.', 'A week runs Monday to Sunday.')}
                </p>
                <div className="m-stack" style={{ marginTop: 10 }}>
                    {view.weeks
                        .slice()
                        .reverse()
                        .map((w) => (
                            <div key={w.start} className="m-spread" style={{ padding: '6px 0', borderBottom: '1px solid var(--m-line)' }}>
                                <span className="m-small">
                                    {dayLabel(w.start)} – {dayLabel(w.end)}
                                </span>
                                <span className="m-small">
                                    {w.activities === 0 && w.seconds === 0
                                        ? t('مفيش نشاط', 'no activity')
                                        : t(`${w.activities} نشاط · ${w.daysActive} يوم · ${w.xp} نقطة`, `${w.activities} activities · ${w.daysActive} days · ${w.xp} XP`)}
                                </span>
                            </div>
                        ))}
                </div>
            </Card>

            <Card>
                <h3 className="m-head">{t('ملخص شهري', 'Monthly summary')}</h3>
                <div className="m-stack" style={{ marginTop: 10 }}>
                    {view.months
                        .slice()
                        .reverse()
                        .map((mo) => (
                            <div key={mo.month} className="m-spread" style={{ padding: '6px 0', borderBottom: '1px solid var(--m-line)' }}>
                                <span className="m-small">{mo.month}</span>
                                <span className="m-small">
                                    {mo.activities === 0 && mo.seconds === 0
                                        ? t('مفيش نشاط', 'no activity')
                                        : t(`${mo.activities} نشاط · ${mo.daysActive} يوم · ${mo.xp} نقطة`, `${mo.activities} activities · ${mo.daysActive} days · ${mo.xp} XP`)}
                                </span>
                            </div>
                        ))}
                </div>
            </Card>

            <Card>
                <div className="m-spread" style={{ marginBottom: 8 }}>
                    <h3 className="m-head">{t('الدروس اللي خلصتها', 'Lessons you finished')}</h3>
                    <Chip>{view.lessons.length}</Chip>
                </div>
                {view.lessons.length ? (
                    <div className="m-stack">
                        {view.lessons.slice(0, 12).map((l) => (
                            <div key={l.id} className="m-spread" style={{ padding: '6px 0', borderBottom: '1px solid var(--m-line)' }}>
                                <span className="m-small">{view.titles[l.id] ? t(view.titles[l.id].ar, view.titles[l.id].en) : l.id}</span>
                                <span className="m-tiny">{dayLabel(l.when)}</span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="m-small">{t('لسه مخلصتش ولا درس.', 'You have not finished a lesson yet.')}</p>
                )}
            </Card>

            <Card>
                <div className="m-spread" style={{ marginBottom: 8 }}>
                    <h3 className="m-head">{t('اختبارات تحديد المستوى', 'Placement tests')}</h3>
                    <Chip>{view.assessments.length}</Chip>
                </div>
                {view.assessments.length ? (
                    <div className="m-stack">
                        {view.assessments.map((a, i) => {
                            const previous = view.assessments[i + 1];
                            const delta = previous ? a.correct - previous.correct : null;
                            return (
                                <div key={a.id} style={{ padding: '8px 0', borderBottom: '1px solid var(--m-line)' }}>
                                    <div className="m-spread">
                                        <span className="m-small">{dayLabel(a.at.slice(0, 10))}</span>
                                        <Chip brand>
                                            {a.level} · {a.correct}/{a.total}
                                        </Chip>
                                    </div>
                                    <p className="m-small" style={{ marginTop: 4 }}>
                                        {delta === null
                                            ? t('أول محاولة مسجلة.', 'The first recorded attempt.')
                                            : t(
                                                  `الفرق عن اللي قبلها: ${delta >= 0 ? '+' : ''}${delta} إجابة صح.`,
                                                  `Compared with the one before: ${delta >= 0 ? '+' : ''}${delta} correct answers.`,
                                              )}
                                    </p>
                                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 6 }}>
                                        {a.skills.map((s) => (
                                            <span key={s.skill} className="m-chip">
                                                {SKILL_NAME[s.skill] ? t(SKILL_NAME[s.skill].ar, SKILL_NAME[s.skill].en) : s.skill} {s.correct}/{s.total}
                                                {s.thin ? ` · ${t('أقل من كفاية', 'thin')}` : ''}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <p className="m-small">{t('لسه معملتش اختبار.', 'You have not taken a test yet.')}</p>
                )}
                <Note>
                    {t(
                        promotion.suggest ? promotion.reason.ar : 'القاعدة: الترقية بتحتاج مستوى كامل أعلى، و60% إجابات صح على الأقل، وأقسام فيها أسئلة كفاية. التطبيق مش بيرقّي حد لوحده.',
                        promotion.suggest
                            ? promotion.reason.en
                            : 'The rule: a promotion needs a whole level higher, at least 60% correct, and sections with enough items. The app never promotes anyone by itself.',
                    )}
                </Note>
            </Card>

            <Note>
                {t('كل ده متخزن على الجهاز، ومفيش تحليلات بتتبعت لأي جهة.', 'All of this is stored on the device, and no analytics are sent anywhere.')}
            </Note>
        </Screen>
    );
}
