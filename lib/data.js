export const WA = 'https://wa.me/905302645815';
export const MONEY = n => '₺' + Math.round(n).toLocaleString('tr-TR');
export const P = [
 {id:'ring',cat:'ring',col:'Black Orchid',name:'Black Orchid Yüzük',code:'ORHR0025-00',price:64064,old:128128,img:'p1',more:[],desc:'İki orkide, iki tomurcuk ve altın bir kelebek. 0,20 ct yakut ve 0,09 ct kırmızı safir.'},
 {id:'ear',cat:'ear',col:'Black Orchid',name:'Black Orchid Küpe',code:'ORHE0025-00',price:86398,old:172796,img:'p2',more:[],desc:'Kırmızı taşlı orkide ve altın kelebek.'},
 {id:'neck',cat:'neck',col:'Black Orchid',name:'Black Orchid Kolye',code:'ORN000003-00',price:104000,old:208000,img:'p3',more:[],desc:'İnce altın zincirde orkide; mavi taş ve iki parlak taş.'},
 {id:'bear',cat:'ear',col:'Black Orchid',name:'Mavi Taşlı Orkide Küpe',code:'ORE000003-00',price:104208,old:208416,img:'p4',more:[],desc:'Siyah yapraklar arasında mavi damla taş.'},
 {id:'branch',cat:'neck',col:'Black Orchid',name:'Orkide Dalı Kolye',code:'ORHP0025-00',price:75530,old:151060,img:'p5',more:[],desc:'Küçük bir orkide dalı ve kelebek.'},
 {id:'drop',cat:'ear',col:'Black Orchid',name:'Orkide Damla Küpe',code:'ORHE0001-00',price:43966,old:87932,img:'p7',more:[],desc:'Orkideden sarkan iki kırmızı damla taş.'},
 {id:'collar',cat:'neck',col:'Black Orchid',name:'Orkide Gerdanlık',code:'ORN000014-00',price:513266,old:1026532,img:'p6',more:[],desc:'Orkide çiçeklerinden oluşan gerdanlık.'},
 {id:'brace',cat:'wrist',col:'Roberto Bravo',name:'Altın Bileklik',code:'Kod danışmanda',img:'brace',more:[],desc:'Altın bileklik.'},
 {id:'watch',cat:'watch',col:'Roberto Bravo',name:'Roberto Bravo Saat',code:'M1271S-2G',img:'watch',more:[],desc:'Taşlı kasa, siyah kayış.'},
 {id:'band',cat:'ring',col:'Roberto Bravo',name:'Beyaz Altın Yüzük',code:'Kod danışmanda',img:'band',more:[],desc:'Taşlı beyaz altın yüzük.'},
 {id:'pend',cat:'neck',col:'Roberto Bravo',name:'Çiçek Kolye',code:'Kod danışmanda',img:'pend',more:[],desc:'Çiçek formunda uçlu kolye.'},
 {id:'tubo',cat:'ear',col:'Roberto Bravo',name:'Püskül Küpe',code:'Kod danışmanda',img:'tubo',more:[],desc:'Üç renkli püskül formunda küpe.'}
];
export const byId = id => P.find(p => p.id === id);
export const FIT = () => 'object-fit:contain;mix-blend-mode:multiply;padding:6%';
export const CATS = { all:['Tüm ürünler',''], sale:['%50 indirim','10–31 Aralık 2026'], ring:['Yüzükler',''], ear:['Küpeler',''], neck:['Kolyeler',''], wrist:['Bileklikler',''], watch:['Saatler',''] };
export const addDays = n => { const d = new Date(); let k = 0; while (k < n) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) k++; } return d; };
export const fmt = d => d.toLocaleDateString('tr-TR', { day:'numeric', month:'long' });
export const STEPS = [[0,'Sipariş onayı','Siparişiniz atölye sırasına alınır.'],[1,'Taş seçimi','Parçanızın taşları ayrılır.'],[3,'Altın işçiliği','Gövde ve yapraklar elde hazırlanır.'],[5,'Mine ve mıhlama','Renk pişer, taşlar yerine oturur.'],[7,'Kontrol ve kargo','İncelenir, kutulanır, yola çıkar.']];
export const IMG = key => `/img/${key}.jpg`;
