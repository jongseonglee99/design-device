#!/usr/bin/env node
// source-fingerprint — 바깥 파일이 지난번과 같은지 지문으로 알아본다 (승인 #85 A, 2026-11-27).
//
// 왜: 주간 점검은 바깥 자료의 "지금 내용" 만 받을 수 있고 "언제 바뀌었나" 는 알 길이 없었다. 지난번 내용을 기억해 두는 자리가
// 없었기 때문이다. 그래서 바깥 자료가 매주 "확인 못 함" 으로 남았고, 우리가 근거로 삼던 파일 하나가 새 판에서 빠진 것을
// 세 주 동안 몰랐다(observations/2026-11-23--evidence-chain-audit.md).
// 지문(sha256)과 크기를 파일마다 한 줄씩 레포에 남긴다. 다음 점검은 새로 받은 내용의 지문과 맞춰 보기만 하면 된다.
//
// 사용:
//   node scripts/source-fingerprint.mjs                 지금 내용을 받아 기준과 맞춰 본다 (기준은 바꾸지 않는다)
//   node scripts/source-fingerprint.mjs --update        맞춰 본 뒤 기준을 지금 값으로 바꾼다 (라운드 끝에)
//   node scripts/source-fingerprint.mjs --add <url> [--pin <태그나 커밋>] [--note "무엇인지"]
//   --json                                              기계가 읽을 결과
// 종료 코드: 0 = 다 받아서 맞춰 봤다 · 3 = 하나 이상 받지 못했다(망이 막힘. "사라짐" 과 다르다)
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const FILE = process.env.FINGERPRINT_FILE ?? join(ROOT, 'harness', 'baselines', 'external-files.json');
const argv = process.argv.slice(2);
const has = (f) => argv.includes(f);
const val = (f) => (argv.indexOf(f) >= 0 ? argv[argv.indexOf(f) + 1] : undefined);
const today = () => new Date().toISOString().slice(0, 10);

const db = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8'))
  : { _: '바깥 파일의 지문 기준. source-fingerprint.mjs 가 읽고 쓴다. 손으로 고치지 않는다.', files: [] };

async function fetchOne(url) {
  try {
    const r = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(20000) });
    if (r.status === 404 || r.status === 410) return { gone: true, status: r.status };
    if (!r.ok) return { error: `HTTP ${r.status}` };
    const buf = Buffer.from(await r.arrayBuffer());
    return { bytes: buf.length, sha: createHash('sha256').update(buf).digest('hex') };
  } catch (e) { return { error: String(e.message ?? e).slice(0, 80) }; }
}

if (has('--add')) {
  const url = val('--add');
  if (!url || !/^https?:\/\//.test(url)) { console.error('--add <url> 이 필요하다'); process.exit(2); }
  if (db.files.some((f) => f.url === url)) { console.error('이미 있는 주소다'); process.exit(2); }
  const got = await fetchOne(url);
  if (got.error) { console.error(`받지 못했다 — ${got.error}`); process.exit(3); }
  db.files.push({ url, pin: val('--pin') ?? null, note: val('--note') ?? '', bytes: got.bytes ?? null, sha256: got.sha ?? null, gone: !!got.gone, seen: today() });
  mkdirSync(dirname(FILE), { recursive: true });
  writeFileSync(FILE, JSON.stringify(db, null, 2) + '\n');
  console.log(`기준에 더했다 — ${url}  ${got.gone ? '(지금 없음)' : `${got.bytes} 바이트 ${got.sha.slice(0, 16)}`}`);
  process.exit(0);
}

const out = [];
for (const f of db.files) {
  const got = await fetchOne(f.url);
  let status, note = '';
  if (got.error) { status = '받지 못함'; note = got.error; }
  else if (got.gone) { status = f.gone ? '계속 없음' : '사라짐'; note = f.gone ? '' : `지난번 ${f.bytes} 바이트 (${f.seen})`; }
  else if (f.gone || !f.sha256) { status = '새로 생김'; note = `${got.bytes} 바이트`; }
  else if (got.sha === f.sha256) { status = '그대로'; note = `${got.bytes} 바이트, ${f.seen} 부터`; }
  else { status = '바뀜'; note = `${f.bytes} 에서 ${got.bytes} 바이트로`; }
  out.push({ url: f.url, pin: f.pin ?? null, status, note, bytes: got.bytes ?? null, sha256: got.sha ?? null, gone: !!got.gone, failed: !!got.error });
}

if (has('--update')) {
  for (const r of out) {
    if (r.failed) continue;                       // 받지 못한 것은 기준을 건드리지 않는다. 미측정을 "없음" 으로 적지 않는다
    const f = db.files.find((x) => x.url === r.url);
    if (r.status !== '그대로' && r.status !== '계속 없음') f.seen = today();
    f.bytes = r.gone ? f.bytes : r.bytes; f.sha256 = r.gone ? f.sha256 : r.sha256; f.gone = r.gone;
  }
  mkdirSync(dirname(FILE), { recursive: true });
  writeFileSync(FILE, JSON.stringify(db, null, 2) + '\n');
}

const failed = out.filter((r) => r.failed).length;
if (has('--json')) process.stdout.write(JSON.stringify({ file: FILE.replace(ROOT + '/', ''), updated: has('--update'), results: out }, null, 2) + '\n');
else {
  console.log(`[source-fingerprint] ${out.length}개 파일${has('--update') ? ' — 기준을 지금 값으로 바꿨다' : ''}`);
  for (const r of out) console.log(`  ${r.status.padEnd(6)} ${r.url.replace(/^https:\/\/raw\.githubusercontent\.com\//, '')}${r.pin ? `  (본 판 ${r.pin})` : ''}${r.note ? `  — ${r.note}` : ''}`);
  if (failed) console.log(`\n${failed}개를 받지 못했다. 이것은 "사라짐" 이 아니다. 망이 막힌 것일 수 있다.`);
}
process.exitCode = failed ? 3 : 0;
