// 안드로이드 가상 폰 안에서 도는 손. qa/phone.mjs 가 보낸 명령대로 누르고 화면 나무를 돌려준다. 판정은 하지 않는다.
// 통신은 이 맥의 adb 를 거친 폰 안쪽 소켓으로만 한다. 앱에 인터넷 권한이 없다.
package designdevice.qa;

import android.app.Instrumentation;
import android.app.UiAutomation;
import android.accessibilityservice.AccessibilityServiceInfo;
import android.content.res.Resources;
import android.graphics.Bitmap;
import android.graphics.Rect;
import android.graphics.RectF;
import android.net.LocalServerSocket;
import android.net.LocalSocket;
import android.os.Bundle;
import android.os.Parcelable;
import android.os.SystemClock;
import android.view.InputDevice;
import android.view.KeyEvent;
import android.view.MotionEvent;
import android.view.accessibility.AccessibilityNodeInfo;
import android.view.accessibility.AccessibilityWindowInfo;
import java.io.ByteArrayOutputStream;
import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.nio.ByteBuffer;
import java.util.List;
import org.json.JSONArray;
import org.json.JSONObject;

public final class Runner extends Instrumentation {
  private UiAutomation ui;
  private float d;   // 1dp 가 몇 점인가. 자리는 모두 dp 로 바꿔 보낸다

  @Override public void onCreate(Bundle b) { super.onCreate(b); start(); }

  @Override public void onStart() {
    try {
      ui = getUiAutomation(); d = Resources.getSystem().getDisplayMetrics().density;
      AccessibilityServiceInfo i = ui.getServiceInfo();
      i.flags |= AccessibilityServiceInfo.FLAG_RETRIEVE_INTERACTIVE_WINDOWS | AccessibilityServiceInfo.FLAG_REPORT_VIEW_IDS;
      ui.setServiceInfo(i);
      LocalServerSocket s = new LocalServerSocket("design-device-qa");
      while (true) {
        LocalSocket c = s.accept();
        DataInputStream in = new DataInputStream(c.getInputStream()); DataOutputStream out = new DataOutputStream(c.getOutputStream());
        try {
          while (true) {
            byte[] q = new byte[in.readInt()]; in.readFully(q); JSONObject r = new JSONObject(new String(q, "UTF-8"));
            if (r.getString("do").equals("quit")) { finish(0, new Bundle()); return; }
            byte[] a;
            try { String k = r.getString("do"); a = k.equals("shot") ? shot() : k.equals("raw") ? raw() : run(r).toString().getBytes("UTF-8"); }
            catch (Throwable e) { a = new JSONObject().put("error", String.valueOf(e)).toString().getBytes("UTF-8"); }
            out.writeInt(a.length); out.write(a); out.flush();
          }
        } catch (java.io.EOFException e) { c.close(); }   // 맥 쪽이 끊었다. 다음 연결을 기다린다
      }
    } catch (Throwable e) { Bundle b = new Bundle(); b.putString("error", String.valueOf(e)); finish(1, b); }
  }

  private byte[] shot() throws Exception {
    Bitmap m = ui.takeScreenshot(); if (m == null) throw new Exception("화면을 찍지 못했다");
    if (m.getConfig() != Bitmap.Config.ARGB_8888) m = m.copy(Bitmap.Config.ARGB_8888, false);
    ByteArrayOutputStream o = new ByteArrayOutputStream(1 << 20); m.compress(Bitmap.CompressFormat.PNG, 100, o); m.recycle(); return o.toByteArray();
  }

  /** 색을 재는 데 쓰는 날것 그대로의 화면. PNG 로 줄이고 푸는 데 1초 가까이 걸려서 따로 둔다. 앞 8바이트가 너비와 높이 */
  private byte[] raw() throws Exception {
    Bitmap m = ui.takeScreenshot(); if (m == null) throw new Exception("화면을 찍지 못했다");
    if (m.getConfig() != Bitmap.Config.ARGB_8888) m = m.copy(Bitmap.Config.ARGB_8888, false);
    ByteBuffer b = ByteBuffer.allocate(8 + m.getWidth() * m.getHeight() * 4); b.putInt(m.getWidth()).putInt(m.getHeight()); m.copyPixelsToBuffer(b); m.recycle(); return b.array();
  }

