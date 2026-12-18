'use client';

import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

// iPhone: otomatik oynatma yalnızca sessiz + satır içi videoda çalışır (mute=1, playsinline=1).
// Pil tasarrufu modunda Safari hiçbir videoyu kendiliğinden başlatmaz; o zaman videonun
// üstündeki oynat düğmesine bir kez dokunmak yeterli, altta bunu da yazıyoruz.
export default function VideoModal({ id, src, poster, title, onClose, children }) {
  const close = useRef(null);
  const frame = useRef(null);
  const play = () => {
    if (src) { const v = frame.current; if (v && v.paused) { v.muted = true; v.play()?.catch(() => {}); } return; }
    frame.current?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func: 'playVideo', args: [] }), '*');
  };
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const key = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', key);
    // Kodla başlatma: yüklenince ve (pil tasarrufu modunda) sayfaya ilk dokunuşta/kaydırmada tekrar dene.
    const tries = [0, 400, 1200, 2500].map((ms) => setTimeout(play, ms));
    const evs = ['touchstart', 'pointerdown', 'click', 'scroll', 'keydown'];
    const once = () => { play(); setTimeout(play, 300); evs.forEach((e) => window.removeEventListener(e, once, true)); };
    evs.forEach((e) => window.addEventListener(e, once, true));
    return () => { tries.forEach(clearTimeout); evs.forEach((e) => window.removeEventListener(e, once, true)); document.body.style.overflow = prev; window.removeEventListener('keydown', key); };
  }, [onClose]);
  return createPortal(
    <div className="app vmod-wrap">
      <div className="vmod" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
        <div className={'vmod-box' + (src ? ' wide' : '')} onClick={(e) => e.stopPropagation()}>
          <div className="vmod-head">
            <b>{title}</b>
            <button type="button" ref={close} onClick={onClose} aria-label="Kapat">✕</button>
          </div>
          {src ? (
            <video ref={frame} src={src} poster={poster} muted autoPlay loop playsInline preload="auto" controls={false} onClick={(e) => { const v = e.currentTarget; v.muted = !v.muted; play(); }} />
          ) : (
            <iframe
              ref={frame}
              onLoad={play}
              src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&playsinline=1&loop=1&playlist=${id}&rel=0&modestbranding=1&enablejsapi=1`}
              title={title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          )}
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
}
