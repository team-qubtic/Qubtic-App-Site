import { Check, ArrowUpRight } from 'lucide-react';
import { ProductVisual } from './ProductVisual';
import { ProductLogo } from './ProductLogo';
import { Breadcrumbs } from './Breadcrumbs';
import { ProductCard } from './ProductCard';
import { CtaBand } from './CtaBand';
import { JsonLd } from './JsonLd';
import { products, type Product } from '@/data/products';
import { categoryLabel, categoryPath, categorySlug, platformPath, platformSlug, productPath } from '@/data/catalog';
import { SITE_URL } from '@/lib/site';

/** One reusable page for every product. Fill data/products.ts and this page exists. */
export function ProductPageTemplate({ p }: { p: Product }) {
  const soon = p.status === 'soon';
  const cta = soon ? 'Ask about ' + p.name : p.platform === 'Wix' ? 'Get it on Wix App Market' : 'Get it on Framer Marketplace';
  const related = products.filter((x) => x.id !== p.id && (x.platform === p.platform || x.kind === p.kind)).slice(0, 3);
  const faq = [
    { q: `What is ${p.name}?`, a: p.summary },
    { q: `How much does ${p.name} cost?`, a: `${p.price}. ${p.priceNote}` },
    { q: `Where can I get ${p.name}?`, a: soon ? `${p.name} is not released yet. Contact Qubtic to hear first when it launches.` : `${p.name} is available on the ${p.platform === 'Wix' ? 'Wix App Market' : 'Framer Marketplace'}.` },
  ];

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            ...(soon ? [] : [{ '@type': 'SoftwareApplication', name: p.name, applicationCategory: 'BusinessApplication', operatingSystem: 'Web', description: p.summary, url: p.url, publisher: { '@type': 'Organization', name: 'Qubtic' } }]),
            { '@type': 'BreadcrumbList', itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Products', item: `${SITE_URL}/products` },
              { '@type': 'ListItem', position: 2, name: p.platform, item: `${SITE_URL}${platformPath(platformSlug(p))}` },
              { '@type': 'ListItem', position: 3, name: `${p.kind}s`, item: `${SITE_URL}${categoryPath(platformSlug(p), categorySlug(p))}` },
              { '@type': 'ListItem', position: 4, name: p.name, item: `${SITE_URL}${productPath(p)}` },
            ] },
            { '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
          ],
        }}
      />
      <section className="phero phero--left">
        <div className="wrap">
          <Breadcrumbs trail={[
            { label: 'Products', href: '/products' },
            { label: p.platform, href: platformPath(platformSlug(p)) },
            { label: `${p.kind}s`, href: categoryPath(platformSlug(p), categorySlug(p)) },
            { label: p.name },
          ]} />
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <div className="pd__top">
            <div className="pd__copy">
              <p className="pcard__tags">
                <span className="tag">{p.platform}</span><span className="tag">{p.kind}</span>
                {soon ? <span className="badge badge--soon">Coming soon</span> : <span className="badge badge--live">Live</span>}
              </p>
              <div className="pdp__head"><ProductLogo name={p.name} logo={p.logo} size={72} /><h1 className="pdp__title">{p.name}</h1></div>
              <p className="pd__tagline">{p.tagline}</p>
              <p>{p.summary}</p>
              <ul className="facts">{p.facts.map((f) => <li key={f}>{f}</li>)}</ul>
              <div className="pd__buy">
                <div><strong>{p.price}</strong><span>{p.priceNote}</span></div>
                <a className="btn btn--dark" href={p.url} target={soon ? undefined : '_blank'} rel={soon ? undefined : 'noopener'}>{cta} <ArrowUpRight size={16} aria-hidden="true" /></a>
              </div>
            </div>
            <div className="pd__media"><ProductVisual p={p} /></div>
          </div>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="inc-title">
        <div className="wrap">
          <div className="pd__cols">
            <div>
              <h2 id="inc-title" className="h3-like">What {p.name} includes</h2>
              <ul className="grid grid--2 pd__features">
                {p.features.map((f) => <li key={f.title} className="card"><h3>{f.title}</h3><p>{f.text}</p></li>)}
              </ul>
            </div>
            <div className="pd__steps card">
              <h2 className="h3-like">How it works</h2>
              <ol>{p.steps.map((s) => <li key={s}><Check size={16} aria-hidden="true" />{s}</li>)}</ol>
            </div>
          </div>
        </div>
      </section>

      {p.bestFor && (
        <section className="section section--tight" aria-labelledby="best-title">
          <div className="wrap">
            <div className="bestfor">
              <h2 id="best-title" className="h3-like">Who {p.name} is for</h2>
              <ul>{p.bestFor.map((t) => <li key={t}><Check size={16} aria-hidden="true" />{t}</li>)}</ul>
            </div>
          </div>
        </section>
      )}

      <section className="section section--tight" aria-labelledby="pfaq-title">
        <div className="wrap wrap--narrow">
          <h2 id="pfaq-title" className="h3-like">Questions about {p.name}</h2>
          <div className="faq">
            {faq.map((f, i) => <details key={f.q} open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>)}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section--tight" aria-labelledby="rel-title">
          <div className="wrap">
            <h2 id="rel-title" className="h3-like">More from Qubtic</h2>
            <div className="grid grid--3">{related.map((r) => <ProductCard key={r.id} p={r} />)}</div>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
