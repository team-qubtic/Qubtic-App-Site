import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductPageTemplate } from '@/components/ProductPageTemplate';
import { allParams, getProduct, productPath } from '@/data/catalog';

type P = { platform: string; category: string; slug: string };
export const dynamicParams = false;
export const generateStaticParams = allParams;

export async function generateMetadata({ params }: { params: Promise<P> }): Promise<Metadata> {
  const { platform, category, slug } = await params;
  const p = getProduct(platform, category, slug);
  if (!p) return {};
  return {
    title: `${p.name}: ${p.platform} ${p.kind.toLowerCase()}`,
    description: `${p.tagline} ${p.priceNote}`.slice(0, 200),
    keywords: p.keywords,
    alternates: { canonical: productPath(p) },
    openGraph: { title: `${p.name} for ${p.platform}`, description: p.tagline, url: productPath(p) },
  };
}
export default async function ProductPage({ params }: { params: Promise<P> }) {
  const { platform, category, slug } = await params;
  const p = getProduct(platform, category, slug);
  if (!p) notFound();
  return <ProductPageTemplate p={p} />;
}
