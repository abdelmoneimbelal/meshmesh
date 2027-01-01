/**
 * The learning dashboard. Every number on it comes from a store, and every block
 * says which of the three claims it is making: what was done, what a check
 * found, or a level the placement test estimated. A quiet app shows zeros and
 * says so rather than filling the space.
 */
import React, { useMemo } from 'react';
import { Button, Card, Chip, Note, Screen } from '../ds/ui';
import { formatDate, t } from '../i18n';
import { dashboard, dailySeries, loadInputs, recommendations, todayKey } from '../analytics/metrics';
import type { SkillBlock, SkillId } from '../analytics/metrics';
import { formatDuration } from '../analytics/clock';
import type { Attempt } from '../store/attempts';

const SKILL_LABEL: Record<SkillId, { ar: string; en: string }> = {
    vocabulary: { ar: 'الكلمات', en: 'Vocabulary' },
    grammar: { ar: 'القواعد', en: 'Grammar' },
    listening: { ar: 'الاستماع', en: 'Listening' },
    speaking: { ar: 'الكلام', en: 'Speaking' },
    reading: { ar: 'القراءة', en: 'Reading' },
    writing: { ar: 'الكتابة', en: 'Writing' },
};

function Stat(props: { label: string; value: string; sub?: string; numeric?: boolean }) {
    return (
        <Card>
            <p className="m-tiny">{props.label}</p>
            <p className="m-display" style={{ marginTop: 2, fontSize: 26 }}>
                {/* A fraction is one left-to-right run, or RTL reorders its halves. */}
                {props.numeric ? (
                    <bdi dir="ltr" style={{ unicodeBidi: 'isolate' }}>
                        {props.value}
                    </bdi>
                ) : (
                    props.value
                )}
            </p>
            {props.sub ? (
                <p className="m-small" style={{ marginTop: 2 }}>
                    {props.sub}
                </p>
            ) : null}
        </Card>
    );
}

function SkillCard(props: { block: SkillBlock }) {
    const b = props.block;
    const label = SKILL_LABEL[b.id];
    return (
        <Card>
            <div className="m-spread" style={{ marginBottom: 6 }}>
                <h3 className="m-head">{t(label.ar, label.en)}</h3>
                <Chip>
                    {b.activity.total === null
                        ? t(`${b.activity.done}`, `${b.activity.done}`)
                        : t(`${b.activity.done} من ${b.activity.total}`, `${b.activity.done} of ${b.activity.total}`)}
                </Chip>
            </div>
            <p className="m-tiny">{t('نشاط', 'Activity')}</p>
            <p className="m-small" style={{ marginBottom: 8 }}>
                {b.activity.total === null
                    ? t(`${b.activity.done} محاولة مسجّلة.`, `${b.activity.done} recorded attempts.`)
                    : t(`${b.activity.done} من ${b.activity.total} مكتمل.`, `${b.activity.done} of ${b.activity.total} completed.`)}
            </p>

            <p className="m-tiny">{t('نتيجة فحص', 'Assessment')}</p>
            <p className="m-small" style={{ marginBottom: 8 }}>
                {b.assessment
                    ? t(`${b.assessment.correct} صح من ${b.assessment.of} محاولة مصححة.`, `${b.assessment.correct} right out of ${b.assessment.of} checked attempts.`)
                    : t('مفيش فحص متسجل للمهارة دي.', 'No checked attempts recorded for this skill.')}
            </p>

            <p className="m-tiny">{t('تقدير المستوى', 'Level estimate')}</p>
            <p className="m-small">
                {b.estimate
                    ? t(`تقدير من اختبار تحديد المستوى: ${b.estimate.level} (${formatDate(new Date(b.estimate.at))}).`, `Estimated by the placement test: ${b.estimate.level} (${formatDate(new Date(b.estimate.at))}).`)
                    : t('مفيش تقدير. مفيش قاعدة معتمدة تربط النشاط بمستوى في المهارة دي.', 'No estimate. There is no documented rule that turns activity here into a level.')}
            </p>
        </Card>
    );
}

function ActivityChart(props: { points: { day: string; activities: number; xp: number }[] }) {
    const max = Math.max(1, ...props.points.map((p) => p.activities));
    const any = props.points.some((p) => p.activities > 0);
    if (!any) {
        return (
            <Card>
                <h3 className="m-head">{t('نشاطك في آخر 14 يوم', 'Your activity over the last 14 days')}</h3>
                <p className="m-small" style={{ marginTop: 6 }}>
                    {t('مفيش نشاط متسجل في الفترة دي، فمفيش رسم يتعرض.', 'No activity recorded in this period, so there is no chart to show.')}
                </p>
            </Card>
        );
    }
    return (
        <Card>
            <h3 className="m-head">{t('نشاطك في آخر 14 يوم', 'Your activity over the last 14 days')}</h3>
            <p className="m-small" style={{ marginTop: 4 }}>
                {t('كل عمود يوم، وطوله عدد الأنشطة اللي خلصتها فيه.', 'One bar per day, as tall as the number of activities you finished that day.')}
            </p>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 96, marginTop: 12 }} dir="ltr">
                {props.points.map((p) => (
                    <div key={p.day} style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', height: '100%' }}>
                        <div
                            title={`${p.day}: ${p.activities}`}
                            style={{
                                height: `${Math.max(p.activities ? 8 : 2, Math.round((p.activities / max) * 100))}%`,
                                background: p.activities ? 'var(--m-brand)' : 'var(--m-line)',
                                borderRadius: 6,
                            }}
                        />
                    </div>
                ))}
            </div>
            <div className="m-spread" style={{ marginTop: 6 }}>
                <span className="m-tiny">{props.points[0].day}</span>
                <span className="m-tiny">{props.points[props.points.length - 1].day}</span>
            </div>
        </Card>
    );
}

