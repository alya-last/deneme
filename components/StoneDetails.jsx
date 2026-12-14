import StoneArt from '@/components/StoneArt';
import { PHOTOS, STONES } from '@/lib/stones';

export default function StoneDetails({ product }) {
  const info = STONES[product.id];
  return (
    <div className="stone">
      <span className="eyb">Taş ve malzeme</span>
      <h2>Parçanın içindekiler</h2>
      {info ? (
        <>
          <dl className="stone-metal">
            <div><dt>Maden</dt><dd>{info.gold || 'Danışmana sorun'}</dd></div>
            <div><dt>Yaklaşık ağırlık</dt><dd>{info.weight || 'Danışmana sorun'}</dd></div>
            <div><dt>Model</dt><dd>{product.code}</dd></div>
          </dl>
          {!info.stones.length && <p>Bu parçanın taş bilgisi ürün sayfasında belirtilmemiş. Danışmanınızdan isteyebilirsiniz.</p>}
          <div className="stone-grid">
            {info.stones.map(([name, count, carat, grade, cut], i) => (
              <article key={i}>
                <StoneArt photo={PHOTOS[name]} name={name} />
                <b>{name}</b>
                <strong>{carat} <small>ct</small></strong>
                <span>{[count && count + ' adet', cut, grade].filter(Boolean).join(' · ')}</span>
              </article>
            ))}
          </div>
          {info.stones.some(([name]) => PHOTOS[name]) && (
            <p className="stone-credit">
              Fotoğraflar temsilidir, parçadaki taşın kendisi değildir. Wikimedia Commons:{' '}
              {[...new Set(info.stones.map(([name]) => name))].filter(name => PHOTOS[name]).map(name => (
                <a key={name} href={PHOTOS[name].page} target="_blank" rel="noopener">
                  {name}: {PHOTOS[name].author}, {PHOTOS[name].license}
                </a>
              ))}
            </p>
          )}
          <p className="small">Değerler markanın ürün bilgisine dayanır ve yaklaşıktır. Sertifika için danışmanınıza başvurun.</p>
        </>
      ) : (
        <p>Bu parçanın taş ve ayar bilgisi henüz yayımlanmadı. Danışmanınızdan isteyebilirsiniz.</p>
      )}
    </div>
  );
}
