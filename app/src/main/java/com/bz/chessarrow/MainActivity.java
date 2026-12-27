package com.bz.chessarrow;

import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.WebChromeClient;
import android.graphics.Color;

public class MainActivity extends Activity {
    private WebView webView;

    @Override public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().setStatusBarColor(Color.BLACK);
        getWindow().setNavigationBarColor(Color.BLACK);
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
        String js = "(function(){"
          + "if(window.__chessArrowInstalled)return;window.__chessArrowInstalled=true;"
          + "var script=document.createElement('script');"
          + "script.src='file:///android_asset/arrow.js';"
          + "script.onload=function(){window.__chessArrowReady=true;};"
          + "document.documentElement.appendChild(script);"
          + "})();";
        webView.evaluateJavascript(js, null);
        webView.postDelayed(new Runnable() {
            int tries=0;
            @Override public void run() {
                if (tries++ < 20) {
                    webView.evaluateJavascript("(function(){if(!document.getElementById('cb-arrow-btn')){"
                      + "var s=document.createElement('script');s.src='file:///android_asset/arrow.js';"
                      + "document.documentElement.appendChild(s);}})();", null);
                    webView.postDelayed(this, 1500);
                }
            }
        }, 1200);
    }

    @Override public void onBackPressed() {
        if (webView != null && webView.canGoBack()) webView.goBack();
        else super.onBackPressed();
    }
}
