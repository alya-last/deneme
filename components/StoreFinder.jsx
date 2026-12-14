'use client';

import { useState } from 'react';
import { STORES } from '@/lib/stores';
import { WA } from '@/lib/data';

const CITIES = [...new Set(STORES.map(s => s.city))];

export default function StoreFinder({ product }) {
  const [city, setCity] = useState(CITIES[0]);
  const [open, setOpen] = useState(STORES[0].name);
  const list = STORES.filter(s => s.city === city);
  const pick = c => {
    setCity(c);
    setOpen(STORES.find(s => s.city === c).name);
  };
  const ask = store => {
    const text = product
      ? `Merhaba, ${product.name} (${product.code}) parçasını ${store.name} adresinde görmek istiyorum.`
      : `Merhaba, ${store.name} hakkında bilgi almak istiyorum.`;
    return WA + '?text=' + encodeURIComponent(text);
  };
  const map = s => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s.name + ' ' + s.address + ' ' + s.city);

  return (
    <div className="stores">
      <div className="store-cities" role="group" aria-label="Şehir">
        {CITIES.map(c => (
          <button key={c} onClick={() => pick(c)} aria-pressed={city === c}>
            {c}<small>{STORES.filter(s => s.city === c).length} adres</small>
          </button>
        ))}
      </div>
      <ul>
        {list.map(s => {
          const on = open === s.name;
          return (
            <li key={s.name} className={on ? 'on' : undefined}>
              <button className="store-head" onClick={() => setOpen(on ? null : s.name)} aria-expanded={on}>
                <span>
                  <b>{s.name.replace(' Mağazası', '')}</b>
                  <small>{s.own ? 'Roberto Bravo butiği' : 'Yetkili satış noktası'}</small>
                </span>
                <i aria-hidden="true" />
              </button>
              {on && (
                <div className="store-body">
                  <p>{s.address}</p>
                  <a className="store-cta" href={ask(s)} target="_blank" rel="noopener">
                    {product ? 'Bu parçayı burada görün' : 'WhatsApp ile yazın'}
                  </a>
                  <div className="store-acts">
                    <a href={map(s)} target="_blank" rel="noopener">Yol tarifi</a>
                    <a href={'tel:' + s.phone.replace(/\s/g, '')}>Mağazayı arayın</a>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
      <a className="link" href="https://www.robertobravo.com/magazalar" target="_blank" rel="noopener">Diğer şehirler ve tüm mağazalar</a>
    </div>
  );
}
