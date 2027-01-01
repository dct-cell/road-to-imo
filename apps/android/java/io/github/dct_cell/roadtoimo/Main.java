package io.github.dct_cell.roadtoimo;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.*;
import android.content.pm.ApplicationInfo;
import android.graphics.Insets;
import android.net.Uri;
import android.os.*;
import android.view.*;
import android.webkit.*;
import android.widget.*;
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.util.*;
import java.util.concurrent.*;
import java.util.regex.*;
import org.json.JSONObject;

/** 安卓外壳：一个全屏网页，从安装包里读游戏文件。更新规则见 Content.java。 */
public final class Main extends Activity {
  // 存档跟着这个地址走，定了就不能改。这个域名是谷歌专门留给 App 读自带文件用的。
  static final String HOST = "appassets.androidplatform.net", HOME = "https://" + HOST + "/index.html", WEB = "https://dct-cell.github.io/road-to-imo/";
  static final int NEED = 111, PICK = 1, KEEP = 2;
  private final Handler main = new Handler(Looper.getMainLooper());
  private final ExecutorService work = Executors.newCachedThreadPool();
  private FrameLayout root; private WebView web; private Content content;
  private ValueCallback<Uri[]> picking; private byte[] keeping;
  // 新内容迟迟进不了首页，就退回自带的。
  private final Runnable late = () -> { content.drop(true); home(); };

  private boolean debug() { return (getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0; }

  @Override protected void onCreate(Bundle state) {
    super.onCreate(state);
    root = new FrameLayout(this); root.setBackgroundColor(getColor(R.color.navy)); setContentView(root);
    // 让开状态栏、刘海、手势条和键盘。
    root.setOnApplyWindowInsetsListener((v, in) -> {
      if (Build.VERSION.SDK_INT >= 30) { Insets i = in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime()); v.setPadding(i.left, i.top, i.right, i.bottom); return WindowInsets.CONSUMED; }
      v.setPadding(in.getSystemWindowInsetLeft(), in.getSystemWindowInsetTop(), in.getSystemWindowInsetRight(), in.getSystemWindowInsetBottom()); return in.consumeSystemWindowInsets();
    });
    // 检查用的版本可以把更新地址指到本机；正式版不认。
    String site = debug() ? getIntent().getStringExtra("site") : null;
    if (site == null || !site.startsWith("http://127.0.0.1:")) site = WEB;
    try { content = new Content(getAssets(), new File(getFilesDir(), "content"), site); } catch (Exception e) { throw new RuntimeException(e); }
    int has = engine();
    if (has >= NEED) { open(); return; }
    new AlertDialog.Builder(this).setCancelable(false).setTitle(R.string.old_title).setMessage(getString(R.string.old_text, NEED, has))
      .setPositiveButton(R.string.old_open, (d, w) -> { outside(WEB); finish(); }).setNegativeButton(R.string.old_try, (d, w) -> open()).show();
  }

  private int engine() {
    try { Matcher m = Pattern.compile("Chrome/(\\d+)").matcher(WebSettings.getDefaultUserAgent(this)); return m.find() ? Integer.parseInt(m.group(1)) : 0; } catch (Exception e) { return 0; }
  }

