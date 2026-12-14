'use client';

import { Fragment } from 'react';
import { useShop } from '@/components/ShopProvider';
import { css } from '@/lib/css';

export default function ListView() {
  const v = useShop();
  return (
    <>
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
                <img src={f.img} alt="" />
              </span>
              <span className="arch-name">
                {f.t}
                <sup>{f.count}</sup>
              </span>
            </button>
          ))}
        </nav>
        <div className="vitrin-bar">
          <p aria-live="polite">{v.plpCount}</p>
          <div className="sorter" role="group" aria-label="Sıralama">
            {(v.sorts || []).map(f => (
              <button key={f.t} onClick={f.pick} aria-pressed={f.on}>
                {f.t}
              </button>
            ))}
          </div>
        </div>
      </div>
      <section className="sec tight">
        <div className="grid">
          {(v.list || []).map((p, pIndex) => (
            <Fragment key={pIndex}>
              <div className="card">
                <button className="ph" onClick={p?.open} aria-label={p?.name}>
                  <img src={p?.img} alt={p?.name} style={css(p?.fit)} />
                  {p?.hasAlt && (
                    <>
                      <img className="alt" src={p?.alt} alt="" />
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
                <button className="quick" onClick={p?.add}>
                  {p?.quickLabel}
                </button>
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
