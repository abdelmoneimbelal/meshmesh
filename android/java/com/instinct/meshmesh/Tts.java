package com.instinct.meshmesh;

import android.content.Context;
import android.content.Intent;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;

import org.json.JSONObject;

import java.util.Locale;

/**
 * Text to speech through the platform, not the browser.
 *
 * Android's WebView has no speechSynthesis, so the page cannot read text by
 * itself. This class owns one engine for the activity, reports honestly what it
 * can do (engine present, Arabic voice present, English voice present), and
 * queues each run in the language it is written in, so an English word inside an
 * Arabic sentence is not read with an Arabic voice.
 */
public class Tts {
    private final Context context;
    private TextToSpeech engine;
    private volatile boolean ready = false;
    private volatile boolean arabic = false;
    private volatile boolean english = false;

    public Tts(Context context) {
        this.context = context.getApplicationContext();
        engine = new TextToSpeech(this.context, new TextToSpeech.OnInitListener() {
            @Override
            public void onInit(int status) {
                if (status != TextToSpeech.SUCCESS) {
                    ready = false;
                    return;
                }
                arabic = engine.isLanguageAvailable(new Locale("ar", "EG")) >= TextToSpeech.LANG_AVAILABLE
                        || engine.isLanguageAvailable(new Locale("ar")) >= TextToSpeech.LANG_AVAILABLE;
                english = engine.isLanguageAvailable(Locale.US) >= TextToSpeech.LANG_AVAILABLE
                        || engine.isLanguageAvailable(Locale.UK) >= TextToSpeech.LANG_AVAILABLE;
                ready = true;
            }
        });
        engine.setOnUtteranceProgressListener(new UtteranceProgressListener() {
            @Override public void onStart(String id) { }
            @Override public void onDone(String id) { }
            @Override public void onError(String id) { }
        });
    }

    /** The page's view of the engine: what is installed, not what might be. */
    public String status() {
        JSONObject o = new JSONObject();
        try {
            o.put("engine", engine != null);
            o.put("ready", ready);
            o.put("arabic", arabic);
            o.put("english", english);
        } catch (Exception ignored) {
            // An empty object still parses; the page treats it as unavailable.
        }
        return o.toString();
    }

    /** Speak one run in its own language. Returns false when it cannot. */
    public boolean speak(String text, String language) {
        if (!ready || text == null || text.trim().isEmpty()) return false;
        Locale locale;
        if ("ar".equals(language)) {
            if (!arabic) return false;
            locale = new Locale("ar", "EG");
        } else {
            if (!english) return false;
            locale = Locale.US;
        }
        int set = engine.setLanguage(locale);
        if (set == TextToSpeech.LANG_MISSING_DATA || set == TextToSpeech.LANG_NOT_SUPPORTED) return false;
        engine.speak(text, TextToSpeech.QUEUE_ADD, null, "meshmesh-" + System.currentTimeMillis());
        return true;
    }

    public void stop() {
        if (engine != null) engine.stop();
    }

    public void shutdown() {
        if (engine != null) {
            engine.stop();
            engine.shutdown();
            engine = null;
        }
        ready = false;
    }

    /** The one action that fixes a missing voice: the system's own settings. */
    public void openSettings() {
        Intent intent = new Intent("com.android.settings.TTS_SETTINGS");
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        try {
            context.startActivity(intent);
        } catch (Exception e) {
            try {
                context.startActivity(new Intent(android.provider.Settings.ACTION_SETTINGS).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
            } catch (Exception ignored) {
                // Nothing else the app can open.
            }
        }
    }
}
