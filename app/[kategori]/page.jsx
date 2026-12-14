import ListView from '@/components/ListView';
import { CATS } from '@/lib/data';
import { CATEGORY_PATHS, routeFrom } from '@/lib/routes';

export const dynamicParams = false;
export const generateStaticParams = () => Object.values(CATEGORY_PATHS).map(kategori => ({ kategori }));

export async function generateMetadata({ params }) {
  const { kategori } = await params;
  return { title: CATS[routeFrom('/' + kategori).cat]?.[0] };
}

export default function Page() {
  return <ListView />;
}
