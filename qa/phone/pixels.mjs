// 찍은 화면(PNG)의 색을 직접 읽는다. 애플 검사의 대비 판정이 멀쩡한 글자에도 걸려서, 실제 색으로 한 번 더 확인하는 데 쓴다. 의존성 없음.
import { inflateSync } from 'node:zlib';

export function decode(buf) {
  let i = 8, W, H, depth, type; const idat = [];
  while (i < buf.length) { const n = buf.readUInt32BE(i), k = buf.toString('latin1', i + 4, i + 8), d = buf.subarray(i + 8, i + 8 + n); if (k === 'IHDR') { W = d.readUInt32BE(0); H = d.readUInt32BE(4); depth = d[8]; type = d[9]; if (d[12] || ![2, 6].includes(type)) throw new Error('읽을 수 없는 그림 형식'); } else if (k === 'IDAT') idat.push(d); i += n + 12; }
  const raw = inflateSync(Buffer.concat(idat)), ch = type === 6 ? 4 : 3, b = depth / 8, bpp = ch * b, row = W * bpp, px = Buffer.alloc(row * H);
  for (let y = 0; y < H; y++) { const f = raw[y * (row + 1)], s = y * (row + 1) + 1, o = y * row;
    for (let x = 0; x < row; x++) { const a = x >= bpp ? px[o + x - bpp] : 0, u = y ? px[o + x - row] : 0; let v = raw[s + x];
      if (f === 1) v += a; else if (f === 2) v += u; else if (f === 3) v += (a + u) >> 1; else if (f === 4) { const c = x >= bpp && y ? px[o + x - row - bpp] : 0, p = a + u - c, pa = Math.abs(p - a), pb = Math.abs(p - u), pc = Math.abs(p - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? u : c; } px[o + x] = v; } }
  return { W, H, at: (x, y) => { const k = y * row + x * bpp; return [px[k], px[k + b], px[k + 2 * b]]; } };
}
const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
export const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };

/** 자리 안에서 가장 넓은 색을 바탕으로, 바탕과 가장 먼 색을 글자로 본다. 글자 가장자리의 섞인 색은 늘 그 사이라 실제보다 나쁘게 나오지 않는다 */
export function contrast(img, [x, y, w, h], scale) {
  const n = new Map(), x0 = Math.max(0, Math.round(x * scale)), y0 = Math.max(0, Math.round(y * scale)), x1 = Math.min(img.W, Math.round((x + w) * scale)), y1 = Math.min(img.H, Math.round((y + h) * scale));
  for (let j = y0; j < y1; j++) for (let i = x0; i < x1; i++) { const c = img.at(i, j), k = (c[0] >> 2) << 12 | (c[1] >> 2) << 6 | c[2] >> 2, o = n.get(k); if (o) o.n++; else n.set(k, { n: 1, c }); }
  const all = [...n.values()].sort((a, b) => b.n - a.n); if (all.length < 2) return null; const bg = all[0], total = (x1 - x0) * (y1 - y0);
  let best = 0; for (const c of all.slice(1)) if (c.n >= Math.max(6, total * 0.0008)) best = Math.max(best, ratio(bg.c, c.c)); return best || null;
}
/** 두 화면에서 달라진 점의 수. 살짝 다른 색(누름 표시가 사라지는 중)은 세지 않는다. step 칸마다 하나만 본다 */
export function changed(a, b, step = 3) {
  if (a.W !== b.W || a.H !== b.H) return Infinity; let n = 0, box = null;
  for (let y = 0; y < a.H; y += step) for (let x = 0; x < a.W; x += step) { const p = a.at(x, y), q = b.at(x, y); if (Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) + Math.abs(p[2] - q[2]) > 24) { n++; box = box ? [Math.min(box[0], x), Math.min(box[1], y), Math.max(box[2], x), Math.max(box[3], y)] : [x, y, x, y]; } } return { n, box };
}
