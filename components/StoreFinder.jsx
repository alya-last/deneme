'use client';

import { useState } from 'react';
import { STORES } from '@/lib/stores';
import { STOCK } from '@/lib/stock';

const CITIES = [...new Set(STORES.map(s => s.city))];

export default function StoreFinder({ product }) {
  const stock = product ? STOCK[product.code] : undefined;
  // stok biliniyorsa yalnızca parçanın bulunduğu mağazalar listelenir
  const have = stock ? STORES.filter(s => stock[s.name] > 0) : STORES;
  const cities = CITIES.filter(c => have.some(s => s.city === c));
  const [city, setCity] = useState(cities[0]);
  const [open, setOpen] = useState(have[0]?.name);
  const list = have.filter(s => s.city === city);
  const pick = c => {
    setCity(c);
    setOpen(have.find(s => s.city === c).name);
  };
  const map = s => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s.name + ' ' + s.address + ' ' + s.city);
  const note = !product ? null
    : !stock ? 'Bu parçanın mağaza stoğu henüz sisteme bağlanmadı.'
    : have.length ? `Bu parça şu an ${have.length} mağazada var.`
    : 'Bu parça şu an mağazalarda yok, sizin için üretilir.';

  return (
    <div className="stores">
      {note && <p className={have.length && stock ? 'stock yes' : 'stock'}>{note}</p>}
      <div className="store-cities" role="group" aria-label="Şehir">
        {cities.map(c => (
          <button key={c} onClick={() => pick(c)} aria-pressed={city === c}>
            {c}<small>{have.filter(s => s.city === c).length} {stock ? 'mağaza' : 'adres'}</small>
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
                  <small>{s.own ? 'Roberto Bravo butiği' : 'Yetkili satış noktası'}{stock ? ' · stokta ' + stock[s.name] + ' adet' : ''}</small>
                </span>
                <i aria-hidden="true" />
              </button>
              {on && (
                <div className="store-body">
                  <p>{s.address}</p>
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
