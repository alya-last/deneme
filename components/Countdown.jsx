'use client';

import { useEffect, useState } from 'react';

// Kampanya 31 Aralık 2026 gece yarısı (Türkiye saati) biter.
const END = Date.parse('2027-01-01T00:00:00+03:00');

export default function Countdown() {
  const [left, setLeft] = useState(null);
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, Math.floor((END - Date.now()) / 1000)));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  if (!left) return null;
  const parts = [
    ['Gün', Math.floor(left / 86400)],
    ['Saat', Math.floor(left / 3600) % 24],
    ['Dakika', Math.floor(left / 60) % 60],
    ['Saniye', left % 60],
  ];
  return (
    <div className="count" role="timer">
      <p>Kampanyanın bitmesine</p>
      <div>
        {parts.map(([label, n]) => (
          <span key={label}>
            <b>{String(n).padStart(2, '0')}</b>
            <small>{label}</small>
          </span>
        ))}
      </div>
    </div>
  );
}
