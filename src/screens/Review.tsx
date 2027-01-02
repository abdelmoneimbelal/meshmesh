/**
 * The daily review: what is due today, what is coming, what was done today and
 * what is hard. One word at a time, four meanings, then a rating that the SM-2
 * scheduler uses to decide when the word comes back.
 *
 * The app does not score the learner. It records the rating and schedules.
 */
import React, { useMemo, useState } from 'react';
import { CONTENT } from '../content';
import type { Cefr, VocabularyEntry } from '../content/types';
import { Button, Card, Chip, Note, Screen } from '../ds/ui';
import { PronButton } from '../ds/pron';
import { earnedNow } from '../rewards/celebrate';
import { t } from '../i18n';
import {
    completedOn,
    counts,
    dateKey,
    daysBetween,
    difficultItems,
    dueItems,
    ensureItem,
    loadSrs,
    review,
    saveSrs,
    upcoming,
} from '../store/srs';
import type { Item, Rating, SrsState } from '../store/srs';

const ALL_WORDS: VocabularyEntry[] = CONTENT.levels.flatMap((p) => p.vocabulary);
const BY_ID = new Map(ALL_WORDS.map((w) => [w.id, w]));

function Header(props: { kicker: string; title: string }) {
    return (
        <div>
            <p className="m-tiny">{props.kicker}</p>
            <h1 className="m-display">{props.title}</h1>
        </div>
    );
}

/** A short, human label for the soonest future review. */
function nextLabel(state: SrsState, today: string): string {
    const future = state.items.map((i) => i.nextReview).filter((d) => d > today).sort();
    if (!future.length) return t('مش قريب', 'not soon');
    const days = daysBetween(today, future[0]);
    if (days <= 1) return t('بكرة', 'tomorrow');
    if (days <= 7) return t(`بعد ${days} يوم`, `in ${days} days`);
    return future[0];
}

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

type Scope = 'due' | 'saved' | 'difficult';

function sessionIds(state: SrsState, scope: Scope, today: string, limit = 10): string[] {
    if (scope === 'saved') return state.items.filter((i) => i.saved).slice(0, limit).map((i) => i.id);
    if (scope === 'difficult') return difficultItems(state).slice(0, limit).map((i) => i.id);
    const due = dueItems(state, today).map((i) => i.id);
    if (due.length) return due.slice(0, limit);
    // Nothing due: keep the habit alive with the words nearest to their date.
    return upcoming(state, today, 7).slice(0, limit).map((i) => i.id);
}

