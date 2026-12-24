// 폰 화면 나무를 읽고 판정하는 함수. 가상 폰 없이도 시험할 수 있게 떼어 두었다(tests/qa.mjs). 재고 누르는 쪽은 qa/phone.mjs
export const T = { button: 9, keyboard: 19, nav: 21, tab: 22, status: 25, slider: 33, seg: 37, picker: 38, wheel: 39, switch: 40, toggle: 41, link: 42, image: 43, search: 45, scroll: 46, text: 48, field: 49, secure: 50, view: 52, web: 58, cell: 75, table: 26, coll: 32 };
const NAME = { 9: '단추', 40: '스위치', 41: '스위치', 42: '링크', 75: '줄', 48: '글자', 49: '입력칸', 50: '입력칸', 52: '입력칸', 45: '찾기 칸', 43: '그림' };
export const mid = (n) => [n.f[0] + n.f[2] / 2, n.f[1] + n.f[3] / 2], what = (n) => `${NAME[n.t] ?? '덩어리'} "${(n.l || n.i || n.p || n.v || '이름 없음').replace(/\s+/g, ' ').slice(0, 24)}"`;
const over = (a, b) => { const w = Math.min(a[0] + a[2], b[0] + b[2]) - Math.max(a[0], b[0]), h = Math.min(a[1] + a[3], b[1] + b[3]) - Math.max(a[1], b[1]); return w > 0 && h > 0 ? w * h : 0; };
export function flatten(tree) { const out = []; const go = (n, up) => { n.up = up; n.k = out.length; out.push(n); for (const c of n.c ?? []) go(c, n); n.end = out.length; }; go(tree, null); return out; }
export const inside = (n, ...types) => { for (let p = n.up; p; p = p.up) if (types.includes(p.t)) return p; return null; };
export const SCROLL = [T.scroll, T.table, T.coll, T.web];
export function tappables(all, [W, H]) {
  const kb = all.find((n) => n.t === T.keyboard && n.f[3] > 100);
  return all.filter((n) => {
    if (kb && mid(n)[1] > kb.f[1]) return false;   // 자판 밑에 깔린 것과 자판의 언어, 받아쓰기 단추
    if (n.off || !n.f[2] || !n.f[3] || n.f[2] > W * 0.98 && n.f[3] > H * 0.5 || inside(n, T.keyboard, T.status) || /스크롤 막대|scroll bar/i.test(n.l ?? '')) return false;
    if ([T.button, T.switch, T.toggle, T.link].includes(n.t)) return !inside(n, T.button) && !(inside(n, T.switch));
    const kids = all.slice(n.k + 1, n.end);
    if (n.t === T.cell) return !kids.some((k) => [T.button, T.switch, T.link, T.field].includes(k.t));
    // React Native 의 누르는 상자는 종류 없이 이름만 있는 덩어리로 온다. 누를 수 있는지 확실하지 않다
    if (n.t === 1 && n.l && !kids.some((k) => k.l) && n.f[3] < H * 0.4 && n.f[3] >= 20) { n.maybe = true; return true; }
    return false;
  });
}
const BACK = /^(뒤로|이전|돌아가기|back|go back|닫기|취소|close|cancel|dismiss|done|완료)/i;
export const CLOSE = /^(닫기|취소|close|cancel|dismiss|done|완료)/i;
/** 누르는 자리. 단추 속이 단추보다 넓으면 그만큼 눌리게 만든 것이다 */
const room = (n, all) => { const k = [n, ...all.slice(n.k + 1, n.end)].map((x) => x.f), x = Math.min(...k.map((f) => f[0])), y = Math.min(...k.map((f) => f[1])); return [Math.max(...k.map((f) => f[0] + f[2])) - x, Math.max(...k.map((f) => f[1] + f[3])) - y]; };
/** 화면이 아니라 화면 위에 뜬 작은 메뉴인가. 폰의 메뉴가 뜨면 나무에는 메뉴 칸만 남는다 */
export function popup(all, [W, H]) { const v = tappables(all, [W, H]); return v.length > 0 && !all.some((n) => [T.nav, T.tab, T.text, T.field].includes(n.t) && n.f[2] && !v.some((b) => b.k < n.k && n.k < b.end)) && v.every((n) => n.f[2] < W * 0.8) && Math.max(...v.map((n) => n.f[1] + n.f[3])) - Math.min(...v.map((n) => n.f[1])) < H * 0.7; }
export const words = (all) => new Set(all.filter((n) => (n.t === T.text || n.l && n.t !== 2) && !inside(n, T.keyboard) && n.t !== T.keyboard && n.f[1] < 5000).map((n) => (n.l ?? '').replace(/\d+/g, '#')).filter(Boolean));
const navId = (all) => { const n = all.find((x) => x.t === T.nav); return n?.i ?? n?.l ?? ''; };
export function sameScreen(a, b) { if (navId(a) !== navId(b)) return false; const x = words(a), y = words(b); if (!x.size && !y.size) return true; const both = [...x].filter((w) => y.has(w)).length; return both / Math.max(1, Math.min(x.size, y.size)) >= 0.6 && both / Math.max(x.size, y.size) >= 0.4; }
export const sigOf = (all) => JSON.stringify(all.filter((n) => n.t !== T.status && !inside(n, T.status)).map((n) => [n.t, n.l, n.v, n.on, n.off, n.f.map(Math.round)]));
export const titleOf = (all) => { const nav = navId(all); if (nav) return nav; const ok = (n) => n.t === T.text && !inside(n, T.button, T.tab) && /[^\d\s.,:%~-]/.test(n.l ?? ''), t = all.find((n) => ok(n) && n.f[1] >= 44 && n.f[1] < 120 && n.f[0] < 60) ?? all.filter((n) => ok(n) && n.f[1] < 320 && n.f[1] > 40).sort((a, b) => b.f[3] - a.f[3])[0]; return (t?.l ?? '이름 없는 화면').replace(/\s+/g, ' ').slice(0, 20); };
/** 아래 탭 가운데 고른 것 */
/** 애플이 띄우는 화면(사진 고르기, 연락처, 공유, 메일). 앱이 만든 것이 아니라 재지 않는다 */
export const apples = (all) => all.some((n) => /^(PUPicker|PHPicker|PXG|CNContact|SFSafari|MFMail|MFMessage|UIDocument|DOC|UIActivity|ActivityListView)/.test(n.i ?? ''));
export const tabOn = (all) => all.find((n) => n.on && inside(n, T.tab))?.l;
export const isTab = (n, taps, H) => !!inside(n, T.tab) || (n.f[1] > H - 100 && taps.filter((o) => Math.abs(o.f[1] - n.f[1]) < 3 && Math.abs(o.f[2] - n.f[2]) < 6).length >= 3);
export function findBack(all, size, parent) {
  const top = tappables(all, size).filter((n) => !isTab(n, tappables(all, size), size[1])), was = parent && parent.map((p) => `${p.l ?? ''}|${p.f.map(Math.round)}`);
  const known = (n) => was && !BACK.test(n.l ?? '') && was.includes(`${n.l ?? ''}|${n.f.map(Math.round)}`) && !parent.hadBack;   // 앞 화면에도 똑같이 있던 것(프로필, 메뉴)은 뒤로 가기가 아니다
  return top.find((n) => n.i === 'BackButton') ?? top.find((n) => { const [x, y] = mid(n); return x < 110 && y < 140 && !known(n); }) ?? top.find((n) => BACK.test(n.l ?? '')) ?? null;
}

