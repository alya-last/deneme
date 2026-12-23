'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { STONES } from '@/lib/stones';
import { byId } from '@/lib/data';
import { imageUrl, loadCutout } from '@/lib/tryon-photo';
import { drawRing, drawNecklace, metalFor, stoneFor } from '@/lib/tryon-draw';
import { modelFor } from '@/lib/tryon-3d';

// Kamerayla sanal deneme (beta): yüzük için el, kolye için omuz/boyun takibi (Google MediaPipe, tarayıcıda çalışır).
const WASM = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.5.0/wasm';
const HAND = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
const POSE = 'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task';

function camMessage(e) {
  const ua = navigator.userAgent || '';
  const ios = /iPhone|iPad|iPod/i.test(ua);
  const inApp = /FBAN|FBAV|Instagram|WhatsApp|Line\/|TikTok|Twitter|MicroMessenger|Snapchat|Telegram|; wv\)|Claude/i.test(ua);
  if (!window.isSecureContext) return 'Kamera yalnızca güvenli (https) bağlantıda açılır.';
  if (e && e.name === 'NotFoundError') return 'Bu cihazda kamera bulunamadı.';
  if (e && (e.name === 'NotAllowedError' || e.name === 'SecurityError')) {
    if (inApp) return 'Bu uygulamanın içindeki tarayıcı kamerayı açmanıza izin vermiyor. Bağlantıyı kopyalayıp Safari ya da Chrome\'da açın.';
    return ios
      ? 'Kamera izni kapalı. Adres çubuğundaki "aA" simgesine dokunun, "Web Sitesi Ayarları"nda Kamera\'yı "İzin Ver" yapın, sayfayı yenileyip tekrar deneyin.'
      : 'Kamera izni kapalı. Adres çubuğunun solundaki simgeye dokunun, "Site ayarları"nda Kamera\'yı "İzin ver" yapın, sayfayı yenileyip tekrar deneyin.';
  }
  return 'Kamera ya da model açılamadı. İnternet bağlantınızı kontrol edip tekrar deneyin.';
}

export default function TryOn({ product }) {
  const cat = product && byId(product.id)?.cat;
  const kind = cat === 'ring' ? 'ring' : cat === 'neck' ? 'neck' : null;
  const [open, setOpen] = useState(false);
  if (!kind) return null;
  return (
    <>
      <button type="button" className="tryon" onClick={() => setOpen(true)} aria-haspopup="dialog">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 8h3l1.500-2h7L17 8h3v11H4z" /><circle cx="12" cy="13" r="3.500" /></svg>
        <span>{kind === 'ring' ? 'Parmağında dene' : 'Boynunda dene'}</span>
        <small>Kamerayla sanal deneme</small>
      </button>
      {open && <TryModal product={product} kind={kind} onClose={() => setOpen(false)} />}
    </>
  );
}

