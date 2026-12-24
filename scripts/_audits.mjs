// _audits — 페이지 안에서 도는 검사 함수. measure-render(시안과 화면을 잰다)와 qa/walk(구현된 화면을 눌러 본다)가 같이 쓴다.
// 두 벌이 되면 한쪽이 먼저 틀리므로 정의는 여기 한 곳에만 둔다 (2026-12-23 에 measure-render 에서 떼어 냈다).

// 스크립트로 돌리는 움직임(element.animate, Web Animations)은 `animation:none` 스타일로 꺼지지 않는다.
// 끝이 있는 것은 끝 모습으로 보내고 잰다. 릴매치 목업 2026-11-28: 여러 방향에서 날아와 붙는 타일 40장을 날아가는 도중에 재서
// 서로 「가렸다」·「겹쳤다」 75건이 나왔다(다 붙은 화면에는 0건). 끝이 없는 것(계속 도는 장식)은 건드리지 않는다 — 그것은 M4 가 본다.
export const SETTLE_ANIMATIONS = () => {
  let n = 0;
  for (const a of document.getAnimations()) {
    try { const t = a.effect && a.effect.getComputedTiming ? a.effect.getComputedTiming() : null;
      if (t && Number.isFinite(t.endTime) && a.playState !== 'finished') { a.finish(); n++; } } catch { /* 끝낼 수 없는 것은 둔다 */ }
  }
  return n;
};

