/**
 * One exercise at a time, checked offline.
 *
 * It covers every kind the curriculum writes, so a lesson can be run to its last
 * question without skipping one. An exercise is finished when it is answered,
 * right or wrong; the correction stays on screen, and the last answer is what
 * ends the set.
 */
import React, { useState } from 'react';
import type { Exercise } from '../content/types';
import { Button, Card, Chip } from './ui';
import { t } from '../i18n';
import { answerOf, canCheck, emptyGiven, isCorrect } from './exercise-check';
import type { Given } from './exercise-check';

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

export function isSupported(e: Exercise): boolean {
    return (
        e.kind === 'choice' ||
        e.kind === 'selectWord' ||
        e.kind === 'correction' ||
        e.kind === 'reading' ||
        e.kind === 'fill' ||
        e.kind === 'translate' ||
        e.kind === 'order' ||
        e.kind === 'listen' ||
        e.kind === 'trueFalse' ||
        e.kind === 'match' ||
        e.kind === 'missingWords'
    );
}

/** What each exercise kind is called, in his language. */
const KIND_LABEL: Record<string, { ar: string; en: string }> = {
    choice: { ar: 'اختيار', en: 'Choice' },
    selectWord: { ar: 'اختار كلمة', en: 'Pick a word' },
    correction: { ar: 'تصحيح', en: 'Correct it' },
    reading: { ar: 'قراءة', en: 'Reading' },
    listen: { ar: 'استماع', en: 'Listening' },
    fill: { ar: 'كمّل', en: 'Fill in' },
    translate: { ar: 'ترجمة', en: 'Translate' },
    order: { ar: 'ترتيب', en: 'Word order' },
    trueFalse: { ar: 'صح ولا غلط', en: 'True or false' },
    match: { ar: 'توصيل', en: 'Matching' },
    missingWords: { ar: 'كلمات ناقصة', en: 'Missing words' },
};