// ─── 가만히 있는 화면에서 보이는 것 ─────────────────────────────────────────
export function still(all, size) {
  const [W, H] = size, out = [], taps = tappables(all, size), seen = (n) => n.f[1] + n.f[3] > 0 && n.f[1] < H && n.f[0] < W && n.f[0] + n.f[2] > 0;
  for (const n of taps) {
    if (!seen(n) || n.maybe && n.f[3] < 8) continue; const [, y] = mid(n), sys = inside(n, T.nav, T.tab, T.seg, T.picker, 51);
    const [rw, rh] = room(n, all), small = Math.min(rw, rh);
    if (small < (inside(n, T.cell) || n.t === T.cell ? 40 : 43.5) && !sys && !n.maybe && !inside(n, T.text)) {
      out.push({ code: 'PHIT1', sev: small < 24 ? 'fail' : 'warn', at: what(n), msg: `누를 자리가 ${Math.round(rw)}x${Math.round(rh)} 이다(44x44 권장)` });
    }
    if (!sys && !inside(n, ...SCROLL) && (y > H - 24 || y < 50)) out.push({ code: 'PHIT2', sev: 'fail', at: what(n), msg: y < 50 ? '화면 맨 위 시계와 카메라 자리에 걸려 있다' : '화면 맨 아래 홈 막대 자리에 걸려 있다. 누르다 앱이 나가진다' });
  }
  // 글자를 덮은 단추. 스크롤되는 글자 위에 떠 있는 막대는 지나가는 것이므로 뺀다
  for (const t of all) { if (t.t !== T.text || !t.l || !seen(t) || inside(t, T.keyboard, T.status, T.nav, T.tab)) continue;
    for (const b of taps) { if (b.k <= t.k && t.k < b.end || t.k <= b.k && b.k < t.end || !seen(b) || (inside(t, ...SCROLL) ?? null) !== (inside(b, ...SCROLL) ?? null) || b.f[2] > W * 0.98) continue;
      const r = over(t.f, b.f) / (t.f[2] * t.f[3]);   // 나무의 순서는 겹친 순서가 아니다. 거의 다 단추 안에 있으면 단추에 얹은 이름으로 본다
      if (r > 0.12 && r < 0.9) { out.push({ code: 'PCOV1', sev: 'fail', at: what(t), msg: `글자의 ${Math.round(r * 100)}% 가 ${what(b)} 과 겹친다` }); break; } } }
  return out;
}
const AUD = { 1: 'PCON1', 4: 'PHIT1', 8: 'PNAME1', 65536: 'PBIG2', 131072: 'PTXT1' };
const SAY = { PCON1: '글자와 바탕의 대비가 모자라다', PNAME1: '화면 읽기가 말할 이름이 없다', PTXT1: '글자가 잘려 보일 수 있다. 화면을 보고 확인한다' };
export function apple(found, [W, H]) {   // 애플 검사의 결과. "거의 통과" 는 세지 않고, 자리와 글자 크기는 우리 쪽에서 따로 잰다
  return found.filter((f) => !/nearly/i.test(f.say) && SAY[AUD[f.type]] && f.t !== 0 && f.f[1] < H && f.f[1] + f.f[3] > 0 && f.f[0] < W).map((f) => ({ code: AUD[f.type], sev: AUD[f.type] === 'PCON1' ? 'fail' : 'warn', box: f.f, at: what(f), msg: `${SAY[AUD[f.type]]}(애플 검사)` }));
}
/** 글자를 키웠을 때. base 는 보통 크기의 같은 화면 */
export function grown(all, base, [W, H]) {
  const out = [], tx = (l) => l.filter((n) => n.t === T.text && n.l && n.f[2] && !inside(n, T.nav, T.tab, T.status, T.keyboard)), A = tx(all), B = tx(base);
  const pairs = A.map((a) => [a, B.find((b) => b.l === a.l)]).filter(([, b]) => b);
  for (const [a, b] of pairs) if (a.f[3] < b.f[3] * 1.05 && a.f[2] < b.f[2] * 1.05 && b.f[3] < 60) out.push({ code: 'PBIG2', sev: 'warn', at: what(a), msg: '폰에서 글자를 키워도 이 글자는 그대로다' });
  const hit = (l) => { const s = new Set(); for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) { const p = l[i], r = l[j]; if (r.k < p.end || p.f[1] > H || r.f[1] > H) continue; if (over(p.f, r.f) > 0.1 * Math.min(p.f[2] * p.f[3], r.f[2] * r.f[3])) s.add(`${p.l}\n${r.l}`); } return s; };
  const was = hit(B); for (const k of hit(A)) if (!was.has(k)) { const [x, y] = k.split('\n'); out.push({ code: 'PBIG1', sev: 'fail', at: `글자 "${x.slice(0, 24)}"`, msg: `폰에서 글자를 키우면 "${y.slice(0, 20)}" 와 겹친다` }); }
  for (const n of [...A, ...tappables(all, [W, H])]) { const b = base.find((o) => o.l === n.l && o.t === n.t); if (!b || inside(n, T.nav, T.tab)) continue;
    if (n.f[0] + n.f[2] > W + 3 && b.f[0] + b.f[2] <= W + 3) out.push({ code: 'PBIG1', sev: 'fail', at: what(n), msg: '폰에서 글자를 키우면 옆으로 넘친다' });
    else if (!inside(n, ...SCROLL) && n.t !== T.text && mid(n)[1] > H - 10 && mid(b)[1] <= H - 10) out.push({ code: 'PBIG1', sev: 'fail', at: what(n), msg: '폰에서 글자를 키우면 화면 아래로 밀려 닿을 수 없다' }); }
  return out;
}
