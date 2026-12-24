#!/usr/bin/env node
// phone — 폰 앱을 가상 폰에 띄워 **돌아다니며 눌러 본다**. qa/walk.mjs 의 폰 앱 판이다(승인 #119 B, 2026-12-23).
//
// 왜: 폰 앱(React Native)을 웹으로 띄워 잰 검사가 여덟 화면 모두 "글자 20개, 문제없음" 이라고 했는데 눈으로 보니 글자가 단추에 가려 있었다.
// 폰 자판, 폰의 글자 크기 설정, 옆으로 밀어 뒤로 가기는 웹에 아예 없다. 그래서 앱 그대로를 가상 폰에서 본다.
// 아이폰(.app)은 애플의 시험 도구로, 안드로이드(.apk)는 안드로이드의 접근성 도구로 화면 나무를 얻는다. 무엇으로 만든 앱이든 띄울 수 있다.
// React Native 앱은 아직 실제로 돌려 보지 못했다. 누르는 상자가 다르게 보일 수 있어 "살펴볼 것" 이 더 나올 수 있다. 코드의 뜻은 qa/CHECKLIST.md
//
// ★ 안전.
//   - 가상 폰만 쓴다. QA 전용 폰을 따로 만들고 사용자가 쓰던 가상 폰은 건드리지 않는다
//   - **앱이 서버로 보내는 요청은 막지 못한다.** 그래서 저장, 제출, 삭제, 결제처럼 보이는 단추는 누르지 않고 목록으로 말한다.
//     시험 서버로 만든 앱에만 돌린다. 시험 자료라서 눌러도 되면 --allow-writes
//   - 글자를 입력하지 않는다
//
// 사용:
//   node qa/phone.mjs --app <가상 폰용 빌드.app 또는 .apk> [--target <레포>] [--ledger docs/qa-ledger.json] [--shots <폴더>] [--json]
//   --args "-x,-y" 앱에 넘길 인자 · --open <주소> 띄운 뒤 열 주소 · --max-screens 12 · --max-taps 60 · --seconds 240 앱이 뜬 뒤부터 센다. 넘으면 멈추고 못 본 것을 말한다
//   --phones 1 동시에 띄울 가상 폰 수(최대 3). 늘리면 켜지는 동안 맥이 느려진다
//   --keep 끝나도 가상 폰을 끄지 않는다(되풀이해 돌릴 때 빠르다)
// 종료 코드: 0 = 문제 없음 또는 미측정 · 1 = 고칠 것 있음 · 2 = 사용법
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { mergeLedger } from './_ledger.mjs';
import { decode, contrast, changed } from './phone/pixels.mjs';
import { T, mid, what, inside, SCROLL, flatten, tappables, sameScreen, sameShape, words, sigOf, titleOf, tabOn, apples, isTab, popup, findBack, still, apple, grown, tidy, isTabHome, droidAudit, CLOSE } from './phone/judge.mjs';

const argv = process.argv.slice(2), has = (n) => argv.includes(n), flag = (n, d) => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : d; };
const target = resolve(flag('--target', process.cwd()));
let conf = {}; try { conf = JSON.parse(readFileSync(join(target, 'design.config.json'), 'utf8')); } catch { /* 설정 없음 */ }
const q = conf.qa?.phone ?? {}, asJson = has('--json'), log = (...a) => { if (!asJson) console.log(...a); };
const appArg = flag('--app', q.app && resolve(target, q.app));
if (!appArg) { console.error('사용: node qa/phone.mjs --app <가상 폰용 빌드.app 또는 .apk> [--target <레포>] [--ledger docs/qa-ledger.json] [--shots <폴더>]\n  빌드가 없으면: Expo 는 npx expo run:ios, 그 밖에는 Xcode 에서 가상 폰용으로 만든 .app 을 준다. 안드로이드는 .apk 를 준다(.aab 는 안 된다)'); process.exit(2); }
const app = resolve(appArg);
const android = app.endsWith('.apk');
if (!existsSync(app) || !(android || app.replace(/\/$/, '').endsWith('.app'))) { console.error(`가상 폰용 .app 이나 .apk 가 아니다: ${app}`); process.exit(2); }
const { phones, ready, appInfo } = await import(android ? './phone/android.mjs' : './phone/ios.mjs');
const plist = (k) => spawnSync('plutil', ['-extract', k, 'raw', join(app, 'Info.plist')], { encoding: 'utf8' }).stdout.trim();
const args = (flag('--args') ?? '').split(',').filter(Boolean);
const only = flag('--only')?.split(','), want = (c) => !only || only.some((o) => c.startsWith(o));
const maxScreens = +flag('--max-screens', q.maxScreens ?? 12), maxTaps = +flag('--max-taps', q.maxTaps ?? 60);
const shots = flag('--shots') ? resolve(flag('--shots')) : null; if (shots) mkdirSync(shots, { recursive: true });
const unmeasured = (why) => { if (asJson) console.log(JSON.stringify({ measured: false, reason: why, findings: [] })); else console.error(`[qa-phone] **미측정**. ${why}. 통과가 아니다.`); process.exit(process.env.DESIGN_REQUIRE_PHONE === '1' ? 1 : 0); };
const no = ready(); if (no) unmeasured(no);
const bundle = android ? appInfo(app).bundle : plist('CFBundleIdentifier');

