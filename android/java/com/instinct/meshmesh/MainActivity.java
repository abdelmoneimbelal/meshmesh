package com.instinct.meshmesh;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Build;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.util.Base64;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.widget.Toast;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.OutputStream;

import org.json.JSONObject;

/**
 * One activity, one WebView, no tricks: Meshmesh's UI ships inside the apk.
 *
 * Two things need the shell rather than the page: the file picker for restoring a
 * backup, and writing an exported backup to a file the learner chooses. Both use
 * the system document picker, so the app needs no storage permission at all.
 */
public class MainActivity extends Activity {
    private static final int PICK_BACKUP = 1001;
    private static final int SAVE_BACKUP = 1002;
    private static final int ASK_NOTIFICATIONS = 1003;

    private String pendingTitle = "";
    private String pendingBody = "";
    private int pendingHour = 19;
    private int pendingMinute = 30;

    private WebView web;
    private Tts tts;
    private long lastRootBack = 0L;
    private ValueCallback<Uri[]> fileCallback;
    private byte[] pendingSave;
    private String pendingSaveName;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setTextZoom(100);
        s.setMediaPlaybackRequiresUserGesture(false);
        web.setBackgroundColor(Color.TRANSPARENT);
        web.setWebViewClient(new WebViewClient());

        // Saving a backup: the page hands the bytes here, and the system picker
        // decides where they land. No storage permission is involved.
        web.addJavascriptInterface(new BackupBridge(), "MeshmeshFiles");
        web.addJavascriptInterface(new ReminderBridge(), "MeshmeshReminder");
        tts = new Tts(this);
        web.addJavascriptInterface(new TtsBridge(), "MeshmeshTts");

        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(final PermissionRequest request) {
                runOnUiThread(new Runnable() {
                    @Override
                    public void run() {
                        boolean wantsAudio = false;
                        for (String resource : request.getResources()) {
                            if (PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(resource)) wantsAudio = true;
                        }
                        if (wantsAudio) request.grant(new String[] { PermissionRequest.RESOURCE_AUDIO_CAPTURE });
                        else request.deny();
                    }
                });
            }

