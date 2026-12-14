'use client';

import { useEffect, useState } from 'react';
import Timeline from '@/components/Timeline';
import { useShop } from '@/components/ShopProvider';
import { MONEY } from '@/lib/data';
import { STORES } from '@/lib/stores';

const IL = 'Adana,Adıyaman,Afyonkarahisar,Ağrı,Aksaray,Amasya,Ankara,Antalya,Ardahan,Artvin,Aydın,Balıkesir,Bartın,Batman,Bayburt,Bilecik,Bingöl,Bitlis,Bolu,Burdur,Bursa,Çanakkale,Çankırı,Çorum,Denizli,Diyarbakır,Düzce,Edirne,Elazığ,Erzincan,Erzurum,Eskişehir,Gaziantep,Giresun,Gümüşhane,Hakkâri,Hatay,Iğdır,Isparta,İstanbul,İzmir,Kahramanmaraş,Karabük,Karaman,Kars,Kastamonu,Kayseri,Kilis,Kırıkkale,Kırklareli,Kırşehir,Kocaeli,Konya,Kütahya,Malatya,Manisa,Mardin,Mersin,Muğla,Muş,Nevşehir,Niğde,Ordu,Osmaniye,Rize,Sakarya,Samsun,Siirt,Sinop,Sivas,Şanlıurfa,Şırnak,Tekirdağ,Tokat,Trabzon,Tunceli,Uşak,Van,Yalova,Yozgat,Zonguldak'.split(',');

const EMPTY = {
  ad: '', soyad: '', tel: '', eposta: '',
  il: '', ilce: '', mahalle: '', adres: '', posta: '', magaza: '',
  baskasi: false, aliciAd: '', aliciTel: '',
  fatura: 'bireysel', faturaAyni: true, faturaAdres: '', unvan: '', vergiDairesi: '', vergiNo: '', not: '',
};
const SAMPLE = { ...EMPTY, ad: 'Deniz', soyad: 'Örnek', tel: '0500 000 00 00', eposta: 'deniz@example.com', il: 'İstanbul', ilce: 'Şişli', mahalle: 'Örnek Mahallesi', adres: 'Deneme Sokak No: 1 Daire: 2', magaza: STORES[0].name };
const STAGES = ['Teslimat', 'Ödeme', 'Onay'];

const digits = t => t.replace(/\D/g, '');

function check(f, pickup) {
  const e = {};
  const need = (k, min, msg) => { if (f[k].trim().length < min) e[k] = msg; };
  need('ad', 2, 'Adınızı yazın');
  need('soyad', 2, 'Soyadınızı yazın');
  if (digits(f.tel).length < 10) e.tel = 'En az 10 rakam gerekli';
  if (!/^\S+@\S+\.\S+$/.test(f.eposta)) e.eposta = 'Geçerli bir e-posta yazın';
  if (pickup) need('magaza', 1, 'Mağaza seçin');
  if (f.baskasi) {
    need('aliciAd', 5, 'Alıcının adını ve soyadını yazın');
    if (digits(f.aliciTel).length < 10) e.aliciTel = 'En az 10 rakam gerekli';
  }
  // adres: teslimat ya da fatura için gerekir
  need('il', 1, 'İl seçin');
  need('ilce', 2, 'İlçe yazın');
  need('mahalle', 2, 'Mahalle yazın');
  need('adres', 8, 'Cadde, sokak ve kapı numarasını yazın');
  if (f.posta && digits(f.posta).length !== 5) e.posta = 'Posta kodu 5 rakamdır';
  if (!pickup && !f.faturaAyni) need('faturaAdres', 15, 'Fatura adresini açık yazın');
  if (f.fatura === 'kurumsal') {
    need('unvan', 3, 'Firma unvanını yazın');
    need('vergiDairesi', 2, 'Vergi dairesini yazın');
    if (digits(f.vergiNo).length !== 10) e.vergiNo = 'Vergi numarası 10 rakamdır';
  }
  return e;
}

function Field({ label, name, form, errors, set, wide, area, type = 'text', auto = 'off', mode, max }) {
  const Tag = area ? 'textarea' : 'input';
  return (
    <label className={'od-field' + (wide ? ' wide' : '') + (errors[name] ? ' bad' : '')}>
      <Tag type={area ? undefined : type} rows={area ? 3 : undefined} value={form[name]} placeholder=" " autoComplete={auto} inputMode={mode} maxLength={max}
        aria-invalid={!!errors[name]} onChange={e => set(name, e.target.value)} />
      <span>{label}</span>
      {errors[name] && <em>{errors[name]}</em>}
    </label>
  );
}

function Select({ label, name, form, errors, set, wide, options }) {
  return (
    <label className={'od-field od-select' + (wide ? ' wide' : '') + (errors[name] ? ' bad' : '')}>
      <select value={form[name]} aria-invalid={!!errors[name]} onChange={e => set(name, e.target.value)}>
        <option value="">Seçin</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
      <span>{label}</span>
      {errors[name] && <em>{errors[name]}</em>}
    </label>
  );
}

function Check({ on, toggle, children }) {
  return (
    <button type="button" className="chk" onClick={toggle} aria-pressed={on}>
      <span>{on ? '✓' : ''}</span>
      {children}
    </button>
  );
}

