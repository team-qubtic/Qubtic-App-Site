import type { Metadata } from 'next';
import { BookOpen, LifeBuoy, Puzzle, Sparkles } from 'lucide-react';
import { DocsExplorer } from '@/components/DocsExplorer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CtaBand } from '@/components/CtaBand';
import { JsonLd } from '@/components/JsonLd';
import { docs, docPath } from '@/data/docs';
import { CONTACT_URL, SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Documentation: Setup Guides for Framer Plugins & Wix Apps',
  description:
    'Step-by-step setup documentation for Frame Drop, Telegram Commerce, Kairo E-Commerce, Spin Qube, Sales Popup and Ecom Link.',
  alternates: { canonical: '/docs' },
  openGraph: {
    title: 'Qubtic Documentation: Framer & Wix Guides',
    description: 'Setup, configuration and usage guides for every Qubtic plugin, app and template.',
    url: '/docs',
  },
};

const basics = [
  {
    icon: Puzzle,
    title: 'Marketplace installation',
    text: 'Every live product installs directly from the official Framer Marketplace or Wix App Market-no manual scripts or hosting required.',
  },
  {
    icon: Sparkles,
    title: 'Visual editor setup',
    text: 'Configure colors, copy, triggers and CMS bindings visually inside Framer or Wix with live previews before publishing.',
  },
  {
    icon: LifeBuoy,
    title: 'Direct builder support',
    text: 'Stuck on a setup step or need a custom workflow? Reach out to Qubtic and talk directly with the team that built the product.',
  },
];

export default function DocsPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'CollectionPage',
              name: 'Qubtic Documentation',
              url: `${SITE_URL}/docs`,
              hasPart: docs.map((d) => ({ '@type': 'TechArticle', headline: d.title, url: `${SITE_URL}${docPath(d.slug)}` })),
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
                { '@type': 'ListItem', position: 2, name: 'Docs', item: `${SITE_URL}/docs` },
              ],
            },
          ],
        }}
      />

      <section className="phero" aria-labelledby="docs-title">
        <div className="hero-glow" aria-hidden="true" />
        <div className="wrap">
          <Breadcrumbs trail={[{ label: 'Home', href: '/' }, { label: 'Docs' }]} />
          <span className="pill pdp-pill--icon"><BookOpen size={14} aria-hidden="true" />Documentation</span>
          <h1 id="docs-title">Setup guides for every Qubtic product</h1>
          <p>
            Pick a Framer plugin, template or Wix app below for installation steps, component guides, pricing limits and configuration notes.
          </p>
        </div>
      </section>

      <section className="section section--tight" aria-label="Product documentation guides">
        <div className="wrap">
          <DocsExplorer />
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="docs-basics-title">
        <div className="wrap">
          <h2 id="docs-basics-title" className="h3-like">How Qubtic products work</h2>
          <div className="grid grid--3">
            {basics.map((b) => {
              const Icon = b.icon;
              return (
                <article key={b.title} className="card docs-basic-card">
                  <span className="icon-chip"><Icon size={18} aria-hidden="true" /></span>
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                </article>
              );
            })}
          </div>
          <p className="docs-support-note">
            Need help with a specific site setup? <a href={CONTACT_URL}>Contact Qubtic support</a>.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
