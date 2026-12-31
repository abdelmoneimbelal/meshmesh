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
    /** A short reason, in plain words, shown to the learner. */
    detail: string;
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
        detail: env.audio ? 'clips play from inside the app' : 'this webview cannot play audio',
    });

    if (!canRecord) {
        out.push({ key: 'recording', state: 'unsupported', detail: 'the microphone is not exposed to this webview' });
    } else if (!secure) {
        out.push({ key: 'recording', state: 'blocked', detail: 'the app runs from a local file, which the system does not treat as secure for the microphone' });
    } else {
        out.push({ key: 'recording', state: 'available', detail: 'the microphone can be requested when you press record' });
    }

    out.push({
        key: 'tts',
        state: env.speechSynthesis ? 'available' : 'unsupported',
        detail: env.speechSynthesis ? 'the system can read text aloud, voice by voice' : 'no text to speech in this webview',
    });

    out.push({
        key: 'recognition',
        state: env.speechRecognition ? 'available' : 'unsupported',
        detail: env.speechRecognition
            ? 'the system offers speech recognition'
            : 'no speech recognition here, so the app cannot check what you said',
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
    return list.find((c) => c.key === key) || { key, state: 'unsupported', detail: 'not probed' };
}
