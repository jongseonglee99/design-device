#!/usr/bin/env node
// review-board — 시안을 한 장의 보드로 모은다. 사용자는 파일을 하나씩 열지 않고, 보드에서 보고 고르고 의견을 적어 제출한다.
//
// 왜 (사용자 2026-12-10): "특정 프로젝트에서는 시안 자체가 그냥 폴더에만 저장돼가지고 하나의 파일을 개당 전부 다 확인해야 되는
// 번거로움이 발생해." 릴매치 세션은 시안을 한 페이지로 묶어 게시하고 고른 것을 받았고, 웨딩 투두 세션은 시안마다 `open` 을 했다.
// 장치에 규칙이 없어서 세션마다 달랐다. 이제 시안을 보일 때는 언제나 이 보드다 (commands/design.md 「시안을 보일 때」).
//
// 모양: 보드는 시안과 같은 폴더의 `board.html` 하나다(레포에 하나). 시안은 iframe 으로 **제 경로 그대로** 불러온다.
//   한 파일로 합치지 않는 이유: 시안이 그림과 모듈을 경로로 부른다(웨딩 투두 2라운드: 'assets/3d/' + 이름, importmap, import()).
//   합치면 그런 시안이 조용히 깨진다. 대신 시안이 쓰는 파일을 모아 `board.files.json` 에 적고,
//   Artifact 게시 때 그 목록을 `files` 로 함께 올린다. 그러면 게시본에서도 경로가 그대로 맞는다.
//   그냥 파일로 열어도(브라우저에서 board.html) 같은 폴더라 그대로 보인다.
// 라운드는 `board.json` 에 쌓인다. 라운드를 더해도 같은 board.html 이 다시 만들어지므로 같은 경로로 다시 게시하면 링크가 그대로다.
//
// 의견: 시안마다 "가장 좋다 / 괜찮다 / 아니다" 와 메모, 라운드마다 전체 메모. 제출하면
//   Artifact(db) 로 열렸을 때: 문서 `board/<라운드>` 에 { round, picks: { 가: {verdict, memo} ... }, overall, submittedAt }
//   그냥 파일로 열었을 때: 이 브라우저에 임시 저장하고 "의견 복사" 로 채팅에 붙여 넣을 글을 만든다
//
// 사용:
//   node review-board.mjs add --round <이름> --title "<화면 이름>" <시안.html ...> [--ask "물음1|물음2"] [--note "<한 줄>"]
//                             [--first pc|phone] [--width 390] [--states empty,error,many] [--no-shuffle] [--base <원본.html>] [--dir prototypes]
//   --first: 보드를 열 때 먼저 보이는 폭. 안 주면 PC, design.config.json 의 stack 이 폰 앱이면 휴대폰. 보는 사람이 위 단추로 바꾼다. --width 는 휴대폰 폭의 크기다
//   --base: 다듬기 라운드의 원본. 맨 앞에 「원본」 으로 놓고 나머지만 섞는다 (steps/C-wireframe.md 다듬기)
//   node review-board.mjs build [--dir prototypes]     board.json 으로 다시 만든다(시안을 고친 뒤)
//   node review-board.mjs list  [--dir prototypes]
// 시안은 --dir 폴더 안에 있어야 한다(게시 경로에 `..` 를 쓸 수 없다).
// 순서는 섞는다(위치 효과. 원장 「제시 순서」 칸에 출력된 순서를 적는다). 보드에는 가, 나, 다 만 보이고 생성 조건은 보이지 않는다.
// 종료 코드: 0 = 만듦 · 2 = 사용법 · 1 = 시안 파일 없음이나 폴더 밖
import { readFileSync, writeFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { resolve, dirname, join, relative, sep } from 'node:path';
import { PC, phoneApp } from './_view.mjs';

const argv = process.argv.slice(2);
const cmd = argv[0];
const opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 && argv[i + 1] !== undefined ? argv[i + 1] : d; };
const has = (k) => argv.includes(k);
const VALUED = new Set(['--round', '--title', '--ask', '--note', '--width', '--first', '--dir', '--states', '--base']);
const positional = [];
for (let i = 1; i < argv.length; i++) { if (VALUED.has(argv[i])) i++; else if (!argv[i].startsWith('--')) positional.push(argv[i]); }

