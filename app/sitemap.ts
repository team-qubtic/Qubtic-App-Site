import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';
import { products } from '@/data/products';
import { productPath, platformSlug, categorySlug } from '@/data/catalog';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths = new Set<string>();
  products.forEach((p) => { paths.add(`/products/${platformSlug(p)}`); paths.add(`/products/${platformSlug(p)}/${categorySlug(p)}`); });
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/products`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    ...[...paths].map((u) => ({ url: `${SITE_URL}${u}`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.7 })),
    ...products.map((p) => ({ url: `${SITE_URL}${productPath(p)}`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.8 })),
  ];
}
