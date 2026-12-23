#!/usr/bin/env node
// walk — 구현된 화면을 **돌아다니며 눌러 본다**. measure-render 는 가만히 있는 화면을 재고, 이것은 쓰는 사람처럼 움직인다.
//
// 왜 (2026-12-23): 레포 전체 이력을 읽어 보니 구현 뒤 문제의 대부분이 "열거나 눌러야 보이는 것" 이었다.
// 뒤로 갈 길이 없는 화면, 카드인데 글자만 눌리는 칸, 눌러도 반응 없는 단추, 실패했는데 조용한 저장. 가만히 재서는 하나도 안 잡힌다.
// 코드(NAV1 등)의 뜻과 실제 사례는 qa/checklist.json 과 qa/CHECKLIST.md 에 있다.
//
// ★ 안전. 실제 자료를 바꾸지 않는다.
//   - 이 기계의 주소(localhost)만 연다. 다른 주소는 --allow-remote 를 사람이 적을 때만
//   - 읽기가 아닌 요청(POST, PUT, PATCH, DELETE)은 서버로 보내지 않고 실패로 돌려준다. 그 김에 실패했을 때 화면이 말하는지도 본다
//     읽기인데 POST 를 쓰는 주소는 design.config.json 의 qa.allowPost 에 적는다(예: ["/graphql"])
//   - 삭제, 결제, 발송, 로그아웃처럼 보이는 단추는 누르지 않고 "누르지 않은 것" 으로 적는다
//
// 사용:
//   node qa/walk.mjs --url http://localhost:3000 [--routes /,/orders] [--target <레포>] [--shots <폴더>] [--json]
//   node qa/walk.mjs --serve <빌드 폴더> [--spa]         서버를 잠깐 띄워 돈다
//   --ledger docs/qa-ledger.json   지난번에 나온 문제를 이번에 다시 재서 고쳐졌는지 적는다
//   --storage state.json           로그인한 상태(playwright storageState) · --inject f.js  상태 주입(measure-render 와 같다)
//   --max-routes 12 · --max-clicks 24 · --only NAV,HIT · --widths 320,414 · --jobs 4
// 종료 코드: 0 = 문제 없음 또는 미측정 · 1 = 고칠 것 있음 · 2 = 사용법
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, relative, resolve } from 'node:path';
import { cpus } from 'node:os';
import { findChromium } from '../scripts/_browser.mjs';
import { AUDIT, NONTEXT_AUDIT, LAYOUT_AUDIT, OVERFLOW_AUDIT, MARK_MOTION, SETTLE_ANIMATIONS } from '../scripts/_audits.mjs';
import { PRELOAD, INSTALL, FIND_BACK, HIT_AUDIT, TEXT_AUDIT, FORM_AUDIT, COVER_AUDIT, SNAP, LAYER } from './_page.mjs';
import { mergeLedger } from './_ledger.mjs';

const argv = process.argv.slice(2);
const flag = (n, d) => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : d; };
const has = (n) => argv.includes(n);
const target = resolve(flag('--target', process.cwd()));
let conf = {}; try { conf = JSON.parse(readFileSync(join(target, 'design.config.json'), 'utf8')); } catch { /* 설정 없음 */ }
const q = conf.qa && typeof conf.qa === 'object' ? conf.qa : {};
const asJson = has('--json');
const log = (...a) => { if (!asJson) console.log(...a); };
const only = flag('--only') ? flag('--only').split(',') : null;
const want = (...codes) => !only || codes.some((c) => only.some((o) => c.startsWith(o) || o.startsWith(c)));
const maxRoutes = +flag('--max-routes', q.maxRoutes ?? 12), maxClicks = +flag('--max-clicks', q.maxClicks ?? 24);
const jobs = Math.max(1, Math.min(+flag('--jobs', 4), Math.max(2, cpus().length - 2)));   // 컴퓨터를 다 쓰지 않는다
const shotsDir = flag('--shots') ? resolve(flag('--shots')) : null; if (shotsDir) mkdirSync(shotsDir, { recursive: true });

