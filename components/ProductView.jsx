'use client';

import { Fragment } from 'react';
import StoneDetails from '@/components/StoneDetails';
import Countdown from '@/components/Countdown';
import StoreFinder from '@/components/StoreFinder';
import MirrorGift from '@/components/MirrorGift';
import TryOn from '@/components/TryOn';
import { useShop } from '@/components/ShopProvider';
import { css } from '@/lib/css';
import { outOfStock } from '@/lib/stock';

export default function ProductView() {
  const v = useShop();
  return (
    <>
      <div className="crumb">
        <button onClick={v.goHome}>
          {"Ana sayfa"}
        </button>
        <span>
          {"/"}
        </span>
        <button onClick={v.goCat}>
          {v.cur?.catName}
        </button>
        <span>
          {"/"}
        </span>
        <b>
          {v.cur?.name}
        </b>
      </div>
      <section className="pdp">
        <div className="gal">
          <div className="wall" key={v.cur?.code}>
            {(v.thumbs || []).map((t, i) => (
              <figure key={i}>
                <button onClick={() => { t.pick(); v.tZoom(); }} aria-label={t.label}>
                  <img loading={i ? 'lazy' : 'eager'} decoding="async" src={t.src} alt={i ? '' : v.cur?.name} style={css(v.cur?.many && i ? '' : v.main?.fit)} referrerPolicy="no-referrer" onError={e => { e.currentTarget.closest('figure').hidden = true; }} />
                </button>
              </figure>
            ))}
            {v.cur?.priced && (
              <>
                <span className="hang lg">
                  <i />
                  <span className="hb">
                    <b>
                      {"%"}
                      {v.cur?.off}
                    </b>
                    <small>
                      {"indirim"}
                    </small>
                  </span>
                </span>
              </>
            )}
          </div>
          {' '}
          {v.cur?.many && (
            <>
              <div className="thumbs">
                {(v.thumbs || []).map((t, tIndex) => (
                  <Fragment key={tIndex}>
                    <button onClick={t?.pick} aria-pressed={t?.on} aria-label={t?.label}>
                      <img loading="lazy" decoding="async" src={t?.src} alt="" referrerPolicy="no-referrer" onError={e => { e.currentTarget.parentElement.hidden = true; }} />
                    </button>
                  </Fragment>
                ))}
              </div>
            </>
          )}
          {' '}
          <div className="stagep">
            <button className="zoomb" onClick={v.tZoom} aria-label="Yakınlaştır">
              <img decoding="async" src={v.main?.src} alt={v.cur?.name} style={css(v.main?.fit)} referrerPolicy="no-referrer" />
            </button>
            {v.cur?.priced && (
              <>
                <span className="hang lg">
                  <i />
                  <span className="hb">
                    <b>
                      {"%"}
                      {v.cur?.off}
                    </b>
                    <small>
                      {"indirim"}
                    </small>
                  </span>
                </span>
              </>
            )}
          </div>
        </div>
        {' '}
        <div className="info">
          <span className="coln" lang="en">
            {v.cur?.col}
          </span>
          {' '}
          <h1>
            {v.cur?.name}
          </h1>
          {' '}
          <div className="meta">
            <span>
              {"Model: "}
              {v.cur?.code}
            </span>
            <button className="pfav" onClick={v.cur?.fav} aria-pressed={v.cur?.liked} aria-label={v.favText} title={v.favText}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 20s-7.500-4.600-7.500-10.200A4.100 4.100 0 0 1 12 7.500a4.100 4.100 0 0 1 7.500 2.300C19.500 15.400 12 20 12 20Z" />
              </svg>
            </button>
          </div>
          {' '}
          <p className="desc">
            {v.cur?.desc}
          </p>
          {' '}
          {v.cur?.priced && (
            <>
              <div className="deal">
                <div className="dl">
                  <b>
                    {"%"}
                    {v.cur?.off}
                  </b>
                  <span>
                    {"indirim"}
                  </span>
                </div>
                <div className="dr2">
                  <s>
                    {v.cur?.old}
                  </s>
                  <strong>
                    {v.cur?.price}
                  </strong>
                  <em>
                    {"Yılbaşı ayrıcalığı uygulandı"}
                  </em>
                </div>
                <Countdown />
                <div className="df">
                  <span>
                    {"10–31 Aralık 2026"}
                  </span>
                  <button className="link" onClick={v.tRef}>
                    {"İndirim bilgisi"}
                  </button>
                </div>
              </div>
              {v.ref && (
                <>
                  <p className="note">
                    {"Üstü çizili tutar kampanya öncesi liste fiyatıdır. Yayında, indirimden önceki 10 günün en düşük fiyatı gösterilmelidir."}
                  </p>
                </>
              )}
              </>
          )}
          {' '}
          {v.cur?.ask && (
            <>
              <div className="price">
                <b>
                  {"Fiyat için iletişime geçin"}
                </b>
              </div>
            </>
          )}
          {' '}
          {v.cur?.isRing && (
            <>
              <div className="szh">
                <label htmlFor="olcu">
                  {"Yüzük ölçüsü"}
                </label>
                <button className="link" onClick={v.oSize}>
                  {"Ölçümü bul"}
                </button>
              </div>
              <select id="olcu" className="szsel" value={v.size} onChange={e => (v.sizes || []).find(s => String(s.n) === e.target.value)?.pick()}>
                {(v.sizes || []).map(s => (
                  <option key={s.n} value={s.n}>
                    {s.n}
                    {" numara"}
                  </option>
                ))}
              </select>
              {v.std && !outOfStock(v.cur?.code) && (
                <>
                  <p className="ok">
                    {"Standart ölçü: teslimden sonra 14 gün içinde iade edilebilir."}
                  </p>
                </>
              )}
              {v.nonStd && (
                <>
                  <p className="warn">
                    {v.size}
                    {" numara standart dışı (13–14 harici) sayılır; bu ölçülerde iade yoktur."}
                  </p>
                </>
              )}
            </>
          )}
          {' '}
          {v.cur?.priced && (
            <>
              <div className="cta">
                {outOfStock(v.cur?.code) ? (
                  <button className="btn solid grow oos" onClick={v.addCur}>
                    <b>SİPARİŞ VER</b>
                    <small>(Stokta yok · 14 iş günü içinde teslimat · Özel üretim olduğu için iadesi yoktur)</small>
                  </button>
                ) : (
                  <>
                    <button className="btn solid grow" onClick={v.addCur}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4.500 8.500h15l-1 12.500h-13Z" />
                        <path d="M8.500 11V7a3.500 3.500 0 0 1 7 0v4" />
                      </svg>
                      {"Sepete ekle · "}
                      {v.cur?.price}
                    </button>
                    <button className="btn ghost grow" onClick={v.buyNow}>
                      {"Hemen al"}
                    </button>
                  </>
                )}
              </div>
              <TryOn product={v.cur} />
              <MirrorGift />
              {v.plans.length > 0 && (
                <div className="inst">
                  <p className="inst-t">Taksit seçenekleri</p>
                  <div className="inst-g">
                    {v.plans.map((t, i) => (
                      <div key={i}>
                        <small>{t.n}</small>
                        <b>{t.v.replace(/^\d+ × /, '')}</b>
                        <span>{i ? 'aylık' : 'toplam'}</span>
                      </div>
                    ))}
                  </div>
                  <p className="inst-n">Tüm banka ve kredi kartları geçerlidir.</p>
                  <p className="inst-n">Örnek hesap; vade farkı bankaya göre değişir.</p>
                </div>
              )}
            </>
          )}
          <div className="mto">
            <b>
              {"Ürününüz sizin için özel olarak üretilmektedir."}
            </b>
            <p>
              {"Tahmini üretim süresi 7 iş günü. Bugün verilen siparişin tahmini kargoya veriliş tarihi "}
              <strong>
                {v.ready}
              </strong>
              {"."}
            </p>
            <button className="link" onClick={v.tProc} aria-expanded={v.proc}>
              {"Üretim aşamaları"}
            </button>
            {v.proc && (
              <>
                <div className="proc">
                  {(v.steps || []).map((s, sIndex) => (
                    <Fragment key={sIndex}>
                      <div className="kv">
                        <span>
                          {s?.t}
                        </span>
                        <span>
                          {s?.date}
                        </span>
                      </div>
                    </Fragment>
                  ))}
                  <span className="small">
                    {"Tarihler tahminidir; hafta sonları sayılmaz, resmî tatiller süreyi uzatabilir."}
                  </span>
                </div>
              </>
            )}
          </div>
          {' '}
          {v.cur?.priced && (
            <>
              <div className="opt">
                <button className="acch" onClick={v.tEng} aria-expanded={v.engOpen}>
                  <span>
                    {"Gravür ekleyin"}
                  </span>
                  <span>
                    {v.engShort}
                  </span>
                </button>
                {v.engOpen && (
                  <>
                    <div className="eng">
                      <input type="text" maxLength={14} value={v.engrave ?? ''} onChange={v.onEng} placeholder="En fazla 14 karakter" aria-label="Gravür yazısı" />
                      <span className="small">
                        {"Gravürlü ürünlerde iade koşulları için danışmana yazın."}
                      </span>
                    </div>
                  </>
                )}
              </div>
              {' '}
              <button className="chk" onClick={v.tGift} aria-pressed={v.gift}>
                <span>
                  {v.giftMark}
                </span>
                {"Hediye olarak hazırlansın (imza kutu ve not)"}
              </button>
              {v.gift && (
                <>
                  <textarea onChange={v.onNote} value={v.note ?? ''} maxLength={140} placeholder="Hediye notunuz (140 karakter)" aria-label="Hediye notu" />
                </>
              )}
              {' '}
              </>
          )}
          {' '}
          {v.cur?.ask && (
            <>
              <div className="cta">
                <a className="btn solid grow" href={v.askUrl} target="_blank" rel="noopener">
                  {"Fiyat ve bilgi isteyin"}
                </a>
              </div>
            </>
          )}
          {' '}
          <div className="house">
            <figure>
              <img src="/img/hands_top.jpg" alt="Roberto Bravo yüzük ve bileklikleri" loading="lazy" />
            </figure>
            <a href={v.askUrl} target="_blank" rel="noopener">
              <span>Danışmanınıza yazın</span>
              <i aria-hidden="true">→</i>
            </a>
            <button onClick={v.oBook}>
              <span>Özel randevu alın</span>
              <i aria-hidden="true">→</i>
            </button>
            <button onClick={v.oStore}>
              <span>Mağazada deneyin</span>
              <i aria-hidden="true">→</i>
            </button>
            <a href={v.hintUrl} target="_blank" rel="noopener">
              <span>Sevdiğinize ipucu verin</span>
              <i aria-hidden="true">→</i>
            </a>
          </div>
          {' '}
          <ul className="assure">
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 7h11v9H3Z M14 10h4l3 3v3h-7 M7 18.500a1.500 1.500 0 1 0 0-.010 M17.500 18.500a1.500 1.500 0 1 0 0-.010" /></svg>
              <span>Ücretsiz sigortalı kargo</span>
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 4.500-3 8-7 10-4-2-7-5.500-7-10V6Z M9 12l2 2 4-4" /></svg>
              <span>Kalite kontrol</span>
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 7 5 11l4 4 M5 11h9a5 5 0 0 1 0 10h-2" /></svg>
              <span>14 gün iade*</span>
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 3l1.800 5.200L18 10l-5.200 1.800L11 17l-1.800-5.200L4 10l5.200-1.800Z M18.500 15l.800 2.200 2.200.800-2.200.800-.800 2.200-.800-2.200-2.200-.800 2.200-.800Z" /></svg>
              <span>Bakım desteği</span>
            </li>
          </ul>
          {' '}
          <div className="accs">
            <button className="acch" onClick={v.a0} aria-expanded={v.x0}>
              <span>
                {"Ürün özellikleri"}
              </span>
              <span>
                {"+"}
              </span>
            </button>
            {v.x0 && (
              <>
                <div className="accb">
                  {(v.specs || []).map((s, sIndex) => (
                    <Fragment key={sIndex}>
                      <div className="kv">
                        <span>
                          {s?.k}
                        </span>
                        <b>
                          {s?.v}
                        </b>
                      </div>
                    </Fragment>
                  ))}
                </div>
              </>
            )}
            {' '}
            <button className="acch" onClick={v.a1} aria-expanded={v.x1}>
              <span>
                {"Teslimat ve üretim"}
              </span>
              <span>
                {"+"}
              </span>
            </button>
            {v.x1 && (
              <>
                <div className="accb">
                  <p>
                    {"Ürününüz siparişiniz üzerine üretilir; tahmini süre 7 iş günüdür. Kargo ücretsiz ve sigortalıdır. Kargoya verildiğinde takip bilgisi iletilir."}
                  </p>
                </div>
              </>
            )}
            {' '}
            <button className="acch" onClick={v.a2} aria-expanded={v.x2}>
              <span>
                {"İade ve değişim"}
              </span>
              <span>
                {"+"}
              </span>
            </button>
            {v.x2 && (
              <>
                <div className="accb">
                  <p>
                    {"*İade süresi teslimden itibaren 14 gündür. Standart dışı ölçüde hazırlanan yüzüklerde iade yoktur."}
                  </p>
                  <a className="link" href="https://www.robertobravo.com/musteri-hizmetleri/iade-degisim" target="_blank" rel="noopener">
                    {"Koşulların tamamı"}
                  </a>
                </div>
              </>
            )}
            {' '}
            <button className="acch" onClick={v.a3} aria-expanded={v.x3}>
              <span>
                {"Mine ve taş bakımı"}
              </span>
              <span>
                {"+"}
              </span>
            </button>
            {v.x3 && (
              <>
                <div className="accb">
                  <p>
                    {"Darbelerden ve kimyasallardan uzak tutun, yumuşak bezle silin, kutusunda tek başına saklayın."}
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
        {v.cur?.priced && (
          <div className="buybar">
            <div><s>{v.cur?.old}</s><b>{v.cur?.price}</b></div>
            <button className={outOfStock(v.cur?.code) ? 'oos' : undefined} onClick={v.addCur}>{outOfStock(v.cur?.code) ? 'Sipariş ver' : 'Sepete ekle'}</button>
          </div>
        )}
      </section>
        <section className="sec tight detail">
          <StoneDetails product={v.cur} />
          <div id="magazalar">
            <span className="eyb">Mağazada görün</span>
            <h2>Hangi mağazada?</h2>
            <StoreFinder key={v.cur.id} product={v.cur} />
          </div>
        </section>
      {v.cur?.priced && v.cur?.col === 'Black Orchid' && (
        <>
          <section className="sec set">
            <div className="sh">
              <h2>
                {"Takımı tamamlayın"}
              </h2>
            </div>
            <div className="setg">
              {(v.set || []).map((s, sIndex) => (
                <Fragment key={sIndex}>
                  <button onClick={s?.tog} aria-pressed={s?.on}>
                    <span>
                      <img loading="lazy" decoding="async" src={s?.img} alt="" />
                    </span>
                    <b>
                      {s?.name}
                    </b>
                    <em>
                      {s?.price}
                    </em>
                    <i>
                      {s?.mark}
                    </i>
                  </button>
                </Fragment>
              ))}
            </div>
            <div className="row c">
              <span>
                {v.setCount}
                {" parça · "}
                <b>
                  {v.setTotal}
                </b>
              </span>
              <button className="btn solid" onClick={v.addSet}>
                {"Seçilenleri sepete ekle"}
              </button>
            </div>
          </section>
        </>
      )}
      <section className="sec">
        <div className="sh">
          <h2>
            {"Benzer ürünler"}
          </h2>
        </div>
        <div className="grid">
          {(v.related || []).map((p, pIndex) => (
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
      {v.hasRecent && (
        <>
          <section className="sec tight">
            <h3 className="center">
              {"Son baktıklarınız"}
            </h3>
            <div className="grid">
              {(v.recent || []).map((p, pIndex) => (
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
        </>
      )}
      {v.stickOn && (
        <>
          <div className="stick">
            <img loading="lazy" decoding="async" src={v.cur?.img} alt="" />
            <div>
              <b>
                {v.cur?.name}
              </b>
              <span>
                {v.cur?.price}
              </span>
            </div>
            <button className="btn solid" onClick={v.addCur}>
              {"Sepete ekle"}
            </button>
          </div>
        </>
      )}
      {v.zoom && (
        <>
          <button className="lb" onClick={v.tZoom} aria-label="Kapat">
            <img loading="lazy" decoding="async" src={v.main?.src} alt={v.cur?.name} />
            <span>
              {"Kapatmak için dokunun"}
            </span>
          </button>
        </>
      )}
    </>
  );
}
