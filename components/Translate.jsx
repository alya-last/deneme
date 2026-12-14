'use client';

import { useEffect } from 'react';
import { translator } from '@/lib/i18n';

// Prototip çevirisi: ekrandaki Türkçe metinleri sözlükten değiştirir.
const ATTRS = ['placeholder', 'aria-label', 'title', 'alt'];
const SKIP = 'script,style,textarea,[data-nocevir]';

export default function Translate() {
  useEffect(() => {
    let lang = 'tr';
    try { lang = localStorage.getItem('rb-dil') || 'tr'; } catch {}
    if (lang !== 'en' && lang !== 'ru') return;
    document.documentElement.lang = lang;
    const tr = translator(lang);
    const text = node => {
      if (node.parentElement?.closest(SKIP)) return;
      // sayaçtaki "Saat" süre demek, menüdeki "Saat" ise kol saati
      const next = node.nodeValue === 'Saat' && node.parentElement.closest('.count')
        ? (lang === 'en' ? 'Hours' : 'Часов')
        : tr(node.nodeValue);
      if (next !== node.nodeValue) node.nodeValue = next;
    };
    const attrs = el => {
      if (el.closest(SKIP)) return;
      for (const a of ATTRS) {
        const v = el.getAttribute(a);
        if (!v) continue;
        const next = tr(v);
        if (next !== v) el.setAttribute(a, next);
      }
    };
    const walk = root => {
      if (root.nodeType === 3) return text(root);
      if (root.nodeType !== 1) return;
      attrs(root);
      root.querySelectorAll('*').forEach(attrs);
      const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = w.nextNode())) text(n);
    };
    walk(document.body);
    const watch = new MutationObserver(list => list.forEach(m => {
      if (m.type === 'characterData') text(m.target);
      else if (m.type === 'attributes') attrs(m.target);
      else m.addedNodes.forEach(walk);
    }));
    watch.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    return () => watch.disconnect();
  }, []);
  return null;
}
