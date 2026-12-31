#!/usr/bin/env node
// measure-render — **렌더된 화면**을 잰다. 소스 텍스트가 아니다.
//
// ★ 이 파일이 존재하는 이유는 실측된 구멍이다 (`ARCHITECTURE.md` 결함 ⑦).
// 우리 모든 검사는 소스를 읽는다. `contrast-check` 는 토큰 파일의 `--var: #hex` 만 본다.
// 그래서 **어느 값이 어느 값과 같이 나타나는가**를 모른다 —
// 그 정보는 소스에 없고 렌더에만 있다.
//
//   .card       { background: var(--paper-2) }   /* 카드가 배경을 바꿨다 */
//   .card .meta { color: var(--muted) }          /* 글자색은 상속 그대로 */
//
//   토큰 4개 각각:  전부 합격
//   합성된 실제 쌍: #9aa3ab on #f8fafa → 2.44:1  ❌      ← 재현 확인 2026-10-11
//
// 같은 뿌리의 결함 ⑨(라이트·다크 교차 테마 쌍 오보고)도 여기서 해소된다 —
// 테마를 **에뮬레이션해서 각각 재면** 어느 쌍이 실재하는지 묻지 않아도 된다.
//
// ─── 재는 것 셋 (승인 `#39 C`) ───────────────────────────────────────────────
//   ㉠ 합성 대비 쌍   보이는 모든 텍스트의 색 대 **알파 합성된 실제 배경** (라이트·다크 둘 다)
//   ㉡ 상태 대비      인터랙티브 요소를 **직접 눌러서** hover·focus-visible 상태의 대비
//   ㉢ 좁은 폭 넘침   320 · 414px 에서 가로 스크롤과 넘치는 요소
//   ㉣ 비텍스트 대비   체크박스·라디오·스위치의 테두리/바탕 · 아이콘만 있는 버튼의 아이콘 — 3:1
//   ㉤ 배치 무결성     **가려진 글자 · 잘린 글자 · 서로 겹친 글자** — 기본이다 (2026-10-12 사용자:
//                    "글씨 위치 깨짐, 도형 어긋남 등 6개 시안 곳곳에서 기본이 지켜지지 않았다. 앞으론 절대 안 된다")
//   ㉥ 뼈대(⚠️)       **모든 줄에서 비어 있는 칸** · **세로로 쌓인 블록의 왼쪽 시작선 어긋남** (승인 `#64 B`, 2026-11-02) —
//                    블라인드 비교에서 장치 쪽이 진 이유가 글자가 아니라 이런 배치였다. 계산으로 확실히 가려지는 둘만 넣었다
//                    (한쪽 쏠림·빈 가운데는 일부러 비운 여백과 구별되지 않는다 — 0.4.4 가리개의 교훈). ⚠️ 라서 exit 에 넣지 않는다
//   --stress          **곤란한 내용으로 바꿔 넣고 다시 잰다** (승인 `#65 C`) — 금액·개수는 10억 단위로, 표·목록 속 짧은 이름은
//                    긴 한글 복합명사로. 그 뒤 ㉤ 와 넘침이 그대로 판정한다(❌). 말줄임을 해 둔 칸은 잘림으로 세지 않는다.
//                    고정 문구라 바뀔 일이 없는 곳은 `data-stress-ignore` 를 단다
//   --cold            **처음 여는 순간을 띄워 본다** (승인 `#76 A`, 2026-11-27) — 글꼴이 아직 안 온 화면과 이미지가 안 온 화면을
//                    한 번씩 더 띄워, 다 불러온 화면과 견줘 버튼과 제목이 8px 넘게 밀리는 곳을 ⚠️ 로 표시한다.
//                    화면 설계서의 "오류" 상태(서버 실패)와 다른 것이다. 자리를 잡아 두지 않은 그림과 폭이 다른 대체 글꼴이 걸린다
//   --shots <폴더>    폭마다 스크린숏을 남긴다 — 기계가 못 보는 어긋남은 **눈으로** 본다(D 단계가 열게 한다)
//                    (2026-10-12 — 불변항 Ⅰ-1 이 이미 「비텍스트 UI 요소 3:1」 을 요구하는데 재지 않았다)
// `axe`·키보드·포커스트랩은 넣지 않았다 — 우리 축이 아니고, 게이트를 한 번에 늘리면
// 오탐 위험이 범위보다 빨리 자란다.
//
// ─── playwright 를 찾는 순서 — 이 순서가 설계의 핵심이다 ─────────────────────
// ★ **실측 (2026-10-11): 소비 레포에 playwright 가 깔려 있어도 우리가 못 본다.**
// node 는 cwd 가 아니라 **스크립트 위치**로 모듈을 해석한다. 우리 스크립트는
// `${CLAUDE_PLUGIN_ROOT}/scripts/` 에 있으므로 `import('playwright')` 는
// 대상 레포의 `node_modules` 를 보지 않는다 → `ERR_MODULE_NOT_FOUND`.
//
//   ① 대상 레포에서 명시 해석  createRequire(<대상>/package.json).resolve()
//      → 대상이 **고정한 버전**을 쓰므로 버전 충돌이 없다
//   ② 우리 optionalDependencies
//   ③ 없으면 **「미측정」이라고 말하고 통과**한다 (exit 0)
//
// ③ 이 D-18 의 교훈이다 — 아무도 만족시킬 수 없는 요구는 차단이 아니라 고장이다.
// 단 침묵하지는 않는다: 통과가 「다 괜찮다」로 읽히면 안 된다.
// `DESIGN_REQUIRE_BROWSER=1` 이면 브라우저 없음 자체를 실패로 만든다 (CI 용).
//
// 사용:
//   node scripts/measure-render.mjs <파일|디렉토리> [--target <레포>] [--json]
//   node scripts/measure-render.mjs prototypes --widths 320,414
//   node scripts/measure-render.mjs prototypes --stress          (곤란한 내용으로 바꿔 넣고 한 번 더)
// 종료코드: 0 = 통과 또는 미측정 · 1 = 실제 위반 · 2 = 사용법