// ─── 돌아다니기 ────────────────────────────────────────────────────────────
const findings = [], notes = [], skipped = [], covered = new Set(), screens = [];
const add = (route, f) => { if (want(f.code)) findings.push({ route, ...f }); };
const saw = (route, ...c) => c.forEach((x) => want(x) && covered.add(`${x}|${route}`));
const RISK = new RegExp(q.skip ?? '삭제|지우기|탈퇴|해지|결제|구매|주문하기|송금|발송|(?<!내)보내기|전송|게시|발행|배포|로그아웃|초기화|전화|신고|전해요|전하기|전달하|알리기|인증 ?번호|delete|remove|pay|purchase|checkout|send|publish|log ?out|sign ?out|reset|call', 'i');
const WRITE = /저장|제출|등록|신청|예약하|예약 ?확정|동의하|수락|거절|승인|초대|올리기|가입|끝냄|되돌리기|체크|save|submit|confirm|apply|invite|accept|sign ?up/i;
const OUT = /apple|google|카카오|네이버|kakao|naver/i;
const risky = (n) => { const l = n.l ?? ''; return RISK.test(l) || (!has('--allow-writes') && (WRITE.test(l) || n.t === T.switch || n.t === T.toggle)) || OUT.test(l) && /로그인|계속|sign|continue|log/i.test(l); };
const t0 = Date.now(), limit = +flag('--seconds', q.seconds ?? 240); let up = 0; const left = () => limit - (up ? (Date.now() - up) / 1000 : 0);   // 가상 폰이 켜지는 시간은 세지 않는다
let taps = 0, more = 0, size = [402, 874];

