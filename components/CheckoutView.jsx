'use client';

import { useEffect, useState } from 'react';
import Timeline from '@/components/Timeline';
import { useShop } from '@/components/ShopProvider';
import { MONEY } from '@/lib/data';

const SAMPLE = { ad: 'Deniz Örnek', tel: '0500 000 00 00', eposta: 'deniz@example.com', il: 'İstanbul', adres: 'Örnek Mahallesi, Deneme Sokak No: 1' };
const EMPTY = { ad: '', tel: '', eposta: '', il: '', adres: '' };
const STAGES = ['Teslimat', 'Ödeme', 'Onay'];

function check(form, pickup) {
  const errors = {};
  if (form.ad.trim().split(/\s+/).length < 2) errors.ad = 'Ad ve soyad yazın';
  if (form.tel.replace(/\D/g, '').length < 10) errors.tel = 'En az 10 rakam gerekli';
  if (!/^\S+@\S+\.\S+$/.test(form.eposta)) errors.eposta = 'Geçerli bir e-posta yazın';
  if (!form.il.trim()) errors.il = 'İl yazın';
  if (!pickup && form.adres.trim().length < 10) errors.adres = 'Adresi biraz daha açık yazın';
  return errors;
}

function Field({ label, name, form, errors, set, wide, area, type = 'text' }) {
  const Tag = area ? 'textarea' : 'input';
  return (
    <label className={'od-field' + (wide ? ' wide' : '') + (errors[name] ? ' bad' : '')}>
      <Tag type={area ? undefined : type} rows={area ? 3 : undefined} value={form[name]} placeholder=" " autoComplete="off"
        aria-invalid={!!errors[name]} onChange={e => set(name, e.target.value)} />
      <span>{label}</span>
      {errors[name] && <em>{errors[name]}</em>}
    </label>
  );
}

