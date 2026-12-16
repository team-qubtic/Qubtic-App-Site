import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductListPage } from '@/components/ProductListPage';
import { getCategory, platformSlug, categorySlug, categoryLabel, platformPath } from '@/data/catalog';
import { products } from '@/data/products';

type P = { platform: string; category: string };
export const dynamicParams = false;
export function generateStaticParams() {
  const seen = new Set<string>();
  return products.flatMap((p) => {
    const k = `${platformSlug(p)}/${categorySlug(p)}`;
    if (seen.has(k)) return [];
    seen.add(k);
    return [{ platform: platformSlug(p), category: categorySlug(p) }];
  });
}
export async function generateMetadata({ params }: { params: Promise<P> }): Promise<Metadata> {
  const { platform, category } = await params;
  const list = getCategory(platform, category);
  if (!list.length) return {};
  return {
    title: `${categoryLabel(list[0])} by Qubtic`,
    description: `${list.map((p) => p.name).join(', ')}. Compare features and pricing for Qubtic ${categoryLabel(list[0])}.`,
    alternates: { canonical: `/products/${platform}/${category}` },
  };
}
export default async function CategoryPage({ params }: { params: Promise<P> }) {
  const { platform, category } = await params;
  const list = getCategory(platform, category);
  if (!list.length) notFound();
  const label = categoryLabel(list[0]);
  return (
    <ProductListPage
      title={`${label.charAt(0).toUpperCase()}${label.slice(1)} by Qubtic`}
      intro={`All Qubtic ${label}. Open one to see what it includes and where to get it.`}
      trail={[{ label: 'Products', href: '/products' }, { label: list[0].platform, href: platformPath(platform) }, { label: `${list[0].kind}s` }]}
      groups={[{ items: list }]}
    />
  );
}
