import type { Metadata } from 'next';
import { products } from '@/data/products';
import { allItems, statusMeta, type Status } from '@/data/roadmap';
import { RoadmapProductCard } from '@/components/RoadmapProductCard';
import { StatusPill } from '@/components/StatusPill';
import { ProductLogo } from '@/components/ProductLogo';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import Link from 'next/link';
import { roadmapPath } from '@/data/roadmap';
import { CONTACT_URL, SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Roadmap: What Qubtic Is Building Next',
  description: 'See what has shipped, what is in progress and what is planned for every Qubtic product: Frame Drop, Telegram Commerce, Ecom Link, Kairo E-Commerce, Spin Qube and Sales Popup.',
  alternates: { canonical: '/roadmap' },
  openGraph: { title: 'Qubtic Roadmap', description: 'Shipped, in progress and planned work for every Qubtic product.', url: '/roadmap' },
};

const columns: Status[] = ['building', 'planned', 'exploring'];

export default function RoadmapPage() {
  const items = allItems();
  const counts = (['shipped', 'building', 'planned', 'exploring'] as Status[]).map((s) => ({ s, n: items.filter((i) => i.status === s).length }));
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Roadmap', item: `${SITE_URL}/roadmap` },
      ] }} />
      <section className="phero" aria-labelledby="roadmap-title">
        <div className="hero-glow" aria-hidden="true" />
        <div className="wrap">
          <Breadcrumbs trail={[{ label: 'Home', href: '/' }, { label: 'Roadmap' }]} />
          <h1 id="roadmap-title">What Qubtic is building next</h1>
          <p>Every product has a public plan. See what is already live, what we are working on now and what comes after. Tell us what you need and it can move up.</p>
        </div>
      </section>

      <section className="section section--tight" aria-label="Roadmap summary">
        <div className="wrap">
          <div className="rm-summary">
            <div className="rm-summary-bar" role="img" aria-label={counts.map((c) => `${c.n} ${statusMeta[c.s].label.toLowerCase()}`).join(', ')}>
              {counts.map((c) => <i key={c.s} className={`seg seg--${c.s}`} style={{ flexGrow: c.n }} />)}
            </div>
            <ul className="rm-summary-legend">
              {counts.map((c) => (
                <li key={c.s}><StatusPill status={c.s} /><span>{c.n} {c.n === 1 ? 'item' : 'items'} · {statusMeta[c.s].note}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="board-title">
        <div className="wrap">
          <h2 id="board-title" className="h3-like">Coming up, across all products</h2>
          <div className="rm-board">
            {columns.map((s) => {
              const col = items.filter((i) => i.status === s);
              return (
                <div key={s} className="rm-col">
                  <h3 className="rm-col-head"><StatusPill status={s} /><span>{col.length}</span></h3>
                  <ul>
                    {col.map((i) => (
                      <li key={i.product.id + i.title} className="rm-card">
                        <Link href={roadmapPath(i.product)} className="rm-card-link">
                          <span className="rm-card-prod"><ProductLogo name={i.product.name} logo={i.product.logo} size={22} />{i.product.name}</span>
                          <strong>{i.title}</strong>
                          <span className="rm-card-text">{i.text}</span>
                          <span className="rm-card-when">{i.when}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="by-product-title">
        <div className="wrap">
          <h2 id="by-product-title" className="h3-like">Roadmap by product</h2>
          <div className="grid grid--3">
            {products.map((p) => <RoadmapProductCard key={p.id} p={p} />)}
          </div>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="ask-title">
        <div className="wrap">
          <div className="cta-band">
            <h2 id="ask-title">Missing something you need?</h2>
            <p>Tell us what would make a product work for you. Requests shape what we build first, and we also build custom apps, plugins and templates.</p>
            <div className="btn-row">
              <a className="btn btn--dark" href={CONTACT_URL}>Suggest a feature</a>
              <Link className="btn btn--ghost" href="/products">Browse products</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