import { readdirSync, statSync, existsSync, readFileSync } from 'node:fs';
import { join, resolve, relative, extname, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { findChromium } from './_browser.mjs';
import { PC, phoneApp } from './_view.mjs';
import { SETTLE_ANIMATIONS, AUDIT, NONTEXT_AUDIT, LAYOUT_AUDIT, FRAME_AUDIT, STRESS_SUBST, STATE_AUDIT, RANK_AUDIT, MARK_MOTION, COUNT_AUDIT, OVERFLOW_AUDIT } from './_audits.mjs';

// ─── 인자 ───────────────────────────────────────────────────────────────────
const argv = process.argv.slice(2);
const flag = (n, d) => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : d; };
const asJson = argv.includes('--json');
const shotsDir = flag('--shots') ? resolve(flag('--shots')) : null;
const stress = argv.includes('--stress');
const cold = argv.includes('--cold');
if (shotsDir) { const { mkdirSync } = await import('node:fs'); mkdirSync(shotsDir, { recursive: true }); }
const target = resolve(flag('--target', process.cwd()));
// ★ **측정 폭은 제품이 정한다** (2026-10-12 수정 — 실측 오탐 2건).
// 고정값 320·414 는 모바일 웹의 가정이다. control_tower 맥 앱은 창 최소 폭이 **420px**
// (`BrowserWindow({ minWidth: 420 })`) 라 320·414 넘침은 **존재할 수 없는 화면**이었고,
// 정작 실제 최소 폭 420 에서의 넘침(문서 427px)은 고정값으로는 잡히지 않았다.
// 순서: ① `--widths` ② `design.config.json` 의 `widths` ③ Electron `minWidth` 감지 ④ 320·414
function resolveWidths() {
  if (flag('--widths')) return { list: String(flag('--widths')).split(',').map(Number).filter(Boolean), from: '--widths' };
  try {
    const conf = JSON.parse(readFileSync(join(target, 'design.config.json'), 'utf8'));
    if (Array.isArray(conf.widths) && conf.widths.length) return { list: conf.widths.map(Number).filter(Boolean), from: 'design.config.json' };
  } catch { /* 설정 없음 */ }
  const roots = [target];
  for (const d of ['apps', 'packages']) {
    try { for (const n of readdirSync(join(target, d))) roots.push(join(target, d, n)); } catch { /* 없음 */ }
  }
  const mins = [];
  for (const r of roots) {
    let pkg;
    try { pkg = JSON.parse(readFileSync(join(r, 'package.json'), 'utf8')); } catch { continue; }
    const deps = { ...pkg.dependencies, ...pkg.devDependencies };
    if (!deps.electron) continue;
    const walk = (dir, depth) => {
      if (depth > 4) return;
      let names; try { names = readdirSync(dir); } catch { return; }
      for (const n of names) {
        if (n === 'node_modules' || n.startsWith('.')) continue;
        const f = join(dir, n);
        let st; try { st = statSync(f); } catch { continue; }
        if (st.isDirectory()) walk(f, depth + 1);
        else if (/\.(m?[jt]s)$/.test(n)) {
          const m = readFileSync(f, 'utf8').match(/minWidth\s*:\s*(\d+)/);
          if (m) mins.push({ w: +m[1], at: relative(target, f) });
        }
      }
    };
    walk(join(r, 'src', 'main'), 0);
    walk(join(r, 'electron'), 0);
  }
  if (mins.length) {
    const m = mins.sort((a, b) => a.w - b.w)[0];
    return { list: [m.w, 1280], from: `Electron minWidth (${m.at})` };
  }
  return { list: [320, 414], from: '기본값(모바일 웹 가정)', pc: !phoneApp(target) };   // pc: 넘침은 좁은 폭에서 재고, 눈으로 볼 스크린숏은 PC 도 찍는다
}
const widthsInfo = resolveWidths();
const widths = widthsInfo.list;
// 이름은 **파일 이름**에서 — 상대 경로(`../../x.html`)를 쓰면 `._..` 로 시작하는 **숨김 파일**이 된다(섀도 런 실측)
const shotName = (rel, width) => `${(urlArg ? rel.replace(/^https?:\/\/[^/]+/, '') || 'root' : rel.split(/[\\/]/).pop()).replace(/[^\w가-힣.-]+/g, '_').replace(/^[._]+/, '').slice(-80) || 'page'}@${width}.png`;
const consumed = new Set([flag('--target'), flag('--widths'), flag('--url'),
  flag('--routes'), flag('--inject')].filter(Boolean));
