package com.instinct.meshmesh;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.util.Base64;
import android.view.ViewGroup;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.OutputStream;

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

    private WebView web;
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

        web.loadUrl("file:///android_asset/www/index.html");
        setContentView(web, new ViewGroup.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        web.setFitsSystemWindows(true);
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

    @Override
    public void onBackPressed() {
        if (web != null && web.canGoBack()) {
            web.goBack();
            return;
        }
        super.onBackPressed();
    }
}
