import type { Metadata } from 'next';
import { Hero } from '@/components/Hero';
import { Marquee } from '@/components/Marquee';
import { WhyGrid } from '@/components/WhyGrid';
import { Showcase } from '@/components/Showcase';
import { Steps } from '@/components/Steps';
import { ProductGrid } from '@/components/ProductGrid';
import { FeatureRows } from '@/components/FeatureRows';
import { Platforms } from '@/components/Platforms';
import { Stats } from '@/components/Stats';
import { CustomBuild } from '@/components/CustomBuild';
import { Faq } from '@/components/Faq';
import { CtaBand } from '@/components/CtaBand';
import { Goals } from '@/components/Goals';
import { Process } from '@/components/Process';
import { JsonLd } from '@/components/JsonLd';
import { faqs } from '@/data/products';

export const metadata: Metadata = {
  title: { absolute: 'Qubtic Apps | Framer Plugins, Wix Apps and Templates for Your Website' },
  description:
    'Add lead capture, sale banners, Telegram orders and faster page building to your site. Qubtic makes Framer plugins and templates and Wix apps, with Shopify planned.',
  alternates: { canonical: '/' },
  keywords: ['Framer plugins', 'Wix apps', 'Framer templates', 'Shopify apps', 'Telegram Commerce', 'Frame Drop', 'Spin Qube', 'Wix sales popup', 'Kairo template', 'custom Framer plugin'],
  openGraph: { title: 'Qubtic Apps | Framer Plugins, Wix Apps and Templates', description: 'Ready-made tools for Framer and Wix that capture leads, announce sales and take orders. Custom builds on request.', url: '/' },
};

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        }}
      />
      <Hero />
      <Marquee />
      <Goals />
      <Showcase />
      <WhyGrid />
      <FeatureRows />
      <Steps />
      <ProductGrid />
      <Platforms />
      <Stats />
      <Process />
      <CustomBuild />
      <Faq />
      <CtaBand />
    </>
  );
}