const GONE = /Lost connection|not running|has crashed|kAXErrorServerNotFound|No matches found for Application/i;   // 앱이 꺼졌을 때 시험 도구가 하는 말
const trace = has('--trace') ? (w, ...a) => console.error(((Date.now() - t0) / 1000).toFixed(1).padStart(6), w.p.id.slice(0, 4), ...a) : () => {};
const sleep = (ms) => new Promise((k) => setTimeout(k, ms));
class Walker {
  constructor(p) { this.p = p; }
  async tree() {
    for (let i = 0; i < 4; i++) { let r; try { r = await this.p.send({ do: 'tree' }); } catch (e) { if (GONE.test(e.message)) return { dead: 1 }; throw e; } if (r.alert) { const b = r.alert.buttons, pick = b.find((x) => /허용 ?안|안 함|거부|don.t allow|취소|cancel|나중에|not now|no thanks|아니요|아니오|사용 ?안|괜찮/i.test(x.l)) ?? b.at(-1); if (!pick) { await sleep(300); continue; } this.asked = true; notes.push(`폰의 허락 창을 "${pick.l}" 으로 닫았다: ${r.alert.label.slice(0, 40)}`); await this.p.send({ do: 'press', x: pick.x, y: pick.y }); await sleep(500); continue; }
      if (!r.tree) return { dead: r.state }; const all = flatten(r.tree); if (android) { size = [...r.screen, { top: r.bars[0], bottom: r.bars[1] }]; all.android = true; all.dialog = r.dialog; } else if (r.tree.f[2]) size = [r.tree.f[2], r.tree.f[3]]; return tidy(all); } return { dead: -1 };
  }
  async rest() { let a = await this.tree(); for (let i = 0; i < (android ? 12 : 6) && !a.dead; i++) { if (android) await sleep(140); const b = await this.tree(); if (b.dead || sigOf(a) === sigOf(b)) return b; a = b; } return a; }   // 움직임이 멎을 때까지
  async start() { await this.p.launch(bundle, args); if (flag('--open')) { await this.p.open(flag('--open')); await new Promise((k) => setTimeout(k, 1500)); } for (let i = 0; i < 60; i++) { const a = await this.tree(); if (a.dead ? !android : tappables(a, size).length || words(a).size) break; await sleep(250); }   // 첫 그림이 나올 때까지
    await this.calm(); return this.rest(); }
  async roll(dir, all) { const s = all.filter((n) => n.t === T.scroll && !n.hid && n.f[3] > size[1] * 0.3).sort((a, b) => b.f[2] * b.f[3] - a.f[2] * a.f[3])[0]; if (!s) return null; const x = s.f[0] + s.f[2] / 2, a = s.f[1] + s.f[3] * 0.75, b = s.f[1] + s.f[3] * 0.25;
    await this.p.send({ do: 'drag', x, y: dir > 0 ? a : b, x2: x, y2: dir > 0 ? b : a }); await sleep(200); const now = await this.rest(); return now.dead || sigOf(now) === sigOf(all) ? null : now; }   // 더 굴러가지 않으면 null
  async top(all) { for (let i = 0; i < 10; i++) { const a = await this.roll(-1, all); if (!a) break; all = a; } return all; }
  /** 안드로이드: 맨 위부터 굴려 가며 찾는다 */
  async seek(s, all) { let n = this.find(all, s); if (n || !android || all.dead) return [n, all]; all = await this.top(all); for (let i = 0; i < 8; i++) { n = this.find(all, s); if (n) return [n, all]; const a = await this.roll(1, all); if (!a) break; all = a; } return [undefined, all]; }
  async reach(n, all) {   // 화면 밖이면 굴려서 데려온다
    if (android) { const [x, y] = mid(n), over = tappables(all, size).find((b) => (b.k >= n.end || b.end <= n.k) && !inside(b, ...SCROLL) && x > b.f[0] && x < b.f[0] + b.f[2] && y > b.f[1] && y < b.f[1] + b.f[3]);   // 떠 있는 막대 밑에 깔렸으면 조금 올린다
      if (!over || !inside(n, ...SCROLL)) return n; await this.p.send({ do: 'drag', x: size[0] / 2, y: size[1] * 0.6, x2: size[0] / 2, y2: size[1] * 0.6 - 160 }); all = await this.rest(); return all.dead ? null : this.find(all, this.step(n)) ?? null; }
    for (let i = 0; i < 5; i++) { const [, y] = mid(n); if (y > 60 && y < size[1] - 40 || !inside(n, ...SCROLL)) return n; const d = Math.max(-420, Math.min(420, y - size[1] * 0.5)); await this.p.send({ do: 'drag', x: size[0] / 2, y: size[1] / 2 + d / 2, x2: size[0] / 2, y2: size[1] / 2 - d / 2 }); all = await this.rest(); if (all.dead) return null; const again = this.find(all, this.step(n)); if (!again) return null; n = again; }
    return null;
  }
  step(n) { return { t: n.t, l: n.l ?? '', i: n.l ? '' : n.i ?? '', nth: n.nth ?? 0 }; }   // 내부 이름(i)은 켤 때마다 달라지기도 해서 보이는 이름이 없을 때만 쓴다
  find(all, s) { return all.dead ? undefined : tappables(all, size).filter((n) => n.t === s.t && (n.l ?? '') === s.l && (n.l || (n.i ?? '') === s.i))[s.nth]; }
  async tap(n) { const [x, y] = mid(n); this.asked = false; try { await this.p.send({ do: 'tap', x, y }); } catch (e) { if (GONE.test(e.message)) return { dead: 1 }; throw e; } await sleep(android ? 420 : 260); const all = await this.rest(); return android && await this.p.crashed() ? { dead: 1 } : all; }
  async replay(path) { trace(this, '다시 켬', path.length); let all = await this.start(); for (const s of path) { if (all.dead) return all; let n; [n, all] = await this.seek(s, all); if (n) n = await this.reach(n, all); if (!n) return { dead: 'path' }; all = await this.tap(n); } return all; }
  async pic() { if (this.p.pic) return this.p.pic(); const f = join(this.p.dir, 'h.png'); await this.p.send({ do: 'shot', path: f }); const buf = readFileSync(f); return { img: () => decode(buf), hash: createHash('sha1').update(buf).digest('hex') }; }
  async calm() { let a = await this.pic(); for (let i = 0; i < (this.busy ? 2 : android ? 6 : 12); i++) { await sleep(120); const b = await this.pic(); if (a.hash === b.hash) { this.busy = false; return b; } a = b; } this.busy = true; return a; }   // 늘 움직이는 화면이면 다음부터는 짧게 본다. 색이 바뀌는 중(어두운 화면으로 넘어가는 동안)에 재지 않는다
  async shot(name) { if (shots) await this.p.send({ do: 'shot', path: join(shots, `${name.replace(/[^\w가-힣]+/g, '_')}.png`) }); }
}

