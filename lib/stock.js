// Mağaza stoğu: model kodu -> { mağaza adı: adet }. Mağaza adları lib/stores.js ile aynı olmalı.
// Kayıt yoksa "stok bilgisi bağlanmadı", boş kayıt ({}) varsa "mağazalarda yok" gösterilir.
// Gerçek veri gelmeden buraya örnek adet yazmayın; site herkese açık.
export const STOCK = {
  // ÖRNEK (deneme): stokta olmayan ürün görünümünü denemek için. Gerçek veri gelince silinecek.
  'ORHR0025-00': {},
};

// Kayıt var ve hiçbir mağazada adet yoksa ürün stokta yok sayılır.
export const outOfStock = code => !!STOCK[code] && !Object.values(STOCK[code]).some(n => n > 0);
