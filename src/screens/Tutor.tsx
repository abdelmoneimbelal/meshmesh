/**
 * Conversation practice.
 *
 * The screen talks to a provider, not to a model. The only provider that ships is
 * the written-scenario one, and the screen says so at the top in plain words:
 * this is structured conversation practice, not AI. Feedback comes from the
 * step's own rules, and nothing is said about a dimension the step does not check.
 */
import React, { useMemo, useState } from 'react';
import { Button, Card, Chip, Dialog, Note, Screen } from '../ds/ui';
import { t } from '../i18n';
import { ACTIVE_PROVIDER, PROVIDERS } from '../tutor/providers';
import { evaluate, hintFor, isComplete, summaryOf } from '../tutor/engine';
import { earnedNow } from '../rewards/celebrate';
import type { Scenario, Turn } from '../tutor/types';
import {
    addTurns,
    completedSessions,
    deleteAll,
    deleteSession,
    history,
    loadTutor,
    openSession,
    restart,
    saveTutor,
    startSession,
} from '../store/tutor';
import type { Session, TutorState } from '../store/tutor';

function Header(props: { kicker: string; title: string }) {
    return (
        <div>
            <p className="m-tiny">{props.kicker}</p>
            <h1 className="m-display">{props.title}</h1>
        </div>
    );
}