            // Restoring a backup: an <input type="file"> in the page opens this.
            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (fileCallback != null) fileCallback.onReceiveValue(null);
                fileCallback = callback;
                Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
                intent.addCategory(Intent.CATEGORY_OPENABLE);
                intent.setType("*/*");
                intent.putExtra(Intent.EXTRA_MIME_TYPES, new String[] { "application/json", "text/plain", "application/octet-stream" });
                try {
                    startActivityForResult(intent, PICK_BACKUP);
                    return true;
                } catch (Exception e) {
                    fileCallback = null;
                    return false;
                }
            }
        });

        web.loadUrl(startUrl(getIntent()));
        setContentView(web, new ViewGroup.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        // The page draws its own canvas; the shell keeps it out from under the
        // status bar, the cutout and the gesture area, on any phone.
        web.setOnApplyWindowInsetsListener(new View.OnApplyWindowInsetsListener() {
            @Override
            public WindowInsets onApplyWindowInsets(View view, WindowInsets insets) {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                    android.graphics.Insets bars = insets.getInsets(
                            WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                    view.setPadding(bars.left, bars.top, bars.right, bars.bottom);
                } else {
                    view.setPadding(insets.getSystemWindowInsetLeft(), insets.getSystemWindowInsetTop(),
                            insets.getSystemWindowInsetRight(), insets.getSystemWindowInsetBottom());
                }
                return insets;
            }
        });
    }

    /** The page calls saveFile(name, base64) to write an exported backup. */
    private class BackupBridge {
        @JavascriptInterface
        public boolean saveFile(String name, String base64) {
            try {
                pendingSave = Base64.decode(base64, Base64.DEFAULT);
                pendingSaveName = name;
                runOnUiThread(new Runnable() {
                    @Override
                    public void run() {
                        Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
                        intent.addCategory(Intent.CATEGORY_OPENABLE);
                        intent.setType("application/json");
                        intent.putExtra(Intent.EXTRA_TITLE, pendingSaveName);
                        try {
                            startActivityForResult(intent, SAVE_BACKUP);
                        } catch (Exception e) {
                            pendingSave = null;
                        }
                    }
                });
                return true;
            } catch (Exception e) {
                pendingSave = null;
                return false;
            }
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        if (requestCode == PICK_BACKUP) {
            Uri[] result = null;
            if (resultCode == RESULT_OK && data != null && data.getData() != null) {
                result = new Uri[] { data.getData() };
            }
            if (fileCallback != null) {
                fileCallback.onReceiveValue(result);
                fileCallback = null;
            }
            return;
        }
        if (requestCode == SAVE_BACKUP) {
            if (resultCode == RESULT_OK && data != null && data.getData() != null && pendingSave != null) {
                try {
                    OutputStream out = getContentResolver().openOutputStream(data.getData());
                    if (out != null) {
                        out.write(pendingSave);
                        out.close();
                    }
                } catch (Exception ignored) {
                    // The learner cancelled or the provider refused; the page still
                    // holds the backup text, so nothing is lost.
                }
            }
            pendingSave = null;
            pendingSaveName = null;
            return;
        }
        super.onActivityResult(requestCode, resultCode, data);
    }

    /** A notification opens the app on the screen where the learner practises. */
    private String startUrl(Intent intent) {
        String route = intent != null ? intent.getStringExtra("route") : null;
        String base = "file:///android_asset/www/index.html";
        if (route == null || route.isEmpty()) return base;
        return base + "#" + route;
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        String route = intent != null ? intent.getStringExtra("route") : null;
        if (route != null && !route.isEmpty() && web != null) {
            web.loadUrl("file:///android_asset/www/index.html#" + route);
        }
    }

    /**
     * The system's answer, asked every time: the runtime permission where the
     * version has one, whether the app may post at all, and whether the daily
     * channel itself was switched off. Reading one of the three and caching it
     * was what made a granted permission show up as blocked.
     */
    private boolean notificationsAllowed() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU
                && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
            return false;
        }
        android.app.NotificationManager nm = (android.app.NotificationManager) getSystemService(NOTIFICATION_SERVICE);
        if (nm == null) return true;
        if (!nm.areNotificationsEnabled()) return false;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            android.app.NotificationChannel channel = nm.getNotificationChannel(Reminder.CHANNEL);
            if (channel != null && channel.getImportance() == android.app.NotificationManager.IMPORTANCE_NONE) return false;
        }
        return true;
    }

    /** The page reads text aloud through the platform engine, one run per language. */
    private class TtsBridge {
        @JavascriptInterface
        public String status() {
            return tts != null ? tts.status() : "{}";
        }

        @JavascriptInterface
        public boolean speak(String text, String language) {
            return tts != null && tts.speak(text, language);
        }

        @JavascriptInterface
        public void stop() {
            if (tts != null) tts.stop();
        }

        @JavascriptInterface
        public void openSettings() {
            if (tts != null) tts.openSettings();
        }
    }

    /** The page's view of the reminder: real state, including the system's answer. */
    private String reminderStatus() {
        boolean allowed = notificationsAllowed();
        boolean enabled = Reminder.isEnabled(getApplicationContext()) && allowed;
        JSONObject o = new JSONObject();
        try {
            o.put("enabled", enabled);
            o.put("hour", Reminder.hour(getApplicationContext()));
            o.put("minute", Reminder.minute(getApplicationContext()));
            o.put("permission", allowed ? "granted" : "denied");
        } catch (Exception ignored) {
            // An empty object is still a valid answer; the page falls back to off.
        }
        return o.toString();
    }

    /** enable(hour, minute, title, body): asks the system first, then schedules. */
    private class ReminderBridge {
        @JavascriptInterface
        public String enable(int hour, int minute, String title, String body) {
            pendingHour = hour;
            pendingMinute = minute;
            pendingTitle = title;
            pendingBody = body;
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    if (!notificationsAllowed() && Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                        requestPermissions(new String[] { Manifest.permission.POST_NOTIFICATIONS }, ASK_NOTIFICATIONS);
                        return;
                    }
                    Reminder.set(getApplicationContext(), true, pendingHour, pendingMinute, pendingTitle, pendingBody);
                }
            });
            return reminderStatus();
        }

        @JavascriptInterface
        public String disable() {
            Reminder.set(getApplicationContext(), false, Reminder.hour(getApplicationContext()), Reminder.minute(getApplicationContext()), pendingTitle, pendingBody);
            return reminderStatus();
        }

        @JavascriptInterface
        public String status() {
            return reminderStatus();
        }

        @JavascriptInterface
        public void openSettings() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    Intent intent = new Intent(android.provider.Settings.ACTION_APP_NOTIFICATION_SETTINGS);
                    intent.putExtra(android.provider.Settings.EXTRA_APP_PACKAGE, getPackageName());
                    try {
                        startActivity(intent);
                    } catch (Exception ignored) {
                        // Older systems: fall back to the app's own settings page.
                        try {
                            startActivity(new Intent(android.provider.Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + getPackageName())));
                        } catch (Exception alsoIgnored) {
                            // Nothing else the app can open.
                        }
                    }
                }
            });
        }
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        if (requestCode == ASK_NOTIFICATIONS) {
            boolean granted = grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED;
            if (granted) {
                Reminder.set(getApplicationContext(), true, pendingHour, pendingMinute, pendingTitle, pendingBody);
            }
            if (web != null) {
                web.evaluateJavascript("window.__reminderAnswer && window.__reminderAnswer(" + reminderStatus() + ")", null);
            }
            return;
        }
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
    }

    /**
     * Back walks the app's own history, asked of the page itself: a sheet in
     * front closes first, then one screen at a time, and the app only leaves
     * from the home screen, where a second press within two seconds exits.
     */
    @Override
    protected void onResume() {
        super.onResume();
        // Back from the notification settings screen, or from the launcher: the
        // row and the toggle correct themselves without a restart.
        if (web != null) {
            web.evaluateJavascript("window.__reminderRefresh && window.__reminderRefresh(" + reminderStatus() + ")", null);
        }
    }

    @Override
    protected void onPause() {
        if (tts != null) tts.stop();
        super.onPause();
    }

    @Override
    protected void onDestroy() {
        if (tts != null) tts.shutdown();
        super.onDestroy();
    }

    @Override
    public void onBackPressed() {
        if (web == null) {
            super.onBackPressed();
            return;
        }
        web.evaluateJavascript("(window.__meshBack ? window.__meshBack() : 'exit')", new ValueCallback<String>() {
            @Override
            public void onReceiveValue(String value) {
                if (value != null && !value.contains("exit")) return;
                long now = System.currentTimeMillis();
                if (now - lastRootBack < 2000) {
                    finish();
                    return;
                }
                lastRootBack = now;
                Toast.makeText(getApplicationContext(), "دوس رجوع تاني عشان تقفل مشمش", Toast.LENGTH_SHORT).show();
            }
        });
    }
}
