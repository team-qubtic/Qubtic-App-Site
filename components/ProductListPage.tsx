import { Breadcrumbs } from './Breadcrumbs';
import { ProductCard } from './ProductCard';
import { CtaBand } from './CtaBand';
import type { Product } from '@/data/products';

export function ProductListPage({ title, intro, trail, groups }: {
  title: string; intro: string;
  trail: { label: string; href?: string }[];
  groups: { heading?: string; items: Product[] }[];
}) {
  return (
    <>
      <section className="phero">
        <div className="hero__glow" aria-hidden="true" />
        <div className="wrap">
          <Breadcrumbs trail={trail} />
          <h1>{title}</h1>
          <p>{intro}</p>
        </div>
      </section>
      <section className="section section--tight">
        <div className="wrap">
          {groups.map((g) => (
            <div key={g.heading ?? 'all'} className="list-group">
              {g.heading && <h2 className="h3-like">{g.heading}</h2>}
              <div className="grid grid--3">{g.items.map((p) => <ProductCard key={p.id} p={p} />)}</div>
            </div>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
