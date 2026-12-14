'use client';

import { COLLECTIONS } from '@/lib/collections';
import { Fragment } from 'react';
import Lang from '@/components/Lang';
import { useShop } from '@/components/ShopProvider';
import { css } from '@/lib/css';

export default function Header() {
  const v = useShop();
  return (
    <>
      <div className="strip">
        <span className="xmas">{"Yeni yıla özel · Tüm koleksiyonlarda %50"}</span>
      </div>
      <header className={v.topCls}>
        <div className="bar">
          <div className="side">
            <button className="ib mob" onClick={v.oMenu} aria-label="Menü">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 7h18M3 12h18M3 17h18" />
              </svg>
            </button>
            <button className="ib desk" onClick={v.oStore} aria-label="Mağazalar">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 21s7-6.200 7-11.500a7 7 0 1 0-14 0C5 14.800 12 21 12 21Z" />
                <circle cx="12" cy="9.500" r="2.500" />
              </svg>
            </button>
            <button className="tx desk" onClick={v.oBook}>
              {"Randevu"}
            </button>
            <Lang />
          </div>
          {' '}
          <button className="logo" onClick={v.goHome} aria-label="Roberto Bravo ana sayfa">
            <img className="mono" src="/img/mono.png" alt="" />
            <img className="word" src="/img/logod.png" alt="Roberto Bravo" />
          </button>
          {' '}
          <div className="side r">
            <button className="ib" onClick={v.oSearch} aria-label="Ara">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="6.500" />
                <path d="m16 16 4.500 4.500" />
              </svg>
            </button>
            <button className="ib desk" onClick={v.oWish} aria-label="Favoriler">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 20s-7.500-4.600-7.500-10.200A4.100 4.100 0 0 1 12 7.500a4.100 4.100 0 0 1 7.500 2.300C19.500 15.400 12 20 12 20Z" />
              </svg>
              {v.hasWish && (
                <>
                  <b className="badge">
                    {v.wishCount}
                  </b>
                </>
              )}
            </button>
            <button className="ib" onClick={v.oBag} aria-label="Sepet">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4.500 8.500h15l-1 12.500h-13Z" />
                <path d="M8.500 11V7a3.500 3.500 0 0 1 7 0v4" />
              </svg>
              {v.hasBag && (
                <>
                  <b className="badge">
                    {v.bagCount}
                  </b>
                </>
              )}
            </button>
          </div>
        </div>
        {' '}
        <nav className="nav" onMouseLeave={v.megaOff}>
          <button className="red" onClick={v.goSale} onMouseEnter={v.megaOff}>
            {"Yılbaşı Işıltısı"}
          </button>
          {' '}
          <button onClick={v.goAll} onMouseEnter={v.mCol}>
            {"Koleksiyonlar"}
          </button>
          {' '}
          <button onClick={v.goRing} onMouseEnter={v.mRing}>
            {"Yüzük"}
          </button>
          {' '}
          <button onClick={v.goEar} onMouseEnter={v.mEar}>
            {"Küpe"}
          </button>
          {' '}
          <button onClick={v.goNeck} onMouseEnter={v.mNeck}>
            {"Kolye"}
          </button>
          {' '}
          <button onClick={v.goWrist} onMouseEnter={v.megaOff}>
            {"Bileklik"}
          </button>
          {' '}
          <button onClick={v.goWatch} onMouseEnter={v.megaOff}>
            {"Saat"}
          </button>
          {' '}
          <a href="https://935byrobertobravo.com" target="_blank" rel="noopener">
            {"Gümüş"}
          </a>
          {' '}
          {v.megaCol && (
            <>
              <div className="mega cols">
                {COLLECTIONS.map(c => (
                  <a key={c.href} href={c.href} {...(c.href.startsWith('/') ? {} : { target: '_blank', rel: 'noopener' })}>
                    <span aria-hidden="true">{c.img ? <img src={c.img} alt="" loading="lazy" referrerPolicy="no-referrer" /> : c.name[0]}</span>
                    <b lang="en">{c.name}</b>
                  </a>
                ))}
              </div>
            </>
          )}
          {' '}
          {v.hasMega && (
            <>
              <div className="mega">
                <div className="mt">
                  <h3>
                    {v.megaTitle}
                  </h3>
                  <button className="link" onClick={v.megaAll}>
                    {"Tümünü görün"}
                  </button>
                </div>
                {(v.megaList || []).map((p, pIndex) => (
                  <Fragment key={pIndex}>
                    <button className="mi" onClick={p?.open}>
                      <span>
                        <img src={p?.img} alt="" style={css(p?.fit)} />
                      </span>
                      {p?.name}
                    </button>
                  </Fragment>
                ))}
              </div>
            </>
          )}
        </nav>
      </header>
    </>
  );
}
