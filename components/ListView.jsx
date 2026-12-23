'use client';

import { Fragment, useState } from 'react';
import { byId } from '@/lib/data';
import Countdown from '@/components/Countdown';
import { useShop } from '@/components/ShopProvider';
import { css } from '@/lib/css';

const GROUPS = [
  { key: 'price', title: 'Fiyat (indirimli)', options: [
    ['low', '₺75.000 altı', p => p.price && p.price < 75000],
    ['mid', '₺75.000 – ₺100.000', p => p.price >= 75000 && p.price < 100000],
    ['high', '₺100.000 – ₺200.000', p => p.price >= 100000 && p.price < 200000],
    ['top', '₺200.000 üzeri', p => p.price >= 200000],
  ] },
  { key: 'col', title: 'Koleksiyon', options: ['Black Orchid', 'Salsa', 'White Dreams', 'Roberto Bravo'].map(c => [c, c, p => p.col === c]) },
  { key: 'buy', title: 'Satın alma', options: [
    ['cart', 'Sepete eklenebilir', p => !!p.price],
    ['ask', 'Fiyat için iletişim', p => !p.price],
  ] },
];

// Aynı gruptaki seçimler "veya", gruplar arası "ve" ile birleşir.
const matches = (product, picked, skip) =>
  GROUPS.every(g => g.key === skip || !picked[g.key]?.length || g.options.some(([id, , test]) => picked[g.key].includes(id) && test(product)));

export default function ListView() {
  const v = useShop();
  const [picked, setPicked] = useState({});
  const [open, setOpen] = useState(false);
  const inCategory = v.list.map(p => byId(p.id));
  const list = v.list.filter(p => matches(byId(p.id), picked));
  const active = GROUPS.flatMap(g => g.options.filter(([id]) => picked[g.key]?.includes(id)).map(([id, label]) => ({ group: g.key, id, label })));
  const toggle = (key, id) => setPicked(s => ({ ...s, [key]: s[key]?.includes(id) ? s[key].filter(x => x !== id) : [...(s[key] || []), id] }));
  return (
    <>
      <div className="lban">
        <div className="lban-t">
          <small>Yılbaşı ayrıcalığı</small>
          <b>Tüm koleksiyonlarda %50</b>
          <span>10–31 Aralık 2026</span>
          <Countdown />
        </div>
        <img loading="lazy" decoding="async" src="/img/hands_top.jpg" alt="Roberto Bravo yüzük ve bileklikler" />
      </div>
      <div className="vitrin">
        <div className="vitrin-head">
          <span className="eyb">{v.plpSub || 'El işçiliği mücevher'}</span>
          <h1>{v.plpTitle}</h1>
          <span className="vitrin-line" aria-hidden="true">◆</span>
        </div>
        <nav className="arches" aria-label="Kategoriler">
          {(v.filters || []).map((f, i) => (
            <button key={f.t} className="arch" onClick={f.pick} aria-pressed={f.on} style={{ '--i': i }}>
              <span className="arch-frame">
                <img loading="lazy" decoding="async" src={f.img} alt="" />
              </span>
              <span className="arch-name">
                {f.t}
                <sup>{f.count}</sup>
              </span>
            </button>
          ))}
        </nav>
        <div className="vitrin-bar">
          <button className="filter-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="filtreler">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M3 6h18M6 12h12M10 18h4" />
            </svg>
            Filtrele{active.length > 0 && <b>{active.length}</b>}
          </button>
          <p aria-live="polite">{list.length} parça</p>
          <label className="sort-select">
            Sırala
            <select value={v.sorts.findIndex(f => f.on)} onChange={e => v.sorts[+e.target.value].pick()}>
              {v.sorts.map((f, i) => (
                <option key={f.t} value={i}>{f.t}</option>
              ))}
            </select>
          </label>
        </div>
        {open && (
          <div className="filter-panel" id="filtreler">
            {GROUPS.map(g => (
              <fieldset key={g.key}>
                <legend>{g.title}</legend>
                {g.options.map(([id, label, test]) => {
                  const count = inCategory.filter(p => matches(p, picked, g.key) && test(p)).length;
                  const on = !!picked[g.key]?.includes(id);
                  return (
                    <label key={id} className={!count && !on ? 'none' : ''}>
                      <input type="checkbox" checked={on} disabled={!count && !on} onChange={() => toggle(g.key, id)} />
                      <span>{label}</span>
                      <small>{count}</small>
                    </label>
                  );
                })}
              </fieldset>
            ))}
          </div>
        )}
        {active.length > 0 && (
          <div className="filter-tags">
            {active.map(a => (
              <button key={a.group + a.id} onClick={() => toggle(a.group, a.id)} aria-label={a.label + ' filtresini kaldır'}>
                {a.label} ✕
              </button>
            ))}
            <button className="link" onClick={() => setPicked({})}>Tümünü temizle</button>
          </div>
        )}
      </div>
      <section className="sec tight">
        {!list.length && (
          <div className="filter-empty">
            <p>Bu seçimlerle eşleşen parça yok.</p>
            <button className="btn ghost" onClick={() => setPicked({})}>Filtreleri temizle</button>
          </div>
        )}
        <div className="grid">
          {list.map((p, pIndex) => (
            <Fragment key={pIndex}>
              <div className="card">
                <button className="ph" onClick={p?.open} aria-label={p?.name}>
                  <img loading="lazy" decoding="async" src={p?.img} alt={p?.name} style={css(p?.fit)} />
                  {p?.hasAlt && (
                    <>
                      <img loading="lazy" decoding="async" className="alt" src={p?.alt} alt="" referrerPolicy="no-referrer" />
                    </>
                  )}
                </button>
                {p?.priced && (
                  <>
                    <span className="hang">
                      <i />
                      <span className="hb">
                        <b>
                          {"%"}
                          {p?.off}
                        </b>
                        <small>
                          {"indirim"}
                        </small>
                      </span>
                    </span>
                  </>
                )}
                <button className="fav" onClick={p?.fav} aria-pressed={p?.liked} aria-label="Favorilere ekle">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 20s-7.500-4.600-7.500-10.200A4.100 4.100 0 0 1 12 7.500a4.100 4.100 0 0 1 7.500 2.300C19.500 15.400 12 20 12 20Z" />
                  </svg>
                </button>
                <button className="cname" onClick={p?.open}>
                  {p?.name}
                </button>
                <span className="cpr">
                  <s>
                    {p?.old}
                  </s>
                  <b>
                    {p?.price}
                  </b>
                </span>
                <button className={'quick' + (p?.oos ? ' oos' : '')} onClick={p?.add}>{p?.oos ? (<><small>Stokta yok</small><b>Sipariş ver</b></>) : p?.quickLabel}</button>
              </div>
            </Fragment>
          ))}
        </div>
      </section>
      <section className="help">
        <h3>
          {"Yardım ister misiniz?"}
        </h3>
        <p>
          {"Ölçü, taş ya da özel istek için danışmana yazın."}
        </p>
        <div className="row c">
          <a className="btn solid" href="https://wa.me/905302645815" target="_blank" rel="noopener">
            {"WhatsApp danışman"}
          </a>
          <button className="btn ghost" onClick={v.oBook}>
            {"Randevu alın"}
          </button>
        </div>
      </section>
    </>
  );
}
