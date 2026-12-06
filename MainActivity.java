package id.netls.app;

import android.app.Activity;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;
import java.io.OutputStream;

public class MainActivity extends Activity {
    WebView w;
    OutputStream out;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        w = new WebView(this);
        w.setBackgroundColor(0xFFFAF9F5);
        WebSettings s = w.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(true);
        s.setAllowFileAccessFromFileURLs(true);
        s.setAllowUniversalAccessFromFileURLs(true);
        w.addJavascriptInterface(new Bridge(), "NetlsApp");
        w.setWebChromeClient(new WebChromeClient());
        w.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if ("file".equals(u.getScheme())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception e) { }
                return true;
            }
        });
        setContentView(w);
        w.loadUrl("file:///android_asset/index.html");
    }

    @Override public void onBackPressed() {
        w.evaluateJavascript("(function(){var c=document.body.classList;if(c.contains('open')||c.contains('sheeton')){c.remove('open','sheeton');return 1}return 0})()",
            v -> { if (!"1".equals(v)) finish(); });
    }

    class Bridge {
        @JavascriptInterface public String clip() {
            ClipboardManager c = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
            ClipData d = c.getPrimaryClip();
            if (d == null || d.getItemCount() == 0 || d.getItemAt(0).getText() == null) return "";
            return d.getItemAt(0).getText().toString();
        }

        @JavascriptInterface public void share(String t) {
            runOnUiThread(() -> startActivity(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, t), "Netls")));
        }

        @JavascriptInterface public void toast(String t) {
            runOnUiThread(() -> Toast.makeText(MainActivity.this, t, Toast.LENGTH_SHORT).show());
        }

        @JavascriptInterface public void theme(boolean dark) {
            runOnUiThread(() -> {
                int c = dark ? 0xFF262624 : 0xFFFAF9F5;
                getWindow().setStatusBarColor(c);
                getWindow().setNavigationBarColor(c);
                w.setBackgroundColor(c);
                w.setSystemUiVisibility(dark ? 0 : View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR);
            });
        }

        @JavascriptInterface public boolean begin(String name, String mime, String dest) {
            try {
                boolean g = "galeri".equals(dest);
                Uri col; String dir;
                if (g && mime.startsWith("video")) { col = MediaStore.Video.Media.EXTERNAL_CONTENT_URI; dir = Environment.DIRECTORY_MOVIES; }
                else if (g && mime.startsWith("image")) { col = MediaStore.Images.Media.EXTERNAL_CONTENT_URI; dir = Environment.DIRECTORY_PICTURES; }
                else if (g && mime.startsWith("audio")) { col = MediaStore.Audio.Media.EXTERNAL_CONTENT_URI; dir = Environment.DIRECTORY_MUSIC; }
                else { col = MediaStore.Downloads.EXTERNAL_CONTENT_URI; dir = Environment.DIRECTORY_DOWNLOADS; }
                ContentValues v = new ContentValues();
                v.put(MediaStore.MediaColumns.DISPLAY_NAME, name);
                v.put(MediaStore.MediaColumns.MIME_TYPE, mime);
                v.put(MediaStore.MediaColumns.RELATIVE_PATH, dir + "/Netls");
                Uri u = getContentResolver().insert(col, v);
                out = getContentResolver().openOutputStream(u);
                return out != null;
            } catch (Exception e) { return false; }
        }

        @JavascriptInterface public boolean chunk(String b64) {
            try { out.write(Base64.decode(b64, Base64.DEFAULT)); return true; } catch (Exception e) { return false; }
        }

        @JavascriptInterface public void end() {
            try { out.close(); } catch (Exception e) { }
        }
    }
}
