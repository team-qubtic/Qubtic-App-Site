import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ProductLogo } from './ProductLogo';
import { products } from '@/data/products';
import { productPath } from '@/data/catalog';

const goals = [
  { id: 'spin-qube', goal: 'Grow your email list', text: 'Offer a spin-to-win wheel and collect an email before the prize is revealed.' },
  { id: 'sales-popup', goal: 'Announce a sale', text: 'Show countdown bars, coupon popups and free shipping banners on a schedule.' },
  { id: 'telegram-commerce', goal: 'Sell without a backend', text: 'Turn your Framer CMS into a shop and receive every order in Telegram.' },
  { id: 'frame-drop', goal: 'Build pages faster', text: 'Drop in 30+ responsive sections, set brand tokens once and check quality before launch.' },
  { id: 'kairo-e-commerce', goal: 'Launch a store design', text: 'Start from a minimal storefront template with a shop page, filters and product cards.' },
  { id: 'ecom-link', goal: 'Connect your store', text: 'Ecom Link, the next Framer ecommerce plugin from Qubtic, is in development.' },
];

export function Goals() {
  return (
    <section className="section goals-sec" id="goals" aria-labelledby="goals-title">
      <div className="wrap">
        <div className="section-head">
          <span className="pill">Start with your goal</span>
          <h2 id="goals-title">What do you want your website to do?</h2>
          <p>Pick the outcome. Each goal points to the Qubtic product built for it.</p>
        </div>
        <ul className="grid grid--3 goals">
          {goals.map((g) => {
            const p = products.find((x) => x.id === g.id)!;
            return (
              <li key={g.id} className="goal">
                <Link href={productPath(p)} className="goal-link">
                  <span className="goal-top">
                    <ProductLogo name={p.name} logo={p.logo} size={52} />
                    <ArrowUpRight className="goal-arrow" size={22} aria-hidden="true" />
                  </span>
                  <h3>{g.goal}</h3>
                  <p>{g.text}</p>
                  <span className="goal-meta"><b>{p.name}</b><em>{p.platform} {p.kind.toLowerCase()}</em></span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
