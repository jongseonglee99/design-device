#!/usr/bin/env node
// sheet — 기계가 못 보는 것을 손으로 볼 때 쓰는 점검표. 항목은 qa/checklist.json 에서 온다.
//
// 왜 빈칸을 막나 (2026-12-23): 지난 QA 에서 빠진 것은 "틀리게 본 것" 이 아니라 "안 본 것을 안 봤다고 적지 않은 것" 이었다.
// 그래서 모든 칸에 결과와 실제로 해 본 일을 적게 하고, 못 본 것은 못 봤다고 적게 한다. 못 봄은 막지 않고 보고에 그대로 나온다.
//
//   node qa/sheet.mjs new docs/qa/S04.md --title "S04 할 일" [--quick] [--ledger docs/qa-ledger.json]
//        --quick  작은 고침일 때 핵심 항목만. 새 화면이면 붙이지 않는다
//        --phone  폰 앱. 가상 폰 검사가 못 보는 것(실패했을 때, 불러오는 동안, 두 번 누르기)까지 손으로 본다
//   node qa/sheet.mjs check docs/qa/S04.md [--ledger docs/qa-ledger.json]    빈칸이 있으면 1
//   node qa/sheet.mjs add --ledger docs/qa-ledger.json --by user --route /todo --msg "뒤로 갈 길이 없다" [--check nav-back]
//   node qa/sheet.mjs accept --ledger docs/qa-ledger.json <열쇠> "두기로 한 까닭"
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { readLedger, saveLedger } from './_ledger.mjs';

const argv = process.argv.slice(2), cmd = argv[0];
const flag = (n) => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : null; };
const rest = []; for (let i = 1; i < argv.length; i++) { if (['--quick', '--phone'].includes(argv[i])) continue; if (argv[i].startsWith('--')) { i++; continue; } rest.push(argv[i]); }
const items = JSON.parse(readFileSync(join(import.meta.dirname, 'checklist.json'), 'utf8')).items;
const now = new Date().toLocaleDateString('sv-SE'), RESULT = ['통과', '문제', '해당 없음', '못 봄'];
/** 손으로 볼 항목인가. 폰 앱에서는 웹 검사가 보던 것 가운데 가상 폰 검사가 못 보는 것도 손으로 본다 */
const byHand = (i, app) => i.how === 'hand' || (app && i.how === 'walk' && !i.phone && !i.web);
const ledgerFile = flag('--ledger') && resolve(flag('--ledger'));
const usage = () => { console.error('사용: node qa/sheet.mjs new|check <파일.md> [--quick] [--phone] [--title 이름] [--ledger docs/qa-ledger.json]\n      node qa/sheet.mjs add --ledger <장부> --by user|hand --route <경로> --msg <문제> [--check <항목>]\n      node qa/sheet.mjs accept --ledger <장부> <열쇠> <까닭>'); process.exit(2); };