export default function CheckoutView() {
  const v = useShop();
  // Form yalnızca bu sayfanın belleğinde durur; hiçbir yere gönderilmez.
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [months, setMonths] = useState(1);
  const [news, setNews] = useState(false);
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
    const first = Object.keys(found)[0];
    if (!first) v.st2();
    else requestAnimationFrame(() => document.querySelector('.od-field.bad')?.scrollIntoView({ block: 'center', behavior: 'smooth' }));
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
              <h3 className="od-h">İletişim bilgileri</h3>
              <div className="od-fields">
                <Field label="Ad" name="ad" auto="given-name" {...fieldProps} />
                <Field label="Soyad" name="soyad" auto="family-name" {...fieldProps} />
                <Field label="Cep telefonu" name="tel" type="tel" auto="tel" max={20} {...fieldProps} />
                <Field label="E-posta" name="eposta" type="email" auto="email" {...fieldProps} />
              </div>

              <h3 className="od-h">{pickup ? 'Teslim mağazası ve fatura adresi' : 'Teslimat adresi'}</h3>
              <div className="od-fields">
                {pickup && <Select label="Teslim alacağınız mağaza" name="magaza" wide options={STORES.filter(x => x.own).map(x => x.name)} {...fieldProps} />}
                <Select label="İl" name="il" options={IL} {...fieldProps} />
                <Field label="İlçe" name="ilce" auto="address-level2" {...fieldProps} />
                <Field label="Mahalle" name="mahalle" auto="address-level3" {...fieldProps} />
                <Field label="Posta kodu (isteğe bağlı)" name="posta" auto="postal-code" mode="numeric" max={5} {...fieldProps} />
                <Field label="Cadde, sokak, bina ve daire no" name="adres" auto="street-address" wide area {...fieldProps} />
              </div>
              <Check on={form.baskasi} toggle={() => set('baskasi', !form.baskasi)}>Teslim alacak kişi farklı</Check>
              {form.baskasi && (
                <div className="od-fields">
                  <Field label="Alıcının adı soyadı" name="aliciAd" {...fieldProps} />
                  <Field label="Alıcının telefonu" name="aliciTel" type="tel" max={20} {...fieldProps} />
                </div>
              )}

              <h3 className="od-h">Fatura bilgileri</h3>
              <div className="od-cards two">
                {[['bireysel', 'Bireysel'], ['kurumsal', 'Kurumsal']].map(([k, t]) => (
                  <button type="button" key={k} className="od-card" onClick={() => set('fatura', k)} aria-pressed={form.fatura === k}><b>{t}</b></button>
                ))}
              </div>
              {form.fatura === 'kurumsal' && (
                <div className="od-fields">
                  <Field label="Firma unvanı" name="unvan" auto="organization" wide {...fieldProps} />
                  <Field label="Vergi dairesi" name="vergiDairesi" {...fieldProps} />
                  <Field label="Vergi numarası" name="vergiNo" mode="numeric" max={10} {...fieldProps} />
                </div>
              )}
              {!pickup && (
                <>
                  <Check on={form.faturaAyni} toggle={() => set('faturaAyni', !form.faturaAyni)}>Fatura adresi teslimat adresiyle aynı</Check>
                  {!form.faturaAyni && (
                    <div className="od-fields">
                      <Field label="Fatura adresi (il ve ilçe dahil)" name="faturaAdres" wide area {...fieldProps} />
                    </div>
                  )}
                </>
              )}
              <div className="od-fields">
                <Field label="Sipariş notu (isteğe bağlı)" name="not" wide area max={200} {...fieldProps} />
              </div>
              <button className="btn solid od-next">Ödemeye devam</button>
            </form>
          )}

          {step === 1 && (
            <>
              <h2>Ödeme tercihiniz</h2>
              <p className="od-kart">Tüm banka ve kredi kartları geçerlidir.</p>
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
                <small>{(form.ad + ' ' + form.soyad).trim() || 'Ad Soyad'}</small>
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
                  <dt>İletişim</dt>
                  <dd>{form.ad} {form.soyad}<br />{form.tel}<br />{form.eposta}</dd>
                  <button className="link" onClick={v.st1}>Değiştir</button>
                </div>
                <div>
                  <dt>Teslimat</dt>
                  <dd>
                    {v.shipName}<br />
                    {pickup ? form.magaza : `${form.mahalle}, ${form.adres}, ${form.ilce} / ${form.il} ${form.posta}`}
                    {form.baskasi && <><br />Teslim alacak: {form.aliciAd} · {form.aliciTel}</>}
                    {form.not && <><br />Not: {form.not}</>}
                  </dd>
                  <button className="link" onClick={v.st1}>Değiştir</button>
                </div>
                <div>
                  <dt>Fatura</dt>
                  <dd>
                    {form.fatura === 'kurumsal' ? <>{form.unvan}<br />{form.vergiDairesi} · {form.vergiNo}</> : <>Bireysel · {form.ad} {form.soyad}</>}
                    <br />
                    {pickup ? `${form.mahalle}, ${form.adres}, ${form.ilce} / ${form.il}` : form.faturaAyni ? 'Teslimat adresiyle aynı' : form.faturaAdres}
                  </dd>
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
              <Check on={news} toggle={() => setNews(!news)}>Kampanya ve yeniliklerden e-posta ve SMS ile haberdar olmak istiyorum (isteğe bağlı)</Check>
              <div className="od-legal">
                <a className="link" href="https://www.robertobravo.com/sozlesmeler/mesafeli-satis-sozlesmesi" target="_blank" rel="noopener">Sözleşmeyi açın</a>
                <a className="link" href="https://www.robertobravo.com/gizlilik-ve-kvkk" target="_blank" rel="noopener">KVKK aydınlatma metni</a>
              </div>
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
