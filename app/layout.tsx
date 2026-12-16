import type { Metadata, Viewport } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import '@/styles/globals.css';
import '@/styles/layout.css';
import '@/styles/home.css';
import '@/styles/products.css';
import '@/styles/content.css';
import '@/styles/viz.css';
import '@/styles/motion.css';
import { Motion } from '@/components/Motion';
import { SiteNav } from '@/components/SiteNav';
import { SiteFooter } from '@/components/SiteFooter';
import { JsonLd } from '@/components/JsonLd';
import { SITE_URL, MAIN_SITE } from '@/lib/site';
import { buildNav } from '@/data/catalog';

const body = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const heading = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-heading', weight: ['500', '600', '700', '800'], display: 'swap' });

export const viewport: Viewport = { themeColor: '#0C3823', width: 'device-width', initialScale: 1 };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Qubtic Apps | Framer Plugins, Wix Apps and Templates', template: '%s | Qubtic Apps' },
  description:
    'Qubtic builds Framer plugins and templates and Wix apps: Frame Drop, Telegram Commerce, Kairo E-Commerce, Spin Qube and Sales Popup. Shopify apps planned. Custom builds on request.',
  applicationName: 'Qubtic Apps',
  authors: [{ name: 'Qubtic', url: MAIN_SITE }],
  creator: 'Qubtic',
  publisher: 'Qubtic',
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  openGraph: { type: 'website', siteName: 'Qubtic Apps', locale: 'en_US', images: [{ url: '/images/og.png', width: 1200, height: 630, alt: 'Qubtic apps, plugins and templates' }] },
  twitter: { card: 'summary_large_image', images: ['/images/og.png'] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${body.variable} ${heading.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion')" }} />
        <a className="skip" href="#main">Skip to content</a>
        <Motion />
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@graph': [
              { '@type': 'Organization', '@id': `${SITE_URL}/#org`, name: 'Qubtic', url: MAIN_SITE, logo: `${SITE_URL}/images/qubtic-mark.png` },
              { '@type': 'WebSite', '@id': `${SITE_URL}/#site`, url: SITE_URL, name: 'Qubtic Apps', publisher: { '@id': `${SITE_URL}/#org` } },
            ],
          }}
        />
        <SiteNav tree={buildNav()} />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
