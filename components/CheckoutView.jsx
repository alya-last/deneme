'use client';

import { Fragment } from 'react';
import { useShop } from '@/components/ShopProvider';

export default function CheckoutView() {
  const v = useShop();
  return (
    <>
      <section className="sec">
        <div className="sh">
          <h2>
            {"Ödeme"}
          </h2>
          <p className="small">
            {"Tasarım prototipi: alanlar temsilidir, bilgi girilmez."}
          </p>
        </div>
        {' '}
        <div className="cart">
          <div>
            <div className="stepsb">
              <button onClick={v.st1} aria-pressed={v.step1}>
                {"1 · Teslimat"}
              </button>
              <button onClick={v.st2} aria-pressed={v.step2}>
                {"2 · Ödeme"}
              </button>
              <button onClick={v.st3} aria-pressed={v.step3}>
                {"3 · Onay"}
              </button>
            </div>
            {' '}
            {v.step1 && (
              <>
                <div className="chips left">
                  {(v.ship || []).map((g, gIndex) => (
                    <Fragment key={gIndex}>
                      <button onClick={g?.pick} aria-pressed={g?.on}>
                        {g?.t}
                      </button>
                    </Fragment>
                  ))}
                </div>
                <div className="form">
                  <div className="fld">
                    {"Ad"}
                  </div>
                  <div className="fld">
                    {"Soyad"}
                  </div>
                  <div className="fld full">
                    {"E-posta"}
                  </div>
                  <div className="fld full">
                    {"Telefon"}
                  </div>
                  <div className="fld full tall">
                    {v.addrLabel}
                  </div>
                </div>
                <button className="btn solid" onClick={v.st2}>
                  {"Ödemeye devam"}
                </button>
              </>
            )}
            {' '}
            {v.step2 && (
              <>
                <div className="chips left">
                  {(v.pays || []).map((g, gIndex) => (
                    <Fragment key={gIndex}>
                      <button onClick={g?.pick} aria-pressed={g?.on}>
                        {g?.t}
                      </button>
                    </Fragment>
                  ))}
                </div>
                <div className="form">
                  <div className="fld full">
                    {v.payLabel}
                  </div>
                  <div className="fld">
                    {"Temsili alan"}
                  </div>
                  <div className="fld">
                    {"Temsili alan"}
                  </div>
                </div>
                <button className="btn solid" onClick={v.st3}>
                  {"Siparişi gözden geçir"}
                </button>
              </>
            )}
            {' '}
            {v.step3 && (
              <>
                <div className="promise">
                  <div>
                    <b>
                      {"Ürünleriniz sizin için özel olarak üretilecek."}
                    </b>
                    <span>
                      {"Tahmini kargoya veriliş: "}
                      {v.ready}
                    </span>
                  </div>
                </div>
                <div className="kv">
                  <span>
                    {"Teslimat"}
                  </span>
                  <b>
                    {v.shipName}
                  </b>
                </div>
                <div className="kv">
                  <span>
                    {"Ödeme"}
                  </span>
                  <b>
                    {v.payName}
                  </b>
                </div>
                <button className="chk" onClick={v.tAgree} aria-pressed={v.agree}>
                  <span>
                    {v.agreeMark}
                  </span>
                  {"Ön bilgilendirme ve mesafeli satış sözleşmesini okudum"}
                </button>
                <a className="link" href="https://www.robertobravo.com/sozlesmeler/mesafeli-satis-sozlesmesi" target="_blank" rel="noopener">
                  {"Sözleşmeyi açın"}
                </a>
                <button className={v.payCls} onClick={v.place}>
                  {"Siparişi onayla (örnek)"}
                </button>
              </>
            )}
          </div>
          <aside className="sum">
            <h3>
              {"Siparişiniz"}
            </h3>
            {(v.lines || []).map((l, lIndex) => (
              <Fragment key={lIndex}>
                <div className="mini">
                  <img src={l?.img} alt="" />
                  <span>
                    {l?.name}
                    <small>
                      {l?.sub}
                      {" · "}
                      {l?.qty}
                      {" adet"}
                    </small>
                  </span>
                  <b>
                    {l?.total}
                  </b>
                </div>
              </Fragment>
            ))}
            <div className="kv red">
              <span>
                {"İndirim"}
              </span>
              <span>
                {"−"}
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
          </aside>
        </div>
      </section>
    </>
  );
}