// ★ `--url` — **떠 있는 주소를 잰다** (2026-10-12 추가).
// 빌드 산출물을 `file://` 로 열면 절대 경로 asset(`/assets/…`)이 전부 실패해
// **빈 화면이 나오고, 그것을 「통과」로 보고했다**(실측). SPA·Electron 렌더러는
// 떠 있는 서버로만 제대로 뜬다. `design.config.json` 의 `paths.render` 가 이 값이다.
// `--routes` 로 한 주소 안의 여러 화면을 잴 수 있다 (SPA 라우팅).
const urlArg = flag('--url');
// ★ `--inject <file.js>` — **상태를 주입해서 잰다** (2026-10-12 추가).
// 화면 문서는 상태 5종을 요구하는데(`validate-screen`), 실제 앱을 그냥 띄우면
// **한 상태만** 잴 수 있다. 실측: control_tower 맥 앱을 HTTP 로 띄우니
// Electron 브리지(`window.ct`)가 없어 **「실패」 상태**가 렌더됐다 — 그것도 사실이지만
// 「정상」·「빈」·「부분」을 재지 않고 통과를 보고하면 5종 요구가 말뿐이 된다.
//
// 기전은 장치가, **자극은 제품이** 갖는다 — `products/<제품>/render-states/*.js`.
// 그 파일들은 「각 상태가 무엇인가」를 코드로 적은 것이므로 **설계 산출물**이다.
const injectArg = flag('--inject');
const routes = flag('--routes') ? String(flag('--routes')).split(',').map((r) => r.trim()) : [''];
const pathArg = argv.find((a) => !a.startsWith('--') && !consumed.has(a)
  && a !== urlArg && a !== flag('--routes') && a !== injectArg);

if (!pathArg && !urlArg) {
  console.error('사용법: node scripts/measure-render.mjs <파일|디렉토리> [--target <레포>] [--widths 320,414] [--json]');
  console.error('        node scripts/measure-render.mjs --url http://localhost:4173 [--routes /,/todos] [--target <레포>]');
  process.exit(2);
}
const root = pathArg ? resolve(pathArg) : null;
if (root && !existsSync(root)) { console.error(`경로 없음: ${root}`); process.exit(2); }

let injectSrc = null;
let injectName = null;
if (injectArg) {
  const ip = resolve(injectArg);
  if (!existsSync(ip)) { console.error(`주입 파일 없음: ${ip}`); process.exit(2); }
  injectSrc = readFileSync(ip, 'utf8');
  injectName = relative(process.cwd(), ip) || ip;
}

// ─── 대상 파일 ──────────────────────────────────────────────────────────────
function* walk(dir) {
  for (const name of readdirSync(dir)) {
    if (name.startsWith('.') || name === 'node_modules') continue;
    const full = join(dir, name);
    let s; try { s = statSync(full); } catch { continue; }
    if (s.isDirectory()) yield* walk(full);
    else if (extname(name) === '.html' && name !== 'review.html') yield full;
  }
}
// 대상은 **파일 또는 주소**다. 주소 모드에서는 `--routes` 가 화면 목록이 된다.
const targetsList = urlArg
  ? routes.map((r) => ({ url: new URL(r || '/', urlArg).href, rel: `${urlArg.replace(/\/$/, '')}${r || '/'}` }))
  : (statSync(root).isDirectory() ? [...walk(root)] : [root])
      .map((f) => ({ url: pathToFileURL(f).href, rel: relative(process.cwd(), f) || f }));
