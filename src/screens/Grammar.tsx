/**
 * The grammar library: topics by level, each with its explanation, examples,
 * common mistakes and its own exercises, plus how much of each level has been
 * practised.
 */
import React, { useMemo, useState } from 'react';
import { CONTENT } from '../content';
import type { Cefr, Exercise, GrammarTopic } from '../content/types';
import { Button, Card, Chip, Dialog, Note, Screen } from '../ds/ui';
import { ExerciseRunner } from '../ds/exercise';
import { earnedNow } from '../rewards/celebrate';
import { t } from '../i18n';
import { dateKey } from '../store/srs';
import { levelProgress, loadGrammar, progressOf, recordPractice, saveGrammar } from '../store/grammar';
import type { GrammarState } from '../store/grammar';

type TopicWithExercises = { topic: GrammarTopic; exercises: Exercise[] };

const LEVELS: Cefr[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

function topicsFor(level: Cefr | 'all'): TopicWithExercises[] {
    const out: TopicWithExercises[] = [];
    for (const pkg of CONTENT.levels) {
        if (level !== 'all' && pkg.level !== level) continue;
        for (const topic of pkg.grammar) {
            const exercises = pkg.lessons.flatMap((l) => l.exercises).filter((e) => topic.practiceIds.includes(e.id));
            out.push({ topic, exercises });
        }
    }
    return out;
}

function Header(props: { kicker: string; title: string }) {
    return (
        <div>
            <p className="m-tiny">{props.kicker}</p>
            <h1 className="m-display">{props.title}</h1>
        </div>
    );
}

export function Grammar(props: { onBack: () => void }) {
    const [state, setState] = useState<GrammarState>(() => loadGrammar());
    const [level, setLevel] = useState<Cefr | 'all'>('all');
    const [open, setOpen] = useState<TopicWithExercises | null>(null);

    const topics = useMemo(() => topicsFor(level), [level]);
    const perLevel = useMemo(
        () =>
            LEVELS.map((l) => {
                const pkg = CONTENT.levels.find((p) => p.level === l);
                if (!pkg) return null;
                const ids = pkg.grammar.map((g) => g.id);
                return { level: l, ...levelProgress(state, ids) };
            }).filter((x): x is { level: Cefr; practised: number; total: number; correct: number; answered: number } => Boolean(x)),
        [state],
    );

    const apply = (next: GrammarState) => {
        setState(next);
        saveGrammar(next);
    };

    return (
        <Screen>
            <Header kicker={t('القواعد', 'Grammar')} title={t('مكتبة القواعد', 'Grammar library')} />

            <Card>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <button type="button" className="m-chip" aria-pressed={level === 'all'} onClick={() => setLevel('all')}>
                        {t('كل المستويات', 'All levels')}
                    </button>
                    {perLevel.map((p) => (
                        <button key={p.level} type="button" className="m-chip" aria-pressed={level === p.level} onClick={() => setLevel(p.level)}>
                            {p.level} · {p.practised}/{p.total}
                        </button>
                    ))}
                </div>
                <p className="m-small" style={{ marginTop: 10 }}>
                    {t(
                        'الرقم جنب المستوى: كام موضوع اتتمرن عليه من إجمالي مواضيعه.',
                        'The number beside a level: how many of its topics have been practised.',
                    )}
                </p>
            </Card>

            <Card>
                <div className="m-stack">
                    {topics.map(({ topic, exercises }) => {
                        const p = progressOf(state, topic.id);
                        return (
                            <button
                                key={topic.id}
                                type="button"
                                className="m-option"
                                onClick={() => setOpen({ topic, exercises })}
                                aria-label={t(topic.title.ar, topic.title.en)}
                            >
                                <span className="m-option-key" aria-hidden="true">{topic.level}</span>
                                <span className="m-grow" style={{ textAlign: 'start' }}>
                                    <span style={{ display: 'block', fontWeight: 700 }}>{t(topic.title.ar, topic.title.en)}</span>
                                    <span className="m-small">
                                        {exercises.length} {t('تمرين', 'exercises')}
                                        {p ? ` · ${t('آخر نتيجة', 'last')} ${p.correct}/${p.total}` : ''}
                                    </span>
                                </span>
                            </button>
                        );
                    })}
                </div>
            </Card>

            <Dialog open={Boolean(open)} title={open ? t(open.topic.title.ar, open.topic.title.en) : ''} onClose={() => setOpen(null)}>
                {open ? (
                    <div className="m-stack">
                        <p className="m-tiny">{t('الشرح', 'Explanation')}</p>
                        {open.topic.explanation.ar.map((para, i) => (
                            <p key={i} className="m-body">{t(para, open.topic.explanation.en[i] || para)}</p>
                        ))}
                        <p className="m-tiny" style={{ marginTop: 6 }}>{t('أمثلة', 'Examples')}</p>
                        {open.topic.examples.map((ex, i) => (
                            <p key={i} className="m-body" dir="ltr" style={{ textAlign: 'start' }}>{ex}</p>
                        ))}
                        <p className="m-tiny" style={{ marginTop: 6 }}>{t('أخطاء شائعة', 'Common mistakes')}</p>
                        {open.topic.commonMistakes.map((m, i) => (
                            <div key={i} className="m-stack" style={{ marginBottom: 6 }}>
                                <p className="m-small" dir="ltr" style={{ textAlign: 'start', textDecoration: 'line-through' }}>{m.wrong}</p>
                                <p className="m-body" dir="ltr" style={{ textAlign: 'start', fontWeight: 700 }}>{m.right}</p>
                                <p className="m-small">{t(m.why.ar, m.why.en)}</p>
                            </div>
                        ))}
                        <p className="m-tiny" style={{ marginTop: 6 }}>{t('تمارين', 'Exercises')}</p>
                        <ExerciseRunner
                            exercises={open.exercises}
                            onFinish={(correct, total) => {
                                apply(recordPractice(state, open.topic.id, correct, total, dateKey(new Date())));
                                earnedNow('grammar', open.topic.id);
                            }}
                        />
                        <Note>
                            {t('التصحيح كله محلي من غير نت. النتيجة بتتحفظ على الجهاز.', 'Checking is entirely offline. The result is stored on the device.')}
                        </Note>
                        <Button block variant="quiet" onClick={() => setOpen(null)}>{t('اقفل', 'Close')}</Button>
                    </div>
                ) : null}
            </Dialog>

            <Button block variant="quiet" onClick={props.onBack}>{t('رجوع للتدريب', 'Back to practice')}</Button>
        </Screen>
    );
}