// ─── 페이지 안에서 도는 감사 — 자기완결이어야 한다 ──────────────────────────
// 문자열로 넘기지 않고 함수로 넘긴다. 바깐 스코프를 쓰면 조용히 undefined 가 된다.
export const AUDIT = () => {
  const srgb = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const lum = ([r, g, b]) => 0.2126 * srgb(r / 255) + 0.7152 * srgb(g / 255) + 0.0722 * srgb(b / 255);
  const ratio = (a, b) => {
    const [hi, lo] = lum(a) > lum(b) ? [lum(a), lum(b)] : [lum(b), lum(a)];
    return (hi + 0.05) / (lo + 0.05);
  };
  const parse = (s) => {
    // 브라우저는 color-mix() 나 넓은 색 공간 값을 rgb() 가 아니라 `color(srgb 0.78 0.78 0.78 / 0.5)` 로 돌려준다(값이 0~1).
    // 숫자만 뽑아 0~255 로 읽으면 거의 검정이 되어 어두운 바탕 위 밝은 글자가 1:1 로 나온다(릴매치 목업 2026-11-27, 오탐 26건).
    s = String(s).trim();
    const m = s.match(/^rgba?\(([^)]*)\)$/i);
    if (m) { const p = m[1].split(/[\s,/]+/).filter(Boolean).map((t) => (t.endsWith('%') ? parseFloat(t) : +t)); return p.length >= 3 && p.every((n) => !Number.isNaN(n)) ? [p[0], p[1], p[2], p[3] === undefined ? 1 : (/%\s*$/.test(m[1]) ? p[3] / 100 : p[3])] : null; }
    const c = s.match(/^color\(\s*srgb\s+([^)]*)\)$/i);
    if (c) { const p = c[1].split(/[\s/]+/).filter(Boolean).map((t) => (t === 'none' ? 0 : t.endsWith('%') ? parseFloat(t) / 100 : +t)); return p.length >= 3 && p.every((n) => !Number.isNaN(n)) ? [p[0] * 255, p[1] * 255, p[2] * 255, p[3] === undefined ? 1 : p[3]] : null; }
    // 그 밖의 색 공간(oklch, lab, display-p3 ...)은 캔버스에 칠해 sRGB 로 읽는다. 못 읽으면 재지 않는다(null)
    try {
      const cv = (parse.cv ||= Object.assign(document.createElement('canvas'), { width: 1, height: 1 })), cx = cv.getContext('2d', { willReadFrequently: true });
      cx.clearRect(0, 0, 1, 1); cx.fillStyle = '#010203'; cx.fillStyle = s; if (cx.fillStyle === '#010203') return null;
      cx.fillRect(0, 0, 1, 1); const d = cx.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255];
    } catch { return null; }
  };
  // 알파 합성 — 위에서 아래로 쌓인 반투명을 실제 색으로 만든다.
  // 이것이 없으면 rgba(0,0,0,.04) 카드 위의 텍스트를 흰 배경으로 잘못 잰다.
  const over = (fg, bg) => {
    const a = fg[3];
    return [0, 1, 2].map((i) => Math.round(fg[i] * a + bg[i] * (1 - a))).concat(1);
  };
  // ★ **그라디언트 바탕을 읽는다** (2026-10-12 수정 — 실측 오탐).
  // control_tower S3 의 「비해당」 상자는 **밝은 빗금**(`repeating-linear-gradient`)을 자기 바탕으로
  // 깔고 반전 카드(#101418) 안에 있었다. `backgroundColor` 만 보면 빗금을 투명으로 읽고
  // 그 뒤의 검은 카드와 비교해 **1.93:1** 을 냈다 — 실제는 8:1 이다.
  // 그라디언트를 만나면 그 **색 정지점마다** 바탕 후보를 만들고 **가장 나쁜 쌍**을 잰다.
  // 이미지(`url()`)는 색을 알 수 없으므로 **null = 이 요소는 미측정**이다. 추측하지 않는다.
  const stopsOf = (cs) => {
    const bi = cs.backgroundImage;
    if (!bi || bi === 'none') return [];
    if (/url\(/.test(bi)) return null;
    return (bi.match(/(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)/g) || []).map(parse).filter(Boolean);
  };
  const effectiveBgs = (el) => {
    const stack = [];
    let floor = null;          // 그라디언트를 만나면 그 정지점들이 바닥이 된다
    for (let n = el; n; n = n.parentElement) {
      const cs = getComputedStyle(n);
      const stops = stopsOf(cs);
      if (stops === null) return null;
      const c = parse(cs.backgroundColor);
      if (stops.length) {
        // 그라디언트는 backgroundColor 위에 그려진다 — 정지점이 불투명하면 거기서 멈춘다
        const under = (c && c[3] > 0) ? c : null;
        floor = stops.map((st) => (st[3] >= 1 || !under ? st : over(st, under)));
        if (stops.every((st) => st[3] >= 1) || (under && under[3] >= 1)) break;
        floor = null;          // 반투명 그라디언트 위에 바탕이 없으면 아래로 계속 내려간다
      }
      if (c && c[3] > 0) { stack.push(c); if (c[3] >= 1) break; }
    }
    const base = parse(getComputedStyle(document.documentElement).backgroundColor);
    const bottoms = floor || [(base && base[3] >= 1) ? base : [255, 255, 255, 1]];
    return bottoms.map((b) => {
      let out = b[3] >= 1 ? b : over(b, [255, 255, 255, 1]);
      for (let i = stack.length - 1; i >= 0; i--) out = over(stack[i], out);
      return out;
    });
  };
  const name = (el) => {
    const id = el.id ? `#${el.id}` : '';
    const cls = typeof el.className === 'string' && el.className.trim()
      ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '';
    const txt = (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 22);
    return `${el.tagName.toLowerCase()}${id}${cls}${txt ? ` "${txt}"` : ''}`;
  };
  const visible = (el) => {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return false;
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1;
  };
  // 자기 자신이 직접 가진 텍스트가 있는 요소만 — 부모를 세면 같은 글자를 여러 번 센다.
  const hasOwnText = (el) => [...el.childNodes]
    .some((n) => n.nodeType === 3 && n.textContent.trim().length > 0);

  const need = (cs) => {
    const px = parseFloat(cs.fontSize);
    const w = parseInt(cs.fontWeight, 10) || 400;
    // WCAG AA — 24px 이상 보통, 18.66px 이상 굵게 는 대형(3:1)
    return (px >= 24 || (px >= 18.66 && w >= 700)) ? 3 : 4.5;
  };

  // 구분 기호만 있는 글자(`·` `|` `/` `—`)는 **장식**이다 — WCAG 1.4.3 도 장식은 뺀다.
  // 실측: 메타 줄의 `span.sep "·"` 가 1.73:1 로 걸렸다. 의도적으로 흐린 구분점이고
  // 정보를 싣지 않는다. 글자가 하나라도 섞이면(예: `· 2일 지남`) 그대로 잰다.
  const ownText = (el) => [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('');
  const DECOR = /^[\s·•∙|/\\\-–—]+$/;

  const out = [];
  for (const el of (window.__ddScope ? window.__ddScope.querySelectorAll('*') : document.querySelectorAll('body *'))) {
    if (!visible(el) || !hasOwnText(el)) continue;
    if (DECOR.test(ownText(el))) continue;
    const cs = getComputedStyle(el);
    const fg0 = parse(cs.color);
    if (!fg0) continue;
    const bgs = effectiveBgs(el);
    if (!bgs) continue;        // 이미지 바탕 — 색을 모른다
    let bg = bgs[0], fg = fg0[3] < 1 ? over(fg0, bg) : fg0, r = ratio(fg, bg);
    for (const b of bgs.slice(1)) {          // 가장 나쁜 정지점
      const f = fg0[3] < 1 ? over(fg0, b) : fg0;
      const rr = ratio(f, b);
      if (rr < r) { bg = b; fg = f; r = rr; }
    }
    // 도형 기호 한 글자(◆▲●■★)는 글이 아니라 **그래픽**이다 — WCAG 1.4.11 비텍스트 3:1.
    // 실측: 토스형 시안의 늦음 ◆ (원색 #f04452, 3.71:1)를 4.5 로 걸었다. 그 시안은
    // 글자에는 #d22030(5.26:1)을 쓰고 원색을 도형에만 남겼다 — 바로 이 구분을 지킨 것이다.
    const GLYPH = /^\s*[\u25A0-\u25FF\u2605\u2606\u2B1F-\u2B2F]\s*$/;
    const n = GLYPH.test(ownText(el)) ? 3 : need(cs);
    if (r < n) {
      out.push({
        kind: 'contrast', at: name(el),
        ratio: +r.toFixed(2), need: n,
        fg: `rgb(${fg.slice(0, 3).join(',')})`, bg: `rgb(${bg.slice(0, 3).join(',')})`,
        size: cs.fontSize, weight: cs.fontWeight,
      });
    }
  }
  return out;
};

// ─── 비텍스트 대비 — 글자가 아닌 UI 요소 3:1 (WCAG 1.4.11 · 불변항 Ⅰ-1) ─────────
// ★ 신설 사유 (2026-10-12 실측): control_tower 검수에서 빈 체크 원 테두리가 **1.46:1** 이었다
// (교체 전에도 1.8:1). 게이트는 통과를 냈고, 그 세션이 **손으로 계산해서** 찾았다.
// 불변항 Ⅰ-1 은 「비텍스트 UI 요소(보더·아이콘·포커스링·상태 표시) 3:1」 을 이미 적고 있었다 —
// **승인된 규칙에 검출기가 없던 것**이다 (D-23 과 같은 빚).
//
// 범위를 일부러 좁혔다 — 오탐이 범위보다 빨리 자라지 않게.
//   ① 체크·라디오·스위치 (`appearance:none` 으로 직접 그린 것만 — 네이티브는 브라우저가 그린다)
//      식별 단서 = 테두리 또는 자기 바탕. **둘 중 나은 쪽**이 주변 바탕과 3:1 이면 통과
//   ② 글자 없이 아이콘(svg)만 있는 버튼·링크 — 아이콘의 stroke/fill 대 바탕
// 텍스트 입력칸은 넣지 않았다 — 채움형 입력칸(토스형 `#f2f4f6` on 흰색)은 라벨·위치로
// 식별되고, 1.4.11 도 그 경우 경계를 요구하지 않는다. 넣으면 사용자가 고른 체계가 매번 걸린다.
export const NONTEXT_AUDIT = () => {
  const srgb = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const lum = ([r, g, b]) => 0.2126 * srgb(r / 255) + 0.7152 * srgb(g / 255) + 0.0722 * srgb(b / 255);
  const ratio = (a, b) => {
    const [hi, lo] = lum(a) > lum(b) ? [lum(a), lum(b)] : [lum(b), lum(a)];
    return (hi + 0.05) / (lo + 0.05);
  };
  const parse = (s) => {
    // 브라우저는 color-mix() 나 넓은 색 공간 값을 rgb() 가 아니라 `color(srgb 0.78 0.78 0.78 / 0.5)` 로 돌려준다(값이 0~1).
    // 숫자만 뽑아 0~255 로 읽으면 거의 검정이 되어 어두운 바탕 위 밝은 글자가 1:1 로 나온다(릴매치 목업 2026-11-27, 오탐 26건).
    s = String(s).trim();
    const m = s.match(/^rgba?\(([^)]*)\)$/i);
    if (m) { const p = m[1].split(/[\s,/]+/).filter(Boolean).map((t) => (t.endsWith('%') ? parseFloat(t) : +t)); return p.length >= 3 && p.every((n) => !Number.isNaN(n)) ? [p[0], p[1], p[2], p[3] === undefined ? 1 : (/%\s*$/.test(m[1]) ? p[3] / 100 : p[3])] : null; }
    const c = s.match(/^color\(\s*srgb\s+([^)]*)\)$/i);
    if (c) { const p = c[1].split(/[\s/]+/).filter(Boolean).map((t) => (t === 'none' ? 0 : t.endsWith('%') ? parseFloat(t) / 100 : +t)); return p.length >= 3 && p.every((n) => !Number.isNaN(n)) ? [p[0] * 255, p[1] * 255, p[2] * 255, p[3] === undefined ? 1 : p[3]] : null; }
    // 그 밖의 색 공간(oklch, lab, display-p3 ...)은 캔버스에 칠해 sRGB 로 읽는다. 못 읽으면 재지 않는다(null)
    try {
      const cv = (parse.cv ||= Object.assign(document.createElement('canvas'), { width: 1, height: 1 })), cx = cv.getContext('2d', { willReadFrequently: true });
      cx.clearRect(0, 0, 1, 1); cx.fillStyle = '#010203'; cx.fillStyle = s; if (cx.fillStyle === '#010203') return null;
      cx.fillRect(0, 0, 1, 1); const d = cx.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255];
    } catch { return null; }
  };
  const over = (f, b) => [0, 1, 2].map((i) => Math.round(f[i] * f[3] + b[i] * (1 - f[3]))).concat(1);
  // 요소 **뒤의** 바탕 — 자기 자신은 빼고 부모부터 쌓는다. 그라디언트·이미지면 null(미측정).
  const behind = (el) => {
    const st = [];
    for (let n = el.parentElement; n; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.backgroundImage && cs.backgroundImage !== 'none') return null;
      const c = parse(cs.backgroundColor);
      if (c && c[3] > 0) { st.push(c); if (c[3] >= 1) break; }
    }
    const base = parse(getComputedStyle(document.documentElement).backgroundColor);
    let o = (base && base[3] >= 1) ? base : [255, 255, 255, 1];
    for (let i = st.length - 1; i >= 0; i--) o = over(st[i], o);
    return o;
  };
  const vis = (el) => {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return false;
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1;
  };
  // 묶음 키는 **모양**(태그·클래스·상태·색)이다 — 행마다 다른 aria-label 을 넣으면
  // 같은 체크 원 하나가 행 수만큼 줄이 된다 (실측: 아트보드 10장에서 176줄). 이름은 예시로만 붙인다.
  const label = (el) => {
    const cls = typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/)[0] : '';
    return `${el.tagName.toLowerCase()}${cls}${el.tagName === 'INPUT' && el.type ? `[${el.type}]` : ''}`;
  };
  const groups = new Map();
  const add = (o) => {
    const k = `${o.what}|${o.at}|${o.ratio}|${o.fg}|${o.bg}`;
    const g = groups.get(k);
    if (g) g.count++; else groups.set(k, { ...o, count: 1 });
  };
  const rgb = (c) => `rgb(${c.slice(0, 3).join(',')})`;

  // ① 체크·라디오·스위치
  const checks = document.querySelectorAll('input[type=checkbox], input[type=radio], [role=checkbox], [role=radio], [role=switch]');
  for (const el of checks) {
    if (!vis(el)) continue;
    const cs = getComputedStyle(el);
    if (el.tagName === 'INPUT' && cs.appearance !== 'none' && cs.webkitAppearance !== 'none') continue;
    const bg = behind(el);
    if (!bg) continue;
    const cands = [];
    const bw = parseFloat(cs.borderTopWidth) || 0;
    const bc = parse(cs.borderTopColor);
    if (bw >= 1 && cs.borderTopStyle !== 'none' && bc && bc[3] > 0) cands.push({ c: over(bc, bg), via: '테두리' });
    const own = parse(cs.backgroundColor);
    if (own && own[3] > 0) cands.push({ c: over(own, bg), via: '바탕' });
    if (!cands.length) continue;               // 그릴 단서가 없다 — 다른 방식(::before 등). 추측하지 않는다
    const best = cands.map((x) => ({ ...x, r: ratio(x.c, bg) })).sort((a, b) => b.r - a.r)[0];
    const state = el.checked || el.getAttribute('aria-checked') === 'true' ? '켜짐' : '꺼짐';
    if (best.r < 3) add({ kind: 'nontext', what: `${state} 상태 ${best.via}`, at: label(el), example: (el.getAttribute('aria-label') || el.closest('label, li, tr, [role=row]')?.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 24), ratio: +best.r.toFixed(2), need: 3, fg: rgb(best.c), bg: rgb(bg) });
  }

  // ② 아이콘만 있는 버튼·링크
  for (const el of document.querySelectorAll('button, a[href], [role=button]')) {
    if (!vis(el)) continue;
    if ((el.textContent || '').trim()) continue;   // 글자가 있으면 글자가 식별 단서다
    const svg = el.querySelector('svg');
    if (!svg || !vis(svg)) continue;
    const shape = svg.querySelector('path, circle, rect, line, polyline, polygon') || svg;
    const scs = getComputedStyle(shape);
    const paint = [scs.stroke, scs.fill].map(parse).find((c) => c && c[3] > 0);
    if (!paint) continue;
    const ecs = getComputedStyle(el);
    let bg = behind(el);
    if (!bg) continue;
    const own = parse(ecs.backgroundColor);
    if (own && own[3] > 0) bg = over(own, bg);
    if (ecs.backgroundImage && ecs.backgroundImage !== 'none') continue;
    const fg = over(paint, bg);
    const r = ratio(fg, bg);
    if (r < 3) add({ kind: 'nontext', what: '아이콘', at: label(el), example: (el.getAttribute('aria-label') || el.title || '').slice(0, 24), ratio: +r.toFixed(2), need: 3, fg: rgb(fg), bg: rgb(bg) });
  }
  return [...groups.values()];
};