export function Review(props: { level: Cefr; onBack: () => void }) {
    const today = dateKey(new Date());
    const [state, setState] = useState<SrsState>(() => loadSrs(today));
    const [scope, setScope] = useState<Scope>('due');
    const [session, setSession] = useState<string[] | null>(null);
    const [index, setIndex] = useState(0);
    const [picked, setPicked] = useState<string | null>(null);
    const [rated, setRated] = useState<Rating | null>(null);

    const stats = counts(state, today);
    const word = session && session[index] ? BY_ID.get(session[index]) || null : null;
    const options = useMemo(() => (word ? optionsFor(word) : []), [word]);

    const start = (next: Scope) => {
        let working = state;
        let ids: string[];
        if (next === 'due') {
            ids = dueItems(working, today).map((i) => i.id);
            if (!ids.length) {
                // A new learner has nothing due yet, so the first session introduces
                // words from their own level, then the others.
                const known = new Set(working.items.map((i) => i.id));
                const fresh = ALL_WORDS.filter((w) => !known.has(w.id));
                const picks = [...fresh.filter((w) => w.level === props.level), ...fresh.filter((w) => w.level !== props.level)].slice(0, 10);
                for (const w of picks) working = ensureItem(working, w.id, today);
                ids = picks.map((w) => w.id);
                if (picks.length) apply(working);
            }
        } else {
            ids = sessionIds(working, next, today);
        }
        setScope(next);
        setSession(ids.slice(0, 10));
        setIndex(0);
        setPicked(null);
        setRated(null);
    };

    const apply = (next: SrsState) => {
        setState(next);
        saveSrs(next);
    };

    const rate = (rating: Rating) => {
        if (!word || rated) return;
        setRated(rating);
        const result = review(state, word.id, rating, today);
        apply(result.state);
        earnedNow('review', word.id);
    };

    const advance = () => {
        setPicked(null);
        setRated(null);
        setIndex((n) => n + 1);
    };

    if (!session) {
        const dueList = dueItems(state, today).slice(0, 8);
        const upList = upcoming(state, today, 7).slice(0, 8);
        const doneList = completedOn(state, today).slice(0, 8);
        const hardList = difficultItems(state).slice(0, 8);
        return (
            <Screen>
                <Header kicker={t('مراجعة', 'Review')} title={t('مراجعة النهاردة', 'Today’s review')} />

                <Card hero>
                    <div className="m-spread" style={{ marginBottom: 8 }}>
                        <h3 className="m-head">{t('المستحق النهاردة', 'Due today')}</h3>
                        <Chip brand>{stats.due}</Chip>
                    </div>
                    <p className="m-body">
                        {stats.due
                            ? t(`${stats.due} كلمة مستحقة. الجلسة 10 كلمات.`, `${stats.due} words are due. A session is ten words.`)
                            : t('مفيش مستحق النهاردة. تقدر تراجع المحفوظة أو الصعبة.', 'Nothing is due today. You can review your saved or difficult words.')}
                    </p>
                    <div className="m-stack" style={{ marginTop: 12 }}>
                        <Button variant="solid" block onClick={() => start('due')}>{t('ابدأ مراجعة المستحق', 'Start the due review')}</Button>
                        <Button block variant="quiet" onClick={() => start('saved')}>{t(`راجع المحفوظة (${stats.saved})`, `Review saved (${stats.saved})`)}</Button>
                        <Button block variant="quiet" onClick={() => start('difficult')}>{t(`راجع الصعبة (${stats.difficult})`, `Review difficult (${stats.difficult})`)}</Button>
                    </div>
                </Card>

                <Card>
                    <div className="m-spread" style={{ marginBottom: 8 }}>
                        <h3 className="m-head">{t('الجاي', 'Upcoming')}</h3>
                        <Chip>{stats.upcoming}</Chip>
                    </div>
                    {upList.length ? (
                        upList.map((i: Item) => (
                            <div key={i.id} className="m-spread" style={{ padding: '6px 0', borderBottom: '1px solid var(--m-line)' }}>
                                <span className="m-body" dir="ltr">{BY_ID.get(i.id)?.word || i.id}</span>
                                <span className="m-small">{i.nextReview}</span>
                            </div>
                        ))
                    ) : (
                        <p className="m-small">{t('مفيش كلمات في الأسبوع الجاي.', 'Nothing in the next week.')}</p>
                    )}
                </Card>

                <Card>
                    <div className="m-spread" style={{ marginBottom: 8 }}>
                        <h3 className="m-head">{t('خلصتها النهاردة', 'Done today')}</h3>
                        <Chip>{stats.completed}</Chip>
                    </div>
                    {doneList.length ? (
                        doneList.map((i: Item) => (
                            <div key={i.id} className="m-spread" style={{ padding: '6px 0', borderBottom: '1px solid var(--m-line)' }}>
                                <span className="m-body" dir="ltr">{BY_ID.get(i.id)?.word || i.id}</span>
                                <span className="m-small">{i.lastRating || ''} · {i.interval}{t(' يوم', 'd')}</span>
                            </div>
                        ))
                    ) : (
                        <p className="m-small">{t('لسه مفيش مراجعة النهاردة.', 'Nothing reviewed today yet.')}</p>
                    )}
                </Card>

                <Card>
                    <div className="m-spread" style={{ marginBottom: 8 }}>
                        <h3 className="m-head">{t('كلمات صعبة', 'Difficult words')}</h3>
                        <Chip>{stats.difficult}</Chip>
                    </div>
                    {hardList.length ? (
                        hardList.map((i: Item) => (
                            <div key={i.id} className="m-spread" style={{ padding: '6px 0', borderBottom: '1px solid var(--m-line)' }}>
                                <span className="m-body" dir="ltr">{BY_ID.get(i.id)?.word || i.id}</span>
                                <span className="m-small">{t(`غلط ${i.wrong}`, `missed ${i.wrong}`)}</span>
                            </div>
                        ))
                    ) : (
                        <p className="m-small">{t('مفيش كلمات صعبة لحد دلوقتي.', 'No word is marked difficult.')}</p>
                    )}
                </Card>

                <Note>
                    {t('الجدول SM-2، وكل حاجة محفوظة على الجهاز.', 'The schedule is SM-2, and everything is stored on the device.')}
                </Note>
                <Button block variant="quiet" onClick={props.onBack}>{t('رجوع للتدريب', 'Back to practice')}</Button>
            </Screen>
        );
    }

    if (!word) {
        return (
            <Screen>
                <Header kicker={t('مراجعة', 'Review')} title={t('خلصت الجلسة', 'Session finished')} />
                <Card hero>
                    <p className="m-body">
                        {t(
                            `باقي ${stats.due} كلمة مستحقة النهاردة، وأقرب موعد جاي ${nextLabel(state, today)}.`,
                            `${stats.due} words are still due today; the next date is ${nextLabel(state, today)}.`,
                        )}
                    </p>
                    <div className="m-stack" style={{ marginTop: 12 }}>
                        <Button variant="brand" block onClick={() => setSession(null)}>{t('شوف المراجعة', 'Back to the review')}</Button>
                    </div>
                </Card>
            </Screen>
        );
    }

    const answered = picked !== null;

    return (
        <Screen>
            <Header kicker={t('مراجعة', 'Review')} title={t('مراجعة الكلمات', 'Word review')} />
            <Card>
                <div className="m-spread" style={{ marginBottom: 10 }}>
                    <Chip>{t(`${index + 1} من ${session.length}`, `${index + 1} of ${session.length}`)}</Chip>
                    <Chip>{word.level}</Chip>
                </div>
                <p className="m-small" style={{ marginBottom: 6 }}>{t('إيه معنى الكلمة دي؟', 'What does this word mean?')}</p>
                <div className="m-spread" style={{ alignItems: 'center' }}>
                    <h1 className="m-display" dir="ltr" style={{ textAlign: 'start' }}>{word.word}</h1>
                    <PronButton id={word.id} />
                </div>
                {word.ipa ? <p className="m-small" dir="ltr" style={{ textAlign: 'start' }}>{word.ipa}</p> : null}
                <div className="m-stack" style={{ marginTop: 14 }}>
                    {options.map((opt) => {
                        const isRight = opt === word.meaning.ar;
                        const isPicked = opt === picked;
                        const mark = answered && isRight ? '✓' : answered && isPicked ? '✕' : '';
                        return (
                            <button key={opt} type="button" className="m-option" aria-pressed={isPicked} onClick={() => setPicked(opt)} disabled={answered}>
                                <span className="m-option-key" aria-hidden="true">{mark}</span>
                                <span style={{ textAlign: 'start' }}>{opt}</span>
                            </button>
                        );
                    })}
                </div>
            </Card>
            {answered ? (
                <Card>
                    <h3 className="m-head">{picked === word.meaning.ar ? t('صح', 'Right') : t('مش دقيق', 'Not quite')}</h3>
                    <p className="m-body" dir="ltr" style={{ textAlign: 'start' }}>{word.example}</p>
                    <p className="m-tiny" style={{ marginTop: 10 }}>{t('قد إيه كانت سهلة؟', 'How easy was that?')}</p>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 6 }}>
                        {(['again', 'hard', 'good', 'easy'] as Rating[]).map((r) => (
                            <button
                                key={r}
                                type="button"
                                className="m-chip"
                                aria-pressed={rated === r}
                                onClick={() => rate(r)}
                                disabled={Boolean(rated)}
                            >
                                {t(
                                    { again: 'تاني', hard: 'صعبة', good: 'تمام', easy: 'سهلة' }[r],
                                    { again: 'Again', hard: 'Hard', good: 'Good', easy: 'Easy' }[r],
                                )}
                            </button>
                        ))}
                    </div>
                    {rated ? (
                        <div className="m-stack" style={{ marginTop: 12 }}>
                            <p className="m-small">
                                {t(
                                    `هترجع ${nextLabel(state, today)}.`,
                                    `Comes back ${nextLabel(state, today)}.`,
                                )}
                            </p>
                            <Button variant="brand" block onClick={advance}>{t('التالي', 'Next')}</Button>
                        </div>
                    ) : null}
                </Card>
            ) : null}
        </Screen>
    );
}
