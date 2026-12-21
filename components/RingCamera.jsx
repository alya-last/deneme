'use client';

import { useEffect, useRef, useState } from 'react';

// Kamerayla tahmini yüzük ölçüsü (beta).
// El noktaları: Google MediaPipe Hand Landmarker (tarayıcıda çalışır, görüntü cihazdan çıkmaz).
// Ölçek: ekrandaki çerçeveye oturtulan banka kartı (85,6 mm). Parmak genişliği, parmağın
// ortasından ona dik doğrultuda deri renginin bittiği yere kadar taranarak bulunur.
const WASM = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.5.0/wasm';
const MODEL = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
const CARD_MM = 85.6;
const CARD_H = 53.98;
const CIRC_K = 3.0; // genişlikten çevreye çarpan (kalibrasyon sabiti; gerçek denemelerle ayarlanır)
const FINGERS = { 'Yüzük parmağı': [13, 14], 'Orta parmak': [9, 10], 'İşaret parmağı': [5, 6], 'Serçe parmak': [17, 18] };

function frameRect(w, h) {
  // Kart küçük tutulur ki elin tamamı görüntüye sığsın (el boyu ≈ kart genişliğinin 2,2 katı).
  const cw = 0.32 * Math.min(w, h * 0.5625); const ch = (cw * CARD_H) / CARD_MM;
  return { x: (w - cw) / 2, y: h - ch - h * 0.05, w: cw, h: ch };
}

// Kartın gerçek genişliğini (piksel) bulur: çerçevenin sol/sağ kenarı çevresinde, üç satırda
// parlaklık farkının en güçlü olduğu yerler kartın kenarıdır. Bulunamazsa null.
function cardWidth(g, r, W) {
  const L = (d, x) => (d[x * 4] * 0.299 + d[x * 4 + 1] * 0.587 + d[x * 4 + 2] * 0.114);
  const x0 = Math.max(2, Math.floor(r.x - 0.18 * r.w)), x1 = Math.min(W - 3, Math.ceil(r.x + 1.18 * r.w));
  const ws = [];
  for (const f of [0.3, 0.5, 0.7]) {
    const d = g.getImageData(x0, Math.round(r.y + r.h * f), x1 - x0, 1).data;
    const n = x1 - x0;
    const grad = (x) => Math.abs(L(d, Math.min(n - 1, x + 3)) - L(d, Math.max(0, x - 3)));
    let bl = -1, bv = 0, br = -1, bw = 0;
    const lo = Math.floor(0.18 * r.w - 0.2 * r.w), hi = Math.floor(0.18 * r.w + 0.2 * r.w);
    for (let x = Math.max(3, lo); x < hi && x < n - 3; x++) { const v = grad(x); if (v > bv) { bv = v; bl = x; } }
    const rc = Math.floor(1.18 * r.w - 0.18 * r.w) + Math.floor(0.18 * r.w);
    for (let x = Math.max(3, rc - Math.floor(0.2 * r.w)); x < Math.min(n - 3, rc + Math.floor(0.2 * r.w)); x++) { const v = grad(x); if (v > bw) { bw = v; br = x; } }
    if (bl > 0 && br > 0 && bv > 16 && bw > 16) ws.push(br - bl);
  }
  if (ws.length < 2) return null;
  ws.sort((a, b) => a - b);
  return ws[Math.floor(ws.length / 2)];
}