const DIR = resolve(opt('--dir', 'prototypes'));
const MANIFEST = join(DIR, 'board.json');
const OUT = join(DIR, 'board.html');
const FILES_OUT = join(DIR, 'board.files.json');
const LABELS = ['가', '나', '다', '라', '마', '바', '사', '아', '자', '차'];
const MAX_FILES = 250;        // Artifact 한 번 게시에 255개
const MAX_TOTAL = 60 * 1024 * 1024;

if (!['add', 'build', 'list'].includes(cmd)) {
  console.error('사용: node review-board.mjs add --round <이름> --title "<화면>" <시안.html ...> [--ask "물음1|물음2"] [--note ".."] [--first pc|phone] [--width 390] [--states empty,error]\n      node review-board.mjs build | list   [--dir prototypes]');
  process.exit(2);
}

const manifest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : { rounds: [] };
const rel = (p) => relative(DIR, p).split(sep).join('/');

if (cmd === 'list') {
  if (!manifest.rounds.length) console.log('보드에 라운드가 없다');
  manifest.rounds.forEach((r) => console.log(`${r.id}  ${r.title}  ${r.drafts.map((d) => `${d.label}=${d.file}`).join(' · ')}`));
  process.exit(0);
}

if (cmd === 'add') {
  const id = opt('--round');
  const title = opt('--title');
  if (!id || !title || !positional.length) { console.error('add 에는 --round, --title, 시안 파일이 필요하다'); process.exit(2); }
  const first = opt('--first');
  if (first !== undefined && !['pc', 'phone'].includes(first)) { console.error('--first 는 pc 나 phone 이다'); process.exit(2); }
  const base = opt('--base') ? resolve(opt('--base')) : null;
  const files = [...(base ? [base] : []), ...positional.map((f) => resolve(f))];
  const missing = files.filter((f) => !existsSync(f));
  if (missing.length) { console.error(`시안 파일 없음: ${missing.join(', ')}`); process.exit(1); }
  const outside = files.filter((f) => rel(f).startsWith('..'));
  if (outside.length) { console.error(`시안이 ${rel(DIR) || DIR} 밖에 있다: ${outside.join(', ')}. --dir 를 시안이 있는 폴더로 준다`); process.exit(1); }
  const rest = base ? files.slice(1) : files;
  const order = [...(base ? [base] : []), ...(has('--no-shuffle') ? rest : shuffle(rest))];
  const round = {
    id: id.replace(/[^\w.-]+/g, '-'),
    title,
    asks: (opt('--ask', '') || '').split('|').map((s) => s.trim()).filter(Boolean),
    note: opt('--note', ''),
    first: first ?? (phoneApp(DIR) ? 'phone' : 'pc'),
    width: +opt('--width', 390) || 390,
    states: (opt('--states', '') || '').split(',').map((s) => s.trim()).filter(Boolean),
    added: new Date().toLocaleDateString('en-CA'),
    shuffled: !has('--no-shuffle'),
    drafts: order.map((f, i) => {
      if (base && i === 0) return { label: '원본', file: rel(f), base: true };
      const j = base ? i - 1 : i;
      return { label: LABELS[j] ?? String(j + 1), file: rel(f) };
    }),
  };
  manifest.rounds = manifest.rounds.filter((r) => r.id !== round.id);
  manifest.rounds.push(round);
}

if (!manifest.rounds.length) { console.error('보드에 라운드가 없다. add 로 더한다'); process.exit(2); }

