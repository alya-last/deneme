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
      for (let s = 3; s < len * 0.8; s += 0.5) {
        const x = cx + nx * s * dir, y = cy + ny * s * dir;
        if (x < 1 || y < 1 || x > w - 2 || y > h - 2) return null;
        const c = ycc(px(x, y));
        const tone = Math.hypot(c[1] - ref[1], c[2] - ref[2]);
        if (tone > 16 || c[0] < ref[0] * 0.6 || c[0] > ref[0] * 1.55) { miss++; if (miss >= 3) return s - 1.5; } else miss = 0;
      }
      return null;
    };
    const e1 = edge(1), e2 = edge(-1);
    if (e1 && e2) { widths.push(e1 + e2); segs.push([cx + nx * e1, cy + ny * e1, cx - nx * e2, cy - ny * e2]); }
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
    const m = measure(img.data, c.width, c.height, pts[i], pts[j], r.w / CARD_MM);
    if (m) {
      g.strokeStyle = '#d7b46a'; g.lineWidth = Math.max(3, c.width / 300); g.setLineDash([]);
      for (const s of m.segs) { g.beginPath(); g.moveTo(s[0], s[1]); g.lineTo(s[2], s[3]); g.stroke(); }
    }
    setMsg('');
    setRes(m || { none: true });
  };
  const retake = () => { setRes(null); setMsg(''); loopRef.current?.(); };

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
              {!res.none && !(res.circ >= 40 && res.circ <= 75) && <p className="rcam-e">Sonuç beklenen aralığın dışında kaldı. Kart çerçeveye tam otursa ve parmak kartla aynı yükseklikte olsa tekrar çekin.</p>}
              <button type="button" className="btn" onClick={retake}>Yeniden çek</button>
            </>
          ) : (
            <>
              <p className="rcam-s">{state === 'ready' ? (seen ? 'El bulundu.' : 'El aranıyor…') : ''}</p>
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
