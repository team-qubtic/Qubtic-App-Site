import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductListPage } from '@/components/ProductListPage';
import { getPlatform, platformSlug, categorySlug, categoryPath } from '@/data/catalog';
import { products } from '@/data/products';

type P = { platform: string };
export const dynamicParams = false;
export function generateStaticParams() {
  return [...new Set(products.map(platformSlug))].map((platform) => ({ platform }));
}
export async function generateMetadata({ params }: { params: Promise<P> }): Promise<Metadata> {
  const { platform } = await params;
  const list = getPlatform(platform);
  if (!list.length) return {};
  const name = list[0].platform;
  return {
    title: `${name} plugins, templates and apps by Qubtic`,
    description: `Every Qubtic product for ${name}: ${list.map((p) => p.name).join(', ')}.`,
    alternates: { canonical: `/products/${platform}` },
  };
}
export default async function PlatformPage({ params }: { params: Promise<P> }) {
  const { platform } = await params;
  const list = getPlatform(platform);
  if (!list.length) notFound();
  const name = list[0].platform;
  const groups = [...new Set(list.map(categorySlug))].map((c) => ({
    heading: `${list.find((p) => categorySlug(p) === c)!.kind}s`,
    items: list.filter((p) => categorySlug(p) === c),
  }));
  void categoryPath;
  return (
    <ProductListPage
      title={`${name} products by Qubtic`}
      intro={`Plugins, templates and apps built for ${name}. Open any product for features, pricing and how it works.`}
      trail={[{ label: 'Products', href: '/products' }, { label: name }]}
      groups={groups}
    />
  );
}
