// 안드로이드 가상 폰을 다루는 쪽. QA 전용 폰을 따로 만들어 쓴다. 꽂혀 있는 진짜 폰과 사용자가 만든 가상 폰은 건드리지 않는다.
// 필요한 것: 안드로이드 SDK(emulator, platform-tools, build-tools, platforms, system-images)와 자바. 안드로이드 스튜디오가 있으면 다 들어 있다.
// 실행기(android/Runner.java)는 gradle 없이 SDK 의 도구로 바로 만든다.
import { spawn, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { createConnection } from 'node:net';
import { homedir, tmpdir } from 'node:os';
import { join } from 'node:path';
const SRC = join(import.meta.dirname, 'android'), HOME = join(homedir(), '.design-device', 'phone', 'android'), PORT = 5584, ID = `emulator-${PORT}`;
const sleep = (ms) => new Promise((k) => setTimeout(k, ms));
const SDK = [process.env.ANDROID_HOME, process.env.ANDROID_SDK_ROOT, join(homedir(), 'Library/Android/sdk'), join(homedir(), 'Android/Sdk')].find((p) => p && existsSync(join(p, 'platform-tools')));
const JAVA = [process.env.JAVA_HOME, '/Applications/Android Studio.app/Contents/jbr/Contents/Home', ...['@21', '@17', ''].map((v) => `/opt/homebrew/opt/openjdk${v}/libexec/openjdk.jdk/Contents/Home`)].find((p) => p && existsSync(join(p, 'bin/javac')))
  ?? (() => { const r = spawnSync('/usr/libexec/java_home', { encoding: 'utf8' }); return r.status === 0 ? r.stdout.trim() : null; })();
const newest = (d) => (existsSync(d) ? readdirSync(d).sort((a, b) => a.localeCompare(b, 'en', { numeric: true })).pop() : null);
const tool = (n) => join(SDK, 'build-tools', newest(join(SDK, 'build-tools')), n), jar = () => join(SDK, 'platforms', newest(join(SDK, 'platforms')), 'android.jar');
const env = () => ({ ...process.env, JAVA_HOME: JAVA, ANDROID_HOME: SDK, ANDROID_SDK_ROOT: SDK, ANDROID_AVD_HOME: join(HOME, 'avd'), PATH: `${join(JAVA ?? '', 'bin')}:${process.env.PATH}` });
const must = (c, a) => { const r = spawnSync(c, a, { encoding: 'utf8', env: env(), maxBuffer: 1 << 26 }); if (r.status !== 0) throw new Error(`${c.split('/').pop()} 실패: ${(r.stderr + r.stdout).trim().split('\n').slice(0, 3).join(' / ')}`); return r.stdout; };
/** 가장 새 시스템 이미지. 이 기계의 CPU 와 같은 것만(다르면 몇십 배 느리다) */
export const image = () => { const d = join(SDK, 'system-images'), abi = process.arch === 'arm64' ? 'arm64-v8a' : 'x86_64'; if (!existsSync(d)) return null;
  for (const v of readdirSync(d).sort((a, b) => b.localeCompare(a, 'en', { numeric: true }))) for (const k of ['google_apis', 'default', 'google_apis_playstore']) if (existsSync(join(d, v, k, abi, 'system.img'))) return join('system-images', v, k, abi); return null; };

export function ready() {
  if (!SDK) return '안드로이드 SDK 가 없다(안드로이드 스튜디오를 깔거나 ANDROID_HOME 을 적는다)';
  if (!JAVA) return '자바가 없다(brew install openjdk@17)';
  for (const [n, p] of [['emulator', 'emulator/emulator'], ['build-tools', 'build-tools'], ['platforms', 'platforms']]) if (!existsSync(join(SDK, p))) return `안드로이드 SDK 에 ${n} 이 없다(sdkmanager --install)`;
  return image() ? null : `가상 폰 이미지가 없다(sdkmanager --install "system-images;android-36;google_apis;${process.arch === 'arm64' ? 'arm64-v8a' : 'x86_64'}")`;
}
/** .apk 의 꾸러미 이름과 처음 뜨는 화면 */
export function appInfo(apk) { const o = must(tool('aapt2'), ['dump', 'badging', apk]); return { bundle: o.match(/package: name='([^']+)'/)?.[1], main: o.match(/launchable-activity: name='([^']+)'/)?.[1] }; }

/** 자바 한 벌을 .apk 로. 시험 앱도 이것으로 만든다 */
export function pack(src, out, java) {
  const w = mkdtempSync(join(tmpdir(), 'dd-apk-')), key = join(HOME, 'qa.keystore'); mkdirSync(HOME, { recursive: true });
  if (!existsSync(key)) must(join(JAVA, 'bin/keytool'), ['-genkeypair', '-keystore', key, '-storepass', 'design', '-keypass', 'design', '-alias', 'qa', '-keyalg', 'RSA', '-validity', '10000', '-dname', 'CN=design-device-qa']);
  mkdirSync(join(w, 'c')); must(join(JAVA, 'bin/javac'), ['-nowarn', '-encoding', 'UTF-8', '-source', '11', '-target', '11', '-classpath', jar(), '-d', join(w, 'c'), ...java.map((f) => join(src, f))]);
  const cls = []; const go = (d) => { for (const n of readdirSync(d, { withFileTypes: true })) n.isDirectory() ? go(join(d, n.name)) : cls.push(join(d, n.name)); }; go(join(w, 'c'));
  must(tool('d8'), ['--release', '--min-api', '28', '--lib', jar(), '--output', w, ...cls]);
  must(tool('aapt2'), ['link', '-o', join(w, 'a.apk'), '-I', jar(), '--manifest', join(src, 'AndroidManifest.xml')]);
  must('zip', ['-qj', join(w, 'a.apk'), join(w, 'classes.dex')]); must(tool('zipalign'), ['-f', '4', join(w, 'a.apk'), join(w, 'b.apk')]);
  must(tool('apksigner'), ['sign', '--ks', key, '--ks-pass', 'pass:design', '--out', out, join(w, 'b.apk')]); rmSync(w, { recursive: true, force: true }); return out;
}
export function buildRunner() {
  const files = ['Runner.java', 'AndroidManifest.xml'], h = createHash('sha256'); for (const f of files) h.update(readFileSync(join(SRC, f))); const out = join(HOME, `runner-${h.digest('hex').slice(0, 12)}.apk`);
  return existsSync(out) ? out : pack(SRC, out, ['Runner.java']);
}

const adb = (...a) => new Promise((k) => { const p = spawn(join(SDK, 'platform-tools/adb'), ['-s', ID, ...a], { env: env() }); let o = '', e = ''; p.stdout.on('data', (x) => { o += x; }); p.stderr.on('data', (x) => { e += x; }); p.on('close', (c) => k({ status: c, out: o.trim(), err: e.trim() })); });
const shell = async (...a) => (await adb('shell', ...a)).out;
const q = (s) => `'${String(s).replace(/'/g, `'\\''`)}'`;
const alive = (p) => { try { process.kill(p, 0); return true; } catch { return false; } }, PID = join(HOME, 'running.json');

/** 전용 폰을 만든다. 사용자의 가상 폰 목록(~/.android/avd)에는 넣지 않는다 */
function make() {
  const a = join(HOME, 'avd'), d = join(a, 'qa.avd'), img = image(), c = join(d, 'config.ini'); if (existsSync(c) && readFileSync(c, 'utf8').replace(/ /g, '').includes(`image.sysdir.1=${img}/`)) return;
  rmSync(d, { recursive: true, force: true }); mkdirSync(d, { recursive: true }); writeFileSync(join(a, 'qa.ini'), `avd.ini.encoding=UTF-8\npath=${d}\ntarget=${img.split('/')[1]}\n`);
  writeFileSync(c, `AvdId=qa\navd.ini.displayname=디자인 장치 QA\navd.ini.encoding=UTF-8\nabi.type=${img.split('/')[3]}\nhw.cpu.arch=${process.arch === 'arm64' ? 'arm64' : 'x86_64'}\nhw.cpu.ncore=4\nhw.ramSize=2048\nhw.lcd.width=1080\nhw.lcd.height=2400\nhw.lcd.density=420\nhw.gpu.enabled=yes\nhw.gpu.mode=host\nhw.keyboard=no\nhw.mainKeys=no\nhw.audioInput=no\nhw.camera.back=none\nhw.camera.front=none\ndisk.dataPartition.size=4G\nfastboot.forceColdBoot=no\nimage.sysdir.1=${img}/\ntag.id=${img.split('/')[2]}\nPlayStore.enabled=false\n`);
}
// 다듬기: 오류 창, 자판 숨김, 잠금, 폰이 화면을 넘기는 움직임을 끈다. 넘기는 동안의 자리가 한참 남아 있어 엉뚱한 곳을 눌렀다. 앱이 스스로 하는 움직임은 그대로다. 뒤로 가기는 손짓으로
const TIDY = ['settings put global window_animation_scale 0', 'settings put global transition_animation_scale 0', 'settings put global hide_error_dialogs 1', 'settings put secure show_ime_with_hard_keyboard 1', 'settings put global stay_on_while_plugged_in 7', 'settings put system screen_off_timeout 1800000', 'settings put global verifier_verify_adb_installs 0', 'locksettings set-disabled true', 'cmd overlay enable-exclusive --category com.android.internal.systemui.navbar.gestural', 'settings put secure location_mode 0', 'wm dismiss-keyguard'];
const CLEAN = `clean-${createHash('sha256').update(`ko-KR ${TIDY.join()}`).digest('hex').slice(0, 8)}`;   // 다듬는 법이 바뀌면 저장해 둔 상태도 새로 만든다
/** 폰을 켠다. 처음 한 번 다듬어 둔 상태를 저장해 두고 다음부터는 그 상태를 되살린다(몇 초). 그래서 돌릴 때마다 깨끗한 폰이다 */
async function boot() {
  let j; try { j = JSON.parse(readFileSync(PID, 'utf8')); } catch { /* 없음 */ }
  if (j && alive(j.by) && j.by !== process.pid && /node/.test(spawnSync('ps', ['-o', 'command=', '-p', String(j.by)], { encoding: 'utf8' }).stdout)) throw new Error('다른 폰 검사가 지금 돌고 있다. 끝난 뒤 다시 돌린다');
  mkdirSync(HOME, { recursive: true }); const claim = (emu) => writeFileSync(PID, JSON.stringify({ by: process.pid, emu })), snap = join(HOME, 'avd/qa.avd/snapshots', CLEAN, 'ram.bin');
  if ((await adb('get-state')).out === 'device' && j?.emu && alive(j.emu)) { claim(j.emu); return; }   // --keep 으로 켜 둔 우리 폰
  if ((await adb('get-state')).out === 'device') throw new Error(`${ID} 를 다른 가상 폰이 쓰고 있다. 그것을 끈 뒤 다시 돌린다`);   // 우리가 켠 것이 아니면 건드리지 않는다
  make();   // 켜져 있는 폰의 폴더를 건드리지 않도록 여기까지 와서 만든다
  const start = async (...x) => { const p = spawn(join(SDK, 'emulator/emulator'), ['-avd', 'qa', '-port', String(PORT), '-no-window', '-no-audio', '-no-boot-anim', '-no-metrics', '-no-snapshot-save', ...x], { env: env(), stdio: 'ignore', detached: true }); p.unref(); let gone = null; p.on('exit', (c) => { gone = c ?? 1; }); claim(p.pid);
    for (let i = 0; i < 360; i++) { if (gone !== null) throw new Error(`가상 폰이 켜지지 않았다(${gone})`); if (await shell('getprop', 'sys.boot_completed') === '1') return; await sleep(500); } throw new Error('가상 폰이 3분 안에 켜지지 않았다'); };
  if (existsSync(snap)) { await start('-snapshot', CLEAN); return; }
  await start('-no-snapshot-load', '-change-locale', 'ko-KR'); await sleep(4000); for (let i = 0, n = 0; i < 60 && n < 3; i++) { n = /^package:android$/m.test(await shell('pm', 'list', 'packages', 'android')) ? n + 1 : 0; await sleep(1000); }   // 언어를 바꾸면 폰이 속을 한 번 다시 켠다
  for (const s of TIDY) await adb('shell', s);
  for (let i = 0; i < 24; i++) { const l = +(await shell('cat', '/proc/loadavg')).split(' ')[0]; if (l < 3) break; await sleep(5000); }   // 첫 부팅 뒤의 뒷일이 끝난 뒤에 저장한다
  await adb('shell', 'input keyevent HOME'); await adb('emu', 'avd', 'snapshot', 'save', CLEAN);
}

export function phones(count, { until = Infinity } = {}) {   // 한 대만 띄운다. 모양은 아이폰 쪽과 같다
  return [(async () => {
    const runner = buildRunner(); await boot(); const dir = mkdtempSync(join(tmpdir(), 'dd-phone-')); let r = await adb('install', '-r', '-t', runner); if (r.status !== 0) throw new Error(`실행기를 깔지 못했다: ${r.err.slice(0, 160)}`);
    const am = spawn(join(SDK, 'platform-tools/adb'), ['-s', ID, 'shell', 'am', 'instrument', '-w', '--no-isolated-storage', 'designdevice.qa/.Runner'], { env: env() }); let said = '', dead = false; am.stdout.on('data', (x) => { said += x; }); am.stderr.on('data', (x) => { said += x; }); am.on('close', () => { dead = true; });
    const port = (await adb('forward', 'tcp:0', 'localabstract:design-device-qa')).out; let sock, buf = Buffer.alloc(0), wait = null;
    const link = () => new Promise((ok, no) => { const s = createConnection(+port, '127.0.0.1'); s.on('data', (x) => { buf = Buffer.concat([buf, x]); if (buf.length >= 4 && buf.length >= 4 + buf.readUInt32BE(0) && wait) { const n = buf.readUInt32BE(0), b = buf.subarray(4, 4 + n); buf = buf.subarray(4 + n); const w = wait; wait = null; w.ok(b); } }); s.on('error', no); s.on('close', () => { wait?.no(new Error('실행기와 끊어졌다')); wait = null; no(new Error('닫힘')); }); s.on('connect', () => { sock = s; ok(); }); });
    const raw = (cmd, ms = 20_000) => { ms = Math.min(ms, until - Date.now()); if (ms <= 0) throw new Error('정한 시간이 다 됐다'); return new Promise((ok, no) => { const t = setTimeout(() => { wait = null; no(new Error(`${cmd.do} 가 ${ms / 1000}초 안에 끝나지 않았다`)); }, ms); wait = { ok: (b) => { clearTimeout(t); ok(b); }, no: (e) => { clearTimeout(t); no(e); } }; const b = Buffer.from(JSON.stringify(cmd)), h = Buffer.alloc(4); h.writeUInt32BE(b.length); sock.write(Buffer.concat([h, b])); }); };
    let bundle = null, main = null, first = null, born = '';
    for (let i = 0; first === null; i++) { if (dead || i > 60) throw new Error(`실행기가 뜨지 않았다: ${said.trim().slice(0, 200)}`); try { await link(); first = JSON.parse(await raw({ do: 'tree', bundle: 'x' }, 5000)); } catch { sock?.destroy(); await sleep(250); } }
    const pid = () => shell('pidof', bundle);
    const send = async (cmd, ms) => {
      if (cmd.do === 'shot') { const b = await raw(cmd, ms); if (b[0] !== 0x89) throw new Error(b.toString().slice(0, 200)); writeFileSync(cmd.path, b); return {}; }
      const o = JSON.parse(await raw(['tree', 'cut'].includes(cmd.do) ? { ...cmd, bundle: bundle ?? 'x' } : cmd, ms)); if (o.error) throw new Error(o.error);
      if (cmd.do === 'tree' && !o.tree) { o.state = await pid() ? 3 : 1; }   // 1 꺼짐, 3 다른 앱이 앞에 있음. 아이폰 쪽과 같은 숫자
      return o;
    };
    return {
      os: 'android', id: ID, dir, send,
      pic: async () => { const b = await raw({ do: 'raw' }); if (b.length < 1000) throw new Error(b.toString().slice(0, 200)); const W = b.readUInt32BE(0), H = b.readUInt32BE(4), px = b.subarray(8); return { hash: createHash('sha1').update(px).digest('hex'), img: () => ({ W, H, at: (x, y) => { const k = (y * W + x) * 4; return [px[k], px[k + 1], px[k + 2]]; } }) }; },
      crashed: async () => (await pid()) !== born,   // 안드로이드는 앱이 꺼지면 앞 화면을 저절로 다시 띄우기도 한다. 그래서 번호가 바뀌었는지 본다
      ui: (k, v) => (k === 'appearance' ? adb('shell', 'cmd', 'uimode', 'night', v === 'dark' ? 'yes' : 'no') : adb('shell', 'settings', 'put', 'system', 'font_scale', v === 'large' ? '1.0' : '1.6')),
      back: () => send({ do: 'back' }),
      open: (url) => adb('shell', `am start -W -a android.intent.action.VIEW -d ${q(url)} ${q(bundle)}`),
      install: async (apk) => { ({ bundle, main } = appInfo(apk)); if (!main) throw new Error('.apk 에 처음 뜨는 화면이 없다'); let x; for (let i = 0; i < 4; i++) { x = await adb('install', '-r', '-t', apk); if (x.status === 0 || !/Broken pipe|find service|calling service/i.test(x.err + x.out)) break; await sleep(3000); } if (x.status !== 0) throw new Error(`앱을 깔지 못했다: ${(x.err + x.out).split('\n').find((l) => /INSTALL_|rror/.test(l)) ?? x.err.slice(0, 160)}`); await adb('shell', 'pm', 'clear', bundle); },   // 앞서 돌린 때의 자료가 남아 있으면 볼 때마다 다른 화면이 된다
      launch: async (_, args) => { const ex = args.map((a) => a.replace(/^-+/, '').split('=')).map(([k, v]) => (v === undefined ? `--ez ${q(k)} true` : `--es ${q(k)} ${q(v)}`)).join(' '); const x = await adb('shell', `am force-stop ${q(bundle)}; am start -W -n ${q(`${bundle}/${main}`)} ${ex}`); if (/Error/.test(x.out + x.err)) throw new Error(`앱을 띄우지 못했다: ${(x.out + x.err).slice(0, 160)}`); born = await pid(); },
      close: async (stay) => { try { const h = Buffer.from('{"do":"quit"}'), l = Buffer.alloc(4); l.writeUInt32BE(h.length); sock.write(Buffer.concat([l, h])); } catch { /* 이미 끊김 */ } await sleep(150); sock.destroy(); await adb('forward', '--remove', `tcp:${port}`); am.kill(); rmSync(dir, { recursive: true, force: true }); if (stay) { if (bundle) await adb('shell', 'am', 'force-stop', bundle); return; } await adb('emu', 'kill'); for (let i = 0; i < 40; i++) { let j; try { j = JSON.parse(readFileSync(PID, 'utf8')); } catch { break; } if (!alive(j.emu)) break; await sleep(250); } rmSync(PID, { force: true }); },
    };
  })()];
}
