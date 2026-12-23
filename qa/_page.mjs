// _page — 구현된 화면 안에서 도는 QA 검사 함수들. qa/walk.mjs 가 페이지에 넣어 부른다.
// 규칙: 함수 하나가 한 덩어리로 완결되어야 한다(바깥 변수를 쓰면 페이지 안에서 조용히 undefined 가 된다).
// 공용 도구는 INSTALL 이 window.__qa 에 한 번 심는다.

/** 페이지 스크립트보다 먼저 돈다. 누르면 반응하도록 달아 둔 요소를 기억한다(React, Vue 는 아래 handler 가 따로 읽는다). */
export const PRELOAD = `(() => {
  const mark = new WeakSet(); window.__qaListen = mark;
  const add = EventTarget.prototype.addEventListener;
  EventTarget.prototype.addEventListener = function (t, f, o) {
    if (f && /^(click|mousedown|mouseup|pointerdown|pointerup|touchstart|touchend)$/.test(t) && this instanceof Element
      && this !== document.documentElement && this !== document.body && !(this.id && /^(root|app|__next|__nuxt)$/.test(this.id))) mark.add(this);
    return add.call(this, t, f, o);
  };
})();`;

export const INSTALL = () => {
  if (window.__qa) return;
  const vis = (el) => {
    if (!el || !el.isConnected) return false;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return false;
    if (el.closest('[inert],[aria-hidden="true"]') && !/^(SVG|I)$/i.test(el.tagName)) return false;
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1;
  };
  const name = (el) => (el.getAttribute('aria-label') || (el.innerText ?? el.textContent ?? '').trim() || el.getAttribute('title')
    || el.querySelector('img[alt]')?.alt || el.getAttribute('placeholder') || el.value || '').toString().replace(/\s+/g, ' ').trim();
  const label = (el) => {
    const cls = typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/)[0] : '';
    const t = name(el).slice(0, 24);
    return `${el.tagName.toLowerCase()}${el.id && !/\d{2,}|:/.test(el.id) ? '#' + el.id : cls}${t ? ` "${t}"` : ''}`;
  };
  // 정말로 눌리는가 — 겉모습이 아니라 달려 있는 동작으로 본다
  const reactProps = (el) => { for (const k in el) if (k.startsWith('__reactProps$')) return el[k]; return null; };
  const handler = (el) => {
    if (el.matches('a[href],button,input:not([type=hidden]),select,textarea,summary,label,[contenteditable=""],[contenteditable=true],video[controls],audio[controls]')) return true;
    if (Object.keys(el).some((k) => k.startsWith('__reactContainer$')) || (el.parentElement === document.body && el.getBoundingClientRect().height >= innerHeight * 0.9 && !el.matches('dialog,[role]'))) return false;   // 앱의 뿌리 상자. React 가 여기에 빈 동작을 달아 둔다
    if (el.onclick || el.hasAttribute('onclick') || window.__qaListen?.has(el)) return true;
    const p = reactProps(el);
    if (p && ['onClick', 'onMouseDown', 'onMouseUp', 'onPointerDown', 'onPointerUp', 'onTouchStart', 'onTouchEnd', 'onClickCapture'].some((k) => typeof p[k] === 'function')) return true;
    if (el._vei && Object.keys(el._vei).some((k) => /click|mousedown|pointer/i.test(k))) return true;
    return false;
  };
  const owner = (el) => { for (let n = el; n && n !== document.body; n = n.parentElement) if (handler(n)) return n; return null; };
  const ACT = 'a[href],button,[role=button],[role=link],[role=tab],[role=menuitem],[role=option],[role=switch],[role=checkbox],summary,input,select,textarea';
  // 바깥쪽 누를 것만. 글자 입력칸과 label 은 따로 다룬다
  const actions = () => {
    const out = [];
    for (const el of document.querySelectorAll('body *')) {
      if (/^(LABEL|HTML|BODY|OPTION|PATH|SVG)$/i.test(el.tagName) || el.closest('[data-qa-ignore]')) continue;
      if (!(el.matches(ACT) || handler(el)) || !vis(el)) continue;
      if (!el.matches(ACT) && (el.querySelectorAll(ACT).length >= 2 || el.matches('[class*=chart i]'))) continue;   // 여러 단추를 묶은 상자가 누름을 대신 받는 꼴(탭 묶음, 차트). 안쪽 것을 본다
      out.push(el);
    }
    return out.filter((e) => !out.some((o) => o !== e && o.contains(e) && !o.matches('form,main,section,[role=dialog]') && o.getBoundingClientRect().height < innerHeight * 0.6));
  };
  const seen0 = (c) => !c || c === 'transparent' || /rgba\([^)]*,\s*0\)$/.test(c);
  const framed = (el) => {
    const cs = getComputedStyle(el), up = el.parentElement ? getComputedStyle(el.parentElement).backgroundColor : '';
    if (!seen0(cs.backgroundColor) && cs.backgroundColor !== up) return true;
    if (cs.backgroundImage !== 'none' || cs.boxShadow !== 'none') return true;
    const bs = ['Top', 'Right', 'Bottom', 'Left'].filter((s) => parseFloat(cs[`border${s}Width`]) > 0 && cs[`border${s}Style`] !== 'none' && !seen0(cs[`border${s}Color`]));
    return bs.length >= 3;
  };
  // 마우스를 올리면 모습이 바뀌게 되어 있는가
  const hov = [];
  const eat = (rules) => { for (const r of rules) { if (r.cssRules && !r.selectorText) { try { eat(r.cssRules); } catch { /* 읽을 수 없는 규칙 */ } } else if (r.selectorText?.includes(':hover')) {
    for (const s of r.selectorText.split(',')) if (/:hover\s*$/.test(s.trim())) hov.push(s.trim().replace(/:hover\s*$/, '') || '*'); } } };
  for (const s of document.styleSheets) { try { eat(s.cssRules); } catch { /* 다른 출처의 시트 */ } }
  const hovers = (el) => hov.some((s) => { if (s === '*') return false; try { return el.matches(s); } catch { return false; } });
  const inkRect = (el) => {
    let l = Infinity, t = Infinity, r = -Infinity, b = -Infinity;
    const eatR = (q) => { if (q.width > 1 && q.height > 1) { l = Math.min(l, q.left); t = Math.min(t, q.top); r = Math.max(r, q.right); b = Math.max(b, q.bottom); } };
    const w = document.createTreeWalker(el, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    for (let n = w.currentNode; n; n = w.nextNode()) {
      if (n.nodeType === 3) { if (n.textContent.trim()) { const g = document.createRange(); g.selectNodeContents(n); for (const q of g.getClientRects()) eatR(q); } }
      else if (n !== el && vis(n) && (/^(IMG|SVG|CANVAS|VIDEO|INPUT)$/i.test(n.tagName) || framed(n))) eatR(n.getBoundingClientRect());
    }
    return r > l ? { left: l, top: t, right: r, bottom: b, width: r - l, height: b - t } : null;
  };
  const text = () => (document.body.innerText || '').replace(/\s+/g, ' ').trim();
  window.__qa = { vis, name, label, handler, owner, actions, framed, hovers, inkRect, text };
};