async function look(w, all, route, path, under) {   // 가만히 두고 재는 것: 밝은 화면, 어두운 화면, 큰 글자
  await w.shot(route); still(all, size).filter((f) => !under?.has(f.at)).forEach((f) => add(route, f)); saw(route, 'PHIT1', 'PHIT2', 'PCOV1');
  if (!android && popup(all, size)) return all;   // 작은 메뉴는 색과 큰 글자를 폰이 맡는다
  const audit = async () => { const pic = (await w.calm()).img(), scale = pic.W / size[0], got = android ? droidAudit(await w.rest(), size, (await w.p.send({ do: 'cut' })).found) : apple((await w.p.send({ do: 'audit' })).found, size);
    return got.filter((f) => !under?.has(f.at)).flatMap((f) => { if (f.code !== 'PCON1') return [f]; const c = contrast(pic, f.box, scale); return c === null || c >= 4.5 ? [] : [{ ...f, sev: c < 3 || f.box[3] < 26 ? 'fail' : 'warn', msg: `글자와 바탕의 대비가 ${c.toFixed(1)}:1 이다(4.5:1 필요, 큰 글자는 3:1)` }]; }); };
  try { if (['PCON1', 'PNAME1', 'PTXT1'].some(want)) { (await audit()).forEach((f) => add(route, f)); saw(route, 'PCON1', 'PNAME1', 'PTXT1'); }
    if (!has('--fast') && want('PDARK1')) { await w.p.ui('appearance', 'dark'); await sleep(android ? 700 : 200); await w.calm(); if (android) { let b = await w.rest(); if (b.dead || !sameScreen(all, b)) b = await w.replay(path); if (b.dead || !sameScreen(all, b)) throw new Error('어두운 화면으로 바꾸면 이 화면이 닫힌다'); } await w.shot(`${route}-어두움`); (await audit()).filter((f) => f.code === 'PCON1').forEach((f) => add(route, { ...f, code: 'PDARK1', msg: `어두운 화면: ${f.msg}` })); saw(route, 'PDARK1'); }
  } catch (e) { notes.push(`${route} 글자색과 이름 검사가 끝나지 않았다(미측정): ${String(e.message).slice(0, 60)}`); } finally { if (!has('--fast')) { await w.p.ui('appearance', 'light'); await sleep(200); } }
  if (!has('--fast') && (want('PBIG1') || want('PBIG2'))) { await w.p.ui('content_size', 'accessibility-large'); let b = await w.rest(); await sleep(250); await w.calm(); b = await w.rest(); if (android && (b.dead || !sameScreen(all, b))) b = await w.replay(path); await w.shot(`${route}-큰글자`); await w.p.ui('content_size', 'large');   // 안드로이드 앱은 글자 크기가 바뀌면 처음부터 다시 뜨기도 한다
    if (!b.dead && sameScreen(all, b)) { const g = grown(b, all, size), stay = g.filter((f) => f.code === 'PBIG2'); g.filter((f) => f.code !== 'PBIG2').forEach((f) => add(route, f)); if (stay.length) unsure.push({ route, path, base: all, stay }); saw(route, 'PBIG1', 'PBIG2'); } else notes.push(`${route} 를 큰 글자로 보지 못했다(미측정)`); }
  await w.calm(); const end = await w.rest(); return android && (end.dead || !sameScreen(all, end)) ? w.replay(path) : end;
}
const gone = [];
const unsure = [];   // 켜 둔 채 설정을 바꿔도 안 커진 글자. 앱을 다시 켜면 커지는 앱도 있어 마지막에 다시 켜서 확인한다

