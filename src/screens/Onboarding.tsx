/**
 * First run. Seven short steps, saved as they are answered, so an interrupted
 * onboarding resumes where it stopped. Nothing here needs a network.
 */
import React, { useState } from 'react';
import { Avatar, Mascot } from '../brand/mascot';
import { Button, Card, Chip, Note, Screen } from '../ds/ui';
import { t } from '../i18n';
import { AVATARS, GOALS, NAME_MAX, PURPOSES, SKILLS, validName } from '../store/profile';
import type { Cefr, Draft, Purpose, Skill } from '../store/profile';

const LABELS: Record<Purpose, [string, string]> = {
    work: ['الشغل', 'Work'],
    travel: ['السفر', 'Travel'],
    study: ['الدراسة', 'Study'],
    interviews: ['الانترفيوهات', 'Interviews'],
    daily: ['الكلام اليومي', 'Everyday talk'],
    media: ['أفلام ومسلسلات', 'Films and series'],
};

const SKILL_LABELS: Record<Skill, [string, string]> = {
    speaking: ['الكلام', 'Speaking'],
    listening: ['الاستماع', 'Listening'],
    reading: ['القراءة', 'Reading'],
    writing: ['الكتابة', 'Writing'],
    vocabulary: ['الكلمات', 'Vocabulary'],
    grammar: ['القواعد', 'Grammar'],
};

const CEFR: { key: Cefr; ar: string; en: string }[] = [
    { key: 'A1', ar: 'A1 · مبتدئ', en: 'A1 · Beginner' },
    { key: 'A2', ar: 'A2 · أساسي', en: 'A2 · Elementary' },
    { key: 'B1', ar: 'B1 · متوسط', en: 'B1 · Intermediate' },
    { key: 'B2', ar: 'B2 · فوق المتوسط', en: 'B2 · Upper intermediate' },
    { key: 'C1', ar: 'C1 · متقدم', en: 'C1 · Advanced' },
    { key: 'C2', ar: 'C2 · إتقان', en: 'C2 · Proficient' },
];

const STEPS = 7;

