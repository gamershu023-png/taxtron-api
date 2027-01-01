package com.belvoid.raipuriha;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.graphics.Bitmap;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.SystemClock;
import android.util.Base64;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.TextView;
import android.window.OnBackInvokedDispatcher;

import androidx.core.content.FileProvider;
import androidx.webkit.WebViewCompat;
import androidx.webkit.WebViewFeature;

import org.json.JSONException;
import org.json.JSONObject;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.util.Collections;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * The game, full screen, in the app's own web view. Only the game's page opens here; every other address goes to the phone's browser.
 * What a web view lacks is done here: the start picture, a screen for "no internet", the back button, sharing a photo, and starting again when Android took its memory.
 */
public class LauncherActivity extends Activity {
    /** What the game is built for, see raipur-game/build.mjs. */
    private static final int OLDEST_ENGINE = 80;
    private static final int LARGEST_PHOTO = 12 * 1024 * 1024;

    private FrameLayout root;
    private View splash, notice;
    private WebView web;
    private boolean failed;
    private long lastGone;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        setContentView(R.layout.main);
        root = findViewById(R.id.root);
        splash = findViewById(R.id.splash);
        notice = findViewById(R.id.notice);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        root.setOnApplyWindowInsetsListener((v, insets) -> keepClear(insets));
        if (Build.VERSION.SDK_INT >= 33) getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::back);
        open(gameUrl(getIntent()));
    }

    /** A friend's link while the game is open. A tap on the app's icon only brings the game back. */
    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        if (intent.getData() != null && isGame(intent.getData())) open(gameUrl(intent));
    }

    // ---------- which address ----------

    /** Any other app can start this one with any address, so everything but the game's own page opens the normal start. */
    private String gameUrl(Intent intent) {
        Uri url = intent.getData();
        if (url == null || !isGame(url)) return getString(R.string.launch_url);
        return (url.getQueryParameter("app") != null ? url : url.buildUpon().appendQueryParameter("app", "1").build()).toString();
    }

    private boolean isGame(Uri url) {
        return url.isHierarchical() && "https".equals(url.getScheme()) && getString(R.string.host).equals(url.getAuthority()) && "/raipur".equals(url.getPath());
    }

    /** WhatsApp, the privacy page, the map's credits: outside the app. */
    private void outside(Uri url) {
        if (!"https".equals(url.getScheme())) return;
        try { startActivity(new Intent(Intent.ACTION_VIEW, url).addCategory(Intent.CATEGORY_BROWSABLE)); } catch (ActivityNotFoundException e) { /* a phone without a browser */ }
    }

    // ---------- the page ----------

    private void open(String url) {
        failed = false;
        notice.setVisibility(View.GONE);
        splash.setVisibility(View.VISIBLE);
        if (web == null) {
            try { web = make(); } catch (RuntimeException e) { tell(R.string.no_engine, R.string.update, this::updateEngine); return; } // Android is just updating it, or it is switched off
            root.addView(web, 0, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        }
        Matcher m = Pattern.compile("Chrome/(\\d+)").matcher(web.getSettings().getUserAgentString());
        if (m.find() && Integer.parseInt(m.group(1)) < OLDEST_ENGINE) { tell(R.string.old_engine, R.string.update, this::updateEngine); return; }
        web.loadUrl(url);
    }

    @SuppressWarnings("SetJavaScriptEnabled") // the game is JavaScript, and nothing but the game's page is ever loaded
    private WebView make() {
        WebView w = new WebView(this);
        WebSettings s = w.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setTextZoom(100); // the buttons lie over the picture, so large letters would cover it
        s.setUserAgentString(s.getUserAgentString() + " Raipuriha/" + BuildConfig.VERSION_CODE);
        w.setBackgroundColor(getColor(R.color.splash));
        w.setOverScrollMode(View.OVER_SCROLL_NEVER);
        w.setVerticalScrollBarEnabled(false);
        w.setWebViewClient(new Client());
        // Only the site itself can call this, which is why it is not addJavascriptInterface.
        if (WebViewFeature.isFeatureSupported(WebViewFeature.WEB_MESSAGE_LISTENER)) WebViewCompat.addWebMessageListener(w, "RaipurApp", Collections.singleton("https://" + getString(R.string.host)),
                (view, message, origin, main, reply) -> { if (main) photo(message.getData()); });
        return w;
    }

    private class Client extends WebViewClient {
        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            if (!request.isForMainFrame()) return false;
            if (isGame(request.getUrl())) return false;
            outside(request.getUrl());
            return true;
        }

        @Override
        public void onPageStarted(WebView view, String url, Bitmap icon) { failed = false; }

        @Override
        public void onPageCommitVisible(WebView view, String url) { if (!failed) { splash.setVisibility(View.GONE); notice.setVisibility(View.GONE); } }

        @Override
        public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
            if (request.isForMainFrame()) offline();
        }

        @Override
        public void onReceivedHttpError(WebView view, WebResourceRequest request, WebResourceResponse answer) {
            if (request.isForMainFrame() && answer.getStatusCode() >= 500) offline();
        }

        /** Android took the page's memory, or the page broke: a new one, instead of the whole app closing. */
        @Override
        public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
            if (view != web) return true;
            root.removeView(web);
            web.destroy();
            web = null;
            long now = SystemClock.elapsedRealtime();
            boolean again = lastGone > 0 && now - lastGone < 60_000;
            lastGone = now;
            if (again) tell(R.string.stopped, R.string.again, () -> open(getString(R.string.launch_url))); else open(getString(R.string.launch_url));
            return true;
        }
    }

    // ---------- when the game can't start ----------

    private void offline() {
        failed = true;
        tell(R.string.offline, R.string.again, () -> open(gameUrl(getIntent())));
    }

    private void tell(int text, int button, Runnable then) {
        splash.setVisibility(View.GONE);
        notice.setVisibility(View.VISIBLE);
        ((TextView) findViewById(R.id.notice_text)).setText(text);
        Button b = findViewById(R.id.notice_button);
        b.setText(button);
        b.setOnClickListener((v) -> then.run());
    }

    private void updateEngine() {
        PackageInfo engine = WebViewCompat.getCurrentWebViewPackage(this);
        outside(Uri.parse("https://play.google.com/store/apps/details?id=" + (engine != null ? engine.packageName : "com.google.android.webview")));
    }

    // ---------- a photo from the game to WhatsApp and the like ----------

    /** From share() in main.js: {"photo": "<jpeg as base64>", "text": "…"}. */
    private void photo(String message) {
        try {
            JSONObject m = new JSONObject(message == null ? "" : message);
            String data = m.getString("photo");
            if (data.length() > LARGEST_PHOTO) return;
            byte[] bytes = Base64.decode(data, Base64.DEFAULT);
            if (bytes.length < 3 || (bytes[0] & 0xff) != 0xff || (bytes[1] & 0xff) != 0xd8) return; // not a JPEG
            File dir = new File(getCacheDir(), "photos"), file = new File(dir, "chhattisgarh-grind.jpg");
            if (!dir.isDirectory() && !dir.mkdirs()) return;
            try (FileOutputStream out = new FileOutputStream(file)) { out.write(bytes); }
            Uri uri = FileProvider.getUriForFile(this, getString(R.string.provider), file);
            Intent send = new Intent(Intent.ACTION_SEND).setType("image/jpeg").putExtra(Intent.EXTRA_STREAM, uri).putExtra(Intent.EXTRA_TEXT, m.optString("text")).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            send.setClipData(ClipData.newRawUri(null, uri));
            startActivity(Intent.createChooser(send, null));
        } catch (JSONException | IOException | IllegalArgumentException | ActivityNotFoundException e) { /* not a photo, or no room for it */ }
    }

    // ---------- the phone: back, bars, notch, pause ----------

    /** In the game, back opens the menu (main.js, RAIPUR.back). On the first screen it leaves the app, which stays open behind. */
    private void back() {
        if (web == null || notice.getVisibility() == View.VISIBLE) { moveTaskToBack(true); return; }
        web.evaluateJavascript("!!(window.RAIPUR && RAIPUR.back && RAIPUR.back())", (done) -> { if (!"true".equals(done)) moveTaskToBack(true); });
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() { back(); } // up to Android 12

    /** Nothing of the game lies under the camera or behind the keyboard. */
    @SuppressWarnings("deprecation")
    private WindowInsets keepClear(WindowInsets insets) {
        if (Build.VERSION.SDK_INT >= 30) {
            Insets i = insets.getInsets(WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
            root.setPadding(i.left, i.top, i.right, i.bottom);
            return WindowInsets.CONSUMED;
        }
        return insets.consumeSystemWindowInsets();
    }

    @SuppressWarnings("deprecation")
    private void hideBars() {
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            WindowInsetsController c = getWindow().getInsetsController();
            if (c == null) return;
            c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            c.hide(WindowInsets.Type.systemBars());
        } else getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }

    @Override
    public void onWindowFocusChanged(boolean focused) { super.onWindowFocusChanged(focused); if (focused) hideBars(); }

    @Override
    protected void onPause() { if (web != null) web.onPause(); super.onPause(); } // the page hears that it is hidden: sound off, game stopped

    @Override
    protected void onResume() { super.onResume(); if (web != null) web.onResume(); }

    @Override
    protected void onDestroy() {
        if (web != null) { root.removeView(web); web.destroy(); web = null; }
        super.onDestroy();
    }
}