  private double dp(double v) { return Math.round(v / d * 10) / 10.0; }
  private JSONArray box(Rect r) throws Exception { return new JSONArray().put(dp(r.left)).put(dp(r.top)).put(dp(r.width())).put(dp(r.height())); }

  /** 화면 읽기가 단추라고 말할 종류. 숫자는 아이폰 쪽(XCUIElement.ElementType)과 같은 것을 쓴다. 판정을 한 벌로 두려고 */
  private int kind(AccessibilityNodeInfo n) {
    String c = String.valueOf(n.getClassName());
    if (n.isEditable() || c.endsWith("EditText")) return n.isMultiLine() ? 52 : 49;
    if (n.isCheckable() && !c.endsWith("RadioButton") && !c.endsWith("Chip")) return 40;
    if (c.endsWith("SeekBar")) return 33;
    if (c.endsWith("WebView")) return 58;
    if (n.isScrollable()) return 46;
    if (n.isClickable() || c.endsWith("Button")) return 9;
    if (n.getText() != null && n.getText().length() > 0) return 48;
    if (c.endsWith("Image") || c.endsWith("ImageView")) return 43;
    return 1;
  }
  private JSONObject node(AccessibilityNodeInfo n, int depth) throws Exception {
    Rect r = new Rect(); n.getBoundsInScreen(r); JSONObject o = new JSONObject(); int t = kind(n);
    CharSequence desc = n.getContentDescription(), text = n.isShowingHintText() ? null : n.getText();
    o.put("t", t).put("f", box(r)); String l = desc != null && desc.length() > 0 ? desc.toString() : text != null && t != 49 && t != 52 ? text.toString() : "";
    if (l.length() > 0) o.put("l", l);
    if ((t == 49 || t == 52) && text != null) o.put("v", text.toString());
    if (n.getHintText() != null) o.put("p", n.getHintText().toString());
    if (n.getViewIdResourceName() != null) o.put("i", n.getViewIdResourceName());
    if (n.getPaneTitle() != null) o.put("pane", n.getPaneTitle().toString());
    if (!n.isEnabled()) o.put("off", true);
    if (n.isSelected()) o.put("on", true);
    if (n.isCheckable()) o.put("v", n.isChecked() ? "1" : "0");
    if (n.isClickable()) o.put("tap", true);
    if (text != null && text.length() > 0 && t != 49 && t != 52) o.put("x", text.toString());   // 화면에 그려진 글자. 이름(l)은 화면 읽기용 설명일 수 있다
    if (!n.isVisibleToUser()) o.put("hid", true);
    JSONArray k = new JSONArray();
    if (depth < 80) for (int i = 0; i < n.getChildCount(); i++) { AccessibilityNodeInfo c = n.getChild(i); if (c != null) k.put(node(c, depth + 1)); }
    if (k.length() > 0) o.put("c", k);
    return o;
  }

  /** 창이 화면 밖으로 걸쳐 있으면 아직 넘어가는 중이다. 제자리에 올 때까지 2초까지 기다린다 */
  private List<AccessibilityWindowInfo> settled() {
    Rect max = getContext().getSystemService(android.view.WindowManager.class).getMaximumWindowMetrics().getBounds();
    for (int i = 0; ; i++) {
      ui.clearCache(); List<AccessibilityWindowInfo> ws = ui.getWindows(); boolean ok = true;
      for (AccessibilityWindowInfo w : ws) if (w.getType() == AccessibilityWindowInfo.TYPE_APPLICATION) { Rect r = new Rect(); w.getBoundsInScreen(r); ok = r.left >= 0 && r.top >= 0 && r.right <= max.right && r.bottom <= max.bottom; break; }
      if (ok || i >= 20) return ws; SystemClock.sleep(100);
    }
  }

