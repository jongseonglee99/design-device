#!/usr/bin/env node
// designbookmark-diff — 디자인북마크(designbookmark.com)에서 지난주와 달라진 것만 뽑는다 (승인 #103 B, #104 A, 2026-11-30).
//
// 받는 곳 셋: 스킬 목록(/skills), 움직임 부품(/motion), 새로 들어온 도구(/newest) 중 디자인 분류(/design/...)에 든 것.
// 세 페이지 모두 페이지 안의 구조화 목록(ld+json ItemList)을 읽는다. 화면 글자를 긁지 않는다.
// 사이트가 요청 사이 10초를 요구한다(robots.txt Crawl-delay: 10). 그대로 지킨다.
//
// 쓰임(#105): 스킬은 우리 장치와 견주는 표(harness/research/designbookmark/skills-compare.md),
//   움직임 부품은 용어집 후보(같은 폴더 motion-candidates.md. 하는 일은 부품을 직접 움직여 보고 적는다),
//   디자인 쪽 새 도구는 이벤트 재료나 참고 사이트 후보. 이용 조건을 확인한 것만 재료 줄에 올린다.
// 움직임 부품의 코드는 가져오지 않는다(#106 A). 이름과 동작만.
// 한 운영자가 고른 유료 등재 목록이다. 근거로는 한 곳으로만 센다.
//
// 사용: node scripts/designbookmark-diff.mjs            바뀐 것만 출력 (기준은 그대로)
//       node scripts/designbookmark-diff.mjs --update   출력하고 기준을 갱신
//       node scripts/designbookmark-diff.mjs --json
// 기준 파일: harness/baselines/designbookmark.json (DESIGNBOOKMARK_FILE 로 바꿀 수 있다)
// 종료 코드: 0 = 받았다(바뀐 것이 있든 없든) · 3 = 받지 못함(기준을 건드리지 않는다)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const FILE = process.env.DESIGNBOOKMARK_FILE || join(ROOT, 'harness/baselines/designbookmark.json');
const BASE = 'https://designbookmark.com';
const DELAY = 10_000;
const UA = 'design-device-round/1.0';
const args = process.argv.slice(2);
const UPDATE = args.includes('--update');
const JSON_OUT = args.includes('--json');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let first = true;
async function get(path) {
  if (!first) await sleep(DELAY);
  first = false;
  const res = await fetch(BASE + path, { headers: { 'user-agent': UA } });
  if (!res.ok) throw new Error(`${path} ${res.status}`);
  return res.text();
}
function itemList(html) {
  const out = [];
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let j; try { j = JSON.parse(m[1]); } catch { continue; }
    const walk = (x) => {
      if (!x || typeof x !== 'object') return;
      if (Array.isArray(x)) return x.forEach(walk);
      if (x['@type'] === 'ItemList' && Array.isArray(x.itemListElement)) {
        x.itemListElement.forEach((e) => { const it = e.item ?? e; if (it?.name) out.push({ name: it.name, url: it.url ?? e.url ?? '' }); });
      }
      Object.values(x).forEach(walk);
    };
    walk(j);
  }
  return out;
}
function toolSlugs(html) {
  const seen = new Map();
  for (const m of html.matchAll(/<a aria-label="([^"]+)"[^>]*href="\/tool\/([^"]+)"/g)) if (!seen.has(m[2])) seen.set(m[2], m[1].replace(/&amp;/g, '&'));
  return seen;
}
function categoryOf(html) {
  const i = html.indexOf('>Categories</dt>');
  if (i < 0) return [];
  const seg = html.slice(i, i + 800);
  return [...seg.matchAll(/href="(\/[a-z-]+\/[a-z0-9-]+)">([^<]+)</g)].map((m) => ({ path: m[1], name: m[2].replace(/&amp;/g, '&') }));
}

