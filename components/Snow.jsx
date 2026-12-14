'use client';

import { useEffect, useRef, useState } from 'react';

// Yılbaşı dönemi bitince (2 Ocak) kar kendiliğinden kapanır.
const END = Date.parse('2027-01-02T00:00:00+03:00');

export default function Snow() {
  const ref = useRef(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    setOn(Date.now() < END && !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w, h, flakes, frame, last = performance.now();
    const make = y => ({
      x: Math.random() * w, y: y ?? Math.random() * h,
      r: 1 + Math.random() * 2.4, v: 14 + Math.random() * 26, p: Math.random() * 6.28,
      c: Math.random() < 0.45 ? '147,149,151' : '187,189,192',
      a: 0.35 + Math.random() * 0.45,
    });
    const size = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * d; canvas.height = h * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      flakes = Array.from({ length: Math.min(70, Math.round(w / 14)) }, () => make());
    };
    const draw = now => {
      const dt = Math.min(now - last, 50) / 1000;
      last = now;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.v * dt;
        f.p += dt;
        f.x += Math.sin(f.p) * 10 * dt;
        if (f.y > h + 4) Object.assign(f, make(-4));
        ctx.fillStyle = `rgba(${f.c},${f.a})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, 6.29);
        ctx.fill();
      }
      frame = requestAnimationFrame(draw);
    };
    size();
    frame = requestAnimationFrame(draw);
    window.addEventListener('resize', size);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', size);
    };
  }, [on]);

  if (!on) return null;
  return <canvas ref={ref} className="snow" aria-hidden="true" />;
}
