'use client';

import { useShop } from '@/components/ShopProvider';
import PayLogo from '@/components/PayLogo';
import { PHOTOS } from '@/lib/stones';
import { COMPANY, ETBIS_URL, PAYMENTS } from '@/lib/legal';

export default function Footer() {
  const v = useShop();
  return (
    <>
      <footer>
        <p className="greet">Mutlu yıllar</p>
        <div className="fsv">
          <button onClick={v.oBook}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 6h16v15H4zM4 10.500h16M8.500 3.500v5M15.500 3.500v5" />
            </svg>
            <b>
              {"Randevu"}
            </b>
            <span>
              {"Mağazada veya görüntülü görüşme"}
            </span>
          </button>
          <button onClick={v.oSize}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="15" r="6" />
              <path d="m9.500 6 2.500-3 2.500 3-2.500 3Z" />
            </svg>
            <b>
              {"Ölçü rehberi"}
            </b>
            <span>
              {"Yüzük ölçünüzü öğrenin"}
            </span>
          </button>
          <button onClick={v.oStore}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 21s7-6.200 7-11.500a7 7 0 1 0-14 0C5 14.800 12 21 12 21Z" />
              <circle cx="12" cy="9.500" r="2.500" />
            </svg>
            <b>
              {"Mağazalar"}
            </b>
            <span>
              {"Adres ve iletişim"}
            </span>
          </button>
          <a href="https://wa.me/905302645815" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 5h16v11H10l-5 4v-4H4Z" />
            </svg>
            <b>
              {"Müşteri danışmanı"}
            </b>
            <span>
              {"WhatsApp +90 530 264 58 15"}
            </span>
          </a>
        </div>
        {' '}
        <div className="fmid">
          <div className="fcol">
            <button className="fh" onClick={v.f0} aria-expanded={v.fo0}>
              {"Müşteri hizmetleri"}
              <i>
                {"+"}
              </i>
            </button>
            <div className={v.fc0}>
              <a href="https://www.robertobravo.com/musteri-hizmetleri/servis-bakim" target="_blank" rel="noopener">
                {"Servis bakım"}
              </a>
              <a href="https://www.robertobravo.com/musteri-hizmetleri/iade-degisim" target="_blank" rel="noopener">
                {"İade ve değişim"}
              </a>
              <a href="https://www.robertobravo.com/musteri-hizmetleri/garanti-sartlari" target="_blank" rel="noopener">
                {"Garanti şartları"}
              </a>
              <a href="https://www.robertobravo.com/musteri-hizmetleri/kvkk" target="_blank" rel="noopener">
                {"KVKK"}
              </a>
              <a href="https://www.robertobravo.com/musteri-hizmetleri/kullanim-sartlari" target="_blank" rel="noopener">
                {"Kullanım şartları"}
              </a>
              <a href="https://www.robertobravo.com/sozlesmeler/mesafeli-satis-sozlesmesi" target="_blank" rel="noopener">
                {"Mesafeli satış"}
              </a>
              <button onClick={v.oSize}>
                {"Yüzük ölçüsü"}
              </button>
            </div>
          </div>
          {' '}
          <div className="fcol">
            <button className="fh" onClick={v.f1} aria-expanded={v.fo1}>
              {"Kurumsal"}
              <i>
                {"+"}
              </i>
            </button>
            <div className={v.fc1}>
              <a href="https://www.robertobravo.com/hakkimizda" target="_blank" rel="noopener">
                {"Hakkımızda"}
              </a>
              <a href="https://www.robertobravo.com/kurumsal/baskanin-mesaji" target="_blank" rel="noopener">
                {"Başkanın Mesajı"}
              </a>
              <a href="https://www.robertobravo.com/kurumsal/tarihce" target="_blank" rel="noopener">
                {"Tarihçe"}
              </a>
              <a href="https://www.robertobravo.com/kurumsal/vizyon-misyon" target="_blank" rel="noopener">
                {"Vizyon & Misyon"}
              </a>
              <a href="https://www.robertobravo.com/magazalar" target="_blank" rel="noopener">
                {"Mağazalar"}
              </a>
              <a href="https://935byrobertobravo.com" target="_blank" rel="noopener">
                {"935 Gümüş"}
              </a>
            </div>
          </div>
          {' '}
          <div className="fcol wide">
            <button className="fh" onClick={v.f2} aria-expanded={v.fo2}>
              {"Koleksiyonlar"}
              <i>
                {"+"}
              </i>
            </button>
            <div className={v.fc2}>
              <a href="https://www.robertobravo.com/tubogas" target="_blank" rel="noopener">
                <span lang="en">
                  {"Tubogas"}
                </span>
              </a>
              <a href="/salsa">
                <span lang="en">
                  {"Salsa"}
                </span>
              </a>
              <a href="https://www.robertobravo.com/marrakech" target="_blank" rel="noopener">
                <span lang="en">
                  {"Marrakech"}
                </span>
              </a>
              <a href="https://www.robertobravo.com/bigo" target="_blank" rel="noopener">
                <span lang="en">
                  {"Bigo"}
                </span>
              </a>
              <a href="https://www.robertobravo.com/global-warming" target="_blank" rel="noopener">
                <span lang="en">
                  {"Global Warming"}
                </span>
              </a>
              <a href="https://www.robertobravo.com/soul-dance" target="_blank" rel="noopener">
                <span lang="en">
                  {"Soul Dance"}
                </span>
              </a>
              <a href="https://www.robertobravo.com/white-dreams" target="_blank" rel="noopener">
                <span lang="en">
                  {"White Dreams"}
                </span>
              </a>
              <a href="https://www.robertobravo.com/gallica" target="_blank" rel="noopener">
                <span lang="en">
                  {"Gallica"}
                </span>
              </a>
              <a href="https://www.robertobravo.com/anatolian-carpets" target="_blank" rel="noopener">
                <span lang="en">
                  {"Kilim Collection"}
                </span>
              </a>
              <a href="https://www.robertobravo.com/noahs-ark" target="_blank" rel="noopener">
                <span lang="en">
                  {"Noah’s Ark"}
                </span>
              </a>
              <a href="https://www.robertobravo.com/le-grand-bleu" target="_blank" rel="noopener">
                <span lang="en">
                  {"Le Grand Bleu"}
                </span>
              </a>
              <a href="https://www.robertobravo.com/cool" target="_blank" rel="noopener">
                <span lang="en">
                  {"Cool"}
                </span>
              </a>
              <a href="https://www.robertobravo.com/black-orchid" target="_blank" rel="noopener">
                <span lang="en">
                  {"Black Orchid"}
                </span>
              </a>
              <a href="https://www.robertobravo.com/naviblue" target="_blank" rel="noopener">
                <span lang="en">
                  {"Naviblue"}
                </span>
              </a>
              <a href="https://www.robertobravo.com/monarch-butterfly" target="_blank" rel="noopener">
                <span lang="en">
                  {"Monarch Butterfly"}
                </span>
              </a>
              <a href="https://www.robertobravo.com/swan-lake" target="_blank" rel="noopener">
                <span lang="en">
                  {"Swan Lake"}
                </span>
              </a>
              <a href="https://www.robertobravo.com/attach" target="_blank" rel="noopener">
                <span lang="en">
                  {"Attach"}
                </span>
              </a>
              <a href="https://www.robertobravo.com/pied-de-poule" target="_blank" rel="noopener">
                <span lang="en">
                  {"Pied de Poule"}
                </span>
              </a>
              <a href="https://www.robertobravo.com/black-magic" target="_blank" rel="noopener">
                <span lang="en">
                  {"Black Magic"}
                </span>
              </a>
              <a href="https://www.robertobravo.com/reborn" target="_blank" rel="noopener">
                <span lang="en">
                  {"Reborn"}
                </span>
              </a>
              <a href="https://www.robertobravo.com/eyes-on-you" target="_blank" rel="noopener">
                <span lang="en">
                  {"Eyes on You"}
                </span>
              </a>
              <a href="https://www.robertobravo.com/art-deco" target="_blank" rel="noopener">
                <span lang="en">
                  {"Art Deco"}
                </span>
              </a>
            </div>
          </div>
          {' '}
          <div className="fatl">
            <h4>
              {"İletişim"}
            </h4>
            <span>
              {"Camii Kebir Mah. Taşkızak Tersanesi Cad. No: 47/53, İstanbul"}
            </span>
            <a href="tel:+905302645815">
              {"+90 530 264 58 15"}
            </a>
            <a href="mailto:info@robertobravo.com">
              {"info@robertobravo.com"}
            </a>
            <a href="https://instagram.com/robertobravo" target="_blank" rel="noopener">
              {"Instagram"}
            </a>
          </div>
        </div>
        {' '}
        <div className="fbrand">
          <img loading="lazy" decoding="async" className="fm" src="/img/monow.png" alt="" />
          <img loading="lazy" decoding="async" className="fw" src="/img/logod.png" alt="Roberto Bravo" />
        </div>
        {' '}
        <div className="fpay">
          <b>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M5 11h14v9H5zM8 11V8a4 4 0 0 1 8 0v3" /></svg>
            <span>Güvenli ödeme</span>
          </b>
          <ul aria-label="Ödeme yöntemleri">
            {PAYMENTS.map(p => <li key={p}><PayLogo name={p} /></li>)}
          </ul>
          <small>Kart bilgisi bu sitede tutulmaz. Prototip sürümünde ödeme alınmaz.</small>
          {ETBIS_URL && <a className="fetbis" href={ETBIS_URL} target="_blank" rel="noopener">ETBİS’e kayıtlıdır</a>}
        </div>
        <details className="fcredit">
          <summary>Görsel kaynakları</summary>
          <ul>
            {Object.entries(PHOTOS).map(([name, p]) => (
              <li key={name}><a href={p.page} target="_blank" rel="noopener"><span>{name}</span>: {p.author}, {p.license}</a></li>
            ))}
          </ul>
        </details>
        <p className="flegal">
          <span>{COMPANY.name}</span>
          <span>{COMPANY.address}</span>
        </p>
        <div className="fend">
          <span>
            {"© 2026 Roberto Bravo"}
          </span>
          <a href="https://www.robertobravo.com/gizlilik-ve-kvkk" target="_blank" rel="noopener">
            {"Gizlilik ve KVKK"}
          </a>
          <a href="https://www.robertobravo.com/web-push/preferences" target="_blank" rel="noopener">
            {"Bildirim tercihleri"}
          </a>
        </div>
      </footer>
    </>
  );
}
