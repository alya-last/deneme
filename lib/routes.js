export const CATEGORY_PATHS = {
  all: 'koleksiyonlar', sale: 'indirim', ring: 'yuzukler', ear: 'kupeler',
  neck: 'kolyeler', wrist: 'bileklikler', watch: 'saatler', salsa: 'salsa',
};
const PAGES = { home: '/', bag: '/sepet', checkout: '/odeme', done: '/siparis-onayi' };

export function pathFor({ view, cat, cur }) {
  if (view === 'plp') return '/' + CATEGORY_PATHS[cat];
  if (view === 'pdp') return '/urun/' + cur;
  return PAGES[view];
}

export function routeFrom(pathname) {
  const [first, second] = pathname.split('/').filter(Boolean);
  if (first === 'urun') return { view: 'pdp', cur: second };
  const cat = Object.keys(CATEGORY_PATHS).find(k => CATEGORY_PATHS[k] === first);
  if (cat) return { view: 'plp', cat };
  return { view: Object.keys(PAGES).find(k => PAGES[k] === pathname) || 'home' };
}