if (cmd === 'new') {
  const file = rest[0]; if (!file) usage(); const out = resolve(file);
  if (existsSync(out)) { console.error(`이미 있다: ${file}. 덮어쓰지 않는다.`); process.exit(2); }
  const pick = items.filter((i) => byHand(i, argv.includes('--phone')) && (!argv.includes('--quick') || i.core));
  const again = ledgerFile && existsSync(ledgerFile) ? Object.entries(readLedger(ledgerFile).items).filter(([, p]) => p.by !== 'walk' && p.status === 'open') : [];
  const L = [`# QA 점검표: ${flag('--title') ?? file.replace(/^.*\/|\.md$/g, '')}`, '', `만든 날: ${now}`, `종류: ${argv.includes('--quick') ? '핵심 항목만(작은 고침)' : '전체'}${argv.includes('--phone') ? ', 폰 앱' : ''}`, '',
    `결과에는 ${RESULT.join(', ')} 가운데 하나를 적는다. "본 것" 에는 실제로 무엇을 눌러 무엇이 나왔는지 적는다. 생각으로만 확인한 것은 "못 봄" 이다.`, ''];
  if (again.length) { L.push('## 지난번에 남은 문제', ''); for (const [k, p] of again) L.push(`### 다시:${k}`, `문제: ${p.route} ${p.msg}`, '결과:', '본 것:', ''); }
  let area = null;
  for (const i of pick) { if (i.area !== area) { area = i.area; L.push(`## ${area}`, ''); }
    L.push(`### ${i.id} ${i.title}`, ...(i.when ? [`언제: ${i.when}. 아니면 "해당 없음"`] : []), `해 볼 것: ${i.do}`, `문제없는 모습: ${i.look}`, `전에 있던 일: ${i.seen.join(' / ')}`, '결과:', '본 것:', ''); }
  mkdirSync(dirname(out), { recursive: true }); writeFileSync(out, L.join('\n'));
  console.log(`점검표 ${file} (${pick.length}항목${again.length ? `, 지난 문제 ${again.length}건` : ''}). 채운 뒤: node ${process.argv[1]} check ${file}`);
} else if (cmd === 'check') {
  const file = rest[0]; if (!file || !existsSync(file)) usage();
  const blocks = readFileSync(file, 'utf8').split(/^### /m).slice(1).map((b) => { const get = (n) => (b.match(new RegExp(`^${n}:[ \\t]*(.*)$`, 'm'))?.[1] ?? '').trim(); const id = b.startsWith('다시:') ? b.split('\n')[0].trim() : b.split(/\s/)[0]; return { id, r: get('결과'), note: get('본 것'), msg: get('문제') }; });
  const bad = []; const app = /^종류: .*폰 앱/m.test(readFileSync(file, 'utf8')), need = items.filter((i) => byHand(i, app) && (i.core || /^종류: 전체/m.test(readFileSync(file, 'utf8')))).map((i) => i.id);
  for (const id of need) if (!blocks.some((b) => b.id === id)) bad.push(`${id}: 항목이 지워졌다`);
  const same = new Map();
  for (const b of blocks) {
    if (!RESULT.includes(b.r)) { bad.push(`${b.id}: 결과가 비었거나 정한 말이 아니다`); continue; }
    if (b.note.length < 8) { bad.push(`${b.id}: 본 것이 비었다(${b.r === '못 봄' || b.r === '해당 없음' ? '까닭' : '무엇을 해 봤나'}을 적는다)`); continue; }
    same.set(b.note, [...(same.get(b.note) ?? []), b.id]);
  }
  for (const [t, ids] of same) if (ids.length > 3) bad.push(`${ids.slice(0, 4).join(', ')}: 같은 말을 ${ids.length}칸에 적었다 "${t.slice(0, 20)}"`);
  const by = (r) => blocks.filter((b) => b.r === r);
  if (!bad.length && ledgerFile) { const L = readLedger(ledgerFile);
    for (const b of blocks) { if (b.id.startsWith('다시:')) { const p = L.items[b.id.slice(3)]; if (p && b.r === '통과') { p.status = 'fixed'; p.fixedOn = now; } else if (p) p.last = now; } else if (b.r === '문제') { const k = `${b.id}|${b.note.slice(0, 40)}`; L.items[k] ??= { code: b.id, check: b.id, sev: 'fail', route: '', at: '', msg: b.note, by: 'hand', status: 'open', first: now }; L.items[k].last = now; } }
    saveLedger(ledgerFile, L); }
  console.log(`[qa-sheet] ${file}: 통과 ${by('통과').length}, 문제 ${by('문제').length}, 해당 없음 ${by('해당 없음').length}, 못 봄 ${by('못 봄').length}`);
  for (const b of by('문제')) console.log(`  문제  ${b.id}: ${b.note}`);
  for (const b of by('못 봄')) console.log(`  못 봄  ${b.id}: ${b.note}`);
  if (bad.length) { console.error(`\n❌ 덜 채운 칸 ${bad.length}개\n  ${bad.slice(0, 30).join('\n  ')}`); process.exitCode = 1; }
} else if (cmd === 'add') {
  if (!ledgerFile || !flag('--msg')) usage(); const L = readLedger(ledgerFile), check = flag('--check');
  if (check && !items.some((i) => i.id === check)) { console.error(`없는 항목: ${check}`); process.exit(2); }
  const k = `${check ?? '자리 없음'}|${flag('--route') ?? ''}|${flag('--msg').slice(0, 40)}`;
  L.items[k] = { code: check ?? null, check: check ?? null, sev: 'fail', route: flag('--route') ?? '', at: '', msg: flag('--msg'), by: flag('--by') ?? 'user', status: 'open', first: now, last: now }; saveLedger(ledgerFile, L);
  console.log(`적었다: ${k}${check ? '' : '\n점검표에 자리가 없는 문제다. 주간 회수 때 새 항목 후보로 올라간다.'}`);
} else if (cmd === 'accept') {
  const [k, why] = rest; if (!ledgerFile || !k || !why || why.length < 4) usage(); const L = readLedger(ledgerFile); if (!L.items[k]) { console.error(`장부에 없다: ${k}`); process.exit(2); }
  Object.assign(L.items[k], { status: 'accepted', reason: why, last: now }); saveLedger(ledgerFile, L); console.log(`두기로 했다: ${k} (${why})`);
} else usage();