/** share 가 있으면 첫 화면의 단추를 폰들이 나눠 누른다 */
async function explore(w, all, path, name, share, trail = [], by = Infinity) {   // by: 이 갈래에 쓸 수 있는 때까지. 한 갈래만 파고들다 큰 화면을 못 보는 일을 막는다
  // 창이 떠도 나무에는 뒤 화면이 그대로 남는다. 앞 화면과 같은 자리에 같은 이름으로 있는 것은 이 화면의 것이 아니다
  const stay = trail.length ? new Set(trail.flat().map((n) => `${n.t}|${n.l ?? ''}|${n.f.map(Math.round)}`)) : null, under = stay && new Set(all.filter((n) => stay.has(`${n.t}|${n.l ?? ''}|${n.f.map(Math.round)}`)).map(what));
  const route = `/${name}`; if (!share || share.first) { if (share) share.first = false; screens.push({ route, path, base: all }); all = await look(w, all, route, path, under); if (all.dead) return all; }
  if (!share || !share.keyed) { if (share) share.keyed = true; all = await keyboard(w, all, route, path); if (all.dead) return all; }
  const count = {}, list = tappables(all, size).map((n) => { const k = `${n.t}|${n.l || n.i || ''}`; n.nth = count[k] = (count[k] ?? -1) + 1; return n; });
  if (android && !(share?.keyed > 1)) {   // 굴려야 나오는 것도 재고, 누를 것에 더한다
    let a = all, i = 0; for (; i < 8; i++) { const b = await w.roll(1, a); if (!b) break; a = b; still(a, size).forEach((f) => add(route, f)); const c = {}; for (const n of tappables(a, size)) { const k = `${n.t}|${n.l || n.i || ''}`; n.nth = c[k] = (c[k] ?? -1) + 1; if (n.l && !(k in count)) { count[k] = 0; if (n.nth === 0) list.push(n); } } }
    if (i) all = await w.top(a); if (i === 8) notes.push(`${route} 가 길어서 아래쪽은 다 보지 못했다`); if (all.dead) return all;
  }
  const back = path.length ? findBack(all, size, null) : null, todo = [], kind = {};
  for (const n of list) { if (back && n.k === back.k || stay?.has(`${n.t}|${n.l ?? ''}|${n.f.map(Math.round)}`)) continue; const cls = `${n.t}|${Math.round(n.f[2])}|${Math.round(n.f[3])}|${n.up?.t}`;   // 똑같이 생긴 줄은 앞의 것 몇 개만
    kind[cls] = (kind[cls] ?? 0) + 1; if (risky(n)) { if (!share || !share.left) skipped.push({ route, at: what(n) }); continue; } if (kind[cls] > 8) { if (!share || !share.left) more++; continue; } todo.push([w.step(n), n]); }
  const tabs = todo.filter(([, n]) => isTab(n, list, size[1])); todo.splice(0, todo.length, ...tabs, ...todo.filter((x) => !tabs.includes(x)));   // 아래 탭부터. 시간이 모자라도 큰 화면은 다 본다
  trace(w, name, '누를 것', todo.map(([, n]) => what(n)).join(', '));
  if (share) { share.left ??= todo.map(([s]) => JSON.stringify(s)); }
  const alike = {}; let same = 0, nth = 0;
  for (const [s, was] of todo) {
    nth++; const cls = `${was.t}|${Math.round(was.f[2])}|${Math.round(was.f[3])}`, fam = alike[cls] ??= { last: null, run: 1 }; if (fam.run >= 3) { same++; if (share) { const i = share.left.indexOf(JSON.stringify(s)); if (i >= 0) share.left.splice(i, 1); } continue; }
    trace(w, '차례', what(was), share?.left?.length); if (share) { const i = share.left.indexOf(JSON.stringify(s)); if (i < 0) continue; share.left.splice(i, 1); }
    if (taps >= maxTaps || left() < 0 || Date.now() > by) { more++; continue; }
    let n; [n, all] = await w.seek(s, all);
    if (!n) {   // 앞에서 누른 것이 늦게 다른 앱을 열었거나 화면을 바꿨다. 남은 단추를 못 본 채 넘어가지 않게 처음부터 다시 온다
      await w.calm(); all = await w.rest(); if (all.dead > 1) notes.push(`${route} 에서 누른 것 하나가 다른 앱을 연다`); if (all.dead || !(n = w.find(all, s))) { all = await w.replay(path); if (all.dead) return all; [n, all] = await w.seek(s, all); } if (!n) { trace(w, name, '사라짐', what(was)); gone.push(`${route} ${what(was)}`); continue; } }
    n = await w.reach(n, all); if (!n) { trace(w, name, '닿지 못함', what(was)); more++; continue; }
    all = await w.rest(); n = w.find(all, s); if (!n) { gone.push(`${route} ${what(was)}`); continue; }
    const before = sigOf(all), pic = await w.calm(), tab = isTab(n, tappables(all, size), size[1]), sel = n.on; taps++;
    trace(w, name, '누름', what(n)); let next = await w.tap(n); if (!next.dead && sigOf(next) !== before && titleOf(next) !== titleOf(all) && sameScreen(all, next)) { await sleep(600); next = await w.rest(); }   // 넘어가는 동안에는 앞 화면과 새 화면이 함께 있다
    trace(w, '  결과', next.dead ?? titleOf(next), next.dead ? '' : `같은 화면 ${sameScreen(all, next)}`);
    if (next.dead) {
      if (next.dead === 1 || next.dead === -1) { add(route, { code: 'PCRASH1', sev: 'fail', at: what(was), msg: '누르면 앱이 꺼진다' }); } else notes.push(`${route} ${what(was)} 을 누르면 다른 앱으로 나간다`);
      all = await w.replay(path); if (all.dead) return all; continue;
    }
    saw(route, 'PDEAD1', 'PCRASH1');
    if (sigOf(next) === before) {   // 나무가 그대로다. 그림도 그대로인지 1.5초쯤 본다. 누른 단추가 잠깐 흐려지는 것은 반응이 아니다
      let moved = !!sel || tab || w.asked, late = next; const base = pic.img(), k = base.W / size[0], [x, y, wd, ht] = n.f;
      for (let i = 0; !moved && i < 5; i++) { const now = await w.pic(); if (now.hash !== pic.hash) { const { box } = changed(base, now.img()); if (box && (box[0] < (x - 14) * k || box[1] < (y - 14) * k || box[2] > (x + wd + 14) * k || box[3] > (y + ht + 14) * k)) moved = true; else if (box && i === 4) moved = true; } if (!moved) { await sleep(220); late = await w.tree(); if (late.dead || sigOf(late) !== before) moved = true; } }
      if (late.dead) { add(route, { code: 'PCRASH1', sev: 'fail', at: what(was), msg: '누르면 앱이 꺼진다' }); all = await w.replay(path); if (all.dead) return all; continue; }
      if (!moved) add(route, { code: 'PDEAD1', sev: was.maybe ? 'warn' : 'fail', at: what(was), msg: was.maybe ? '이름 붙은 덩어리인데 눌러도 아무 일이 없다. 누르는 것이 아니면 괜찮다' : '눌러도 아무 일도 일어나지 않는다' });
      if (sigOf(late) === before || sameScreen(all, late)) { all = late; continue; } all = await w.replay(path); if (all.dead) return all; notes.push(`${route} ${what(was)} 은 늦게 다른 화면을 연다. 그 화면은 보지 않았다`); continue;
    }
    if (sameScreen(all, next)) { all = next; continue; }
    fam.run = fam.last && sameShape(fam.last, next) ? fam.run + 1 : 1; fam.last = next;   // 같은 꼴의 단추 셋이 잇달아 같은 꼴의 화면을 열면 나머지는 갈음한다
    // 새 화면. 돌아갈 길 셋을 본다: 단추가 있나, 옆으로 밀면 돌아오나, 단추가 온 곳으로 데려가나
    const here = `${name} > ${titleOf(next) === titleOf(all) ? (s.l || '이름 없는 단추').slice(0, 20) : titleOf(next)}`, r2 = `/${here}`, known = screens.some((x) => sameScreen(x.base, next));
    const came = trail.find((x) => sameScreen(x, next)); if (came) { all = await w.replay(path); if (all.dead) return all; continue; }   // 메뉴에서 고르면 메뉴가 닫히고 앞 화면이 나오는 것
    if (apples(next)) { notes.push(`${route} ${what(was)} 은 애플이 띄우는 화면을 연다. 그 화면은 재지 않았다`); all = await w.replay(path); if (all.dead) return all; continue; }
    all.hadBack = !!back; const menu = android ? !!next.dialog : popup(next, size); const b = tab ? null : findBack(next, size, all);
    if (!tab && !menu && !isTabHome(next) && !(tabOn(next) && tabOn(next) !== tabOn(all))) { if (!b) add(r2, { code: 'PNAV1', sev: next.some((n) => n.t === T.tab) ? 'warn' : 'fail', at: '화면 전체', msg: `뒤로 가기 단추가 없다. ${what(was)} 으로 들어온 화면이다` }); saw(r2, 'PNAV1'); }
    if (!known && screens.length < maxScreens && path.length < 4 && left() > 0) await explore(w, next, [...path, s], here, null, [...trail, all], Math.min(by, Date.now() + Math.max(30, Math.min(left(), (by - Date.now()) / 1000) * 2 / (todo.length - nth + 1)) * 1000)); else if (!known) notes.push(`${r2} 는 상한 때문에 안을 보지 않았다`);
    const cur = await w.rest(), home = (x) => !x.dead && sameScreen(all, x); let now = cur;
    if (menu && !now.dead && !home(now)) { if (android) await w.p.back(); else await w.p.send({ do: 'tap', x: size[0] / 2, y: size[1] - 90 }); if (android) await sleep(300); now = await w.rest(); if (now.dead) { now = await w.replay(path); if (now.dead) return now; } if (!home(now)) { if (android ? now.dialog : popup(now, size)) add(route, { code: 'PNAV1', sev: 'fail', at: what(was), msg: `누르면 뜨는 창을 닫을 길이 없다. ${android ? '폰의 뒤로 가기를' : '바깥을'} 눌러도 그대로다` }); now = await w.replay(path); if (now.dead) return now; } all = now; continue; }
    if (tab) { const first = now.dead ? null : tappables(now, size).find((x) => isTab(x, tappables(now, size), size[1])); if (first) { const x = await w.tap(first); if (home(x)) { all = x; continue; } }
      now = await w.replay(path); if (now.dead) return now; all = now; continue; }
    if (android && !now.dead && !home(now) && want('PNAV2')) {   // 안드로이드에서는 폰의 뒤로 가기가 가장 많이 쓰는 길이다
      await w.p.back(); await sleep(350); now = await w.rest(); saw(r2, 'PNAV2');
      const up = !now.dead && !home(now) && trail.some((x) => sameScreen(x, now)); if (!home(now)) add(r2, { code: 'PNAV2', sev: up ? 'warn' : 'fail', at: '화면 전체', msg: now.dead ? '폰의 뒤로 가기를 누르면 앱이 나가진다' : sameScreen(cur, now) ? '폰의 뒤로 가기를 눌러도 그대로다' : up ? `폰의 뒤로 가기를 누르면 앞 단계를 건너뛰고 "${titleOf(now)}" 까지 나간다. 하던 것이 사라질 수 있다` : `폰의 뒤로 가기를 누르면 온 화면이 아니라 "${titleOf(now)}" 로 간다` });
      if (now.dead) now = await w.replay(path); if (now.dead) return now; if (home(now) && b) { const [again, a] = await w.seek(s, now); now = again ? await w.tap(again) : a; }
    } else if (!now.dead && !home(now) && b && !CLOSE.test(b.l ?? '') && want('PNAV2')) {
      await w.p.send({ do: 'drag', x: 1, y: size[1] * 0.45, x2: size[0] * 0.9, y2: size[1] * 0.45 }); now = await w.rest(); saw(r2, 'PNAV2');
      if (home(now)) { const again = w.find(now, s); if (again) now = await w.tap(again); } else add(r2, { code: 'PNAV2', sev: 'warn', at: '화면 전체', msg: '화면 왼쪽 끝에서 밀어도 뒤로 가지 않는다' });
    }
    if (!now.dead && !home(now)) { const bb = findBack(now, size, all); if (bb) { trace(w, '뒤로 누름', what(bb), bb.f.join(), titleOf(now)); now = await w.tap(bb); trace(w, '  결과', now.dead ?? titleOf(now)); if (android && !now.dead && !home(now)) { await sleep(600); now = await w.rest(); } saw(r2, 'PNAV3'); if (!now.dead && !home(now) && !((popup(all, size) || CLOSE.test(bb.l ?? '')) && trail.some((x) => sameScreen(x, now))) && !(bb.l ?? '').startsWith(titleOf(now))) add(r2, { code: 'PNAV3', sev: trail.some((x) => sameScreen(x, now)) ? 'warn' : 'fail', at: what(bb), msg: `누르면 온 화면(${name})이 아니라 "${titleOf(now)}" 로 간다` }); } }
    if (now.dead || !home(now)) { now = await w.replay(path); if (now.dead) { notes.push(`${route} 로 되돌아가지 못해 남은 단추를 누르지 못했다`); return now; } }
    all = now;
  }
  if (same) notes.push(`${route} 에서 같은 꼴의 단추 ${same}개는 앞의 셋으로 갈음했다`);
  return all;
}
async function keyboard(w, all, route, path) {
  if (!want('PKEY1') && !want('PKEY2')) return all;
  const isField = (n) => [T.field, T.secure, T.view, T.search].includes(n.t) && !n.off; let any = false;
  for (const f0 of all.filter(isField).slice(0, 3)) {
    let f = all.filter(isField).find((n) => n.p === f0.p && n.l === f0.l && n.i === f0.i); if (!f || mid(f)[1] > size[1]) continue;
    const before = tappables(all, size).filter((n) => !inside(n, T.nav, T.tab) && mid(n)[1] < size[1]), [x, y] = mid(f); await w.p.send({ do: 'tap', x, y }); if (android) for (let i = 0; i < 8; i++) { await sleep(250); const a = await w.tree(); if (a.dead || a.some((n) => n.t === T.keyboard)) { await sleep(500); break; } } const open = await w.rest(); if (open.dead) return w.replay(path);
    const kb = open.find((n) => n.t === T.keyboard); if (!kb) { notes.push(`${route} ${what(f)} 을 눌러도 폰 자판이 뜨지 않았다(재지 못함)`); continue; }
    any = true; const top = open.some((n) => n.t === T.button && !inside(n, T.keyboard) && Math.abs(n.f[1] + n.f[3] - kb.f[1]) < 2 && !before.some((o) => o.l === n.l)) ? kb.f[1] - 44 : kb.f[1];
    const nf = open.filter(isField).find((n) => n.p === f.p && n.l === f.l && n.i === f.i); await w.shot(`${route}-자판`);
    if (nf && mid(nf)[1] > top) add(route, { code: 'PKEY1', sev: 'fail', at: what(f), msg: '폰 자판이 올라오면 입력칸이 가려져 무엇을 적는지 보이지 않는다' });
    const cov = before.filter((b) => { const n = open.find((o) => o.l === b.l && o.t === b.t && !inside(o, T.keyboard)); return n && mid(n)[1] > top && !inside(n, ...SCROLL); });
    // 닫는 길: 화면의 빈 곳을 누른다, 아니면 자판의 줄바꿈 키
    if (android) { await w.p.back(); await sleep(400); } else await w.p.send({ do: 'tap', x: size[0] / 2, y: 100 }); let shut = await w.rest(); if (!android && !shut.dead && shut.some((n) => n.t === T.keyboard)) { const key = shut.find((n) => inside(n, T.keyboard) && n.t === T.button && /return|완료|검색|이동|다음|go|done|search|next/i.test(n.l ?? '') && !/keyboard/i.test(n.l)); if (key && f.t !== T.view) shut = await w.tap(key); }
    const stuck = !shut.dead && shut.some((n) => n.t === T.keyboard);
    for (const c of cov) add(route, { code: 'PKEY2', sev: stuck ? 'fail' : 'warn', at: what(c), msg: stuck ? '폰 자판이 이 단추를 가리고, 자판을 닫을 길이 없다' : '폰 자판이 이 단추를 가린다. 자판을 먼저 닫아야 누를 수 있다' });
    all = stuck || shut.dead ? await w.replay(path) : shut; if (all.dead || !all.length) return all;
  }
  if (any) saw(route, 'PKEY1', 'PKEY2'); return all;
}