// ── 시안이 쓰는 파일을 모은다 (게시 때 함께 올린다) ─────────────────
const warn = [];
const need = new Set();
const seen = new Set();
const isLocal = (u) => u && !/^(https?:|data:|blob:|#|\/\/|mailto:|javascript:|about:)/i.test(u) && !u.startsWith('/');
function addDir(d) {
  for (const n of readdirSync(d)) { const p = join(d, n); if (n.startsWith('.')) continue; statSync(p).isDirectory() ? addDir(p) : need.add(p); }
}
function collect(file) {
  if (seen.has(file)) return;
  seen.add(file);
  need.add(file);
  if (!/\.(html?|css|m?js)$/i.test(file)) return;
  const text = readFileSync(file, 'utf8');
  const base = dirname(file);
  // 따옴표 안의 상대 경로와 url(...) — 있는 파일이나 폴더만 센다. 'assets/3d/' + 이름 같은 꼴은 폴더째 올린다
  const cands = [...text.matchAll(/["'`]((?:\.{1,2}\/)?[\w@-][\w@./ -]*?)["'`]/g), ...text.matchAll(/url\(\s*["']?([^)"']+)["']?\s*\)/g)].map((m) => m[1]);
  for (const c of cands) {
    if (!isLocal(c) || c.length > 200 || !/[./]/.test(c)) continue;
    const p = resolve(base, c.split(/[?#]/)[0]);
    if (!p.startsWith(DIR + sep) || !existsSync(p)) continue;
    if (statSync(p).isDirectory()) { if (c.endsWith('/')) addDir(p); continue; }
    collect(p);
  }
}
for (const r of manifest.rounds) for (const d of r.drafts) {
  const p = resolve(DIR, d.file);
  if (!existsSync(p)) { warn.push(`${r.id}: ${d.file} 없음`); continue; }
  collect(p);
}
const files = [...need].map(rel).filter((f) => f !== 'board.html' && !f.startsWith('board.')).sort();
const total = files.reduce((n, f) => n + statSync(join(DIR, f)).size, 0);
if (files.length > MAX_FILES) warn.push(`함께 올릴 파일이 ${files.length}개다. 한 번 게시는 255개까지라 나눠 올린다(같은 url 로 이어서 게시)`);
if (total > MAX_TOTAL) warn.push(`함께 올릴 파일이 ${(total / 1048576).toFixed(1)}MB 다. 한 번 게시는 64MB 까지라 나눠 올린다`);

const page = render(manifest.rounds.slice().reverse());   // 최근 라운드가 앞
writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
writeFileSync(OUT, page);
writeFileSync(FILES_OUT, JSON.stringify(Object.fromEntries(files.map((f) => [f, join(DIR, f)])), null, 2) + '\n');

const last = manifest.rounds[manifest.rounds.length - 1];
console.log(`[review-board] 라운드 ${manifest.rounds.length}개, 시안 ${manifest.rounds.reduce((n, r) => n + r.drafts.length, 0)}장 → ${OUT}`);
console.log(`  이번 라운드 ${last.id}  제시 순서: ${last.drafts.map((d) => `${d.label}=${d.file}`).join(' · ')}`);
console.log(`  함께 올릴 파일 ${files.length}개 (${(total / 1048576).toFixed(1)}MB) → ${FILES_OUT}`);
if (warn.length) console.log(`  ⚠️ ${[...new Set(warn)].join('\n  ⚠️ ')}`);
console.log(`  다음: Artifact 게시 — file_path ${OUT}, files 는 ${FILES_OUT} 의 내용, capabilities {"db":{}}. 같은 경로로 다시 게시하면 링크가 그대로다`);

function shuffle(a) { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

// ── 페이지 ──────────────────────────────────────────────────────
function render(rs) {
  const title = rs[0]?.title ? `${rs[0].title} 시안 보드` : '시안 보드';
  const payload = JSON.stringify(rs).replace(/</g, '\\u003c');
  return `<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="design-device" content="review-board">
<title>${esc(title)}</title>
<style>
  :root {
    --ground:#f5f5f3; --panel:#ffffff; --ink:#1c1c1a; --muted:#5f5e59; --line:#e2e1dc; --soft:#ecebe6;
    --pick:#1f5f4a; --pick-soft:#e3efe9; --ok:#6a5a1a; --ok-soft:#f3edd9; --no:#8a3324; --no-soft:#f6e3df; --focus:#2a5bd7;
  }
  @media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) {
    --ground:#151514; --panel:#1e1e1c; --ink:#ecebe6; --muted:#a8a69f; --line:#33322f; --soft:#2a2927;
    --pick:#8fd3b5; --pick-soft:#1f3a2f; --ok:#e3cf86; --ok-soft:#3a3420; --no:#f0a291; --no-soft:#432520; --focus:#8fb0ff;
  } }
  :root[data-theme="dark"] {
    --ground:#151514; --panel:#1e1e1c; --ink:#ecebe6; --muted:#a8a69f; --line:#33322f; --soft:#2a2927;
    --pick:#8fd3b5; --pick-soft:#1f3a2f; --ok:#e3cf86; --ok-soft:#3a3420; --no:#f0a291; --no-soft:#432520; --focus:#8fb0ff;
  }
  * { box-sizing:border-box; }
  body { margin:0; background:var(--ground); color:var(--ink); font:15px/1.6 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Pretendard","Noto Sans KR",sans-serif; word-break:keep-all; }
  button, textarea, select { font:inherit; color:inherit; }
  :focus-visible { outline:2px solid var(--focus); outline-offset:2px; }
  .top { position:sticky; top:0; z-index:5; background:var(--ground); border-bottom:1px solid var(--line); }
  .bar { max-width:1600px; margin:0 auto; padding:12px 16px; display:flex; gap:10px 12px; align-items:center; flex-wrap:wrap; }
  h1 { font-size:17px; margin:0; font-weight:700; }
  .tabs, .seg { display:flex; gap:4px; flex-wrap:wrap; }
  .tabs button, .seg button { border:1px solid var(--line); background:var(--panel); border-radius:999px; padding:5px 12px; cursor:pointer; font-size:13px; }
  .tabs button[aria-pressed="true"], .seg button[aria-pressed="true"] { background:var(--ink); color:var(--ground); border-color:var(--ink); }
  .grow { flex:1; }
  main { max-width:1600px; margin:0 auto; padding:20px 16px 140px; display:grid; gap:20px; }
  .head { display:grid; gap:8px; max-width:72ch; }
  .head h2 { font-size:22px; margin:0; text-wrap:balance; }
  .muted { color:var(--muted); font-size:13px; }
  .asks { margin:0; padding-left:20px; }
  .grid { display:grid; gap:16px; grid-template-columns:repeat(auto-fill, minmax(min(100%, var(--col)), 1fr)); align-items:start; }
  .card { background:var(--panel); border:1px solid var(--line); border-radius:14px; overflow:hidden; display:grid; }
  .card[data-v="pick"] { border-color:var(--pick); box-shadow:0 0 0 2px var(--pick-soft); }
  .label { display:flex; align-items:center; gap:10px; padding:10px 14px; border-bottom:1px solid var(--line); flex-wrap:wrap; }
  .label b { font-size:18px; }
  .label select { border:1px solid var(--line); background:var(--ground); border-radius:8px; padding:3px 6px; font-size:13px; }
  .links { margin-left:auto; display:flex; gap:12px; }
  .links a, .links button { font-size:13px; color:var(--muted); background:none; border:0; padding:0; cursor:pointer; text-decoration:underline; text-underline-offset:3px; }
  .frame { background:var(--soft); overflow:hidden; position:relative; }
  .frame iframe { display:block; border:0; background:#fff; transform-origin:0 0; position:absolute; left:0; top:0; }
  .fb { padding:12px 14px 14px; display:grid; gap:8px; border-top:1px solid var(--line); }
  .verdict { display:flex; gap:6px; flex-wrap:wrap; }
  .verdict button { border:1px solid var(--line); background:transparent; border-radius:10px; padding:7px 12px; cursor:pointer; font-size:14px; }
  .verdict button[data-v="pick"][aria-pressed="true"] { background:var(--pick-soft); border-color:var(--pick); color:var(--pick); font-weight:700; }
  .verdict button[data-v="ok"][aria-pressed="true"] { background:var(--ok-soft); border-color:var(--ok); color:var(--ok); font-weight:700; }
  .verdict button[data-v="no"][aria-pressed="true"] { background:var(--no-soft); border-color:var(--no); color:var(--no); font-weight:700; }
  textarea { width:100%; min-height:64px; resize:vertical; border:1px solid var(--line); border-radius:10px; padding:8px 10px; background:var(--ground); font-size:14px; }
  .submit { position:fixed; left:0; right:0; bottom:0; z-index:6; background:var(--panel); border-top:1px solid var(--line); }
  .submit .in { max-width:1600px; margin:0 auto; padding:10px 16px; display:flex; gap:10px; align-items:center; flex-wrap:wrap; }
  .submit textarea { flex:1 1 320px; min-height:42px; height:42px; }
  .primary { background:var(--ink); color:var(--ground); border:0; border-radius:10px; padding:10px 18px; font-weight:700; cursor:pointer; }
  .ghost { background:transparent; border:1px solid var(--line); border-radius:10px; padding:9px 14px; cursor:pointer; }
  .status { font-size:13px; color:var(--muted); flex-basis:100%; }
  .solo { position:fixed; inset:0; z-index:10; background:var(--ground); display:none; grid-template-rows:auto 1fr; }
  .solo[open] { display:grid; }
  .solo .bar { border-bottom:1px solid var(--line); }
  .solo .stage { overflow:auto; display:grid; justify-content:center; padding:16px; }
  .solo iframe { border:0; background:#fff; border-radius:12px; height:calc(100vh - 100px); max-width:calc(100vw - 32px); }
</style></head>
<body>
<div class="top"><div class="bar">
  <h1>${esc(title)}</h1>
  <nav class="tabs" id="rounds" aria-label="라운드"></nav>
  <span class="grow"></span>
  <div class="seg" id="widths" aria-label="보는 폭">
    <button data-w="pc" aria-pressed="true">PC 폭</button><button data-w="phone" aria-pressed="false">휴대폰 폭</button>
  </div>
</div></div>
<main id="main"></main>
<div class="submit"><div class="in">
  <textarea id="overall" placeholder="이번 라운드 전체 의견 (예: 가의 그림과 다의 목록을 합쳐 줘)" aria-label="전체 의견"></textarea>
  <button class="ghost" id="copy">의견 복사</button>
  <button class="primary" id="send">의견 제출</button>
  <span class="status" id="status" role="status"></span>
</div></div>
<div class="solo" id="solo" role="dialog" aria-modal="true" aria-label="크게 보기">
  <div class="bar"><h1 id="soloTitle"></h1><span class="grow"></span><button class="ghost" id="soloClose">닫기</button></div>
  <div class="stage"><iframe id="soloFrame" title="크게 보기"></iframe></div>
</div>
<script>
const nm = (d) => d.base ? '원본' : '시안 ' + d.label;
const ROUNDS = ${payload};
const $ = (s, el = document) => el.querySelector(s);
const STATE_NAMES = { '': '정상', empty: '비어 있음', loading: '불러오는 중', error: '오류', partial: '일부', many: '많을 때', alldone: '다 끝냄' };
// 누르기 전에는 라운드마다 정해 둔 폭(처음 값 PC), 한 번 누르면 그 폭으로 계속 본다
let cur = ROUNDS[0].id, chosen = null, mode = 'pc', db = null;
const state = {};
const KEY = 'review-board:' + location.pathname;
try { Object.assign(state, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };
const st = (id) => (state[id] = state[id] || { picks: {}, overall: '' });
const urlOf = (file, s) => file + (s ? (file.includes('?') ? '&' : '?') + 'state=' + encodeURIComponent(s) : '');

function tabs() {
  const nav = $('#rounds'); nav.innerHTML = '';
  ROUNDS.forEach((r) => {
    const b = document.createElement('button');
    b.textContent = r.title + ' ' + r.added.slice(5).replace('-', '/');
    b.setAttribute('aria-pressed', String(r.id === cur));
    b.onclick = () => { cur = r.id; draw(); };
    nav.append(b);
  });
}
function draw() {
  tabs();
  const r = ROUNDS.find((x) => x.id === cur), s = st(cur);
  mode = chosen || r.first || 'pc';
  $('#widths').querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.w === mode)));
  const w = mode === 'phone' ? r.width : ${PC}, h = mode === 'phone' ? 844 : 800;
  const main = $('#main'); main.innerHTML = '';
  const head = document.createElement('section'); head.className = 'head';
  head.innerHTML = '<h2></h2><p class="muted"></p>' + (r.asks.length ? '<ol class="asks"></ol>' : '');
  head.querySelector('h2').textContent = r.title;
  head.querySelector('p').textContent = (r.note ? r.note + ' ' : '') + (r.drafts.some((d) => d.base) ? '원본은 맨 앞에 두었습니다. ' : '') + (r.shuffled === false ? '' : '시안 순서는 섞었습니다. ') + '안마다 하나를 고르고 이유를 한 줄 남긴 뒤 아래에서 제출해 주세요.';
  r.asks.forEach((a) => { const li = document.createElement('li'); li.textContent = a; head.querySelector('ol').append(li); });
  main.append(head);
  const grid = document.createElement('div'); grid.className = 'grid'; grid.style.setProperty('--col', (mode === 'phone' ? 320 : 600) + 'px');
  r.drafts.forEach((d) => {
    const p = (s.picks[d.label] = s.picks[d.label] || { verdict: '', memo: '' });
    const card = document.createElement('article'); card.className = 'card'; card.dataset.v = p.verdict;
    card.innerHTML = '<div class="label"><b></b>' + (r.states.length ? '<select aria-label="상태"></select>' : '')
      + '<span class="links"><button type="button" class="big">크게 보기</button><a target="_blank" rel="noopener">새 창</a></span></div>'
      + '<div class="frame"><iframe loading="lazy"></iframe></div>'
      + '<div class="fb"><div class="verdict" role="group" aria-label="판정"><button type="button" data-v="pick">가장 좋다</button><button type="button" data-v="ok">괜찮다</button><button type="button" data-v="no">아니다</button></div>'
      + '<textarea placeholder="왜 그런지 한 줄 (좋은 점, 걸리는 점)" aria-label="' + nm(d) + ' 의견"></textarea></div>';
    $('b', card).textContent = nm(d);
    const f = $('iframe', card), box = $('.frame', card), a = $('a', card);
    let sv = '';
    const load = () => { f.src = urlOf(d.file, sv); a.href = urlOf(d.file, sv); };
    const sel = $('select', card);
    if (sel) { [''].concat(r.states).forEach((k) => { const o = document.createElement('option'); o.value = k; o.textContent = STATE_NAMES[k] || k; sel.append(o); }); sel.onchange = () => { sv = sel.value; load(); }; }
    f.title = nm(d); f.style.width = w + 'px'; f.style.height = h + 'px';
    // 실제 크기보다 키우지 않는다(휴대폰 폭 시안이 넓은 칸에서 1.2배로 부풀어 카드가 길어졌다). 남는 폭은 가운데로
    const fit = () => { const sc = Math.min(1, box.clientWidth / w); f.style.transform = 'scale(' + sc + ')'; f.style.left = Math.max(0, (box.clientWidth - w * sc) / 2) + 'px'; box.style.height = Math.round(Math.min(h * sc, mode === 'phone' ? 640 : 720)) + 'px'; };
    new ResizeObserver(fit).observe(box);
    load();
    $('.big', card).onclick = () => solo(d.label, urlOf(d.file, sv), w);
    card.dataset.label = d.label;
    card.querySelectorAll('.verdict button').forEach((b) => {
      b.onclick = () => {
        p.verdict = p.verdict === b.dataset.v ? '' : b.dataset.v;
        if (p.verdict === 'pick') r.drafts.forEach((o) => { const q = s.picks[o.label]; if (o.label !== d.label && q && q.verdict === 'pick') q.verdict = 'ok'; });
        save(); paint();   // 다시 그리지 않는다: 시안을 다시 불러오고 스크롤이 튀고 적던 메모가 사라진다(게시본 시험 2026-12-10)
      };
    });
    const t = $('textarea', card); t.value = p.memo; t.oninput = () => { p.memo = t.value; save(); };
    grid.append(card);
  });
  main.append(grid);
  paint();
  $('#overall').value = s.overall || '';
  $('#status').textContent = s.submittedAt ? '제출함 ' + new Date(s.submittedAt).toLocaleString('ko-KR', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';
}
function paint() {
  const s = st(cur);
  document.querySelectorAll('.card').forEach((card) => {
    const v = (s.picks[card.dataset.label] || {}).verdict || '';
    card.dataset.v = v;
    card.querySelectorAll('.verdict button').forEach((b) => b.setAttribute('aria-pressed', String(v === b.dataset.v)));
  });
}
function solo(label, url, w) {
  $('#soloTitle').textContent = '시안 ' + label;
  const f = $('#soloFrame'); f.src = url; f.style.width = w + 'px';
  $('#solo').setAttribute('open', ''); $('#soloClose').focus();
}
$('#soloClose').onclick = () => { $('#solo').removeAttribute('open'); $('#soloFrame').src = 'about:blank'; };
addEventListener('keydown', (e) => { if (e.key === 'Escape') $('#soloClose').click(); });
$('#widths').querySelectorAll('button').forEach((b) => { b.onclick = () => {
  chosen = b.dataset.w; draw();
}; });
$('#overall').oninput = (e) => { st(cur).overall = e.target.value; save(); };
const V = { pick: '가장 좋다', ok: '괜찮다', no: '아니다', '': '고르지 않음' };
function asText() {
  const r = ROUNDS.find((x) => x.id === cur), s = st(cur);
  return ['시안 보드 의견: ' + r.title + ' (' + r.id + ')']
    .concat(r.drafts.map((d) => { const p = s.picks[d.label] || {}; return nm(d) + ' (' + d.file + '): ' + V[p.verdict || ''] + (p.memo ? ', ' + p.memo.trim() : ''); }))
    .concat(s.overall ? ['전체: ' + s.overall.trim()] : []).join('\\n');
}
$('#copy').onclick = async () => {
  try { await navigator.clipboard.writeText(asText()); $('#status').textContent = '복사했습니다. 채팅에 붙여 넣어 주세요'; }
  catch (e) { const t = $('#overall'); t.value = asText(); t.select(); $('#status').textContent = '복사가 막혀 있어 전체 의견 칸에 글을 넣었습니다. 그 글을 복사해 채팅에 붙여 주세요'; }
};
$('#send').onclick = async () => {
  const s = st(cur); s.submittedAt = new Date().toISOString(); save();
  if (!db) { $('#status').textContent = '이 화면은 저장소가 없어 제출이 닿지 않습니다. 의견 복사를 눌러 채팅에 붙여 주세요'; return; }
  try {
    await db.doc('board/' + cur).set({ round: cur, picks: s.picks, overall: s.overall || '', submittedAt: s.submittedAt });
    $('#status').textContent = '제출했습니다. Claude 가 읽고 다음 라운드에 씁니다';
  } catch (e) { $('#status').textContent = '제출하지 못했습니다. 의견 복사로 보내 주세요'; }
};
draw();
(async () => {
  try {
    db = window.claude && window.claude.use ? await window.claude.use('db') : null;
    if (!db) return;
    for (const r of ROUNDS) {
      const snap = await db.doc('board/' + r.id).get();
      const v = snap && snap.data ? snap.data() : null;
      const mine = state[r.id];
      if (v && v.picks && !(mine && mine.submittedAt && mine.submittedAt > v.submittedAt)) state[r.id] = { picks: v.picks, overall: v.overall || '', submittedAt: v.submittedAt };
    }
    draw();
  } catch (e) {}
})();
</script>
</body></html>
`;
}
