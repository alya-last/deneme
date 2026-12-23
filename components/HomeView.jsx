'use client';

import { Fragment } from 'react';
import Countdown from '@/components/Countdown';
import HomePopup from '@/components/HomePopup';
import { Gifts, Marrakech, SalsaShelf, Services, Showcase, Silver, Trust } from '@/components/HomeExtras';
import { useShop } from '@/components/ShopProvider';
import { css } from '@/lib/css';

export default function HomeView() {
  const v = useShop();
  return (
    <>
      <HomePopup />
      <section className="mast">
        <button className="mast-img" onClick={v.goSale} aria-label="Tüm koleksiyonlarda %50 indirim, 10–31 Aralık 2026">
          <picture>
            <source media="(max-width:900px)" srcSet="/img/camp_m.jpg" />
            <img src="/img/camp_d.jpg" alt="Tüm koleksiyonlarda %50 indirim" />
          </picture>
        </button>
        <div className="mast-buy">
          <Countdown />
          <ul>
            {(v.best || []).slice(0, 3).map((p, i) => (
              <li key={i}>
                <button className="mast-ph" onClick={p.open} aria-label={p.name}>
                  <img src={p.img} alt="" style={css(p.fit)} />
                </button>
                <button className="mast-t" onClick={p.open}>
                  <b>{p.name}</b>
                  <span><s>{p.old}</s> {p.price}</span>
                </button>
                <button className="mast-add" onClick={p.add}>Ekle</button>
              </li>
            ))}
          </ul>
          <button className="mast-all" onClick={v.goSale}>Tüm indirimli ürünleri gör</button>
        </div>
      </section>
      <Trust />
      <section className="sec">
        <div className="sh">
          <h2>
            {"Kategoriler"}
          </h2>
        </div>
        <div className="tiles">
          <button className="tile" onClick={v.goRing}>
            <span>
              <img src="/img/p1.jpg" alt="Yüzük" />
            </span>
            {"Yüzük"}
          </button>
          <button className="tile" onClick={v.goEar}>
            <span>
              <img loading="lazy" decoding="async" src="/img/p2.jpg" alt="Küpe" />
            </span>
            {"Küpe"}
          </button>
          <button className="tile" onClick={v.goNeck}>
            <span>
              <img loading="lazy" decoding="async" src="/img/p3.jpg" alt="Kolye" />
            </span>
            {"Kolye"}
          </button>
          <button className="tile" onClick={v.goWrist}>
            <span>
              <img loading="lazy" decoding="async" src="/img/brace.jpg" alt="Bileklik" />
            </span>
            {"Bileklik"}
          </button>
          <button className="tile" onClick={v.goWatch}>
            <span>
              <img loading="lazy" decoding="async" src="/img/watch.jpg" alt="Saat" />
            </span>
            {"Saat"}
          </button>
        </div>
      </section>
      <Showcase />
      <SalsaShelf />
      <Marrakech />
      <Gifts />
      <section className="sec">
        <div className="sh">
          <h2>
            {"Black Orchid koleksiyonu"}
          </h2>
          <button className="link" onClick={v.goAll}>
            {"Tümünü görün"}
          </button>
        </div>
        <div className="grid">
          {(v.best || []).map((p, pIndex) => (
            <Fragment key={pIndex}>
              <div className="card">
                <button className="ph" onClick={p?.open} aria-label={p?.name}>
                  <img loading="lazy" decoding="async" src={p?.img} alt={p?.name} style={css(p?.fit)} />
                  {p?.hasAlt && (
                    <>
                      <img loading="lazy" decoding="async" className="alt" src={p?.alt} alt="" />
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
      <section className="media">
        <img loading="lazy" decoding="async" src="/img/hands_top.jpg" alt="Roberto Bravo yüzük ve bileklikler" />
        <div>
          <h2>
            {"Siparişinize özel üretim"}
          </h2>
          <p>
            {"Ürününüz sizin için özel olarak üretilmektedir. Tahmini üretim süresi 7 iş günüdür. Teslimat ücretsiz ve sigortalıdır."}
          </p>
          <button className="btn ghost" onClick={v.goAll}>
            {"Ürünleri inceleyin"}
          </button>
        </div>
      </section>
      <Services />
      <button className="hero wide" onClick={v.goAll} aria-label="El yapımı eşsiz mücevherler">
        <img loading="lazy" decoding="async" className="d" src="/img/brand_d.jpg" alt="El yapımı eşsiz mücevherler" />
        <img loading="lazy" decoding="async" className="m" src="/img/brand_m.jpg" alt="El yapımı eşsiz mücevherler" />
      </button>
      <section className="story">
        <h2>
          {"Roberto Bravo"}
        </h2>
        <p>
          {"Kamar ailesinin üç kuşaklık kuyumculuk geleneği 1998’de İstanbul’da Roberto Bravo markasına dönüştü. Sıcak mine, markanın ayırt edici tekniğidir."}
        </p>
        <a className="link" href="https://www.robertobravo.com/kurumsal/tarihce" target="_blank" rel="noopener">
          {"Tarihçe"}
        </a>
      </section>
      <Silver />
    </>
  );
}