// ─── 뒤로 가기 단추 찾기 ───────────────────────────────────────────────────
export const FIND_BACK = () => {
  const { vis, name, handler, label } = window.__qa;
  document.querySelectorAll('[data-qa-back]').forEach((e) => e.removeAttribute('data-qa-back'));
  const WORD = /^(?:[←‹〈⟵<]\s*)?(?:뒤로(?:\s*가기)?|돌아가기|이전(?:으로|\s*화면(?:으로)?|\s*페이지로?)?|목록(?:으로|\s*보기)?|.{1,16}(?:으로|로)\s*(?:돌아가기|가기)?|back|go back|back to .{1,24})$/i;
  const STRICT = /뒤로|돌아가|이전|목록으로|목록 보기|back/i;
  let crumb = null;
  for (const el of document.querySelectorAll('a,button,[role=button],[role=link],div,span')) {
    if (!vis(el) || !handler(el) || el.matches('label,input,select,textarea')) continue;
    const r = el.getBoundingClientRect();
    if (r.height > 90 || el.closest('[class*=carousel i],[class*=slider i],[class*=swiper i],[class*=pagination i],[class*=calendar i],[class*=datepicker i],[aria-label*=pagination i]')) continue;
    const n = name(el);
    const arrow = /^[←‹〈⟵]/.test(n);
    const ic = el.querySelector('svg,i,img');
    const icName = ic ? `${ic.getAttribute('class') || ''} ${ic.getAttribute('data-lucide') || ''} ${ic.getAttribute('data-icon') || ''} ${ic.getAttribute('src') || ''} ${ic.getAttribute('alt') || ''}` : '';
    const icon = /(arrow|chevron|caret|angle)[-_]?left|arrow[-_]?back|\bback\b/i.test(icName);
    // 이전 달, 이전 사진 단추는 바로 옆에 다음 단추가 있다. 뒤로 가기가 아니다
    const twin = [...(el.parentElement?.querySelectorAll('a,button,[role=button]') ?? [])].some((o) => o !== el && (/^(다음|next|[→›〉>])/i.test(name(o)) || /(arrow|chevron|caret|angle)[-_]?right/i.test(o.innerHTML.slice(0, 400))));
    if (twin && !/뒤로|돌아가|목록/.test(n)) continue;
    if ((WORD.test(n) && STRICT.test(n)) || arrow || (icon && r.top < 200 && r.left < innerWidth / 2 && n.length < 24)) {
      el.setAttribute('data-qa-back', '');
      return { found: true, at: label(el), named: Boolean(n) };
    }
  }
  const bc = document.querySelector('nav[aria-label*=breadcrumb i] a[href],[class*=breadcrumb i] a[href],nav[aria-label*=경로] a[href]');
  if (bc && vis(bc)) crumb = label(bc);
  return { found: false, crumb };
};

