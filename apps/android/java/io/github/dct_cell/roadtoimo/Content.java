package io.github.dct_cell.roadtoimo;

import android.content.res.AssetManager;
import java.io.*;
import java.net.*;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.*;
import java.util.concurrent.*;
import org.json.*;

/** 游戏内容从哪里读、怎么更新。规则和电脑版的 apps/desktop/content.js 一样，改这里要一起改。 */
final class Content {
  static final int SHELL = 1, TRIES = 2, STALL = 30000;

  interface Step { void at(double k); }

  /** 清单里的一个文件：校验值、大小、实际要下载多少。 */
  static final class Item {
    final String path, hash; final long size, wire;
    Item(String path, JSONArray a) throws JSONException {
      this.path = path; hash = a.getString(0); size = a.getLong(1); wire = a.getLong(2);
      if (!path.matches("[\\w-][\\w./-]*") || path.contains("..") || !hash.matches("[0-9a-f]{64}")) throw new JSONException("清单不对：" + path);
    }
  }

  private final AssetManager assets; private final File dir; private final String site;
  private final String baseVersion; private final Map<String, Item> base; private final Map<String, String> inside = new HashMap<>();
  private volatile Map<String, Item> now; private volatile String version;
  private volatile boolean fresh;

  Content(AssetManager assets, File dir, String site) throws Exception {
    this.assets = assets; this.dir = dir; this.site = site;
    baseVersion = new JSONObject(text(all(assets.open("web/version.json")))).getString("version");
    base = parse(text(all(assets.open("web/files.json"))));
    for (Item f : base.values()) inside.put(f.hash, f.path);
    now = base; version = baseVersion;
  }

  boolean fresh() { return fresh; }

  static String text(byte[] b) { return new String(b, StandardCharsets.UTF_8); }
  static byte[] all(InputStream in) throws IOException {
    try (InputStream i = in) { ByteArrayOutputStream o = new ByteArrayOutputStream(); byte[] b = new byte[65536]; for (int n; (n = i.read(b)) > 0; ) o.write(b, 0, n); return o.toByteArray(); }
  }
  static String sha(byte[] b) throws Exception {
    StringBuilder s = new StringBuilder(); for (byte x : MessageDigest.getInstance("SHA-256").digest(b)) s.append(String.format(Locale.ROOT, "%02x", x)); return s.toString();
  }
  static boolean newer(String a, String b) {
    String[] x = a.split("\\."), y = b.split("\\.");
    for (int i = 0; i < 3; i++) { int p = i < x.length ? Integer.parseInt(x[i]) : 0, q = i < y.length ? Integer.parseInt(y[i]) : 0; if (p != q) return p > q; }
    return false;
  }
  static Map<String, Item> parse(String list) throws JSONException {
    JSONObject o = new JSONObject(list); Map<String, Item> m = new LinkedHashMap<>();
    for (Iterator<String> i = o.keys(); i.hasNext(); ) { String p = i.next(); m.put(p, new Item(p, o.getJSONArray(p))); }
    return m;
  }

  private File at(String name) { return new File(dir, name); }
  private JSONObject load(String name) { try { return new JSONObject(text(all(new FileInputStream(at(name))))); } catch (Exception e) { return null; } }
  /** 先写临时文件再改名，写到一半断电也不会留下坏文件。 */
  private void store(String name, byte[] data) throws IOException {
    File to = at(name), part = new File(to.getPath() + ".part"); to.getParentFile().mkdirs();
    try (FileOutputStream o = new FileOutputStream(part)) { o.write(data); o.getFD().sync(); }
    if (!part.renameTo(to)) throw new IOException("写不进 " + name);
  }
  private void store(String name, JSONObject o) throws IOException { store(name, o.toString().getBytes(StandardCharsets.UTF_8)); }
  private File blob(String hash) { return at("blobs/" + hash); }
  private boolean has(Item f) { return inside.containsKey(f.hash) || blob(f.hash).length() == f.size && blob(f.hash).isFile(); }

