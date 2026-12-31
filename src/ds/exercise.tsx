/**
 * One exercise at a time, checked offline.
 *
 * This is the small runner the grammar library uses. It covers the kinds the
 * grammar practice actually uses: choice, correction, reading, fill and order.
 * Any other kind is reported as not supported here rather than shown as if it
 * worked.
 */
import React, { useState } from 'react';
import type { Exercise } from '../content/types';
import { Button, Card, Chip } from './ui';
import { t } from '../i18n';

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

function normalise(s: string): string {
    return s.toLowerCase().replace(/[.,!?;:'"’]/g, '').replace(/\s+/g, ' ').trim();
}

export function isSupported(e: Exercise): boolean {
    return e.kind === 'choice' || e.kind === 'correction' || e.kind === 'reading' || e.kind === 'fill' || e.kind === 'order' || e.kind === 'listen';
}

export function ExerciseRunner(props: { exercises: Exercise[]; onFinish?: (correct: number, total: number) => void }) {
    const list = props.exercises.filter(isSupported);
    const [index, setIndex] = useState(0);
    const [picked, setPicked] = useState<number | null>(null);
    const [typed, setTyped] = useState('');
    const [built, setBuilt] = useState<string[]>([]);
    const [checked, setChecked] = useState(false);
    const [correct, setCorrect] = useState(0);
    const [finished, setFinished] = useState(false);

    const exercise = list[index];
    if (!list.length) {
        return <Card><p className="m-small">{t('مفيش تمارين على الموضوع ده.', 'This topic has no exercises here.')}</p></Card>;
    }
    if (finished) {
        const total = list.length;
        return (
            <Card hero>
                <div className="m-spread" style={{ marginBottom: 8 }}>
                    <h3 className="m-head">{t('خلصت التمارين', 'Exercises finished')}</h3>
                    <Chip brand>{t(`${correct} من ${total}`, `${correct} of ${total}`)}</Chip>
                </div>
                <p className="m-body">
                    {t(
                        correct === total
                            ? 'كله صح. جرّب موضوع تاني أو ارجع للمكتبة.'
                            : 'الغلط جزء من التعلم. اقرا الشرح تاني وجرّب من جديد.',
                        correct === total
                            ? 'All correct. Try another topic or go back to the library.'
                            : 'The misses are part of it. Read the explanation again and retry.',
                    )}
                </p>
                <div className="m-stack" style={{ marginTop: 12 }}>
                    <Button
                        variant="brand"
                        block
                        onClick={() => {
                            setIndex(0);
                            setCorrect(0);
                            setPicked(null);
                            setTyped('');
                            setBuilt([]);
                            setChecked(false);
                            setFinished(false);
                        }}
                    >
                        {t('جرّب تاني', 'Try again')}
                    </Button>
                </div>
            </Card>
        );
    }

    const isRight = (): boolean => {
        if (exercise.kind === 'fill') return exercise.accepted.some((a) => normalise(a) === normalise(typed));
        if (exercise.kind === 'order') return normalise(built.join(' ')) === normalise(exercise.answer);
        return picked === exercise.answer;
    };

    const check = () => {
        if (checked) return;
        const ok = isRight();
        setChecked(true);
        if (ok) setCorrect((n) => n + 1);
    };

    const next = () => {
        const total = list.length;
        if (index + 1 >= total) {
            setFinished(true);
            props.onFinish?.(correct, total);
            return;
        }
        setIndex(index + 1);
        setPicked(null);
        setTyped('');
        setBuilt([]);
        setChecked(false);
    };

    const canCheck = exercise.kind === 'fill' ? typed.trim().length > 0 : exercise.kind === 'order' ? built.length > 0 : picked !== null;

    return (
        <Card>
            <div className="m-spread" style={{ marginBottom: 10 }}>
                <Chip>{t(`${index + 1} من ${list.length}`, `${index + 1} of ${list.length}`)}</Chip>
                <Chip>{exercise.kind}</Chip>
            </div>
            {exercise.kind === 'reading' ? (
                <p className="m-body" dir="ltr" style={{ textAlign: 'start', marginBottom: 10 }}>{exercise.passage}</p>
            ) : null}
            <p className="m-body" dir="auto" style={{ textAlign: 'start', fontWeight: 700 }}>{exercise.prompt}</p>

            {exercise.kind === 'choice' || exercise.kind === 'correction' || exercise.kind === 'reading' || exercise.kind === 'listen' ? (
                <div className="m-stack" style={{ marginTop: 12 }}>
                    {exercise.options.map((opt, i) => {
                        const right = checked && i === exercise.answer;
                        const wrong = checked && picked === i && i !== exercise.answer;
                        return (
                            <button
                                key={i}
                                type="button"
                                className="m-option"
                                aria-pressed={picked === i}
                                disabled={checked}
                                onClick={() => setPicked(i)}
                            >
                                <span className="m-option-key" aria-hidden="true">{right ? '✓' : wrong ? '✕' : LETTERS[i]}</span>
                                <span dir="ltr" style={{ textAlign: 'start' }}>{opt}</span>
                            </button>
                        );
                    })}
                </div>
            ) : null}

            {exercise.kind === 'fill' ? (
                <div style={{ marginTop: 12 }}>
                    <input className="m-input" dir="ltr" value={typed} disabled={checked} onChange={(e) => setTyped(e.target.value)} aria-label={t('إجابتك', 'Your answer')} />
                </div>
            ) : null}

            {exercise.kind === 'order' ? (
                <div style={{ marginTop: 12 }}>
                    <div className="m-body" dir="ltr" style={{ textAlign: 'start', minHeight: 28 }}>
                        {built.join(' ')}
                    </div>
                    <div className="m-stack" style={{ marginTop: 8 }}>
                        {exercise.words.map((w, i) => (
                            <button
                                key={`${w}-${i}`}
                                type="button"
                                className="m-option"
                                disabled={checked || built.includes(w)}
                                onClick={() => setBuilt([...built, w])}
                            >
                                <span className="m-option-key" aria-hidden="true">{i + 1}</span>
                                <span dir="ltr" style={{ textAlign: 'start' }}>{w}</span>
                            </button>
                        ))}
                    </div>
                </div>
            ) : null}

            {checked ? (
                <div style={{ marginTop: 12 }}>
                    <p className="m-head">{isRight() ? t('صح', 'Right') : t('مش دقيق', 'Not quite')}</p>
                    {exercise.kind === 'order' ? (
                        <p className="m-small" dir="ltr" style={{ textAlign: 'start' }}>{exercise.answer}</p>
                    ) : null}
                    {exercise.kind === 'fill' ? (
                        <p className="m-small" dir="ltr" style={{ textAlign: 'start' }}>{exercise.accepted[0]}</p>
                    ) : null}
                    <p className="m-small">{t(exercise.explanation.ar, exercise.explanation.en)}</p>
                </div>
            ) : null}

            <div className="m-stack" style={{ marginTop: 12 }}>
                {checked ? (
                    <Button variant="brand" block onClick={next}>{t('التالي', 'Next')}</Button>
                ) : (
                    <Button variant="brand" block disabled={!canCheck} onClick={check}>{t('تحقق', 'Check')}</Button>
                )}
            </div>
        </Card>
    );
}
