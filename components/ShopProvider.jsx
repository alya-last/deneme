'use client';

import { createContext, useContext, useEffect, useReducer, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Shop } from '@/lib/shop';
import { routeFrom } from '@/lib/routes';

const ShopContext = createContext(null);
export const useShop = () => useContext(ShopContext);

export default function ShopProvider({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [, rerender] = useReducer(x => x + 1, 0);
  const ref = useRef(null);
  if (!ref.current) ref.current = new Shop(rerender, (path, options) => router.push(path, options));
  const shop = ref.current;

  useEffect(() => {
    shop.mount();
    return () => shop.unmount();
  }, [shop]);

  // Geri/ileri tuşlarında açık pencereleri kapat.
  const route = routeFrom(pathname);
  useEffect(() => {
    shop.setState({ ov: null, mega: null, zoom: false, lv: null, ...routeFrom(pathname) });
  }, [shop, pathname]);

  return <ShopContext.Provider value={shop.renderVals(route)}>{children}</ShopContext.Provider>;
}
