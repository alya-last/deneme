// Sanal deneme çizimleri. Landmark'lar 0–1 aralığında (MediaPipe), çizim tuval pikselinde.
// Temsili görünümdür: parçanın metali ve taş rengi ürün bilgisinden alınır, tasarım birebir aynı değildir.

export const METALS = {
  gold: ['#fff0b8', '#d9ae52', '#8a6420'],
  white: ['#ffffff', '#d5d9de', '#7b838c'],
  rose: ['#fbe0d2', '#dc9a82', '#8f5645'],
};

export function metalFor(product, info) {
  const t = ((info && info.gold) || '') + ' ' + product.name + ' ' + (product.desc || '');
  if (/beyaz/i.test(t)) return 'white';
  if (/pembe|rose|roze/i.test(t)) return 'rose';
  return 'gold';
}

const STONE_COLORS = [
  [/zümrüt|yeşil/i, '#1f9d57'], [/kırmızı|yakut/i, '#c8102e'], [/safir|topaz|mavi/i, '#2f63d6'],
  [/sitrin/i, '#f0b429'], [/sedef/i, '#f3eee4'], [/pırlanta/i, '#e6f2ff'],
];
export function stoneFor(info) {
  const names = ((info && info.stones) || []).map((s) => s[0]);
  let diamond = null;
  for (const n of names) {
    for (const [re, col] of STONE_COLORS) if (re.test(n)) { if (/pırlanta/i.test(n)) diamond = col; else return col; }
  }
  return diamond;
}

function metalGrad(g, x0, y0, x1, y1, m) {
  const gr = g.createLinearGradient(x0, y0, x1, y1);
  gr.addColorStop(0, m[2]); gr.addColorStop(0.3, m[1]); gr.addColorStop(0.5, m[0]); gr.addColorStop(0.72, m[1]); gr.addColorStop(1, m[2]);
  return gr;
}

function gem(g, r, color, m) {
  // Metal çerçeve + çok yüzlü taş
  g.beginPath(); g.arc(0, 0, r * 1.22, 0, 7); g.fillStyle = metalGrad(g, -r, -r, r, r, m); g.fill();
  const gr = g.createRadialGradient(-r * 0.3, -r * 0.35, r * 0.1, 0, 0, r);
  gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.35, color); gr.addColorStop(1, 'rgba(0,0,0,.55)');
  g.beginPath();
  for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2 + Math.PI / 8; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
  g.closePath(); g.fillStyle = gr; g.fill();
  g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = Math.max(1, r * 0.06);
  g.beginPath(); for (let k = 0; k < 8; k += 2) { const a = (k / 8) * Math.PI * 2 + Math.PI / 8; g.moveTo(0, 0); g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.stroke();
  g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.arc(-r * 0.3, -r * 0.34, r * 0.16, 0, 7); g.fill();
}

export function drawRing(g, L, W, H, look) {
  const P = (i) => ({ x: L[i].x * W, y: L[i].y * H });
  const a = P(13), b = P(14), p5 = P(5), p17 = P(17);
  const fw = Math.hypot(p5.x - p17.x, p5.y - p17.y) / 4.1;
  const cx = a.x + (b.x - a.x) * 0.5, cy = a.y + (b.y - a.y) * 0.5;
  const ang = Math.atan2(b.y - a.y, b.x - a.x);
  const m = METALS[look.metal] || METALS.gold;
  const bw = fw * 1.14, bt = fw * 0.36;
  g.save(); g.translate(cx, cy); g.rotate(ang + Math.PI / 2);
  // gölge
  g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.roundRect ? g.roundRect(-bw / 2, -bt / 2 + bt * 0.28, bw, bt, bt * 0.45) : g.rect(-bw / 2, -bt / 2 + bt * 0.28, bw, bt); g.fill();
  // bant
  g.fillStyle = metalGrad(g, -bw / 2, 0, bw / 2, 0, m);
  g.beginPath(); g.roundRect ? g.roundRect(-bw / 2, -bt / 2, bw, bt, bt * 0.45) : g.rect(-bw / 2, -bt / 2, bw, bt); g.fill();
  g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = Math.max(1, bt * 0.08);
  g.beginPath(); g.moveTo(-bw * 0.38, -bt * 0.22); g.lineTo(bw * 0.38, -bt * 0.22); g.stroke();
  if (look.stone) { g.translate(0, -bt * 0.05); gem(g, fw * 0.27, look.stone, m); }
  g.restore();
}

export function drawNecklace(g, L, W, H, look) {
  const P = (i) => ({ x: L[i].x * W, y: L[i].y * H });
  const s1 = P(11), s2 = P(12), nose = P(0);
  const mid = { x: (s1.x + s2.x) / 2, y: (s1.y + s2.y) / 2 };
  const sw = Math.hypot(s1.x - s2.x, s1.y - s2.y) || 1;
  let hx = nose.x - mid.x, hy = nose.y - mid.y; const hl = Math.hypot(hx, hy) || 1; hx /= hl; hy /= hl;
  const sx = (s2.x - s1.x) / sw, sy = (s2.y - s1.y) / sw;
  const at = (u, v) => ({ x: mid.x + sx * sw * u + hx * sw * v, y: mid.y + sy * sw * u + hy * sw * v });
  const e1 = at(-0.2, 0.42), e2 = at(0.2, 0.42), c = at(0, -0.22);
  const m = METALS[look.metal] || METALS.gold;
  const path = () => { g.beginPath(); g.moveTo(e1.x, e1.y); g.quadraticCurveTo(c.x, c.y, e2.x, e2.y); };
  g.save(); g.lineCap = 'round';
  path(); g.strokeStyle = 'rgba(0,0,0,.22)'; g.lineWidth = Math.max(2.5, sw * 0.02); g.translate(0, sw * 0.006); g.stroke(); g.translate(0, -sw * 0.006);
  path(); g.strokeStyle = m[2]; g.lineWidth = Math.max(2.4, sw * 0.016); g.stroke();
  path(); g.strokeStyle = m[1]; g.lineWidth = Math.max(1.6, sw * 0.011); g.stroke();
  path(); g.strokeStyle = m[0]; g.lineWidth = Math.max(0.8, sw * 0.004); g.stroke();
  // Pendant: eğrinin ortası
  const pm = { x: 0.25 * e1.x + 0.5 * c.x + 0.25 * e2.x, y: 0.25 * e1.y + 0.5 * c.y + 0.25 * e2.y };
  g.translate(pm.x, pm.y); g.rotate(Math.atan2(hx, -hy));
  const ry = sw * 0.06, rx = sw * 0.042;
  g.beginPath(); g.arc(0, 0, sw * 0.011, 0, 7); g.fillStyle = m[1]; g.fill();
  g.translate(0, ry + sw * 0.008);
  g.beginPath(); g.ellipse(0, 0, rx * 1.25, ry * 1.2, 0, 0, 7); g.fillStyle = metalGrad(g, -rx, -ry, rx, ry, m); g.fill();
  if (look.stone) {
    const gr = g.createRadialGradient(-rx * 0.3, -ry * 0.3, rx * 0.1, 0, 0, ry);
    gr.addColorStop(0, '#fff'); gr.addColorStop(0.4, look.stone); gr.addColorStop(1, 'rgba(0,0,0,.55)');
    g.beginPath(); g.ellipse(0, 0, rx * 0.85, ry * 0.85, 0, 0, 7); g.fillStyle = gr; g.fill();
    g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.arc(-rx * 0.3, -ry * 0.35, rx * 0.2, 0, 7); g.fill();
  }
  g.restore();
}
