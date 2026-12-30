package ma.mubarati.app;
import android.app.Activity;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.webkit.JsPromptResult;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.view.View;
import android.view.ViewGroup;
import android.widget.FrameLayout;
import java.util.HashMap;
import java.util.Locale;
import java.io.InputStream;
import java.io.OutputStream;
public class MainActivity extends Activity {
    @Override public void onConfigurationChanged(android.content.res.Configuration c){
        super.onConfigurationChanged(c);
        if(web!=null){try{web.getSettings().setTextZoom(
            Math.max(85,Math.min(200,Math.round(c.fontScale*100))));}
            catch(Exception ignored){}}
    }
    private WebView web;
    private TextToSpeech tts;
    private boolean ttsReady = false;
    private String pendingSpeech = null;
    private float pendingRate = 1f;
    private float speechRate = 1f;
    private volatile int rangeOffset = 0;
    private volatile boolean suppressDone = false;
    private volatile String currentToken = "";
    /* Guards currentUtteranceId: listener callbacks may arrive off the UI
       thread, and a stale onDone/onError must not abandon the audio focus
       of a newer utterance that has already replaced it. */
    private final Object speechLock = new Object();
    private String currentUtteranceId = null;
    private long utteranceSeq = 0;
    private boolean voicePicked = false;
    private View customView = null;
    private int sysTopPx = 0;
    private int sysBottomPx = 0;
    private void injectSystemInsets() {
        if (web == null) return;
        float density = getResources().getDisplayMetrics().density;
        int top = Math.round(sysTopPx / density);
        int bottom = Math.round(sysBottomPx / density);
        web.evaluateJavascript(
            "document.documentElement.style.setProperty('--sys-top','"
                + top + "px');"
                + "document.documentElement.style.setProperty('--sys-bottom','"
                + bottom + "px');", null);
    }
    private WebChromeClient.CustomViewCallback customCallback = null;
    private static final int REQUEST_EXPORT_WORD = 4107;
    private java.io.FileOutputStream shareOut = null;
    private long shareBytes = 0;
    private String shareTitle = "";
    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        tts = new TextToSpeech(this, new TextToSpeech.OnInitListener() {
            public void onInit(int status) {
                ttsReady = status == TextToSpeech.SUCCESS;
                if (ttsReady) { pickDistinctArabicVoice();
                    if (pendingSpeech != null) { speechRate = pendingRate; speakNow(pendingSpeech); pendingSpeech = null; } }
                else { pendingSpeech = null; notifySpeechError(null); }
            }
        });
        /* Release audio focus when speech ends naturally or fails, not only
           on pause/stop/destroy/tts-stop. Registered before any utterance
           can be queued (speakNow requires ttsReady from onInit). */
        tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
            public void onStart(String utteranceId) {
                synchronized (speechLock) {
                    if (utteranceId != null && utteranceId.equals(currentUtteranceId))
                        rangeOffset = 0; } }
            public void onRangeStart(String utteranceId, int start, int end, int frame) {
                synchronized (speechLock) {
                    if (utteranceId != null && utteranceId.equals(currentUtteranceId))
                        rangeOffset = start; } }
            public void onDone(String utteranceId) { notifySpeechDone(utteranceId); }
            public void onError(String utteranceId) { notifySpeechError(utteranceId); }
        });
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setCacheMode(WebSettings.LOAD_NO_CACHE);
        /* pinch zoom only on maps/plates/book pages; fullscreen custom view */
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setDisplayZoomControls(false);
        s.setAllowFileAccess(false);s.setAllowContentAccess(false);s.setAllowFileAccessFromFileURLs(false);s.setAllowUniversalAccessFromFileURLs(false);
        web.setWebViewClient(new WebViewClient(){
            private boolean retried=false;
            public void onPageFinished(WebView v,String url){
                super.onPageFinished(v,url);
                injectSystemInsets();
            }
            public void onReceivedError(WebView v,int code,String desc,String url){
                if(!retried&&url!=null&&url.startsWith("file:///android_asset/")){
                    retried=true;v.loadUrl("file:///android_asset/index.html");}
            }});
        web.setWebChromeClient(new WebChromeClient() {
            public boolean onJsPrompt(WebView view, String url, String message, String defaultValue, JsPromptResult result) {
                boolean trusted = url != null && url.startsWith("file:///android_asset/");
                if (trusted && message != null && message.equals("word:export")) {
                    try {
                        android.content.Intent create = new android.content.Intent(
                            android.content.Intent.ACTION_CREATE_DOCUMENT);
                        create.addCategory(android.content.Intent.CATEGORY_OPENABLE);
                        create.setType("application/vnd.openxmlformats-officedocument.wordprocessingml.document");
                        create.putExtra(android.content.Intent.EXTRA_TITLE,
                            "mutqin-education-book.docx");
                        startActivityForResult(create, REQUEST_EXPORT_WORD);
                        result.confirm("started");
                    } catch (Exception e) { result.confirm("failed"); }
                    return true;
                }
                if (trusted && message != null && message.startsWith("tts:")) {
                    /* tts:<rate>:<token>:<text> — rate is the user's
                       saved speed multiplier (0.25..2) on the original
                       device voice; token guards against stale events. */
                    String rest = message.substring(4);
                    float rate = 1f; String text = rest; String token = "";
                    int colon = rest.indexOf(':');
                    if (colon > 0) {
                        try { rate = Float.parseFloat(rest.substring(0, colon));
                              rest = rest.substring(colon + 1);
                              int colon2 = rest.indexOf(':');
                              if (colon2 > 0) { token = rest.substring(0, colon2);
                                  text = rest.substring(colon2 + 1); }
                              else text = rest; }
                        catch (Exception ignored) { rate = 1f; text = rest; }
                    }
                    if (Float.isNaN(rate) || Float.isInfinite(rate)) rate = 1f;
                    if (rate < 0.25f) rate = 0.25f;
                    if (rate > 2f) rate = 2f;
                    currentToken = token;
                    speechRate = rate;
                    if (ttsReady && tts != null) speakNow(text);
                    else { pendingSpeech = text; pendingRate = rate; }
                    result.confirm("");
                    return true;
                }
                if (trusted && message != null && message.equals("tts-pause")) {
                    /* Android TTS has no pause API: stop at the last
                       reported range offset and hand it back so JS can
                       resume the same segment from that position. */
                    suppressDone = true;
                    pendingSpeech = null;
                    int off = rangeOffset;
                    stopSpeechAndFocus();
                    result.confirm(String.valueOf(off));
                    return true;
                }
                if (trusted && message != null && message.startsWith("shareimg:")) {
                    /* shareimg:begin:<title> / chunk:<base64> / end:<text>
                       Image sharing for maps and plates: JS exports a
                       high-resolution PNG, sends it in base64 chunks to
                       the app-private cache, then the native share sheet
                       sends it via ShareProvider with a read grant. */
                    try {
                        if (message.startsWith("shareimg:begin:")) {
                            if (shareOut != null) { shareOut.close(); shareOut = null; }
                            shareTitle = message.substring(15);
                            if (shareTitle.length() > 200) shareTitle = shareTitle.substring(0, 200);
                            shareBytes = 0;
                            shareOut = new java.io.FileOutputStream(
                                new java.io.File(getCacheDir(), "share.png"));
                            result.confirm("ok"); return true;
                        }
                        if (message.startsWith("shareimg:chunk:")) {
                            if (shareOut == null) { result.confirm("err"); return true; }
                            byte[] data = android.util.Base64.decode(
                                message.substring(15), android.util.Base64.DEFAULT);
                            shareBytes += data.length;
                            if (shareBytes > 14L * 1024 * 1024) {
                                shareOut.close(); shareOut = null;
                                result.confirm("err"); return true;
                            }
                            shareOut.write(data);
                            result.confirm("ok"); return true;
                        }
                        if (message.startsWith("shareimg:end:")) {
                            if (shareOut == null) { result.confirm("err"); return true; }
                            shareOut.close(); shareOut = null;
                            android.net.Uri uri = android.net.Uri.parse(
                                "content://ma.mubarati.app.share/share.png");
                            android.content.Intent send = new android.content.Intent(
                                android.content.Intent.ACTION_SEND);
                            send.setType("image/png");
                            send.putExtra(android.content.Intent.EXTRA_STREAM, uri);
                            send.putExtra(android.content.Intent.EXTRA_SUBJECT, shareTitle);
                            send.putExtra(android.content.Intent.EXTRA_TEXT, message.substring(13));
                            send.addFlags(android.content.Intent.FLAG_GRANT_READ_URI_PERMISSION);
                            startActivity(android.content.Intent.createChooser(send, null));
                            result.confirm("ok"); return true;
                        }
                    } catch (Exception e) {
                        try { if (shareOut != null) shareOut.close(); } catch (Exception ignored) {}
                        shareOut = null;
                        result.confirm("err"); return true;
                    }
                    result.confirm("err"); return true;
                }
                if (trusted && message != null && message.startsWith("share:")) {
                    try {
                        android.content.Intent send = new android.content.Intent(
                            android.content.Intent.ACTION_SEND);
                        send.setType("text/plain");
                        send.putExtra(android.content.Intent.EXTRA_SUBJECT,
                            "\u0645\u064f\u062a\u0642\u0650\u0646 \u0644\u0645\u0628\u0627\u0631\u0627\u0629 \u0627\u0644\u062a\u0639\u0644\u064a\u0645");
                        send.putExtra(android.content.Intent.EXTRA_TEXT, message.substring(6));
                        startActivity(android.content.Intent.createChooser(send, null));
                        result.confirm("");
                    } catch (Exception e) { result.cancel(); }
                    return true;
                }
                if (trusted && message != null && message.equals("tts-stop")) { pendingSpeech = null;
                    stopSpeechAndFocus();
                    result.confirm("");
                    return true;
                }
                return super.onJsPrompt(view, url, message, defaultValue, result);
            }
            /* pinch zoom only on maps/plates/book pages; fullscreen custom view */
            public void onShowCustomView(View view, WebChromeClient.CustomViewCallback callback) {
                if (customView != null) { callback.onCustomViewHidden(); return; }
                customView = view; customCallback = callback;
                FrameLayout decor = (FrameLayout) getWindow().getDecorView();
                decor.addView(view, new FrameLayout.LayoutParams(
                    ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
                web.setVisibility(View.GONE);
                getWindow().getDecorView().setSystemUiVisibility(
                    View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                    | 0x00001000 /* IMMERSIVE_STICKY, API19+ */);
            }
            public void onHideCustomView() {
                if (customView == null) return;
                FrameLayout decor = (FrameLayout) getWindow().getDecorView();
                decor.removeView(customView);
                customView = null;
                web.setVisibility(View.VISIBLE);
                getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_VISIBLE);
                web.requestApplyInsets();
                injectSystemInsets();
                if (customCallback != null) { customCallback.onCustomViewHidden(); customCallback = null; }
            }
        });
        try { float fs = getResources().getConfiguration().fontScale;
            s.setTextZoom(Math.max(85, Math.min(200, Math.round(fs * 100)))); }
        catch (Exception ignored) {}
        web.setContentDescription("مُتقِن لمباراة التعليم");
        if (android.os.Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
        }
        web.setOnApplyWindowInsetsListener(new View.OnApplyWindowInsetsListener(){
            public android.view.WindowInsets onApplyWindowInsets(View v,android.view.WindowInsets in){
                if(android.os.Build.VERSION.SDK_INT>=30){
                    android.graphics.Insets i=in.getInsets(
                        android.view.WindowInsets.Type.systemBars()|
                        android.view.WindowInsets.Type.displayCutout());
                    sysTopPx=i.top; sysBottomPx=i.bottom;
                } else {
                    sysTopPx=in.getSystemWindowInsetTop();
                    sysBottomPx=in.getSystemWindowInsetBottom();
                }
                /* CSS owns the safe-area spacing via --sys-top/--sys-bottom.
                   Padding the WebView itself proved unreliable on the
                   user's phone: the HUD still rendered half under the
                   status bar. */
                injectSystemInsets();
                return in;}});
        if(android.os.Build.VERSION.SDK_INT>=33){
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                android.window.OnBackInvokedDispatcher.PRIORITY_DEFAULT,
                ()->onBackPressed());
        }
        setContentView(web);
        if (b == null || web.restoreState(b) == null)
            web.loadUrl("file:///android_asset/index.html");
    }
    @Override protected void onActivityResult(int requestCode, int resultCode,
            android.content.Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode != REQUEST_EXPORT_WORD || resultCode != RESULT_OK
                || data == null || data.getData() == null) return;
        new Thread(() -> {
            boolean ok = false;
            try (InputStream in = getAssets().open(
                        "library/mubarat-education-book.docx");
                 OutputStream out = getContentResolver()
                        .openOutputStream(data.getData(), "w")) {
                if (out == null) throw new java.io.IOException("no output");
                byte[] buf = new byte[65536];
                int n;
                while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
                out.flush();
                ok = true;
            } catch (Exception ignored) { }
            final boolean done = ok;
            runOnUiThread(() -> web.evaluateJavascript(
                "window.toast&&toast(" + (done
                    ? "'حُفظت نسخة Word من الكتاب'"
                    : "'تعذر حفظ نسخة Word'") + ")", null));
        }).start();
    }
    private void speakNow(String text) {
        if (tts == null || !ttsReady) return;
        pickDistinctArabicVoice();
        String utteranceId = "utterance-" + (++utteranceSeq);
        /* Mark current and request focus atomically w.r.t. the listener's
           check-and-abandon, so a finishing previous utterance cannot
           abandon this utterance's focus. */
        synchronized (speechLock) {
            currentUtteranceId = utteranceId;
            try {
                android.media.AudioManager am =
                    (android.media.AudioManager) getSystemService(AUDIO_SERVICE);
                if (am != null) am.requestAudioFocus(null,
                    android.media.AudioManager.STREAM_MUSIC,
                    android.media.AudioManager.AUDIOFOCUS_GAIN_TRANSIENT_MAY_DUCK);
            } catch (Exception ignored) {}
        }
        suppressDone = false; rangeOffset = 0;
        tts.setSpeechRate(Math.max(0.1f, Math.min(3f, 0.9f * speechRate)));
        tts.setPitch(1.06f);
        HashMap<String,String> params = new HashMap<String,String>();
        params.put(TextToSpeech.Engine.KEY_PARAM_UTTERANCE_ID, utteranceId);
        int result = tts.speak(text, TextToSpeech.QUEUE_FLUSH, params);
        /* Not queued: no onDone/onError will follow, so release focus
           now and tell JS instead of leaving a stuck "playing" state. */
        if (result != TextToSpeech.SUCCESS) {
            onUtteranceFinished(utteranceId); notifySpeechError(utteranceId); }
    }
    private void abandonAudioFocus() {
        try {
            android.media.AudioManager am =
                (android.media.AudioManager) getSystemService(AUDIO_SERVICE);
            if (am != null) am.abandonAudioFocus(null);
        } catch (Exception ignored) {}
    }
    /* Abandon focus only if the finished utterance is still the current
       one; a newer utterance (QUEUE_FLUSH) keeps its focus. */
    private void notifySpeechDone(String utteranceId) {
        boolean current; final String token;
        synchronized (speechLock) {
            current = utteranceId != null && utteranceId.equals(currentUtteranceId);
            token = currentToken;
        }
        onUtteranceFinished(utteranceId);
        if (!current || suppressDone) return;
        runOnUiThread(() -> {
            if (web != null) web.evaluateJavascript(
                "window.__ttsEvent&&__ttsEvent('done','" + token + "')", null);
        });
    }
    private void notifySpeechError(String utteranceId) {
        final String token;
        synchronized (speechLock) {
            if (utteranceId != null && currentUtteranceId != null
                    && !utteranceId.equals(currentUtteranceId)) return;
            /* Some engines fire onError when stopped for pause; that
               must not wipe the saved resume position. */
            if (suppressDone && utteranceId != null
                    && currentUtteranceId == null) return;
            token = currentToken;
        }
        if (utteranceId != null) onUtteranceFinished(utteranceId);
        runOnUiThread(() -> {
            if (web != null) web.evaluateJavascript(
                "window.__ttsEvent&&__ttsEvent('error','" + token + "')", null);
        });
    }
    private void onUtteranceFinished(String utteranceId) {
        synchronized (speechLock) {
            if (utteranceId == null || !utteranceId.equals(currentUtteranceId)) return;
            currentUtteranceId = null;
            abandonAudioFocus();
        }
    }
    private void pickDistinctArabicVoice() {
        if (tts == null || voicePicked) return;
        try {
            // Reflection: build jar predates Voice API, runtime devices support it.
            Object voices = tts.getClass().getMethod("getVoices").invoke(tts);
            Object best = null; int bestScore = -1;
            if (voices instanceof Iterable) for (Object v : (Iterable<?>) voices) {
                if (v == null) continue;
                Locale loc = (Locale) v.getClass().getMethod("getLocale").invoke(v);
                if (loc == null || !"ar".equals(loc.getLanguage())) continue;
                int score = (Integer) v.getClass().getMethod("getQuality").invoke(v);
                String name = String.valueOf(v.getClass().getMethod("getName").invoke(v)).toLowerCase();
                if ("MA".equals(loc.getCountry())) score += 500;
                if (name.contains("female") || name.contains("salma") || name.contains("amira") || name.contains("hoda")) score += 200;
                boolean network = (Boolean) v.getClass().getMethod("isNetworkConnectionRequired").invoke(v);
                if (network) continue; score += 100;
                if (score > bestScore) { bestScore = score; best = v; }
            }
            if (best != null) { voicePicked = true;
                java.lang.reflect.Method setVoice = null;
                for (java.lang.reflect.Method m : tts.getClass().getMethods())
                    if (m.getName().equals("setVoice") && m.getParameterTypes().length == 1) setVoice = m;
                if (setVoice != null) setVoice.invoke(tts, best);
                else if (tts.setLanguage(new Locale("ar", "MA")) >= 0) voicePicked = true;
            } else if (tts.setLanguage(new Locale("ar", "MA")) >= 0) voicePicked = true;
            /* if Arabic is missing, voicePicked stays false so a later
               install of an Arabic voice is picked up on the next question */
        } catch (Exception e) {
            try { if (tts.setLanguage(new Locale("ar")) >= 0) voicePicked = true; }
            catch (Exception ignored) {}
        }
    }
    private void stopSpeechAndFocus() {
        suppressDone = true;
        synchronized (speechLock) { currentUtteranceId = null; }
        if (tts != null) tts.stop();
        abandonAudioFocus();
    }
    /* Clear pendingSpeech so a TTS init completing in the background does
       not start speaking after the app has left the foreground. */
    @Override protected void onPause() { pendingSpeech = null; stopSpeechAndFocus(); super.onPause(); }
    @Override protected void onStop() { stopSpeechAndFocus(); super.onStop(); }
    @Override protected void onSaveInstanceState(Bundle out) { super.onSaveInstanceState(out); web.saveState(out); }
    @Override public void onBackPressed() {
        if (customView != null) {
            try { web.getClass().getMethod("getWebChromeClient").invoke(web); } catch (Exception ignored) {}
            FrameLayout decor = (FrameLayout) getWindow().getDecorView();
            decor.removeView(customView); customView = null;
            web.setVisibility(View.VISIBLE);
            getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_VISIBLE);
            web.requestApplyInsets();
            injectSystemInsets();
            if (customCallback != null) { customCallback.onCustomViewHidden(); customCallback = null; }
            try {
                java.lang.reflect.Method eval = null;
                for (java.lang.reflect.Method m : web.getClass().getMethods())
                    if (m.getName().equals("evaluateJavascript") && m.getParameterTypes().length == 2) eval = m;
                if (eval != null) eval.invoke(web,
                    "if(document.fullscreenElement)document.exitFullscreen();", null);
            } catch (Exception ignored) {}
            return;
        }
        // Close viewer/sheet first via reflection (build jar predates evaluateJavascript).
        try {
            java.lang.reflect.Method eval = null;
            for (java.lang.reflect.Method m : web.getClass().getMethods())
                if (m.getName().equals("evaluateJavascript") && m.getParameterTypes().length == 2) eval = m;
            if (eval == null) { super.onBackPressed(); return; }
            Object callback = java.lang.reflect.Proxy.newProxyInstance(
                getClass().getClassLoader(),
                new Class[]{Class.forName("android.webkit.ValueCallback")},
                new java.lang.reflect.InvocationHandler() {
                    public Object invoke(Object proxy, java.lang.reflect.Method method, Object[] args) {
                        String v = args != null && args.length > 0 ? String.valueOf(args[0]) : "";
                        if (!v.contains("true")) finish();
                        return null;
                    }
                });
            eval.invoke(web, "window.closeTopLayer?String(closeTopLayer()):'false'", callback);
        } catch (Exception e) { super.onBackPressed(); }
    }
    @Override protected void onDestroy() { pendingSpeech = null; stopSpeechAndFocus(); if (tts != null) tts.shutdown(); try{ if(shareOut!=null){shareOut.close();shareOut=null;} }catch(Exception ignored){} if(web!=null){ try{web.stopLoading();web.destroy();}catch(Exception ignored){} web=null; } super.onDestroy(); }
}
