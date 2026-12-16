#!/usr/bin/env node
// pending — **사용자가 미루고 있는 것**을 모은다 (승인 `#53 A`, 2026-10-31).
//
// 사용자: *"내가 해야하는 일 중에 미루고 있거나 진행하지 않고 있는게 있으면 지속적으로 푸쉬해줘.
// 아무리 못해도 1주에 최소 2~3개의 제품의 디자인 및 여러 부분들을 보완하고 있으니 그 내용을 함께 참고해서"*.
// 장치는 사람의 판정으로 자란다(관측 `#knowledge-chain-audit`: 판정 5건이 모델 추출 1,033항보다 레포를 많이 바꿨다).
// 그런데 판정 거리는 네 군데에 흩어져 있었고 아무도 세지 않았다 — 승인 대기 · 취향 측정기 · 대상 레포 시안 판정 · 이번 주 작업.
//
// 사용: node scripts/pending.mjs [--json] [--summary]
//   --summary  알림용 한 줄
// 대상 레포는 읽기만 한다. dogu 는 원격 스냅숏(DOGU_SNAPSHOT 또는 ~/.design-device/snapshots/dogu_worktool)을 본다.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { homedir } from 'node:os';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PROJ = process.env.DESIGN_PROJECTS ?? join(homedir(), 'Documents', 'projects');
const SNAP = process.env.DOGU_SNAPSHOT ?? join(homedir(), '.design-device', 'snapshots', 'dogu_worktool');
const REPOS = [
  { name: 'control_tower', dir: join(PROJ, 'control_tower'), ledger: join(PROJ, 'control_tower', 'docs', 'design-ledger.md'), rev: '--all' },
  { name: 'Seemilar_worktool', dir: join(PROJ, 'Seemilar_worktool'), ledger: join(PROJ, 'Seemilar_worktool', 'docs', 'design-ledger.md'), rev: '--all' },
];
// 이 맥에서 작업하지 않는 레포 — harness/remote-repos.json (dogu · 다른 맥의 제품 B 등). 원장은 스냅숏, 커밋은 그 git 에서 원격 기본 브랜치로
try {
  const { remoteRepos } = await import('./remote-snapshot.mjs');
  for (const r of remoteRepos()) {
    const snap = r.name === 'dogu_worktool' ? SNAP : r.snap;
    REPOS.push({ name: r.name, dir: r.git, ledger: join(snap, 'docs', 'design-ledger.md'), rev: r.ref });
  }
} catch { /* 목록이 없으면 이 맥의 레포만 */ }
const args = process.argv.slice(2);
const now = Date.now();
const days = (iso) => Math.max(0, Math.floor((now - new Date(iso).getTime()) / 864e5));
const git = (dir, a) => { const r = spawnSync('git', ['-C', dir, ...a], { encoding: 'utf8' }); return r.status === 0 ? r.stdout.trim() : ''; };

// ① 승인 대기
const approvals = (() => {
  try {
    const db = JSON.parse(readFileSync(join(ROOT, 'harness', 'approvals.json'), 'utf8'));
    return db.items.filter((i) => i.status === 'open').map((i) => ({ id: i.id, title: i.title, raised: i.raised }));
  } catch { return []; }
})();

// ② 취향 측정기 — 측정기 N 이 있는데 판정 관측(`*--taste-probe-rN*.md`)이 없으면 미판정
const probes = (() => {
  const ex = join(ROOT, 'products', 'experiments');
  if (!existsSync(ex)) return [];
  const obs = readdirSync(join(ROOT, 'observations'));
  return readdirSync(ex).map((f) => f.match(/^taste-probe(?:-(\d+))?\.html$/)).filter(Boolean)
    .map((m) => ({ n: Number(m[1] ?? 1), file: `products/experiments/${m[0]}` }))
    .filter((p) => !obs.some((o) => new RegExp(`taste-probe-r${p.n}(?!\\d)`).test(o)))
    .map((p) => {
      const first = git(ROOT, ['log', '--diff-filter=A', '--format=%aI', '--', p.file]).split('\n').pop();
      const html = readFileSync(join(ROOT, p.file), 'utf8');
      const items = (html.match(/data-q(?:id)?=["'][^"']+["']/g) ?? []).length;
      return { ...p, since: first || null, items };
    });
})();

