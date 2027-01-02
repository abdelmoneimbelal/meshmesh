/**
 * Speaking practice.
 *
 * The app can play a reference clip and it can, on some devices, record. It
 * cannot judge pronunciation: there is no offline scorer in this stack, and a
 * number invented by the app would be a lie. So the screen says what it can do,
 * offers listen-and-repeat with a checklist, and only shows a record button when
 * the probe found a microphone it can actually use.
 */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CONTENT } from '../content';
import type { VocabularyEntry } from '../content/types';
import { Button, Card, Chip, Note, Screen } from '../ds/ui';
import { Player } from '../ds/player';
import { loadSpeaking, recordAttempt, saveSpeaking } from '../store/speaking';
import { PronButton, hasPronunciation } from '../ds/pron';
import { t } from '../i18n';
import { probe, readEnv, stateOf } from '../sys/capabilities';
import type { Capability } from '../sys/capabilities';

const WORDS: VocabularyEntry[] = CONTENT.levels.flatMap((p) => p.vocabulary);

function Header(props: { kicker: string; title: string }) {
    return (
        <div>
            <p className="m-tiny">{props.kicker}</p>
            <h1 className="m-display">{props.title}</h1>
        </div>
    );
}

function stateLabel(state: Capability['state']): string {
    if (state === 'available') return t('متاح', 'available');
    if (state === 'blocked') return t('محتاج إذن أو سياق آمن', 'needs permission or a secure context');
    return t('مش متاح', 'not available');
}

