#!/usr/bin/env node
// proto-guard — PreToolUse. 시안 HTML 에 서버와 이어지는 코드를 **처음 붙이려는 순간** 한 번 멈춘다(D-31).
// 장치 명령을 부르지 않은 세션에서도 돈다. 이것이 이 훅이 있는 까닭이다.
//
// 한 세션에서 파일마다 한 번만 멈춘다. 같은 편집을 다시 하면 지나간다. 사용자가 자리에 없을 때 일이 영영 막히면 훅을 끄게 된다.
// 생성자(서브에이전트)의 편집은 멈추지 않는다. 시안을 그리는 중에 묻지 않고 턴 끝의 design-stop 이 본다.
import { readFileSync, existsSync, appendFileSync, mkdirSync } from 'node:fs';
import { join, isAbsolute, relative } from 'node:path';
import { dataDir, ledgerFile, canon } from './_ledger.mjs';
import { connections, isProto, decided, usedHere, repoRoot, productLine, CHOICES } from './_proto.mjs';

let ev; try { ev = JSON.parse(readFileSync(0, 'utf8')); } catch { process.exit(0); }
const t = ev.tool_input ?? {};
let file = t.file_path;
if (!file || ev.agent_id) process.exit(0);
if (!isAbsolute(file)) file = join(ev.cwd || process.cwd(), file);
if (!isProto(file)) process.exit(0);

const now = existsSync(file) ? readFileSync(file, 'utf8') : '';
const pairs = t.content !== undefined ? [[now, t.content]] : (t.edits ?? [t]).map((e) => [e.old_string ?? '', e.new_string ?? '']);
const added = pairs.reduce((n, [a, b]) => n + connections(b) - connections(a), 0);
if (added <= 0) process.exit(0);
if (decided(now) || pairs.some(([, b]) => decided(b))) process.exit(0);
const used = usedHere(file);
if (!used) process.exit(0);

const ledger = ledgerFile(ev);
if (!ledger) process.exit(0);
const key = canon(file);
if (existsSync(ledger) && readFileSync(ledger, 'utf8').split('\n').some((l) => { try { return JSON.parse(l).protoAsked === key; } catch { return false; } })) process.exit(0);
try { mkdirSync(dataDir(), { recursive: true }); appendFileSync(ledger, JSON.stringify({ at: new Date().toISOString(), protoAsked: key }) + '\n'); }
catch { process.exit(0); }   // 물었다고 적지 못하면 되풀이해 막게 된다. 막지 않는다

process.stderr.write(`[design-device] 시안에 실제 기능을 붙이려 한다: ${relative(repoRoot(file), file)} (서버와 이어지는 코드 ${added}곳). 이 편집은 아직 적용되지 않았다.\n`
  + `시안 HTML 은 보고 고르는 용도다. 여기에 로그인, 저장, API 를 붙여 가면 나중에 화면 코드를 통째로 다시 짜게 된다.\n${productLine(used)}\n\n${CHOICES}\n\n`
  + `사용자가 지금 답할 수 없으면 같은 편집을 다시 하면 지나간다(이 파일은 이 세션에서 한 번만 멈춘다). 그때는 시안에 기능을 붙였다고 마지막 보고에 적는다.\n`);
process.exit(2);
