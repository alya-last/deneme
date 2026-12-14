import { CATS, FIT, IMG, MONEY, P, STEPS, WA, addDays, byId, fmt } from './data';
import { pathFor } from './routes';
import { load, save } from './storage';

export class Shop {
  state = { proc:false, view:'home', cat:'all', sort:0, cur:'ring', img:0, size:13, mm:16.9, ov:null, lv:null, mega:null, bag:[], wish:[], recent:[], gift:false, note:'', bagGift:false, eng:false, engrave:'', ref:false, inst:false, zoom:false, acc:0, spot:0, set:{ring:true,ear:true,neck:false}, gt:'all', gb:0, box:false, q:'', toast:'', stick:false, mini:false, step:1, shipm:0, paym:0, agree:false, fo:-1, bk:0, bd:0, bt:1, mounted:false };

  constructor(notify, navigate) {
    this.notify = notify;
    this.navigate = navigate;
  }

  setState(update) {
    const patch = typeof update === 'function' ? update(this.state) : update;
    this.state = { ...this.state, ...patch };
    if (this.state.mounted) save(this.state);
    this.notify();
  }

  mount() {
    this.setState({ ...load(), mounted:true, step:1, agree:false, engrave:'', gift:false });
    this.onScroll = () => {
      const y = window.scrollY, stick = y > 900, mini = y > 120;
      if (stick !== this.state.stick || mini !== this.state.mini) this.setState({ stick, mini, mega:null });
    };
    this.onKey = e => { if (e.key === 'Escape') this.setState({ ov:null, zoom:false, mega:null }); };
    window.addEventListener('scroll', this.onScroll, { passive:true });
    document.addEventListener('keydown', this.onKey);
  }
  unmount() {
    clearTimeout(this.tt); window.removeEventListener('scroll', this.onScroll); document.removeEventListener('keydown', this.onKey); }

  go(view, more, options) {
    const next = { ...this.state, ...(more || {}), view };
    this.setState({ ...(more || {}), view, ov:null, mega:null, zoom:false, lv:null, stick:false });
    this.navigate(pathFor(next), options);
  }
  open(id) {
    const s = this.state;
    const recent = (s.view === 'pdp' ? [s.cur] : []).concat(s.recent).filter((x, i, a) => x !== id && a.indexOf(x) === i).slice(0, 4);
    this.go('pdp', { cur:id, img:0, ref:false, inst:false, proc:false, eng:false, engrave:'', gift:false, acc:0, spot:0, recent });
  }
  say(toast) { clearTimeout(this.tt); this.setState({ toast }); this.tt = setTimeout(() => this.setState({ toast:'' }), 2200); }
  put(items, then) {
    this.setState(s => {
      let bag = s.bag.slice();
      items.forEach(it => { const i = bag.findIndex(l => l.key === it.key); if (i < 0) bag.push(Object.assign({ qty:1 }, it)); else bag[i] = Object.assign({}, bag[i], { qty:bag[i].qty + 1 }); });
      return Object.assign({ bag }, then || { ov:'bag' });
    });
  }
  lineFor(id) {
    const s = this.state, p = byId(id), mine = id === s.cur && s.view === 'pdp';
    const size = p.cat === 'ring' ? s.size : null, eng = mine ? s.engrave.trim() : '', gift = mine && s.gift;
    return { key:[id, size, eng, gift].join('|'), id, size, eng, gift };
  }
  quick(id) {
    const p = byId(id);
    if (!p.price) return this.open(id);
    this.put([this.lineFor(id)], this.state.view === 'bag' ? {} : { ov:'bag' });
    this.say(p.cat === 'ring' ? p.name + ' eklendi · ölçü ' + this.state.size : p.name + ' sepete eklendi');
  }