function TryModal({ product, kind, onClose }) {
  const video = useRef(null);
  const canvas = useRef(null);
  const lm = useRef(null);
  const raf = useRef(0);
  const stream = useRef(null);
  const alive = useRef(true);
  const sm = useRef({});
  const hintRef = useRef('');
  const [state, setState] = useState('idle');
  const [msg, setMsg] = useState('');
  const [hint, setHint] = useState('');
  const info = STONES[product.id];
  const look = useRef({ metal: metalFor(product, info), stone: stoneFor(info), adj: { s: 1, o: 0 }, light: 1 });
  const frames = useRef(0);
  const r3 = useRef(null);

  useEffect(() => {
    alive.current = true;
    const prev = document.body.style.overflow; document.body.style.overflow = 'hidden';
    const key = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', key);
    return () => {
      alive.current = false; cancelAnimationFrame(raf.current); stream.current?.getTracks().forEach((x) => x.stop()); lm.current?.close?.(); r3.current?.dispose?.();
      document.body.style.overflow = prev; window.removeEventListener('keydown', key);
    };
  }, [onClose]);

  // Uyarlanır yumuşatma: dururken sabit, hızlı hareket ederken gecikmesiz.
  const smooth = (L) => L.map((p, i) => {
    const o = sm.current[i] || { x: p.x, y: p.y };
    const a = Math.min(0.9, 0.18 + Math.hypot(p.x - o.x, p.y - o.y) * 28);
    o.x += (p.x - o.x) * a; o.y += (p.y - o.y) * a; sm.current[i] = o;
    return { x: o.x, y: o.y, visibility: p.visibility };
  });

  const start = async () => {
    setMsg(''); setState('load');
    cancelAnimationFrame(raf.current); stream.current?.getTracks().forEach((x) => x.stop());
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error('cam');
      stream.current = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'user' }, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false });
      await new Promise((r) => requestAnimationFrame(r));
      const v = video.current; v.srcObject = stream.current; v.setAttribute('playsinline', ''); v.muted = true; await v.play();
      const { FilesetResolver, HandLandmarker, PoseLandmarker } = await import('@mediapipe/tasks-vision');
      const fs = await FilesetResolver.forVisionTasks(WASM);
      lm.current = kind === 'ring'
        ? await HandLandmarker.createFromOptions(fs, { baseOptions: { modelAssetPath: HAND }, runningMode: 'VIDEO', numHands: 1 })
        : await PoseLandmarker.createFromOptions(fs, { baseOptions: { modelAssetPath: POSE }, runningMode: 'VIDEO', numPoses: 1 });
      try { const u = imageUrl(byId(product.id)); look.current.cut = u ? await loadCutout(u, kind === 'ring' ? 'ring' : 'pendant') : null; } catch (_) { look.current.cut = null; }
      // 3D model varsa (şimdilik Black Orchid yüzük) onu kullan; yüklenemezse fotoğraf kesitine döner.
      r3.current = null;
      const cfg = kind === 'ring' ? modelFor(product.code) : null;
      if (cfg) { try { const { createRing3D } = await import('@/lib/tryon-3d'); r3.current = await createRing3D(cfg); } catch (_) { r3.current = null; } }
      if (!alive.current) return;
      setState('ready');
      const loop = () => {
        const c = canvas.current;
        if (!c || !v.videoWidth) { raf.current = requestAnimationFrame(loop); return; }
        if (c.width !== v.videoWidth) { c.width = v.videoWidth; c.height = v.videoHeight; }
        const g = c.getContext('2d', { willReadFrequently: true });
        const res = lm.current.detectForVideo(v, performance.now());
        const L = res.landmarks?.[0];
        g.save(); g.translate(c.width, 0); g.scale(-1, 1); // ayna görüntüsü (selfie)
        g.drawImage(v, 0, 0);
        let h = '';
        if (!L) h = kind === 'ring' ? 'Elinizin arkasını kameraya gösterin, parmaklar açık.' : 'Omuzlarınız ve boynunuz görünsün, telefonu biraz uzaklaştırın.';
        else if (kind === 'neck' && ((L[11].visibility ?? 1) < 0.5 || (L[12].visibility ?? 1) < 0.5)) h = 'Omuzlarınız görünsün, telefonu biraz uzaklaştırın.';
        else {
          const S = smooth(L);
          if (frames.current++ % 8 === 0) {
            const px = kind === 'ring' ? S[13] : { x: (S[11].x + S[12].x) / 2, y: (S[11].y + S[12].y) / 2 };
            const sx = Math.round(c.width - px.x * c.width) - 7, sy = Math.round(px.y * c.height) - 7;
            if (sx > 0 && sy > 0 && sx < c.width - 14 && sy < c.height - 14) {
              const d = g.getImageData(sx, sy, 14, 14).data; let s = 0;
              for (let k = 0; k < d.length; k += 4) s += 0.299 * d[k] + 0.587 * d[k + 1] + 0.114 * d[k + 2];
              look.current.light = Math.max(0.55, Math.min(1.12, s / (d.length / 4) / 150));
            }
          }
          if (kind === 'ring' && r3.current) {
            // landmark'lar normalize; ayna görüntüsü için x ters çevrilir. 3D tuval aynalanmadan basılır.
            const P = (q) => ({ x: (1 - q.x) * c.width, y: q.y * c.height });
            const m5 = P(S[5]), m17 = P(S[17]), a0 = P(S[13]), a1 = P(S[14]);
            const seg = Math.hypot(a1.x - a0.x, a1.y - a0.y) || 1;
            const fw = (Math.hypot(m5.x - m17.x, m5.y - m17.y) / 4.1 + seg * 0.42) / 2;
            const adj = look.current.adj; const tt = Math.max(0.1, Math.min(0.85, 0.4 + adj.o * 0.08));
            r3.pos = { a: { x: a0.x + (a1.x - a0.x) * tt, y: a0.y + (a1.y - a0.y) * tt }, dir: { x: (a1.x - a0.x) / seg, y: (a1.y - a0.y) / seg }, fw, adj: adj.s, light: look.current.light };
          } else if (kind === 'ring') drawRing(g, S, c.width, c.height, look.current); else drawNecklace(g, S, c.width, c.height, look.current);
        }
        g.restore();
        if (r3.current && r3.pos && !h) { const p = r3.pos; g.drawImage(r3.current.draw(c.width, c.height, p.a, p.dir, p.fw, p.adj, p.light), 0, 0); }
        if (h) r3.pos = null;
        if (h !== hintRef.current) { hintRef.current = h; setHint(h); }
        raf.current = requestAnimationFrame(loop);
      };
      loop();
    } catch (e) { setState('error'); setMsg(camMessage(e)); }
  };

  const adj = (k, d) => { const a = look.current.adj; a[k] = k === 's' ? Math.max(0.5, Math.min(2, a[k] + d)) : Math.max(-4, Math.min(4, a[k] + d)); };

  const save = () => {
    const c = canvas.current; if (!c) return;
    c.toBlob(async (blob) => {
      if (!blob) return;
      const file = new File([blob], 'roberto-bravo-deneme.png', { type: 'image/png' });
      try { if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file] }); return; } } catch (_) { return; }
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    }, 'image/png');
  };

  return createPortal(
    <div className="app tmod-wrap">
      <div className="tmod" role="dialog" aria-modal="true" aria-label={product.name}>
        <div className="tmod-head">
          <b>{product.name}</b>
          <button type="button" onClick={onClose} aria-label="Kapat">✕</button>
        </div>
        {state === 'idle' || state === 'error' ? (
          <div className="tmod-in">
            {state === 'error' && <p className="rcam-e">{msg}</p>}
            <p className="tmod-t">{kind === 'ring' ? 'Elinizin arkasını ön kameraya gösterin; yüzük, yüzük parmağınıza yerleşir.' : 'Ön kamerada omuzlarınız ve boynunuz görünsün; kolye boynunuza yerleşir.'}</p>
            <button type="button" className="btn solid" onClick={start}>{state === 'error' ? 'Tekrar dene' : 'Kamerayı aç'}</button>
          </div>
        ) : (
          <div className="tmod-v">
            <canvas ref={canvas} />
            <video ref={video} playsInline muted />
            {state === 'load' && <span className="rcam-l">Yükleniyor…</span>}
            {state === 'ready' && hint && <p className="tmod-h" aria-live="polite">{hint}</p>}
          </div>
        )}
        {state === 'ready' && (
          <div className="tmod-adj">
            <span>Boyut</span>
            <button type="button" onClick={() => adj('s', -0.1)} aria-label="Küçült">−</button>
            <button type="button" onClick={() => adj('s', 0.1)} aria-label="Büyüt">+</button>
            <span>Konum</span>
            <button type="button" onClick={() => adj('o', -1)} aria-label="Yukarı">↑</button>
            <button type="button" onClick={() => adj('o', 1)} aria-label="Aşağı">↓</button>
          </div>
        )}
        {state === 'ready' && <button type="button" className="btn solid tmod-s" onClick={save}>Fotoğrafı kaydet</button>}
        <p className="tmod-n">Temsili görünümdür: parçanın gerçek ölçüsü ve duruşu farklı olabilir.</p>
      </div>
    </div>,
    document.body
  );
}
