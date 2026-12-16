import Link from 'next/link';
import { Check } from 'lucide-react';
import { ProductVisual } from './ProductVisual';
import { products } from '@/data/products';
import { productPath } from '@/data/catalog';

const rows = [
  { id: 'telegram-commerce', title: 'Sell from your Framer CMS and get orders in Telegram', points: ['Seven drag-and-drop store components', 'Import a catalog from CSV or XLSX, including WooCommerce exports', 'Order messages with items, quantities and buyer contact details'] },
  { id: 'spin-qube', title: 'Turn visitors into email leads with a spin-to-win wheel', points: ['Set the odds for every prize', 'Style the wheel and preview it live', 'Pro adds exit-intent and scroll triggers, plus checkout coupons'] },
  { id: 'sales-popup', title: 'Run flash sales with countdowns, coupons and banners', points: ['14 presets across 6 widget styles', 'Schedule start and end dates, and target pages', 'Track views and clicks for every campaign'] },
  { id: 'frame-drop', title: 'Assemble a responsive Framer page from 30+ sections', points: ['One-click page recipes for common site types', 'Brand tokens applied across every section', 'Quality checks and a team handoff report before launch'] },
];

export function FeatureRows() {
  return (
    <section className="section section--rows" aria-labelledby="rows-title">
      <div className="wrap">
        <div className="section__head">
          <span className="pill">Product highlights</span>
          <h2 id="rows-title">What you can do with each Qubtic product</h2>
        </div>
        {rows.map((r, i) => {
          const p = products.find((x) => x.id === r.id)!;
          return (
            <article key={r.id} className={`row ${i % 2 ? 'row--flip' : ''}`}>
              <div className="row__copy">
                <p className="pcard__tags"><span className="tag">{p.platform}</span><span className="tag">{p.kind}</span></p>
                <h3>{r.title}</h3>
                <p>{p.summary}</p>
                <ul className="checks">{r.points.map((t) => <li key={t}><Check size={16} aria-hidden="true" />{t}</li>)}</ul>
                <div className="btn-row btn-row--start">
                  <a className="btn btn--dark" href={p.url} target="_blank" rel="noopener">Get {p.name}</a>
                  <Link className="btn btn--ghost" href={productPath(p)}>Read details</Link>
                </div>
              </div>
              <div className="row__media"><ProductVisual p={p} tone={i % 2 ? 'dark' : 'light'} /></div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
