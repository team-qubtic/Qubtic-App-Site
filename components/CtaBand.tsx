import Link from 'next/link';
import { CONTACT_URL } from '@/lib/site';

export function CtaBand() {
  return (
    <section className="section section--tight" aria-labelledby="cta-title">
      <div className="wrap">
        <div className="cta-band">
          <h2 id="cta-title">Ready to add more sales and leads to your site?</h2>
          <p>Pick a ready-made product, or tell us what you need and we will build it.</p>
          <div className="btn-row">
            <Link className="btn btn--dark" href="/products">Browse all products</Link>
            <a className="btn btn--ghost" href={CONTACT_URL}>Request a custom build</a>
          </div>
        </div>
      </div>
    </section>
  );
}
