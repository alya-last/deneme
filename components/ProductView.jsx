'use client';

import { Fragment } from 'react';
import StoneDetails from '@/components/StoneDetails';
import Countdown from '@/components/Countdown';
import StoreFinder from '@/components/StoreFinder';
import { useShop } from '@/components/ShopProvider';
import { css } from '@/lib/css';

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
          {v.cur?.many && (
            <>
              <div className="thumbs">
                {(v.thumbs || []).map((t, tIndex) => (
                  <Fragment key={tIndex}>
                    <button onClick={t?.pick} aria-pressed={t?.on} aria-label={t?.label}>
                      <img src={t?.src} alt="" />
                    </button>
                  </Fragment>
                ))}
              </div>
            </>
          )}
          {' '}
          <div className="stagep">
            <button className="zoomb" onClick={v.tZoom} aria-label="Yakınlaştır">
              <img src={v.main?.src} alt={v.cur?.name} style={css(v.main?.fit)} />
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
                    {"Yılbaşı ayrıcalığınız "}
                    {v.cur?.save}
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
              <div className="gift">
                <img src="/img/ayna.jpg" alt="Led makyaj aynası" width="100" height="100" />
                <div>
                  <small>Size armağanımız</small>
                  <b>Özel Ayna Hediye</b>
                  <p>Tüm alışverişlerinizde ışıltınızı tamamlayacak led makyaj aynası hediye.</p>
                </div>
              </div>
              {v.ref && (
                <>
                  <p className="note">
                    {"Üstü çizili tutar kampanya öncesi liste fiyatıdır. Yayında, indirimden önceki 10 günün en düşük fiyatı gösterilmelidir."}
                  </p>
                </>
              )}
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
                  <p className="inst-n">Örnek hesap; vade farkı bankaya göre değişir.</p>
                </div>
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
          {v.cur?.isRing && (
            <>
              <div className="szh">
                <span>
                  {"Yüzük ölçüsü: "}
                  <b>
                    {v.size}
                  </b>
                </span>
                <button className="link" onClick={v.oSize}>
                  {"Ölçümü bul"}
                </button>
              </div>
              <div className="sizes">
                {(v.sizes || []).map((s, sIndex) => (
                  <Fragment key={sIndex}>
                    <button onClick={s?.pick} aria-pressed={s?.on}>
                      {s?.n}
                    </button>
                  </Fragment>
                ))}
              </div>
              {v.std && (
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
              <div className="cta">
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
              </div>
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
          <div className="concierge">
            <p>Size eşlik edelim</p>
            <a href={v.askUrl} target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 5h16v11H10l-5 4v-4H4Z" />
              </svg>
              <b>Danışmanınız</b>
              <small>WhatsApp’tan yazın</small>
            </a>
            <button onClick={v.oBook}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 6h16v15H4zM4 10.500h16M8.500 3.500v5M15.500 3.500v5" />
              </svg>
              <b>Randevu</b>
              <small>Size özel zaman</small>
            </button>
            <button onClick={v.oStore}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 21s7-6.200 7-11.500a7 7 0 1 0-14 0C5 14.800 12 21 12 21Z" />
                <circle cx="12" cy="9.500" r="2.500" />
              </svg>
              <b>Mağazada görün</b>
              <small>İstanbul · Antalya</small>
            </button>
            <a href={v.hintUrl} target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 9h16v4H4zM5.500 13v8h13v-8M12 9v12M12 9C9 9 7 7.500 8 5.500S12 5 12 9c0-4 3-5.500 4-3.500S15 9 12 9" />
              </svg>
              <b>İpucu verin</b>
              <small>Sevdiğinize iletin</small>
            </a>
          </div>
          {' '}
          <ul className="promise">
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2.500 6h11v11h-11zM13.500 10h4.500l3.500 3.500V17h-8" />
                <circle cx="7" cy="18" r="1.800" />
                <circle cx="17" cy="18" r="1.800" />
              </svg>
              {"Ücretsiz sigortalı kargo"}
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3 4.500 6v5.500c0 4.500 3 8 7.500 9.500 4.500-1.500 7.500-5 7.500-9.500V6Z" />
                <path d="m8.500 12 2.500 2.500 4.500-4.500" />
              </svg>
              {"Kalite kontrol"}
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M8 5 4 9l4 4" />
                <path d="M4 9h10a6 6 0 0 1 0 12h-3" />
              </svg>
              {"14 gün iade*"}
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3l2.200 6.800L21 12l-6.800 2.200L12 21l-2.200-6.800L3 12l6.800-2.200Z" />
              </svg>
              {"Bakım desteği"}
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
      </section>
        <section className="sec tight detail">
          <StoneDetails product={v.cur} />
          <div id="magazalar">
            <span className="eyb">Mağazada görün</span>
            <h2>Hangi mağazada?</h2>
            <p className="small">Güncel stok burada gösterilmez. Gitmeden önce mağazaya sorun.</p>
            <StoreFinder key={v.cur.id} product={v.cur} />
          </div>
        </section>
      {v.cur?.priced && (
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
                      <img src={s?.img} alt="" />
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
        </>
      )}
      {v.stickOn && (
        <>
          <div className="stick">
            <img src={v.cur?.img} alt="" />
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
            <img src={v.main?.src} alt={v.cur?.name} />
            <span>
              {"Kapatmak için dokunun"}
            </span>
          </button>
        </>
      )}
    </>
  );
}
