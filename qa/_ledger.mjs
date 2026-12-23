// _ledger — 대상 레포의 문제 장부(docs/qa-ledger.json). 한 번 나온 문제는 고쳐질 때까지 매번 다시 잰다.
//
// 왜: 어느 앱은 검수에서 짚은 19건이 18일 뒤 하나도 고쳐지지 않았는데, 다음 검수가 그것을 다시 보지 않아 아무도 몰랐다.
// 상태: open(남음) · fixed(이번에 다시 재서 안 나옴) · accepted(사람이 이유를 적고 두기로 함)
// by: walk(기계가 찾음. 기계가 상태를 바꾼다) · hand, user(사람이 찾음. 사람만 상태를 바꾼다)
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

export const readLedger = (file) => (existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : { version: 1, items: {} });
export const saveLedger = (file, L) => { mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, `${JSON.stringify(L, null, 2)}\n`); };
const today = () => new Date().toLocaleDateString('sv-SE');

export function mergeLedger(file, found, covered) {
  const L = readLedger(file), now = today(), res = { fresh: [], still: [], back: [], fixed: [], accepted: [], unseen: [], hand: [] };
  const hit = new Map(found.map((f) => [f.key, f]));
  for (const [key, f] of hit) {
    const p = L.items[key];
    if (!p) { L.items[key] = { code: f.code, sev: f.sev, route: f.route, at: f.at, msg: f.msg, via: f.via, by: 'walk', status: 'open', first: now, last: now }; res.fresh.push({ key, ...L.items[key] }); continue; }
    p.last = now; p.msg = f.msg; p.sev = f.sev;
    if (p.status === 'accepted' && p.reason) { res.accepted.push({ key, ...p }); continue; }
    if (p.status === 'fixed') { p.status = 'open'; p.returned = (p.returned ?? 0) + 1; delete p.fixedOn; res.back.push({ key, ...p }); } else { p.status = 'open'; res.still.push({ key, ...p }); }
  }
  for (const [key, p] of Object.entries(L.items)) {
    if (hit.has(key) || p.status !== 'open') continue;
    if (p.by !== 'walk') { res.hand.push({ key, ...p }); continue; }
    // 이번에 그 화면의 그 검사를 실제로 돌렸을 때만 고쳐졌다고 적는다. 안 본 것은 안 본 것이다
    if (covered.has(p.via ? `press|${p.route}|${p.via.replace(/\d+/g, '#')}` : `${p.code}|${p.route}`)) { p.status = 'fixed'; p.fixedOn = now; res.fixed.push({ key, ...p }); } else res.unseen.push({ key, ...p });
  }
  saveLedger(file, L); return res;
}
