// Ürün fotoğrafından (beyaz arka planlı stüdyo çekimi) arka planı silip kesilmiş parça üretir.
// Kenardan başlayan "beyaz" alan silinir; parçanın içindeki beyaz parlamalar korunur.

const SIZE = 480;

export function imageUrl(p) {
  if (!p || !p.img) return null;
  if (/^https:\/\/cdn\.robertobravo\.com\/products\//.test(p.img)) return '/api/tryon-img?u=' + encodeURIComponent(p.img);
  if (/^https?:/.test(p.img)) return null;
  return '/img/' + p.img + '.jpg';
}

function load(src) {
  return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
}

export async function loadCutout(src, mode) {
  const img = await load(src);
  const k = SIZE / Math.max(img.naturalWidth, img.naturalHeight);
  const W = Math.round(img.naturalWidth * k), H = Math.round(img.naturalHeight * k);
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d', { willReadFrequently: true });
  g.drawImage(img, 0, 0, W, H);
  const id = g.getImageData(0, 0, W, H); const d = id.data;
  const N = W * H;
  const lo = (i) => Math.min(d[i * 4], d[i * 4 + 1], d[i * 4 + 2]);
  const sat = (i) => Math.max(d[i * 4], d[i * 4 + 1], d[i * 4 + 2]) - lo(i);
  const isBg = (i) => lo(i) > 226 && sat(i) < 16;
  const bg = new Uint8Array(N); const q = new Int32Array(N); let qh = 0, qt = 0;
  const push = (i) => { if (!bg[i] && isBg(i)) { bg[i] = 1; q[qt++] = i; } };
  for (let x = 0; x < W; x++) { push(x); push((H - 1) * W + x); }
  for (let y = 0; y < H; y++) { push(y * W); push(y * W + W - 1); }
  while (qh < qt) { const i = q[qh++]; const x = i % W; if (x > 0) push(i - 1); if (x < W - 1) push(i + 1); if (i >= W) push(i - W); if (i < N - W) push(i + W); }
  // Kenara yakın (6 px) açık gri gölgeleri yumuşakça sil
  const dist = new Uint8Array(N).fill(255); qh = 0; qt = 0;
  for (let i = 0; i < N; i++) if (bg[i]) { dist[i] = 0; q[qt++] = i; }
  while (qh < qt) { const i = q[qh++]; if (dist[i] >= 10) continue; const x = i % W; const nb = [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i >= W ? i - W : -1, i < N - W ? i + W : -1]; for (const j of nb) if (j >= 0 && dist[j] === 255) { dist[j] = dist[i] + 1; q[qt++] = j; } }
  const alpha = new Uint8Array(N);
  for (let i = 0; i < N; i++) {
    if (bg[i]) { alpha[i] = 0; continue; }
    let a = 255;
    if (dist[i] <= 10 && sat(i) < 22) a = Math.max(0, Math.min(255, ((238 - lo(i)) / 40) * 255));
    else if (dist[i] === 1) a = 170;
    alpha[i] = a;
  }
  let keep = alpha;
  if (mode === 'pendant') {
    // İnce zinciri ele: ikili maskeyi aşındır, sonra genişlet; kalan kalın bölge kolye ucudur.
    const m = new Uint8Array(N); for (let i = 0; i < N; i++) m[i] = alpha[i] > 100 ? 1 : 0;
    const box = (src, r, wantAll) => {
      const tmp = new Uint8Array(N), out = new Uint8Array(N);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let v = wantAll ? 1 : 0; for (let dx = -r; dx <= r; dx++) { const xx = x + dx; const s = xx < 0 || xx >= W ? 0 : src[y * W + xx]; if (wantAll) { if (!s) { v = 0; break; } } else if (s) { v = 1; break; } } tmp[y * W + x] = v; }
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let v = wantAll ? 1 : 0; for (let dy = -r; dy <= r; dy++) { const yy = y + dy; const s = yy < 0 || yy >= H ? 0 : tmp[yy * W + x]; if (wantAll) { if (!s) { v = 0; break; } } else if (s) { v = 1; break; } } out[y * W + x] = v; }
      return out;
    };
    const eroded = box(m, 4, true);
    const core = box(eroded, 9, false);
    keep = new Uint8Array(N); for (let i = 0; i < N; i++) keep[i] = core[i] ? alpha[i] : 0;
  }
  let x0 = W, y0 = H, x1 = 0, y1 = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (keep[y * W + x] > 100) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  if (x1 <= x0 || y1 <= y0) throw new Error('empty');
  for (let i = 0; i < N; i++) d[i * 4 + 3] = keep[i];
  g.putImageData(id, 0, 0);
  const pad = 3; x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad); x1 = Math.min(W - 1, x1 + pad); y1 = Math.min(H - 1, y1 + pad);
  const out = document.createElement('canvas'); out.width = x1 - x0 + 1; out.height = y1 - y0 + 1;
  out.getContext('2d').drawImage(c, x0, y0, out.width, out.height, 0, 0, out.width, out.height);
  return out;
}
