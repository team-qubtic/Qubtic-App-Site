import { Check, ArrowUpRight } from 'lucide-react';
import { ProductVisual } from './ProductVisual';
import { ProductLogo } from './ProductLogo';
import Link from 'next/link';
import type { Product } from '@/data/products';
import { productPath } from '@/data/catalog';

export function ProductDetail({ p, flip }: { p: Product; flip: boolean }) {
  const cta = p.status === 'soon' ? 'Ask about Ecom Link' : p.platform === 'Wix' ? 'Get it on Wix App Market' : p.kind === 'Template' ? 'Get it on Framer Marketplace' : 'Get it on Framer Marketplace';
  return (
    <article className="pd" id={p.id} data-platform={p.platform} aria-labelledby={`${p.id}-title`}>
      <div className={`pd__top ${flip ? 'pd__top--flip' : ''}`}>
        <div className="pd__copy">
          <p className="pcard__tags">
            <span className="tag">{p.platform}</span><span className="tag">{p.kind}</span>
            {p.status === 'soon' ? <span className="badge badge--soon">Coming soon</span> : <span className="badge badge--live">Live</span>}
          </p>
          <div className="pdp__head"><ProductLogo name={p.name} logo={p.logo} size={56} /><h2 id={`${p.id}-title`}><Link href={productPath(p)}>{p.name}</Link></h2></div>
          <p className="pd__tagline">{p.tagline}</p>
          <p>{p.summary}</p>
          <ul className="facts">{p.facts.map((f) => <li key={f}>{f}</li>)}</ul>
          <div className="pd__buy">
            <div><strong>{p.price}</strong><span>{p.priceNote}</span></div>
            <a className="btn btn--dark" href={p.url} target={p.status === 'soon' ? undefined : '_blank'} rel={p.status === 'soon' ? undefined : 'noopener'}>
              {cta} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <Link className="link-arrow" href={productPath(p)}>Open the {p.name} page</Link>
        </div>
        <div className="pd__media">
          <ProductVisual p={p} />
        </div>
      </div>

      <div className="pd__cols">
        <div>
          <h3>What {p.name} includes</h3>
          <ul className="grid grid--2 pd__features">
            {p.features.map((f) => (
              <li key={f.title} className="card"><h4>{f.title}</h4><p>{f.text}</p></li>
            ))}
          </ul>
        </div>
        <div className="pd__steps card">
          <h3>How it works</h3>
          <ol>{p.steps.map((s) => <li key={s}><Check size={16} aria-hidden="true" />{s}</li>)}</ol>
        </div>
      </div>
    </article>
  );
}
