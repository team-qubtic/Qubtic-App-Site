import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';
import { products } from '@/data/products';
import { posts, postPath } from '@/data/blog';
import { roadmapPath } from '@/data/roadmap';
import { docs, docPath } from '@/data/docs';
import { productPath, platformSlug, categorySlug } from '@/data/catalog';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths = new Set<string>();
  products.forEach((p) => { paths.add(`/products/${platformSlug(p)}`); paths.add(`/products/${platformSlug(p)}/${categorySlug(p)}`); });
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/products`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/blog`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    ...posts.map((p) => ({ url: `${SITE_URL}${postPath(p)}`, lastModified: new Date(p.date), changeFrequency: 'monthly' as const, priority: 0.6 })),
    { url: `${SITE_URL}/docs`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    ...docs.map((d) => ({ url: `${SITE_URL}${docPath(d.slug)}`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.7 })),
    { url: `${SITE_URL}/roadmap`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    ...products.map((p) => ({ url: `${SITE_URL}${roadmapPath(p)}`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.5 })),
    ...[...paths].map((u) => ({ url: `${SITE_URL}${u}`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.7 })),
    ...products.map((p) => ({ url: `${SITE_URL}${productPath(p)}`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.8 })),
  ];
}
