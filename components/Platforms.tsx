import Link from 'next/link';

const cols = [
  { name: 'Framer', state: 'Live', text: 'Plugins and templates for designers and studios building on Framer.', items: ['Frame Drop plugin', 'Telegram Commerce plugin', 'Kairo E-Commerce template', 'Ecom Link plugin, coming soon'] },
  { name: 'Wix', state: 'Live', text: 'Apps from the Wix App Market that add popups, banners and lead capture.', items: ['Spin Qube', 'Sales Popup: Sale Banners'] },
  { name: 'Shopify', state: 'Planned', text: 'Shopify apps are on the roadmap. Tell us what your store needs.', items: ['Custom Shopify apps on request'] },
];

export function Platforms() {
  return (
    <section className="section" id="platforms" aria-labelledby="platforms-title">
      <div className="wrap">
        <div className="section__head">
          <span className="pill">Platforms</span>
          <h2 id="platforms-title">Built for Framer and Wix, with Shopify next</h2>
          <p>One studio, one standard of quality, across every marketplace we ship to.</p>
        </div>
        <div className="grid grid--3">
          {cols.map((c) => (
            <div key={c.name} className={`card platform ${c.state === 'Planned' ? 'platform--planned' : ''}`}>
              <div className="platform__head"><h3>{c.name}</h3><span className={`badge ${c.state === 'Live' ? 'badge--live' : 'badge--soon'}`}>{c.state}</span></div>
              <p>{c.text}</p>
              <ul>{c.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
        <div className="center"><Link className="btn btn--ghost" href="/products">Compare all products</Link></div>
      </div>
    </section>
  );
}