  private JSONObject tree(String want) throws Exception {
    JSONObject o = new JSONObject(); List<AccessibilityWindowInfo> ws = settled(); JSONArray c = new JSONArray(); Rect all = new Rect(), own = new Rect(); String front = null; int mine = 0, top = 0, bottom = 0;
    android.util.DisplayMetrics screen = new android.util.DisplayMetrics(); getContext().getSystemService(android.hardware.display.DisplayManager.class).getDisplay(0).getRealMetrics(screen);
    for (AccessibilityWindowInfo w : ws) {
      Rect r = new Rect(); w.getBoundsInScreen(r); int type = w.getType();
      if (type == AccessibilityWindowInfo.TYPE_INPUT_METHOD) { c.put(new JSONObject().put("t", 19).put("f", ime(w, r))); continue; }
      if (type == AccessibilityWindowInfo.TYPE_SYSTEM && r.height() < 100 * d && r.width() > r.height() * 3) { if (r.top == 0) top = r.height(); else if (r.bottom >= screen.heightPixels) bottom = r.height(); }
      if (type != AccessibilityWindowInfo.TYPE_APPLICATION) continue;
      AccessibilityNodeInfo n = w.getRoot(); if (n == null) continue; String p = String.valueOf(n.getPackageName());
      if (front == null) front = p;   // 창은 위에 있는 것부터 온다
      if (p.contains("permissioncontroller") || p.equals("com.google.android.gms") && !want.equals(p) && front.equals(p)) { JSONArray b = new JSONArray(); buttons(n, b); o.put("alert", new JSONObject().put("label", words(n)).put("buttons", b)); front = want; continue; }
      if (!p.equals(want)) continue;
      all.union(r); if (mine++ > 0) continue;   // 맨 위 창만 본다. 창이 떠 있으면 그 뒤의 것은 눌리지 않는다
      JSONObject one = node(n, 0); one.put("t", 4); c.put(one); own = r;
    }
    o.put("front", String.valueOf(front));
    if (want.equals(front) || o.has("alert")) o.put("tree", new JSONObject().put("t", 2).put("f", box(all)).put("c", c));
    o.put("bars", new JSONArray().put(dp(top)).put(dp(bottom))).put("screen", new JSONArray().put(dp(screen.widthPixels)).put(dp(screen.heightPixels)));
    if (bottom == 0) try { android.graphics.Insets q = getContext().createWindowContext(getContext().getSystemService(android.hardware.display.DisplayManager.class).getDisplay(0), 2, null).getSystemService(android.view.WindowManager.class).getMaximumWindowMetrics().getWindowInsets().getInsetsIgnoringVisibility(android.view.WindowInsets.Type.systemBars()); bottom = q.bottom; if (top == 0) top = q.top; o.put("bars", new JSONArray().put(dp(top)).put(dp(bottom))); } catch (Throwable e) { o.put("barsError", String.valueOf(e)); }
    if (mine > 0 && (own.width() < screen.widthPixels * 0.98 || own.height() < screen.heightPixels * 0.8)) o.put("dialog", true);
    return o;
  }
  /** 자판 창은 화면 전체로 잡히기도 해서, 자판이 실제로 그려진 자리를 찾는다 */
  private JSONArray ime(AccessibilityWindowInfo w, Rect r) throws Exception { Rect u = null; AccessibilityNodeInfo n = w.getRoot(); if (n != null) u = keys(n, null); return box(u != null ? u : r); }
  private Rect keys(AccessibilityNodeInfo n, Rect u) { Rect r = new Rect(); n.getBoundsInScreen(r); if (n.getChildCount() == 0 && r.width() > 0 && r.height() > 0 && n.isVisibleToUser()) { if (u == null) u = new Rect(r); else u.union(r); } for (int i = 0; i < n.getChildCount(); i++) { AccessibilityNodeInfo c = n.getChild(i); if (c != null) u = keys(c, u); } return u; }
  /** 말줄임표로 잘린 글자. 글자마다 자리를 물어 끝 글자가 그려지지 않았으면 잘린 것이다 */
  private void cut(AccessibilityNodeInfo n, JSONArray a) throws Exception {
    CharSequence t = n.getText(); String k = AccessibilityNodeInfo.EXTRA_DATA_TEXT_CHARACTER_LOCATION_KEY;
    if (t != null && t.length() > 1 && !n.isEditable() && n.isVisibleToUser() && n.getAvailableExtraData().contains(k)) {
      Bundle b = new Bundle(); int len = Math.min(t.length(), 400); b.putInt(AccessibilityNodeInfo.EXTRA_DATA_TEXT_CHARACTER_LOCATION_ARG_START_INDEX, len - 1); b.putInt(AccessibilityNodeInfo.EXTRA_DATA_TEXT_CHARACTER_LOCATION_ARG_LENGTH, 1);
      if (t.length() <= 400 && n.refreshWithExtraData(k, b)) { Parcelable[] p = n.getExtras().getParcelableArray(k); RectF q = p != null && p.length > 0 ? (RectF) p[0] : null; Rect r = new Rect(); n.getBoundsInScreen(r); a.put(new JSONObject().put("l", t.toString()).put("f", box(r)).put("last", q == null ? JSONObject.NULL : new JSONArray().put(dp(q.left)).put(dp(q.top)).put(dp(q.width())).put(dp(q.height())))); }
    }
    for (int i = 0; i < n.getChildCount(); i++) if (n.getChild(i) != null) cut(n.getChild(i), a);
  }
  private String words(AccessibilityNodeInfo n) { StringBuilder b = new StringBuilder(); if (n.getText() != null && !n.isClickable()) b.append(n.getText()).append(' '); for (int i = 0; i < n.getChildCount(); i++) if (n.getChild(i) != null) b.append(words(n.getChild(i))); return b.toString(); }
  private void buttons(AccessibilityNodeInfo n, JSONArray a) throws Exception { if (n.isClickable() && n.getText() != null) { Rect r = new Rect(); n.getBoundsInScreen(r); a.put(new JSONObject().put("l", n.getText().toString()).put("x", dp(r.centerX())).put("y", dp(r.centerY()))); } for (int i = 0; i < n.getChildCount(); i++) if (n.getChild(i) != null) buttons(n.getChild(i), a); }

