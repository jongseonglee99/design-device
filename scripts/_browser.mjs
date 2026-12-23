// _browser — playwright 를 찾는 한 곳. measure-render 와 qa/walk 가 같이 쓴다.
import { createRequire } from 'node:module';
import { join, relative } from 'node:path';
import { pathToFileURL } from 'node:url';
import { homedir } from 'node:os';

// ─── playwright 찾기 ────────────────────────────────────────────────────────
export async function findChromium(target = process.cwd()) {
  // ① 대상 레포. `playwright` 가 먼저다 — `playwright-core` 는 브라우저를 들고 오지 않는다.
  for (const pkg of ['playwright', 'playwright-core']) {
    try {
      const req = createRequire(join(target, 'package.json'));
      const resolved = req.resolve(pkg);
      const m = await import(pathToFileURL(resolved).href);
      // CJS 라 named export 가 `.default` 에 들어온다 (실측).
      const { chromium } = m.default ?? m;
      if (chromium?.launch) {
        // ★ node 는 상위 폴더와 전역 폴더까지 거슬러 올라간다 — 대상 **안**에서 나온 것이 아니면
        // 「대상이 고정한 버전」이 아니다. 영수증이 거짓을 적지 않게 나온 자리를 말한다.
        // (2026-W43 실측: 클라우드 컨테이너의 `/opt/node-tools` 가 ① 을 조용히 만족시켜
        // `playwright @ tests` 로 적혔다 — 그 폴더에는 playwright 가 없다.)
        const inside = !relative(target, resolved).startsWith('..');
        const root = resolved.replace(new RegExp(`([\\\\/]node_modules[\\\\/]${pkg})[\\\\/].*$`), '$1');
        return { chromium, from: inside ? `${pkg} @ ${relative(process.cwd(), target) || '.'}` : `${pkg} @ ${root} (대상 밖)` };
      }
    } catch { /* 다음 후보 */ }
  }
  // ② 장치 전용 런타임 — `~/.design-device/runtime` (scripts/setup-render.mjs 가 깐다).
  // ★ 2026-10-12 섀도 런 실측: 설치본에는 node_modules 가 없어 ③ 은 한 번도 성공하지 못했고,
  // playwright 없는 레포에서는 렌더가 언제나 미측정이었다. 레포 밖 한 자리에 한 번 깔면 어디서든 잰다.
  try {
    const rt = process.env.DESIGN_DEVICE_RUNTIME || join(homedir(), '.design-device', 'runtime');
    const req = createRequire(join(rt, 'package.json'));
    const m = await import(pathToFileURL(req.resolve('playwright')).href);
    const { chromium } = m.default ?? m;
    if (chromium?.launch) return { chromium, from: 'playwright @ ~/.design-device/runtime' };
  } catch { /* 아직 안 깔았다 */ }
  // ③ 우리 쪽 (optionalDependencies — 개발 레포에서만 있다)
  try {
    const m = await import('playwright');
    const { chromium } = m.default ?? m;
    if (chromium?.launch) return { chromium, from: 'playwright @ 장치' };
  } catch { /* 없다 */ }
  return null;
}
