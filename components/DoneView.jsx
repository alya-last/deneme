'use client';

import { Fragment } from 'react';
import { useShop } from '@/components/ShopProvider';

export default function DoneView() {
  const v = useShop();
  return (
    <>
      <section className="done">
        <h1>
          {"Siparişiniz alındı"}
        </h1>
        <p>
          {"Örnek onay ekranı. Gerçek bir sipariş oluşturulmadı."}
        </p>
        <p>
          {"Ürününüz sizin için özel olarak üretilecek. Tahmini kargoya veriliş: "}
          <b>
            {v.ready}
          </b>
        </p>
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
        </div>
        <button className="btn solid" onClick={v.goHome}>
          {"Ana sayfaya dönün"}
        </button>
      </section>
    </>
  );
}
