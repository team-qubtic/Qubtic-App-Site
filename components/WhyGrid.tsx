import { Check, ArrowRight, Send } from 'lucide-react';
import { ProductLogo } from './ProductLogo';
import { products } from '@/data/products';
import { CONTACT_URL } from '@/lib/site';

const logos = products.filter((p) => p.logo);

export function WhyGrid() {
  return (
    <section className="section" aria-labelledby="why-title">
      <div className="wrap">
        <div className="section-head">
          <span className="pill">Why Qubtic</span>
          <h2 id="why-title">Tools built for website owners and designers</h2>
          <p>Practical products that do one job well and fit the editor you already work in.</p>
        </div>

        <div className="bento">
          <article className="bento-cell bento-install">
            <div>
              <h3>Install in minutes</h3>
              <p>Every product installs from its marketplace and works inside the Framer or Wix editor. No code needed.</p>
            </div>
            <ul className="bento-logos" aria-label="Qubtic products">
              {logos.map((p) => <li key={p.id}><ProductLogo name={p.name} logo={p.logo} size={64} /></li>)}
              <li className="bento-more" aria-hidden="true">+2</li>
            </ul>
          </article>

          <article className="bento-cell bento-brand">
            <h3>Matches your brand</h3>
            <p>Set colors, type and corner radius to fit your site. Plugins sync with your Framer styles and tokens.</p>
            <div className="bento-tokens" aria-hidden="true">
              <i style={{ background: '#0C3823' }} /><i style={{ background: '#EDBB5E' }} /><i style={{ background: '#F7F4ED' }} /><i style={{ background: '#141915' }} />
              <span>Aa</span>
              <b>Button</b>
            </div>
          </article>

          <article className="bento-cell bento-setup">
            <h3>Light on setup</h3>
            <p>Telegram Commerce needs no backend and no payment gateway. You keep control of payment and delivery.</p>
            <div className="bento-flow" aria-hidden="true">
              <span>Framer CMS</span><ArrowRight size={16} /><span><Send size={14} /> Telegram</span>
            </div>
          </article>

          <article className="bento-cell bento-check">
            <h3>Checked before launch</h3>
            <p>Frame Drop audits your page so it ships accessible and complete.</p>
            <ul className="bento-list">
              {['Low-contrast text', 'Missing content', 'Broken links', 'Accessibility issues'].map((t) => (
                <li key={t}><Check size={14} aria-hidden="true" />{t}</li>
              ))}
            </ul>
          </article>

          <article className="bento-cell bento-sell">
            <h3>Made for selling</h3>
            <p>Lead wheels, sale banners, coupon popups and storefront templates aimed at conversion.</p>
            <div className="bento-ticket" aria-hidden="true"><span>Spin to win</span><strong>15% off</strong></div>
          </article>

          <article className="bento-cell bento-custom">
            <div>
              <h3>Custom on request</h3>
              <p>Need a different app, plugin or template? Qubtic builds it for Framer, Wix and, later, Shopify.</p>
            </div>
            <a className="btn btn--dark" href={CONTACT_URL}>Send a brief</a>
          </article>
        </div>
      </div>
    </section>
  );
}
