/**
 * The writing module.
 *
 * The learner writes, the declared checks run, and the screen reports exactly
 * what they found. It says plainly that this is a written-rule check and not an
 * assessment of meaning or professional style.
 */
import React, { useMemo, useState } from 'react';
import { WRITINGS } from '../content/writings';
import type { WritingExercise } from '../content/writings';
import { Button, Card, Chip, Note, Screen } from '../ds/ui';
import { t } from '../i18n';
import { ACTIVE_EVALUATOR, EVALUATORS } from '../writing/evaluators';
import type { WritingResult } from '../writing/evaluator';
import { bestWriting, clearDraft, loadPractice, recordWriting, savePractice, setDraft } from '../store/practice';
import { earnedNow } from '../rewards/celebrate';
import type { PracticeState } from '../store/practice';

function Header(props: { kicker: string; title: string }) {
    return (
        <div>
            <p className="m-tiny">{props.kicker}</p>
            <h1 className="m-display">{props.title}</h1>
        </div>
    );
}

const KIND_LABEL: Record<string, { ar: string; en: string }> = {
    sentence: { ar: 'تكوين جملة', en: 'Sentence construction' },
    missing: { ar: 'كلمات ناقصة', en: 'Missing words' },
    rewrite: { ar: 'إعادة كتابة', en: 'Rewriting' },
    correction: { ar: 'تصحيح', en: 'Correction' },
    guided: { ar: 'كتابة موجهة', en: 'Guided writing' },
    paragraph: { ar: 'فقرة', en: 'Paragraph' },
    email: { ar: 'إيميل', en: 'Email' },
    essay: { ar: 'مقال', en: 'Essay' },
};