if (!targetsList.length) {
  console.error(urlArg ? `주소가 없다` : `.html 파일이 없다: ${root}`);
  process.exit(2);
}

const writeOut = (str) => new Promise((r) => process.stdout.write(str + '\n', r));

// ─── 실행 ───────────────────────────────────────────────────────────────────
const found = await findChromium(target);
if (!found) {
  const required = process.env.DESIGN_REQUIRE_BROWSER === '1';
  const msg = `[measure-render] **미측정** — playwright 를 찾지 못했다.\n`
    + `  찾은 순서: ① ${relative(process.cwd(), target) || '.'}/node_modules  ② ~/.design-device/runtime  ③ 장치의 optionalDependencies\n`
    + `  ${targetsList.length}개 대상의 렌더 대비·상태·넘침을 **재지 않았다.**\n`
    + `  통과가 아니라 미측정이다 — 보고할 때 그렇게 말할 것.\n`
    + `  깔려면 (한 기계에 한 번, **대상 레포에는 깔지 않는다**):\n`
    + `      node ${join(import.meta.dirname ?? '.', 'setup-render.mjs')}`;
  if (asJson) console.log(JSON.stringify({ measured: false, reason: 'no-playwright', files: targetsList.length, widths: widthsInfo }, null, 2));
  else console.error(msg);
  process.exit(required ? 1 : 0);
}

const { chromium } = found;
const browser = await chromium.launch({ headless: true });
const results = [];
const empties = [];      // 렌더가 비어 있던 (파일, 테마)
let measuredCount = 0;   // 실제로 잰 텍스트 요소 수
const ranks = [];        // IA6 — 파일마다 한 줄
const colds = [];        // --cold 로 찾은 밀림 — ⚠️ (exit 에 넣지 않는다)
let coldRan = 0;         // --cold 로 띄워 본 장면 수
// 누를 것과 제목의 세로 자리. 같은 문서를 다시 띄우므로 순서로 짝짓는다
const POS_AUDIT = `(() => [...document.querySelectorAll('h1,h2,h3,button,a,[role=button],[data-rank],input,select,textarea')]
  .filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; }).slice(0, 300)
  .map((e) => ({ t: (e.innerText || e.getAttribute('aria-label') || e.tagName).trim().replace(/\\s+/g, ' ').slice(0, 24), tag: e.tagName.toLowerCase(), y: Math.round(e.getBoundingClientRect().top + scrollY) })))()`;
const shots = [];        // --shots 로 남긴 스크린숏
const frames = [];       // ㉥ 뼈대 — ⚠️ (exit 에 넣지 않는다)
let stressed = 0;        // --stress 로 바꿔 넣은 글자 수

