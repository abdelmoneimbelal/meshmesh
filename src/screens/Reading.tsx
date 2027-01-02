/**
 * The reading module: original passages by level, with vocabulary support,
 * comprehension questions and a recorded result.
 *
 * Passages are English only and render as their own left-to-right blocks; the
 * Arabic glosses and explanations render right-to-left. Nothing mixes directions
 * inside one paragraph.
 */
import React, { useMemo, useState } from 'react';
import { PASSAGES } from '../content/readings';
import type { Passage } from '../content/readings';
import type { Cefr } from '../content/types';
import { Button, Card, Chip, Note, Screen } from '../ds/ui';
import { SpeakButton } from '../ds/speak';
import { t } from '../i18n';
import { lastReading, loadPractice, recordReading, savePractice } from '../store/practice';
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

const LEVELS: Cefr[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

/** Wrap the glossed words in the paragraph so a learner can see them in place. */
function withHighlights(text: string, words: string[]): React.ReactNode[] {
    if (!words.length) return [text];
    const escaped = words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
    const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
    return parts.map((part, i) =>
        words.some((w) => w.toLowerCase() === part.toLowerCase()) ? (
            <mark key={i} style={{ background: 'var(--m-brand-soft)', color: 'var(--m-brand)', borderRadius: 4, padding: '0 2px' }}>{part}</mark>
        ) : (
            <React.Fragment key={i}>{part}</React.Fragment>
        ),
    );
}

export function Reading(props: { onBack: () => void }) {
    const [state, setState] = useState<PracticeState>(() => loadPractice());
    const [openId, setOpenId] = useState<string | null>(null);
    const [level, setLevel] = useState<Cefr | 'all'>('all');
    const [answers, setAnswers] = useState<number[]>([]);
    const [checked, setChecked] = useState(false);

    const passage = PASSAGES.find((p) => p.id === openId) || null;
    const list = useMemo(() => (level === 'all' ? PASSAGES : PASSAGES.filter((p) => p.level === level)), [level]);

    const apply = (next: PracticeState) => {
        setState(next);
        savePractice(next);
    };

    const open = (p: Passage) => {
        setOpenId(p.id);
        setAnswers(new Array(p.questions.length).fill(-1));
        setChecked(false);
    };

    if (passage) {
        const correct = passage.questions.reduce((n, q, i) => (answers[i] === q.answer ? n + 1 : n), 0);
        const allAnswered = answers.every((a) => a >= 0);
        return (
            <Screen>
                <Header kicker={t(passage.topic.ar, passage.topic.en)} title={t(passage.title.ar, passage.title.en)} />
                <Card>
                    <div className="m-spread" style={{ marginBottom: 8 }}>
                        <div style={{ display: 'flex', gap: 6 }}>
                            <Chip brand>{passage.level}</Chip>
                            <Chip>{passage.minutes} {t('دقايق قراية', 'min read')}</Chip>
                        </div>
                    </div>
                    <p className="m-tiny">{t('أهداف القراية', 'Reading objectives')}</p>
                    {passage.objectives.map((o, i) => (
                        <p key={i} className="m-small">· {t(o.ar, o.en)}</p>
                    ))}
                </Card>

                <Card>
                    <div className="m-spread" style={{ marginBottom: 8 }}>
                        <p className="m-tiny">{t('النص كامل', 'The whole passage')}</p>
                        <SpeakButton text={passage.paragraphs.join(' ')} />
                    </div>
                    {passage.paragraphs.map((para, i) => (
                        <p
                            key={i}
                            dir="ltr"
                            lang="en"
                            style={{ textAlign: 'start', lineHeight: 1.75, marginBottom: 14, fontSize: 16 }}
                        >
                            {withHighlights(para, passage.vocabulary.map((v) => v.word))}
                        </p>
                    ))}
                </Card>

                <Card>
                    <p className="m-tiny">{t('كلمات النص', 'Words in this passage')}</p>
                    {passage.vocabulary.map((v) => (
                        <div key={v.word} className="m-spread" style={{ padding: '6px 0', borderBottom: '1px solid var(--m-line)' }}>
                            <span className="m-body" dir="ltr" lang="en">{v.word}</span>
                            <span className="m-small" dir="rtl" lang="ar">{v.meaning.ar}</span>
                        </div>
                    ))}
                </Card>

                <Card>
                    <p className="m-tiny">{t('أسئلة الفهم', 'Comprehension questions')}</p>
                    {passage.questions.map((q, qi) => (
                        <div key={q.id} style={{ marginBottom: 14 }}>
                            <p className="m-body" dir="ltr" lang="en" style={{ textAlign: 'start', fontWeight: 700 }}>{qi + 1}. {q.prompt}</p>
                            <div className="m-stack" style={{ marginTop: 6 }}>
                                {q.options.map((opt, oi) => {
                                    const picked = answers[qi] === oi;
                                    const isRight = checked && oi === q.answer;
                                    const isWrong = checked && picked && oi !== q.answer;
                                    return (
                                        <button
                                            key={oi}
                                            type="button"
                                            className="m-option"
                                            aria-pressed={picked}
                                            disabled={checked}
                                            onClick={() => setAnswers(answers.map((a, i) => (i === qi ? oi : a)))}
                                        >
                                            <span className="m-option-key" aria-hidden="true">{isRight ? '✓' : isWrong ? '✕' : ''}</span>
                                            <span dir="ltr" lang="en" style={{ textAlign: 'start' }}>{opt}</span>
                                        </button>
                                    );
                                })}
                            </div>
                            {checked ? <p className="m-small" style={{ marginTop: 4 }}>{t(q.explanation.ar, q.explanation.en)}</p> : null}
                        </div>
                    ))}
                    <div className="m-stack" style={{ marginTop: 8 }}>
                        {checked ? (
                            <Chip brand>{t(`${correct} من ${passage.questions.length}`, `${correct} of ${passage.questions.length}`)}</Chip>
                        ) : (
                            <Button
                                variant="brand"
                                block
                                disabled={!allAnswered}
                                onClick={() => {
                                    setChecked(true);
                                    apply(recordReading(state, passage.id, answers, correct, passage.questions.length, new Date().toISOString()));
                                    earnedNow('reading', passage.id);
                                }}
                            >
                                {t('صحّح الإجابات', 'Check the answers')}
                            </Button>
                        )}
                        <Button block variant="quiet" onClick={() => setOpenId(null)}>{t('رجوع للنصوص', 'Back to the passages')}</Button>
                    </div>
                </Card>
            </Screen>
        );
    }

    return (
        <Screen>
            <Header kicker={t('القراءة', 'Reading')} title={t('مكتبة القراءة', 'Reading library')} />
            <Card>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <button type="button" className="m-chip" aria-pressed={level === 'all'} onClick={() => setLevel('all')}>
                        {t('كل المستويات', 'All levels')}
                    </button>
                    {LEVELS.map((l) => {
                        const n = PASSAGES.filter((p) => p.level === l).length;
                        if (!n) return null;
                        return (
                            <button key={l} type="button" className="m-chip" aria-pressed={level === l} onClick={() => setLevel(l)}>
                                {l} · {n}
                            </button>
                        );
                    })}
                </div>
                <p className="m-small" style={{ marginTop: 10 }}>
                    {t('كل النصوص مكتوبة للتطبيق ده، ومفيش نص منقول من مكان تاني.', 'Every passage was written for this app; none is copied from a published text.')}
                </p>
            </Card>

            <Card>
                <div className="m-stack">
                    {list.map((p) => {
                        const last = lastReading(state, p.id);
                        return (
                            <button key={p.id} type="button" className="m-option" onClick={() => open(p)} aria-label={t(p.title.ar, p.title.en)}>
                                <span className="m-option-key" aria-hidden="true">{p.level}</span>
                                <span className="m-grow" style={{ textAlign: 'start' }}>
                                    <span style={{ display: 'block', fontWeight: 700 }}>{t(p.title.ar, p.title.en)}</span>
                                    <span className="m-small">
                                        {t(p.topic.ar, p.topic.en)} · {p.minutes} {t('دقايق', 'min')} · {p.questions.length} {t('سؤال', 'questions')}
                                        {last ? ` · ${t('آخر نتيجة', 'last')} ${last.correct}/${last.total}` : ''}
                                    </span>
                                </span>
                            </button>
                        );
                    })}
                </div>
            </Card>

            <Note>
                {t('النصوص إنجليزي في بلوكات منفصلة، والمعاني عربي في بلوكات تانية، عشان القراية تفضل مرتاحة في الاتجاهين.', 'Passages are English in their own blocks and the meanings are Arabic in theirs, so reading stays comfortable in both directions.')}
            </Note>
            <Button block variant="quiet" onClick={props.onBack}>{t('رجوع للتدريب', 'Back to practice')}</Button>
        </Screen>
    );
}
