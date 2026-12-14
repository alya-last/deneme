'use client';

import { useEffect, useState } from 'react';

const LANGS = [['tr', 'TR'], ['en', 'EN'], ['ru', 'RU']];

export default function Lang() {
  const [lang, setLang] = useState('tr');
  useEffect(() => { try { setLang(localStorage.getItem('rb-dil') || 'tr'); } catch {} }, []);
  // sayfa yeniden açılır; böylece Türkçeye dönüşte metinler özgün haliyle gelir
  const pick = e => {
    try { localStorage.setItem('rb-dil', e.target.value); } catch {}
    window.location.reload();
  };
  return (
    <select className="lang" value={lang} onChange={pick} aria-label="Dil · Language · Язык" data-nocevir>
      {LANGS.map(([k, t]) => <option key={k} value={k}>{t}</option>)}
    </select>
  );
}
