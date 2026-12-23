'use client';

import { useEffect, useRef, useState } from 'react';

// Fotoğraf yüklenemezse kırık görsel yerine elmas işareti kalır.
export default function StoneArt({ photo, name }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && !img.naturalWidth) setFailed(true);
  }, []);
  if (!photo || failed) return <i aria-hidden="true" />;
  return <img loading="lazy" decoding="async" ref={ref} className="stone-photo" src={photo.src} alt={name + ' (temsili fotoğraf)'} referrerPolicy="no-referrer" onError={() => setFailed(true)} />;
}
