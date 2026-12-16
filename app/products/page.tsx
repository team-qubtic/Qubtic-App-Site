import type { Metadata } from 'next';
import Link from 'next/link';
import { products, faqs } from '@/data/products';
import { ProductFilter } from '@/components/ProductFilter';
import { ProductDetail } from '@/components/ProductDetail';
import { CustomBuild } from '@/components/CustomBuild';
import { Faq } from '@/components/Faq';
import { CtaBand } from '@/components/CtaBand';
import { JsonLd } from '@/components/JsonLd';
import { SITE_URL } from '@/lib/site';
import { productPath } from '@/data/catalog';

export const metadata: Metadata = {
  title: 'Products: Framer Plugins, Wix Apps and Templates',
  description:
    'Compare every Qubtic product: Frame Drop, Telegram Commerce and Ecom Link for Framer, the Kairo E-Commerce template, and the Spin Qube and Sales Popup apps for Wix. Features, pricing and links.',
  alternates: { canonical: '/products' },
  keywords: ['Frame Drop', 'Telegram Commerce', 'Kairo E-Commerce template', 'Spin Qube', 'Sales Popup Sale Banners', 'Ecom Link', 'Framer plugin', 'Wix app'],
  openGraph: { title: 'Qubtic Products: Framer Plugins, Wix Apps and Templates', description: 'Features, pricing and marketplace links for every Qubtic app, plugin and template.', url: '/products' },
};

export default function ProductsPage() {
  const counts = { All: products.length, Framer: products.filter((p) => p.platform === 'Framer').length, Wix: products.filter((p) => p.platform === 'Wix').length };
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'ItemList',
              name: 'Qubtic apps, plugins and templates',
              itemListElement: products.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE_URL}${productPath(p)}`, name: p.name })),
            },
            ...products.filter((p) => p.status === 'live').map((p) => ({
              '@type': 'SoftwareApplication',
              name: p.name,
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web',
              description: p.summary,
              url: p.url,
              publisher: { '@type': 'Organization', name: 'Qubtic' },
            })),
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
                { '@type': 'ListItem', position: 2, name: 'Products', item: `${SITE_URL}/products` },
              ],
            },
            { '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
          ],
        }}
      />
      <section className="phero" aria-labelledby="products-title">
        <div className="hero__glow" aria-hidden="true" />
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Products</span></nav>
          <h1 id="products-title">Framer plugins, Wix apps and templates by Qubtic</h1>
          <p>
            Every Qubtic product in one place, with what it does, what it costs and where to get it. Pick a platform, compare, and open the official marketplace listing.
          </p>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="compare-title">
        <div className="wrap">
          <h2 id="compare-title" className="h3-like">At a glance</h2>
          <div className="table-wrap">
            <table className="compare">
              <caption className="sr-only">Comparison of Qubtic products by platform, type, price and status</caption>
              <thead><tr><th scope="col">Product</th><th scope="col">Platform</th><th scope="col">Type</th><th scope="col">Price</th><th scope="col">Status</th></tr></thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id}>
                    <th scope="row"><Link href={productPath(p)}>{p.name}</Link><span>{p.short}</span></th>
                    <td>{p.platform}</td><td>{p.kind}</td><td>{p.price}</td>
                    <td><span className={`badge ${p.status === 'live' ? 'badge--live' : 'badge--soon'}`}>{p.status === 'live' ? 'Live' : 'Coming soon'}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section--tight" aria-label="Product details">
        <div className="wrap">
          <ProductFilter counts={counts}>
            <div className="pd__list">
              {products.map((p, i) => <ProductDetail key={p.id} p={p} flip={i % 2 === 1} />)}
            </div>
          </ProductFilter>
        </div>
      </section>

      <CustomBuild />
      <Faq />
      <CtaBand />
    </>
  );
}
