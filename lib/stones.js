import { SALSA_STONES } from './salsa';

// Kaynak: robertobravo.com ürün sayfaları. Sayfada bulunmayan bilgi boş bırakılır.
// Satır: [taş, adet, toplam karat, renk/berraklık, kesim]
export const STONES = {
  ...SALSA_STONES,
  wdream: { gold: '14 ayar sarı altın', stones: [['Sedef', 3, '11,85', '', ''], ['Pırlanta', 55, '1,01', 'G-H / SI', 'Yuvarlak'], ['Sitrin', 3, '1,95', '', 'Yuvarlak'], ['Mine', '', '0,01', '', '']] },
  ring: { stones: [['Yakut', '', '0,20', '', ''], ['Kırmızı safir', '', '0,09', '', '']] },
  ear: { gold: '14 ayar sarı altın', weight: '8 gr', stones: [['Yakut', 2, '0,40', '', 'Damla'], ['Kırmızı safir', 4, '0,12', '', 'Yuvarlak']] },
  bear: { gold: '14 ayar sarı altın', weight: '10 gr', stones: [['Pırlanta', 4, '0,12', 'G-H / SI', 'Yuvarlak'], ['London mavi topaz', 2, '1,20', '', 'Damla']] },
  neck: { gold: '14 ayar sarı altın', weight: '10 gr', stones: [['Pırlanta', 2, '0,06', 'G-H / SI', 'Yuvarlak'], ['Mavi taş (cinsini teyit edin)', 1, '0,60', '', 'Damla']] },
  drop: { weight: '4,25 gr', stones: [['Yakut', '', '0,80', '', ''], ['Kırmızı safir', '', '0,06', '', '']] },
  collar: { gold: '14 ayar sarı altın', weight: '48 gr', stones: [['Yakut', 8, '1,60', '', 'Damla'], ['Kırmızı safir', 20, '0,53', '', 'Yuvarlak'], ['Yeşil safir', 52, '0,26', '', 'Yuvarlak'], ['Pırlanta', 2, '0,06', 'G-H / SI', 'Yuvarlak']] },
};

// Temsili taş fotoğrafları (Wikimedia Commons, serbest lisans). Parçadaki taşın kendisi değildir.
const photo = (file, author, license) => ({
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/' + file + '?width=330',
  page: 'https://commons.wikimedia.org/wiki/File:' + file,
  author, license,
});
const RUBY = photo('Cut_Ruby.jpg', 'Bkell', 'kamu malı');
const RED = photo('Ruby_gem.JPG', 'Humanfeather', 'CC BY 3.0');
const DIAMOND = photo('Round_Brilliant_Cut_Diamond.jpg', 'Petragems', 'CC BY-SA 4.0');
const TOPAZ = photo('London_blue_topaz.JPG', 'Humanfeather / michelle jo', 'CC BY 3.0');
const BLUE = photo('Fancy_Light_blue_Diamond_created_by_Syntechno_LTD.jpg', 'Igor Stratichuk', 'CC BY-SA 4.0');
const BLACK = photo('The_Black_Moon_Diamond.jpg', 'Thumpy894', 'CC BY-SA 3.0');
const BROWN = photo('Diamond-270244.jpg', 'Rob Lavinsky, iRocks.com', 'CC BY-SA 3.0');
const CITRINE = photo('Citrin_cut.jpg', 'Wela49', 'CC BY-SA 3.0');
const NACRE = photo('Nacre.jpg', 'Montrealais', 'CC BY-SA 3.0');
const ENAMEL = photo('Cluny_-_Bague_de_Mariage_juive_-_XIVe_s_-_Or_%26_email_cropped.jpg', 'Cangadoba', 'CC BY-SA 4.0');
export const PHOTOS = { 'Yakut': RUBY, 'Kırmızı safir': RED, 'Pırlanta': DIAMOND, 'London mavi topaz': TOPAZ, 'Mavi Pırlanta': BLUE, 'Siyah Pırlanta': BLACK, 'Kahverengi Pırlanta': BROWN, 'Sitrin': CITRINE, 'Sedef': NACRE, 'Mine': ENAMEL };