export function Speaking(props: { level: string; onBack: () => void }) {
    const [caps] = useState<Capability[]>(() => probe(readEnv()));
    const [mode, setMode] = useState<'repeat' | 'read' | 'record'>('repeat');
    const [wordIndex, setWordIndex] = useState(0);
    const [recording, setRecording] = useState(false);
    const [clipUrl, setClipUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [practised, setPractised] = useState(0);
    const recorder = useRef<MediaRecorder | null>(null);
    const chunks = useRef<Blob[]>([]);
    const stream = useRef<MediaStream | null>(null);

    const words = useMemo(() => WORDS.filter((w) => hasPronunciation(w.id) && w.level === props.level), [props.level]);
    const list = words.length ? words : WORDS.filter((w) => hasPronunciation(w.id));
    const word = list[wordIndex % list.length];

    const recordingCap = stateOf(caps, 'recording');

    useEffect(() => {
        return () => {
            if (clipUrl) URL.revokeObjectURL(clipUrl);
            stream.current?.getTracks().forEach((track) => track.stop());
        };
    }, [clipUrl]);

    const startRecording = async () => {
        setError(null);
        try {
            const media = await navigator.mediaDevices.getUserMedia({ audio: true });
            stream.current = media;
            chunks.current = [];
            const rec = new MediaRecorder(media);
            rec.ondataavailable = (e) => {
                if (e.data.size) chunks.current.push(e.data);
            };
            rec.onstop = () => {
                const blob = new Blob(chunks.current, { type: chunks.current[0]?.type || 'audio/webm' });
                setClipUrl((old) => {
                    if (old) URL.revokeObjectURL(old);
                    return URL.createObjectURL(blob);
                });
                media.getTracks().forEach((track) => track.stop());
                stream.current = null;
            };
            recorder.current = rec;
            rec.start();
            setRecording(true);
        } catch {
            setError(t('النظام رفض الميكروفون. التطبيق مش هيحاول تاني غير لما تضغط الزرار.', 'The system refused the microphone. The app will not try again until you press the button.'));
            setRecording(false);
        }
    };

    const stopRecording = () => {
        recorder.current?.stop();
        recorder.current = null;
        setRecording(false);
    };

    const deleteRecording = () => {
        if (clipUrl) URL.revokeObjectURL(clipUrl);
        setClipUrl(null);
        chunks.current = [];
    };

    return (
        <Screen>
            <Header kicker={t('الكلام', 'Speaking')} title={t('تدريب الكلام', 'Speaking practice')} />

            <Card>
                <div className="m-spread" style={{ marginBottom: 8 }}>
                    <h3 className="m-head">{t('إمكانيات الجهاز', 'What this device can do')}</h3>
                    <Chip>{t('تم الفحص الآن', 'probed now')}</Chip>
                </div>
                {caps.map((c) => (
                    <div key={c.key} style={{ padding: '8px 0', borderBottom: '1px solid var(--m-line)' }}>
                        <div className="m-spread">
                            <span className="m-body" style={{ fontWeight: 700 }}>
                                {t(
                                    { playback: 'تشغيل الصوت', recording: 'التسجيل', tts: 'قراءة النص بصوت', recognition: 'التعرف على الكلام' }[c.key],
                                    { playback: 'Audio playback', recording: 'Recording', tts: 'Text to speech', recognition: 'Speech recognition' }[c.key],
                                )}
                            </span>
                            <Chip brand={c.state === 'available'}>{stateLabel(c.state)}</Chip>
                        </div>
                        <p className="m-small" style={{ marginTop: 4 }}>{t(c.detail.ar, c.detail.en)}</p>
                        {c.key === 'tts' ? (
                            <div className="m-row" style={{ marginTop: 8, gap: 8, flexWrap: 'wrap' }}>
                                {c.state === 'available' ? (
                                    <>
                                        <Button
                                            variant="quiet"
                                            onClick={() => {
                                                const status = ttsStatus();
                                                speak(t('أنا بتكلم عربي، وI learn English كل يوم.', 'I am reading this in English, and بعربية كمان.'), { english: Boolean(status?.english) });
                                            }}
                                        >
                                            {t('جرّب القراءة', 'Try it')}
                                        </Button>
                                        <Button variant="ghost" onClick={stopSpeaking}>{t('وقّف', 'Stop')}</Button>
                                    </>
                                ) : (
                                    <Button variant="quiet" onClick={openTtsSettings}>
                                        {t('افتح إعدادات النطق', 'Open speech settings')}
                                    </Button>
                                )}
                            </div>
                        ) : null}
                    </div>
                ))}
                <Note>
                    {t(
                        'التطبيق مش بيقيس نطقك. مفيش تقييم آلي للنطق في النسخة دي، ومش هنطلعلك رقم من عندنا. اللي بتعمله هنا: تسمع المرجع، تكرر، وتحكم على نفسك بقايمة قصيرة.',
                        'The app does not measure your pronunciation. There is no offline pronunciation scorer in this build, and it will not invent a score. What you do here: hear the reference, repeat it, and judge yourself against a short checklist.',
                    )}
                </Note>
            </Card>

            <Card>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <button type="button" className="m-chip" aria-pressed={mode === 'repeat'} onClick={() => setMode('repeat')}>{t('اسمع وكرر', 'Listen and repeat')}</button>
                    <button type="button" className="m-chip" aria-pressed={mode === 'read'} onClick={() => setMode('read')}>{t('اقرا بصوت عالي', 'Read aloud')}</button>
                    <button type="button" className="m-chip" aria-pressed={mode === 'record'} onClick={() => setMode('record')}>{t('سجّل نفسك', 'Record yourself')}</button>
                </div>
            </Card>

            {word ? (
                <Card>
                    <div className="m-spread" style={{ marginBottom: 8 }}>
                        <h3 className="m-head" dir="ltr">{word.word}</h3>
                        <PronButton id={word.id} />
                    </div>
                    <p className="m-small" dir="ltr" style={{ textAlign: 'start' }}>{word.meaning.ar} · {word.level}</p>
                    {mode === 'repeat' ? (
                        <>
                            <p className="m-body" dir="ltr" style={{ textAlign: 'start', marginTop: 8 }}>{word.example}</p>
                            <Player src={`audio/pron-${word.id}.m4a`} label={t('المرجع', 'The reference')} />
                            <p className="m-tiny" style={{ marginTop: 10 }}>{t('قايمة الحكم', 'Judge yourself')}</p>
                            <p className="m-small">· {t('الكلمة واضحة من أول مرة؟', 'Was the word clear the first time?')}</p>
                            <p className="m-small">· {t('الجملة مفهومة من غير ما تعيدها؟', 'Was the sentence understandable without repeating it?')}</p>
                            <p className="m-small">· {t('النغمة قريبة من المرجع؟', 'Was the rhythm close to the reference?')}</p>
                            <div className="m-stack" style={{ marginTop: 10 }}>
                                <Button
                                    variant="brand"
                                    block
                                    onClick={() => {
                                        const next = recordAttempt(loadSpeaking(), word.id, new Date());
                                        saveSpeaking(next);
                                        setPractised(next.attempts.filter((a) => a.ref === word.id).length);
                                        setWordIndex((n) => n + 1);
                                    }}
                                >
                                    {t('خلصت المحاولة', 'I practised this')}
                                </Button>
                                <Button variant="quiet" block onClick={() => setWordIndex((n) => n + 1)}>{t('كلمة تانية', 'Another word')}</Button>
                                <p className="m-tiny">
                                    {practised
                                        ? t(`سجلت ${practised} محاولة على الكلمة دي.`, `${practised} attempts recorded on this word.`)
                                        : t('التطبيق بيسجل إنك جربت، ومش بيسجل نتيجة.', 'The app records that you practised. It records no score.')}
                                </p>
                            </div>
                        </>
                    ) : null}
                    {mode === 'read' ? (
                        <>
                            <p className="m-body" dir="ltr" style={{ textAlign: 'start', marginTop: 8 }}>{word.example}</p>
                            <Player src={`audio/pron-${word.id}.m4a`} label={t('المرجع', 'The reference')} speeds={false} />
                            <p className="m-small" style={{ marginTop: 8 }}>
                                {t('اقرا الجملة بصوت عالي مرتين، وبعدين اسمع المرجع وقارن.', 'Read the sentence aloud twice, then play the reference and compare.')}
                            </p>
                            <Button variant="quiet" onClick={() => setWordIndex((n) => n + 1)}>{t('جملة تانية', 'Another sentence')}</Button>
                        </>
                    ) : null}
                    {mode === 'record' ? (
                        <>
                            <p className="m-body" style={{ marginTop: 8 }}>
                                {t(
                                    'لو التسجيل متاح، هنسجل في الذاكرة بس. مفيش رفع لأي مكان، ومفيش تسجيل بيتحفظ بعد ما تقفل الشاشة.',
                                    'If recording is available, it stays in memory. Nothing is uploaded, and nothing is kept once you leave the screen.',
                                )}
                            </p>
                            {recordingCap.state === 'available' ? (
                                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 8 }}>
                                    {recording ? (
                                        <Button variant="brand" onClick={stopRecording}>{t('وقّف التسجيل', 'Stop recording')}</Button>
                                    ) : (
                                        <Button variant="brand" onClick={startRecording}>{t('سجّل', 'Record')}</Button>
                                    )}
                                    {clipUrl ? (
                                        <>
                                            <Button variant="quiet" onClick={() => new Audio(clipUrl).play()}>{t('اسمع نفسك', 'Hear yourself')}</Button>
                                            <Button variant="ghost" onClick={deleteRecording}>{t('امسح التسجيل', 'Delete the recording')}</Button>
                                        </>
                                    ) : null}
                                </div>
                            ) : (
                                <div style={{ marginTop: 8 }}>
                                    <Chip>{stateLabel(recordingCap.state)}</Chip>
                                    <p className="m-small" style={{ marginTop: 6 }}>
                                        {t(
                                            'التسجيل جوه التطبيق مش متاح على الجهاز ده. البديل: سجّل بصوت الموبايل نفسه، واسمعه جانب المرجع. التطبيق مش هيقولك نطقك صح ولا غلط.',
                                            'Recording inside the app is not available on this device. The fallback: use the phone’s own recorder, then listen beside the reference. The app will not tell you whether your pronunciation is right.',
                                        )}
                                    </p>
                                </div>
                            )}
                            {error ? <p className="m-small" style={{ marginTop: 8 }}>{error}</p> : null}
                        </>
                    ) : null}
                </Card>
            ) : (
                <Card>
                    <p className="m-body">{t('مفيش كلمات بنطق في المستوى ده.', 'No word with a clip in this level.')}</p>
                </Card>
            )}

            <Note>
                {t(
                    'الميكروفون بيتطلب بس لما تضغط زرار التسجيل. مفيش أي تسجيل بيطلع من الجهاز، ومفيش تسجيل بيتحفظ.',
                    'The microphone is requested only when you press record. No recording leaves the device, and none is stored.',
                )}
            </Note>
            <Button block variant="quiet" onClick={props.onBack}>{t('رجوع للتدريب', 'Back to practice')}</Button>
        </Screen>
    );
}
