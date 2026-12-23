'use client';

import { useEffect, useRef, useState } from 'react';

const FILE = 'https://commons.wikimedia.org/wiki/Special:FilePath/';
// Resmi logo dosyaları (Wikimedia Commons). N Kolay için uygun dosya yok, adı yazılır.
const LOGOS = {
  iyzico: 'Iyzico_logo.svg',
  Visa: 'Visa_Inc._logo_%282021%E2%80%93present%29.svg',
  Mastercard: 'Mastercard_2019_logo.svg',
  Troy: 'Troy-logo-sloganli.png?width=250',
};

export default function PayLogo({ name }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && !img.naturalWidth) setFailed(true);
  }, []);
  if (!LOGOS[name] || failed) return <span lang={name.includes('Havale') ? undefined : 'en'}>{name}</span>;
  return <img loading="lazy" decoding="async" ref={ref} src={FILE + LOGOS[name]} alt={name} referrerPolicy="no-referrer" onError={() => setFailed(true)} />;
}
