import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock } from 'lucide-react';
import { docs, docPath, getDoc, getDocProduct } from '@/data/docs';
import { productPath } from '@/data/catalog';
import { roadmapPath } from '@/data/roadmap';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ProductLogo } from '@/components/ProductLogo';
import { Toc } from '@/components/Toc';
import { CtaBand } from '@/components/CtaBand';
import { JsonLd } from '@/components/JsonLd';
import { CONTACT_URL, SITE_URL } from '@/lib/site';

export const dynamicParams = false;
export const generateStaticParams = () => docs.map((d) => ({ slug: d.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const doc = getDoc((await params).slug);
  if (!doc) return {};
  return {
    title: doc.title,
    description: doc.summary,
    alternates: { canonical: docPath(doc.slug) },
    openGraph: {
      type: 'article',
      title: doc.title,
      description: doc.summary,
      url: docPath(doc.slug),
    },
  };
}

export default async function DocDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = getDoc(slug);
  if (!doc) notFound();
  const product = getDocProduct(doc);
  if (!product) notFound();

  const soon = product.status === 'soon';
  const toc = doc.sections.map((s) => ({ id: s.id, text: s.title }));
  const idx = docs.findIndex((d) => d.slug === doc.slug);
  const prev = idx > 0 ? docs[idx - 1] : undefined;
  const next = idx < docs.length - 1 ? docs[idx + 1] : undefined;
  const others = docs
    .filter((d) => d.slug !== doc.slug)
    .map((d) => ({ d, p: getDocProduct(d) }))
    .filter((x): x is { d: typeof doc; p: typeof product } => Boolean(x.p));

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'TechArticle',
              headline: doc.title,
              description: doc.summary,
              url: `${SITE_URL}${docPath(doc.slug)}`,
              publisher: { '@type': 'Organization', name: 'Qubtic' },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Docs', item: `${SITE_URL}/docs` },
                { '@type': 'ListItem', position: 2, name: product.name, item: `${SITE_URL}${docPath(doc.slug)}` },
              ],
            },
          ],
        }}
      />

      <section className="phero phero--left">
        <div className="wrap">
          <Breadcrumbs trail={[{ label: 'Home', href: '/' }, { label: 'Docs', href: '/docs' }, { label: product.name }]} />
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <div className="docs-layout">
            <article className="docs-main">
              <header className="docs-head">
                <div className="docs-head-top">
                  <ProductLogo name={product.name} logo={product.logo} size={56} />
                  <div>
                    <p className="docs-head-meta">
                      <span className="tag">{product.platform} {product.kind}</span>
                      {soon ? <span className="badge badge--soon">Coming soon</span> : <span className="badge badge--live">Live</span>}
                      <span className="docs-read-time"><Clock size={13} aria-hidden="true" />{doc.readTime} min read</span>
                    </p>
                    <h1>{doc.title}</h1>
                  </div>
                </div>
                <p className="docs-head-lead">{doc.summary}</p>
                <div className="docs-head-actions">
                  <a
                    className="btn btn--dark btn--sm"
                    href={product.url}
                    target={soon ? undefined : '_blank'}
                    rel={soon ? undefined : 'noopener noreferrer'}
                  >
                    {soon ? `Ask about ${product.name}` : `Open on ${product.platform === 'Wix' ? 'Wix App Market' : 'Framer Marketplace'}`}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  <Link className="btn btn--ghost btn--sm" href={productPath(product)}>Product page</Link>
                  <Link className="btn btn--ghost btn--sm" href={roadmapPath(product)}>Roadmap</Link>
                </div>
              </header>

              <div className="prose docs-prose">
                {doc.sections.map((sec) => (
                  <section key={sec.id} aria-labelledby={sec.id}>
                    <h2 id={sec.id}>{sec.title}</h2>
                    {sec.blocks.map((b, i) => {
                      if (b.t === 'p') return <p key={i}>{b.text}</p>;
                      if (b.t === 'ul') return <ul key={i}>{b.items.map((item) => <li key={item}>{item}</li>)}</ul>;
                      if (b.t === 'ol') return <ol key={i}>{b.items.map((item) => <li key={item}>{item}</li>)}</ol>;
                      if (b.t === 'note') {
                        return (
                          <aside key={i} className="note">
                            <strong>{b.title}</strong>
                            <p>{b.text}</p>
                          </aside>
                        );
                      }
                      return (
                        <dl key={i} className="docs-specs">
                          {b.rows.map((r) => (
                            <div key={r.label} className="docs-specs-row">
                              <dt>{r.label}</dt>
                              <dd>{r.value}</dd>
                            </div>
                          ))}
                        </dl>
                      );
                    })}
                  </section>
                ))}
              </div>

              {(prev || next) && (
                <nav className="docs-pager" aria-label="Documentation pagination">
                  {prev ? (
                    <Link href={docPath(prev.slug)} className="docs-pager-link">
                      <span><ArrowLeft size={14} aria-hidden="true" /> Previous</span>
                      <strong>{getDocProduct(prev)?.name ?? prev.title}</strong>
                    </Link>
                  ) : (
                    <span />
                  )}
                  {next && (
                    <Link href={docPath(next.slug)} className="docs-pager-link docs-pager-link--next">
                      <span>Next <ArrowRight size={14} aria-hidden="true" /></span>
                      <strong>{getDocProduct(next)?.name ?? next.title}</strong>
                    </Link>
                  )}
                </nav>
              )}
            </article>

            <aside className="post-side docs-side">
              {toc.length > 1 && <Toc items={toc} />}
              <nav className="side-list" aria-label="Other product docs">
                <p className="toc-title">Other docs</p>
                <ul>
                  {others.map(({ d, p }) => (
                    <li key={d.slug}>
                      <Link href={docPath(d.slug)}>
                        <ProductLogo name={p.name} logo={p.logo} size={24} />
                        <span>{p.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="side-card">
                <ProductLogo name={product.name} logo={product.logo} size={44} />
                <p className="side-card-name">Need help with {product.name}?</p>
                <p className="side-card-text">Tell us what you are building and our team can help with setup or custom work.</p>
                <a className="btn btn--dark btn--sm" href={CONTACT_URL}>Contact Qubtic</a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