export default function CheckoutView() {
  const v = useShop();
  // Form yalnızca bu sayfanın belleğinde durur; hiçbir yere gönderilmez.
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [months, setMonths] = useState(1);
  const step = v.step2 ? 1 : v.step3 ? 2 : 0;
  const pickup = v.shipName === 'Mağazadan teslim';

  useEffect(() => { v.st1(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const set = (name, value) => {
    setForm(f => ({ ...f, [name]: value }));
    setErrors(e => ({ ...e, [name]: undefined }));
  };
  const toPayment = e => {
    e.preventDefault();
    const found = check(form, pickup);
    setErrors(found);
    if (!Object.keys(found).length) v.st2();
  };
  const back = i => { if (i < step) [v.st1, v.st2][i](); };
  const fieldProps = { form, errors, set };

  if (!v.hasBag) {
    return (
      <section className="od od-empty">
        <h1>Ödeme</h1>
        <p>Seçkiniz henüz boş. Bir parça seçtiğinizde ödeme adımları burada açılır.</p>
        <button className="btn solid" onClick={v.goAll}>Koleksiyonu keşfedin</button>
      </section>
    );
  }

  return (
    <section className="od">
      <div className="od-head">
        <span className="eyb">Size özel hazırlanacak</span>
        <h1>Ödeme</h1>
        <p className="od-demo">Demo: sipariş oluşmaz, bilgiler kaydedilmez, kart bilgisi istenmez.</p>
      </div>

      <ol className="od-thread" style={{ '--p': step / 2 }}>
        {STAGES.map((t, i) => (
          <li key={t} className={i < step ? 'past' : i === step ? 'now' : ''}>
            <button onClick={() => back(i)} disabled={i > step} aria-current={i === step ? 'step' : undefined}>
              <i aria-hidden="true" />
              {t}
            </button>
          </li>
        ))}
      </ol>

      <div className="od-grid">
        <div className="od-main" key={step}>
          {step === 0 && (
            <form onSubmit={toPayment} noValidate>
              <div className="od-row">
                <h2>Teslimat tercihiniz</h2>
                <button type="button" className="link" onClick={() => { setForm(SAMPLE); setErrors({}); }}>Örnek bilgilerle doldur</button>
              </div>
              <div className="od-cards two">
                {v.ship.map((o, i) => (
                  <button type="button" key={o.t} className="od-card" onClick={o.pick} aria-pressed={o.on}>
                    <b>{o.t}</b>
                    <small>{i ? 'Hazırlandığında mağazamızda sizi karşılayalım' : 'Sigortalı gönderimle kapınıza'}</small>
                  </button>
                ))}
              </div>
              <div className="od-fields">
                <Field label="Ad soyad" name="ad" wide {...fieldProps} />
                <Field label="Telefon" name="tel" type="tel" {...fieldProps} />
                <Field label="E-posta" name="eposta" type="email" {...fieldProps} />
                <Field label="İl" name="il" wide {...fieldProps} />
                {!pickup && <Field label="Teslimat adresi" name="adres" wide area {...fieldProps} />}
              </div>
              <button className="btn solid od-next">Ödemeye devam</button>
            </form>
          )}

          {step === 1 && (
            <>
              <h2>Ödeme tercihiniz</h2>
              <div className="od-cards">
                {v.pays.map((o, i) => (
                  <button key={o.t} className="od-card" onClick={o.pick} aria-pressed={o.on}>
                    <b>{o.t}</b>
                    <small>{['1, 3 veya 6 taksit', 'Tek çekim', 'Bilgiler sipariş sonrası iletilir'][i]}</small>
                  </button>
                ))}
              </div>
              <div className="od-plastic" aria-hidden="true">
                <span>{v.payName}</span>
                <b>•••• •••• •••• ••••</b>
                <small>{form.ad || 'Ad Soyad'}</small>
              </div>
              {v.payName === 'Kredi kartı' && (
                <div className="od-cards">
                  {[1, 3, 6].map(n => (
                    <button key={n} className="od-card" onClick={() => setMonths(n)} aria-pressed={months === n}>
                      <b>{n === 1 ? 'Tek çekim' : n + ' taksit'}</b>
                      <small>{n === 1 ? v.total : n + ' × ' + MONEY(v.amount / n)}</small>
                    </button>
                  ))}
                </div>
              )}
              <p className="small">Gerçek sitede kart bilgisi ödeme sağlayıcısının güvenli ekranında alınır.</p>
              <button className="btn solid od-next" onClick={v.st3}>Özeti görüntüle</button>
            </>
          )}

          {step === 2 && (
            <>
              <h2>Siparişinizin özeti</h2>
              <dl className="od-review">
                <div>
                  <dt>Teslimat</dt>
                  <dd>{v.shipName}<br />{form.ad} · {form.tel}<br />{pickup ? form.il : form.adres + ', ' + form.il}</dd>
                  <button className="link" onClick={v.st1}>Değiştir</button>
                </div>
                <div>
                  <dt>Ödeme</dt>
                  <dd>{v.payName}{v.payName === 'Kredi kartı' && months > 1 ? ' · ' + months + ' taksit (örnek)' : ''}</dd>
                  <button className="link" onClick={v.st2}>Değiştir</button>
                </div>
                {v.bagGift && (
                  <div>
                    <dt>Hediye</dt>
                    <dd>İmza kutu{v.note ? ' · “' + v.note + '”' : ''}</dd>
                    <button className="link" onClick={v.goBag}>Değiştir</button>
                  </div>
                )}
              </dl>
              <Timeline steps={v.steps} />
              <button className="chk" onClick={v.tAgree} aria-pressed={v.agree}>
                <span>{v.agreeMark}</span>
                Ön bilgilendirme ve mesafeli satış sözleşmesini okudum
              </button>
              <a className="link" href="https://www.robertobravo.com/sozlesmeler/mesafeli-satis-sozlesmesi" target="_blank" rel="noopener">Sözleşmeyi açın</a>
              <button className={v.payCls + ' od-next'} onClick={v.place}>Siparişi onayla (demo)</button>
            </>
          )}
        </div>

        <aside className="od-ticket">
          <h3>Seçkiniz</h3>
          {v.lines.map((l, i) => (
            <div className="od-item" key={i}>
              <img src={l.img} alt="" />
              <span>
                {l.name}
                <small>{l.sub}</small>
                <span className="od-qty">
                  <button onClick={l.dec} aria-label={l.name + ' azalt'}>−</button>
                  {l.qty}
                  <button onClick={l.inc} aria-label={l.name + ' artır'}>+</button>
                </span>
              </span>
              <b>{l.total}</b>
            </div>
          ))}
          <div className="od-cut" aria-hidden="true" />
          <div className="kv"><span>Liste tutarı</span><span>{v.gross}</span></div>
          <div className="kv red"><span>Yılbaşı ayrıcalığı</span><span>−{v.saved}</span></div>
          <div className="kv tot"><span>Toplam</span><span>{v.total}</span></div>
          <p className="od-ready">Öngörülen gönderim <b>{v.ready}</b></p>
        </aside>
      </div>
    </section>
  );
}
