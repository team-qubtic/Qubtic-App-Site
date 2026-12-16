import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ProductVisual } from './ProductVisual';
import { ProductLogo } from './ProductLogo';
import type { Product } from '@/data/products';
import { productPath } from '@/data/catalog';

export function ProductCard({ p }: { p: Product }) {
  return (
    <article className="pcard">
      <Link href={productPath(p)} className="pcard-media" aria-label={`${p.name} details`} tabIndex={-1}>
        <ProductVisual p={p} compact />
        {p.status === 'soon' && <span className="badge badge--soon">Coming soon</span>}
      </Link>
      <div className="pcard-body">
        <p className="pcard-tags"><span className="tag">{p.platform}</span><span className="tag">{p.kind}</span></p>
        <h3 className="pcard-name"><ProductLogo name={p.name} logo={p.logo} size={36} /><Link href={productPath(p)}>{p.name}</Link></h3>
        <p>{p.tagline}</p>
        <div className="pcard-foot">
          <strong>{p.price}</strong>
          <Link href={productPath(p)} className="link-arrow">Details <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </div>
      </div>
    </article>
  );
}
