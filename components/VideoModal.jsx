'use client';

import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

// iPhone: otomatik oynatma yalnızca sessiz + satır içi videoda çalışır (mute=1, playsinline=1).
// Pil tasarrufu modunda Safari hiçbir videoyu kendiliğinden başlatmaz; o zaman videonun
// üstündeki oynat düğmesine bir kez dokunmak yeterli, altta bunu da yazıyoruz.
export default function VideoModal({ id, title, onClose, children }) {
  const close = useRef(null);
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const key = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', key);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', key); };
  }, [onClose]);
  return createPortal(
    <div className="app vmod-wrap">
      <div className="vmod" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
        <div className="vmod-box" onClick={(e) => e.stopPropagation()}>
          <div className="vmod-head">
            <b>{title}</b>
            <button type="button" ref={close} onClick={onClose} aria-label="Kapat">✕</button>
          </div>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&playsinline=1&loop=1&playlist=${id}&rel=0&modestbranding=1`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
          {children}
          <p>Video sessiz başlar; sesi açmak için videoya dokunun. Başlamazsa oynat düğmesine bir kez dokunun.</p>
        </div>
      </div>
    </div>,
    document.body
  );
}
