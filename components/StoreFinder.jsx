'use client';

import { useState } from 'react';
import { STORES } from '@/lib/stores';
import { WA } from '@/lib/data';

const CITIES = ['Tümü', ...new Set(STORES.map(s => s.city))];

export default function StoreFinder({ product }) {
  const [city, setCity] = useState('Tümü');
  const ask = store => {
    const text = product
      ? `Merhaba, ${product.name} (${product.code}) ${store.name} mağazasında görülebilir mi?`
      : `Merhaba, ${store.name} hakkında bilgi almak istiyorum.`;
    return WA + '?text=' + encodeURIComponent(text);
  };

  return (
    <div className="stores">
      <div className="store-cities" role="group" aria-label="Şehir">
        {CITIES.map(c => (
          <button key={c} onClick={() => setCity(c)} aria-pressed={city === c}>{c}</button>
        ))}
      </div>
      <ul>
        {STORES.filter(s => city === 'Tümü' || s.city === city).map(s => (
          <li key={s.name}>
            <span className="store-kind">{s.own ? 'Roberto Bravo mağazası' : 'Satış noktası'} · {s.city}</span>
            <b>{s.name}</b>
            <p>{s.address}</p>
            <div>
              <a href={'tel:' + s.phone.replace(/\s/g, '')}>{s.phone}</a>
              <a href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s.name + ' ' + s.address + ' ' + s.city)} target="_blank" rel="noopener">Yol tarifi</a>
              <a href={ask(s)} target="_blank" rel="noopener">{product ? 'Bu parçayı sorun' : 'WhatsApp'}</a>
            </div>
          </li>
        ))}
      </ul>
      <a className="link" href="https://www.robertobravo.com/magazalar" target="_blank" rel="noopener">Diğer şehirler ve tüm mağazalar</a>
    </div>
  );
}