export function Writing(props: { onBack: () => void }) {
    const [state, setState] = useState<PracticeState>(() => loadPractice());
    const [openId, setOpenId] = useState<string | null>(null);
    const [text, setText] = useState('');
    const [result, setResult] = useState<WritingResult | null>(null);

    const exercise = WRITINGS.find((w) => w.id === openId) || null;
    const kinds = useMemo(() => Array.from(new Set(WRITINGS.map((w) => w.kind))), []);

    const apply = (next: PracticeState) => {
        setState(next);
        savePractice(next);
    };

    const open = (ex: WritingExercise) => {
        setOpenId(ex.id);
        setText(state.drafts[ex.id] || '');
        setResult(null);
    };

    const change = (value: string) => {
        setText(value);
        if (exercise) apply(setDraft(state, exercise.id, value));
    };

    const check = () => {
        if (!exercise) return;
        const r = ACTIVE_EVALUATOR.evaluate(exercise, text);
        setResult(r);
        const passed = r.checks.filter((c) => c.ok).length;
        apply(recordWriting(state, exercise.id, text, r.score, passed, r.checks.length, new Date().toISOString()));
        earnedNow('writing', exercise.id);
    };

    if (exercise) {
        const best = bestWriting(state, exercise.id);
        return (
            <Screen>
                <Header kicker={t(KIND_LABEL[exercise.kind].ar, KIND_LABEL[exercise.kind].en)} title={t(exercise.title.ar, exercise.title.en)} />
                <Card>
                    <div className="m-spread" style={{ marginBottom: 8 }}>
                        <Chip brand>{exercise.level}</Chip>
                        {best ? <Chip>{t(`أفضل نتيجة ${Math.round(best.score * 100)}%`, `best ${Math.round(best.score * 100)}%`)}</Chip> : null}
                    </div>
                    <p className="m-tiny">{t('هدف التمرين', 'The objective')}</p>
                    <p className="m-body">{t(exercise.objective.ar, exercise.objective.en)}</p>
                    <p className="m-small" style={{ marginTop: 6 }}>{t(exercise.instructions.ar, exercise.instructions.en)}</p>
                    <p className="m-body" dir="ltr" lang="en" style={{ textAlign: 'start', marginTop: 10, fontWeight: 700 }}>{exercise.prompt}</p>
                    {exercise.bank ? (
                        <p className="m-small" dir="ltr" lang="en" style={{ textAlign: 'start' }}>
                            {t('الكلمات:', 'Words:')} {exercise.bank.join(' · ')}
                        </p>
                    ) : null}
                </Card>

                <Card>
                    <textarea
                        className="m-input"
                        dir="ltr"
                        lang="en"
                        rows={7}
                        value={text}
                        onChange={(e) => change(e.target.value)}
                        placeholder={t('اكتب هنا بالإنجليزي', 'Write here in English')}
                        aria-label={t('كتابتك', 'Your writing')}
                        style={{ width: '100%', resize: 'vertical', lineHeight: 1.6 }}
                    />
                    <p className="m-small" style={{ marginTop: 6 }}>
                        {t('المسودة بتتحفظ على الجهاز وأنت بتكتب.', 'The draft is saved on the device as you write.')}
                    </p>
                    <div className="m-stack" style={{ marginTop: 10 }}>
                        <Button variant="brand" block onClick={check} disabled={!text.trim()}>{t('افحص الكتابة', 'Check the writing')}</Button>
                        <Button block variant="quiet" onClick={() => {
                            apply(clearDraft(state, exercise.id));
                            setText('');
                            setResult(null);
                        }}>{t('امسح المسودة', 'Clear the draft')}</Button>
                    </div>
                </Card>

                {result ? (
                    <Card>
                        <div className="m-spread" style={{ marginBottom: 8 }}>
                            <h3 className="m-head">{t('نتيجة الفحص', 'What the check found')}</h3>
                            <Chip brand>{Math.round(result.score * 100)}%</Chip>
                        </div>
                        <p className="m-small">
                            {t(`${result.wordCount} كلمة، ${result.sentenceCount} جملة.`, `${result.wordCount} words, ${result.sentenceCount} sentences.`)}
                        </p>
                        {result.checks.map((c, i) => (
                            <div key={i} style={{ padding: '6px 0', borderBottom: '1px solid var(--m-line)' }}>
                                <div className="m-spread">
                                    <span className="m-small">{t(c.label.ar, c.label.en)}</span>
                                    <Chip brand={c.ok}>{c.ok ? t('تمام', 'pass') : t('ناقص', 'not yet')}</Chip>
                                </div>
                                {c.detail ? <p className="m-small" style={{ marginTop: 2 }}>{t(c.detail.ar, c.detail.en)}</p> : null}
                            </div>
                        ))}
                        {result.notes.map((n, i) => (
                            <p key={i} className="m-small" style={{ marginTop: 6 }}>{t(n.ar, n.en)}</p>
                        ))}
                        <p className="m-tiny" style={{ marginTop: 10 }}>{t('نموذج للإجابة', 'A model answer')}</p>
                        <p className="m-body" dir="ltr" lang="en" style={{ textAlign: 'start', whiteSpace: 'pre-wrap' }}>{exercise.model}</p>
                        {exercise.hints ? (
                            <>
                                <p className="m-tiny" style={{ marginTop: 10 }}>{t('نصايح', 'Suggestions')}</p>
                                {exercise.hints.map((h, i) => (
                                    <p key={i} className="m-small">· {h}</p>
                                ))}
                            </>
                        ) : null}
                    </Card>
                ) : null}

                <Card>
                    <p className="m-tiny">{t('إيه اللي بيتفحص', 'What is checked')}</p>
                    <p className="m-body">{t(ACTIVE_EVALUATOR.info.reason.ar, ACTIVE_EVALUATOR.info.reason.en)}</p>
                    <p className="m-small" style={{ marginTop: 6 }}>
                        {t(
                            'الفحص ده بقواعد مكتوبة في التمرين نفسه. مش حكم على المعنى ولا على الأسلوب المهني، ومش بيصحح الجملة لك.',
                            'This check follows rules written into the exercise. It is not a judgement of meaning or professional style, and it does not correct your sentence for you.',
                        )}
                    </p>
                </Card>

                <Button block variant="quiet" onClick={() => setOpenId(null)}>{t('رجوع للتمارين', 'Back to the exercises')}</Button>
            </Screen>
        );
    }

    return (
        <Screen>
            <Header kicker={t('الكتابة', 'Writing')} title={t('مكتبة الكتابة', 'Writing library')} />
            <Card>
                <div className="m-spread" style={{ marginBottom: 8 }}>
                    <h3 className="m-head">{t('المصحح', 'The evaluator')}</h3>
                    <Chip brand>{t('قواعد مكتوبة', 'written rules')}</Chip>
                </div>
                <p className="m-body">{t(ACTIVE_EVALUATOR.info.reason.ar, ACTIVE_EVALUATOR.info.reason.en)}</p>
                {EVALUATORS.map((e) => (
                    <div key={e.kind} className="m-spread" style={{ padding: '6px 0', borderBottom: '1px solid var(--m-line)' }}>
                        <span className="m-small">{t(e.label.ar, e.label.en)}</span>
                        <Chip brand={e.available}>{e.available ? t('متاح', 'available') : t('مش مبني', 'not built')}</Chip>
                    </div>
                ))}
            </Card>

            <Card>
                <div className="m-spread" style={{ marginBottom: 8 }}>
                    <h3 className="m-head">{t('التمارين', 'Exercises')}</h3>
                    <Chip>{WRITINGS.length}</Chip>
                </div>
                <p className="m-small" style={{ marginBottom: 8 }}>
                    {kinds.map((k) => t(KIND_LABEL[k].ar, KIND_LABEL[k].en)).join(' · ')}
                </p>
                <div className="m-stack">
                    {WRITINGS.map((ex) => {
                        const best = bestWriting(state, ex.id);
                        return (
                            <button key={ex.id} type="button" className="m-option" onClick={() => open(ex)} aria-label={t(ex.title.ar, ex.title.en)}>
                                <span className="m-option-key" aria-hidden="true">{ex.level}</span>
                                <span className="m-grow" style={{ textAlign: 'start' }}>
                                    <span style={{ display: 'block', fontWeight: 700 }}>{t(ex.title.ar, ex.title.en)}</span>
                                    <span className="m-small">
                                        {t(KIND_LABEL[ex.kind].ar, KIND_LABEL[ex.kind].en)}
                                        {best ? ` · ${t('أفضل', 'best')} ${Math.round(best.score * 100)}%` : ''}
                                    </span>
                                </span>
                            </button>
                        );
                    })}
                </div>
            </Card>

            <Note>
                {t('المسودات والنتايج على الجهاز، ومفيش حاجة بتتبعت لأي مكان.', 'Drafts and results stay on the device, and nothing is sent anywhere.')}
            </Note>
            <Button block variant="quiet" onClick={props.onBack}>{t('رجوع للتدريب', 'Back to practice')}</Button>
        </Screen>
    );
}