// Kamera görüntüsünün üstüne: kartın yeri ve (el görünmüyorsa) elin yeri çizgili gösterilir.
function drawGuide(g, r, W, H, hasHand) {
  const u = r.w; // kart genişliği = ölçü birimi
  g.save();
  g.setLineDash([12, 9]); g.lineWidth = Math.max(3, W / 240);
  g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(r.x, r.y, r.w, r.h);
  g.font = '600 ' + Math.round(u * 0.11) + 'px system-ui, sans-serif'; g.textAlign = 'center'; g.fillStyle = '#fff';
  g.fillText('KART BURAYA', r.x + r.w / 2, r.y + r.h / 2 + u * 0.04);
  if (!hasHand) {
    const cx = W / 2, bottom = r.y - u * 0.18; // bilek hizası
    g.strokeStyle = 'rgba(255,255,255,.85)';
    const rr = (x, y, w, h, rad) => { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, rad); else g.rect(x, y, w, h); g.stroke(); };
    const pw = u * 0.94, ph = u * 0.95;
    rr(cx - pw / 2, bottom - ph, pw, ph, u * 0.12); // avuç
    const fw = pw / 4 - u * 0.03, hs = [0.78, 0.9, 0.84, 0.66];
    hs.forEach((k, n) => rr(cx - pw / 2 + n * (pw / 4) + u * 0.015, bottom - ph - u * k, fw, u * k, fw / 2)); // parmaklar
    g.save(); g.translate(cx - pw / 2, bottom - ph * 0.35); g.rotate(-0.7); rr(-fw * 0.9, -u * 0.55, fw * 1.1, u * 0.6, fw / 2); g.restore(); // baş parmak
    g.fillStyle = '#fff'; g.font = '600 ' + Math.round(u * 0.1) + 'px system-ui, sans-serif';
    g.fillText('ELİNİZ BURAYA', cx, bottom - ph - u * 1.1);
    g.font = Math.round(u * 0.08) + 'px system-ui, sans-serif'; g.fillText('parmaklar yukarı, aralık', cx, bottom - ph - u * 1.1 + u * 0.12);
  }
  g.restore();
}

// Canlı yönlendirme: elin konumu, mesafe, parmak aralığı, ışık ve sabitlik.
// Döner: { ok, text }. Kart çerçeveye oturuyorsa avuç genişliği makul çıkar; çıkmıyorsa mesafe yanlıştır.
function guide(pts, idx, c, g, r, prev) {
  if (!pts) return { ok: false, text: 'Elinizi kameraya açık ve düz tutun.' };
  const W = c.width, H = c.height;
  const out = pts.some((p) => p.x < 0.03 || p.x > 0.97 || p.y < 0.03 || p.y > 0.97);
  if (out) return { ok: false, text: 'Elinizin tamamı görünmüyor. Telefonu biraz uzaklaştırın.' };
  const cxn = pts[9].x, cyn = pts[9].y;
  if (cxn < 0.3) return { ok: false, text: 'Elinizi sağa kaydırın →' };
  if (cxn > 0.7) return { ok: false, text: '← Elinizi sola kaydırın' };
  const fr = { x0: r.x / W, x1: (r.x + r.w) / W, y0: r.y / H };
  if (pts.some((p) => p.y > fr.y0 - 0.01 && p.x > fr.x0 - 0.02 && p.x < fr.x1 + 0.02)) return { ok: false, text: 'Elinizi yukarı kaydırın ↑ kartın üstüne taşmasın.' };
  const [a, b] = idx;
  const dx = (pts[b].x - pts[a].x) * W, dy = (pts[b].y - pts[a].y) * H;
  const ang = Math.abs(Math.atan2(dx, -dy) * 180 / Math.PI);
  if (ang > 22) return { ok: false, text: 'Elinizi dik tutun, parmaklar yukarı baksın.' };
  const tips = [8, 12, 16, 20].map((k) => pts[k]);
  const gap = Math.min(...[0, 1, 2].map((k) => Math.hypot((tips[k + 1].x - tips[k].x) * W, (tips[k + 1].y - tips[k].y) * H)));
  const palm = Math.hypot((pts[5].x - pts[17].x) * W, (pts[5].y - pts[17].y) * H);
  if (gap < palm * 0.14) return { ok: false, text: 'Parmaklarınızı biraz aralayın.' };
  const cw = cardWidth(g, r, W);
  if (!cw) return { ok: false, text: 'Kart görünmüyor. Kartı çerçevenin içine, koyu renkli bir zemine koyun.' };
  const ratio = cw / r.w;
  if (ratio < 0.95) return { ok: false, text: 'Kart çerçeveden küçük. Telefonu karta yaklaştırın ↓' };
  if (ratio > 1.05) return { ok: false, text: 'Kart çerçeveden büyük. Telefonu uzaklaştırın ↑' };
  const d = g.getImageData(Math.max(0, Math.round(pts[9].x * W) - 6), Math.max(0, Math.round(pts[9].y * H) - 6), 12, 12).data;
  let s = 0; for (let k = 0; k < d.length; k += 4) s += 0.299 * d[k] + 0.587 * d[k + 1] + 0.114 * d[k + 2];
  const lum = s / (d.length / 4);
  if (lum < 70) return { ok: false, text: 'Işık yetersiz. Daha aydınlık bir yere geçin.' };
  if (lum > 238) return { ok: false, text: 'Işık çok parlak, yansıma var. Gölgeli bir yere geçin.' };
  const mv = prev ? Math.hypot((pts[9].x - prev.x) * W, (pts[9].y - prev.y) * H) : 99;
  if (mv > W * 0.02) return { ok: false, text: 'Sabit tutun…' };
  return { ok: true, text: 'Harika, ölçülüyor… elinizi oynatmayın', cardPx: cw };
}

