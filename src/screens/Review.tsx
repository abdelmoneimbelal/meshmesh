/**
 * The vocabulary review screen. One word at a time, four meanings, then the
 * schedule is updated and the next word comes. The app does not score the
 * learner; it only decides when the word is worth asking again.
 */
import React, { useMemo, useState } from 'react';
import { CONTENT } from '../content';
import type { Cefr, VocabularyEntry } from '../content/types';
import { Button, Card, Chip, Screen } from '../ds/ui';
import { PronButton } from '../ds/pron';
import { t } from '../i18n';
import { dueCount, loadReview, nextDue, record, saveReview, startSession } from '../store/review';
import type { ReviewState } from '../store/review';

function Header(props: { kicker: string; title: string }) {
    return (
        <div>
            <p className="m-tiny">{props.kicker}</p>
            <h1 className="m-display">{props.title}</h1>
        </div>
    );
}

const ALL_WORDS: VocabularyEntry[] = CONTENT.levels.flatMap((l) => l.vocabulary);
const BY_ID = new Map(ALL_WORDS.map((w) => [w.id, w]));

/** Deterministic shuffle: the same word always shows its options in the same order. */
function orderFor(id: string, options: string[]): string[] {
    let h = 0;
    for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) % 100000;
    return options
        .map((text, i) => ({ text, key: (h + i * 7919) % 100000 }))
        .sort((a, b) => a.key - b.key)
        .map((o) => o.text);
}

function optionsFor(word: VocabularyEntry): string[] {
    const right = word.meaning.ar;
    const sameLevel = ALL_WORDS.filter((w) => w.id !== word.id && w.level === word.level && w.meaning.ar !== right);
    const pool = sameLevel.length >= 3 ? sameLevel : ALL_WORDS.filter((w) => w.id !== word.id && w.meaning.ar !== right);
    const distractors: string[] = [];
    let i = 0;
    while (distractors.length < 3 && i < pool.length) {
        const candidate = pool[(i * 7 + word.id.length) % pool.length];
        if (!distractors.includes(candidate.meaning.ar) && candidate.meaning.ar !== right) distractors.push(candidate.meaning.ar);
        i += 1;
    }
    return orderFor(word.id, [right, ...distractors]);
}

function formatDay(iso: string): string {
    const d = new Date(iso);
    const day = d.getDate();
    const month = d.getMonth() + 1;
    return `${day}/${month}`;
}

export function Review(props: { level: Cefr; onBack: () => void }) {
    const [state, setState] = useState<ReviewState>(() => loadReview());
    const [session, setSession] = useState<string[]>(() => {
        const s = startSession(loadReview(), ALL_WORDS, props.level, new Date());
        saveReview(s.state);
        return s.ids;
    });
    const [index, setIndex] = useState(0);
    const [picked, setPicked] = useState<string | null>(null);
    const [right, setRight] = useState(0);
    const [wrong, setWrong] = useState(0);

    const word = session[index] ? BY_ID.get(session[index]) || null : null;
    const options = useMemo(() => (word ? optionsFor(word) : []), [word]);
    const finished = !word;

    const pick = (option: string) => {
        if (!word || picked) return;
        const correct = option === word.meaning.ar;
        setPicked(option);
        if (correct) setRight((n) => n + 1);
        else setWrong((n) => n + 1);
        const next = record(state, word.id, correct, new Date());
        setState(next);
        saveReview(next);
    };

    const advance = () => {
        setPicked(null);
        setIndex((n) => n + 1);
    };

    if (finished) {
        const due = dueCount(state.cards, new Date());
        const soon = nextDue(state.cards, new Date());
        return (
            <Screen>
                <Header kicker={t('مراجعة', 'Review')} title={t('خلصت مراجعة النهاردة', 'Review finished')} />
                <Card hero>
                    <div className="m-spread" style={{ marginBottom: 8 }}>
                        <h3 className="m-head">{t('نتيجة الجلسة', 'This session')}</h3>
                        <Chip brand>{t(`${right} صح`, `${right} right`)}</Chip>
                    </div>
                    <p className="m-body">
                        {t(
                            `جاوبت ${right} صح و${wrong} غلط. الكلمة اللي غلطت فيها بترجع بكرة، واللي عرفتّها بتغيب أسبوع أو أكتر.`,
                            `You answered ${right} right and ${wrong} wrong. A word you missed comes back tomorrow; a word you knew stays away for a week or more.`,
                        )}
                    </p>
                    <p className="m-small" style={{ marginTop: 8 }}>
                        {soon
                            ? t(`الجلسة الجاية: ${due} كلمة مستحقة، وأقربها ${formatDay(soon)}.`, `${due} words due, the first on ${formatDay(soon)}.`)
                            : t('مفيش كلمات مستحقة دلوقتي.', 'Nothing is due right now.')}
                    </p>
                </Card>
                <div className="m-stack" style={{ marginTop: 14 }}>
                    <Button variant="brand" block onClick={props.onBack}>
                        {t('رجوع للتدريب', 'Back to practice')}
                    </Button>
                </div>
            </Screen>
        );
    }

    const answered = picked !== null;
    const correctOption = word ? word.meaning.ar : '';

    return (
        <Screen>
            <Header kicker={t('مراجعة', 'Review')} title={t('مراجعة الكلمات', 'Word review')} />
            <Card>
                <div className="m-spread" style={{ marginBottom: 10 }}>
                    <Chip>{t(`${index + 1} من ${session.length}`, `${index + 1} of ${session.length}`)}</Chip>
                    <Chip>{word ? word.level : ''}</Chip>
                </div>
                <p className="m-small" style={{ marginBottom: 6 }}>{t('إيه معنى الكلمة دي؟', 'What does this word mean?')}</p>
                <div className="m-spread" style={{ alignItems: 'center' }}>
                    <h1 className="m-display" dir="ltr" style={{ textAlign: 'start' }}>
                        {word ? word.word : ''}
                    </h1>
                    {word ? <PronButton id={word.id} /> : null}
                </div>
                {word && word.ipa ? (
                    <p className="m-small" dir="ltr" style={{ textAlign: 'start' }}>{word.ipa}</p>
                ) : null}
                <div className="m-stack" style={{ marginTop: 14 }}>
                    {options.map((opt) => {
                        const isRight = opt === correctOption;
                        const isPicked = opt === picked;
                        const mark = answered && isRight ? '✓' : answered && isPicked ? '✕' : '';
                        return (
                            <button
                                key={opt}
                                type="button"
                                className="m-option"
                                aria-pressed={isPicked}
                                onClick={() => pick(opt)}
                                disabled={answered}
                            >
                                <span className="m-option-key" aria-hidden="true">{mark}</span>
                                <span style={{ textAlign: 'start' }}>{opt}</span>
                            </button>
                        );
                    })}
                </div>
            </Card>
            {answered && word ? (
                <Card>
                    <h3 className="m-head">{picked === correctOption ? t('صح', 'Right') : t('مش دقيق', 'Not quite')}</h3>
                    <p className="m-body" dir="ltr" style={{ textAlign: 'start' }}>{word.example}</p>
                    <div className="m-stack" style={{ marginTop: 12 }}>
                        <Button variant="brand" block onClick={advance}>
                            {t('التالي', 'Next')}
                        </Button>
                    </div>
                </Card>
            ) : null}
        </Screen>
    );
}