export function Progress(props: { lastAttempt?: Attempt | null; onRewards: () => void; onAnalytics: () => void; onRoute: (route: string) => void }) {
    const view = useMemo(() => {
        const day = todayKey();
        const inputs = loadInputs();
        return {
            day,
            d: dashboard(inputs, day),
            series: dailySeries(inputs, day, 14),
            recs: recommendations(inputs, day),
        };
    }, []);
    const d = view.d;
    const time = formatDuration(d.time.totalSeconds);

    return (
        <Screen>
            <div>
                <p className="m-tiny">{t('تقدّمك', 'Your progress')}</p>
                <h1 className="m-display">{t('تقدّمي', 'Progress')}</h1>
            </div>

            <Card hero>
                <div className="m-spread">
                    <div className="m-grow">
                        <p className="m-tiny">{t('مستواك الحالي', 'Your current level')}</p>
                        <p className="m-display" style={{ marginTop: 2 }}>
                            {d.level || '—'}
                        </p>
                        <p className="m-small" style={{ marginTop: 4 }}>
                            {t('المستوى اللي في حسابك، وبيتغيّر لما تعتمده بنفسك من نتيجة الاختبار.', 'The level in your profile. It changes when you adopt a test result yourself.')}
                        </p>
                    </div>
                    <Chip brand>{t(`${d.assessments} اختبار`, `${d.assessments} tests`)}</Chip>
                </div>
            </Card>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <Stat label={t('مجموع النقط', 'Total XP')} value={String(d.xp)} />
                <Stat label={t('السلسلة', 'Streak')} value={t(`${d.streak.current} يوم`, `${d.streak.current} days`)} sub={t(`أطول سلسلة ${d.streak.longest}`, `longest ${d.streak.longest}`)} />
                <Stat label={t('دروس خلصتها', 'Lessons finished')} value={`${d.lessons.done} / ${d.lessons.total}`} numeric />
                <Stat label={t('وحدات كاملة', 'Units completed')} value={`${d.units.done} / ${d.units.total}`} numeric />
            </div>

            <Card>
                <div className="m-spread">
                    <div className="m-grow">
                        <h3 className="m-head">{t('وقت التعلّم', 'Learning time')}</h3>
                        <p className="m-small" style={{ marginTop: 4 }}>
                            {t(`الإجمالي ${t(time.ar, time.en)} على ${d.time.daysTracked} يوم فيه نشاط.`, `${t(time.ar, time.en)} in total across ${d.time.daysTracked} active days.`)}
                        </p>
                        <p className="m-small" style={{ marginTop: 4 }}>
                            {t(`آخر 7 أيام: ${t(formatDuration(d.time.last7Seconds).ar, formatDuration(d.time.last7Seconds).en)}.`, `Last 7 days: ${t(formatDuration(d.time.last7Seconds).ar, formatDuration(d.time.last7Seconds).en)}.`)}
                        </p>
                    </div>
                </div>
                <Note>
                    {t(
                        'الوقت ده مقاس بالساعة الحقيقية من أول نسخة فيها العدّاد. الأيام اللي قبل كده مفيهاش رقم، ومبنحسبهاش من عدد الدروس.',
                        'This time is measured by a real clock since the version that added it. Days before that hold no number, and it is never estimated from lesson counts.',
                    )}
                </Note>
            </Card>

            <ActivityChart points={view.series} />

            <div className="m-spread">
                <h3 className="m-title">{t('المهارات', 'Skills')}</h3>
                <Chip>{t('نشاط · فحص · تقدير', 'activity · assessment · estimate')}</Chip>
            </div>
            {d.skills.map((b) => (
                <SkillCard key={b.id} block={b} />
            ))}

            <div className="m-spread">
                <h3 className="m-title">{t('توصيات', 'Recommendations')}</h3>
                <Chip>{t('من قواعد متبنية', 'from built rules')}</Chip>
            </div>
            {view.recs.length ? (
                view.recs.map((r) => (
                    <Card key={r.id}>
                        <h3 className="m-head">{t(r.title.ar, r.title.en)}</h3>
                        <p className="m-small" style={{ marginTop: 4 }}>
                            {t(r.reason.ar, r.reason.en)}
                        </p>
                        <div style={{ marginTop: 10 }}>
                            <Button block variant="quiet" onClick={() => props.onRoute(r.route)}>
                                {t('افتح', 'Open')}
                            </Button>
                        </div>
                    </Card>
                ))
            ) : (
                <Card>
                    <p className="m-small">
                        {t('مفيش توصية دلوقتي: مفيش قاعدة اتطبقت على بياناتك الحالية.', 'Nothing to recommend right now: no rule fired on your current data.')}
                    </p>
                </Card>
            )}

            <div className="m-stack">
                <Button block variant="brand" onClick={props.onAnalytics}>
                    {t('التفاصيل والسجل', 'Details and history')}
                </Button>
                <Button block variant="quiet" onClick={props.onRewards}>
                    {t('مكافآتي', 'My rewards')}
                </Button>
            </div>

            <Note>
                {t(
                    'كل الأرقام دي من بيانات متخزنة على جهازك، ومفيش حاجة بتتبعت لأي حد. النشاط مش دليل إتقان: عشان كده كل مهارة بتقول إنت شايف نشاط ولا فحص ولا تقدير.',
                    'Every number here comes from data stored on your device, and nothing is sent anywhere. Activity is not mastery: that is why each skill says whether it is showing activity, an assessment, or an estimate.',
                )}
            </Note>
        </Screen>
    );
}