const base = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : { skills: {}, motion: {}, tools: {} };
let skills, motion, newest;
try {
  skills = itemList(await get('/skills'));
  motion = itemList(await get('/motion'));
  newest = toolSlugs(await get('/newest'));
  if (!skills.length || !motion.length || !newest.size) throw new Error('목록이 비었다 (페이지 구조가 바뀌었을 수 있다)');
} catch (e) {
  console.error(`[designbookmark] 받지 못함: ${e.message}. 기준은 그대로 둔다`);
  process.exit(3);
}

const diff = (now, old) => ({ added: Object.keys(now).filter((k) => !(k in old)), removed: Object.keys(old).filter((k) => !(k in now)) });
const skillsNow = Object.fromEntries(skills.map((s) => [s.name, s.url]));
const motionNow = Object.fromEntries(motion.map((s) => [s.name, s.url]));
const ds = diff(skillsNow, base.skills ?? {});
const dm = diff(motionNow, base.motion ?? {});

// 새로 들어온 도구: 기준에 없는 것만 상세 페이지를 열어 분류를 본다
const toolsNow = { ...(base.tools ?? {}) };
const newTools = [];
for (const [slug, name] of newest) {
  if (slug in toolsNow) continue;
  let cats = [];
  try { cats = categoryOf(await get('/tool/' + slug)); } catch { cats = null; }
  if (cats && !cats.length) cats = null;
  const design = cats ? cats.some((c) => c.path.startsWith('/design/')) : null;
  toolsNow[slug] = { name, cats: cats ? cats.map((c) => c.name) : null, design, seen: new Date().toISOString().slice(0, 10) };
  newTools.push({ slug, ...toolsNow[slug] });
}
const designNew = newTools.filter((t) => t.design);
const unknown = newTools.filter((t) => t.design === null);

const firstRun = !Object.keys(base.skills ?? {}).length;
const report = {
  firstRun,
  skills: { total: skills.length, added: ds.added.map((n) => ({ name: n, url: skillsNow[n] })), removed: ds.removed },
  motion: { total: motion.length, added: dm.added.map((n) => ({ name: n, url: motionNow[n] })), removed: dm.removed },
  tools: { newest: newest.size, checked: newTools.length, design: designNew, unknown: unknown.map((t) => t.slug), otherCount: newTools.length - designNew.length - unknown.length },
};

if (JSON_OUT) process.stdout.write(JSON.stringify(report, null, 2) + '\n');
else {
  const L = [];
  L.push(`[designbookmark] ${firstRun ? '첫 기준 (전부 새로 생김으로 셈)' : '지난 기준과 비교'}`);
  L.push(`스킬 ${skills.length}개: 새로 생김 ${ds.added.length}, 사라짐 ${ds.removed.length}`);
  ds.added.forEach((n) => L.push(`  + ${n}  ${skillsNow[n]}`));
  ds.removed.forEach((n) => L.push(`  - ${n}`));
  L.push(`움직임 부품 ${motion.length}개: 새로 생김 ${dm.added.length}, 사라짐 ${dm.removed.length}  (코드는 가져오지 않는다, #106 A)`);
  dm.added.forEach((n) => L.push(`  + ${n}`));
  dm.removed.forEach((n) => L.push(`  - ${n}`));
  L.push(`새로 들어온 도구: 처음 본 것 ${newTools.length}개 중 디자인 분류 ${designNew.length}, 그 밖 ${report.tools.otherCount}${unknown.length ? `, 분류 못 읽음 ${unknown.length}` : ''}`);
  designNew.forEach((t) => L.push(`  + ${t.name} (${t.cats.join(', ')})  ${BASE}/tool/${t.slug}`));
  console.log(L.join('\n'));
}

if (UPDATE) {
  writeFileSync(FILE, JSON.stringify({ checked: new Date().toISOString().slice(0, 10), skills: skillsNow, motion: motionNow, tools: toolsNow }, null, 2) + '\n');
  if (!JSON_OUT) console.log(`기준 갱신: ${FILE}`);
}
