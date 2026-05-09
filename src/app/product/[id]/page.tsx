import { notFound } from 'next/navigation';
import { getProductById, products } from '@/lib/products';
import { ProductDetail } from '@/components/sections/ProductDetail';
import { Footer } from '@/components/layout/Footer';

export function generateStaticParams() {
  return products.map(p => ({ id: p.id }));
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = getProductById(params.id);
  if (!product) notFound();
  return (<><ProductDetail product={product} /><Footer /></>);
}