// ─── 주소 ──────────────────────────────────────────────────────────────────
let server = null, base = flag('--url', flag('--serve') ? null : q.url ?? conf.paths?.render);
if (flag('--serve')) {
  const root = resolve(flag('--serve')); if (!existsSync(root)) { console.error(`폴더 없음: ${root}`); process.exit(2); }
  const TYPE = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2' };
  server = createServer((req, res) => {
    let p = join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (!p.startsWith(root)) { res.writeHead(403); return res.end(); }
    if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
    if (!existsSync(p) && existsSync(`${p}.html`)) p += '.html';
    if (!existsSync(p) && has('--spa') && !extname(p)) p = join(root, 'index.html');
    if (!existsSync(p)) { res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' }); return res.end('<h1>404</h1>'); }
    res.writeHead(200, { 'content-type': TYPE[extname(p)] ?? 'application/octet-stream' }); res.end(readFileSync(p));
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r)); base = `http://127.0.0.1:${server.address().port}/`;
}
if (!base) { console.error('사용: node qa/walk.mjs --url http://localhost:3000 [--routes /,/orders] [--target <레포>] [--ledger docs/qa-ledger.json]\n      node qa/walk.mjs --serve <빌드 폴더> [--spa]'); process.exit(2); }
const start = new URL(base);
if (!/^(localhost|127\.0\.0\.1|\[::1\]|0\.0\.0\.0|.+\.localhost)$/.test(start.hostname) && !has('--allow-remote')) {
  console.error(`이 기계의 주소가 아니다: ${start.hostname}\n  눌러 보는 검사라서 실제 서비스에는 기본으로 돌리지 않는다. 사람이 괜찮다고 한 주소면 --allow-remote 를 붙인다.`); process.exit(2);
}

const found = await findChromium(target);
if (!found) {
  const msg = `[qa-walk] **미측정** — playwright 를 찾지 못했다. 통과가 아니다.\n  한 기계에 한 번: node ${join(import.meta.dirname, '..', 'scripts', 'setup-render.mjs')}`;
  if (asJson) console.log(JSON.stringify({ measured: false, reason: 'no-playwright' })); else console.error(msg);
  server?.close(); process.exit(process.env.DESIGN_REQUIRE_BROWSER === '1' ? 1 : 0);
}
const browser = await found.chromium.launch({ headless: true });

// ─── 공통 ──────────────────────────────────────────────────────────────────
const findings = [], skipped = [], notes = [], covered = new Set();   // covered: "코드|경로" 와 "press|경로|누른 것" — 이번에 실제로 본 것. 고쳐졌다고 적을 근거다
const SKIP = new RegExp(q.skip ?? '삭제|지우기|탈퇴|해지|결제|구매|주문하기|송금|발송|(?<!내)보내기|전송|게시|발행|배포|로그아웃|초기화|delete|remove|destroy|pay|purchase|checkout|send|publish|deploy|log ?out|sign ?out|reset', 'i');
const BAD = /못했|실패|오류|에러|문제가|다시 시도|연결할 수 없|불러올 수 없|잠시 후|error|fail|wrong|retry|try again/i;
const NONE = /없습니다|없어요|없음|비어 ?있|0건|0개|아직 .{0,14}않|no (data|results?|items?)|nothing|empty/i;
const DONE = /저장했|저장됐|저장되었|저장 완료|완료했|완료됐|완료되었|보냈|등록했|등록됐|등록되었|반영했|성공|saved|success|done/i;
const WAITING = /불러오|로딩|기다려|잠시만|준비 중|처리 중|loading|please wait/i;
const pathOf = (u) => { const x = new URL(u); return x.pathname + x.search; };
const pattern = (p) => p.replace(/\?.*$/, '').replace(/\/index\.html?$/, '/').replace(/\/(\d+|[0-9a-f]{8}-[0-9a-f-]{20,}|[0-9a-zA-Z_-]{18,})(?=\/|$)/g, '/:id').replace(/(.)\/$/, '$1');
const addTo = (route, f) => { if (want(f.code)) findings.push({ route: pattern(route), sample: route, ...f }); };
const add = addTo;
const saw = (route, ...codes) => codes.forEach((c) => covered.add(`${c}|${pattern(route)}`));
const sawPress = (route, at) => covered.add(`press|${pattern(route)}|${at.replace(/\d+/g, '#')}`);
const isStart = (r) => pattern(r) === pattern(start.pathname) || (q.start ?? []).includes(pattern(r)) || r === '/';
const noBack = q.noBack ?? {};
const injectSrc = flag('--inject') ? readFileSync(resolve(flag('--inject')), 'utf8') : null;
const allowPost = (q.allowPost ?? []).map((s) => new RegExp(s));

async function open(route, { phone = false, scheme = 'light', width, height, gate, reduce } = {}) {
  const ctx = await browser.newContext({ viewport: phone ? { width: 390, height: 844 } : { width: width ?? 1280, height: height ?? 800 }, isMobile: phone, hasTouch: phone, colorScheme: scheme,
    reducedMotion: reduce ? 'reduce' : 'no-preference', serviceWorkers: 'block', locale: 'ko-KR', storageState: flag('--storage') ? resolve(flag('--storage')) : undefined });
  const page = await ctx.newPage();
  const st = { errors: [], writes: [], reads: 0, dialogs: [], popups: 0, other: 0, writeDelay: 0, status: 0, gate };
  await ctx.addInitScript({ content: PRELOAD }); if (injectSrc) await ctx.addInitScript({ content: injectSrc });
  page.on('pageerror', (e) => st.errors.push(String(e).slice(0, 140)));
  page.on('dialog', (d) => { st.dialogs.push(d.type()); d.dismiss().catch(() => {}); });
  page.on('popup', (p) => { st.popups++; p.close().catch(() => {}); });
  page.on('filechooser', () => { st.other++; }); page.on('download', (d) => { st.other++; d.cancel().catch(() => {}); });
  await ctx.route('**/*', async (r) => {
    const rq = r.request(), m = rq.method(), u = rq.url();
    try {
      if (!/^(GET|HEAD|OPTIONS)$/.test(m) && !has('--allow-writes') && !allowPost.some((x) => x.test(u))) {
        st.writes.push(`${m} ${u.split('?')[0]}`);
        if (st.writeDelay) await new Promise((k) => setTimeout(k, st.writeDelay));
        return await r.fulfill({ status: 500, contentType: 'application/json', body: '{"error":"qa-walk 가 막은 쓰기 요청"}' });
      }
      if (/^(xhr|fetch)$/.test(rq.resourceType()) && !/\/(@vite|_next\/(static|webpack)|__webpack|sockjs)|hot-update/.test(u)) { st.reads++; if (st.gate && (await st.gate(r)) === true) return undefined; }
      return await r.continue();
    } catch { return undefined; }   // 화면이 닫힌 뒤에 온 요청
  });
  st.close = () => ctx.close().catch(() => {});
  return { page, st, ctx };
}
const go = async (page, st, route, wait = 'load') => { const res = await page.goto(new URL(route, start).href, { waitUntil: wait, timeout: 20000 }); st.status = res?.status() ?? 0; };
const settle = async (page, ms = 1500) => {   // 요청이 잦아들고 글자가 멈출 때까지. 긴 요청(실시간 연결)이 있어도 기다리다 멈추지 않는다
  let last = -1; const t0 = Date.now();
  while (Date.now() - t0 < ms) { await page.waitForTimeout(120); const n = await page.evaluate(() => (document.body?.innerText ?? '').length + document.querySelectorAll('*').length * 7).catch(() => -2); if (n === last && Date.now() - t0 > 240) break; last = n; }
  await page.evaluate(INSTALL).catch(() => {});
};
const freeze = async (page) => { await page.evaluate(MARK_MOTION); await page.addStyleTag({ content: '*,*::before,*::after{transition:none!important;animation:none!important}' }); await page.evaluate(SETTLE_ANIMATIONS); };
const shot = async (page, route, tag) => { if (!shotsDir) return null; const f = join(shotsDir, `${(pattern(route).replace(/[^\w가-힣]+/g, '_').replace(/^_|_$/g, '') || 'root')}-${tag}.png`); await page.screenshot({ path: f }).catch(() => {}); return f; };
const words = (page) => page.evaluate(() => (document.body?.innerText ?? '').replace(/\s+/g, ' ').trim()).catch(() => '');

// ─── ① 경로 모으기 ─────────────────────────────────────────────────────────
async function crawl() {
  const given = flag('--routes')?.split(',').map((s) => s.trim()).filter(Boolean) ?? q.routes;
  const list = given ? [...given] : [pathOf(start.href)]; const pats = new Set(list.map(pattern)); let extra = 0;
  const links = new Map();   // 주소 → 그 링크가 있던 화면
  if (given) return { list, extra, links };
  // 다음 자리는 실제로 연 수만큼만 옮긴다. jobs 만큼 옮기면 첫 화면에서 찾은 처음 몇 화면의 안쪽을 건너뛴다(2026-12-23 시험이 잡음)
  for (let i = 0, n = 0; i < list.length && i < maxRoutes; i += n) {
    const now = list.slice(i, i + jobs); n = now.length;
    const batch = await Promise.all(now.map(async (r) => {
      const { page, st } = await open(r);
      try { await go(page, st, r); await settle(page, 2500); return await page.evaluate(() => [...document.querySelectorAll('a[href]')].filter((a) => a.origin === location.origin && !a.hasAttribute('download')).map((a) => a.pathname + a.search)).then((x) => { x.forEach((l) => links.has(l) || links.set(l, r)); return x; }); } catch { return []; } finally { await st.close(); }
    }));
    for (const l of batch.flat()) { if (SKIP.test(l) || /\.(pdf|zip|csv|xlsx?|png|jpe?g|mp4)$/i.test(l) || pats.has(pattern(l))) continue; pats.add(pattern(l)); if (list.length < maxRoutes) list.push(l); else extra++; }
  }
  return { list, extra, links };
}

// ─── ② 바로 열어 보기 · 뒤로 가기 단추 · 누르는 넓이 · 글자 · 색 ────────────
const titles = [];
async function visit(route) {
  const { page, st } = await open(route);
  try {
    await go(page, st, route); await settle(page, 2500);
    const t = await words(page);
    saw(route, 'NAV6', 'ERR9');
    if (st.status >= 400) add(route, { code: 'NAV6', sev: 'fail', at: '화면 전체', msg: `주소로 바로 열면 ${st.status} 가 나온다` });
    if (/^(404|not found|페이지를 찾을 수 없|this page could not be found)/i.test(t) && st.status < 400) add(route, { code: 'NAV6', sev: 'fail', at: '화면 전체', msg: '없는 페이지 안내가 나온다' });
    if (st.errors.length) add(route, { code: 'ERR9', sev: 'fail', at: '화면 전체', msg: `여는 순간 스크립트 오류가 난다: ${st.errors[0]}` });
    if (t.length < 2) { notes.push(`${route} 는 그려진 글자가 없어 재지 못했다(미측정)`); return { route, chars: 0 }; }
    const nText = await page.evaluate(() => [...document.querySelectorAll('body *')].filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())).length);
    await shot(page, route, 'desktop');
    if (want('TXT')) { for (const f of await page.evaluate(TEXT_AUDIT)) add(route, f); saw(route, 'TXT1', 'TXT2', 'TXT3'); }
    if (want('IMG')) {
      for (const f of await page.evaluate(() => [...document.images].filter((i) => i.getClientRects().length && i.complete).flatMap((i) => {
        const at = `img "${(i.alt || i.currentSrc.split('/').pop() || '').slice(0, 24)}"`; if (i.currentSrc && !i.naturalWidth) return [{ code: 'IMG1', sev: 'fail', at, msg: '그림이 깨져 있다' }];
        const cs = getComputedStyle(i), a = i.naturalWidth / i.naturalHeight, b = i.clientWidth / i.clientHeight; return cs.objectFit === 'fill' && i.clientWidth > 24 && i.clientHeight > 24 && Math.abs(a / b - 1) > 0.08 ? [{ code: 'IMG2', sev: 'warn', at, msg: '그림이 눌리거나 늘어나 보인다' }] : []; }))) add(route, f);
      saw(route, 'IMG1', 'IMG2');
    }
    if (want('SAME')) { const h = await page.evaluate(() => { const e = [...document.querySelectorAll('h1')].find((x) => window.__qa.vis(x)); if (!e) return null; const g = document.createRange(); g.selectNodeContents(e); const r = g.getBoundingClientRect(), cs = getComputedStyle(e); return { tag: e.tagName, left: Math.round(r.left), top: Math.round(r.top + scrollY), size: cs.fontSize, weight: cs.fontWeight, at: window.__qa.label(e) }; }); if (h) titles.push({ route, ...h }); }
    if (want('FORM')) { for (const f of await page.evaluate(FORM_AUDIT, false)) add(route, f); saw(route, 'FORM2'); }
    if (want('HIT')) { for (const f of await page.evaluate(HIT_AUDIT, false)) add(route, f); saw(route, 'HIT1', 'HIT2', 'HIT4', 'HIT5', 'HIT6', 'HIT7', 'HIT9'); }
    if (want('CON', 'DARK')) {
      await freeze(page);
      const lit = new Set(); const colors = async (code, tag) => { for (const f of [...await page.evaluate(AUDIT), ...await page.evaluate(NONTEXT_AUDIT)].slice(0, 20)) if (!lit.has(f.at + f.fg + f.bg) || !tag) add(route, { code, sev: 'fail', at: f.at, msg: `${tag}${f.what ? `${f.what} ` : '글자 '}대비 ${f.ratio}:1 (${f.need}:1 필요)`, by: `${f.fg} on ${f.bg}` }), lit.add(f.at + f.fg + f.bg); };
      await colors('CON1', '');
      // 어두운 화면이 class 나 data-theme 로 켜지면 색 설정만 흉내 내서는 밝은 화면을 두 번 재게 된다. 둘 다 켠다
      const how = await page.evaluate(() => { const hit = { cls: false, attr: null, media: false }; const eat = (rs) => { for (const r of rs) { if (r.media && /prefers-color-scheme:\s*dark/.test(r.media.mediaText)) hit.media = true; if (r.selectorText) { if (/(^|[\s,:(])(html|:root)?\.dark\b/.test(r.selectorText)) hit.cls = true; const m = r.selectorText.match(/\[(data-[\w-]+)=["']?dark["']?\]/); if (m) hit.attr = m[1]; } if (r.cssRules) { try { eat(r.cssRules); } catch { /* 넘김 */ } } } }; for (const s of document.styleSheets) { try { eat(s.cssRules); } catch { /* 다른 출처 */ } } return hit; });
      if (how.cls || how.attr || how.media) {
        await page.emulateMedia({ colorScheme: 'dark' }); await page.evaluate((h) => { if (h.cls) document.documentElement.classList.add('dark'); if (h.attr) document.documentElement.setAttribute(h.attr, 'dark'); }, how); await page.waitForTimeout(80);
        await colors('DARK1', '어두운 화면에서 '); await shot(page, route, 'dark');
      }
      saw(route, 'CON1', 'DARK1');
    }
    if (want('NAV')) {
      // 새로 고침해도 같은 화면인가
      await page.reload({ waitUntil: 'load' }); await settle(page, 2000);
      if (pattern(pathOf(page.url())) !== pattern(route)) add(route, { code: 'NAV5', sev: 'fail', at: '화면 전체', msg: `새로 고침하면 다른 화면(${pathOf(page.url())})으로 간다` });
      const bk = await page.evaluate(FIND_BACK); const why = noBack[pattern(route)];
      if (!bk.found && !isStart(route)) {
        if (why) notes.push(`${pattern(route)} 뒤로 가기 단추 없음, 이유 적힘: ${why}`);
        else if (await page.evaluate(() => ![...document.querySelectorAll('a[href]')].some((a) => window.__qa.vis(a) && a.origin === location.origin && a.pathname + a.search !== location.pathname + location.search))) add(route, { code: 'NAV1', sev: 'fail', at: '화면 전체', msg: '뒤로 가기 단추도, 다른 화면으로 가는 링크도 없는 막다른 화면이다' });
        else add(route, { code: 'NAV1', sev: 'fail', at: '화면 전체', msg: bk.crumb ? '뒤로 가기 단추가 없다. 경로 표시만 있다' : '뒤로 가기 단추가 없다. 브라우저의 뒤로 가기에 기대야 한다' });
      } else if (bk.found) {
        if (!bk.named) add(route, { code: 'NAV7', sev: 'warn', at: bk.at, msg: '뒤로 가기 단추에 읽어 주는 이름이 없다(그림뿐이다)' });
        // 링크를 받아 바로 연 사람에게도 듣는가. 앞 기록이 없는 상태에서 눌러 본다
        const { page: p2, st: s2 } = await open(route);
        try { await go(p2, s2, route); await settle(p2, 2000); await p2.evaluate(FIND_BACK); const before = await p2.evaluate(SNAP); const u0 = p2.url();
          await p2.locator('[data-qa-back]').first().click({ timeout: 2000 }); await p2.waitForTimeout(700);
          const u1 = p2.url(); if (!u1.startsWith(start.origin)) add(route, { code: 'NAV2', sev: 'fail', at: bk.at, msg: '주소로 바로 연 사람이 누르면 앱 밖(빈 화면)으로 나간다' });
          else { await p2.evaluate(INSTALL); if (u1 === u0 && (await p2.evaluate(SNAP)).sig === before.sig) add(route, { code: 'NAV2', sev: 'fail', at: bk.at, msg: '주소로 바로 연 사람이 누르면 아무 일도 일어나지 않는다' }); }
        } catch (e) { notes.push(`${route} 뒤로 가기 단추를 누르지 못했다: ${String(e).split('\n')[0].slice(0, 80)}`); } finally { await s2.close(); }
      }
      saw(route, 'NAV1', 'NAV2', 'NAV5', 'NAV7');
    }
    return { route, chars: t.length, nText, head: t.slice(0, 400) };
  } finally { await st.close(); }
}

// ─── ③ 폰 · 사이 폭 · 낮은 창 · 큰 글자 ─────────────────────────────────────
async function sizes(route) {
  if (want('HIT', 'FORM', 'COV', 'ZOOM')) {
    const { page, st } = await open(route, { phone: true });
    try { await go(page, st, route); await settle(page, 2000); await shot(page, route, 'phone');
      if (want('HIT')) for (const f of await page.evaluate(HIT_AUDIT, true)) add(route, { ...f, width: 390 });
      if (want('FORM')) for (const f of await page.evaluate(FORM_AUDIT, true)) add(route, f);
      if (want('HIT')) saw(route, 'HIT3'); if (want('FORM')) saw(route, 'FORM1');
      if (want('COV')) { for (const f of await page.evaluate(COVER_AUDIT)) add(route, { ...f, width: 390 }); saw(route, 'COV1'); }
      if (want('ZOOM')) {
        await freeze(page); const base0 = new Set((await page.evaluate(LAYOUT_AUDIT)).map((f) => f.what + f.at)); const o0 = await page.evaluate(OVERFLOW_AUDIT);
        await page.evaluate(() => { const all = [...document.querySelectorAll('body *')].map((e) => [e, parseFloat(getComputedStyle(e).fontSize), getComputedStyle(e).lineHeight]); for (const [e, s, l] of all) { e.style.fontSize = `${s * 1.3}px`; if (/px$/.test(l)) e.style.lineHeight = `${parseFloat(l) * 1.3}px`; } });
        const o = await page.evaluate(OVERFLOW_AUDIT); if (o.scrolls && !o0.scrolls) add(route, { code: 'ZOOM1', sev: 'warn', at: '화면 전체', msg: '폰 글자 크기를 키우면(1.3배) 옆으로 넘친다', by: o.elements[0] });
        for (const f of await page.evaluate(LAYOUT_AUDIT)) if (!base0.has(f.what + f.at)) add(route, { code: 'ZOOM1', sev: 'warn', at: f.at, msg: `폰 글자 크기를 키우면(1.3배) ${f.what}`, by: f.by });
        saw(route, 'ZOOM1');
      }
    } finally { await st.close(); }
  }
  if (!want('WID', 'HGT')) return;
  const { page, st } = await open(route);
  try { await go(page, st, route); await settle(page, 2000); await freeze(page);
    // 정해 둔 폭 사이에서 깨진다. 화면이 스스로 정한 갈림 폭의 바로 앞뒤를 함께 본다
    const bps = await page.evaluate(() => { const s = new Set(); const eat = (rs) => { for (const r of rs) { for (const m of (r.media?.mediaText ?? '').matchAll(/([\d.]+)(px|em|rem)/g)) { const v = Math.round(+m[1] * (m[2] === 'px' ? 1 : 16)); if (v >= 320 && v <= 1700) s.add(v); } if (r.cssRules) { try { eat(r.cssRules); } catch { /* 넘김 */ } } } }; for (const c of document.styleSheets) { try { eat(c.cssRules); } catch { /* 다른 출처 */ } } return [...s]; });
    const fixed = (flag('--widths')?.split(',') ?? conf.widths ?? []).map(Number).filter(Boolean); const min = fixed.length ? Math.min(...fixed) : 320;
    const ws = [...new Set([...fixed, 320, 360, 390, 480, 600, 768, 900, 1024, 1100, 1180, 1280, 1366, 1440, 1920, ...bps.flatMap((b) => [b - 1, b, b + 1])])].filter((w) => w >= min).sort((a, b) => a - b);
    const hit = new Map();
    for (const w of ws) { await page.setViewportSize({ width: w, height: 800 }); await page.waitForTimeout(40);
      const o = await page.evaluate(OVERFLOW_AUDIT); const fs = (await page.evaluate(LAYOUT_AUDIT)).map((f) => ({ at: f.at, msg: f.what, by: f.by })); if (o.scrolls) fs.push({ at: '화면 전체', msg: '옆으로 넘쳐 가로 스크롤이 생긴다', by: o.elements[0] });
      for (const f of fs) { const k = f.msg + f.at.replace(/ ".*/, ''); const p = hit.get(k); if (p) p.ws.push(w); else hit.set(k, { ...f, ws: [w] }); } }
    for (const f of hit.values()) add(route, { code: 'WID1', sev: 'fail', at: f.at, msg: f.msg, by: f.by, width: f.ws.length > 3 ? `${f.ws[0]}~${f.ws.at(-1)} 사이 ${f.ws.length}곳` : f.ws.join(', ') });
    for (const [w, h] of [[1280, 560], [390, 460]]) { if (w < min) continue; await page.setViewportSize({ width: w, height: h }); await page.waitForTimeout(60);
      // 스크립트로 굴리면 overflow:hidden 도 굴러가므로 닿는지를 굴려 보고 판단하지 않는다. 사람이 굴릴 수 있는 상자가 있는지 본다
      const f = await page.evaluate(() => { scrollTo(0, 0); const lock = [document.documentElement, document.body].some((e) => /hidden|clip/.test(getComputedStyle(e).overflowY));
        for (const e of window.__qa.actions()) { const r = e.getBoundingClientRect(); if (r.top < innerHeight - 8 || r.left >= innerWidth || r.right <= 0) continue; let ok = !lock;
          for (let n = e.parentElement; n && n !== document.body; n = n.parentElement) { const c = getComputedStyle(n); if (/auto|scroll/.test(c.overflowY) && n.scrollHeight > n.clientHeight + 2) { ok = true; break; } if (/hidden|clip/.test(c.overflowY) && r.top >= n.getBoundingClientRect().bottom - 2) { ok = false; break; } if (c.position === 'fixed') { ok = false; break; } }
          if (!ok) return window.__qa.label(e); } return null; });
      if (f) add(route, { code: 'HGT1', sev: 'fail', at: f, msg: `창 높이가 ${h}px 이면 스크롤해도 닿을 수 없다`, width: w }); }
    saw(route, 'WID1', 'HGT1');
  } finally { await st.close(); }
}

// ─── ④ 불러오는 중과 실패 ──────────────────────────────────────────────────
async function network(route, normal) {
  if (!want('LOAD', 'ERR') || !normal) return;
  const LOOK = () => { const t = (document.body?.innerText ?? '').replace(/\s+/g, ' ').trim(); const busy = [...document.querySelectorAll('[aria-busy=true],[role=progressbar],progress,[class*=skeleton i],[class*=spinner i],[class*=loading i],[class*=loader i],[class*=shimmer i],[class*="animate-pulse"],[class*="animate-spin"]')].some((e) => e.getClientRects().length); const boxes = [...document.querySelectorAll('body *')].filter((e) => e.getClientRects().length && e.getBoundingClientRect().height > 8).length; return { t, busy, boxes, retry: [...document.querySelectorAll('button,a,[role=button]')].some((b) => b.getClientRects().length && /다시|재시도|새로 ?고침|retry|reload|try again/i.test(b.innerText || b.getAttribute('aria-label') || '')) }; };
  let held = 0;
  if (want('LOAD')) { const { page, st } = await open(route, { gate: async (r) => { held++; await new Promise((k) => setTimeout(k, 2200)); await r.continue().catch(() => {}); return true; } });
    try { await go(page, st, route, 'domcontentloaded'); await page.waitForTimeout(1100);
      if (held) { const a = await page.evaluate(LOOK); await shot(page, route, 'loading'); await page.waitForTimeout(2600); await settle(page, 1500); const b = await page.evaluate(LOOK);
        if (a.t.length < 10 && !a.busy) add(route, { code: 'LOAD1', sev: 'fail', at: '화면 전체', msg: '자료가 늦게 오는 동안 화면이 비어 있다' });
        else if (NONE.test(a.t) && !NONE.test(b.t)) add(route, { code: 'LOAD2', sev: 'fail', at: '화면 전체', msg: `아직 불러오는 중인데 없다고 말한다: "${a.t.match(NONE)[0]}"` });
        else if (!a.busy && !WAITING.test(a.t) && b.t.length > a.t.length + 20) add(route, { code: 'LOAD4', sev: 'warn', at: '화면 전체', msg: '자료가 늦게 오는 동안 기다리라는 표시가 없다' }); saw(route, 'LOAD1', 'LOAD2', 'LOAD4'); }
    } finally { await st.close(); } }
  if (want('ERR') && (held || !want('LOAD'))) { let n = 0; const { page, st } = await open(route, { gate: async (r) => { n++; await r.fulfill({ status: 500, contentType: 'application/json', body: '{"error":"qa-walk"}' }).catch(() => {}); return true; } });
    try { await go(page, st, route, 'domcontentloaded'); let a = null; const t0 = Date.now();
      do { await page.waitForTimeout(500); a = await page.evaluate(LOOK).catch(() => null); } while (Date.now() - t0 < 9000 && n && !(a && BAD.test(a.t)));   // 알아서 몇 번 다시 부르는 앱이 있어 9초까지 기다린다
      if (n && a) { await shot(page, route, 'error');
        if (a.t.length < 10) add(route, { code: 'ERR1', sev: 'fail', at: '화면 전체', msg: '자료를 못 받으면 화면이 하얗게 빈다' });
        else if (!BAD.test(a.t)) add(route, NONE.test(a.t) && !NONE.test(normal) ? { code: 'ERR2', sev: 'fail', at: '화면 전체', msg: `자료를 못 받았는데 없다고 말한다: "${a.t.match(NONE)[0]}"` } : a.busy || WAITING.test(a.t) ? { code: 'ERR3', sev: 'fail', at: '화면 전체', msg: '자료를 못 받았는데 계속 불러오는 중이다(9초)' } : { code: 'ERR4', sev: 'fail', at: '화면 전체', msg: '자료를 못 받았는데 아무 말이 없다' });
        else if (!a.retry) add(route, { code: 'ERR5', sev: 'warn', at: '화면 전체', msg: '실패했다고는 말하지만 다시 시도할 단추가 없다' }); saw(route, 'ERR1', 'ERR2', 'ERR3', 'ERR4', 'ERR5'); }
    } finally { await st.close(); } }
  if (!held) notes.push(`${route} 는 열면서 따로 부르는 자료가 없어 불러오는 중과 실패를 견주지 못했다`);
}

// ─── ⑤ 눌러 본다 ───────────────────────────────────────────────────────────
const LIST = () => { let i = 0; const out = []; const per = {};
  for (const e of window.__qa.actions()) { e.setAttribute('data-qa-i', i); const n = window.__qa.name(e), cls = typeof e.className === 'string' ? e.className.split(/\s+/).slice(0, 2).join('.') : '';
    const row = Boolean(e.closest('li,tr,[role=row],[role=listitem]')); const sig = `${e.tagName}.${cls}${e.matches('a[href]') ? `|${e.pathname.replace(/\/(\d+|[0-9a-zA-Z_-]{18,})(?=\/|$)/g, '/:id')}` : row ? '' : `|${n}`}`; per[sig] = (per[sig] ?? 0) + 1;
    const link = e.matches('a[href]'); out.push({ i: i++, at: window.__qa.label(e), n, dup: per[sig] > (row || e.matches('a[href]') ? 1 : 2), link, ext: link && e.origin !== location.origin, self: link && e.pathname + e.search === location.pathname + location.search,
      off: e.disabled || e.getAttribute('aria-disabled') === 'true', cur: e.matches('[aria-current]:not([aria-current=false]),[aria-selected=true],[aria-pressed=true],[aria-checked=true],[data-state=on],[data-state=active],[data-state=checked],.active,.selected,.current,.on') , tip: e.hasAttribute('title') || e.hasAttribute('aria-describedby') || (e.hasAttribute('data-state') && !e.matches('button,a')), field: e.matches('input:not([type=button]):not([type=submit]):not([type=checkbox]):not([type=radio]),textarea,select'), back: e.hasAttribute('data-qa-back'),
      submit: Boolean(e.form) && (e.type === 'submit' || e.type === 'image'), bare: e.matches('button,[role=button]') && !e.form && !e.onclick }); }
  return out; };
const FILL = (i) => { const f = document.querySelector(`[data-qa-i="${i}"]`)?.closest('form,[role=dialog],main,body'); const set = (e, v) => { const d = Object.getOwnPropertyDescriptor(e.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : e.tagName === 'SELECT' ? HTMLSelectElement.prototype : HTMLInputElement.prototype, 'value'); d.set.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); };
  for (const e of f?.querySelectorAll('input,textarea,select') ?? []) { if (e.disabled || e.readOnly || e.value && e.type !== 'checkbox' || !e.getClientRects().length) continue; if (e.type === 'checkbox') { if (e.required && !e.checked) e.click(); } else if (e.tagName === 'SELECT') { const o = [...e.options].find((x) => x.value); if (o) set(e, o.value); } else set(e, { email: 'qa@example.com', tel: '010-0000-0000', number: '1', date: '2026-01-02', time: '10:00', url: 'https://example.com', password: 'Qa!23456' }[e.type] ?? '점검'); } };
let clicked = 0, clickLeft = 0;
async function press(route) {
  if (!want('DEAD', 'OPEN', 'DUP', 'ERR', 'NAV', 'LOAD', 'LOOK', 'KEY', 'FORM')) return;
  let cur = await open(route); let { page, st } = cur;
  const fresh = async () => { await go(page, st, route); await settle(page, 1800); await page.evaluate(FIND_BACK); return page.evaluate(LIST); };
  try {
    const list = await fresh(); let navs = 0; const plan = [];
    for (const a of list) { if (a.off || a.field || a.dup || a.ext || a.self || a.back) continue; if (SKIP.test(a.n)) { skipped.push({ route, at: a.at }); continue; } if (a.link && navs++ >= 3) continue; plan.push(a); }
    clickLeft += Math.max(0, plan.length - maxClicks);
    let dirty = false;
    for (const a of plan.slice(0, maxClicks)) {
      if (dirty) { const l = await fresh(); if (l[a.i]?.at !== a.at) { notes.push(`${route} 의 ${a.at} 는 다시 열었을 때 자리가 달라 누르지 못했다`); continue; } } dirty = false;
      const loc = page.locator(`[data-qa-i="${a.i}"]`); const reset = () => { st.writes = []; st.reads = 0; st.dialogs = []; st.popups = 0; st.other = 0; st.errors = []; };
      try { await loc.scrollIntoViewIfNeeded({ timeout: 800 }); } catch { continue; }
      if (a.submit) { await page.evaluate(FILL, a.i); await page.waitForTimeout(60); dirty = true; }
      const u0 = page.url(); const b = await page.evaluate(SNAP); const act0 = await page.evaluate(() => document.activeElement?.tagName), h0 = await page.evaluate(() => history.length); reset(); const VALS = () => [...document.querySelectorAll('input:not([type=password]),textarea,select')].filter((e) => window.__qa.vis(e)).map((e) => (/checkbox|radio/.test(e.type) ? e.checked : e.value)); const v0 = await page.evaluate(VALS);
      try { await loc.click({ timeout: 1500 }); } catch { continue; } clicked++; sawPress(route, a.at); const add = (r, f) => addTo(r, { ...f, via: a.at });
      let L = null, s = b; for (let k = 0; k < 6; k++) { await page.waitForTimeout(110); if (page.url() !== u0) break; try { L = await page.evaluate(LAYER); s = await page.evaluate(SNAP_SIG); } catch { break; } if (L || (s.sig !== b.sig && k > 1)) break; }
      if (st.dialogs.length) add(route, { code: 'LOOK1', sev: 'warn', at: a.at, msg: `브라우저 기본 창(${st.dialogs[0]})이 뜬다` });
      if (st.errors.length) { add(route, { code: 'ERR8', sev: 'fail', at: a.at, msg: `누르면 스크립트 오류가 난다: ${st.errors[0]}` }); dirty = true; }
      if (page.url() !== u0 && !page.url().startsWith(`${u0.split('#')[0]}#`)) {   // 다른 화면으로 갔다
        dirty = true; if (!page.url().startsWith(start.origin)) continue;
        const u1 = page.url(); await settle(page, 1800);
        const h1 = await page.evaluate(() => history.length).catch(() => 0);
        if (h1 === h0 && h0 < 50 && u1.split(/[?#]/)[0] === u0.split(/[?#]/)[0]) { if (want('NAV')) add(route, { code: 'NAV10', sev: 'warn', at: a.at, msg: '화면이 바뀌고 주소도 바뀌는데 브라우저 뒤로 가기로는 되돌릴 수 없다(기록에 남기지 않는다)' }); continue; } const bk = await page.evaluate(FIND_BACK).catch(() => ({}));
        if (want('NAV') && bk.found && a.link) { try { await page.locator('[data-qa-back]').first().click({ timeout: 1500 }); await page.waitForTimeout(600); if (pathOf(page.url()) !== pathOf(u0)) add(pathOf(u1), { code: 'NAV4', sev: 'warn', at: bk.at, msg: `${pattern(pathOf(u0))} 에서 들어왔는데 뒤로 가기 단추가 ${pathOf(page.url())} 로 보낸다` }); await go(page, st, pathOf(u0)); await settle(page, 1500); await page.evaluate(LIST); await page.locator(`[data-qa-i="${a.i}"]`).click({ timeout: 1500 }); await page.waitForTimeout(600); } catch { /* 넘김 */ } }
        if (want('NAV') && page.url() !== u0) { await page.goBack({ timeout: 4000 }).catch(() => {}); await settle(page, 1500); const back = await page.evaluate(() => ({ y: scrollY, h: document.documentElement.scrollHeight, t: (document.body?.innerText ?? '').length })).catch(() => ({ t: 0 }));
          if (page.url() !== u0) add(route, { code: 'NAV3', sev: 'fail', at: a.at, msg: `누른 뒤 브라우저 뒤로 가기를 해도 돌아오지 않는다(${page.url().startsWith(start.origin) ? pathOf(page.url()) : '앱 밖'})` });
          else if (back.t < 2) add(route, { code: 'NAV3', sev: 'fail', at: a.at, msg: '브라우저 뒤로 가기로 돌아오면 화면이 빈다' });
          else if (b.y > 300 && b.y - back.y > 300) add(route, { code: 'NAV8', sev: 'warn', at: a.at, msg: '돌아오면 보던 자리가 아니라 맨 위로 간다' }); }
        continue;
      }
      const act1 = await page.evaluate(() => document.activeElement?.tagName).catch(() => null); const y1 = await page.evaluate(() => scrollY).catch(() => 0);
      if (s.sig === b.sig && !L && !st.writes.length && !st.reads && !st.dialogs.length && !st.popups && !st.other && Math.abs(y1 - b.y) < 4 && !a.cur && !a.tip && !(act1 !== act0 && /INPUT|TEXTAREA|SELECT/.test(act1 ?? ''))) {
        const none = a.bare && !(await page.evaluate((i) => { const e = document.querySelector(`[data-qa-i="${i}"]`); if (!e) return true; for (let n = e; n && n !== document.body; n = n.parentElement) { if (n.onclick || window.__qaListen?.has(n)) return true; for (const k in n) if (k.startsWith('__reactProps$') && n[k]?.onClick) return true; if (n._vei) return true; } return false; }, a.i));
        add(route, { code: 'DEAD1', sev: none ? 'fail' : 'warn', at: a.at, msg: none ? '눌러도 아무 일이 없다(달린 동작이 없다)' : '눌러도 화면에 보이는 반응이 없다' }); continue;
      }
      if (st.writes.length) { dirty = true; await page.waitForTimeout(900); const t = await words(page); const isNew = (re) => (t.match(new RegExp(re.source, 'gi'))?.length ?? 0) > (b.text.match(new RegExp(re.source, 'gi'))?.length ?? 0); const alert = await page.evaluate(() => [...document.querySelectorAll('[role=alert],[aria-invalid=true]')].some((e) => window.__qa.vis(e) && (e.innerText || e.value || '').trim())).catch(() => false);
        if (isNew(DONE) && !isNew(BAD)) add(route, { code: 'ERR7', sev: 'fail', at: a.at, msg: `서버가 실패로 답했는데 됐다고 말한다: "${t.match(DONE)?.[0]}"` }); else if (!isNew(BAD) && !alert && !st.dialogs.length) add(route, { code: 'ERR6', sev: 'fail', at: a.at, msg: '서버가 실패로 답했는데 화면이 아무 말도 하지 않는다' });
        const v1 = await page.evaluate(VALS).catch(() => v0); if (v1.length === v0.length && v0.some((v, k) => typeof v === 'string' && v.trim() && !v1[k])) add(route, { code: 'ERR10', sev: 'fail', at: a.at, msg: '저장에 실패하면 적어 둔 값이 사라진다' });
        if (want('DUP', 'LOAD')) { const l = await fresh(); if (l[a.i]?.at === a.at) { if (a.submit) await page.evaluate(FILL, a.i); reset(); st.writeDelay = 900; const b2 = await page.evaluate(SNAP); await loc.dblclick({ timeout: 1500 }).catch(() => {}); await page.waitForTimeout(350); const s2 = await page.evaluate(SNAP_SIG).catch(() => b2); const off = await loc.evaluate((e) => e.disabled || e.getAttribute('aria-disabled') === 'true' || e.getAttribute('aria-busy') === 'true').catch(() => true);
            const same = st.writes.filter((w) => w === st.writes[0]).length; if (same > 1) add(route, { code: 'DUP1', sev: 'fail', at: a.at, msg: `빠르게 두 번 누르면 같은 요청이 ${same}번 나간다` }); if (st.writes.length && s2.sig === b2.sig && !off) add(route, { code: 'LOAD3', sev: 'warn', at: a.at, msg: '누른 뒤 답이 올 때까지 처리 중이라는 표시가 없다' }); st.writeDelay = 0; } }
        continue;
      }
      if (L && want('OPEN')) { dirty = true; await freeze(page); const tag = `open${a.i}`; await shot(page, route, tag); const big = Math.max(L.over.l, L.over.r) > 2 || (Math.max(L.over.t, L.over.b) > 2 && !L.scrolls && !L.pageScroll);
        if (big) add(route, { code: 'OPEN1', sev: 'fail', at: L.at, msg: '열린 창이 화면 밖으로 나가고 스크롤도 안 된다', by: a.at });
        for (const f of (await page.evaluate(LAYOUT_AUDIT)).slice(0, 6)) add(route, { code: 'OPEN2', sev: 'fail', at: f.at, msg: `${a.at} 를 눌러 연 상태에서 ${f.what}`, by: f.by });
        for (const f of (await page.evaluate(AUDIT)).slice(0, 6)) add(route, { code: 'OPEN3', sev: 'fail', at: f.at, msg: `${a.at} 를 눌러 연 상태에서 글자 대비 ${f.ratio}:1`, by: `${f.fg} on ${f.bg}` });
        if (L.modal && !L.focusIn) add(route, { code: 'KEY2', sev: 'warn', at: L.at, msg: '창이 열려도 키보드 자리가 창 안으로 들어가지 않는다', by: a.at });
        await page.keyboard.press('Escape'); await page.waitForTimeout(260); const still = await page.evaluate(() => { const e = document.querySelector('[data-qa-layer]'); window.__ddScope = null; return e ? window.__qa.vis(e) && e.getBoundingClientRect().left < innerWidth && e.getBoundingClientRect().right > 0 : false; }).catch(() => false);
        if (still && L.modal && !L.close) add(route, { code: 'OPEN4', sev: 'fail', at: L.at, msg: '닫는 단추도 없고 Esc 로도 닫히지 않는다', by: a.at }); else if (still) add(route, { code: 'OPEN5', sev: 'warn', at: L.at, msg: 'Esc 로 닫히지 않는다', by: a.at }); else if (L.modal && !L.close) add(route, { code: 'OPEN6', sev: 'warn', at: L.at, msg: '보이는 닫기 단추가 없다. 폰에는 Esc 가 없다', by: a.at });
        continue; }
      if (s.sig !== b.sig || st.reads) dirty = true;
    }
    // 한글을 조합하는 중의 엔터로 보내지는가
    if (want('FORM')) { await fresh(); const inputs = await page.$$('input:not([type]),input[type=text],input[type=search],textarea'); for (const h of inputs.slice(0, 2)) { if (!(await h.isVisible().catch(() => false)) || !(await h.isEnabled().catch(() => false))) continue; st.writes = []; await h.fill('가나').catch(() => {}); await page.waitForTimeout(80); const v0 = await h.inputValue().catch(() => ''); const u = page.url(); await h.evaluate((e) => { e.focus(); e.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 229, isComposing: true, bubbles: true, cancelable: true })); }); await page.waitForTimeout(250); const v1 = await h.inputValue().catch(() => null); if (st.writes.length || page.url() !== u || (v0 && v1 === '')) add(route, { code: 'FORM3', sev: 'fail', at: await h.evaluate((e) => window.__qa.label(e)).catch(() => 'input'), msg: '한글을 다 치기 전에(조합 중) 엔터가 보내기로 들어간다. 마지막 글자가 두 번 들어가거나 잘린다' }); } saw(route, 'FORM3'); }
    // Tab 으로 한 바퀴
    if (want('KEY')) { await fresh(); const bad = []; let n = 0; await page.evaluate(() => { document.activeElement?.blur?.(); scrollTo(0, 0); }); for (let k = 0; k < 20; k++) { const before = await page.evaluate(() => { const w = window; w.__qaRest = new Map([...document.querySelectorAll('a,button,input,select,textarea,[tabindex]')].map((e) => { const c = getComputedStyle(e); return [e, [c.outlineStyle, c.outlineWidth, c.boxShadow, c.borderColor, c.backgroundColor, c.textDecorationLine].join('|')]; })); return true; }); void before; await page.keyboard.press('Tab'); const r = await page.evaluate(() => { const e = document.activeElement; if (!e || e === document.body) return null; const c = getComputedStyle(e); return { same: window.__qaRest.get(e) === [c.outlineStyle, c.outlineWidth, c.boxShadow, c.borderColor, c.backgroundColor, c.textDecorationLine].join('|'), at: window.__qa.label(e) }; }); if (!r) break; n++; if (r.same && !bad.includes(r.at)) bad.push(r.at); }
      if (bad.length) add(route, { code: 'KEY1', sev: 'warn', at: bad[0], msg: `Tab 으로 옮겨 가도 어디에 있는지 보이지 않는다(${n}곳 중 ${bad.length}곳)` }); saw(route, 'KEY1'); }
  } finally { await st.close(); }
}
// SNAP 과 같은 지문을 내되 "아까 있던 것" 기억은 건드리지 않는다
const SNAP_SIG = `(() => { const keep = window.__qaSeen; const r = (${SNAP.toString()})(); window.__qaSeen = keep; return r; })()`;

// ─── 돌리기 ────────────────────────────────────────────────────────────────
const t0 = Date.now(); let visits = [];
try {
  const { list, extra, links } = await crawl(); if (extra) notes.push(`경로 ${extra}개를 더 찾았지만 보지 않았다(--max-routes ${maxRoutes}). --routes 로 적으면 본다`);
  log(`[qa-walk] ${start.origin} 경로 ${list.length}개를 돈다: ${list.map(pattern).join(' ')}`);
  const pool = async (tasks) => { const out = []; let i = 0; await Promise.all(Array.from({ length: jobs }, async () => { while (i < tasks.length) { const k = i++; try { out[k] = await tasks[k](); } catch (e) { notes.push(`${tasks[k].what} 가 도중에 멈췄다(미측정): ${String(e).split('\n')[0].slice(0, 120)}`); } } })); return out; };
  const T = (what, fn) => Object.assign(fn, { what });
  visits = (await pool(list.map((r) => T(`${r} 열어 보기`, () => visit(r))))).filter(Boolean);
  const live = visits.filter((v) => v.chars > 0);
  // 화면에 있는 링크가 정말 열리는가. 읽기 요청만, 최대 60개
  if (want('NAV') && links.size) { const { st, ctx } = await open('/'); try { const all = [...links].filter(([l]) => !SKIP.test(l)).slice(0, 60); for (let i = 0; i < all.length; i += 8) await Promise.all(all.slice(i, i + 8).map(async ([l, from]) => { const r = await ctx.request.get(new URL(l, start).href, { maxRedirects: 5, timeout: 8000 }).catch(() => null); if (r && r.status() === 404) add(from, { code: 'NAV9', sev: 'fail', at: `링크 ${l}`, msg: '누르면 없는 페이지(404)로 간다' }); })); live.forEach((v) => saw(v.route, 'NAV9')); } finally { await st.close(); } }
  await pool(live.flatMap((v) => [T(`${v.route} 눌러 보기`, () => press(v.route)), T(`${v.route} 폭`, () => sizes(v.route)), T(`${v.route} 불러오기와 실패`, () => network(v.route, v.head))]));
  // 같은 정보가 화면마다 다른 자리에 있는가
  if (want('SAME') && titles.length >= 3) { const mode = (k) => { const c = {}; for (const t of titles) c[t[k]] = (c[t[k]] ?? 0) + 1; return Object.entries(c).sort((a, b) => b[1] - a[1])[0]; }; const L = mode('left'), S = mode('size');
    for (const t of titles) { const d = Math.abs(t.left - +L[0]); if (L[1] >= 2 && d >= 3 && d <= 60) add(t.route, { code: 'SAME1', sev: 'warn', at: t.at, msg: `화면 제목의 왼쪽 시작이 다른 화면과 ${d}px 다르다` }); if (S[1] >= 2 && t.size !== S[0]) add(t.route, { code: 'SAME1', sev: 'warn', at: t.at, msg: `화면 제목 크기가 ${t.size} 이다(다른 화면은 ${S[0]})` }); } titles.forEach((t) => saw(t.route, 'SAME1')); }
  if (live.length >= 3 && new Set(live.map((v) => v.head)).size === 1) notes.push(`★ 경로 ${live.length}개가 모두 같은 화면을 보였다. 로그인 화면이나 오류 화면만 잰 것일 수 있다. 통과로 보고하지 않는다`);
} finally { await browser.close(); server?.close(); }

// ─── 정리 ──────────────────────────────────────────────────────────────────
const key = (f) => `${f.code}|${f.route}|${f.at.replace(/\d+/g, '#')}`;
const map = new Map(); for (const f of findings) { const k = key(f); const p = map.get(k); if (p) { p.count = (p.count ?? 1) + (f.count ?? 1); if (f.sev === 'fail') p.sev = 'fail'; } else map.set(k, { ...f, key: k }); }
let all = [...map.values()].sort((a, b) => (a.sev === b.sev ? a.code.localeCompare(b.code) : a.sev === 'fail' ? -1 : 1));
// 모든 화면에 똑같이 나오면 껍데기(머리, 메뉴)의 문제다. 한 줄로 합친다
const byBody = new Map(); for (const f of all) { const k = `${f.code}|${f.at.replace(/\d+/g, '#')}|${f.msg.replace(/\d+/g, '#')}`; (byBody.get(k) ?? byBody.set(k, []).get(k)).push(f); }
all = [...byBody.values()].map((g) => (g.length > 1 ? { ...g[0], routes: g.map((x) => x.route), keys: g.map((x) => x.key) } : { ...g[0], routes: [g[0].route], keys: [g[0].key] }));
const live = visits.filter((v) => v.chars > 0).length;
const measured = live > 0;
let ledger = null;
if (flag('--ledger') && measured) ledger = mergeLedger(resolve(flag('--ledger')), [...map.values()], covered);
const accepted = new Set(ledger?.accepted.map((x) => x.key) ?? []); const show = all.filter((f) => !f.keys.every((k) => accepted.has(k)));
const fails = show.filter((f) => f.sev === 'fail'), warns = show.filter((f) => f.sev !== 'fail');
const out = { measured, url: start.origin, routes: visits.map((v) => pattern(v.route)), seconds: Math.round((Date.now() - t0) / 1000), clicked, notClicked: skipped, clicksLeft: clickLeft, findings: show, notes, ledger };
const outFile = flag('--out'); if (outFile) { mkdirSync(dirname(resolve(outFile)), { recursive: true }); writeFileSync(resolve(outFile), JSON.stringify(out, null, 2)); }
if (asJson) { await new Promise((r) => process.stdout.write(`${JSON.stringify(out, null, 2)}\n`, r)); }
else {
  const line = (f) => { log(`\n${f.sev === 'fail' ? '❌' : '⚠️'} ${f.code}  ${f.msg}${f.width ? `  (폭 ${f.width})` : ''}${f.count > 1 ? `  같은 꼴 ${f.count}개` : ''}`); log(`     ${f.routes.length > 3 ? `${f.routes.slice(0, 3).join(' ')} 외 ${f.routes.length - 3}곳` : f.routes.join(' ')}   ${f.at}`); if (f.by) log(`     ← ${f.by}`); };
  if (!measured) log('\n[qa-walk] **미측정** — 그려진 화면이 하나도 없었다. 통과가 아니다.');
  fails.forEach(line); warns.forEach(line);
  if (ledger) log(`\n지난 문제 다시 보기: 고쳐짐 ${ledger.fixed.length} · 그대로 ${ledger.still.length} · 다시 나타남 ${ledger.back.length} · 새로 나옴 ${ledger.fresh.length} · 이번에 못 본 것 ${ledger.unseen.length} · 손으로 볼 것 ${ledger.hand.length} (${relative(process.cwd(), resolve(flag('--ledger')))})`);
  for (const x of ledger?.hand ?? []) log(`   손으로 다시 본다: ${x.route} ${x.at} ${x.msg}`);
  if (skipped.length) log(`\n누르지 않은 것 ${skipped.length}개(되돌릴 수 없어 보여서): ${[...new Set(skipped.map((s) => s.at))].slice(0, 8).join(', ')}`);
  if (clickLeft) log(`상한(--max-clicks ${maxClicks}) 때문에 누르지 못한 것 ${clickLeft}개`);
  for (const n of [...new Set(notes)]) log(`알림: ${n}`);
  log(`\n화면 ${live}개, 누른 것 ${clicked}개, ${out.seconds}초. 고칠 것 ${fails.length}건, 살펴볼 것 ${warns.length}건.${shotsDir ? ` 스크린숏 ${shotsDir}` : ''}`);
  log('이 검사가 못 보는 것(시안과의 차이, 화면 말, 권한별 화면, 실제 폰)은 qa/sheet.mjs 점검표로 손으로 본다.');
}
process.exitCode = measured ? (fails.length ? 1 : 0) : process.env.DESIGN_REQUIRE_BROWSER === '1' ? 1 : 0;
