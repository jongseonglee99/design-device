// 아이폰 가상 폰을 다루는 쪽. QA 전용 폰을 따로 만들어 쓴다. 사용자가 쓰던 가상 폰은 건드리지 않는다.
// 필요한 것은 Xcode 하나다. 다른 도구를 깔지 않는다.
import { spawn, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { join } from 'node:path';
const HERE = import.meta.dirname, HOME = join(homedir(), '.design-device', 'phone');
const sh = (c, a, o = {}) => spawnSync(c, a, { encoding: 'utf8', maxBuffer: 1 << 27, ...o });
export const sim = (...a) => sh('xcrun', ['simctl', ...a]);
const sleep = (ms) => new Promise((k) => setTimeout(k, ms));

export function ready() {
  if (process.platform !== 'darwin') return '맥이 아니라 아이폰 가상 폰을 띄울 수 없다';
  if (sh('xcodebuild', ['-version']).status !== 0) return 'Xcode 가 없다';
  const r = JSON.parse(sim('list', 'runtimes', '-j').stdout || '{}').runtimes?.filter((x) => x.isAvailable && x.platform === 'iOS') ?? [];
  return r.length ? null : 'Xcode 에 iOS 가상 폰 실행 환경이 없다(Xcode 설정의 Components 에서 받는다)';
}

export function buildRunner() {
  const v = createHash('sha256').update(readFileSync(join(HERE, 'Runner.swift'))).update(readFileSync(join(HERE, 'Runner.xcodeproj/project.pbxproj'))).update(sh('xcodebuild', ['-version']).stdout).digest('hex').slice(0, 12);
  const dd = join(HOME, 'runner', v), find = () => { const p = join(dd, 'Build/Products'); const f = existsSync(p) && readdirSync(p).find((x) => x.endsWith('.xctestrun')); return f ? join(p, f) : null; };
  if (find()) return find();
  mkdirSync(dd, { recursive: true });
  // 설치된 장치 폴더에 쓰지 않도록 밖에 옮겨서 만든다
  const src = join(dd, 'src'); sh('cp', ['-R', HERE, src]);
  const r = sh('xcodebuild', ['build-for-testing', '-project', join(src, 'Runner.xcodeproj'), '-scheme', 'PhoneQA', '-destination', 'generic/platform=iOS Simulator', '-derivedDataPath', dd]);
  if (r.status !== 0 || !find()) { const why = (r.stdout + r.stderr).split('\n').filter((l) => /error/.test(l)).slice(0, 3).join(' / '); rmSync(dd, { recursive: true, force: true }); throw new Error(`실행기를 만들지 못했다: ${why}`); }
  return find();
}

/** 지난 실행이 도중에 끊기면 실행기가 폰을 붙잡고 있다. 우리가 띄운 것이고 띄운 쪽이 이미 죽었을 때만 끈다 */
const PID = join(HOME, 'running.json'), alive = (p) => { try { process.kill(p, 0); return true; } catch { return false; } };
function claim(runnerPid) { mkdirSync(HOME, { recursive: true }); writeFileSync(PID, JSON.stringify({ by: process.pid, runner: runnerPid })); }
function sweep() {
  let j; try { j = JSON.parse(readFileSync(PID, 'utf8')); } catch { return; }
  if (alive(j.by) && j.by !== process.pid && /node/.test(sh('ps', ['-o', 'command=', '-p', String(j.by)]).stdout)) throw new Error('다른 폰 검사가 지금 돌고 있다. 끝난 뒤 다시 돌린다');
  if (j.runner && alive(j.runner) && /xcodebuild.*test-without-building/.test(sh('ps', ['-o', 'command=', '-p', String(j.runner)]).stdout)) { process.kill(j.runner); spawnSync('sleep', ['2']); } rmSync(PID, { force: true });
}
const make = (slot, model) => {
  const name = `디자인 장치 QA ${slot}`, had = Object.values(JSON.parse(sim('list', 'devices', '-j').stdout).devices).flat().find((d) => d.name === name && d.isAvailable); if (had) return had.udid;
  const types = JSON.parse(sim('list', 'devicetypes', '-j').stdout).devicetypes, t = types.find((x) => x.name === model) ?? types.filter((x) => x.productFamily === 'iPhone').pop();
  for (const rt of JSON.parse(sim('list', 'runtimes', '-j').stdout).runtimes.filter((x) => x.isAvailable && x.platform === 'iOS').reverse()) { const r = sim('create', name, t.identifier, rt.identifier); if (r.status === 0) return r.stdout.trim(); }
  throw new Error('QA 전용 가상 폰을 만들지 못했다');
};
const run = (...a) => new Promise((k) => { let o = '', e = ''; const p = spawn('xcrun', ['simctl', ...a]); p.stdout.on('data', (d) => { o += d; }); p.stderr.on('data', (d) => { e += d; }); p.on('close', (c) => k({ status: c, out: o, err: e })); });

/** QA 전용 폰을 n 대 띄운다. 실행기는 한 번에 붙인다(따로 붙이면 서로 기다려 몇 배 걸린다). 준비된 폰부터 쓸 수 있게 약속(promise)의 목록을 준다 */
export function phones(count, { model = 'iPhone 17', until = Infinity } = {}) {
  sweep(); const xctestrun = buildRunner(), ids = Array.from({ length: count }, (_, i) => make(i + 1, model)), root = mkdtempSync(join(tmpdir(), 'dd-phone-'));
  let log = '', dead = null, runner = null, open = count; const off = []; ids.forEach((id) => mkdirSync(join(root, id)));
  const booted = Promise.all(ids.map(async (id) => { await run('bootstatus', id, '-b'); await run('status_bar', id, 'override', '--time', '9:41', '--batteryState', 'charged', '--batteryLevel', '100'); await run('ui', id, 'content_size', 'large'); await run('ui', id, 'appearance', 'light'); })).then(() => {
    runner = spawn('xcodebuild', ['test-without-building', '-xctestrun', xctestrun, ...ids.flatMap((id) => ['-destination', `id=${id}`]), '-resultBundlePath', join(root, 'r.xcresult')], { env: { ...process.env, TEST_RUNNER_QA_DIR: root } });
    claim(runner.pid); const keep = (d) => { log = (log + d).slice(-8000); }; runner.stdout.on('data', keep); runner.stderr.on('data', keep); runner.on('close', (c) => { dead = c; });
  });
  return ids.map(async (id) => {
    await booted; const dir = join(root, id); let n = 0;
    for (let i = 0; !existsSync(join(dir, 'ready')); i++) { if (dead !== null || i > 900 || Date.now() > until) throw new Error(`실행기가 뜨지 않았다: ${log.split('\n').filter((l) => /error:|failed|unable|cannot/i.test(l)).slice(-2).join(' / ')}`); await sleep(100); }
    const put = (cmd) => { writeFileSync(join(dir, 't'), JSON.stringify(cmd)); renameSync(join(dir, 't'), join(dir, `${n++}.req`)); };
    const send = async (cmd, ms = 20_000) => {
      ms = Math.min(ms, until - Date.now()); if (ms <= 0) throw new Error('정한 시간이 다 됐다');   // 폰이 답하지 않아도 정한 시간에 끝난다
      const f = join(dir, `${n}.res`); put(cmd);
      for (const t0 = Date.now(); !existsSync(f);) { if (dead !== null) throw new Error(`실행기가 멈췄다(${cmd.do})`); if (Date.now() - t0 > ms) throw new Error(`${cmd.do} 가 ${ms / 1000}초 안에 끝나지 않았다`); await sleep(8); }
      const o = JSON.parse(readFileSync(f, 'utf8')); if (o.error) throw new Error(o.error); return o;
    };
    return {
      id, send, dir, ui: (k, v) => run('ui', id, k, v), open: (url) => run('openurl', id, url),
      install: async (app) => { const r = await run('install', id, app); if (r.status !== 0) throw new Error(`앱을 깔지 못했다: ${r.err.trim()}`); },
      launch: (bundle, args) => send({ do: 'launch', bundle, args }, 40_000),
      close: async (stay) => { put({ do: 'quit' }); if (!stay) off.push(id); if (--open === 0) { for (let i = 0; dead === null && i < 150; i++) await sleep(100); if (dead === null) { runner.kill(); await sleep(500); } rmSync(root, { recursive: true, force: true }); rmSync(PID, { force: true }); await Promise.all(off.map((x) => run('shutdown', x))); } },   // 실행기가 끝나기 전에 끄면 실행기가 폰을 다시 켠다
    };
  });
}