  renderVals(route) {
    const S = { ...this.state, ...route }, set = o => () => this.setState(o);
    const liked = id => S.wish.indexOf(id) >= 0;
    const vm = p => {
      const priced = !!p.price;
      return { id:p.id, name:p.name, code:p.code, col:p.col, desc:p.desc, priced, ask:!priced,
        price:priced ? MONEY(p.price) : 'Fiyat için iletişim', old:priced ? MONEY(p.old) : '', off:priced ? Math.round((1 - p.price / p.old) * 100) : '',
        save:priced ? MONEY(p.old - p.price) : '', img:IMG(p.img), fit:FIT(p.img), hasAlt:!!p.more[0], alt:p.more[0] ? IMG(p.more[0]) : IMG(p.img),
        liked:liked(p.id), quickLabel:priced ? 'Sepete ekle' : 'İncele', addLabel:priced ? 'Sepete ekle' : 'İncele',
        open:() => this.open(p.id), add:() => this.quick(p.id),
        fav:() => { this.setState({ wish:liked(p.id) ? S.wish.filter(x => x !== p.id) : S.wish.concat(p.id) }); this.say(liked(p.id) ? 'Favorilerden çıkarıldı' : 'Favorilere eklendi'); } };
    };
    const c = byId(S.cur) || P[0], cur = vm(c);
    cur.isRing = c.cat === 'ring' && cur.priced; cur.catName = CATS[c.cat][0];
    const gal = [c.img].concat(c.more); cur.many = gal.length > 1;
    const at = Math.min(S.img, gal.length - 1), k = gal[at];
    const src = g => IMG(g);
    const thumbs = gal.map((g, i) => ({ src:src(g), label:'Görsel ' + (i + 1), play:'', on:i === at, pick:set({ img:i }) }));

    let list = P.filter(p => S.cat === 'all' ? true : S.cat === 'sale' ? !!p.price : S.cat === 'salsa' ? p.col === 'Salsa' : p.cat === S.cat);
    if (S.sort) list = list.slice().sort((a, b) => ((a.price || 1e9) - (b.price || 1e9)) * (S.sort === 1 ? 1 : -1));

    const count = S.bag.reduce((n, l) => n + l.qty, 0);
    const sum = f => S.bag.reduce((n, l) => n + f(byId(l.id)) * l.qty, 0);
    const total = sum(p => p.price), gross = sum(p => p.old);
    const lines = S.bag.map(l => {
      const p = byId(l.id);
      const sub = [p.code, l.size ? 'Ölçü ' + l.size : '', l.eng ? 'Gravür “' + l.eng + '”' : '', l.gift ? 'Hediye paketi' : ''].filter(Boolean).join(' · ');
      const bump = d => () => this.setState(s => ({ bag:s.bag.map(x => x.key === l.key ? Object.assign({}, x, { qty:x.qty + d }) : x).filter(x => x.qty > 0) }));
      const open = () => this.open(p.id);
      const toFav = () => { this.setState(s => ({ wish:s.wish.indexOf(p.id) < 0 ? s.wish.concat(p.id) : s.wish, bag:s.bag.filter(x => x.key !== l.key) })); this.say('Favorilere taşındı'); };
      const setSize = size => this.setState(s => {
        const key = [l.id, size, l.eng, l.gift].join('|');
        if (key === l.key) return {};
        const same = s.bag.find(x => x.key === key);
        return { bag:s.bag.filter(x => x.key !== key).map(x => x.key === l.key ? { ...x, key, size, qty:x.qty + (same ? same.qty : 0) } : x) };
      });
      return { key:l.key, size:l.size, open, toFav, setSize, name:p.name, img:IMG(p.img), sub, qty:l.qty, total:MONEY(p.price * l.qty), old:MONEY(p.old * l.qty), inc:bump(1), dec:bump(-1), remove:bump(-l.qty) };
    });
    const inBag = id => S.bag.some(l => l.id === id);
    const cats = S.bag.map(l => byId(l.id).cat);
    const recs = P.filter(p => p.price && !inBag(p.id)).sort((a, b) => (cats.indexOf(a.cat) >= 0 ? 1 : 0) - (cats.indexOf(b.cat) >= 0 ? 1 : 0)).slice(0, 4).map(vm);

    const ready = S.mounted ? fmt(addDays(7)) : '';
    const steps = STEPS.map((x, i) => ({ n:'0' + (i + 1), t:x[1], d:x[2], date:x[0] ? (S.mounted ? fmt(addDays(x[0])) : '') : 'Bugün' }));
    const now = new Date();

    const chips = (arr, val, key) => arr.map((t, i) => ({ t, on:val === i, pick:set({ [key]:i }) }));
    const setIds = ['ring','ear','neck'], chosen = setIds.filter(id => S.set[id]);
    const q = S.q.trim().toLocaleLowerCase('tr');
    const results = P.filter(p => !q || (p.name + ' ' + p.code + ' ' + p.col + ' ' + CATS[p.cat][0] + ' ' + p.desc).toLocaleLowerCase('tr').indexOf(q) >= 0);

    const kinds = ['Mağazada','Görüntülü','Telefonla'], times = ['11:00','14:00','16:00','18:00'];
    const days = []; { const d = new Date(); while (S.mounted && days.length < 4) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) days.push(d.toLocaleDateString('tr-TR', { weekday:'short', day:'numeric', month:'short' })); } }
    const bText = kinds[S.bk] + ' görüşme: ' + days[S.bd] + ', saat ' + times[S.bt];

    const MM = []; for (let n = 6; n <= 22; n++) MM.push([n, (n + 40) / Math.PI]);
    const sug = MM.reduce((a, b) => Math.abs(b[1] - S.mm) < Math.abs(a[1] - S.mm) ? b : a)[0];
    const sizes = MM.map(m => ({ n:m[0], on:m[0] === S.size, pick:set({ size:m[0] }) }));
    const std = S.size === 13 || S.size === 14;

    const cat = key => () => this.go('plp', { cat:key, sort:0 });
    const ov = key => () => this.setState({ ov:key, mega:null, lv:null });
    const names = { ring:'Yüzükler', ear:'Küpeler', neck:'Kolyeler' };
    const mega = k2 => () => S.mega !== k2 && this.setState({ mega:k2 });
    const isMegaCat = !!names[S.mega];
    const shipNames = ['Adrese sigortalı teslimat','Mağazadan teslim'], payNames = ['Kredi kartı','Banka kartı','Havale / EFT'];

    const v = {
      topCls:S.mini ? 'tight' : '',
      isHome:S.view === 'home', isPlp:S.view === 'plp', isPdp:S.view === 'pdp', isBag:S.view === 'bag', isCheckout:S.view === 'checkout', isDone:S.view === 'done',
      goHome:() => this.go('home'), goAll:cat('all'), goSale:cat('sale'), goRing:cat('ring'), goEar:cat('ear'), goNeck:cat('neck'), goWrist:cat('wrist'), goWatch:cat('watch'), goCat:cat(c.cat),
      goBag:() => this.go('bag'), goCheckout:() => this.go('checkout', { step:1, agree:false }),
      openRing:() => this.open('ring'), openEar:() => this.open('ear'), openNeck:() => this.open('neck'),
      megaOff:() => S.mega && this.setState({ mega:null }), mCol:mega('col'), mRing:mega('ring'), mEar:mega('ear'), mNeck:mega('neck'),
      megaCol:S.mega === 'col', hasMega:isMegaCat, megaTitle:isMegaCat ? names[S.mega] : '', megaList:isMegaCat ? P.filter(p => p.cat === S.mega).slice(0, 4).map(vm) : [], megaAll:() => this.go('plp', { cat:S.mega, sort:0 }),
      best:['ring','ear','neck','bear'].map(id => vm(byId(id))),
      salsa:['ar1000-wdv','akp2000','ap314-wd','ablk0596','ar314-wgbdwd','akp2012-wgbdwd','ap314-wdbd','babl555-wgbdwd'].map(id => vm(byId('salsa-' + id))),
      gifts:[['neck','drop','branch','salsa-so02rl1a'],['salsa-akp2000','salsa-ar314-wgbdwd','salsa-ap314-wdbd','salsa-ar1000-wd'],['salsa-babl555-wgbdwd','collar','wdream','salsa-ablk0586-r']].map(ids => ids.map(id => vm(byId(id)))), steps, ready, beforeNY:S.mounted && now.getFullYear() === 2026 && addDays(7) < new Date(2026, 11, 31),
      plpTitle:CATS[S.cat][0], plpSub:CATS[S.cat][1], plpCount:list.length + ' parça', list:list.map(vm),
      filters:S.cat === 'salsa' ? [] : [['all','Tümü','p6'],['ring','Yüzük','p1'],['ear','Küpe','p2'],['neck','Kolye','p3'],['wrist','Bileklik','brace'],['watch','Saat','watch']].map(f => ({ t:f[1], img:IMG(f[2]), count:f[0] === 'all' ? P.length : P.filter(p => p.cat === f[0]).length, on:S.cat === f[0], pick:() => this.go('plp', { cat:f[0] }, { scroll:false }) })),
      sorts:chips(['Önerilen','Fiyat artan','Fiyat azalan'], S.sort, 'sort'),

      cur, thumbs, main:{ src:src(k), fit:FIT(k) }, proc:S.proc, tProc:set({ proc:!S.proc }), pos:(at + 1) + ' / ' + gal.length,
      prev:set({ img:(at + gal.length - 1) % gal.length }), next:set({ img:(at + 1) % gal.length }), zoom:S.zoom, tZoom:set({ zoom:!S.zoom }),
      favText:cur.liked ? 'Favorilerimde' : 'Favorilere ekle',
      ref:S.ref, tRef:set({ ref:!S.ref }), inst:S.inst, tInst:set({ inst:!S.inst }), instMark:S.inst ? '−' : '+',
      plans:c.price ? [1,3,6].map(n => ({ n:n === 1 ? 'Tek çekim' : n + ' taksit', v:n === 1 ? MONEY(c.price) : n + ' × ' + MONEY(c.price / n) })) : [],
      size:S.size, sizes, std, nonStd:!std,
      engOpen:S.eng, tEng:set({ eng:!S.eng }), engrave:S.engrave, onEng:e => this.setState({ engrave:e.target.value.slice(0, 14) }), engText:S.engrave || 'Adınız', engShort:S.engrave ? '“' + S.engrave + '”' : '+',
      gift:S.gift, giftMark:S.gift ? '✓' : '', tGift:set({ gift:!S.gift }), note:S.note, onNote:e => this.setState({ note:e.target.value }),
      addCur:() => { this.put([this.lineFor(c.id)]); },
      buyNow:() => { this.put([this.lineFor(c.id)], {}); this.go('checkout', { step:1, agree:false }); },
      askUrl:WA + '?text=' + encodeURIComponent('Merhaba, ' + c.name + ' (' + c.code + ') hakkında bilgi almak istiyorum.'),
      hintUrl:'https://wa.me/?text=' + encodeURIComponent('Küçük bir ipucu: ' + c.name + ' · ' + (c.url || 'https://www.robertobravo.com/black-orchid')),
      specs:[['Koleksiyon', c.col],['Model kodu', c.code]].concat(c.id === 'ring' ? [['Teknik','Sıcak mine']] : []).concat([['Üretim','Siparişe özel, tahmini 7 iş günü'],['Sertifika','Danışmandan teyit edin']]).map(x => ({ k:x[0], v:x[1] })),
      set:setIds.map(id => { const p = byId(id), on = !!S.set[id]; return { name:p.name, price:MONEY(p.price), img:IMG(p.img), on, mark:on ? '✓' : '+', tog:set({ set:Object.assign({}, S.set, { [id]:!on }) }) }; }),
      setCount:chosen.length, setTotal:MONEY(chosen.reduce((n, id) => n + byId(id).price, 0)), addSet:() => chosen.length && this.put(chosen.map(id => this.lineFor(id))),
      related:P.filter(p => p.id !== c.id && p.price).sort((a, b) => (b.col === c.col ? 1 : 0) - (a.col === c.col ? 1 : 0) || (a.cat === c.cat ? 1 : 0) - (b.cat === c.cat ? 1 : 0)).slice(0, 4).map(vm),
      recent:S.recent.filter(id => id !== c.id).map(id => vm(byId(id))), hasRecent:S.recent.some(id => id !== c.id),
      stickOn:S.stick && S.view === 'pdp' && cur.priced && !S.ov,

      left:(() => { if (!S.mounted) return ''; const d = Math.ceil((new Date(2027, 0, 1) - now) / 864e5) - 1; return d > 0 ? 'Bitmesine ' + d + ' gün' : 'Kampanyanın son günü'; })(),
      lines, hasBag:count > 0, noBag:count === 0, bagCount:count, amount:total, total:MONEY(total), gross:MONEY(gross), saved:MONEY(gross - total), third:MONEY(total / 3),
      recs, hasRecs:recs.length > 0 && count > 0,
      bagGift:S.bagGift, bagGiftMark:S.bagGift ? '✓' : '', tBagGift:set({ bagGift:!S.bagGift }),

      st1:set({ step:1 }), st2:set({ step:2 }), st3:set({ step:3 }), step1:S.step === 1, step2:S.step === 2, step3:S.step === 3,
      ship:chips(shipNames, S.shipm, 'shipm'), pays:chips(payNames, S.paym, 'paym'), shipName:shipNames[S.shipm], payName:payNames[S.paym],
      addrLabel:S.shipm ? 'Teslim alınacak mağaza' : 'Teslimat adresi', payLabel:S.paym === 2 ? 'Havale bilgileri sipariş sonrası iletilir' : 'Kart bilgisi ödeme sağlayıcısının güvenli ekranında alınır',
      agree:S.agree, agreeMark:S.agree ? '✓' : '', tAgree:set({ agree:!S.agree }), payCls:S.agree ? 'btn solid shine' : 'btn off',
      place:() => S.agree ? this.go('done', { bag:[], bagGift:false }) : this.say('Önce sözleşme kutusunu işaretleyin'),

      vBag:S.ov === 'bag', vWish:S.ov === 'wish', vSearch:S.ov === 'search', vMenu:S.ov === 'menu', vSize:S.ov === 'size', vBook:S.ov === 'book', vStore:S.ov === 'store',
      close:set({ ov:null, lv:null }), oBag:ov('bag'), oWish:ov('wish'), oSearch:ov('search'), oMenu:ov('menu'), oSize:ov('size'), oBook:ov('book'), oStore:ov('store'),
      wished:S.wish.map(id => vm(byId(id))), hasWish:S.wish.length > 0, noWish:!S.wish.length, wishCount:S.wish.length,
      q:S.q, onQ:e => this.setState({ q:e.target.value }), results:results.map(vm), found:results.length + ' sonuç',
      hints:['Yüzük','Küpe','Kolye','Orkide','Saat'].map(t => ({ t, on:S.q === t, pick:set({ q:S.q === t ? '' : t }) })),
      lvRoot:S.lv !== 'col', lvIsCol:S.lv === 'col', lvCol:set({ lv:'col' }), lvBack:set({ lv:null }),
      mm:S.mm, onMm:e => this.setState({ mm:+e.target.value }), mmText:S.mm.toLocaleString('tr-TR', { minimumFractionDigits:1 }) + ' mm', sug, useSug:set({ size:sug, ov:null }),
      circle:'width:' + Math.round(S.mm * 9) + 'px;height:' + Math.round(S.mm * 9) + 'px',
      table:MM.map(m => ({ n:m[0], d:m[1].toFixed(1).replace('.', ',') + ' mm' })),
      bKinds:chips(kinds, S.bk, 'bk'), bDays:chips(days, S.bd, 'bd'), bTimes:chips(times, S.bt, 'bt'), bText, bUrl:WA + '?text=' + encodeURIComponent('Merhaba, randevu rica ediyorum. ' + bText),

      toast:S.toast, hasToast:!!S.toast, waCls:'wa' + (S.view === 'pdp' && S.stick ? ' up' : '') + (S.ov ? ' off' : ''),
      toTop:() => window.scrollTo({ top:0, behavior:'smooth' })
    };
    for (let i = 0; i < 4; i++) { const on = S.acc === i; v['x' + i] = on; v['a' + i] = set({ acc:on ? -1 : i }); }
    for (let i = 0; i < 3; i++) { const on = S.fo === i; v['f' + i] = set({ fo:on ? -1 : i }); v['fo' + i] = on; v['fc' + i] = on ? 'fl open' : 'fl'; }
    return v;
  }
}
