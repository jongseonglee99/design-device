// 시안(prototypes/ 안의 HTML)에 실제 기능이 붙는지 알아본다. 훅 둘(proto-guard, design-stop)이 같은 판정을 쓴다.
//
// 왜 (2026-12-30, D-31): 한 제품에서 고른 시안을 제품 코드로 옮기지 않고 그 파일에 로그인과 저장을 계속 붙였다.
// 한 파일이 한 달 만에 두 배로 불었고 화면 코드를 다시 짜게 됐다. 기능을 붙이는 세션은 장치 명령을 부르지 않으므로
// 절차 문서로는 막을 수 없다(사용자: "기능을 붙일 때 애초에 우리 장치를 참고하지 않을 가능성이 커").
//
// 신호는 줄 수가 아니라 **서버와 이어지는 코드**다. 시안 197개를 재니 이것이 든 것은 모두 실제로 서버와 이어진 파일이었고 잘못 잡은 것은 없었다.
// 줄 수는 쓰지 않는다. 기능 없는 시안도 3,418줄까지 갔다.

import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { spawnSync } from 'node:child_process';

const strip = (s) => s.replace(/<!--[\s\S]*?-->/g, '').replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"`\\])\/\/[^\n]*/g, '$1');

/** 서버와 이어지는 곳의 수. 제 폴더의 그림이나 자료 파일을 읽는 것(`fetch('data.json')`, `fetch(it.file)`)은 세지 않는다. */
export function connections(text) {
  const s = strip(text ?? '');
  let n = 0;
  for (const m of s.matchAll(/(?<![\w$])fetch\s*\(/g)) {
    // 이 부름의 괄호 안만 본다. 다음 부름의 옵션을 이 부름의 것으로 읽지 않는다
    let i = m.index + m[0].length, depth = 1; const from = i;
    for (; i < s.length && depth && i - from < 1200; i++) { if (s[i] === '(') depth++; else if (s[i] === ')') depth--; }
    const call = s.slice(from, i);
    const url = call.split(',')[0];
    if (/method\s*:\s*['"`](POST|PUT|PATCH|DELETE)/i.test(call) || /credentials\s*:|authorization/i.test(call)
      || /(^|[^a-zA-Z])(api|API)(?![a-z])|AUTH_|\/(auth|login|graphql|rest|rpc)\b/.test(url)) n++;
  }
  n += (s.match(/(?<![\w$])new\s+(XMLHttpRequest|WebSocket|EventSource)\b|\.sendBeacon\s*\(|(?<![\w$.])axios(\.\w+)?\s*\(/g) ?? []).length;
  if (/supabase|firebase/i.test(s)) n += (s.match(/(?<![\w$])(createClient|initializeApp)\s*\(/g) ?? []).length;
  return n;
}

/** 시안 파일인가. 장치의 산출물 자리는 `prototypes/` 하나다. 보드(board.*)는 의견을 받는 장치의 화면이라 뺀다. */
export const isProto = (p) => /(^|\/)prototypes\/(?!.*node_modules)/.test(p) && /\.(html?|m?js)$/i.test(p) && !/\/board\.[^/]*$/.test(p);

/** 사용자가 이미 정했나. 파일에 적어 두면 파일이 다른 레포로 옮겨져도 따라간다. 까닭이 없으면 듣지 않는다(D-21 과 같다). */
export function decided(text) {
  const m = /design-device:\s*html-(product|demo)[ \t]+([^\n]*?)\s*(?:-->|\*\/|\n|$)/.exec(text ?? '');
  return m && m[2].trim().length >= 4 ? { use: m[1], why: m[2].trim() } : null;
}

/**
 * 장치를 쓴 레포인가(D-18). 설정 파일이 없어도 원장(`docs/design-ledger.md`)이 있으면 쓴 레포다.
 * 실제로 한 제품이 시안을 새 레포로 옮기며 설정이 따라오지 않아 모든 훅이 조용했다. 이 검사 하나만 원장도 본다.
 */
export function usedHere(file) {
  for (let d = dirname(file); ; d = dirname(d)) {
    const cfg = join(d, 'design.config.json');
    if (existsSync(cfg)) { let c = {}; try { c = JSON.parse(readFileSync(cfg, 'utf8')); } catch { /* 선언은 했다 */ } return c.hook === false || c.prototype === false ? null : { dir: d, conf: c }; }
    if (existsSync(join(d, 'docs', 'design-ledger.md'))) return { dir: d, conf: {} };
    if (existsSync(join(d, '.git')) || dirname(d) === d) return null;
  }
}

export function repoRoot(file) { for (let d = dirname(file); ; d = dirname(d)) { if (existsSync(join(d, '.git'))) return d; if (dirname(d) === d) return dirname(file); } }

/** 이 세션이 시작된 뒤 바뀐 시안 파일. 훅이 못 보는 셸 편집(sed, 스크립트)을 턴 끝에서 줍는다. */
export function changedSince(root, since) {
  const out = [];
  const walk = (d, depth, inside) => {
    let es; try { es = readdirSync(d, { withFileTypes: true }); } catch { return; }
    for (const e of es) {
      const p = join(d, e.name);
      if (e.isDirectory()) { if (depth > 0 && !e.name.startsWith('.') && e.name !== 'node_modules') walk(p, depth - 1, inside || e.name === 'prototypes'); }
      else if (inside && isProto(p)) { try { if (statSync(p).mtimeMs > since) out.push(p); } catch { /* 사라졌다 */ } }
    }
  };
  walk(root, 4, false);
  return out;
}

/** 세션이 시작되기 전 커밋에 있던 이어진 곳의 수. git 이 없거나 없던 파일이면 0. */
export function before(file, root, since) {
  const git = (...a) => { const r = spawnSync('git', ['-C', root, ...a], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, timeout: 5000 }); return r.status === 0 ? r.stdout : ''; };
  const rev = git('rev-list', '-1', `--before=${new Date(since).toISOString()}`, 'HEAD').trim();
  return rev ? connections(git('show', `${rev}:${relative(root, file)}`)) : 0;
}

/** 제품 코드가 어디 있나. 적어 둔 것만 말하고 짐작하지 않는다. */
export function productLine({ conf }) {
  const p = conf.product;
  if (p) return `제품 코드 자리(design.config.json 의 product): ${typeof p === 'string' ? p : [p.path ?? p.repo, p.stack].filter(Boolean).join(', ')}`;
  return conf.stack ? `이 레포에 적힌 제품 코드 방식: ${conf.stack}` : '제품 코드가 어느 레포에 어떤 방식으로 있는지 적혀 있지 않다. 그것부터 사용자에게 묻는다.';
}

export const CHOICES = `사용자에게 쉬운 말로 묻는다(무엇이 문제이고, 고르면 무엇이 달라지는지). 이 대화에서 이미 정했으면 다시 묻지 않는다.
  1. 제품 코드로 옮긴 뒤 거기에 붙인다(추천). 시안은 보고 맞추는 기준으로 남긴다. 일찍 옮길수록 싸다.
  2. 시연에만 쓸 기능으로 붙인다. 나중에 이 화면 코드는 버리고 다시 짠다.
  3. 이 HTML 을 그대로 제품으로 쓴다. 혼자 쓰는 작은 도구나 한 번 쓰는 행사 페이지면 괜찮다. 여럿이 오래 고칠 제품이면 다시 짜게 되기 쉽다.
2 나 3 을 골랐으면 파일에 적는다. 적으면 다시 묻지 않는다(까닭은 사용자의 말로, 지어내지 않는다):
  <!-- design-device: html-demo 까닭과 날짜 -->  또는  <!-- design-device: html-product 까닭과 날짜 -->`;