// ─── 돌린다 ────────────────────────────────────────────────────────────────
const used = []; let crashedAt = null;
log(`[qa-phone] ${bundle} 을 가상 폰에 띄운다. 이 검사는 앱이 서버로 보내는 요청을 막지 못한다. 저장과 삭제로 보이는 단추는 누르지 않는다. 가상 폰이 꺼져 있었으면 켜지는 1분쯤은 맥이 바쁘다`);
try {
  // 기본은 한 대다. 가상 폰은 켜질 때마다 배경화면과 위젯 같은 기본 프로그램을 1분쯤 돌려 CPU 를 다 쓴다. 세 대를 한꺼번에 켰더니 맥 전체가 느려졌다(2026-12-24)
  const count = Math.max(1, Math.min(3, +flag('--phones', q.phones ?? 1)));
  const share = { first: true }, walkers = phones(count, { until: Date.now() + (limit + 240) * 1000 }).map(async (made, i) => {
    const p = await made; used.push(p); await p.install(app); const w = new Walker(p), all = await w.start(); if (all.dead) throw new Error('앱이 뜨지 않는다'); up ||= Date.now();
    await explore(w, all, [], titleOf(all), share);
    for (let u; (u = unsure.shift());) { await p.ui('content_size', 'accessibility-large'); const b = await w.replay(u.path); if (b.dead) notes.push(`${u.route} 를 큰 글자로 다시 켜 보지 못했다(미측정)`); else { const g = grown(b, u.base, size).filter((f) => u.stay.some((s) => s.at === f.at) || f.code === 'PBIG1'); g.forEach((f) => add(u.route, f)); } await p.ui('content_size', 'large'); }
    return i;
  });
  const rs = await Promise.allSettled(walkers), bad = rs.filter((r) => r.status === 'rejected'); if (bad.length === rs.length) crashedAt = bad[0].reason; else bad.forEach((r) => notes.push(`가상 폰 한 대가 도중에 멈췄다. 그 폰이 맡은 단추는 보지 못했다: ${String(r.reason.message).slice(0, 90)}`));
} catch (e) { crashedAt = e; } finally { await Promise.all(used.map((p) => p.close(has('--keep')).catch(() => {}))); }
if (crashedAt && !screens.length) unmeasured(String(crashedAt.message ?? crashedAt).slice(0, 200));
if (gone.length) notes.push(`다시 찾지 못해 누르지 못한 것 ${gone.length}개: ${gone.slice(0, 4).join(', ')}`);
if (crashedAt) notes.push(`도중에 멈췄다. 남은 것은 재지 못했다: ${String(crashedAt.message).slice(0, 100)}`);

