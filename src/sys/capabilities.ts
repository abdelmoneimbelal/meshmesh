/**
 * What this device and this build can actually do for speaking.
 *
 * The app ships inside a WebView that loads from file://, which is not a secure
 * context on Android, so microphone capture and speech recognition are usually
 * unavailable there. Rather than guess, the probe runs at runtime and the screen
 * reports what it found. Nothing here uploads anything: there is no network code
 * in the app at all.
 */
export type CapabilityState = 'available' | 'blocked' | 'unsupported';

export type Capability = {
    key: 'playback' | 'recording' | 'tts' | 'recognition';
    state: CapabilityState;
    /** A short reason, in plain words in both interface languages. */
    detail: { ar: string; en: string };
};

export type Env = {
    secureContext?: boolean;
    mediaDevices?: { getUserMedia?: unknown } | undefined;
    mediaRecorder?: unknown;
    speechSynthesis?: unknown;
    speechRecognition?: unknown;
    audio?: unknown;
};

export function probe(env: Env): Capability[] {
    const secure = env.secureContext === true;
    const canRecord = Boolean(env.mediaDevices && env.mediaDevices.getUserMedia && env.mediaRecorder);
    const out: Capability[] = [];

    out.push({
        key: 'playback',
        state: env.audio ? 'available' : 'unsupported',
        detail: env.audio
            ? { ar: 'التسجيلات بتشتغل من جوه التطبيق من غير نت.', en: 'Clips play from inside the app, offline.' }
            : { ar: 'النسخة دي من النظام مش بتشغل صوت.', en: 'This webview cannot play audio.' },
    });

    if (!canRecord) {
        out.push({
            key: 'recording',
            state: 'unsupported',
            detail: { ar: 'الميكروفون مش متعرض للتطبيق على الجهاز ده.', en: 'The microphone is not exposed to this webview.' },
        });
    } else if (!secure) {
        out.push({
            key: 'recording',
            state: 'blocked',
            detail: {
                ar: 'التطبيق شغال من ملف محلي، والنظام مش بيعتبره آمن للميكروفون.',
                en: 'The app runs from a local file, which the system does not treat as secure for the microphone.',
            },
        });
    } else {
        out.push({
            key: 'recording',
            state: 'available',
            detail: { ar: 'الميكروفون بيتطلب وقت ما تضغط تسجيل، مش قبل كده.', en: 'The microphone is requested when you press record, not before.' },
        });
    }

    out.push({
        key: 'tts',
        state: env.speechSynthesis ? 'available' : 'unsupported',
        detail: env.speechSynthesis
            ? { ar: 'النظام يقدر يقرا نص بصوت، حسب الأصوات المثبتة.', en: 'The system can read text aloud, depending on the installed voices.' }
            : { ar: 'مفيش قراءة صوتية للنص على الجهاز ده.', en: 'No text to speech in this webview.' },
    });

    out.push({
        key: 'recognition',
        state: env.speechRecognition ? 'available' : 'unsupported',
        detail: env.speechRecognition
            ? { ar: 'النظام فيه تعرف على الكلام، بس التطبيق مش بيستخدمه في تصحيح النطق.', en: 'The system offers speech recognition, but the app does not use it to score pronunciation.' }
            : { ar: 'مفيش تعرف على الكلام، فالتطبيق مش هيقدر يفحص اللي قلته.', en: 'No speech recognition here, so the app cannot check what you said.' },
    });

    return out;
}

export function readEnv(): Env {
    const w = window as unknown as Record<string, unknown>;
    const nav = w.navigator as Record<string, unknown> | undefined;
    return {
        secureContext: w.isSecureContext === true,
        mediaDevices: (nav?.mediaDevices as Env['mediaDevices']) || undefined,
        mediaRecorder: w.MediaRecorder,
        speechSynthesis: w.speechSynthesis,
        speechRecognition: w.SpeechRecognition || w.webkitSpeechRecognition,
        audio: w.Audio,
    };
}

export function stateOf(list: Capability[], key: Capability['key']): Capability {
    return list.find((c) => c.key === key) || { key, state: 'unsupported', detail: { ar: 'لسه ما اتفحصش', en: 'not probed' } };
}
