'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

// Örnek video (üç kanatlı LED ayna). Gerçek ayna videosu gelince yalnızca bu kimlik değişir.
const VIDEO = 'QFZBHlKeTc8';

export default function MirrorGift() {
  const [open, setOpen] = useState(false);
  const close = useRef(null);
  const opener = useRef(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    close.current?.focus();
    const key = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', key);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', key);
      opener.current?.focus();
    };
  }, [open]);

  return (
    <>
      <button type="button" ref={opener} className="gift" onClick={() => setOpen(true)} aria-haspopup="dialog">
        <span className="gift-img">
          <img src="/img/ayna.jpg" alt="Led makyaj aynası" width="100" height="100" />
          <i aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.500v13l11-6.500Z" /></svg></i>
        </span>
        <span>
          <small>Size armağanımız</small>
          <b>Özel Ayna Hediye</b>
          <span className="gift-p">Tüm alışverişlerinizde ışıltınızı tamamlayacak led makyaj aynası hediye.</span>
          <span className="gift-go">Videoyu izle</span>
        </span>
      </button>
      {open && createPortal(
        <div className="vmod" role="dialog" aria-modal="true" aria-label="Özel Ayna Hediye" onClick={() => setOpen(false)}>
          <div className="vmod-box" onClick={(e) => e.stopPropagation()}>
            <div className="vmod-head">
              <b>Özel Ayna Hediye</b>
              <button type="button" ref={close} onClick={() => setOpen(false)} aria-label="Kapat">✕</button>
            </div>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${VIDEO}?autoplay=1&rel=0&playsinline=1`}
              title="LED makyaj aynası videosu"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
            <p>Örnek videodur; hediye edilen aynanın rengi ve modeli farklı olabilir.</p>
          </div>
        </div>,
        document.querySelector('.app') || document.body
      )}
    </>
  );
}