// 밝은 화면에서 이미 나온 대비 문제는 어두운 화면에서 되풀이하지 않는다
const lit = new Set(findings.filter((f) => f.code === 'PCON1').map((f) => `${f.route}|${f.at}`));
const map = new Map(); for (const f of findings) { if (f.code === 'PDARK1' && lit.has(`${f.route}|${f.at}`)) continue; const key = `${f.code}|${f.route}|${f.at.replace(/\d+/g, '#')}`; if (!map.has(key)) map.set(key, { ...f, key }); else if (f.sev === 'fail') map.get(key).sev = 'fail'; }
for (const c of ['PNAV2']) { const by = new Map(); for (const [k, f] of map) if (f.code === c && f.msg.includes('앞 단계')) { if (by.has(f.msg)) { by.get(f.msg).n++; map.delete(k); } else by.set(f.msg, Object.assign(f, { n: 1 })); } for (const f of by.values()) if (f.n > 1) f.msg += ` (이런 화면 ${f.n}곳)`; }
const list = [...map.values()].sort((a, b) => (a.sev === b.sev ? a.code.localeCompare(b.code) : a.sev === 'fail' ? -1 : 1));
const ledger = flag('--ledger') ? mergeLedger(resolve(flag('--ledger')), list, covered) : null, ok = new Set(ledger?.accepted.map((x) => x.key) ?? []), show = list.filter((f) => !ok.has(f.key));
const fails = show.filter((f) => f.sev === 'fail'), warns = show.filter((f) => f.sev !== 'fail'), seconds = Math.round((Date.now() - t0) / 1000);
if (screens.length === 1 && taps < 3) notes.push('화면 하나만 봤다. 로그인 화면에서 멈춘 것일 수 있다. 통과로 보고하지 않는다');
const res = { measured: true, app: bundle, screens: screens.map((s) => s.route), taps, seconds, findings: show, notClicked: [...new Map(skipped.map((s) => [s.route + s.at, s])).values()], clicksLeft: more, notes: [...new Set(notes)], ledger };
if (flag('--out')) { mkdirSync(dirname(resolve(flag('--out'))), { recursive: true }); writeFileSync(resolve(flag('--out')), JSON.stringify(res, null, 2)); }
if (asJson) await new Promise((r) => process.stdout.write(`${JSON.stringify(res, null, 2)}\n`, r));
else {
  for (const f of [...fails, ...warns]) log(`\n${f.sev === 'fail' ? '❌' : '⚠️'} ${f.code}  ${f.msg}\n     ${f.route}   ${f.at}`);
  if (ledger) log(`\n지난 문제 다시 보기: 고쳐짐 ${ledger.fixed.length} · 그대로 ${ledger.still.length} · 다시 나타남 ${ledger.back.length} · 새로 나옴 ${ledger.fresh.length} · 이번에 못 본 것 ${ledger.unseen.length} · 손으로 볼 것 ${ledger.hand.length} (${relative(process.cwd(), resolve(flag('--ledger')))})`);
  if (skipped.length) log(`\n누르지 않은 것 ${new Set(skipped.map((s) => s.route + s.at)).size}개(자료가 바뀔 수 있어서): ${[...new Set(skipped.map((s) => s.at))].slice(0, 10).join(', ')}`);
  for (const n of res.notes) log(`알림: ${n}`);
  log(`\n화면 ${screens.length}개, 누른 것 ${taps}개, ${seconds}초. 고칠 것 ${fails.length}건, 살펴볼 것 ${warns.length}건.${more ? ` **다 보지 못했다.** 시간이나 상한 때문에 누르지 못한 것이 ${more}개 있다(--seconds, --max-taps 를 늘린다).` : ''}${shots ? ` 스크린숏 ${shots}` : ''}`);
  log('실패했을 때, 불러오는 동안, 진짜 폰에서만 나는 문제는 qa/sheet.mjs new <파일> --phone 점검표로 손으로 본다.');
}
process.exitCode = fails.length ? 1 : 0;
