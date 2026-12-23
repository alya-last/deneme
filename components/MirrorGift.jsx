'use client';

import { useState } from 'react';
import VideoModal from '@/components/VideoModal';

// Örnek video (üç kanatlı LED ayna). Gerçek ayna videosu gelince yalnızca bu kimlik değişir.
export const MIRROR_VIDEO = 'QFZBHlKeTc8';

export default function MirrorGift() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="gift" onClick={() => setOpen(true)} aria-haspopup="dialog">
        <span className="gift-img">
          <img loading="lazy" decoding="async" src="/img/ayna.jpg" alt="Led makyaj aynası" width="100" height="100" />
          <i aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.500v13l11-6.500Z" /></svg></i>
        </span>
        <span>
          <small>Size armağanımız</small>
          <b>Özel Ayna Hediye</b>
          <span className="gift-p">Tüm alışverişlerinizde ışıltınızı tamamlayacak led makyaj aynası hediye.</span>
          <span className="gift-go">Videoyu izle</span>
        </span>
      </button>
      {open && (
        <VideoModal id={MIRROR_VIDEO} title="Özel Ayna Hediye" onClose={() => setOpen(false)}>
          <em className="vmod-n">Örnek videodur; hediye edilen aynanın rengi ve modeli farklı olabilir.</em>
        </VideoModal>
      )}
    </>
  );
}