  private void open() {
    WebView.setWebContentsDebuggingEnabled(debug());
    web = new WebView(this); web.setBackgroundColor(getColor(R.color.navy)); web.setOverScrollMode(View.OVER_SCROLL_NEVER);
    root.addView(web, new FrameLayout.LayoutParams(-1, -1));
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setAllowFileAccess(false); s.setAllowContentAccess(false); s.setSupportZoom(false); s.setTextZoom(100); s.setGeolocationEnabled(false);
    web.addJavascriptInterface(new Bridge(), "RoadNative");
    web.setWebViewClient(new WebViewClient() {
      @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest q) { return serve(q); }
      @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest q) { if (HOST.equals(q.getUrl().getHost())) return false; outside(q.getUrl().toString()); return true; }
      // 页面崩了：新内容的锅就换回自带的，然后重新打开。
      @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { if (content.fresh()) content.drop(true); main.removeCallbacks(late); root.removeView(v); v.destroy(); web = null; open(); return true; }
    });
    web.setWebChromeClient(new WebChromeClient() {
      @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> done, FileChooserParams p) {
        if (picking != null) picking.onReceiveValue(null);
        picking = done;
        try { startActivityForResult(new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*"), PICK); } catch (ActivityNotFoundException e) { picking = null; return false; }
        return true;
      }
    });
    home();
  }
  private void home() { if (web != null) web.loadUrl(HOME); }
  private void outside(String url) { if (url.startsWith("https://")) try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); } catch (ActivityNotFoundException ignored) { } }

  private static final Map<String, String> TYPES = new HashMap<>();
  static { String[] t = {"html", "text/html", "js", "text/javascript", "css", "text/css", "json", "application/json", "svg", "image/svg+xml", "avif", "image/avif", "webp", "image/webp", "png", "image/png"}; for (int i = 0; i < t.length; i += 2) TYPES.put(t[i], t[i + 1]); }
  private static WebResourceResponse reply(int code, String why, String type, InputStream in) {
    Map<String, String> h = new HashMap<>(); h.put("Cache-Control", "no-cache"); h.put("X-Content-Type-Options", "nosniff");
    return new WebResourceResponse(type, type.startsWith("text/") || type.endsWith("json") ? "utf-8" : null, code, why, h, in);
  }
  private WebResourceResponse serve(WebResourceRequest q) {
    Uri u = q.getUrl(); InputStream none = new ByteArrayInputStream(new byte[0]);
    if (!HOST.equals(u.getHost())) return reply(403, "Forbidden", "text/plain", none);
    String p = u.getPath() == null || u.getPath().length() < 2 ? "index.html" : u.getPath().substring(1);
    try {
      if (p.equals("shell.js")) return reply(200, "OK", "text/javascript", getAssets().open("shell.js"));
      if (p.equals("index.html")) {
        content.choose(); main.removeCallbacks(late); if (content.fresh()) main.postDelayed(late, 45000);
        String page = Content.text(Content.all(content.read(p))).replaceFirst("<script ", "<script src=\"shell.js\"></script>\n<script ");
        return reply(200, "OK", "text/html", new ByteArrayInputStream(page.getBytes(StandardCharsets.UTF_8)));
      }
      InputStream in = content.read(p); if (in == null) return reply(404, "Not Found", "text/plain", none);
      String type = TYPES.get(p.substring(p.lastIndexOf('.') + 1));
      return reply(200, "OK", type == null ? "application/octet-stream" : type, in);
    } catch (IOException e) { return reply(404, "Not Found", "text/plain", none); }
  }

  /** 网页能用到的只有这几样。 */
  private final class Bridge {
    private void answer(int id, String kind, Object x) {
      String js = "RoadReply(" + id + ",'" + kind + "'," + (x == null ? "null" : x instanceof String ? JSONObject.quote((String) x) : x.toString()) + ")";
      main.post(() -> { if (web != null) web.evaluateJavascript(js, null); });
    }
    @JavascriptInterface public void booted() { main.removeCallbacks(late); work.execute(content::booted); }
    @JavascriptInterface public void check(int id) { work.execute(() -> { try { answer(id, "ok", content.check()); } catch (Exception e) { answer(id, "ok", null); } }); }
    @JavascriptInterface public void update(int id) {
      work.execute(() -> {
        double[] last = {0};
        try { content.update(k -> { synchronized (last) { if (k - last[0] > .01 || k < last[0]) { last[0] = k; answer(id, "step", k); } } }); answer(id, "ok", null); }
        catch (Exception e) { answer(id, "no", String.valueOf(e.getMessage())); }
      });
    }
    @JavascriptInterface public void save(String name, String data, String mime) {
      main.post(() -> {
        keeping = mime.startsWith("image/") ? android.util.Base64.decode(data, 0) : data.getBytes(StandardCharsets.UTF_8); // 图片用 base64 传
        try { startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType(mime).putExtra(Intent.EXTRA_TITLE, name), KEEP); } catch (ActivityNotFoundException e) { say(R.string.save_failed); }
      });
    }
  }
  private void say(int text) { Toast.makeText(this, text, Toast.LENGTH_SHORT).show(); }

  @Override protected void onActivityResult(int what, int result, Intent data) {
    Uri u = result == RESULT_OK && data != null ? data.getData() : null;
    if (what == PICK && picking != null) { picking.onReceiveValue(u == null ? null : new Uri[]{u}); picking = null; }
    if (what == KEEP) {
      byte[] b = keeping; keeping = null; if (u == null || b == null) return;
      try (OutputStream o = getContentResolver().openOutputStream(u, "wt")) { o.write(b); say(R.string.saved); } catch (Exception e) { say(R.string.save_failed); }
    }
  }
  @Override public void onBackPressed() {
    if (web == null) { super.onBackPressed(); return; }
    web.evaluateJavascript("window.RoadBack?RoadBack():false", r -> { if (!"true".equals(r)) moveTaskToBack(true); });
  }
  @Override protected void onPause() { super.onPause(); if (web != null) web.onPause(); }
  @Override protected void onResume() { super.onResume(); if (web != null) web.onResume(); }
  @Override protected void onDestroy() { main.removeCallbacks(late); if (web != null) { root.removeView(web); web.destroy(); web = null; } work.shutdownNow(); super.onDestroy(); }
}
