'use client';

import { Fragment } from 'react';
import { useShop } from '@/components/ShopProvider';
import { css } from '@/lib/css';

export default function BagView() {
  const v = useShop();
  return (
    <>
      <section className="sec">
        <div className="sh">
          <h2>
            {"Sepetim"}
          </h2>
        </div>
        {' '}
        {v.noBag && (
          <>
            <div className="empty">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4.500 8.500h15l-1 12.500h-13Z" />
                <path d="M8.500 11V7a3.500 3.500 0 0 1 7 0v4" />
              </svg>
              <p>
                {"Sepetiniz henüz boş."}
              </p>
              <button className="btn solid" onClick={v.goAll}>
                {"Koleksiyonu keşfedin"}
              </button>
            </div>
            <h3 className="center">
              {"Öne çıkanlar"}
            </h3>
            <div className="grid">
              {(v.best || []).map((p, pIndex) => (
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
          </>
        )}
        {' '}
        {v.hasBag && (
          <>
            <div className="cart">
              <div>
                <div className="promise">
                  <div>
                    <b>
                      {"Ürünleriniz sizin için özel olarak üretilecek."}
                    </b>
                    <span>
                      {"Tahmini kargoya veriliş: "}
                      {v.ready}
                      {" (7 iş günü)"}
                    </span>
                  </div>
                </div>
                {' '}
                {(v.lines || []).map((l, lIndex) => (
                  <Fragment key={lIndex}>
                    <div className="line">
                      <img src={l?.img} alt={l?.name} />
                      <div className="lt">
                        <span className="nm">
                          {l?.name}
                        </span>
                        <small>
                          {l?.sub}
                        </small>
                        <b>
                          {l?.total}
                        </b>
                        <div className="row">
                          <div className="qty">
                            <button onClick={l?.dec} aria-label="Azalt">
                              {"−"}
                            </button>
                            <span>
                              {l?.qty}
                            </span>
                            <button onClick={l?.inc} aria-label="Artır">
                              {"+"}
                            </button>
                          </div>
                          <button className="link" onClick={l?.remove}>
                            {"Kaldır"}
                          </button>
                        </div>
                      </div>
                    </div>
                  </Fragment>
                ))}
                {' '}
                <div className="giftw">
                  <button className="chk" onClick={v.tBagGift} aria-pressed={v.bagGift}>
                    <span>
                      {v.bagGiftMark}
                    </span>
                    {"İmza hediye kutusu ve not kartı · ücretsiz"}
                  </button>
                  {v.bagGift && (
                    <>
                      <textarea onChange={v.onNote} value={v.note ?? ''} maxLength={140} placeholder="Not kartına yazılacak mesaj" aria-label="Not kartı mesajı" />
                    </>
                  )}
                </div>
              </div>
              {' '}
              <aside className="sum">
                <h3>
                  {"Sipariş özeti"}
                </h3>
                <div className="kv">
                  <span>
                    {"Liste tutarı"}
                  </span>
                  <span>
                    {v.gross}
                  </span>
                </div>
                <div className="kv red">
                  <span>
                    {"Yılbaşı indirimi"}
                  </span>
                  <span>
                    {"−"}
                    {v.saved}
                  </span>
                </div>
                <div className="kv">
                  <span>
                    {"Sigortalı kargo"}
                  </span>
                  <span>
                    {"Ücretsiz"}
                  </span>
                </div>
                <div className="kv">
                  <span>
                    {"İmza kutu"}
                  </span>
                  <span>
                    {"Ücretsiz"}
                  </span>
                </div>
                <div className="kv tot">
                  <span>
                    {"Toplam"}
                  </span>
                  <span>
                    {v.total}
                  </span>
                </div>
                <p className="small">
                  {"3 taksit ile aylık "}
                  {v.third}
                  {" (örnek)"}
                </p>
                <button className="btn solid" onClick={v.goCheckout}>
                  {"Güvenli ödemeye geç"}
                </button>
                <button className="btn ghost" onClick={v.goAll}>
                  {"Alışverişe devam"}
                </button>
                <ul className="usp col">
                  <li>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M2.500 6h11v11h-11zM13.500 10h4.500l3.500 3.500V17h-8" />
                      <circle cx="7" cy="18" r="1.800" />
                      <circle cx="17" cy="18" r="1.800" />
                    </svg>
                    {"Ücretsiz sigortalı teslimat"}
                  </li>
                  <li>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M8 5 4 9l4 4" />
                      <path d="M4 9h10a6 6 0 0 1 0 12h-3" />
                    </svg>
                    {"14 gün iade (standart dışı ölçü hariç)"}
                  </li>
                  <li>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 5h16v11H10l-5 4v-4H4Z" />
                    </svg>
                    {"WhatsApp: +90 530 264 58 15"}
                  </li>
                </ul>
              </aside>
            </div>
            {' '}
            {v.hasRecs && (
              <>
                <div className="sh mt48">
                  <h2>
                    {"Bunları da ekleyebilirsiniz"}
                  </h2>
                </div>
                <div className="grid">
                  {(v.recs || []).map((p, pIndex) => (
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
              </>
            )}
          </>
        )}
      </section>
    </>
  );
}
