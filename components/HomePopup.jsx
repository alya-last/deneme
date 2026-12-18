'use client';

import { useEffect, useState } from 'react';
import VideoModal from '@/components/VideoModal';
import { useShop } from '@/components/ShopProvider';

// Site her açıldığında (sayfa yenilenince / yeni sekmede) bir kez açılır.
let shown = false;

export default function HomePopup() {
  const v = useShop();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (shown) return;
    const t = setTimeout(() => { shown = true; setOpen(true); }, 900);
    return () => clearTimeout(t);
  }, []);
  if (!open) return null;
  return (
    <VideoModal src="/video/kampanya.mp4" poster="/video/kampanya.jpg" title="%50 indirim" onClose={() => setOpen(false)}>
      <button type="button" className="btn solid vmod-cta" onClick={() => { setOpen(false); v.goSale(); }}>
        İndirimli ürünleri gör
      </button>
    </VideoModal>
  );
}