// ─── 배치 무결성 — 글자가 보이는가 (가려짐 · 잘림 · 겹침) ─────────────────────
// ★ 신설 사유 (2026-10-12 30days 섀도 런): 시안 6개 전부가 대비·넘침 게이트를 통과하거나 대비만 걸렸는데
// 사용자는 첫눈에 **글씨 위치 깨짐**을 봤다 — 「Store Manager」 가 아래 카드에 깔려 잘렸고,
// 게이지의 「63%」 가 호·라벨과 겹쳤다. 대비는 「보이면 읽히는가」 를 묻고, 이것은 **「보이는가」** 를 묻는다.
//   ① 가려짐 — 글자 줄 상자의 점 다섯에서 `elementsFromPoint` 의 맨 위가 그 글자(또는 그 조상·자손)가 아니다
//   ② 잘림   — 글자 줄 상자가 `overflow: hidden/clip` 조상 밖으로 나간다. **의도된 말줄임**
//              (`text-overflow: ellipsis` · `-webkit-line-clamp`)은 뺀다
//   ③ 겹침   — 서로 다른 두 글자 요소의 줄 상자가 작은 쪽 넓이의 25% 넘게 겹친다
// 도형끼리의 어긋남(호의 끝 · 아이콘 중심)은 기계가 일반적으로 판정할 수 없다 → `--shots` 로 **눈이 본다.**
export const LAYOUT_AUDIT = () => {
  const vis = (el) => {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return false;
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1;
  };
  const label = (el) => {
    const cls = typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/)[0] : '';
    const t = (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 20);
    return `${el.tagName.toLowerCase()}${cls}${t ? ` "${t}"` : ''}`;
  };
  // 글자 줄 상자 — 요소 상자가 아니라 **글자가 실제로 그려진 자리**다(Range rects)
  const lineRects = (el) => {
    const out = [];
    for (const n of el.childNodes) {
      if (n.nodeType !== 3 || !n.textContent.trim()) continue;
      const rg = document.createRange(); rg.selectNodeContents(n);
      // 줄 높이 10px 미만은 **읽는 글자가 아니라 묘사**다 — 축소한 서류 미리보기·썸네일 (dogu 섀도 런 오탐)
      for (const r of rg.getClientRects()) if (r.width > 2 && r.height >= 10) out.push(r);   // 10px 글자 + 보통 행간 = 약 12px — 읽는 글자는 남는다
    }
    return out;
  };
  const related = (a, b) => a === b || a.contains(b) || b.contains(a);
  // 고정·붙박이(fixed/sticky) 층은 **일부러** 내용 위에 뜬다 — 그 밑을 지나가는 글자는 가려진 게 아니다
  // (첫 판 오탐: 화면 아래 고정 버튼 띠가 스크롤 중인 지표 카드를 「가렸다」고 셌다)
  const floating = (e) => { for (let n = e; n && n !== document.body; n = n.parentElement) { const p = getComputedStyle(n).position; if (p === 'fixed' || p === 'sticky') return true; } return false; };
  const clips = (cs) => /(hidden|clip)/.test(cs.overflowX + cs.overflowY);
  const texts = [];
  for (const el of (window.__ddScope ? window.__ddScope.querySelectorAll('*') : document.querySelectorAll('body *'))) {   // 열린 창만 잴 때는 qa/walk 가 범위를 준다
    if (!vis(el) || el.closest('[data-rank-ignore]')) continue;
    if (el.getBoundingClientRect().height < 10) continue;   // 상자 자체가 10px 미만 — 썸네일 속 도장 같은 묘사다
    const raw = lineRects(el);
    // **보이는 줄만** — 자기나 조상이 자르는 상자(줄 수 제한 · 말줄임 · 고정 높이) 밖의 줄은 화면에 없다.
    // 그 줄을 「가려졌다」·「겹쳤다」 고 세지 않는다 (첫 판 오탐: 3줄로 접은 소견의 숨은 넷째 줄이 「전문 읽기」 에 「가려졌다」)
    let rs = raw;
    // 스크롤 상자(auto/scroll)도 **보이는 범위를 자른다** — 스크롤해 밀려난 줄은 지금 화면에 없다
    // (dogu 섀도 런 오탐: 자체 스크롤 패널 아래로 밀려난 상세 항목을 그 밑의 결정 버튼 띠가 「가렸다」고 셌다)
    const viewClips = (cs) => cs.overflowX !== 'visible' || cs.overflowY !== 'visible';
    for (let a = el; a && a !== document.body; a = a.parentElement) {
      if (!viewClips(getComputedStyle(a))) continue;
      const b = a.getBoundingClientRect();
      // 걸친 줄은 **보이는 부분만 남긴다** — 말줄임(…)으로 잘린 파일 이름의 숨은 꼬리가 옆 버튼과 「겹쳤다」고 세지 않게
      rs = rs.filter((r) => r.bottom > b.top + 1 && r.top < b.bottom - 1 && r.right > b.left + 1 && r.left < b.right - 1)
        .map((r) => { const l = Math.max(r.left, b.left), t = Math.max(r.top, b.top), rr = Math.min(r.right, b.right), bb = Math.min(r.bottom, b.bottom);
          return { left: l, top: t, right: rr, bottom: bb, width: rr - l, height: bb - t }; });
    }
    if (raw.length) texts.push({ el, rs, raw, float: floating(el) });
  }
  const out = [];
  const vw = innerWidth, vh = innerHeight;
  for (const { el, rs, raw } of texts) {
    // ① 가려짐 — 화면 안의 줄만
    for (const r of rs) {
      if (r.bottom < 0 || r.top > vh || r.right < 0 || r.left > vw) continue;
      // 줄 높이가 글자 크기와 같은 큰 숫자는 글리프 상자(Range rect)가 요소 상자보다 위아래로 크다. 그 넘친 띠에는 잉크가 거의 없어서
      // 거기를 찍으면 옆 사진을 「가렸다」고 센다(릴매치 목업 2026-11-27, 순위 숫자). 위아래 점은 요소 상자 안으로 당겨 찍는다.
      const eb = el.getBoundingClientRect();
      const yT = Math.max(r.top, Math.min(eb.top, r.top + r.height / 2 - 3)), yB = Math.min(r.bottom, Math.max(eb.bottom, r.top + r.height / 2 + 3));
      const pts = [[r.left + r.width / 2, r.top + r.height / 2], [r.left + 2, r.top + r.height / 2], [r.right - 2, r.top + r.height / 2],
        [r.left + r.width / 2, yT + 2], [r.left + r.width / 2, yB - 2]];
      let covered = 0, by = null;
      for (const [x, y] of pts) {
        if (x < 0 || y < 0 || x >= vw || y >= vh) continue;
        const top = document.elementsFromPoint(x, y).find((e) => getComputedStyle(e).pointerEvents !== 'none' || true);
        if (top && !related(top, el) && !el.contains(top) && !floating(top)) {
          // 맨 위 요소가 투명하고 글자도 없으면(빈 래퍼) 가린 것이 아니다
          const cs = getComputedStyle(top);
          const paints = (cs.backgroundColor && !/rgba\(0, 0, 0, 0\)|transparent/.test(cs.backgroundColor))
            || (cs.backgroundImage && cs.backgroundImage !== 'none') || /^(IMG|SVG|CANVAS|VIDEO)$/i.test(top.tagName)
            || (top.textContent || '').trim();
          // 맞은 점이 그 요소의 상자 밖이면 넓게 깔린 가상 요소(::before, ::after)가 맞은 것이다. 칸 전체를 누르게 하는 투명 덮개가 그렇다.
          // 덮개가 아무것도 칠하지 않으면 글자를 가린 것이 아니다(릴매치 목업 2026-11-27, 잡지 시안 36건 오탐).
          const tb = top.getBoundingClientRect();
          const outsideOwnBox = x < tb.left - 0.5 || x > tb.right + 0.5 || y < tb.top - 0.5 || y > tb.bottom + 0.5;
          const pseudoPaints = () => ['::before', '::after'].some((pe) => { const p = getComputedStyle(top, pe);
            if (!p.content || p.content === 'none' || p.content === 'normal') return false;
            return (p.backgroundColor && !/rgba\(0, 0, 0, 0\)|transparent/.test(p.backgroundColor)) || (p.backgroundImage && p.backgroundImage !== 'none')
              || !/^(""|\'\')$/.test(p.content); });
          if (paints && !(outsideOwnBox && !pseudoPaints())) { covered++; by = top; }
        }
      }
      if (covered >= 2) { out.push({ kind: 'layout', what: '가려진 글자', at: label(el), by: label(by) }); break; }
    }
    // ② 잘림
    const cs = getComputedStyle(el);
    const intended = cs.textOverflow === 'ellipsis' || (cs.webkitLineClamp && cs.webkitLineClamp !== 'none');
    if (!intended) {
      // ★ 축마다 따로 본다 — `overflow-x: hidden; overflow-y: auto` 는 **세로로 스크롤되는 상자**다
      // (첫 판 오탐: 가짜 폰 테두리 안의 스크롤 영역 아래 글자를 전부 「잘렸다」고 셌다). 스크롤 축은 자르지 않는다.
      let cutX = false, cutY = false, by = null;
      // 자기 자신부터 본다 — 고정 폭 상자가 **자기 글자**를 자르는 경우가 가장 흔하다(대조군에서 놓쳤다)
      for (let a = el; a && a !== document.body; a = a.parentElement) {
        const acs = getComputedStyle(a);
        if (acs.webkitLineClamp && acs.webkitLineClamp !== 'none') break;
        if (a !== el && acs.textOverflow === 'ellipsis' && acs.whiteSpace === 'nowrap') break;   // 바깥 줄이 말줄임이면 그 안의 굵은 글자도 말줄임이다(2026-12-23 실제 앱 오탐)
        const ar = a.getBoundingClientRect();
        const hx = /(hidden|clip)/.test(acs.overflowX), hy = /(hidden|clip)/.test(acs.overflowY);
        const sx = /(auto|scroll)/.test(acs.overflowX), sy = /(auto|scroll)/.test(acs.overflowY);
        // 흐르는 띠(마키·로고 티커) — **움직이는** 띠만 일부러 자른다 (seemilar 섀도 런 오탐)
        // ★ 2026-W43 교정: 초판은 「내용이 상자 폭의 1.8배」 **하나로** 판정했고, 그 지표는 방향이 거꾸로다 —
        // 잘림은 심해질수록 비율이 커지므로 **심한 잘림일수록 면제된다.** 양성 대조군 `.narrow` 가
        // 1.811 로 턱걸이해 검출되지 않았다(2026-10-19 실측 · 15px system-ui · 90px 상자).
        // 폭은 띠의 성질이 아니다. 띠를 띠로 만드는 것은 **애니메이션**이므로 그것을 함께 요구한다.
        // ★ 움직임은 **측정 전에 지워진다** — 안정화 때문에 `animation:none!important` 를 주입하므로
        // 재는 시점의 계산된 스타일로는 띠와 고정 폭 상자를 구별할 수 없다. 끄기 전에 찍은 표시를 읽는다.
        const moving = (n) => n.hasAttribute('data-dd-moving')
          || (getComputedStyle(n).animationName || 'none') !== 'none';
        // 띠의 트랙은 한 겹 아래일 수도 있다 — 표시가 찍힌 **자손이 있으면** 띠로 본다
        const ticker = a.scrollWidth > a.clientWidth * 1.8
          && (moving(a) || !!a.querySelector('[data-dd-moving]') || [...a.children].some((c) => moving(c)));
        if (!cutX && hx && !ticker && raw.some((r) => r.right > ar.right + 1 || r.left < ar.left - 1)) { cutX = true; by = a; }
        if (!cutY && hy && raw.some((r) => r.bottom > ar.bottom + 1 || r.top < ar.top - 1)) { cutY = true; by = a; }
        if ((sx || hx) && (sy || hy)) break;   // 두 축이 다 정해진 상자에서 멈춘다 — 그 바깥은 이 상자가 책임진다
      }
      if (cutX || cutY) out.push({ kind: 'layout', what: '잘린 글자', at: label(el), by: label(by) });
    }
  }
  // ③ 겹침 — 서로 다른 글자 요소끼리
  for (let i = 0; i < texts.length; i++) {
    for (let j = i + 1; j < texts.length; j++) {
      const A = texts[i], B = texts[j];
      if (related(A.el, B.el) || A.float !== B.float) continue;   // 떠 있는 층과 그 밑을 지나가는 글자는 겹친 게 아니다
      let hit = false;
      for (const a of A.rs) { for (const b of B.rs) {
        const w = Math.min(a.right, b.right) - Math.max(a.left, b.left), h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
        if (w > 0 && h > 0 && w * h > 0.25 * Math.min(a.width * a.height, b.width * b.height)) { hit = true; break; }
      } if (hit) break; }
      if (hit) out.push({ kind: 'layout', what: '겹친 글자', at: label(A.el), by: label(B.el) });
    }
  }
  const seen = new Set();
  return out.filter((o) => { const k = o.what + o.at + o.by; if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 30);
};

// ─── ㉥ 뼈대 — 늘 빈 칸 · 시작선 어긋남 (승인 `#64 B`, 2026-11-02) — ⚠️ ────────────
// 사용자 블라인드 판정에서 진 이유(2026-10-12~13): 「모든 줄에서 늘 비어 있는 칸」 · 「위쪽 메뉴와 아래 내용의 왼쪽 시작선이 안 맞는다」.
//   ① 늘 빈 칸 — 본문 줄 3개 이상인 표에서 어떤 칸이 **모든 줄**에서 비었다(글자·이미지·입력·아이콘 없음)
//   ② 시작선 — 같은 부모 안에서 세로로 쌓인 넓은 블록 둘의 **잉크 왼쪽**(글자가 그려진 자리 · 테두리나 바탕이 보이는 상자)이 6~40px 어긋난다. 덩어리(자식 둘 이상)끼리만 · 같은 종류의 줄끼리는 뺀다.
//      둘 중 하나가 자기 테두리·바탕을 가진 상자면 뺀다(카드 안 들여쓰기는 의도다) · 가운데·오른쪽 정렬, 목록·인용 들여쓰기도 뺀다
export const FRAME_AUDIT = () => {
  const out = [];
  const vis = (el) => { const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return false; const r = el.getBoundingClientRect(); return r.width > 1 && r.height > 1; };
  const label = (el) => { const cls = typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/)[0] : ''; const t = (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 20); return `${el.tagName.toLowerCase()}${cls}${t ? ` "${t}"` : ''}`; };
  const filled = (cell) => (cell.textContent || '').trim() !== '' || cell.querySelector('img,svg,canvas,video,input,select,textarea,button,[role="img"],[style*="background-image"]');
  // ① 늘 빈 칸
  for (const tb of document.querySelectorAll('table')) {
    if (!vis(tb) || tb.closest('[data-rank-ignore]')) continue;
    const rows = [...(tb.tBodies.length ? [...tb.tBodies].flatMap((b) => [...b.rows]) : [...tb.rows].slice(1))].filter(vis);
    if (rows.length < 3) continue;
    const n = Math.max(...rows.map((r) => r.cells.length));
    const head = tb.tHead?.rows[0];
    for (let c = 0; c < n; c++) {
      if (rows.every((r) => r.cells.length === n && !filled(r.cells[c]))) {
        const h = head?.cells[c]?.textContent.trim();
        out.push({ kind: 'frame', what: '모든 줄에서 비어 있는 칸', at: `${label(tb)} ${c + 1}번째 칸${h ? ` 「${h}」` : ''}`, by: `본문 ${rows.length}줄 전부` });
      }
    }
  }
  // ② 시작선 어긋남
  const transparent = (c) => !c || c === 'transparent' || /rgba\([^)]*,\s*0\)$/.test(c);
  const framed = (el) => { const cs = getComputedStyle(el); return !transparent(cs.backgroundColor) || cs.backgroundImage !== 'none' || cs.boxShadow !== 'none' || (parseFloat(cs.borderLeftWidth) > 0 && !transparent(cs.borderLeftColor) && cs.borderLeftStyle !== 'none'); };
  const inkLeft = (root) => {
    let best = Infinity, k = 0;
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    for (let nd = walk.currentNode; nd && k < 400; nd = walk.nextNode(), k++) {
      if (nd.nodeType === 3) { if (!nd.textContent.trim()) continue; const rg = document.createRange(); rg.selectNodeContents(nd); for (const r of rg.getClientRects()) if (r.width > 2 && r.height >= 8) best = Math.min(best, r.left); }
      else if (nd !== root && vis(nd) && (framed(nd) || /^(IMG|SVG|CANVAS|VIDEO|INPUT|SELECT|TEXTAREA|BUTTON)$/i.test(nd.tagName))) best = Math.min(best, nd.getBoundingClientRect().left);
    }
    return best;
  };
  const centered = (el) => { const cs = getComputedStyle(el); return /center|right|end/.test(cs.textAlign) || (/flex|grid/.test(cs.display) && /center|end|right|space-around|space-evenly/.test(cs.justifyContent)); };
  const seenPair = new Set();
  for (const P of document.querySelectorAll('body, body *')) {
    if (!vis(P) || P.closest('[data-rank-ignore]') || /^(UL|OL|LI|BLOCKQUOTE|PRE|TABLE|TBODY|THEAD|TR|SVG)$/i.test(P.tagName)) continue;
    const pw = P.getBoundingClientRect().width;
    const kids = [...P.children].filter((c) => vis(c) && !/^(SCRIPT|STYLE|BR|HR)$/i.test(c.tagName) && getComputedStyle(c).position !== 'absolute' && getComputedStyle(c).position !== 'fixed' && c.getBoundingClientRect().width >= 0.5 * pw);
    for (let i = 1; i < kids.length; i++) {
      const a = kids[i - 1], b = kids[i], ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
      if (rb.top < ra.bottom - 1) continue;                                   // 세로로 쌓인 것만
      if (framed(a) || framed(b) || centered(a) || centered(b)) continue;
      if (/^(UL|OL|BLOCKQUOTE|PRE)$/i.test(a.tagName) || /^(UL|OL|BLOCKQUOTE|PRE)$/i.test(b.tagName)) continue;
      // **덩어리끼리만** 본다 — 메뉴 띠 · 표 · 카드 묶음처럼 자식이 둘 이상인 영역. 첫 판은 묶음 제목(h2)과 그 아래 줄,
      // 같은 목록의 줄끼리(앞에 아이콘이 있는 줄)를 걸어 control_tower 시안 33장에서 113건을 냈다 — 대부분 의도한 들여쓰기다
      const region = (e) => !/^(H[1-6]|P|LABEL|SPAN|A|BUTTON)$/i.test(e.tagName) && [...e.children].filter(vis).length >= 2 && e.getBoundingClientRect().height >= 24;
      const sig = (e) => e.tagName + '.' + (typeof e.className === 'string' ? e.className.trim().split(/\s+/)[0] : '');
      if (!region(a) || !region(b) || sig(a) === sig(b)) continue;
      // 양 끝까지 **펼쳐 놓은 줄**(상태 줄 · 탭 막대 · 이름 + 오른쪽 버튼 머리)은 왼쪽 시작이 뜻이 없다 — 두 번째 판의 남은 오탐 대부분
      const spread = (e) => {
        const r = e.getBoundingClientRect(), cs = getComputedStyle(e), right = r.right - parseFloat(cs.paddingRight) - parseFloat(cs.borderRightWidth);
        const ks = [...e.children].filter(vis).map((c) => c.getBoundingClientRect());
        return ks.some((k) => ks.some((o) => o !== k && o.top < k.bottom && k.top < o.bottom && Math.abs(o.left - k.left) > 4)) && Math.max(...ks.map((k) => k.right)) >= right - 12;
      };
      if (spread(a) || spread(b)) continue;
      const la = inkLeft(a), lb = inkLeft(b);
      if (!isFinite(la) || !isFinite(lb)) continue;
      const d = Math.round(Math.abs(la - lb));
      if (d >= 6 && d <= 40) {
        const k = label(a) + label(b); if (seenPair.has(k)) continue; seenPair.add(k);
        out.push({ kind: 'frame', what: `왼쪽 시작선이 ${d}px 어긋남`, at: label(a), by: label(b) });
      }
    }
  }
  return out.slice(0, 12);
};

// ─── --stress 곤란한 내용 — 글자를 바꿔 넣는다 (승인 `#65 C`) ───────────────────
// 바꾸는 것은 **데이터처럼 보이는 글자**뿐이다 — 고정 문구(메뉴·버튼 문구)를 늘리면 소음이 된다.
//   금액·개수: 날짜·시각이 아닌 숫자 덩어리 → 1,234,567,890 (쉼표가 있거나 4자리 이상) / 12,345 (짧은 수)
//   이름: 표 칸·목록 항목·정의 안의 2~6자 한글 한 덩어리 → 그 뒤에 「앤드파트너스글로벌주식회사」 를 붙인다
//         (버튼·링크·탭·메뉴·표 머리의 문구는 고정 문구다 — 첫 판이 「복사」 버튼을 늘렸다)
export const STRESS_SUBST = () => {
  const LONG = '앤드파트너스글로벌주식회사';
  let n = 0;
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes = []; for (let nd = walk.nextNode(); nd; nd = walk.nextNode()) nodes.push(nd);
  for (const nd of nodes) {
    const el = nd.parentElement; const t = nd.textContent;
    if (!el || !t.trim() || el.closest('script,style,noscript,[data-stress-ignore],[aria-hidden="true"]')) continue;
    // 날짜·시각이 섞인 글자는 통째로 둔다 (「12. 12 (금)」 의 둘째 12 가 금액으로 바뀌던 첫 판)
    const datey = /\d+\.\s*\d+|\(\s*[월화수목금토일]\s*\)|\d{1,2}:\d{2}|\d{4}[-./]\d/.test(t);
    let v = datey ? t : t.replace(/(^|[^\d.:/\-])(\d{1,3}(?:,\d{3})+|\d{4,}|\d{1,3})(?![\d.:/\-]|\s*[년월일시분초]|\s*(?:am|pm)\b)/gi, (m, pre, num) => pre + (num.includes(',') || num.length >= 4 ? '1,234,567,890' : '12,345'));
    if (v === t && /^\s*[가-힣]{2,6}\s*$/.test(t) && el.closest('td,li,dd,[role="cell"],[role="gridcell"],[role="listitem"]')
        && !el.closest('button,[role="button"],a,label,th,nav,summary,option,[role="tab"],[role="menuitem"]')) v = t.replace(/[가-힣]+/, (w) => w + LONG);
    if (v !== t) { nd.textContent = v; n++; }
  }
  return n;
};

// ─── 상태 대비 — hover·focus-visible 을 직접 눌러서 잰다 ────────────────────
export const STATE_AUDIT = () => {
  const srgb = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const lum = ([r, g, b]) => 0.2126 * srgb(r / 255) + 0.7152 * srgb(g / 255) + 0.0722 * srgb(b / 255);
  const ratio = (a, b) => {
    const [hi, lo] = lum(a) > lum(b) ? [lum(a), lum(b)] : [lum(b), lum(a)];
    return (hi + 0.05) / (lo + 0.05);
  };
  const parse = (s) => {
    // 브라우저는 color-mix() 나 넓은 색 공간 값을 rgb() 가 아니라 `color(srgb 0.78 0.78 0.78 / 0.5)` 로 돌려준다(값이 0~1).
    // 숫자만 뽑아 0~255 로 읽으면 거의 검정이 되어 어두운 바탕 위 밝은 글자가 1:1 로 나온다(릴매치 목업 2026-11-27, 오탐 26건).
    s = String(s).trim();
    const m = s.match(/^rgba?\(([^)]*)\)$/i);
    if (m) { const p = m[1].split(/[\s,/]+/).filter(Boolean).map((t) => (t.endsWith('%') ? parseFloat(t) : +t)); return p.length >= 3 && p.every((n) => !Number.isNaN(n)) ? [p[0], p[1], p[2], p[3] === undefined ? 1 : (/%\s*$/.test(m[1]) ? p[3] / 100 : p[3])] : null; }
    const c = s.match(/^color\(\s*srgb\s+([^)]*)\)$/i);
    if (c) { const p = c[1].split(/[\s/]+/).filter(Boolean).map((t) => (t === 'none' ? 0 : t.endsWith('%') ? parseFloat(t) / 100 : +t)); return p.length >= 3 && p.every((n) => !Number.isNaN(n)) ? [p[0] * 255, p[1] * 255, p[2] * 255, p[3] === undefined ? 1 : p[3]] : null; }
    // 그 밖의 색 공간(oklch, lab, display-p3 ...)은 캔버스에 칠해 sRGB 로 읽는다. 못 읽으면 재지 않는다(null)
    try {
      const cv = (parse.cv ||= Object.assign(document.createElement('canvas'), { width: 1, height: 1 })), cx = cv.getContext('2d', { willReadFrequently: true });
      cx.clearRect(0, 0, 1, 1); cx.fillStyle = '#010203'; cx.fillStyle = s; if (cx.fillStyle === '#010203') return null;
      cx.fillRect(0, 0, 1, 1); const d = cx.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255];
    } catch { return null; }
  };
  const over = (f, b) => [0, 1, 2].map((i) => Math.round(f[i] * f[3] + b[i] * (1 - f[3]))).concat(1);
  // 그라디언트 바탕 — AUDIT 와 같은 규칙. 정지점 중 **가장 어두운/밝은 쪽**이 아니라
  // 글자와 가장 나쁜 쌍을 고르기 위해 후보를 전부 돌려준다. 이미지 바탕이면 null.
  const bgsOf = (el) => {
    const st = [];
    let floor = null;
    for (let n = el; n; n = n.parentElement) {
      const cs = getComputedStyle(n);
      const bi = cs.backgroundImage;
      if (bi && bi !== 'none') {
        if (/url\(/.test(bi)) return null;
        const stops = (bi.match(/(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)/g) || []).map(parse).filter(Boolean);
        if (stops.length && stops.every((x) => x[3] >= 1)) { floor = stops; break; }
      }
      const c = parse(cs.backgroundColor);
      if (c && c[3] > 0) { st.push(c); if (c[3] >= 1) break; }
    }
    return (floor || [[255, 255, 255, 1]]).map((b) => {
      let o = b;
      for (let i = st.length - 1; i >= 0; i--) o = over(st[i], o);
      return o;
    });
  };
  const el = window.__designTargetEl;
  // ★ **글자를 그리지 않는 요소의 `color` 는 의미가 없다** (2026-10-12 수정).
  // 실측 오탐: `input.checkInv` (체크박스)가 hover/focus 에서 **1.14:1** 로 걸렸다.
  // 그 요소는 `appearance: none` + `background`·`border` 로 그려지고 체크 표시는
  // `:checked::after { content: "✓" }` 가 그린다 — **비체크 상태에는 글자가 하나도 없다.**
  // 상속된 `color`(반전 카드의 흰색)를 흰 배경과 비교한 숫자였고, 화면에 그 쌍은 존재하지 않는다.
  const hasOwnText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 0);
  const tag = el.tagName.toLowerCase();
  const NO_TEXT_INPUT = /^(checkbox|radio|range|color|file|hidden|image)$/i;
  const isTextField = (tag === 'input' && !NO_TEXT_INPUT.test(el.type || 'text') && (el.value || el.placeholder))
    || (tag === 'textarea' && (el.value || el.placeholder))
    || tag === 'select';
  if (!hasOwnText && !isTextField) return null;

  const cs = getComputedStyle(el);
  const fg0 = parse(cs.color); if (!fg0) return null;
  const bgs = bgsOf(el);
  if (!bgs) return null;
  let bg = bgs[0], fg = fg0[3] < 1 ? over(fg0, bg) : fg0;
  for (const b of bgs.slice(1)) {
    const f = fg0[3] < 1 ? over(fg0, b) : fg0;
    if (ratio(f, b) < ratio(fg, bg)) { bg = b; fg = f; }
  }
  const px = parseFloat(cs.fontSize), w = parseInt(cs.fontWeight, 10) || 400;
  return {
    ratio: +ratio(fg, bg).toFixed(2),
    need: (px >= 24 || (px >= 18.66 && w >= 700)) ? 3 : 4.5,
    fg: `rgb(${fg.slice(0, 3).join(',')})`, bg: `rgb(${bg.slice(0, 3).join(',')})`,
  };
};

