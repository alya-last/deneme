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
  const cw = w * 0.5; const ch = (cw * CARD_H) / CARD_MM;
  return { x: (w - cw) / 2, y: h - ch - h * 0.06, w: cw, h: ch };
}

function measure(data, w, h, a, b, pxPerMm) {
  const px = (x, y) => { const i = (Math.round(y) * w + Math.round(x)) * 4; return [data[i], data[i + 1], data[i + 2]]; };
  const ax = (b.x - a.x) * w, ay = (b.y - a.y) * h; const len = Math.hypot(ax, ay);
  if (len < 20) return null;
  const ux = ax / len, uy = ay / len, nx = -uy, ny = ux;
  const widths = [];
  for (const t of [0.3, 0.4, 0.5, 0.6, 0.7]) {
    const cx = a.x * w + ax * t, cy = a.y * h + ay * t;
    // Parmağın ortasındaki küçük bölgeden deri rengi örneği
    let r = 0, g = 0, bl = 0, n = 0;
    for (let dx = -3; dx <= 3; dx++) for (let dy = -3; dy <= 3; dy++) { const c = px(cx + dx, cy + dy); r += c[0]; g += c[1]; bl += c[2]; n++; }
    const ref = [r / n, g / n, bl / n];
    const edge = (dir) => {
      let miss = 0;
      for (let s = 2; s < len * 0.9; s += 0.5) {
        const x = cx + nx * s * dir, y = cy + ny * s * dir;
        if (x < 1 || y < 1 || x > w - 2 || y > h - 2) return null;
        const c = px(x, y);
        const d = Math.hypot(c[0] - ref[0], c[1] - ref[1], c[2] - ref[2]);
        if (d > 42) { miss++; if (miss >= 4) return s - 2; } else miss = 0;
      }
      return null;
    };
    const e1 = edge(1), e2 = edge(-1);
    if (e1 && e2) widths.push(e1 + e2);
  }
  if (widths.length < 3) return null;
  widths.sort((p, q) => p - q);
  const wpx = widths[Math.floor(widths.length / 2)];
  const wmm = wpx / pxPerMm;
  return { wmm, circ: wmm * CIRC_K };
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
          c.width = v.videoWidth; c.height = v.videoHeight;
          const g = c.getContext('2d', { willReadFrequently: true });
          g.drawImage(v, 0, 0);
          const res = lm.current.detectForVideo(v, performance.now());
          live.current = res.landmarks?.[0] || null; setSeen(!!live.current);
          const r = frameRect(c.width, c.height);
          g.lineWidth = Math.max(3, c.width / 250); g.strokeStyle = '#fff'; g.setLineDash([14, 10]); g.strokeRect(r.x, r.y, r.w, r.h);
          if (live.current) { g.fillStyle = '#d7b46a'; for (const p of live.current) { g.beginPath(); g.arc(p.x * c.width, p.y * c.height, c.width / 160, 0, 7); g.fill(); } }
          raf.current = requestAnimationFrame(loop);
        };
        loop();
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
    const m = measure(img.data, c.width, c.height, pts[i], pts[j], r.w / CARD_MM);
    if (!m || m.circ < 40 || m.circ > 75) { setMsg('Ölçülemedi. Parmakları aralayın, düz bir zeminde ve iyi ışıkta tekrar deneyin; kart çerçeveye tam otursun.'); return; }
    onResult(Math.round(m.circ * 2) / 2);
  };

  return (
    <div className="rcam">
      {state === 'idle' || state === 'error' ? (
        <>
          {state === 'error' && <p className="rcam-e">{msg}</p>}
          {kind === 'inapp' && <button type="button" className="btn solid" onClick={copy}>Bağlantıyı kopyala</button>}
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
            <select value={finger} onChange={(e) => setFinger(e.target.value)}>{Object.keys(FINGERS).map((f) => <option key={f}>{f}</option>)}</select>
          </label>
          <p className="rcam-s">{state === 'ready' ? (seen ? 'El bulundu.' : 'El aranıyor…') : ''}</p>
          {msg && <p className="rcam-e">{msg}</p>}
          <button type="button" className="btn solid" onClick={take} disabled={state !== 'ready' || !seen}>Ölç</button>
        </>
      )}
      <button type="button" className="btn" onClick={onClose}>Elle gireceğim</button>
    </div>
  );
}