  synchronized void drop(boolean bad) {
    JSONObject a = load("active.json");
    if (bad && a != null) try { store("bad.json", new JSONObject().put("id", a.optString("id"))); } catch (Exception ignored) { }
    at("active.json").delete(); now = base; version = baseVersion; fresh = false;
  }
  /** 每次打开首页时决定用哪一版。新内容连开两次都没能进首页，就退回自带的。 */
  synchronized void choose() {
    JSONObject a = load("active.json"); now = base; version = baseVersion; fresh = false;
    if (a == null) return;
    try {
      Map<String, Item> files = parse(a.getJSONObject("files").toString());
      if (!newer(a.getString("version"), baseVersion)) { drop(false); return; }
      for (Item f : files.values()) if (!has(f)) { drop(false); return; }
      if (!a.optBoolean("ok")) {
        if (a.optInt("tries") >= TRIES) { drop(true); return; }
        store("active.json", a.put("tries", a.optInt("tries") + 1)); fresh = true;
      }
      now = files; version = a.getString("version");
    } catch (Exception e) { drop(false); }
  }
  synchronized void booted() {
    if (!fresh) return;
    fresh = false;
    try { JSONObject a = load("active.json"); if (a != null) store("active.json", a.put("ok", true)); } catch (Exception ignored) { }
    Set<String> keep = new HashSet<>(); for (Item f : now.values()) keep.add(f.hash);
    File[] old = at("blobs").listFiles(); if (old != null) for (File f : old) if (!keep.contains(f.getName())) f.delete();
  }
  InputStream read(String path) throws IOException {
    Item f = now.get(path); if (f == null) return null;
    String own = inside.get(f.hash);
    return own != null ? assets.open("web/" + own, AssetManager.ACCESS_STREAMING) : new FileInputStream(blob(f.hash));
  }

  /** 30 秒没有新数据才算断了，网慢不算。 */
  private byte[] get(String path, String mark, Step step) throws Exception {
    for (int k = 0; ; k++) {
      HttpURLConnection c = null;
      try {
        c = (HttpURLConnection) new URL(site + path + "?v=" + mark).openConnection();
        c.setConnectTimeout(STALL); c.setReadTimeout(STALL); c.setUseCaches(false);
        if (c.getResponseCode() != 200) throw new IOException(path + " " + c.getResponseCode());
        ByteArrayOutputStream o = new ByteArrayOutputStream(); byte[] b = new byte[65536];
        try (InputStream in = c.getInputStream()) { for (int n; (n = in.read(b)) > 0; ) { o.write(b, 0, n); step.at(o.size()); } }
        return o.toByteArray();
      } catch (IOException e) { step.at(0); if (k == 2) throw e; Thread.sleep(k == 0 ? 1000 : 3000); }
      finally { if (c != null) c.disconnect(); }
    }
  }

  private static final class Next { String version, id, files; List<Item> todo = new ArrayList<>(); long size; boolean reinstall; }
  private Next look() throws Exception {
    JSONObject v = new JSONObject(text(get("version.json", "" + System.currentTimeMillis(), k -> { })));
    Next n = new Next(); n.version = v.getString("version"); n.id = v.getString("files");
    if (!newer(n.version, version)) return null;
    JSONObject bad = load("bad.json");
    if (v.getInt("shell") > SHELL || bad != null && n.id.equals(bad.optString("id"))) { n.reinstall = true; return n; }
    byte[] list = get("files.json", n.id.substring(0, 10), k -> { });
    if (!sha(list).equals(n.id)) throw new IOException("网站正在更新");
    n.files = text(list); Set<String> seen = new HashSet<>();
    for (Item f : parse(n.files).values()) if (!has(f) && seen.add(f.hash)) { n.todo.add(f); n.size += f.wire; }
    return n;
  }
  JSONObject check() throws Exception {
    Next n = look(); if (n == null) return null;
    JSONObject o = new JSONObject().put("version", n.version);
    return n.reinstall ? o.put("reinstall", true) : o.put("size", n.size);
  }
  void update(Step step) throws Exception {
    Next next = look(); if (next == null || next.reinstall) throw new IOException("没有新版");
    Map<String, Double> got = new ConcurrentHashMap<>(); double total = Math.max(1, next.size);
    ExecutorService pool = Executors.newFixedThreadPool(4);
    try {
      List<Future<?>> jobs = new ArrayList<>();
      for (Item f : next.todo) jobs.add(pool.submit(() -> {
        byte[] b = get(f.path, f.hash.substring(0, 10), n -> { got.put(f.path, Math.min(1, n / Math.max(1, f.size)) * f.wire); double s = 0; for (double x : got.values()) s += x; step.at(s / total); });
        if (!sha(b).equals(f.hash)) throw new IOException(f.path + " 校验不对");
        store("blobs/" + f.hash, b); return null;
      }));
      for (Future<?> j : jobs) j.get();
    } finally { pool.shutdownNow(); }
    synchronized (this) { store("active.json", new JSONObject().put("version", next.version).put("id", next.id).put("files", new JSONObject(next.files)).put("tries", 0)); }
  }
}