// ─── 누르는 영역 ───────────────────────────────────────────────────────────
// 사람이 눌릴 거라 생각할 넓이와 실제로 눌리는 넓이를 견준다. 겉모습(테두리, 바탕, 그림자, 마우스 반응)과
// 실제 동작이 달린 자리를 점을 찍어 비교한다.
export const HIT_AUDIT = (phone) => {
  const { vis, name, label, handler, owner, actions, framed, hovers, inkRect } = window.__qa;
  const out = [];
  const put = (code, sev, el, msg, extra) => out.push({ code, sev, at: label(el), msg, ...extra });
  const center = (el) => el.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' });
  const same = (a, b) => a && b && (a === b || a.contains(b) || b.contains(a));
  const acts = actions();

  for (const el of acts) {
    if (el.disabled || el.getAttribute('aria-disabled') === 'true') continue;
    center(el);
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    if (cx < 0 || cy < 0 || cx >= innerWidth || cy >= innerHeight) continue;
    const cs = getComputedStyle(el);

    // HIT4 다른 것이 덮어서 눌리지 않는다. 가운데와 네 안쪽 점 가운데 셋 이상이 남의 것일 때
    if (cs.pointerEvents !== 'none') {
      const pts = [[cx, cy], [r.left + r.width * 0.25, cy], [r.left + r.width * 0.75, cy], [cx, r.top + r.height * 0.3], [cx, r.top + r.height * 0.7]];
      let bad = 0, by = null;
      for (const [x, y] of pts) { const h = document.elementFromPoint(x, y); if (h && !same(h, el) && !(h.closest('label') && el.matches('input') && h.closest('label').control === el)) { bad++; by = h; } }
      const covers = by && !(el.getClientRects().length > 1);     // 두 줄로 꺾인 링크는 네모의 가운데가 글자 밖일 수 있다
      if (bad >= 3 && covers) { put('HIT4', 'fail', el, '다른 것이 위를 덮어 눌리지 않는다', { by: label(by) }); continue; }
    }

    // HIT3 폰에서 누를 자리가 작다. ::after 로 넓힌 자리까지 점을 찍어 실제 크기를 잰다
    if (phone && !el.matches('input[type=range],textarea,select,input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit])')) {
      const inline = cs.display === 'inline' && el.parentElement && (el.parentElement.innerText || '').trim().length > name(el).length + 8;   // 글 속 링크
      if (!inline && (r.width < 44 || r.height < 44)) {
        const lab = el.labels?.[0];
        const mine = (x, y) => { const h = document.elementFromPoint(x, y); return h && (same(h, el) || (lab && lab.contains(h)) || (owner(h) === el)); };
        const span = (dx, dy) => { let a = 0, b = 0; for (let i = 2; i <= 24; i += 2) { if (mine(cx - dx * i, cy - dy * i)) a = i; else break; } for (let i = 2; i <= 24; i += 2) { if (mine(cx + dx * i, cy + dy * i)) b = i; else break; } return a + b; };
        const w = Math.max(r.width, span(1, 0)), h = Math.max(r.height, span(0, 1));
        if (Math.min(w, h) < 24) put('HIT3', 'fail', el, `누를 자리가 ${Math.round(w)}x${Math.round(h)}px 이다(24px 미만)`, { small: true });
        else if (Math.min(w, h) < 40) put('HIT3', 'warn', el, `누를 자리가 ${Math.round(w)}x${Math.round(h)}px 이다(44px 권장)`, { small: true });
      }
    }

    // HIT1 한 덩어리로 보이는데 일부만 눌린다
    if (!phone && !framed(el) && !el.matches('input,select,textarea')) {
      let V = null;
      for (let n = el.parentElement, k = 0; n && n !== document.body && k < 6; n = n.parentElement, k++) if (framed(n) || hovers(n) || getComputedStyle(n).cursor === 'pointer') { V = n; break; }
      if (V && !handler(V) && !V.matches('nav,header,footer,form,main,ul,ol,table,tbody,thead,[role=dialog],[role=tablist]')) {
        const v = V.getBoundingClientRect();
        const inside = acts.filter((a) => a !== el && V.contains(a));
        const twins = [...(V.parentElement?.children ?? [])].filter((s) => s !== V && s.tagName === V.tagName && s.className === V.className).length;
        const pointer = getComputedStyle(V).cursor === 'pointer';
        const button = v.height <= 64 && v.width <= 320;
        if (!inside.length && v.height <= 420 && v.width * v.height <= innerWidth * innerHeight * 0.35 && (twins || hovers(V) || pointer || button) && !V.querySelector('input,select,textarea,video,iframe,canvas,[class*=chart i]')) {
          center(V);
          const q = V.getBoundingClientRect(); let hit = 0, all = 0;
          for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) {
            const x = q.left + 5 + (q.width - 10) * (i / 8), y = q.top + 5 + (q.height - 10) * (j / 4);
            if (x < 0 || y < 0 || x >= innerWidth || y >= innerHeight) continue;
            all++; const h = document.elementFromPoint(x, y); if (h && el.contains(h)) hit++;
          }
          const pc = all ? Math.round((hit / all) * 100) : 100;
          if (all >= 20 && pc < 60) put('HIT1', hovers(V) || pointer ? 'fail' : 'warn', V, `한 덩어리로 보이는데 넓이의 ${pc}% 만 눌린다(실제로 눌리는 것: ${label(el)})`);
        }
      }
    }

    // HIT6 빈 곳이 눌린다
    if (!phone && !framed(el) && !hovers(el) && !el.matches('input,select,textarea,summary,tr') && !el.closest('nav,[role=menu],[role=listbox],[role=tablist],li,table')) {
      const ink = inkRect(el);
      if (ink && r.width > ink.width * 3 && r.width - ink.width > 160 && ink.height < 60) put('HIT6', 'warn', el, `보이는 글자는 ${Math.round(ink.width)}px 인데 ${Math.round(r.width)}px 가 눌린다`);
    }
    // HIT9 본문과 똑같이 생겨 누를 수 있는 줄 모른다
    if (!phone && el.matches('a[href],button,[role=button],[role=link]') && !framed(el) && !hovers(el) && name(el).length > 1 && !el.querySelector('svg,img,i,h1,h2,h3') && !el.closest('nav,header,footer,[role=menu],[role=listbox],[role=tablist],h1,h2,h3,table')) {
      const up = getComputedStyle(el.parentElement); let box = false; for (let n = el.parentElement, k = 0; n && k < 3; n = n.parentElement, k++) if (framed(n) && hovers(n)) box = true;
      if (!box && cs.color === up.color && cs.textDecorationLine === 'none' && cs.fontWeight === up.fontWeight && !/[→›>]$/.test(name(el))) put('HIT9', 'warn', el, '둘레 글자와 색, 굵기, 밑줄이 같아 누를 수 있는 줄 알기 어렵다');
    }
    // HIT7 누를 것 안에 누를 것
    const inner = [...el.querySelectorAll('a[href],button,[role=button],input,select')].find((c) => vis(c) && !el.matches('label'));
    if (!phone && inner && el.matches('a[href],button')) put('HIT7', 'warn', el, '누를 것 안에 또 누를 것이 있다. 안쪽을 눌러도 바깥이 함께 눌릴 수 있다', { by: label(inner) });
  }

  if (!phone) {
    // HIT2 손 모양이 뜨거나 단추처럼 생겼는데 아무 동작이 없다
    for (const el of document.querySelectorAll('body *')) {
      if (!vis(el) || owner(el) || el.closest('[data-qa-ignore]') || /^(SVG|PATH|G|USE)$/i.test(el.tagName)) continue;
      const pt = getComputedStyle(el).cursor === 'pointer' && getComputedStyle(el.parentElement).cursor !== 'pointer';
      const btn = typeof el.className === 'string' && /(^|[\s_-])(btn|button)([\s_-]|$)/i.test(el.className) && framed(el) && !el.querySelector('a[href],button');
      if (!pt && !btn) continue;
      if ([...el.querySelectorAll('*')].some((c) => handler(c) && vis(c)) && !btn) continue;    // 안쪽에 진짜가 있으면 HIT1 의 몫
      if (el.matches('[disabled],[aria-disabled=true]') || el.closest('fieldset[disabled]')) continue;
      put('HIT2', pt ? 'fail' : 'warn', el, pt ? '마우스를 올리면 손 모양이 뜨는데 눌러도 동작이 없다' : '단추처럼 생겼는데 동작이 달려 있지 않다');
    }
    // HIT5 체크 상자 옆 글자가 눌리지 않는다
    for (const el of document.querySelectorAll('input[type=checkbox],input[type=radio]')) {
      if (el.disabled || el.labels?.length || !vis(el)) continue;
      let up = el.parentElement; const t = (up?.innerText || '').trim();
      if (!t || t.length > 60 || owner(up)) continue;
      put('HIT5', 'fail', el, `옆 글자 "${t.replace(/\s+/g, ' ').slice(0, 24)}" 를 눌러도 선택되지 않는다`);
    }
  }
  scrollTo(0, 0);
  // 같은 꼴은 한 줄로 묶는다
  const g = new Map();
  for (const o of out) { const k = o.code + o.sev + o.at.replace(/ ".*/, '') + o.msg.replace(/\d+/g, '#').replace(/".*?"/g, ''); const p = g.get(k); if (p) p.count++; else g.set(k, { ...o, count: 1 }); }
  return [...g.values()];
};

// ─── 글자 ──────────────────────────────────────────────────────────────────
// TXT1 만든 쪽 값이 그대로 보인다 · TXT2 낱말이나 숫자가 중간에서 꺾인다 · TXT3 말줄임으로 뜻이 사라진다
export const TEXT_AUDIT = () => {
  const { vis, label } = window.__qa; const out = []; const seen = new Set();
  const put = (code, sev, el, msg) => { const at = label(el); const k = code + at.replace(/ ".*/, '') + msg.replace(/".*?"/g, ''); if (seen.has(k)) return; seen.add(k); out.push({ code, sev, at, msg }); };
  const RAW = [[/\bundefined\b/, 'undefined'], [/\bNaN\b/, 'NaN'], [/\[object \w+\]/, '[object Object]'], [/Invalid Date/, 'Invalid Date'], [/(^|[\s:(])null([\s).,]|$)/, 'null'],
    [/\{\{\s*\w+[\s\S]*?\}\}|\$\{\w+/, '치환되지 않은 자리'], [/\b\d{4}-\d\d-\d\dT\d\d:\d\d/, '기계용 시각 표기'], [/lorem ipsum/i, 'lorem ipsum'], [/^[a-z]+(_[a-z0-9]+)+$/, '코드 이름'], [/^[A-Z]+(_[A-Z0-9]+)+$/, '코드 이름']];
  const range = document.createRange();
  for (const el of document.querySelectorAll('body *')) {
    if (!vis(el) || el.closest('pre,code,script,style,textarea,[contenteditable=true],[data-qa-ignore]')) continue;
    const nodes = [...el.childNodes].filter((n) => n.nodeType === 3 && n.textContent.trim());
    if (!nodes.length) continue;
    const own = nodes.map((n) => n.textContent).join(' ').trim(), cs = getComputedStyle(el);
    for (const [re, w] of RAW) if (re.test(own)) { put('TXT1', 'fail', el, `화면에 ${w} 가 그대로 보인다`); break; }
    // 줄이 바뀌는 자리의 앞뒤 글자를 본다. 짧은 말(제목, 단추, 칸, 이름표)과 숫자만
    const short = own.length <= 24 || /^(H[1-6]|BUTTON|A|TH|LABEL)$/.test(el.tagName) || Boolean(el.closest('button,th,label,h1,h2,h3'));
    if (el.getBoundingClientRect().height > parseFloat(cs.fontSize) * 1.9) for (const n of nodes) {
      const t = n.textContent; if (t.length > 400) continue;
      let top = null;
      for (let i = 0; i < t.length; i++) {
        if (/\s/.test(t[i])) { continue; }
        range.setStart(n, i); range.setEnd(n, i + 1); const r = range.getClientRects()[0]; if (!r) continue;
        if (top !== null && r.top > top + 4 && i > 0 && !/\s/.test(t[i - 1])) {
          const a = t[i - 1], b = t[i], L = t.slice(0, i).split(/\s/).pop(), R = t.slice(i).split(/\s/)[0];
          if (/[\d,.]/.test(a) && /[\d,.]/.test(b) || (/\d/.test(a) && /[원%개명건점억만천회일월년분초]/.test(b))) put('TXT2', 'fail', el, `숫자가 두 줄로 쪼개진다: "${L} / ${R}"`);
          else if (short && /[가-힣A-Za-z]/.test(a) && /[가-힣A-Za-z]/.test(b)) put('TXT2', 'fail', el, `낱말 중간에서 줄이 꺾인다: "${L} / ${R}"`);
        }
        top = r.top;
      }
    }
    const cut = cs.textOverflow === 'ellipsis' && /hidden|clip/.test(cs.overflowX) && el.scrollWidth > el.clientWidth + 1;
    if (cut && el.clientWidth / el.scrollWidth < 0.5 && !el.title && !el.closest('[title],[aria-label]')) put('TXT3', 'warn', el, `말줄임으로 글자의 ${Math.round((el.clientWidth / el.scrollWidth) * 100)}% 만 보이고, 전체를 볼 길이 없다`);
  }
  return out.slice(0, 30);
};

// ─── 입력칸 ────────────────────────────────────────────────────────────────
export const FORM_AUDIT = (phone) => {
  const { vis, label } = window.__qa; const out = [];
  for (const el of document.querySelectorAll('input,textarea,select')) {
    if (!vis(el) || /^(hidden|submit|button|image|reset)$/.test(el.type)) continue;
    if (phone && !/^(checkbox|radio|range|color|file)$/.test(el.type) && parseFloat(getComputedStyle(el).fontSize) < 16) out.push({ code: 'FORM1', sev: 'warn', at: label(el), msg: `입력칸 글자가 ${parseFloat(getComputedStyle(el).fontSize)}px 이라 아이폰이 누를 때 화면을 확대한다(16px 이상)` });
    if (!phone && !el.labels?.length && !el.getAttribute('aria-label') && !el.getAttribute('aria-labelledby') && !el.title && !el.placeholder) out.push({ code: 'FORM2', sev: 'warn', at: label(el), msg: '무엇을 적는 칸인지 이름이 없다' });
  }
  return out;
};

// ─── 고정 막대가 끝 내용을 가린다 ──────────────────────────────────────────
export const COVER_AUDIT = async () => {
  const { vis, label } = window.__qa; const out = [];
  scrollTo(0, document.documentElement.scrollHeight); await new Promise((r) => setTimeout(r, 120));
  const bars = [...document.querySelectorAll('body *')].filter((e) => { const cs = getComputedStyle(e); if (cs.position !== 'fixed' || !vis(e) || cs.pointerEvents === 'none') return false; const r = e.getBoundingClientRect(); return r.bottom > innerHeight - 40 && r.top > innerHeight * 0.4 && r.width > 40; });
  const outer = bars.filter((b) => !bars.some((o) => o !== b && o.contains(b)));
  for (const b of outer) {
    const q = b.getBoundingClientRect(); let hit = null;
    for (const el of document.querySelectorAll('body *')) {
      if (b.contains(el) || el.contains(b) || !vis(el)) continue;
      if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && !el.matches('button,input,a[href],img')) continue;
      let skip = false; for (let n = el; n && n !== document.body; n = n.parentElement) { const p = getComputedStyle(n); if (p.position === 'fixed' || (n !== el && /(auto|scroll)/.test(p.overflowY) && n.scrollHeight > n.clientHeight + 4)) { skip = true; break; } } if (skip) continue;
      const r = el.getBoundingClientRect(); const w = Math.min(r.right, q.right) - Math.max(r.left, q.left), h = Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top);
      if (w > 8 && h > 6 && w * h > r.width * r.height * 0.3) { hit = el; break; }
    }
    if (hit) out.push({ code: 'COV1', sev: 'fail', at: label(hit), msg: '끝까지 내려도 아래 고정된 것에 가려 볼 수 없다', by: label(b) });
  }
  scrollTo(0, 0);
  return out;
};

// ─── 열린 창 ───────────────────────────────────────────────────────────────
export const SNAP = () => {
  const { vis } = window.__qa; const s = new WeakSet(); let n = 0;
  for (const e of document.querySelectorAll('body *')) if (vis(e)) { s.add(e); n++; }
  window.__qaSeen = s;
  const f = [...document.querySelectorAll('input,select,textarea')].map((e) => (e.type === 'checkbox' || e.type === 'radio' ? e.checked : e.value)).join('|');
  const a = [...document.querySelectorAll('[aria-expanded],[aria-selected],[aria-pressed],[aria-checked],[data-state],details')].map((e) => ['aria-expanded', 'aria-selected', 'aria-pressed', 'aria-checked', 'data-state', 'open'].map((k) => e.getAttribute(k)).join()).join('|');
  const c = [...document.querySelectorAll('body *')].map((e) => (typeof e.className === 'string' ? e.className : '')).join('|');
  let h = 0; for (const ch of `${document.body.innerText}#${f}#${a}#${c}#${n}`) h = (h * 31 + ch.charCodeAt(0)) | 0;
  return { sig: h, y: scrollY, text: (document.body.innerText || '').replace(/\s+/g, ' ').trim() };
};
export const LAYER = () => {
  const { vis, name, label, handler } = window.__qa; const seen = window.__qaSeen;
  const isNew = [...document.querySelectorAll('body *')].filter((e) => vis(e) && (!seen || !seen.has(e)));
  const roleSel = '[role=dialog],[role=alertdialog],dialog[open],[aria-modal=true],[role=menu],[role=listbox]';
  let L = isNew.find((e) => e.matches(roleSel) && e.getBoundingClientRect().height > 30);
  if (!L) L = isNew.find((e) => { const p = getComputedStyle(e).position, r = e.getBoundingClientRect(); return (p === 'fixed' || (p === 'absolute' && +getComputedStyle(e).zIndex > 0)) && r.width > 80 && r.height > 60 && !e.matches('[role=status],[role=alert],[aria-live]') && (e.innerText || '').trim().length > 1; });
  if (!L) return null;
  // 뒤를 어둡게 까는 막이 걸렸으면 그 안의 판을 본다
  const full = (e) => { const r = e.getBoundingClientRect(); return r.width >= innerWidth * 0.98 && r.height >= innerHeight * 0.98; };
  let P = L; for (let k = 0; k < 4 && full(P); k++) { const kids = [...P.children].filter((c) => vis(c) && (c.innerText || '').trim()); if (kids.length !== 1) break; P = kids[0]; }
  document.querySelectorAll('[data-qa-layer]').forEach((e) => e.removeAttribute('data-qa-layer')); P.setAttribute('data-qa-layer', ''); window.__ddScope = P;
  const r = P.getBoundingClientRect();
  const modal = L.matches('[role=dialog],[role=alertdialog],dialog,[aria-modal=true]') || full(L);
  const scrolls = [P, ...P.querySelectorAll('*')].some((e) => /(auto|scroll)/.test(getComputedStyle(e).overflowY) && e.scrollHeight > e.clientHeight + 4) || (/(auto|scroll)/.test(getComputedStyle(L).overflowY) && L.scrollHeight > L.clientHeight + 4);
  const close = [...L.querySelectorAll('button,a,[role=button]')].find((b) => vis(b) && (/닫기|취소|아니|확인|완료|나가기|나중에|close|cancel|dismiss|^[x×✕✖]$/i.test(name(b)) || /\b(x|close)\b|icon-x|lucide-x/i.test(b.querySelector('svg')?.getAttribute('class') || '')));
  return { at: label(P), modal, over: { l: Math.round(-r.left), t: Math.round(-r.top), r: Math.round(r.right - innerWidth), b: Math.round(r.bottom - innerHeight) }, scrolls, close: Boolean(close), focusIn: L.contains(document.activeElement), pageScroll: getComputedStyle(P).position === 'absolute' };
};
