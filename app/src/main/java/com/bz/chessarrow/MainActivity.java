package com.bz.chessarrow;

import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.WebChromeClient;
import android.graphics.Color;
import android.util.Base64;
import java.io.InputStream;
import java.io.ByteArrayOutputStream;

public class MainActivity extends Activity {
    private WebView webView;
    private String overlayScript = "";

    @Override public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().setStatusBarColor(Color.BLACK);
        getWindow().setNavigationBarColor(Color.BLACK);
        try {
            InputStream in = getAssets().open("arrow.js");
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            byte[] buffer = new byte[4096];
            int count;
            while ((count = in.read(buffer)) != -1) out.write(buffer, 0, count);
            in.close();
            overlayScript = Base64.encodeToString(out.toByteArray(), Base64.NO_WRAP);
        } catch (Exception ignored) { }

        webView = new WebView(this);
        webView.setBackgroundColor(Color.BLACK);
        webView.getSettings().setJavaScriptEnabled(true);
        webView.getSettings().setDomStorageEnabled(true);
        webView.getSettings().setLoadsImagesAutomatically(true);
        webView.getSettings().setSupportZoom(false);
        webView.setWebChromeClient(new WebChromeClient());
        webView.setWebViewClient(new WebViewClient() {
            @Override public void onPageFinished(WebView view, String url) {
                super.onPageFinished(view, url);
                injectOverlay();
            }
        });
        setContentView(webView);
        webView.loadUrl("https://www.chess.com/play");
    }

    private void injectOverlay() {
        if (overlayScript.isEmpty()) return;
        final String command = "try{(0,eval)(atob('" + overlayScript + "'));}catch(e){console.error('Chess Arrow injection',e);}";
        webView.evaluateJavascript(command, null);
        webView.postDelayed(new Runnable() {
            int tries = 0;
            @Override public void run() {
                if (tries++ < 30) {
                    webView.evaluateJavascript(
                        "if(!document.getElementById('cb-arrow-btn')){" + command + "}",
                        null
                    );
                    webView.postDelayed(this, 1200);
                }
            }
        }, 1000);
    }

    @Override public void onBackPressed() {
        if (webView != null && webView.canGoBack()) webView.goBack();
        else super.onBackPressed();
    }
}