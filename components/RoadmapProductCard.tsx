import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ProductLogo } from './ProductLogo';
import { getRoadmap, progress, roadmapPath } from '@/data/roadmap';
import type { Product } from '@/data/products';

export function RoadmapProductCard({ p }: { p: Product }) {
  const { done, total, pct } = progress(p.id);
  const next = getRoadmap(p.id).find((i) => i.status === 'building') ?? getRoadmap(p.id).find((i) => i.status === 'planned');
  return (
    <article className="rm-prod">
      <Link href={roadmapPath(p)} className="rm-prod-link">
        <span className="rm-prod-head">
          <ProductLogo name={p.name} logo={p.logo} size={48} />
          <span><strong>{p.name}</strong><em>{p.platform} {p.kind.toLowerCase()}</em></span>
        </span>
        <span className="bar" role="img" aria-label={`${done} of ${total} items shipped`}><i style={{ width: `${pct}%` }} /></span>
        <span className="rm-prod-count">{done} of {total} shipped</span>
        {next && <span className="rm-prod-next"><em>Next up</em>{next.title}</span>}
        <span className="rm-prod-go">View roadmap <ArrowRight size={16} aria-hidden="true" /></span>
      </Link>
    </article>
  );
}