function ycc(c) {
  const y = 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2];
  return [y, (c[2] - y) * 0.564, (c[0] - y) * 0.713];
}

// Parmağın orta kısmında, eksene dik doğrultuda iki yana tarar. Renk tonu (parlaklıktan bağımsız)
// değişince ya da parmaklar arası gölge (parlaklık düşüşü) görülünce kenar sayılır.
function measure(data, w, h, a, b, pxPerMm) {
  const px = (x, y) => { const i = (Math.round(y) * w + Math.round(x)) * 4; return [data[i], data[i + 1], data[i + 2]]; };
  const ax = (b.x - a.x) * w, ay = (b.y - a.y) * h; const len = Math.hypot(ax, ay);
  if (len < 20) return null;
  const ux = ax / len, uy = ay / len, nx = -uy, ny = ux;
  const widths = []; const segs = [];
  for (const t of [0.3, 0.4, 0.5, 0.6, 0.7]) {
    const cx = a.x * w + ax * t, cy = a.y * h + ay * t;
    let sy = 0, sb = 0, sr = 0, n = 0;
    for (let dx = -3; dx <= 3; dx++) for (let dy = -3; dy <= 3; dy++) { const c = ycc(px(cx + dx, cy + dy)); sy += c[0]; sb += c[1]; sr += c[2]; n++; }
    const ref = [sy / n, sb / n, sr / n];
    const edge = (dir) => {
      let miss = 0;
      for (let s = 5.5 * pxPerMm; s < 16 * pxPerMm; s += 0.5) {
        const x = cx + nx * s * dir, y = cy + ny * s * dir;
        if (x < 1 || y < 1 || x > w - 2 || y > h - 2) return null;
        const c = ycc(px(x, y));
        const tone = Math.hypot(c[1] - ref[1], c[2] - ref[2]);
        if (tone > 16 || c[0] < ref[0] * 0.6 || c[0] > ref[0] * 1.55) { miss++; if (miss >= 3) return s - 1.5; } else miss = 0;
      }
      return null;
    };
    const e1 = edge(1), e2 = edge(-1);
    if (e1 && e2 && (e1 + e2) / pxPerMm >= 11 && (e1 + e2) / pxPerMm <= 30) { widths.push(e1 + e2); segs.push([cx + nx * e1, cy + ny * e1, cx - nx * e2, cy - ny * e2]); }
  }
  if (!widths.length) return null;
  const sorted = [...widths].sort((p, q) => p - q);
  const wpx = sorted[Math.floor(sorted.length / 2)];
  const wmm = wpx / pxPerMm;
  return { wmm, circ: wmm * CIRC_K, segs };
}

