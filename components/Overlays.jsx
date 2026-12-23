'use client';

import { Fragment, useEffect, useState } from 'react';
import RingCamera from '@/components/RingCamera';
import { COLLECTIONS } from '@/lib/collections';
import StoreFinder from '@/components/StoreFinder';
import { useShop } from '@/components/ShopProvider';
import { css } from '@/lib/css';

export default function Overlays() {
  const v = useShop();
  const [cam, setCam] = useState(false);
  useEffect(() => { if (!v.vSize) setCam(false); }, [v.vSize]);
  return (
    <>
      {v.vBag && (
        <>
          <div className="ov">
            <button className="scrim" onClick={v.close} aria-label="Kapat" />
            <div className="dr" role="dialog" aria-label="Sepetim">
              <div className="drh">
                <h3>
                  {"Sepetim ("}
                  {v.bagCount}
                  {")"}
                </h3>
                <button className="ib" onClick={v.close} aria-label="Kapat">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5l14 14M19 5 5 19" />
                  </svg>
                </button>
              </div>
              <div className="drb">
                {v.noBag && (
                  <>
                    <div className="empty">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4.500 8.500h15l-1 12.500h-13Z" />
                        <path d="M8.500 11V7a3.500 3.500 0 0 1 7 0v4" />
                      </svg>
                      <p>
                        {"Sepetiniz boş."}
                      </p>
                      <button className="btn solid" onClick={v.goAll}>
                        {"Koleksiyonu keşfedin"}
                      </button>
                    </div>
                  </>
                )}
                {' '}
                {v.hasBag && (
                  <>
                    <div className="free">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2.500 6h11v11h-11zM13.500 10h4.500l3.500 3.500V17h-8" />
                        <circle cx="7" cy="18" r="1.800" />
                        <circle cx="17" cy="18" r="1.800" />
                      </svg>
                      {"Ücretsiz sigortalı kargo sepetinizde"}
                      <i />
                    </div>
                    <div className="promise">
                      <div>
                        <b>
                          {"Sizin için özel üretilecek."}
                        </b>
                        <span>
                          {"Tahmini kargo: "}
                          {v.ready}
                          {" · 7 iş günü"}
                        </span>
                      </div>
                    </div>
                    {(v.lines || []).map((l, lIndex) => (
                      <Fragment key={lIndex}>
                        <div className="line">
                          <img loading="lazy" decoding="async" src={l?.img} alt={l?.name} />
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
                  </>
                )}
                {' '}
                {v.hasRecs && (
                  <>
                    <h4>
                      {"Bunları da ekleyebilirsiniz"}
                    </h4>
                    <div className="rail">
                      {(v.recs || []).map((p, pIndex) => (
                        <Fragment key={pIndex}>
                          <div className="rc">
                            <button onClick={p?.open}>
                              <span>
                                <img loading="lazy" decoding="async" src={p?.img} alt="" style={css(p?.fit)} />
                              </span>
                              <b>
                                {p?.name}
                              </b>
                              <em>
                                {p?.price}
                              </em>
                            </button>
                            <button className="add" onClick={p?.add}>
                              {"+ Ekle"}
                            </button>
                          </div>
                        </Fragment>
                      ))}
                    </div>
                  </>
                )}
              </div>
              {v.hasBag && (
                <>
                  <div className="drf">
                    <div className="kv red">
                      <span>
                        {"Yılbaşı ayrıcalığı"}
                      </span>
                      <span>
                        {v.saved}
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
                    <button className="btn solid" onClick={v.goCheckout}>
                      {"Ödemeye geç"}
                    </button>
                    <button className="link" onClick={v.goBag}>
                      {"Sepeti görüntüle"}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </>
      )}
      {v.vWish && (
        <>
          <div className="ov">
            <button className="scrim" onClick={v.close} aria-label="Kapat" />
            <div className="dr" role="dialog" aria-label="Favorilerim">
              <div className="drh">
                <h3>
                  {"Favorilerim"}
                </h3>
                <button className="ib" onClick={v.close} aria-label="Kapat">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5l14 14M19 5 5 19" />
                  </svg>
                </button>
              </div>
              <div className="drb">
                {v.noWish && (
                  <>
                    <div className="empty">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 20s-7.500-4.600-7.500-10.200A4.100 4.100 0 0 1 12 7.500a4.100 4.100 0 0 1 7.500 2.300C19.500 15.400 12 20 12 20Z" />
                      </svg>
                      <p>
                        {"Henüz favoriniz yok. Kalbe dokunarak ekleyin."}
                      </p>
                      <button className="btn solid" onClick={v.goAll}>
                        {"Keşfedin"}
                      </button>
                    </div>
                  </>
                )}
                {(v.wished || []).map((p, pIndex) => (
                  <Fragment key={pIndex}>
                    <div className="line">
                      <img loading="lazy" decoding="async" src={p?.img} alt="" style={css(p?.fit)} />
                      <div className="lt">
                        <button className="nm" onClick={p?.open}>
                          {p?.name}
                        </button>
                        <span>
                          {p?.price}
                        </span>
                        <div className="row">
                          <button className="link" onClick={p?.add}>
                            {p?.addLabel}
                          </button>
                          <button className="link" onClick={p?.fav}>
                            {"Kaldır"}
                          </button>
                        </div>
                      </div>
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
      {v.vSearch && (
        <>
          <div className="srch" role="dialog" aria-label="Arama">
            <div className="srh">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="6.500" />
                <path d="m16 16 4.500 4.500" />
              </svg>
              <input type="text" value={v.q ?? ''} onChange={v.onQ} placeholder="Yüzük, küpe, model kodu…" aria-label="Arama" />
              <button className="ib" onClick={v.close} aria-label="Kapat">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 5l14 14M19 5 5 19" />
                </svg>
              </button>
            </div>
            <div className="chips">
              {(v.hints || []).map((g, gIndex) => (
                <Fragment key={gIndex}>
                  <button onClick={g?.pick} aria-pressed={g?.on}>
                    {g?.t}
                  </button>
                </Fragment>
              ))}
            </div>
            <p className="small center">
              {v.found}
            </p>
            <div className="grid">
              {(v.results || []).map((p, pIndex) => (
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
          </div>
        </>
      )}
      {v.vMenu && (
        <>
          <div className="ov">
            <button className="scrim" onClick={v.close} aria-label="Kapat" />
            <div className="dr left mn" role="dialog" aria-label="Menü">
              <div className="drh">
                <img loading="lazy" decoding="async" src="/img/logod.png" alt="Roberto Bravo" className="ml" />
                <button className="ib" onClick={v.close} aria-label="Kapat">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5l14 14M19 5 5 19" />
                  </svg>
                </button>
              </div>
              <div className="drb menu">
                {v.lvRoot && (
                  <>
                    <button className="mseason" onClick={v.goSale}>
                      <small>10–31 Aralık</small>
                      {"Yılbaşı ayrıcalığı"}
                    </button>
                    <button onClick={v.lvCol}>
                      {"Koleksiyonlar"}
                      <span>
                        {"›"}
                      </span>
                    </button>
                    <button onClick={v.goRing}>
                      {"Yüzük"}
                    </button>
                    <button onClick={v.goEar}>
                      {"Küpe"}
                    </button>
                    <button onClick={v.goNeck}>
                      {"Kolye"}
                    </button>
                    <button onClick={v.goWrist}>
                      {"Bileklik"}
                    </button>
                    <button onClick={v.goWatch}>
                      {"Saat"}
                    </button>
                    <a href="https://935byrobertobravo.com" target="_blank" rel="noopener">
                      {"Gümüş"}
                    </a>
                    <div className="mserv">
                      <button onClick={v.oWish}>
                        {"Favorilerim"}
                      </button>
                      <button onClick={v.oBook}>
                        {"Randevu alın"}
                      </button>
                      <button onClick={v.oStore}>
                        {"Mağazalar"}
                      </button>
                      <button onClick={v.oSize}>
                        {"Yüzük ölçüsü"}
                      </button>
                    </div>
                    <a className="mwa" href="https://wa.me/905302645815" target="_blank" rel="noopener">
                      {"WhatsApp danışman"}
                    </a>
                  </>
                )}
                {v.lvIsCol && (
                  <>
                    <button onClick={v.lvBack}>
                      {"‹ Koleksiyonlar"}
                    </button>
                    <div className="mcol">
                      {COLLECTIONS.map(c => (
                        <a key={c.href} href={c.href} {...(c.href.startsWith('/') ? {} : { target: '_blank', rel: 'noopener' })}>
                          <span aria-hidden="true">{c.img ? <img src={c.img} alt="" loading="lazy" referrerPolicy="no-referrer" /> : null}</span>
                          <b lang="en">{c.name}</b>
                        </a>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </>
      )}
      {v.vSize && (
        <>
          <div className="ov">
            <button className="scrim" onClick={v.close} aria-label="Kapat" />
            <div className="dr" role="dialog" aria-label="Ölçü bulucu">
              <div className="drh">
                <h3>
                  {"Ölçünüzü bulun"}
                </h3>
                <button className="ib" onClick={v.close} aria-label="Kapat">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5l14 14M19 5 5 19" />
                  </svg>
                </button>
              </div>
              <div className="drb">
                <ol className="how">
                  <li>{"Bir ip ya da kağıt şeridi, yüzüğü takacağınız parmağın en kalın yerine sarın."}</li>
                  <li>{"Birleştiği yeri işaretleyip düz bir cetvelle milimetre cinsinden ölçün."}</li>
                  <li>{"Aşağıya yazın; numaranız hesaplanır."}</li>
                </ol>
                {cam ? (
                  <RingCamera onResult={(c) => { v.onMm({ target: { value: c } }); setCam(false); }} onClose={() => setCam(false)} />
                ) : (
                  <button className="btn camb" onClick={() => setCam(true)}>{"Kamerayla ölç (beta)"}</button>
                )}
                <label className="cev">
                  <span>{"Parmak çevresi (mm)"}</span>
                  <input type="number" inputMode="decimal" min="40" max="75" step="0.5" value={v.mm} onChange={v.onMm} />
                </label>
                <div className="kv">
                  <span>
                    {"Çevre "}
                    {v.mmText}
                  </span>
                  <b>
                    {"Önerilen: "}
                    {v.sug}
                  </b>
                </div>
                <button className="btn solid" onClick={v.useSug}>
                  {v.sug}
                  {" numarayı seç"}
                </button>
                <p className="small">
                  {"Geniş modellerde ya da parmak eklemi kalınsa bir numara büyüğünü seçin. Kesin ölçü için mağazada ölçtürmenizi öneririz."}
                </p>
                <table>
                  <tbody>
                    <tr>
                      <th>
                        {"Ölçü"}
                      </th>
                      <th>
                        {"Çevre"}
                      </th>
                    </tr>
                    {(v.table || []).map((r, rIndex) => (
                      <Fragment key={rIndex}>
                        <tr>
                          <td>
                            {r?.n}
                          </td>
                          <td>
                            {r?.d}
                          </td>
                        </tr>
                      </Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      )}
      {v.vBook && (
        <>
          <div className="ov">
            <button className="scrim" onClick={v.close} aria-label="Kapat" />
            <div className="dr" role="dialog" aria-label="Randevu">
              <div className="drh">
                <h3>
                  {"Randevu"}
                </h3>
                <button className="ib" onClick={v.close} aria-label="Kapat">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5l14 14M19 5 5 19" />
                  </svg>
                </button>
              </div>
              <div className="drb">
                <b>
                  {"Görüşme şekli"}
                </b>
                <div className="chips left">
                  {(v.bKinds || []).map((g, gIndex) => (
                    <Fragment key={gIndex}>
                      <button onClick={g?.pick} aria-pressed={g?.on}>
                        {g?.t}
                      </button>
                    </Fragment>
                  ))}
                </div>
                <b>
                  {"Gün"}
                </b>
                <div className="chips left">
                  {(v.bDays || []).map((g, gIndex) => (
                    <Fragment key={gIndex}>
                      <button onClick={g?.pick} aria-pressed={g?.on}>
                        {g?.t}
                      </button>
                    </Fragment>
                  ))}
                </div>
                <b>
                  {"Saat"}
                </b>
                <div className="chips left">
                  {(v.bTimes || []).map((g, gIndex) => (
                    <Fragment key={gIndex}>
                      <button onClick={g?.pick} aria-pressed={g?.on}>
                        {g?.t}
                      </button>
                    </Fragment>
                  ))}
                </div>
                <p className="note">
                  {v.bText}
                </p>
                <a className="btn solid" href={v.bUrl} target="_blank" rel="noopener">
                  {"WhatsApp’tan isteyin"}
                </a>
                <span className="small">
                  {"Mesaj siz gönderene kadar iletilmez; uygunluğu danışman onaylar."}
                </span>
              </div>
            </div>
          </div>
        </>
      )}
      {v.vStore && (
        <>
          <div className="ov">
            <button className="scrim" onClick={v.close} aria-label="Kapat" />
            <div className="dr" role="dialog" aria-label="Mağazalar">
              <div className="drh">
                <h3>
                  {"Mağazalar"}
                </h3>
                <button className="ib" onClick={v.close} aria-label="Kapat">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5l14 14M19 5 5 19" />
                  </svg>
                </button>
              </div>
              <div className="drb">
                <StoreFinder />
                <button className="btn solid" onClick={v.oBook}>
                  {"Randevu alın"}
                </button>
              </div>
            </div>
          </div>
        </>
      )}
      {v.hasToast && (
        <>
          <div className="toast" role="status">
            {v.toast}
          </div>
        </>
      )}
      <a className={v.waCls} href="https://wa.me/905302645815" target="_blank" rel="noopener" aria-label="WhatsApp">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 5h16v11H10l-5 4v-4H4Z" />
        </svg>
      </a>
    </>
  );
}