export function Onboarding(props: {
    draft: Draft;
    onDraft: (next: Draft) => void;
    onDone: (draft: Draft) => void;
    onLanguage: (lang: 'ar' | 'en') => void;
    recovered?: boolean;
}) {
    const [step, setStep] = useState(props.draft.step);
    const d = props.draft;

    const set = (patch: Partial<Draft>) => props.onDraft({ ...d, ...patch, step });
    const go = (next: number) => {
        props.onDraft({ ...d, step: next });
        setStep(next);
        window.scrollTo({ top: 0 });
    };

    const bar = (
        <div className="m-stack" style={{ gap: 8 }}>
            <div className="m-spread">
                <span className="m-tiny">{t(`خطوة ${step + 1} من ${STEPS}`, `Step ${step + 1} of ${STEPS}`)}</span>
                <span className="m-tiny">{Math.round(((step + 1) / STEPS) * 100)}%</span>
            </div>
            <div className="m-bar">
                <i style={{ width: `${((step + 1) / STEPS) * 100}%` }} />
            </div>
        </div>
    );

    const back = step > 0 ? (
        <button type="button" className="m-icon-btn" aria-label={t('رجوع', 'Back')} onClick={() => go(step - 1)}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </button>
    ) : (
        <span style={{ width: 42 }} />
    );

    const head = (title: string, lead?: string) => (
        <>
            <div className="m-row">
                {back}
                <div className="m-grow">{bar}</div>
            </div>
            <div>
                <h1 className="m-title">{title}</h1>
                {lead ? <p className="m-body" style={{ marginTop: 6 }}>{lead}</p> : null}
            </div>
        </>
    );

    if (step === 0) {
        return (
            <Screen>
                {head(t('أهلاً بيك في مشمش', 'Welcome to Meshmesh'))}
                <Card hero>
                    <div style={{ display: 'grid', placeItems: 'center', gap: 10, padding: '6px 0' }}>
                        <Mascot mood="cheer" size={128} />
                        <h2 className="m-title" style={{ color: 'var(--m-on-brand)', textAlign: 'center' }}>{t('اتعلم إنجليزي مع مشمش', 'Learn English with Meshmesh')}</h2>
                        <p style={{ margin: 0, textAlign: 'center', color: 'color-mix(in srgb, var(--m-on-brand) 88%, transparent)', fontSize: 14, lineHeight: 1.7 }}>
                            {t('سبع خطوات قصيرة ونظبط التطبيق على مزاجك. كله على الموبايل، ومن غير أي حساب.', 'Seven short steps and the app fits you. Everything stays on this phone, with no account.')}
                        </p>
                    </div>
                </Card>
                {props.recovered ? <Note>{t('كانت فيه بيانات قديمة بايظة، شلناها على جنب وبدأنا نضيف.', 'Some old data was unreadable, so it was set aside and we started clean.')}</Note> : null}
                <Button block variant="brand" onClick={() => go(1)}>{t('يلا بينا', "Let's go")}</Button>
            </Screen>
        );
    }

    if (step === 1) {
        const nameError = d.displayName.length > 0 && !validName(d.displayName) ? t(`الاسم لازم يكون من حرف لـ ${NAME_MAX}`, `The name must be 1 to ${NAME_MAX} characters`) : null;
        return (
            <Screen>
                {head(t('اسمك إيه؟', "What's your name?"), t('الاسم ده اللي هيظهر في التطبيق.', 'This is the name the app will use.'))}
                <Card>
                    <div className="m-field">
                        <span className="m-tiny">{t('الاسم', 'Name')}</span>
                        <input
                            className="m-input"
                            value={d.displayName}
                            maxLength={NAME_MAX}
                            placeholder={t('اكتب اسمك', 'Write your name')}
                            onChange={(e) => set({ displayName: e.target.value })}
                        />
                        {nameError ? <span style={{ color: 'var(--m-danger)', fontSize: 'var(--m-small)' }}>{nameError}</span> : null}
                    </div>
                    <p className="m-tiny" style={{ marginTop: 16 }}>{t('اختار شكل', 'Pick an avatar')}</p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginTop: 8 }}>
                        {AVATARS.map((a) => (
                            <button
                                key={a}
                                type="button"
                                aria-pressed={d.avatar === a}
                                aria-label={a}
                                onClick={() => set({ avatar: a })}
                                style={{
                                    display: 'grid',
                                    placeItems: 'center',
                                    minHeight: 58,
                                    borderRadius: 'var(--m-r-md)',
                                    border: `1px solid ${d.avatar === a ? 'var(--m-brand)' : 'var(--m-line)'}`,
                                    background: d.avatar === a ? 'var(--m-brand-soft)' : 'var(--m-surface)',
                                    cursor: 'pointer',
                                }}
                            >
                                <Avatar id={a} size={44} />
                            </button>
                        ))}
                    </div>
                </Card>
                <Button block variant="brand" disabled={!validName(d.displayName)} onClick={() => go(2)}>{t('التالي', 'Next')}</Button>
            </Screen>
        );
    }

    if (step === 2) {
        const toggle = (p: Purpose) => set({ purposes: d.purposes.includes(p) ? d.purposes.filter((x) => x !== p) : [...d.purposes, p] });
        return (
            <Screen>
                {head(t('عايز الإنجليزي لمين؟', 'What do you need English for?'), t('اختار واحد أو أكتر.', 'Pick one or more.'))}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    {PURPOSES.map((p) => {
                        const on = d.purposes.includes(p);
                        return (
                            <button
                                key={p}
                                type="button"
                                aria-pressed={on}
                                onClick={() => toggle(p)}
                                style={{
                                    minHeight: 64,
                                    borderRadius: 'var(--m-r-md)',
                                    border: `1px solid ${on ? 'var(--m-brand)' : 'var(--m-line)'}`,
                                    background: on ? 'var(--m-brand-soft)' : 'var(--m-surface)',
                                    color: on ? 'var(--m-brand)' : 'var(--m-ink)',
                                    font: 'inherit',
                                    fontWeight: 700,
                                    cursor: 'pointer',
                                }}
                            >
                                {t(...LABELS[p])}
                            </button>
                        );
                    })}
                </div>
                <Button block variant="brand" disabled={d.purposes.length === 0} onClick={() => go(3)}>{t('التالي', 'Next')}</Button>
            </Screen>
        );
    }

    if (step === 3) {
        const toggle = (s: Skill) => set({ skills: d.skills.includes(s) ? d.skills.filter((x) => x !== s) : [...d.skills, s] });
        return (
            <Screen>
                {head(t('إيه أهم مهارة عندك؟', 'Which skills matter most?'), t('اختار اللي عايز تشتغل عليه أكتر.', 'Pick what you want to work on most.'))}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    {SKILLS.map((s) => {
                        const on = d.skills.includes(s);
                        return (
                            <button
                                key={s}
                                type="button"
                                aria-pressed={on}
                                onClick={() => toggle(s)}
                                style={{
                                    minHeight: 64,
                                    borderRadius: 'var(--m-r-md)',
                                    border: `1px solid ${on ? 'var(--m-brand)' : 'var(--m-line)'}`,
                                    background: on ? 'var(--m-brand-soft)' : 'var(--m-surface)',
                                    color: on ? 'var(--m-brand)' : 'var(--m-ink)',
                                    font: 'inherit',
                                    fontWeight: 700,
                                    cursor: 'pointer',
                                }}
                            >
                                {t(...SKILL_LABELS[s])}
                            </button>
                        );
                    })}
                </div>
                <Button block variant="brand" disabled={d.skills.length === 0} onClick={() => go(4)}>{t('التالي', 'Next')}</Button>
            </Screen>
        );
    }

    if (step === 4) {
        return (
            <Screen>
                {head(t('مستواك إيه دلوقتي؟', 'What is your level now?'), t('ده مجرد بداية للخطة. المستوى الحقيقي بيتقاس باختبار في مرحلة جاية.', 'This only sets the starting point. Your real level is measured by a test in a later phase.'))}
                <div className="m-stack">
                    {CEFR.map((l) => (
                        <button
                            key={l.key}
                            type="button"
                            aria-pressed={d.cefrLevel === l.key}
                            onClick={() => set({ cefrLevel: l.key })}
                            className="m-card"
                            style={{
                                textAlign: 'start',
                                font: 'inherit',
                                fontWeight: 700,
                                cursor: 'pointer',
                                borderColor: d.cefrLevel === l.key ? 'var(--m-brand)' : 'var(--m-line)',
                                background: d.cefrLevel === l.key ? 'var(--m-brand-soft)' : 'var(--m-surface)',
                            }}
                        >
                            {t(l.ar, l.en)}
                        </button>
                    ))}
                    <button
                        type="button"
                        aria-pressed={d.cefrLevel === null}
                        onClick={() => set({ cefrLevel: null })}
                        className="m-card"
                        style={{
                            textAlign: 'start',
                            font: 'inherit',
                            fontWeight: 700,
                            cursor: 'pointer',
                            borderColor: d.cefrLevel === null ? 'var(--m-brand)' : 'var(--m-line)',
                            background: d.cefrLevel === null ? 'var(--m-brand-soft)' : 'var(--m-surface)',
                        }}
                    >
                        {t('مش عارف · سيبها عليّا', "I don't know yet")}
                    </button>
                </div>
                <Button block variant="brand" onClick={() => go(5)}>{t('التالي', 'Next')}</Button>
            </Screen>
        );
    }

    if (step === 5) {
        return (
            <Screen>
                {head(t('كام دقيقة في اليوم؟', 'How many minutes a day?'), t('اختار حاجة تقدر عليها كل يوم.', 'Pick something you can keep doing.'))}
                <div className="m-stack">
                    {GOALS.map((g) => (
                        <button
                            key={g}
                            type="button"
                            aria-pressed={d.dailyGoalMinutes === g}
                            onClick={() => set({ dailyGoalMinutes: g })}
                            className="m-card"
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                font: 'inherit',
                                fontWeight: 700,
                                cursor: 'pointer',
                                borderColor: d.dailyGoalMinutes === g ? 'var(--m-brand)' : 'var(--m-line)',
                                background: d.dailyGoalMinutes === g ? 'var(--m-brand-soft)' : 'var(--m-surface)',
                            }}
                        >
                            <span>{g} {t('دقيقة', 'minutes')}</span>
                            {g === 10 ? <Chip>{t('مناسب للبداية', 'Good start')}</Chip> : null}
                        </button>
                    ))}
                </div>
                <Button block variant="brand" onClick={() => go(6)}>{t('التالي', 'Next')}</Button>
            </Screen>
        );
    }

    const toggles: { key: 'soundEffects' | 'reminders' | 'reduceMotion' | 'largeText'; ar: string; en: string; noteAr?: string; noteEn?: string }[] = [
        { key: 'soundEffects', ar: 'أصوات', en: 'Sound effects' },
        { key: 'reminders', ar: 'تذكير يومي', en: 'Daily reminder', noteAr: 'مش متاح على الويب في النسخة دي', noteEn: 'not available on this build' },
        { key: 'reduceMotion', ar: 'تقليل الحركة', en: 'Reduce motion' },
        { key: 'largeText', ar: 'خط أكبر', en: 'Larger text' },
    ];

    return (
        <Screen>
            {head(t('آخر حاجة: تفضيلاتك', 'Last step: your preferences'))}
            <Card>
                <div className="m-stack">
                    {toggles.map((row) => (
                        <div key={row.key} className="m-spread" style={{ padding: '8px 0', borderBottom: '1px solid var(--m-line)' }}>
                            <div>
                                <span className="m-body" style={{ color: 'var(--m-ink)' }}>{t(row.ar, row.en)}</span>
                                {row.key === 'reminders' ? <p className="m-small" style={{ marginTop: 2 }}>{t(row.noteAr || '', row.noteEn || '')}</p> : null}
                            </div>
                            <button
                                type="button"
                                role="switch"
                                aria-checked={Boolean((d as any)[row.key])}
                                onClick={() => set({ [row.key]: !(d as any)[row.key] } as Partial<Draft>)}
                                style={{
                                    width: 52,
                                    height: 30,
                                    borderRadius: 999,
                                    border: 0,
                                    cursor: 'pointer',
                                    background: (d as any)[row.key] ? 'var(--m-brand)' : 'var(--m-surface-2)',
                                    position: 'relative',
                                }}
                            >
                                <span
                                    style={{
                                        position: 'absolute',
                                        top: 3,
                                        insetInlineStart: (d as any)[row.key] ? 25 : 3,
                                        width: 24,
                                        height: 24,
                                        borderRadius: 999,
                                        background: 'var(--m-surface)',
                                        transition: 'inset-inline-start .15s ease',
                                    }}
                                />
                            </button>
                        </div>
                    ))}
                </div>
            </Card>
            <Card>
                <div className="m-spread">
                    <div className="m-grow">
                        <p className="m-tiny">{t('لغة الواجهة', 'Interface language')}</p>
                        <p className="m-small" style={{ marginTop: 4 }}>{t('تقدر تغيرها في أي وقت من الإعدادات.', 'You can change it any time in Settings.')}</p>
                    </div>
                    <div className="m-seg" style={{ width: 148 }}>
                        {(['ar', 'en'] as const).map((l) => (
                            <button key={l} type="button" className="m-seg-item" aria-pressed={d.interfaceLanguage === l} onClick={() => { set({ interfaceLanguage: l }); props.onLanguage(l); }}>
                                {l === 'ar' ? 'العربية' : 'English'}
                            </button>
                        ))}
                    </div>
                </div>
            </Card>
            <Button block variant="brand" onClick={() => props.onDone({ ...d, step: 6 })}>{t('خلّصنا', 'Finish')}</Button>
        </Screen>
    );
}
