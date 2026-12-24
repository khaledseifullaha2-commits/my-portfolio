/* Turns any flat drawing into kantha-style running stitch.
   Every pixel gets a colour label. The distance to the nearest colour edge gives
   contour rows, and stitches are walked along those rows, the way a kantha maker
   echoes a motif outwards across the cloth. Original code. */
function labels(img, w, h, pal) {
  const L = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) {
    const r = img[i * 4], g = img[i * 4 + 1], b = img[i * 4 + 2];
    let m = 1e9, k = 0;
    for (let c = 0; c < pal.length; c++) { const p = pal[c].key, d = (r - p[0]) ** 2 + (g - p[1]) ** 2 + (b - p[2]) ** 2; if (d < m) { m = d; k = c; } }
    L[i] = k;
  }
  return L;
}
function field(L, w, h) { // exact distance to the nearest label edge
  const INF = 1e7, f = new Float32Array(w * h), n = Math.max(w, h), v = new Int32Array(n), z = new Float32Array(n + 1), g = new Float32Array(n), o = new Float32Array(n);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x, a = L[i]; f[i] = (x + 1 < w && L[i + 1] !== a) || (x && L[i - 1] !== a) || (y + 1 < h && L[i + w] !== a) || (y && L[i - w] !== a) ? 0 : INF; }
  const run = (m) => { let k = 0; v[0] = 0; z[0] = -INF; z[1] = INF; for (let q = 1; q < m; q++) { let s; do { const r = v[k]; s = (g[q] + q * q - g[r] - r * r) / (2 * q - 2 * r); } while (s <= z[k] && --k > -1); k++; v[k] = q; z[k] = s; z[k + 1] = INF; } k = 0; for (let q = 0; q < m; q++) { while (z[k + 1] < q) k++; const d = q - v[k]; o[q] = d * d + g[v[k]]; } };
  for (let x = 0; x < w; x++) { for (let y = 0; y < h; y++) g[y] = f[y * w + x]; run(h); for (let y = 0; y < h; y++) f[y * w + x] = o[y]; }
  for (let y = 0; y < h; y++) { for (let x = 0; x < w; x++) g[x] = f[y * w + x]; run(w); for (let x = 0; x < w; x++) f[y * w + x] = Math.sqrt(o[x]); }
  return f;
}
function stitches(L, D, w, h, pal, rnd) {
  const out = [], at = (x, y) => { x = Math.max(0, Math.min(w - 1.001, x)); y = Math.max(0, Math.min(h - 1.001, y)); const a = x | 0, b = y | 0, u = x - a, t = y - b, i = b * w + a, r = a + 1 < w ? 1 : 0, d = b + 1 < h ? w : 0; return (D[i] * (1 - u) + D[i + r] * u) * (1 - t) + (D[i + d] * (1 - u) + D[i + d + r] * u) * t; };
  const cell = 1.5, cw = Math.ceil(w / cell), used = new Uint8Array(cw * Math.ceil(h / cell));
  const taken = (x, y, r) => { const R = Math.ceil(r / cell), cx = x / cell | 0, cy = y / cell | 0; for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) { if ((i * i + j * j) * cell * cell > r * r) continue; const X = cx + i, Y = cy + j; if (X >= 0 && Y >= 0 && X < cw && Y * cw + X < used.length && used[Y * cw + X]) return true; } return false; };
  const mark = (x, y) => { const X = x / cell | 0, Y = y / cell | 0, k = Y * cw + X; if (X >= 0 && X < cw && k >= 0 && k < used.length) used[k] = 1; };
  pal.forEach((p, c) => {
    if (!p.row) return;
    const { row, len, gap } = p, pitch = len + gap, seeds = [];
    const st = Math.max(2, row * 0.8);
    for (let y = st / 2; y < h; y += st) for (let x = st / 2; x < w; x += st) if (L[(y | 0) * w + (x | 0)] === c) seeds.push([x + (rnd() - .5) * st, y + (rnd() - .5) * st]);
    seeds.sort((a, b) => at(a[0], a[1]) - at(b[0], b[1]));
    const snap = (x, y, lvl) => { for (let k = 0; k < 3; k++) { const e = 1, gx = at(x + e, y) - at(x - e, y), gy = at(x, y + e) - at(x, y - e), m = Math.hypot(gx, gy); if (m < .25) return null; const dd = lvl - at(x, y); x += gx / m * dd; y += gy / m * dd; if (k === 2) return [x, y, gx / m, gy / m]; } };
    for (const [sx, sy] of seeds) {
      const lvl = (Math.floor(at(sx, sy) / row) + .5) * row;
      const s0 = snap(sx, sy, lvl); if (!s0) continue;
      if (taken(s0[0], s0[1], Math.min(row, pitch) * .78)) continue;
      for (const dir of [1, -1]) {
        let q = s0;
        if (dir < 0) { q = snap(s0[0] + s0[3] * pitch, s0[1] - s0[2] * pitch, lvl); if (!q) continue; }
        for (let n = 0; n < 400; n++) {
          const [x, y, gx, gy] = q;
          if (x < 0 || y < 0 || x >= w || y >= h || L[(y | 0) * w + (x | 0)] !== c || taken(x, y, Math.min(row, pitch) * .72)) break;
          const l = len * (.86 + rnd() * .28), tx = -gy, ty = gx, j = (rnd() - .5) * .12;
          out.push({ x, y, a: Math.atan2(ty, tx) + j, l, c, d: lvl });
          mark(x, y); mark(x + tx * l * .4, y + ty * l * .4); mark(x - tx * l * .4, y - ty * l * .4);
          q = snap(x + tx * pitch * dir, y + ty * pitch * dir, lvl); if (!q) break;
        }
      }
    }
  });
  return out;
}
/* The cloth itself: tiny pillows between rows, lit from the top left. */
function cloth(img, L, D, w, h, pal, rnd) {
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x, p = pal[L[i]], s = p.row || 9, base = p.cloth || pal[0].cloth;
    const H = (X, Y) => { const d = D[Math.min(h - 1, Y) * w + Math.min(w - 1, X)]; return Math.abs(Math.sin((d / s - .5) * Math.PI)); };
    const k = (H(x, y) - H(x + 1, y + 1)) * (p.puff ?? 26) + ((x ^ y) & 1 ? 2.2 : -2.2) + (rnd() - .5) * 7;
    img[i * 4] = base[0] + k; img[i * 4 + 1] = base[1] + k; img[i * 4 + 2] = base[2] + k; img[i * 4 + 3] = 255;
  }
}
function sew(g, s, p, S) {
  const dx = Math.cos(s.a) * s.l * S / 2, dy = Math.sin(s.a) * s.l * S / 2, x = s.x * S, y = s.y * S, t = (p.thick || 2) * S;
  g.lineCap = "round";
  g.strokeStyle = "rgba(0,0,0,.34)"; g.lineWidth = t; g.beginPath(); g.moveTo(x - dx + t * .35, y - dy + t * .5); g.lineTo(x + dx + t * .35, y + dy + t * .5); g.stroke();
  g.strokeStyle = p.thread; g.beginPath(); g.moveTo(x - dx, y - dy); g.lineTo(x + dx, y + dy); g.stroke();
  g.strokeStyle = "rgba(255,255,255,.3)"; g.lineWidth = t * .28; g.beginPath(); g.moveTo(x - dx * .7 - t * .15, y - dy * .7 - t * .22); g.lineTo(x + dx * .7 - t * .15, y + dy * .7 - t * .22); g.stroke();
}
const seeded = (a) => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
function work({ px, W, H, pal }) {
  const L = labels(px, W, H, pal), D = field(L, W, H), R = seeded(7), st = stitches(L, D, W, H, pal, R), o = new Uint8ClampedArray(W * H * 4);
  cloth(o, L, D, W, H, pal, R);
  let md = 0; for (const s of st) if (!s.c && s.d > md) md = s.d;
  return { st, o, md };
}
if (typeof WorkerGlobalScope !== "undefined") onmessage = (e) => { const r = work(e.data); postMessage(r, [r.o.buffer]); };
if (typeof module !== "undefined") module.exports = { labels, field, stitches, cloth, sew, seeded };
