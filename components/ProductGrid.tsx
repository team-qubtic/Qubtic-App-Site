import Link from 'next/link';
import { ProductCard } from './ProductCard';
import { products } from '@/data/products';

export function ProductGrid() {
  return (
    <section className="section" id="products" aria-labelledby="grid-title">
      <div className="wrap">
        <div className="section__head">
          <span className="pill">The catalog</span>
          <h2 id="grid-title">Qubtic plugins, apps and templates</h2>
          <p>Two Framer plugins, a Framer template and two Wix apps are live. Ecom Link for Framer is next.</p>
        </div>
        <div className="grid grid--3">
          {products.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
        <div className="center"><Link className="btn btn--dark" href="/products">See full product details</Link></div>
      </div>
    </section>
  );
}