export default function RingCamera({ onResult, onClose }) {
  const video = useRef(null);
  const canvas = useRef(null);
  const lm = useRef(null);
  const raf = useRef(0);
  const live = useRef(null);
  const [state, setState] = useState('idle'); // idle | load | ready | error
  const stream = useRef(null);
  const alive = useRef(true);
  const [msg, setMsg] = useState('');
  const [finger, setFinger] = useState('Yüzük parmağı');
  const [seen, setSeen] = useState(false);
  const [kind, setKind] = useState('');
  const [res, setRes] = useState(null);
  const loopRef = useRef(null);
  const fingerRef = useRef('Yüzük parmağı');
  const lastRef = useRef(null);
  const hintRef = useRef({ ok: false, text: '' });
  const okRef = useRef(0);
  const takeRef = useRef(null);
  const bufRef = useRef([]);
  const lastM = useRef(null);
  const [hint, setHint] = useState({ ok: false, text: '' });
  const copy = async () => { try { await navigator.clipboard.writeText(location.href); setMsg('Bağlantı kopyalandı. Safari ya da Chrome\'u açıp adres çubuğuna yapıştırın.'); } catch (_) { setMsg('Kopyalanamadı. Adres çubuğundaki bağlantıyı elle kopyalayın.'); } };

  const start = async () => {
    setMsg(''); setState('load');
    cancelAnimationFrame(raf.current); stream.current?.getTracks().forEach((x) => x.stop());
    {
      try {
        if (!navigator.mediaDevices?.getUserMedia) throw new Error('cam');
        stream.current = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false });
        await new Promise((r) => requestAnimationFrame(r));
        const v = video.current; v.srcObject = stream.current; v.setAttribute('playsinline', ''); v.muted = true; await v.play();
        const { FilesetResolver, HandLandmarker } = await import('@mediapipe/tasks-vision');
        const fs = await FilesetResolver.forVisionTasks(WASM);
        lm.current = await HandLandmarker.createFromOptions(fs, { baseOptions: { modelAssetPath: MODEL }, runningMode: 'VIDEO', numHands: 1 });
        if (!alive.current) return;
        setState('ready');
        const loop = () => {
          const c = canvas.current; if (!c || !v.videoWidth) { raf.current = requestAnimationFrame(loop); return; }
          if (c.width !== v.videoWidth) { c.width = v.videoWidth; c.height = v.videoHeight; }
          const g = c.getContext('2d', { willReadFrequently: true });
          g.drawImage(v, 0, 0);
          const res = lm.current.detectForVideo(v, performance.now());
          live.current = res.landmarks?.[0] || null; setSeen(!!live.current);
          const r = frameRect(c.width, c.height);
          const gd = guide(live.current, FINGERS[fingerRef.current], c, g, r, lastRef.current);
          lastRef.current = live.current ? { x: live.current[9].x, y: live.current[9].y } : null;
          if (gd.text !== hintRef.current.text || gd.ok !== hintRef.current.ok) { hintRef.current = gd; setHint(gd); }
          okRef.current = gd.ok ? okRef.current + 1 : 0;
          drawGuide(g, r, c.width, c.height, !!live.current);
          g.lineWidth = Math.max(4, c.width / 220); g.strokeStyle = gd.ok ? '#6fcf8e' : '#fff'; g.setLineDash([14, 10]); g.strokeRect(r.x, r.y, r.w, r.h);
          if (gd.ok) {
            const m = measure(g.getImageData(0, 0, c.width, c.height).data, c.width, c.height, live.current[FINGERS[fingerRef.current][0]], live.current[FINGERS[fingerRef.current][1]], (gd.cardPx || r.w) / CARD_MM);
            if (m) { bufRef.current.push(m); lastM.current = m; }
            if (bufRef.current.length >= 12) {
              const ws = bufRef.current.map((x) => x.wmm).sort((p, q) => p - q);
              const wmm = ws[Math.floor(ws.length / 2)];
              const fin = { wmm, circ: wmm * CIRC_K, segs: lastM.current.segs };
              bufRef.current = [];
              g.strokeStyle = '#d7b46a'; g.lineWidth = Math.max(3, c.width / 300); g.setLineDash([]);
              for (const s of fin.segs) { g.beginPath(); g.moveTo(s[0], s[1]); g.lineTo(s[2], s[3]); g.stroke(); }
              if (fin.circ >= 40 && fin.circ <= 75) { onResult(Math.round(fin.circ * 2) / 2); } else { setRes(fin); }
              return;
            }
          }
          if (!live.current) bufRef.current = [];
          if (live.current) { g.fillStyle = '#d7b46a'; for (const p of live.current) { g.beginPath(); g.arc(p.x * c.width, p.y * c.height, c.width / 160, 0, 7); g.fill(); } }
          raf.current = requestAnimationFrame(loop);
        };
        loopRef.current = loop; loop();
      } catch (e) {
        setState('error'); setKind('');
        const ua = navigator.userAgent || '';
        const ios = /iPhone|iPad|iPod/i.test(ua);
        const inApp = /FBAN|FBAV|Instagram|WhatsApp|Line\/|TikTok|Twitter|MicroMessenger|Snapchat|Telegram|; wv\)|Claude/i.test(ua);
        let perm = '';
        try { perm = (await navigator.permissions.query({ name: 'camera' })).state; } catch (_) {}
        if (!window.isSecureContext) setMsg('Kamera yalnızca güvenli (https) bağlantıda açılır.');
        else if (e && e.name === 'NotFoundError') setMsg('Bu cihazda kamera bulunamadı. Parmak çevrenizi elle girebilirsiniz.');
        else if (inApp && e && e.name === 'NotAllowedError') { setKind('inapp'); setMsg('Bu uygulamanın içindeki tarayıcı kamerayı açmanıza izin vermiyor. Bağlantıyı kopyalayıp Safari ya da Chrome\'da açın.'); }
        else if (e && (e.name === 'NotAllowedError' || e.name === 'SecurityError')) {
          setMsg(ios
            ? 'Kamera izni kapalı. Adres çubuğundaki "aA" simgesine dokunun, "Web Sitesi Ayarları"nda Kamera\'yı "Sor" ya da "İzin Ver" yapın, sayfayı yenileyip tekrar deneyin. Olmazsa Ayarlar > Safari > Kamera bölümünden de açabilirsiniz.'
            : 'Kamera izni kapalı. Adres çubuğunun solundaki simgeye dokunun, "İzinler" ya da "Site ayarları"nda Kamera\'yı "İzin ver" yapın, sayfayı yenileyip tekrar deneyin.');
        } else setMsg('Kamera ya da ölçüm modeli açılamadı. İnternet bağlantınızı kontrol edip tekrar deneyin ya da parmak çevrenizi elle girin.');
      }
    }
  };

  useEffect(() => {
    alive.current = true;
    return () => { alive.current = false; cancelAnimationFrame(raf.current); stream.current?.getTracks().forEach((x) => x.stop()); lm.current?.close?.(); };
  }, []);

  const take = () => {
    const c = canvas.current; const pts = live.current;
    if (!pts) { setMsg('El bulunamadı. Elinizi kameraya düz ve açık tutun.'); return; }
    const g = c.getContext('2d', { willReadFrequently: true });
    const img = g.getImageData(0, 0, c.width, c.height);
    const r = frameRect(c.width, c.height);
    const [i, j] = FINGERS[finger];
    cancelAnimationFrame(raf.current);
    const cw = cardWidth(g, r, c.width);
    const m = measure(img.data, c.width, c.height, pts[i], pts[j], (cw || r.w) / CARD_MM);
    if (m) {
      g.strokeStyle = '#d7b46a'; g.lineWidth = Math.max(3, c.width / 300); g.setLineDash([]);
      for (const s of m.segs) { g.beginPath(); g.moveTo(s[0], s[1]); g.lineTo(s[2], s[3]); g.stroke(); }
    }
    setMsg('');
    setRes(m || { none: true });
  };
  takeRef.current = take;
  const retake = () => { setRes(null); setMsg(''); okRef.current = 0; bufRef.current = []; loopRef.current?.(); };

  return (
    <div className="rcam">
      {state === 'idle' || state === 'error' ? (
        <>
          {state === 'error' && <p className="rcam-e">{msg}</p>}
          {kind === 'inapp' && <button type="button" className="btn solid" onClick={copy}>Bağlantıyı kopyala</button>}
          {state === 'idle' && (
            <div className="rcam-how">
              <svg viewBox="0 0 300 200" role="img" aria-label="Yerleşim: el üstte, kart altta">
                <rect width="300" height="200" fill="#2b2728" />
                <g fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="6 5" opacity=".9">
                  <rect x="105" y="78" width="90" height="62" rx="12" />
                  <rect x="107" y="30" width="20" height="46" rx="10" />
                  <rect x="130" y="20" width="20" height="56" rx="10" />
                  <rect x="153" y="26" width="20" height="50" rx="10" />
                  <rect x="176" y="40" width="18" height="36" rx="9" />
                  <rect x="82" y="86" width="22" height="40" rx="11" transform="rotate(-35 93 106)" />
                  <rect x="112" y="152" width="76" height="40" rx="4" fill="#fff" fillOpacity=".15" />
                </g>
                <text x="150" y="176" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">KART</text>
                <text x="228" y="96" fill="#fff" fontSize="11" fontWeight="600">EL</text>
              </svg>
              <ol>
                <li>Koyu renkli, düz bir zemine (masa, koyu kumaş) oturun.</li>
                <li>Elinizi zemine açık koyun, parmaklar yukarı baksın.</li>
                <li>Bir banka kartını elinizin hemen altına, aynı zemine koyun.</li>
                <li>Telefonu yukarıdan tutup kartı çerçeveye oturtun; ekran yönlendirir ve kendiliğinden ölçer.</li>
              </ol>
            </div>
          )}
          <button type="button" className={'btn' + (kind === 'inapp' ? '' : ' solid')} onClick={start}>{state === 'error' ? 'Tekrar dene' : 'Kamerayı aç'}</button>
        </>
      ) : (
        <>
          <p className="rcam-h">Elinizi düz bir zemine, yanına da bir banka kartını koyun. Telefonu yukarıdan tutup kartı çerçeveye oturtun; kart ve parmak aynı yükseklikte olmalı.</p>
          <div className="rcam-v">
            <canvas ref={canvas} />
            <video ref={video} playsInline muted />
            {state === 'load' && <span className="rcam-l">Yükleniyor…</span>}
          </div>
          <label className="cev">
            <span>Ölçülecek parmak</span>
            <select value={finger} onChange={(e) => { fingerRef.current = e.target.value; setFinger(e.target.value); }}>{Object.keys(FINGERS).map((f) => <option key={f}>{f}</option>)}</select>
          </label>
          {res ? (
            <>
              {res.none ? (
                <p className="rcam-e">Parmak kenarları bulunamadı. Parmakları aralayın, düz ve açık renkli olmayan bir zeminde, iyi ışıkta tekrar çekin.</p>
              ) : (
                <p className="rcam-s">Ölçülen genişlik {res.wmm.toFixed(1).replace('.', ',')} mm · tahmini çevre {Math.round(res.circ)} mm. Altın çizgiler parmağınızın iki kenarında mı?</p>
              )}
              {!res.none && res.circ >= 40 && res.circ <= 75 && (
                <button type="button" className="btn solid" onClick={() => onResult(Math.round(res.circ * 2) / 2)}>Evet, bu ölçüyü kullan</button>
              )}
              {!res.none && !(res.circ >= 40 && res.circ <= 75) && <p className="rcam-e">Ölçü mantıklı çıkmadı. Yeniden çekin; ekrandaki yönlendirme yeşile dönene kadar bekleyin.</p>}
              <button type="button" className="btn" onClick={retake}>Yeniden çek</button>
            </>
          ) : (
            <>
              <p className={'rcam-g' + (hint.ok ? ' ok' : '')} aria-live="polite">{state === 'ready' ? hint.text || 'El aranıyor…' : ''}</p>
              {msg && <p className="rcam-e">{msg}</p>}
              <button type="button" className="btn solid" onClick={take} disabled={state !== 'ready' || !seen}>Ölç</button>
            </>
          )}
        </>
      )}
      <button type="button" className="btn" onClick={onClose}>Elle gireceğim</button>
    </div>
  );
}
