import { products, type Product } from './products';

/** URL helpers. A new product only needs an entry in data/products.ts; routes, nav and sitemap follow. */
export const platformSlug = (p: Product) => p.platform.toLowerCase();
export const categorySlug = (p: Product) => `${p.kind.toLowerCase()}s`; // plugins | templates | apps
export const categoryLabel = (p: Product) => `${p.platform} ${p.kind.toLowerCase()}s`;
export const productPath = (p: Product) => `/products/${platformSlug(p)}/${categorySlug(p)}/${p.id}`;
export const categoryPath = (platform: string, category: string) => `/products/${platform}/${category}`;
export const platformPath = (platform: string) => `/products/${platform}`;

export function getProduct(platform: string, category: string, slug: string) {
  return products.find((p) => p.id === slug && platformSlug(p) === platform && categorySlug(p) === category);
}
export const getCategory = (platform: string, category: string) =>
  products.filter((p) => platformSlug(p) === platform && categorySlug(p) === category);
export const getPlatform = (platform: string) => products.filter((p) => platformSlug(p) === platform);

export type NavGroup = { label: string; href: string; items: { name: string; href: string; soon: boolean; logo?: string }[] };
export type NavPlatform = { label: string; href: string; logo: string; groups: NavGroup[] };

/** Navigation tree built from the data: Platform > Category > Products. */
export function buildNav(): NavPlatform[] {
  const out: NavPlatform[] = [];
  for (const p of products) {
    const ps = platformSlug(p);
    let plat = out.find((x) => x.href === platformPath(ps));
    if (!plat) { plat = { label: p.platform, href: platformPath(ps), logo: `/platforms/${ps}.svg`, groups: [] }; out.push(plat); }
    const cs = categorySlug(p);
    let g = plat.groups.find((x) => x.href === categoryPath(ps, cs));
    if (!g) { g = { label: `${p.kind}s`, href: categoryPath(ps, cs), items: [] }; plat.groups.push(g); }
    g.items.push({ name: p.name, href: productPath(p), soon: p.status === 'soon', logo: p.logo });
  }
  return out;
}

export function allParams() {
  return products.map((p) => ({ platform: platformSlug(p), category: categorySlug(p), slug: p.id }));
}
