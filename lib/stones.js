// Kaynak: robertobravo.com ürün sayfaları. Sayfada bulunmayan bilgi boş bırakılır.
// Satır: [taş, adet, toplam karat, renk/berraklık, kesim]
export const STONES = {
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
export const PHOTOS = { 'Yakut': RUBY, 'Kırmızı safir': RED, 'Pırlanta': DIAMOND, 'London mavi topaz': TOPAZ };
