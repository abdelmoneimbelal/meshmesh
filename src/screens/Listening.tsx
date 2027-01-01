/**
 * The listening library: every clip that ships, its level, its questions and its
 * transcript. Playback is entirely local; nothing is streamed.
 */
import React, { useMemo, useState } from 'react';
import { CONTENT } from '../content';
import { AUDIO_ASSETS } from '../content/audio-assets';
import type { AudioAsset } from '../content/audio-assets';
import type { Cefr, Exercise } from '../content/types';
import { Button, Card, Chip, Note, Screen } from '../ds/ui';
import { Player } from '../ds/player';
import { ExerciseRunner } from '../ds/exercise';
import { earnedNow } from '../rewards/celebrate';
import { t } from '../i18n';

const LEVELS: Cefr[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

function Header(props: { kicker: string; title: string }) {
    return (
        <div>
            <p className="m-tiny">{props.kicker}</p>
            <h1 className="m-display">{props.title}</h1>
        </div>
    );
}

function questionsFor(asset: AudioAsset): Exercise[] {
    const out: Exercise[] = [];
    for (const pkg of CONTENT.levels) {
        for (const lesson of pkg.lessons) {
            for (const e of lesson.exercises) {
                if (e.kind === 'listen' && e.audioId === asset.id) out.push(e);
            }
        }
    }
    return out;
}

function clock(ms: number): string {
    const total = Math.round(ms / 1000);
    return `${Math.floor(total / 60)}:${`${total % 60}`.padStart(2, '0')}`;
}

export function Listening(props: { onBack: () => void }) {
    const [level, setLevel] = useState<Cefr | 'all'>('all');
    const [openId, setOpenId] = useState<string | null>(null);

    const assets = useMemo(() => (level === 'all' ? AUDIO_ASSETS : AUDIO_ASSETS.filter((a) => a.level === level)), [level]);
    const open = assets.find((a) => a.id === openId) || null;

    return (
        <Screen>
            <Header kicker={t('الاستماع', 'Listening')} title={t('مكتبة الاستماع', 'Listening library')} />

            <Card>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <button type="button" className="m-chip" aria-pressed={level === 'all'} onClick={() => setLevel('all')}>
                        {t('كل المستويات', 'All levels')}
                    </button>
                    {LEVELS.map((l) => {
                        const n = AUDIO_ASSETS.filter((a) => a.level === l).length;
                        if (!n) return null;
                        return (
                            <button key={l} type="button" className="m-chip" aria-pressed={level === l} onClick={() => setLevel(l)}>
                                {l} · {n}
                            </button>
                        );
                    })}
                </div>
                <p className="m-small" style={{ marginTop: 10 }}>
                    {t(
                        `${AUDIO_ASSETS.length} تسجيل جوه التطبيق، كلهم شغالين من غير نت.`,
                        `${AUDIO_ASSETS.length} clips inside the app, all of them offline.`,
                    )}
                </p>
            </Card>

            {open ? (
                <Card hero>
                    <div className="m-spread" style={{ marginBottom: 8 }}>
                        <h3 className="m-head">{open.id}</h3>
                        <Chip brand>{open.level}</Chip>
                    </div>
                    <Player src={`audio/${open.id}.wav`} label={`${open.level} · ${clock(open.durationMs)}`} transcript={open.transcript} />
                    <p className="m-tiny" style={{ marginTop: 10 }}>{t('الأسئلة', 'Questions')}</p>
                    <ExerciseRunner exercises={questionsFor(open)} onFinish={() => earnedNow('listening', open.id)} />
                    <Button block variant="quiet" onClick={() => setOpenId(null)}>{t('اقفل', 'Close')}</Button>
                </Card>
            ) : null}

            <Card>
                <div className="m-stack">
                    {assets.map((a) => (
                        <button key={a.id} type="button" className="m-option" onClick={() => setOpenId(a.id)} aria-label={a.id}>
                            <span className="m-option-key" aria-hidden="true">{a.level}</span>
                            <span className="m-grow" style={{ textAlign: 'start' }}>
                                <span style={{ display: 'block', fontWeight: 700 }} dir="ltr">{a.id}</span>
                                <span className="m-small">
                                    {clock(a.durationMs)} · {a.questions} {t('سؤال', 'questions')}
                                </span>
                            </span>
                        </button>
                    ))}
                </div>
            </Card>

            <Note>
                {t(
                    'كل تسجيل ليه نص مكتوب تقدر تفتحه، وسرعة التشغيل ٠٫٧٥ و١ و١٫٢٥. مفيش أي صوت بيتنزّل من النت.',
                    'Every clip has a transcript you can open, and playback runs at 0.75, 1 and 1.25. No audio is downloaded from the internet.',
                )}
            </Note>
            <Button block variant="quiet" onClick={props.onBack}>{t('رجوع للتدريب', 'Back to practice')}</Button>
        </Screen>
    );
}
