import Link from 'next/link';
import { Logo } from './Logo';
import { products } from '@/data/products';
import { productPath } from '@/data/catalog';
import { CONTACT_URL, MAIN_SITE } from '@/lib/site';

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Logo light />
          <p>Apps, plugins and templates for Framer and Wix, with Shopify planned. Custom builds on request.</p>
        </div>
        <nav aria-label="Products">
          <h2>Products</h2>
          <ul>
            {products.map((p) => (
              <li key={p.id}><Link href={productPath(p)}>{p.name}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Platforms">
          <h2>Platforms</h2>
          <ul>
            <li><Link href="/products/framer">Framer plugins and templates</Link></li>
            <li><Link href="/products/wix">Wix apps</Link></li>
            <li><Link href="/#platforms">Shopify roadmap</Link></li>
          </ul>
        </nav>
        <nav aria-label="Company">
          <h2>Company</h2>
          <ul>
            <li><Link href="/docs">Documentation</Link></li>
            <li><Link href="/blog">Blog</Link></li>
            <li><Link href="/roadmap">Roadmap</Link></li>
            <li><a href={MAIN_SITE}>Qubtic studio</a></li>
            <li><a href={CONTACT_URL}>Contact</a></li>
            <li><a href={`${MAIN_SITE}/privacy`}>Privacy</a></li>
            <li><a href={`${MAIN_SITE}/terms`}>Terms</a></li>
          </ul>
        </nav>
      </div>
      <div className="wrap footer-mark" aria-hidden="true">
        <div className="footer-wordmark">
          <span>Qubt</span>
          <span className="footer-i">
            <span className="footer-i-stem">i</span>
            <span className="footer-ball" />
          </span>
          <span>c</span>
        </div>
      </div>
      <div className="wrap footer-legal">© {new Date().getFullYear()} Qubtic. All rights reserved.</div>
    </footer>
  );
}
