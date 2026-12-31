// 시안을 어느 폭으로 먼저 보나. 처음 값은 PC 다(사용자 2026-12-31: "PC기준을 먼저 보이게로 바꾸고 싶어").
// 폰 앱만 휴대폰 폭이 먼저다. PC 폭으로 띄우면 존재하지 않는 화면이 된다. 적어 둔 것(design.config.json 의 stack)만 믿는다.
import { existsSync, readFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';

export const PC = 1280;
export function phoneApp(from) {
  for (let d = resolve(from); ; d = dirname(d)) {
    const f = join(d, 'design.config.json');
    if (existsSync(f)) { try { return /^(expo|rn|react-native|flutter|swiftui|swift|kotlin|android|ios)/i.test(JSON.parse(readFileSync(f, 'utf8')).stack ?? ''); } catch { return false; } }
    if (existsSync(join(d, '.git')) || dirname(d) === d) return false;
  }
}
