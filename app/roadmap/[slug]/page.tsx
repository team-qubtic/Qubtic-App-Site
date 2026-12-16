import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { products } from '@/data/products';
import { productPath } from '@/data/catalog';
import { getRoadmap, progress, roadmapPath, statusMeta, statusOrder } from '@/data/roadmap';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ProductLogo } from '@/components/ProductLogo';
import { StatusPill } from '@/components/StatusPill';
import { JsonLd } from '@/components/JsonLd';
import { CONTACT_URL, SITE_URL } from '@/lib/site';

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.id }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = products.find((x) => x.id === slug);
  if (!p) return {};
  return {
    title: `${p.name} Roadmap: Shipped and Upcoming`,
    description: `What ${p.name} already does, what is in progress and what is planned next. ${p.tagline}`,
    alternates: { canonical: roadmapPath(p) },
    openGraph: { title: `${p.name} Roadmap`, description: `Shipped and upcoming work for ${p.name}.`, url: roadmapPath(p) },
  };
}

export default async function ProductRoadmapPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = products.find((x) => x.id === slug);
  if (!p) notFound();
  const items = getRoadmap(p.id);
  const { done, total, pct } = progress(p.id);
  const soon = p.status === 'soon';
  const others = products.filter((x) => x.id !== p.id);

  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Roadmap', item: `${SITE_URL}/roadmap` },
        { '@type': 'ListItem', position: 2, name: p.name, item: `${SITE_URL}${roadmapPath(p)}` },
      ] }} />
      <section className="phero phero--left">
        <div className="wrap">
          <Breadcrumbs trail={[{ label: 'Roadmap', href: '/roadmap' }, { label: p.name }]} />
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <header className="rm-head">
            <div className="rm-head-title">
              <ProductLogo name={p.name} logo={p.logo} size={72} />
              <div>
                <h1>{p.name} roadmap</h1>
                <p>{p.tagline}</p>
              </div>
            </div>
            <div className="rm-head-side">
              <span className="bar bar--lg" role="img" aria-label={`${done} of ${total} items shipped`}><i style={{ width: `${pct}%` }} /></span>
              <p>{done} of {total} items shipped</p>
              <p className="rm-head-tags"><span className={`badge ${soon ? 'badge--soon' : 'badge--live'}`}>{soon ? 'Coming soon' : 'Live'}</span><span className="tag">{p.platform}</span><span className="tag">{p.kind}</span></p>
            </div>
          </header>

          <div className="rm-layout">
            <div className="rm-groups">
              {statusOrder.map((s) => {
                const list = items.filter((i) => i.status === s);
                if (!list.length) return null;
                return (
                  <section key={s} className="tl" aria-labelledby={`g-${s}`}>
                    <h2 id={`g-${s}`} className="tl-head"><StatusPill status={s} /><span>{statusMeta[s].note}</span></h2>
                    <ol className="tl-list">
                      {list.map((i) => (
                        <li key={i.title} className={`tl-item tl-item--${s}`}>
                          <span className="tl-when">{i.when}</span>
                          <div className="tl-card">
                            <h3>{i.title}</h3>
                            <p>{i.text}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </section>
                );
              })}
            </div>

            <aside className="rm-side">
              <div className="side-card">
                <p className="side-card-name">Need something here?</p>
                <p className="side-card-text">Requests shape what we build first. Tell us how you use {p.name}.</p>
                <a className="btn btn--dark btn--sm" href={CONTACT_URL}>Suggest a feature</a>
                <Link className="side-card-link" href={productPath(p)}>About {p.name} <ArrowUpRight size={14} aria-hidden="true" /></Link>
              </div>
              <nav className="side-list" aria-label="Other product roadmaps">
                <p className="toc-title">Other roadmaps</p>
                <ul>
                  {others.map((o) => (
                    <li key={o.id}><Link href={roadmapPath(o)}><ProductLogo name={o.name} logo={o.logo} size={24} />{o.name}</Link></li>
                  ))}
                </ul>
              </nav>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