export function ExerciseRunner(props: { exercises: Exercise[]; onFinish?: (correct: number, total: number) => void; onAnswer?: (index: number) => void }) {
    const list = props.exercises.filter(isSupported);
    const [index, setIndex] = useState(0);
    const [given, setGiven] = useState<Given>(emptyGiven());
    const [checked, setChecked] = useState(false);
    const [correct, setCorrect] = useState(0);
    const [finished, setFinished] = useState(false);

    if (!list.length) {
        return (
            <Card>
                <p className="m-small">{t('الدرس ده مفيهوش تمارين.', 'This lesson has no exercises.')}</p>
            </Card>
        );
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
                            ? 'كله صح. جرّب درس تاني أو ارجع للمنهج.'
                            : 'الغلط جزء من التعلم. اقرا الشرح تاني وجرّب من جديد.',
                        correct === total
                            ? 'All correct. Try another lesson or go back to the curriculum.'
                            : 'The misses are part of it. Read the explanation again and retry.',
                    )}
                </p>
                <div className="m-stack" style={{ marginTop: 12 }}>
                    <Button
                        variant="brand"
                        block
                        onClick={() => {
                            setIndex(0);
                            setGiven(emptyGiven());
                            setChecked(false);
                            setCorrect(0);
                            setFinished(false);
                        }}
                    >
                        {t('جرّب تاني', 'Try again')}
                    </Button>
                </div>
            </Card>
        );
    }

    const exercise = list[index];
    const right = isCorrect(exercise, given);
    const set = (patch: Partial<Given>) => setGiven({ ...given, ...patch });

    const check = () => {
        if (checked) return;
        setChecked(true);
        const ok = isCorrect(exercise, given);
        if (ok) setCorrect((n) => n + 1);
        props.onAnswer?.(index);
        if (index === list.length - 1) {
            setFinished(true);
            props.onFinish?.(ok ? correct + 1 : correct, list.length);
        }
    };

    const next = () => {
        setIndex(index + 1);
        setGiven(emptyGiven());
        setChecked(false);
    };

    const optionsKind =
        exercise.kind === 'choice' || exercise.kind === 'selectWord' || exercise.kind === 'correction' || exercise.kind === 'reading' || exercise.kind === 'listen';

    return (
        <Card>
            <div className="m-spread" style={{ marginBottom: 10 }}>
                <Chip>{t(`${index + 1} من ${list.length}`, `${index + 1} of ${list.length}`)}</Chip>
                <Chip brand>{KIND_LABEL[exercise.kind] ? t(KIND_LABEL[exercise.kind].ar, KIND_LABEL[exercise.kind].en) : exercise.kind}</Chip>
            </div>
            {exercise.kind === 'reading' ? (
                <p className="m-body" dir="ltr" style={{ textAlign: 'start', marginBottom: 10 }}>
                    {exercise.passage}
                </p>
            ) : null}
            <p className="m-body" dir="auto" style={{ textAlign: 'start', fontWeight: 700 }}>
                {exercise.prompt}
            </p>
            {exercise.kind === 'listen' ? (
                <p className="m-small" style={{ marginTop: 6 }}>
                    {t(`تسجيل ${exercise.audioId}`, `Clip ${exercise.audioId}`)}
                </p>
            ) : null}

            {optionsKind ? (
                <div className="m-stack" style={{ marginTop: 12 }}>
                    {exercise.options.map((opt, i) => {
                        const isRight = checked && i === exercise.answer;
                        const isWrong = checked && given.picked === i && i !== exercise.answer;
                        return (
                            <button
                                key={i}
                                type="button"
                                className="m-option"
                                aria-pressed={given.picked === i}
                                disabled={checked}
                                onClick={() => set({ picked: i })}
                            >
                                <span className="m-option-key" aria-hidden="true">
                                    {isRight ? '✓' : isWrong ? '✕' : LETTERS[i]}
                                </span>
                                <span dir="ltr" style={{ textAlign: 'start' }}>
                                    {opt}
                                </span>
                            </button>
                        );
                    })}
                </div>
            ) : null}

            {exercise.kind === 'fill' || exercise.kind === 'translate' ? (
                <div style={{ marginTop: 12 }}>
                    {exercise.kind === 'translate' ? (
                        <p className="m-small" dir="rtl" style={{ marginBottom: 6 }}>
                            {exercise.source}
                        </p>
                    ) : null}
                    <input
                        className="m-input"
                        dir="ltr"
                        value={given.typed}
                        disabled={checked}
                        onChange={(e) => set({ typed: e.target.value })}
                        aria-label={t('إجابتك', 'Your answer')}
                    />
                </div>
            ) : null}

            {exercise.kind === 'order' ? (
                <div style={{ marginTop: 12 }}>
                    <div className="m-body" dir="ltr" style={{ textAlign: 'start', minHeight: 28 }}>
                        {given.built.join(' ')}
                    </div>
                    <div className="m-stack" style={{ marginTop: 8 }}>
                        {exercise.words.map((w, i) => (
                            <button
                                key={`${w}-${i}`}
                                type="button"
                                className="m-option"
                                disabled={checked || given.built.includes(w)}
                                onClick={() => set({ built: [...given.built, w] })}
                            >
                                <span className="m-option-key" aria-hidden="true">
                                    {i + 1}
                                </span>
                                <span dir="ltr" style={{ textAlign: 'start' }}>
                                    {w}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
            ) : null}

            {exercise.kind === 'trueFalse' ? (
                <div className="m-stack" style={{ marginTop: 12 }}>
                    {[true, false].map((value) => {
                        const isRight = checked && value === exercise.answer;
                        const isWrong = checked && given.tf === value && value !== exercise.answer;
                        return (
                            <button
                                key={String(value)}
                                type="button"
                                className="m-option"
                                aria-pressed={given.tf === value}
                                disabled={checked}
                                onClick={() => set({ tf: value })}
                            >
                                <span className="m-option-key" aria-hidden="true">
                                    {isRight ? '✓' : isWrong ? '✕' : value ? 'T' : 'F'}
                                </span>
                                <span style={{ textAlign: 'start' }}>{t(value ? 'صح' : 'غلط', value ? 'True' : 'False')}</span>
                            </button>
                        );
                    })}
                </div>
            ) : null}

            {exercise.kind === 'match' ? (
                <div className="m-stack" style={{ marginTop: 12 }}>
                    {exercise.pairs.map((pair, row) => (
                        <div key={row} data-match-row={row}>
                            <p className="m-body" dir="auto" style={{ textAlign: 'start', fontWeight: 700 }}>
                                {pair.left}
                            </p>
                            <div className="m-chips" style={{ marginTop: 8 }}>
                                {exercise.pairs.map((candidate, ci) => {
                                    const chosen = given.match[row] === ci;
                                    const showRight = checked && chosen && candidate.right === pair.right;
                                    const showWrong = checked && chosen && candidate.right !== pair.right;
                                    return (
                                        <button
                                            key={ci}
                                            type="button"
                                            className="m-chip"
                                            aria-pressed={chosen}
                                            disabled={checked}
                                            onClick={() => {
                                                const match = [...given.match];
                                                match[row] = ci;
                                                set({ match });
                                            }}
                                            style={chosen ? { background: showWrong ? 'var(--m-danger-soft)' : 'var(--m-brand-soft)' } : undefined}
                                        >
                                            {showRight ? '✓ ' : showWrong ? '✕ ' : ''}
                                            {candidate.right}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            ) : null}

            {exercise.kind === 'missingWords' ? (
                <div style={{ marginTop: 12 }}>
                    <p className="m-body" dir="ltr" style={{ textAlign: 'start' }}>
                        {exercise.text.replace(/\{\{(\d)\}\}/g, (_, n) => `[${given.blanks[Number(n) - 1] || '___'}]`)}
                    </p>
                    <div className="m-chips" style={{ marginTop: 8 }}>
                        {exercise.bank.map((word) => (
                            <button
                                key={word}
                                type="button"
                                className="m-chip"
                                disabled={checked || given.blanks.includes(word)}
                                onClick={() => {
                                    const blanks = [...given.blanks];
                                    const empty = exercise.answer.findIndex((_, i) => !blanks[i]);
                                    blanks[empty === -1 ? 0 : empty] = word;
                                    set({ blanks });
                                }}
                            >
                                {word}
                            </button>
                        ))}
                    </div>
                    <Button
                        variant="quiet"
                        block
                        disabled={checked || !given.blanks.some(Boolean)}
                        onClick={() => set({ blanks: [] })}
                        >
                        {t('امسح الفراغات', 'Clear the blanks')}
                    </Button>
                </div>
            ) : null}

            {checked ? (
                <div style={{ marginTop: 12 }}>
                    <p className="m-head">{right ? t('صح', 'Right') : t('مش دقيق', 'Not quite')}</p>
                    <p className="m-small" dir="ltr" style={{ textAlign: 'start' }}>
                        {answerOf(exercise)}
                    </p>
                    <p className="m-small">{t(exercise.explanation.ar, exercise.explanation.en)}</p>
                </div>
            ) : null}

            <div className="m-stack" style={{ marginTop: 12 }}>
                {checked ? (
                    <Button variant="brand" block onClick={next}>
                        {t('التالي', 'Next')}
                    </Button>
                ) : (
                    <Button variant="brand" block disabled={!canCheck(exercise, given)} onClick={check}>
                        {t('تحقق', 'Check')}
                    </Button>
                )}
            </div>
        </Card>
    );
}
