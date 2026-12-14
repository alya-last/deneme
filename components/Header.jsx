'use client';

import { Fragment } from 'react';
import { useShop } from '@/components/ShopProvider';
import { css } from '@/lib/css';

export default function Header() {
  const v = useShop();
  return (
    <>
      <div className="strip">
        {"10–31 Aralık 2026 tarihleri arasında tüm koleksiyonlarda %50 indirim"}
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
                <a href="https://www.robertobravo.com/tubogas" target="_blank" rel="noopener">
                  <span lang="en">
                    {"Tubogas"}
                  </span>
                </a>
                <a href="https://www.robertobravo.com/salsa" target="_blank" rel="noopener">
                  <span lang="en">
                    {"Salsa"}
                  </span>
                </a>
                <a href="https://www.robertobravo.com/marrakech" target="_blank" rel="noopener">
                  <span lang="en">
                    {"Marrakech"}
                  </span>
                </a>
                <a href="https://www.robertobravo.com/bigo" target="_blank" rel="noopener">
                  <span lang="en">
                    {"Bigo"}
                  </span>
                </a>
                <a href="https://www.robertobravo.com/global-warming" target="_blank" rel="noopener">
                  <span lang="en">
                    {"Global Warming"}
                  </span>
                </a>
                <a href="https://www.robertobravo.com/soul-dance" target="_blank" rel="noopener">
                  <span lang="en">
                    {"Soul Dance"}
                  </span>
                </a>
                <a href="https://www.robertobravo.com/white-dreams" target="_blank" rel="noopener">
                  <span lang="en">
                    {"White Dreams"}
                  </span>
                </a>
                <a href="https://www.robertobravo.com/gallica" target="_blank" rel="noopener">
                  <span lang="en">
                    {"Gallica"}
                  </span>
                </a>
                <a href="https://www.robertobravo.com/anatolian-carpets" target="_blank" rel="noopener">
                  <span lang="en">
                    {"Kilim Collection"}
                  </span>
                </a>
                <a href="https://www.robertobravo.com/noahs-ark" target="_blank" rel="noopener">
                  <span lang="en">
                    {"Noah’s Ark"}
                  </span>
                </a>
                <a href="https://www.robertobravo.com/le-grand-bleu" target="_blank" rel="noopener">
                  <span lang="en">
                    {"Le Grand Bleu"}
                  </span>
                </a>
                <a href="https://www.robertobravo.com/cool" target="_blank" rel="noopener">
                  <span lang="en">
                    {"Cool"}
                  </span>
                </a>
                <a href="https://www.robertobravo.com/black-orchid" target="_blank" rel="noopener">
                  <span lang="en">
                    {"Black Orchid"}
                  </span>
                </a>
                <a href="https://www.robertobravo.com/naviblue" target="_blank" rel="noopener">
                  <span lang="en">
                    {"Naviblue"}
                  </span>
                </a>
                <a href="https://www.robertobravo.com/monarch-butterfly" target="_blank" rel="noopener">
                  <span lang="en">
                    {"Monarch Butterfly"}
                  </span>
                </a>
                <a href="https://www.robertobravo.com/swan-lake" target="_blank" rel="noopener">
                  <span lang="en">
                    {"Swan Lake"}
                  </span>
                </a>
                <a href="https://www.robertobravo.com/attach" target="_blank" rel="noopener">
                  <span lang="en">
                    {"Attach"}
                  </span>
                </a>
                <a href="https://www.robertobravo.com/pied-de-poule" target="_blank" rel="noopener">
                  <span lang="en">
                    {"Pied de Poule"}
                  </span>
                </a>
                <a href="https://www.robertobravo.com/black-magic" target="_blank" rel="noopener">
                  <span lang="en">
                    {"Black Magic"}
                  </span>
                </a>
                <a href="https://www.robertobravo.com/reborn" target="_blank" rel="noopener">
                  <span lang="en">
                    {"Reborn"}
                  </span>
                </a>
                <a href="https://www.robertobravo.com/eyes-on-you" target="_blank" rel="noopener">
                  <span lang="en">
                    {"Eyes on You"}
                  </span>
                </a>
                <a href="https://www.robertobravo.com/art-deco" target="_blank" rel="noopener">
                  <span lang="en">
                    {"Art Deco"}
                  </span>
                </a>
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
