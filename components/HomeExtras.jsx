'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useShop } from '@/components/ShopProvider';
import { COLLECTIONS } from '@/lib/collections';
import { css } from '@/lib/css';

const SHOWCASE = ['Salsa', 'Marrakech', 'Bigo', 'White Dreams', 'Gallica', 'Tubogas'].map(n => COLLECTIONS.find(c => c.name === n));
const outside = href => (href.startsWith('/') ? {} : { target: '_blank', rel: 'noopener' });

export function Trust() {
  return (
    <ul className="h-trust">
      <li><b>Sertifika</b><span>Her mücevherle birlikte verilir</span></li>
      <li><b>Sigortalı kargo</b><span>Ücretsiz teslimat</span></li>
      <li><b>Özel kutu</b><span>Hediyeye hazır sunum</span></li>
    </ul>
  );
}

export function Showcase() {
  return (
    <section className="sec">
      <div className="sh"><h2>Koleksiyonlar</h2></div>
      <div className="h-cols">
        {SHOWCASE.map(c => (
          <a key={c.name} href={c.href} {...outside(c.href)}>
            <span><img src={c.img} alt="" loading="lazy" referrerPolicy="no-referrer" /></span>
            <b lang="en">{c.name}</b>
          </a>
        ))}
      </div>
    </section>
  );
}

function Card({ p }) {
  return (
    <div className="h-card">
      <button className="h-ph" onClick={p.open} aria-label={p.name}>
        <img src={p.img} alt="" loading="lazy" referrerPolicy="no-referrer" style={css(p.fit)} />
      </button>
      <button className="cname" onClick={p.open}>{p.name}</button>
      <span className="cpr"><s>{p.old}</s><b>{p.price}</b></span>
    </div>
  );
}

export function SalsaShelf() {
  const v = useShop();
  return (
    <section className="sec">
      <div className="sh">
        <h2>Salsa koleksiyonu</h2>
        <Link className="link" href="/salsa">Tümünü görün</Link>
      </div>
      <div className="h-shelf">{(v.salsa || []).map(p => <Card key={p.id} p={p} />)}</div>
    </section>
  );
}

export function Marrakech() {
  const c = COLLECTIONS.find(x => x.name === 'Marrakech');
  return (
    <section className="h-mar">
      <div className="h-mar-img"><img src={c.img} alt="Marrakech koleksiyonu" loading="lazy" referrerPolicy="no-referrer" /></div>
      <div className="h-mar-t">
        <span className="eyb" lang="en">Marrakech</span>
        <h2>Çölün sıcak tonları</h2>
        <p>Fas mimarisi ve barok çizgilerden ilham alan, altında dantel gibi işlenmiş bir koleksiyon.</p>
        <a className="h-mar-a" href={c.href} target="_blank" rel="noopener">Koleksiyonu keşfedin</a>
      </div>
    </section>
  );
}

const TIERS = ['₺100.000 altı', '₺100.000 – ₺200.000', 'Özel parçalar'];

export function Gifts() {
  const v = useShop();
  const [tier, setTier] = useState(0);
  return (
    <section className="sec">
      <div className="sh"><h2>Yılbaşı hediye seçkisi</h2></div>
      <div className="h-tabs" role="group" aria-label="Fiyat aralığı">
        {TIERS.map((t, i) => <button key={t} aria-pressed={tier === i} onClick={() => setTier(i)}>{t}</button>)}
      </div>
      <div className="h-four">{((v.gifts || [])[tier] || []).map(p => <Card key={p.id} p={p} />)}</div>
    </section>
  );
}

export function Services() {
  const v = useShop();
  return (
    <section className="h-serv">
      <div>
        <span className="eyb">Mağazalar ve hizmetler</span>
        <h2>Parçayı yerinde görün</h2>
        <div className="h-serv-b">
          <button className="btn solid" onClick={v.oStore}>Mağaza bul</button>
          <button className="btn ghost" onClick={v.oBook}>Randevu alın</button>
        </div>
      </div>
      <dl>
        <div><dt>Mağazadan teslim</dt><dd>Siparişinizi size yakın mağazadan alın.</dd></div>
        <div><dt>Bakım</dt><dd>Mücevherinizin temizliği ve bakımı.</dd></div>
        <div><dt>Kazıma</dt><dd>Parçaya size özel bir yazı ekletin.</dd></div>
        <div><dt>Randevulu ziyaret</dt><dd>Danışmanla size ayrılan saatte görüşün.</dd></div>
      </dl>
    </section>
  );
}

export function Silver() {
  return (
    <a className="h-silver" href="https://935byrobertobravo.com" target="_blank" rel="noopener">
      <span lang="en">935 by Roberto Bravo</span>
      <b>Gümüş koleksiyonlar</b>
      <i>Keşfedin</i>
    </a>
  );
}