export function Tutor(props: { level: string; onBack: () => void }) {
    const scenarios = ACTIVE_PROVIDER.scenarios();
    const [state, setState] = useState<TutorState>(() => loadTutor());
    const [openId, setOpenId] = useState<string | null>(null);
    const [session, setSession] = useState<Session | null>(null);
    const [answer, setAnswer] = useState('');
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [confirmDelete, setConfirmDelete] = useState(false);

    const scenario = scenarios.find((s) => s.id === openId) || null;
    const apply = (next: TutorState) => {
        setState(next);
        saveTutor(next);
    };

    const begin = (target: Scenario) => {
        const existing = openSession(state, target.id);
        if (existing) {
            setSession(existing);
            setOpenId(target.id);
            return;
        }
        const started = startSession(state, target.id, new Date().toISOString());
        apply(started.state);
        setSession(started.session);
        setOpenId(target.id);
    };

    const step = scenario && session ? scenario.steps[session.answered] || null : null;

    const send = () => {
        if (!scenario || !session || !step || !answer.trim()) return;
        const now = new Date().toISOString();
        const feedback = evaluate(step, answer);
        const turns: Turn[] = [
            { role: 'learner', text: answer.trim(), at: now, stepId: step.id, feedback },
        ];
        const answered = session.answered + 1;
        const complete = isComplete(scenario, answered);
        if (!complete) {
            const nextStep = scenario.steps[answered];
            if (nextStep) turns.push({ role: 'character', text: nextStep.character, at: now, stepId: nextStep.id });
        }
        const nextState = addTurns(state, session.id, turns, answered, now, complete);
        if (complete) earnedNow('conversation', scenario.id);
        apply(nextState);
        const updated = nextState.sessions.find((s) => s.id === session.id) || null;
        setSession(updated);
        setAnswer('');
        setShowSuggestions(false);
    };

    const restartScenario = () => {
        if (!scenario) return;
        const next = restart(state, scenario.id, new Date().toISOString());
        apply(next.state);
        setSession(next.session);
        setAnswer('');
        setShowSuggestions(false);
    };

    const closeScenario = () => {
        setOpenId(null);
        setSession(null);
        setAnswer('');
        setShowSuggestions(false);
    };

    const levelOf = (s: Scenario) => s.level;
    const filtered = useMemo(
        () => (props.level && scenarios.some((s) => s.level === props.level) ? scenarios : scenarios),
        [props.level, scenarios],
    );

    if (scenario && session) {
        const complete = isComplete(scenario, session.answered);
        const summary = summaryOf(session.turns);
        return (
            <Screen>
                <Header kicker={t('محادثة', 'Conversation')} title={t(scenario.title.ar, scenario.title.en)} />
                <Card>
                    <div className="m-spread" style={{ marginBottom: 8 }}>
                        <div>
                            <h3 className="m-head">{scenario.character.name}</h3>
                            <p className="m-small">{t(scenario.character.role.ar, scenario.character.role.en)}</p>
                        </div>
                        <div style={{ display: 'flex', gap: 6 }}>
                            <Chip brand>{scenario.level}</Chip>
                            <Chip>{t(`${session.answered}/${scenario.steps.length}`, `${session.answered}/${scenario.steps.length}`)}</Chip>
                        </div>
                    </div>
                    <p className="m-small">{t(scenario.objective.ar, scenario.objective.en)}</p>
                    <Note>
                        {t(
                            'ده حوار مُعد مسبقًا، مش ذكاء اصطناعي. الردود مكتوبة، والتقييم بقواعد مكتوبة في كل خطوة.',
                            'This is structured conversation practice, not AI. The replies are written, and the checking follows rules written into each step.',
                        )}
                    </Note>
                </Card>

                <Card>
                    <div className="m-stack">
                        <p className="m-body" dir="ltr" style={{ textAlign: 'start', fontWeight: 700 }}>
                            {scenario.character.name}: {scenario.steps[0].character}
                        </p>
                        {session.turns.map((turn, i) => (
                            <div key={i}>
                                <p className="m-body" dir="ltr" style={{ textAlign: 'start', fontWeight: turn.role === 'character' ? 700 : 400 }}>
                                    {turn.role === 'character' ? `${scenario.character.name}: ` : `${t('إنت', 'You')}: `}
                                    {turn.text}
                                </p>
                                {turn.feedback ? (
                                    <div style={{ marginTop: 4, marginBottom: 8, padding: '8px 10px', border: '1px solid var(--m-line)', borderRadius: 12 }}>
                                        <p className="m-small" style={{ fontWeight: 700 }}>
                                            {t('اللي اتفحص', 'What was checked')}: {Math.round(turn.feedback.score * 100)}%
                                        </p>
                                        {turn.feedback.matched.length ? (
                                            <p className="m-small">✓ {turn.feedback.matched.join(' · ')}</p>
                                        ) : null}
                                        {turn.feedback.missing.length ? (
                                            <p className="m-small">✕ {turn.feedback.missing.join(' · ')}</p>
                                        ) : null}
                                        {turn.feedback.notes.map((n, j) => (
                                            <p key={j} className="m-small">{t(n.ar, n.en)}</p>
                                        ))}
                                    </div>
                                ) : null}
                            </div>
                        ))}
                    </div>
                </Card>

                {complete ? (
                    <Card hero>
                        <h3 className="m-head">{t('خلصت الحوار', 'Conversation finished')}</h3>
                        <p className="m-body">{t(scenario.closing.ar, scenario.closing.en)}</p>
                        <p className="m-small" style={{ marginTop: 8 }}>
                            {t(
                                `${summary.turns} رد منك، ${summary.matched} حركة صح، ${summary.missed} ناقصة.`,
                                `${summary.turns} answers from you, ${summary.matched} moves found, ${summary.missed} missing.`,
                            )}
                        </p>
                        <div className="m-stack" style={{ marginTop: 12 }}>
                            <Button variant="brand" block onClick={restartScenario}>{t('ابدأ الحوار تاني', 'Restart the conversation')}</Button>
                            <Button block variant="quiet" onClick={closeScenario}>{t('رجوع للسيناريوهات', 'Back to the scenarios')}</Button>
                        </div>
                    </Card>
                ) : (
                    <Card>
                        <p className="m-small" style={{ marginBottom: 6 }}>{step ? t(step.task.ar, step.task.en) : ''}</p>
                        <input
                            className="m-input"
                            dir="ltr"
                            value={answer}
                            onChange={(e) => setAnswer(e.target.value)}
                            placeholder={t('اكتب ردك بالإنجليزي', 'Write your answer in English')}
                            aria-label={t('ردك', 'Your answer')}
                        />
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 10 }}>
                            <Button variant="brand" onClick={send} disabled={!answer.trim()}>{t('أرسل', 'Send')}</Button>
                            <Button variant="quiet" onClick={() => setShowSuggestions(!showSuggestions)}>
                                {t('اقتراحات', 'Suggestions')}
                            </Button>
                        </div>
                        {showSuggestions && step ? (
                            <div style={{ marginTop: 10 }}>
                                <p className="m-small">{t(hintFor(step).ar, hintFor(step).en)}</p>
                                {step.suggestions.map((s, i) => (
                                    <p key={i} className="m-body" dir="ltr" style={{ textAlign: 'start' }}>· {s}</p>
                                ))}
                                <p className="m-small">
                                    {t('الاقتراحات أمثلة، مش الإجابة الوحيدة.', 'Suggestions are examples, not the only answer.')}
                                </p>
                            </div>
                        ) : null}
                    </Card>
                )}
                <Button block variant="quiet" onClick={closeScenario}>{t('اقفل', 'Close')}</Button>
            </Screen>
        );
    }

    const done = completedSessions(state);
    const recent = history(state).slice(0, 5);

    return (
        <Screen>
            <Header kicker={t('محادثة', 'Conversation')} title={t('تدريب المحادثة', 'Conversation practice')} />

            <Card>
                <div className="m-spread" style={{ marginBottom: 8 }}>
                    <h3 className="m-head">{t('إيه اللي شغال هنا', 'What is running here')}</h3>
                    <Chip brand={ACTIVE_PROVIDER.info.available}>{t('شغال', 'running')}</Chip>
                </div>
                <p className="m-body">{t(ACTIVE_PROVIDER.info.reason.ar, ACTIVE_PROVIDER.info.reason.en)}</p>
                <p className="m-small" style={{ marginTop: 8 }}>{t('الموفّرين المتاحين', 'Providers')}</p>
                {PROVIDERS.map((p) => (
                    <div key={p.kind} className="m-spread" style={{ padding: '6px 0', borderBottom: '1px solid var(--m-line)' }}>
                        <span className="m-small">{t(p.label.ar, p.label.en)}</span>
                        <Chip brand={p.available}>{p.available ? t('متاح', 'available') : t('مش مبني', 'not built')}</Chip>
                    </div>
                ))}
                <p className="m-small" style={{ marginTop: 8 }}>
                    {t('مفيش نت، مفيش مفتاح، ومفيش موديل. الحوار مكتوب.', 'No network, no key, no model. The conversation is written.')}
                </p>
            </Card>

            <Card>
                <div className="m-spread" style={{ marginBottom: 8 }}>
                    <h3 className="m-head">{t('السيناريوهات', 'Scenarios')}</h3>
                    <Chip>{scenarios.length}</Chip>
                </div>
                <div className="m-stack">
                    {filtered.map((s) => {
                        const finished = done.some((d) => d.scenarioId === s.id);
                        const open = openSession(state, s.id);
                        return (
                            <button key={s.id} type="button" className="m-option" onClick={() => begin(s)} aria-label={t(s.title.ar, s.title.en)}>
                                <span className="m-option-key" aria-hidden="true">{levelOf(s)}</span>
                                <span className="m-grow" style={{ textAlign: 'start' }}>
                                    <span style={{ display: 'block', fontWeight: 700 }}>{t(s.title.ar, s.title.en)}</span>
                                    <span className="m-small">
                                        {t(s.topic.ar, s.topic.en)} · {s.steps.length} {t('خطوات', 'steps')}
                                        {open ? ` · ${t('مكمل', 'in progress')}` : finished ? ` · ${t('خلصته', 'done')}` : ''}
                                    </span>
                                </span>
                            </button>
                        );
                    })}
                </div>
            </Card>

            <Card>
                <div className="m-spread" style={{ marginBottom: 8 }}>
                    <h3 className="m-head">{t('السجل', 'History')}</h3>
                    <Chip>{state.sessions.length}</Chip>
                </div>
                {recent.length ? (
                    recent.map((s) => {
                        const sc = scenarios.find((x) => x.id === s.scenarioId);
                        return (
                            <div key={s.id} className="m-spread" style={{ padding: '6px 0', borderBottom: '1px solid var(--m-line)' }}>
                                <span className="m-small">{sc ? t(sc.title.ar, sc.title.en) : s.scenarioId} · {s.answered}</span>
                                <div style={{ display: 'flex', gap: 4 }}>
                                    {s.completedAt ? <Chip brand>{t('خلص', 'done')}</Chip> : <Chip>{t('مفتوح', 'open')}</Chip>}
                                    <button type="button" className="m-chip" onClick={() => apply(deleteSession(state, s.id))}>
                                        {t('امسح', 'Delete')}
                                    </button>
                                </div>
                            </div>
                        );
                    })
                ) : (
                    <p className="m-small">{t('مفيش حوارات لسه.', 'No conversations yet.')}</p>
                )}
                <div className="m-stack" style={{ marginTop: 10 }}>
                    <Button block variant="quiet" onClick={() => setConfirmDelete(true)}>{t('امسح السجل كله', 'Delete all history')}</Button>
                </div>
            </Card>

            <Dialog open={confirmDelete} title={t('مسح السجل', 'Delete history')} onClose={() => setConfirmDelete(false)}>
                <p className="m-body">
                    {t('هيتشال كل حوار محفوظ على الجهاز. مفيش نسخة تانية في أي مكان.', 'Every conversation stored on the device will be removed. There is no other copy anywhere.')}
                </p>
                <div className="m-stack" style={{ marginTop: 12 }}>
                    <Button
                        variant="brand"
                        block
                        onClick={() => {
                            setState(deleteAll());
                            setConfirmDelete(false);
                            closeScenario();
                        }}
                    >
                        {t('امسح', 'Delete')}
                    </Button>
                    <Button block variant="quiet" onClick={() => setConfirmDelete(false)}>{t('إلغاء', 'Cancel')}</Button>
                </div>
            </Dialog>

            <Button block variant="quiet" onClick={props.onBack}>{t('رجوع للتدريب', 'Back to practice')}</Button>
        </Screen>
    );
}
