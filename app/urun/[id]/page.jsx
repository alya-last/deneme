import ProductView from '@/components/ProductView';
import { P, byId } from '@/lib/data';

export const dynamicParams = false;
export const generateStaticParams = () => P.map(({ id }) => ({ id }));

export async function generateMetadata({ params }) {
  const { id } = await params;
  return { title: byId(id)?.name };
}

export default function Page() {
  return <ProductView />;
}
