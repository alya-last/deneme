'use client';

import { Fragment } from 'react';
import Timeline from '@/components/Timeline';
import { useShop } from '@/components/ShopProvider';
import { css } from '@/lib/css';

export default function BagView() {
  const v = useShop();
  return (
    <>
      <section className="sec">
        <div className="od-head bag-head">
          <span className="eyb">{v.hasBag ? v.bagCount + ' özel parça' : 'Kişisel seçkiniz'}</span>
          <h1>Seçkim</h1>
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
                {"Seçkiniz henüz boş."}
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
          </>
        )}
        {' '}
        {v.hasBag && (
          <>
            <ol className="bag-path" aria-label="Sipariş adımları">
              {['Seçki', 'Teslimat', 'Ödeme', 'Onay'].map((t, i) => (
                <li key={t} aria-current={i ? undefined : 'step'}>{t}</li>
              ))}
            </ol>
            <div className="od-grid">
              <div className="bag-main">
                {v.lines.map(l => (
                  <article className="bag-item" key={l.key}>
                    <button className="bag-photo" onClick={l.open} aria-label={l.name + ' sayfasını açın'}>
                      <img loading="lazy" decoding="async" src={l.img} alt="" />
                    </button>
                    <div>
                      <h3>{l.name}</h3>
                      <small>{l.sub}</small>
                      {l.size && (
                        <label className="bag-size">
                          Yüzük ölçüsü
                          <select value={l.size} onChange={e => l.setSize(+e.target.value)}>
                            {v.sizes.map(z => (
                              <option key={z.n} value={z.n}>{z.n}</option>
                            ))}
                          </select>
                        </label>
                      )}
                      <div className="row">
                        <div className="qty">
                          <button onClick={l.dec} aria-label="Azalt">−</button>
                          <span>{l.qty}</span>
                          <button onClick={l.inc} aria-label="Artır">+</button>
                        </div>
                        <button className="link" onClick={l.toFav}>Favorilere taşı</button>
                        <button className="link" onClick={l.remove}>Kaldır</button>
                      </div>
                    </div>
                    <div className="bag-price">
                      <s>{l.old}</s>
                      <b>{l.total}</b>
                    </div>
                  </article>
                ))}

                <div className="bag-gift">
                  <button className="chk" onClick={v.tBagGift} aria-pressed={v.bagGift}>
                    <span>{v.bagGiftMark}</span>
                    İmza hediye kutusu ve not kartı · ücretsiz
                  </button>
                  {v.bagGift && (
                    <div className="bag-note">
                      <label>
                        Not kartı mesajı
                        <textarea rows={4} onChange={v.onNote} value={v.note} maxLength={140} placeholder="Mesajınızı yazın" />
                        <small>{v.note.length}/140</small>
                      </label>
                      <div className="bag-card" aria-hidden="true">
                        <p>{v.note || 'Mesajınız burada görünecek'}</p>
                        <span>Roberto Bravo</span>
                      </div>
                    </div>
                  )}
                </div>

                <h3>Eserinizin hazırlanışı</h3>
                <Timeline steps={v.steps} />
              </div>

              <aside className="od-ticket">
                <h3>Seçki özeti</h3>
                <div className="kv"><span>Liste tutarı</span><span>{v.gross}</span></div>
                <div className="kv red"><span>Yılbaşı ayrıcalığı</span><span>−{v.saved}</span></div>
                <div className="kv"><span>Sigortalı kargo</span><span>Ücretsiz</span></div>
                <div className="kv"><span>İmza hediye kutusu</span><span>İkramımız</span></div>
                <div className="od-cut" aria-hidden="true" />
                <div className="kv tot"><span>Toplam</span><span>{v.total}</span></div>
                <p className="small">3 taksit ile aylık {v.third} (örnek)</p>
                <button className="btn solid" onClick={v.goCheckout}>Siparişi tamamlayın</button>
                <button className="btn ghost" onClick={v.goAll}>Koleksiyona dönün</button>
                <p className="od-ready">Öngörülen gönderim <b>{v.ready}</b></p>
              </aside>
            </div>

            {v.hasRecs && (
              <>
                <div className="sh mt48">
                  <h2>Seçkinizi tamamlayın</h2>
                </div>
                <div className="grid">
                  {(v.recs || []).map((p, pIndex) => (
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
              </>
            )}
          </>
        )}
      </section>
    </>
  );
}