try {
  for (const { url, rel } of targetsList) {

    // ㉠ 합성 대비 — 라이트·다크 각각. 테마를 에뮬레이션하므로 교차 테마 쌍이 생기지 않는다.
    for (const scheme of ['light', 'dark']) {
      const ctx = await browser.newContext({ colorScheme: scheme, viewport: { width: 1280, height: 800 } });
      const page = await ctx.newPage();
      // 콘솔·네트워크 실패를 모은다 — 빈 렌더의 **원인**을 말해 주지 않으면
      // 사용자가 "왜 안 쟀는지" 알 수 없고, 그러면 미측정 보고가 소음이 된다.
      const pageErrors = [];
      page.on('console', (e) => { if (e.type() === 'error') pageErrors.push(e.text().slice(0, 120)); });
      page.on('pageerror', (e) => pageErrors.push(`pageerror: ${String(e).slice(0, 120)}`));
      page.on('requestfailed', (r) => pageErrors.push(`요청 실패: ${r.url().split('/').pop()}`));
      // 주입은 **페이지 스크립트보다 먼저** 돌아야 한다 — 앱이 브리지를 읽는 시점이 더 이르다.
      if (injectSrc) await page.addInitScript({ content: injectSrc });
      await page.goto(url, { waitUntil: 'load' });
      // SPA 는 load 직후 비어 있다. 짧게 기다린 뒤 센다.
      await page.waitForTimeout(600);
      await page.evaluate(MARK_MOTION);
      await page.addStyleTag({ content: '*,*::before,*::after{transition:none!important;animation:none!important}' });
      for (let k = 0; k < 3; k++) { if (!(await page.evaluate(SETTLE_ANIMATIONS))) break; await page.waitForTimeout(60); }

      const c = await page.evaluate(COUNT_AUDIT);
      measuredCount += c.textElements;
      if (c.textElements === 0) {
        empties.push({ file: rel, scheme, ...c, errors: [...new Set(pageErrors)].slice(0, 5) });
        await ctx.close();
        continue;   // 잴 것이 없으면 아래 검사를 돌리는 의미가 없다
      }

      for (const f of await page.evaluate(AUDIT)) results.push({ ...f, file: rel, scheme });
      for (const f of await page.evaluate(NONTEXT_AUDIT)) results.push({ ...f, file: rel, scheme });
      if (scheme === 'light') for (const f of await page.evaluate(LAYOUT_AUDIT)) results.push({ ...f, file: rel, scheme, width: 1280 });
      if (scheme === 'light') ranks.push({ file: rel, ...(await page.evaluate(RANK_AUDIT)) });
      if (scheme === 'light') for (const f of await page.evaluate(FRAME_AUDIT)) frames.push({ ...f, file: rel });

      // 사람은 보드에서 PC 폭을 먼저 본다(2026-12-31). 좁은 폭만 찍으면 사용자가 처음 보는 화면을 장치가 본 적이 없게 된다
      if (scheme === 'light' && shotsDir && widthsInfo.pc) { const f = join(shotsDir, shotName(rel, PC)); await page.screenshot({ path: f, fullPage: true }); shots.push(f); }

      // ㉡ 상태 대비 — 인터랙티브 요소를 직접 누른다.
      const handles = await page.$$('a, button, [role="button"], summary, input, select, textarea, [tabindex]');
      for (const h of handles.slice(0, 40)) {           // 상한 — 큰 페이지에서 시간이 폭발한다
        try {
          if (!(await h.isVisible())) continue;
          await h.evaluate((el) => { window.__designTargetEl = el; });
          const base = await h.evaluate(() => null);    // 핸들 유효성 확인
          void base;
          for (const state of ['hover', 'focus']) {
            if (state === 'hover') {
              await h.hover({ timeout: 800, force: true });
            } else {
              // ★ 마우스를 먼저 치운다. 안 치우면 hover 가 **그대로 걸려 있어서**
              // focus 측정이 hover 값을 다시 보고한다 (실측: 같은 2.56:1 이 두 줄).
              // 두 상태는 서로 다른 사실이므로 섞이면 둘 다 거짓이 된다.
              await page.mouse.move(0, 0);
              await h.evaluate((el) => el.focus?.());
            }
            const r = await page.evaluate(STATE_AUDIT);
            if (state === 'focus') await h.evaluate((el) => el.blur?.());
            if (r && r.ratio < r.need) {
              results.push({
                kind: 'state', file: rel, scheme, state,
                at: await h.evaluate((el) => {
                  const cls = typeof el.className === 'string' && el.className.trim()
                    ? '.' + el.className.trim().split(/\s+/)[0] : '';
                  const t = (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 20);
                  return `${el.tagName.toLowerCase()}${cls}${t ? ` "${t}"` : ''}`;
                }),
                ...r,
              });
            }
          }
        } catch { /* 누를 수 없는 요소는 넘긴다 */ }
      }
      await ctx.close();
    }

    // ㉢ 좁은 폭 넘침
    for (const width of widths) {
      const ctx = await browser.newContext({ viewport: { width, height: 800 } });
      const page = await ctx.newPage();
      if (injectSrc) await page.addInitScript({ content: injectSrc });
      await page.goto(url, { waitUntil: 'load' });
      await page.waitForTimeout(400);
      const o = await page.evaluate(OVERFLOW_AUDIT);
      if (o.scrolls) results.push({ kind: 'overflow', file: rel, width, ...o });
      await page.evaluate(MARK_MOTION);
      await page.addStyleTag({ content: '*,*::before,*::after{transition:none!important;animation:none!important}' });
      for (let k = 0; k < 3; k++) { if (!(await page.evaluate(SETTLE_ANIMATIONS))) break; await page.waitForTimeout(60); }
      for (const f of await page.evaluate(LAYOUT_AUDIT)) results.push({ ...f, file: rel, scheme: 'light', width });
      if (shotsDir) {
        const nm = shotName(rel, width);
        await page.screenshot({ path: join(shotsDir, nm), fullPage: true });
        shots.push(join(shotsDir, nm));
      }
      if (cold && width === widths[0]) {
        // 다 불러온 화면의 자리를 기준으로, 글꼴만 막은 화면과 이미지만 막은 화면을 따로 띄워 견준다
        const basePos = await page.evaluate(POS_AUDIT);
        for (const [scene, types, label] of [['font', ['font'], '글꼴이 오기 전'], ['image', ['image'], '이미지가 안 올 때']]) {
          const c2 = await browser.newContext({ viewport: { width, height: 800 } });
          const p2 = await c2.newPage();
          let blocked = 0;
          await p2.route('**/*', (route) => { if (types.includes(route.request().resourceType())) { blocked++; return route.abort(); } return route.continue(); });
          if (injectSrc) await p2.addInitScript({ content: injectSrc });
          try {
            await p2.goto(url, { waitUntil: 'load' });
            await p2.waitForTimeout(400);
            await p2.addStyleTag({ content: '*,*::before,*::after{transition:none!important;animation:none!important}' });
      for (let k = 0; k < 3; k++) { if (!(await p2.evaluate(SETTLE_ANIMATIONS))) break; await p2.waitForTimeout(60); }
            const pos = await p2.evaluate(POS_AUDIT);
            coldRan++;
            if (blocked && pos.length === basePos.length) {
              const moved = pos.map((q, i) => ({ ...q, dy: q.y - basePos[i].y })).filter((q) => Math.abs(q.dy) > 8).sort((a, b) => Math.abs(b.dy) - Math.abs(a.dy));
              if (moved.length) colds.push({ scene, label, file: rel, width, blocked, count: moved.length, worst: moved.slice(0, 3).map((q) => `${q.tag} "${q.t}" ${q.dy > 0 ? '아래로' : '위로'} ${Math.abs(q.dy)}px`) });
              if (moved.length && shotsDir) { const nm = `${rel.split(/[\\/]/).pop().replace(/[^\w가-힣.-]+/g, '_').replace(/^[._]+/, '').slice(-80) || 'page'}@${width}-${scene}.png`; await p2.screenshot({ path: join(shotsDir, nm), fullPage: true }); shots.push(join(shotsDir, nm)); }
            }
          } catch { /* 이 장면을 띄우지 못하면 넘긴다. 재지 못한 것으로 남는다 */ }
          await c2.close();
        }
      }
      if (stress) {
        const n = await page.evaluate(STRESS_SUBST);
        stressed += n;
        if (n) {
          await page.waitForTimeout(50);
          const so = await page.evaluate(OVERFLOW_AUDIT);
          if (so.scrolls) results.push({ kind: 'overflow', stress: true, file: rel, width, ...so });
          for (const f of await page.evaluate(LAYOUT_AUDIT)) results.push({ ...f, stress: true, file: rel, scheme: 'light', width });
          if (shotsDir) { const nm = `${rel.split(/[\\/]/).pop().replace(/[^\w가-힣.-]+/g, '_').replace(/^[._]+/, '').slice(-80) || 'page'}@${width}-stress.png`; await page.screenshot({ path: join(shotsDir, nm), fullPage: true }); shots.push(join(shotsDir, nm)); }
        }
      }
      await ctx.close();
    }
  }
} finally {
  await browser.close();
}