// ─── IA6 읽기 진입점 — 화면 문서가 1순위라고 한 것이 실제로 가장 무거운가 ──────
// (2026-10-12 신설 — IA6 는 2026-W34 에 승인됐는데 **검출기가 없었다**. D-23 과 같은 빚이다.)
// 실측: control_tower S3 시안 셋을 사용자가 보고 *"뭘 먼저 봐야 할지 모르겠다"* 고 했다.
// 화면 문서 §4 는 1순위를 적어 두었지만, 렌더에서는 페이지 제목(22px/700)이 표 숫자(15px/700)보다
// 무거웠고 나머지는 전부 같은 무게였다. **문서가 말한 위계와 렌더된 위계를 대조한 적이 없었다.**
//
// 「무엇이 중요한가」는 기계가 모른다 — **화면 문서가 안다.** 그래서 아트보드가
// 위계 1순위 요소에 `data-rank="1"` 을 단다(steps/C-wireframe.md C-1). 기계는 그것이
// ① 첫 화면 안에 있고 ② 그 밖의 어떤 글자보다 뚜렷하게(1.2배) 무거운지만 잰다.
// 무게 = 글자 크기 × (굵기/400). 표면·색은 넣지 않았다 — 근거 없는 가중치를 지어내지 않는다.
// 표시가 없으면 **미측정**이라 말한다. 기계 상한은 ⚠️ 다 (#38 D — 휴리스틱).
export const RANK_AUDIT = () => {
  const rank = document.querySelector('[data-rank="1"]');
  if (!rank) return { status: 'unmarked' };
  const vh = window.innerHeight;
  const vis = (el) => {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return false;
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1 && r.top < vh && r.bottom > 0;
  };
  const own = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 0);
  const weight = (el) => {
    const cs = getComputedStyle(el);
    return parseFloat(cs.fontSize) * ((parseInt(cs.fontWeight, 10) || 400) / 400);
  };
  const label = (el) => {
    const cls = typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/)[0] : '';
    const t = (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 18);
    return `${el.tagName.toLowerCase()}${cls}${t ? ` "${t}"` : ''}`;
  };
  const rr = rank.getBoundingClientRect();
  if (rr.top >= vh) return { status: 'below-fold', at: label(rank), top: Math.round(rr.top), vh };
  let rankW = 0;
  for (const el of [rank, ...rank.querySelectorAll('*')]) if (own(el) && vis(el)) rankW = Math.max(rankW, weight(el));
  let top = null;
  for (const el of document.querySelectorAll('body *')) {
    if (rank.contains(el) || el.closest('[data-rank-ignore]') || !own(el) || !vis(el)) continue;
    const w = weight(el);
    if (!top || w > top.w) top = { w, el };
  }
  // ★ 1순위가 **글자가 아닌 요소**면(찾기 입력칸·아이콘) 글자 무게로 잴 수 없다 (2026-10-12 실측 오탐).
  // control_tower 「기록」 의 1순위는 찾기 입력칸이다 — 플레이스홀더는 텍스트 노드가 아니라 무게 0 이 되고
  // ⚠️ 0배 가 나왔다. 디자인 결함이 아니라 자의 한계다. **첫 화면 안에 있는지만 확인하고 미측정이라 말한다.**
  if (rankW === 0) return { status: 'non-text', at: label(rank) };
  if (!top) return { status: 'ok', rankW };
  const ratio = rankW / top.w;
  // 너무 클 때도 알린다(승인 #117 A, 2026-12-23). 막지 않는다. 3배는 고른 시안으로 재 본 값이 아니라 어림이다
  if (ratio > 3) return { status: 'loud', at: label(rank), rankW: +rankW.toFixed(1), rival: label(top.el), rivalW: +top.w.toFixed(1), ratio: +ratio.toFixed(2) };
  return ratio >= 1.2
    ? { status: 'ok', rankW: +rankW.toFixed(1), ratio: +ratio.toFixed(2) }
    : { status: 'flat', at: label(rank), rankW: +rankW.toFixed(1), rival: label(top.el), rivalW: +top.w.toFixed(1), ratio: +ratio.toFixed(2) };
};