// ③ 대상 레포 시안 판정 대기 — 머리에 「판정 대기」 가 있고, 그 항목이나 뒤의 「사용자 판정 (날짜) — …코드…」 절이 답하지 않은 것
// 날짜 뒤에 「오후」 「저녁」 이 붙는다 — 첫 판은 `(2026-10-16)` 만 알아봐서 이미 판정한 6건을 「15일째 대기」 로 밀었다(2026-10-31)
function ledgerPending(path) {
  if (!existsSync(path)) return null;
  const text = readFileSync(path, 'utf8').replace(/<!--[\s\S]*?-->/g, '');
  const answered = [...text.matchAll(/^#{2,4} .*사용자 판정 \(\d{4}-\d{2}-\d{2}[^)]*\)(.*)$/gm)].map((m) => m[1]);
  const out = [];
  for (const blk of text.split(/^## /m).slice(1)) {
    const head = blk.split('\n')[0];
    const id = head.match(/^P-(\d{4}-\d{2}-\d{2})-([A-Za-z0-9]+)/);
    if (!id || !/판정 대기/.test(head)) continue;
    if (/사용자 판정 \(\d{4}-\d{2}-\d{2}[^)]*\)|^\|\s*사용자 말\s*\|\s*["“]/m.test(blk)) continue;
    if (answered.some((a) => new RegExp(`\\b${id[2]}\\b`).test(a))) continue;
    const screen = (blk.match(/^\|\s*화면\s*\|\s*([^|]+)\|/m)?.[1] ?? '').replace(/`[^`]*`|\*\*/g, '').replace(/\(\s*\)/g, '').replace(/\s{2,}/g, ' ').trim();
    out.push({ id: head.split(/\s+\(/)[0].trim(), date: id[1], code: id[2], screen: screen.slice(0, 60) });
  }
  return out;
}

// ④ 이번 주 작업 — 디자인 표면을 건드린 커밋 (7일)
const DESIGN_PATHS = ['prototypes', 'docs/screens', 'docs/design', 'docs/design-ledger.md', 'docs/UI_GUIDE.md', 'design', 'design-export', 'design-handoff', 'reference/design-system', 'design.config.json',
  ':(glob)**/*.css', ':(glob)**/*.scss'];   // 구현된 화면의 스타일도 디자인 작업이다 (dogu 는 src/**/*.css 로만 일한다 — 0건으로 보이던 것)
function weekWork(r) {
  // 작업 트리(.git) 또는 읽기 전용 미러(맨 git 폴더 — remote-snapshot) 둘 다 받는다
  if (!existsSync(join(r.dir, '.git')) && !existsSync(join(r.dir, 'HEAD'))) return null;
  const log = git(r.dir, ['log', r.rev, '--since=7.days', '--format=%ad\t%s', '--date=short', '--', ...DESIGN_PATHS]);
  const lines = log ? [...new Set(log.split('\n'))] : [];
  return { commits: lines.length, recent: lines.slice(0, 4).map((l) => { const [d, s] = l.split('\t'); return { date: d, subject: s.slice(0, 70) }; }) };
}

// ⑤ 게시 — 판정할 페이지에 링크가 있는가 (`harness/published.json`). 6회차 측정기는 파일만 있고 19일 동안 링크가 없었다
const published = (() => { try { return JSON.parse(readFileSync(join(ROOT, 'harness', 'published.json'), 'utf8')); } catch { return {}; } })();
for (const p of probes) p.url = published[p.file] ?? null;
const decisionsDir = join(ROOT, 'harness', 'decisions');
const briefs = existsSync(decisionsDir) ? readdirSync(decisionsDir).filter((f) => f.endsWith('.html'))
  .map((f) => ({ file: `harness/decisions/${f}`, url: published[`harness/decisions/${f}`] ?? null })) : [];
const unpublished = [...probes.filter((p) => !p.url).map((p) => p.file), ...briefs.filter((b) => !b.url).map((b) => b.file)];

// ⑥ 로컬 주간 라운드가 실제로 돌았나 (2026-12-17). 11-30, 12-07 두 주 연속 「커밋 안 한 변경」 으로 건너뛰었는데
// 알림 한 번으로 끝나 아무도 몰랐다. 로그(~/.design-device/logs/round-<날짜>.log)를 읽어 연속 건너뜀과 마지막 성공을 센다
const LOGS = process.env.DESIGN_ROUND_LOGS ?? join(homedir(), '.design-device', 'logs');
const round = (() => {
  if (!existsSync(LOGS)) return null;
  const runs = readdirSync(LOGS).map((f) => f.match(/^round-(\d{4}-\d{2}-\d{2})\.log$/)).filter(Boolean).sort((a, b) => a[1].localeCompare(b[1]))
    .map((m) => {
      const t = readFileSync(join(LOGS, m[0]), 'utf8');
      const state = /끝 \(exit 0\)/.test(t) ? 'done' : /건너뛴다/.test(t) ? 'skip' : 'fail';
      const why = state === 'skip' ? (t.match(/^(작업 트리에[^\n]*)/m)?.[1] ?? '') : state === 'fail' ? (t.trim().split('\n').pop() ?? '').slice(0, 80) : '';
      return { date: m[1], state, why };
    });
  if (!runs.length) return null;
  let streak = 0;
  for (let i = runs.length - 1; i >= 0 && runs[i].state !== 'done'; i--) streak++;
  const lastDone = [...runs].reverse().find((r) => r.state === 'done')?.date ?? null;
  const last = runs.at(-1);
  // 맥이 꺼져 있어 로그조차 없는 주 — 마지막 실행이 8일보다 오래됐으면 지난 월요일을 놓친 것이다
  const missed = days(last.date) > 8;
  return { lastDone, last, streak, missed, recent: runs.slice(-4) };
})();
const roundAlert = round && (round.streak || round.missed)
  ? (round.streak ? `로컬 라운드 ${round.streak}주째 ${round.last.state === 'skip' ? '건너뜀' : '실패'}` : `로컬 라운드 ${days(round.last.date)}일째 안 돎`) + ` (마지막 성공 ${round.lastDone ?? '없음'})`
  : '';

const repos = REPOS.map((r) => ({ name: r.name, present: existsSync(dirname(dirname(r.ledger))), waiting: ledgerPending(r.ledger), week: weekWork(r) }));
const report = { at: new Date().toISOString(), approvals, probes, unpublished, repos, round };

if (args.includes('--json')) { process.stdout.write(JSON.stringify(report, null, 2) + '\n'); process.exitCode = 0; }
else if (args.includes('--summary')) {
  const waitN = repos.reduce((a, r) => a + (r.waiting?.length ?? 0), 0);
  const parts = [];
  if (waitN) parts.push(`시안 판정 ${waitN}건`);
  if (probes.length) parts.push(`취향 측정 ${probes.map((p) => `${p.n}회차`).join('·')} 미판정`);
  if (approvals.length) parts.push(`승인 ${approvals.length}건`);
  if (unpublished.length) parts.unshift(`게시 안 된 판정 페이지 ${unpublished.length}개`);
  if (roundAlert) parts.unshift(roundAlert);
  console.log(parts.length ? `밀린 것 — ${parts.join(' · ')}` : '밀린 것 없음');
} else {
  console.log(`밀린 것 — ${new Date().toLocaleDateString('ko-KR')}\n`);
  if (roundAlert) {
    console.log(`■ ⚠️ ${roundAlert}`);
    if (round.last.why) console.log(`  이유: ${round.last.why}`);
    if (round.last.state === 'skip') console.log('  할 일: design 레포에서 커밋 안 한 변경을 커밋하거나 되돌린다(git status). 다음 월요일 11시에 다시 돈다. 바로 돌리려면 harness/local-round.sh');
    console.log(`  최근: ${round.recent.map((r) => `${r.date.slice(5)} ${({ done: '성공', skip: '건너뜀', fail: '실패' })[r.state]}`).join(' · ')}\n`);
  } else if (round) console.log(`■ 로컬 라운드: 마지막 성공 ${round.lastDone}\n`);
  console.log(`■ 승인 대기 ${approvals.length}건`);
  for (const a of approvals) console.log(`  #${a.id} (${a.raised}) ${a.title.slice(0, 80)}`);
  console.log(`\n■ 취향 측정기 미판정 ${probes.length}개`);
  for (const p of probes) console.log(`  ${p.n}회차 — ${p.url ?? `${p.file} · ⚠️ 게시되지 않았다 (링크가 없으면 판정할 수 없다)`}${p.since ? ` · ${days(p.since)}일째` : ''}`);
  if (unpublished.length) { console.log(`\n■ 게시 안 된 판정 페이지 ${unpublished.length}개 — Artifact 로 게시하고 harness/published.json 에 링크를 적는다`); for (const f of unpublished) console.log(`  ${f}`); }
  console.log('\n■ 시안 판정 대기 (대상 레포 원장)');
  for (const r of repos) {
    if (r.waiting === null && !r.present) { console.log(`  ${r.name} — ⚠️ 레포가 이 맥에 없다 · 판정 여부 **미측정** (원장을 볼 수 없다 — 0건이 아니다)`); continue; }
    if (r.waiting === null) { console.log(`  ${r.name} — 판정 원장이 아직 없다 (이 레포에서 장치로 시안을 고른 적이 없다)`); continue; }
    if (!r.waiting.length) { console.log(`  ${r.name} — 없음`); continue; }
    const oldest = r.waiting.reduce((a, b) => (a.date < b.date ? a : b));
    console.log(`  ${r.name} — ${r.waiting.length}건 · 가장 오래된 ${oldest.code} (${oldest.date}, ${days(oldest.date)}일)`);
    for (const w of r.waiting) console.log(`    ${w.id}  ${w.screen}`);
  }
  console.log('\n■ 이번 주 디자인 작업 (7일, 디자인 파일을 건드린 커밋)');
  for (const r of repos) {
    if (!r.week) { console.log(`  ${r.name} — 레포 없음`); continue; }
    console.log(`  ${r.name} — ${r.week.commits}건${r.week.recent.length ? ` · 최근: ${r.week.recent.map((c) => c.subject).join(' / ').slice(0, 140)}` : ''}`);
  }
}