// ─── 보고 ───────────────────────────────────────────────────────────────────
// ★ **테마에 반응하지 않는 페이지는 한 번만 보고한다** (2026-10-12 수정).
// 라이트·다크에서 **값까지 똑같이** 걸리면 그 페이지는 색 스킴에 반응하지 않는 것이고,
// 두 줄로 보고하는 것은 소음이다 — 실측: control_tower 맥 앱은 UI_GUIDE §4 가
// 「다크 모드 v1 비범위」로 정했으므로 단일 테마가 **맞는 구현**인데 검출이 2배로 나왔다.
// 값이 다르면 테마마다 다른 사실이므로 접지 않는다.
const uniq = [];
const seen = new Map();
for (const r of results) {
  // 테마를 뺀 키로 먼저 묶는다 — 같은 고장이 두 테마에서 같은 숫자면 한 건이다.
  const base = `${r.kind}|${r.stress ? 'S' : ''}|${r.file}|${r.state ?? ''}|${r.what ?? ''}|${r.width ?? ''}|${r.at ?? ''}|${r.ratio ?? ''}|${r.fg ?? ''}|${r.bg ?? ''}`;
  const prev = seen.get(base);
  // 같은 테마 안의 같은 줄은 **반복 요소**(표의 행마다 같은 체크 원)다 — 테마 무반응이 아니다
  if (prev && prev.scheme === r.scheme) { prev.count = (prev.count ?? 1) + (r.count ?? 1); continue; }
  if (prev) { prev.scheme = '단일(테마 무반응)'; continue; }
  const copy = { ...r };
  seen.set(base, copy);
  uniq.push(copy);
}

// ★ 하나도 재지 못했으면 **통과가 아니라 미측정**이다.
const nothingMeasured = measuredCount === 0;