// ★ **무엇을 쟀는지 센다** (2026-10-12 추가 — 실측된 오통과 때문이다).
// `measure-render` 가 Electron 빌드 산출물(`out/renderer/index.html`)을 `file://` 로 열고
// **「통과」를 출력했다.** 열어 보니 총요소 1개 · 텍스트요소 0개 · 본문 0자였다 —
// 절대 경로 asset(`/assets/…`)이 `file://` 에서 전부 실패해 React 가 뜨지도 않았다.
//
// **잴 것이 없었던 것과 위반이 없는 것은 다른 사실이다.** 둘을 같은 말로 보고하면
// 이 게이트는 "한 번도 발화하지 않는 검사"가 되고, 그건 결함 없는 코드베이스와 구별되지 않는다.

// 애니메이션을 **끄기 전에** 움직이는 것에 표시를 남긴다 — 끈 뒤에는 흐르는 띠와
// 글자를 자르는 고정 폭 상자가 기계에게 똑같이 보인다 (2026-W43 실측 · `LAYOUT_AUDIT` 의 `moving`).
export const MARK_MOTION = `(() => { let n = 0;
  for (const el of document.querySelectorAll('*')) {
    const s = getComputedStyle(el);
    if ((s.animationName || 'none') !== 'none') { el.setAttribute('data-dd-moving', ''); n++; }
  }
  return n; })()`;

export const COUNT_AUDIT = () => {
  const all = [...document.querySelectorAll('body *')];
  const withText = all.filter((el) => [...el.childNodes]
    .some((n) => n.nodeType === 3 && n.textContent.trim().length > 0));
  return {
    elements: all.length,
    textElements: withText.length,
    bodyChars: (document.body.innerText || '').trim().length,
  };
};

export const OVERFLOW_AUDIT = () => {
  const de = document.documentElement;
  const scrolls = de.scrollWidth > de.clientWidth + 1;
  const bad = [];
  if (scrolls) {
    for (const el of document.querySelectorAll('body *')) {
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) continue;
      if (r.right > de.clientWidth + 1 || r.left < -1) {
        const cls = typeof el.className === 'string' && el.className.trim()
          ? '.' + el.className.trim().split(/\s+/)[0] : '';
        bad.push(`${el.tagName.toLowerCase()}${cls} (right ${Math.round(r.right)}px)`);
      }
    }
  }
  return { scrolls, docWidth: de.scrollWidth, viewport: de.clientWidth, elements: [...new Set(bad)].slice(0, 6) };
};
