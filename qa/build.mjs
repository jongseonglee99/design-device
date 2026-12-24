#!/usr/bin/env node
// build — checklist.json 에서 CHECKLIST.md 를 만든다. 고칠 때는 JSON 을 고친다. --check 는 둘이 같은지만 본다(시험이 부른다)
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const D = import.meta.dirname, { items } = JSON.parse(readFileSync(join(D, 'checklist.json'), 'utf8'));
const WHO = { walk: '돌아다니며 누르는 검사(qa/walk.mjs)', render: '화면 재기(scripts/measure-render.mjs)', slop: '코드 검사(scripts/slop-scan.mjs)', hand: '손' };
const L = ['# QA 점검표', '', '이 파일은 `node qa/build.mjs` 가 `qa/checklist.json` 에서 만든다. 여기서 고치지 않는다.', '',
  `항목 ${items.length}개. 기계가 보는 것 ${items.filter((i) => i.how !== 'hand').length}개, 손으로 보는 것 ${items.filter((i) => i.how === 'hand').length}개(그중 작은 고침에도 늘 보는 핵심 ${items.filter((i) => i.core).length}개).`,
  `폰 앱은 가상 폰 검사가 ${items.filter((i) => i.phone).length}개 항목을 본다. 기계가 보던 나머지는 폰 앱에서 손으로 본다(\`qa/sheet.mjs new --phone\`).`,
  '"전에 있던 일" 은 실제 제품에서 나왔던 문제다. 지어낸 것은 없고, 시험 화면으로만 확인한 항목은 그렇게 적었다.', ''];
let a = null;
for (const i of items) { if (i.area !== a) { a = i.area; L.push(`## ${a}`, ''); }
  L.push(`### ${i.title} (\`${i.id}\`)`, '', `- 해 볼 것: ${i.do}`, `- 문제없는 모습: ${i.look}`, `- 누가 보나: ${WHO[i.how]}${i.codes ? `, 표시 ${i.codes.join(', ')}` : ''}${i.core ? ', 핵심' : ''}`, ...(i.phone ? [`- 폰 앱에서는: 가상 폰 검사(qa/phone.mjs), 표시 ${i.phone.join(', ')}`] : i.web ? ['- 폰 앱에서는: 해당 없음'] : []), ...(i.when ? [`- 언제: ${i.when}`] : []), `- 전에 있던 일: ${i.seen.join(' / ')}`, ''); }
const out = join(D, 'CHECKLIST.md'), text = L.join('\n');
if (process.argv.includes('--check')) { if (!existsSync(out) || readFileSync(out, 'utf8') !== text) { console.error('CHECKLIST.md 가 checklist.json 과 다르다. node qa/build.mjs'); process.exit(1); } } else { writeFileSync(out, text); console.log(`CHECKLIST.md ${items.length}항목`); }