  private void touch(int act, long down, double x, double y) { MotionEvent e = MotionEvent.obtain(down, SystemClock.uptimeMillis(), act, (float) x * d, (float) y * d, 0); e.setSource(InputDevice.SOURCE_TOUCHSCREEN); ui.injectInputEvent(e, true); e.recycle(); }

  private JSONObject run(JSONObject c) throws Exception {
    long t = SystemClock.uptimeMillis();
    switch (c.getString("do")) {
      case "tree": return tree(c.getString("bundle"));
      case "tap": case "press": touch(MotionEvent.ACTION_DOWN, t, c.getDouble("x"), c.getDouble("y")); SystemClock.sleep(50); touch(MotionEvent.ACTION_UP, t, c.getDouble("x"), c.getDouble("y")); return new JSONObject();
      case "drag": {
        double x = c.getDouble("x"), y = c.getDouble("y"), x2 = c.getDouble("x2"), y2 = c.getDouble("y2"); touch(MotionEvent.ACTION_DOWN, t, x, y);
        for (int i = 1; i <= 20; i++) { SystemClock.sleep(12); touch(MotionEvent.ACTION_MOVE, t, x + (x2 - x) * i / 20, y + (y2 - y) * i / 20); }
        SystemClock.sleep(120); touch(MotionEvent.ACTION_UP, t, x2, y2); return new JSONObject();   // 멈췄다 떼서 화면이 미끄러지지 않게
      }
      case "cut": { JSONArray a = new JSONArray(); for (AccessibilityWindowInfo w : ui.getWindows()) { AccessibilityNodeInfo n = w.getRoot(); if (w.getType() == AccessibilityWindowInfo.TYPE_APPLICATION && n != null) { if (c.getString("bundle").contentEquals(n.getPackageName())) cut(n, a); break; } } return new JSONObject().put("found", a); }
      case "back": ui.performGlobalAction(android.accessibilityservice.AccessibilityService.GLOBAL_ACTION_BACK); return new JSONObject();
      default: return new JSONObject().put("error", "모르는 명령");
    }
  }
}