if (asJson) {
  // ★ `console.log` 뒤 바로 `process.exit` 하면 **파이프 출력이 잘린다** (2026-10-12 실측 —
  // control_tower 아트보드 10장의 JSON 이 중간에서 끊겨 파싱이 실패했다). 다 쓴 뒤에 끝낸다.
  await writeOut(JSON.stringify({
    measured: !nothingMeasured,
    reason: nothingMeasured ? 'empty-render' : undefined,
    via: found.from, files: targetsList.length, inject: injectName,
    textElementsMeasured: measuredCount,
    widths: widthsInfo, ranks, shots, frames, stress: stress ? { replaced: stressed } : undefined,
    cold: cold ? { scenes: coldRan, shifts: colds } : undefined,
    empties, findings: uniq,
  }, null, 2));
  process.exit(uniq.length ? 1 : (nothingMeasured && process.env.DESIGN_REQUIRE_BROWSER === '1' ? 1 : 0));
}

console.log(`[measure-render] ${targetsList.length}개 대상 · 렌더 측정 (${found.from})`);
console.log(`  테마 light·dark · 폭 ${widths.join('·')}px (${widthsInfo.from})${injectName ? ` · 주입 ${injectName}` : ''}`);
if (nothingMeasured) {
  console.error(`\n[measure-render] **미측정** — 렌더에 잴 것이 없었다. 통과가 아니다.`);
  for (const e of empties.slice(0, 4)) {
    console.error(`  ${e.file} (${e.scheme}) — 요소 ${e.elements}개 · 텍스트 ${e.textElements}개 · 본문 ${e.bodyChars}자`);
    for (const m of e.errors) console.error(`      ${m}`);
  }
  console.error(`\n  흔한 원인 — **빌드 산출물을 \`file://\` 로 열었다.** 절대 경로 asset(\`/assets/…\`)이`);
  console.error(`  file 스킴에서 실패해 스크립트·스타일이 뜨지 않는다. 떠 있는 서버를 가리킨다:`);
  console.error(`      npx vite preview   또는   python3 -m http.server -d <빌드폴더>`);
  console.error(`  그리고 **보고에 「렌더는 재지 않았다」를 적는다** — 통과라고 쓰지 않는다.`);
  process.exit(process.env.DESIGN_REQUIRE_BROWSER === '1' ? 1 : 0);
}
if (empties.length) {
  console.log(`\n⚠️  일부가 비어 있었다 — ${empties.length}개 (파일, 테마) 조합. 그 조합은 재지 않았다:`);
  for (const e of empties.slice(0, 4)) console.log(`     ${e.file} (${e.scheme})`);
}
// IA6 는 ⚠️ — exit 에 넣지 않는다 (기계 상한, #38 D). 대신 **미측정도 말한다.**
for (const k of ranks) {
  if (k.status === 'flat') {
    console.log(`\n⚠️  [IA6 진입점] 1순위가 가장 무겁지 않다 — ${k.ratio}배 (필요 1.2배)`);
    console.log(`     ${k.file} — 1순위 ${k.at} 무게 ${k.rankW} · 더 무거운/같은 것 ${k.rival} 무게 ${k.rivalW}`);
    console.log('     → 화면 문서 §4 의 1순위가 렌더에서 이기지 못한다. 크기·굵기·표면으로 진입점을 세운다');
  } else if (k.status === 'loud') {
    console.log(`\n⚠️  [IA6 진입점] 1순위만 너무 크지 않은지 봐 주세요 — 다음으로 무거운 글자의 ${k.ratio}배 (3배 넘음, 막지 않는다)`);
    console.log(`     ${k.file} — 1순위 ${k.at} 무게 ${k.rankW} · 다음 ${k.rival} 무게 ${k.rivalW}`);
    console.log('     → 과한지는 사람이 정한다. --shots 로 찍은 화면을 사용자에게 함께 보인다. 일부러 크게 쓴 것이면 그대로 둔다');
  } else if (k.status === 'below-fold') {
    console.log(`\n⚠️  [IA6 진입점] 1순위가 첫 화면 밖이다 — top ${k.top}px / 뷰포트 ${k.vh}px`);
    console.log(`     ${k.file} — ${k.at}`);
  } else if (k.status === 'non-text') {
    console.log(`\n·  [IA6 진입점] 미측정 — 1순위 ${k.at} 가 글자가 아닌 요소라 글자 무게로 잴 수 없다 (첫 화면 안에는 있다)`);
  } else if (k.status === 'unmarked') {
    console.log(`\n·  [IA6 진입점] 미측정 — ${k.file} 에 data-rank="1" 이 없다 (화면 문서 §4 의 1순위에 단다)`);
  }
}
// ㉥ 뼈대는 ⚠️ — exit 에 넣지 않는다. 일부러 그렇게 둔 것이면 화면 문서나 시안 머리에 이유를 적는다
for (const f of frames) {
  console.log(`\n⚠️  [뼈대] ${f.what}`);
  console.log(`     ${f.file} — ${f.at}`);
  console.log(`     ← ${f.by}`);
}
if (frames.length) console.log('     → 늘 비는 칸은 빼거나 채우고, 시작선은 위아래 블록의 글자 시작을 맞춘다. 의도한 것이면 이유를 남긴다');
for (const c of colds) {
  console.log(`\n⚠️  [처음 여는 순간 · ${c.label}] 누를 것과 제목 ${c.count}개가 밀린다  ${c.width}px`);
  console.log(`     ${c.file}`);
  for (const w of c.worst) console.log(`     ← ${w}`);
}
if (colds.length) console.log('     → 그림에는 가로세로 비를 정해 자리를 잡아 두고, 대체 글꼴은 폭이 비슷한 것으로 고른다. 눌러야 할 버튼이 손 밑에서 움직이지 않게 한다');
if (cold) console.log(`\n·  [처음 여는 순간] 글꼴과 이미지를 막은 장면 ${coldRan}개를 폭 ${widths[0]}px 에서 띄워 다 불러온 화면과 견줬다${coldRan ? '' : ' (띄우지 못했다)'}${colds.length ? '' : coldRan ? '. 밀리는 곳 없음(막을 글꼴이나 이미지가 없던 화면은 견줄 것이 없다)' : ''}`);
if (stress) console.log(`\n·  [곤란한 내용] 글자 ${stressed}곳을 바꿔 넣고 폭 ${widths.join('·')}px 에서 다시 쟀다${stressed ? '' : ' — 바꿀 데이터가 없었다(금액·개수·표·목록 속 이름)'}`);
if (shots.length) {
  console.log(`\n📷 스크린숏 ${shots.length}장 — ${shotsDir}`);
  console.log('   **Read 로 한 장씩 연다.** 기계가 못 보는 것(도형 어긋남 · 아이콘 중심 · 이미지가 얼굴을 가림)은 눈이 본다');
}
if (!uniq.length) {
  console.log(`\n통과 — 렌더된 화면에서 위반 없음 (텍스트 요소 ${measuredCount}개 측정).`);
  process.exit(0);
}
for (const r of uniq) {
  if (r.kind === 'contrast') {
    console.log(`\n❌ [렌더 대비] ${r.ratio}:1 (필요 ${r.need}:1)  ${r.scheme}`);
    console.log(`     ${r.file} — ${r.at}`);
    console.log(`     ${r.fg} on ${r.bg}  ·  ${r.size} / ${r.weight}`);
    console.log('     → 토큰 각각은 합격일 수 있다. 이 **쌍**이 미달이다');
  } else if (r.kind === 'layout') {
    console.log(`\n❌ [배치${r.stress ? ' · 곤란한 내용' : ''}] ${r.what}  ${r.width ?? ''}px`);
    console.log(`     ${r.file} — ${r.at}`);
    console.log(`     ← ${r.by}`);
    console.log('     → 기본이다. 글자는 가려지거나 잘리거나 겹치면 안 된다');
  } else if (r.kind === 'nontext') {
    console.log(`\n❌ [비텍스트 대비] ${r.what} ${r.ratio}:1 (필요 3:1)  ${r.scheme}${r.count > 1 ? `  · 같은 요소 ${r.count}개` : ''}`);
    console.log(`     ${r.file} — ${r.at}${r.example ? ` (예: "${r.example}")` : ''}`);
    console.log(`     ${r.fg} on ${r.bg}`);
    console.log('     → 글자가 아니어도 이 테두리·아이콘이 「여기 누를 것이 있다」 의 유일한 단서다 (WCAG 1.4.11)');
  } else if (r.kind === 'state') {
    console.log(`\n❌ [상태 대비] ${r.state} ${r.ratio}:1 (필요 ${r.need}:1)  ${r.scheme}`);
    console.log(`     ${r.file} — ${r.at}`);
    console.log(`     ${r.fg} on ${r.bg}`);
  } else {
    console.log(`\n❌ [넘침${r.stress ? ' · 곤란한 내용' : ''}] ${r.width}px 에서 가로 스크롤 — 문서 ${r.docWidth}px / 뷰포트 ${r.viewport}px`);
    console.log(`     ${r.file}`);
    if (r.elements.length) console.log(`     ${r.elements.join(' · ')}`);
  }
}
console.log(`\n총 ${uniq.length}건. 불변항 Ⅰ-1 · 안티패턴 G3·IA5.`);
process.exit(1);
