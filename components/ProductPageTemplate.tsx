import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  Blocks,
  Briefcase,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  CreditCard,
  Eye,
  FileSpreadsheet,
  FileText,
  Filter,
  Globe,
  HelpCircle,
  Home,
  Image as ImageIcon,
  Layers,
  LayoutGrid,
  LayoutTemplate,
  ListChecks,
  Lock,
  Megaphone,
  MessageCircle,
  MessageSquare,
  MousePointerClick,
  Package,
  Palette,
  PanelBottom,
  Percent,
  Plug,
  Quote,
  Rocket,
  Send,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Target,
  Ticket,
  Truck,
  Type,
  Users,
  Workflow,
  Wrench,
  Zap,
} from 'lucide-react';
import { ProductVisual } from './ProductVisual';
import { ProductLogo } from './ProductLogo';
import { Breadcrumbs } from './Breadcrumbs';
import { JsonLd } from './JsonLd';
import type { Product, ProductIconName } from '@/data/products';
import { categoryPath, categorySlug, platformPath, platformSlug, productPath } from '@/data/catalog';
import { CONTACT_URL, SITE_URL } from '@/lib/site';

function ProductIcon({
  name,
  size = 20,
  strokeWidth = 2,
  className,
}: {
  name: ProductIconName;
  size?: number;
  strokeWidth?: number;
  className?: string;
}) {
  const props = { size, strokeWidth, className, 'aria-hidden': true as const };
  switch (name) {
    case 'layers': return <Layers {...props} />;
    case 'sparkles': return <Sparkles {...props} />;
    case 'palette': return <Palette {...props} />;
    case 'shield': return <ShieldCheck {...props} />;
    case 'send': return <Send {...props} />;
    case 'shopping-bag': return <ShoppingBag {...props} />;
    case 'file-spreadsheet': return <FileSpreadsheet {...props} />;
    case 'lock': return <Lock {...props} />;
    case 'zap': return <Zap {...props} />;
    case 'sliders': return <SlidersHorizontal {...props} />;
    case 'percent': return <Percent {...props} />;
    case 'bar-chart': return <BarChart3 {...props} />;
    case 'clock': return <Clock {...props} />;
    case 'layout': return <LayoutGrid {...props} />;
    case 'smartphone': return <Smartphone {...props} />;
    case 'layout-template': return <LayoutTemplate {...props} />;
    case 'credit-card': return <CreditCard {...props} />;
    case 'panel-bottom': return <PanelBottom {...props} />;
    case 'briefcase': return <Briefcase {...props} />;
    case 'rocket': return <Rocket {...props} />;
    case 'shopping-cart': return <ShoppingCart {...props} />;
    case 'package': return <Package {...props} />;
    case 'message-circle': return <MessageCircle {...props} />;
    case 'ticket': return <Ticket {...props} />;
    case 'truck': return <Truck {...props} />;
    case 'megaphone': return <Megaphone {...props} />;
    case 'mouse-pointer-click': return <MousePointerClick {...props} />;
    case 'blocks': return <Blocks {...props} />;
    case 'workflow': return <Workflow {...props} />;
    case 'globe': return <Globe {...props} />;
    case 'compass': return <Compass {...props} />;
    case 'file-text': return <FileText {...props} />;
    case 'home': return <Home {...props} />;
    case 'eye': return <Eye {...props} />;
    case 'image': return <ImageIcon {...props} />;
    case 'filter': return <Filter {...props} />;
    case 'type': return <Type {...props} />;
    case 'calendar-clock': return <CalendarClock {...props} />;
    case 'target': return <Target {...props} />;
    case 'users': return <Users {...props} />;
  }
}

function IntegrationIcon({ label }: { label: string }) {
  const s = label.toLowerCase();
  if (s.includes('telegram') || s.includes('bot')) return <Send size={15} aria-hidden="true" />;
  if (s.includes('csv') || s.includes('xlsx') || s.includes('woo')) return <FileSpreadsheet size={15} aria-hidden="true" />;
  if (s.includes('token') || s.includes('style') || s.includes('color')) return <Palette size={15} aria-hidden="true" />;
  if (s.includes('coupon')) return <Ticket size={15} aria-hidden="true" />;
  if (s.includes('analytics') || s.includes('dashboard')) return <BarChart3 size={15} aria-hidden="true" />;
  if (s.includes('schedul')) return <Clock size={15} aria-hidden="true" />;
  if (s.includes('markdown') || s.includes('report')) return <FileText size={15} aria-hidden="true" />;
  if (s.includes('breakpoint') || s.includes('mobile')) return <Smartphone size={15} aria-hidden="true" />;
  if (s.includes('image') || s.includes('unsplash')) return <Sparkles size={15} aria-hidden="true" />;
  if (s.includes('wix') || s.includes('framer')) return <Blocks size={15} aria-hidden="true" />;
  return <CheckCircle2 size={15} aria-hidden="true" />;
}

function PricingIcon({ name, featured }: { name: string; featured?: boolean }) {
  const s = name.toLowerCase();
  if (s.includes('custom')) return <Wrench size={18} aria-hidden="true" />;
  if (s.includes('early')) return <Bell size={18} aria-hidden="true" />;
  if (featured) return <Sparkles size={18} aria-hidden="true" />;
  return <Package size={18} aria-hidden="true" />;
}

const PILLAR_ICONS: ProductIconName[] = ['compass', 'shield', 'zap'];

/** Nine-section product page template (1. Hero through 8. Final CTA, followed by 9. SiteFooter in layout). */
export function ProductPageTemplate({ p }: { p: Product }) {
  const soon = p.status === 'soon';
  const marketplaceLabel = p.platform === 'Wix' ? 'Wix App Market' : 'Framer Marketplace';
  const cta = soon ? `Ask about ${p.name}` : `Get it on ${marketplaceLabel}`;
  const faq = p.productFaqs;

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            ...(soon
              ? []
              : [
                  {
                    '@type': 'SoftwareApplication',
                    name: p.name,
                    applicationCategory: 'BusinessApplication',
                    operatingSystem: 'Web',
                    description: p.summary,
                    url: p.url,
                    publisher: { '@type': 'Organization', name: 'Qubtic' },
                  },
                ]),
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Products', item: `${SITE_URL}/products` },
                { '@type': 'ListItem', position: 2, name: p.platform, item: `${SITE_URL}${platformPath(platformSlug(p))}` },
                { '@type': 'ListItem', position: 3, name: `${p.kind}s`, item: `${SITE_URL}${categoryPath(platformSlug(p), categorySlug(p))}` },
                { '@type': 'ListItem', position: 4, name: p.name, item: `${SITE_URL}${productPath(p)}` },
              ],
            },
            {
              '@type': 'FAQPage',
              mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
            },
          ],
        }}
      />

      {/* 1. Hero */}
      <section className="pdp-hero pdp-section" id="hero" aria-labelledby="pdp-title">
        <div className="hero-glow" aria-hidden="true" />
        <div className="wrap pdp-hero-wrap">
          <Breadcrumbs
            trail={[
              { label: 'Products', href: '/products' },
              { label: p.platform, href: platformPath(platformSlug(p)) },
              { label: `${p.kind}s`, href: categoryPath(platformSlug(p), categorySlug(p)) },
              { label: p.name },
            ]}
          />

          <div className="pd-top pdp-hero-grid">
            <div className="pd-copy pdp-hero-copy">
              <p className="pcard-tags">
                <span className="tag pdp-tag--icon"><Globe size={13} aria-hidden="true" />{p.platform} {p.kind}</span>
                {soon ? (
                  <span className="badge badge--soon pdp-tag--icon"><Clock size={12} aria-hidden="true" />Coming soon</span>
                ) : (
                  <span className="badge badge--live pdp-tag--icon"><CheckCircle2 size={12} aria-hidden="true" />Live</span>
                )}
              </p>

              <div className="pdp-head">
                <ProductLogo name={p.name} logo={p.logo} size={64} />
                <h1 id="pdp-title" className="pdp-title">{p.name}</h1>
              </div>

              <p className="pdp-hero-lead">{p.tagline}</p>

              <div className="btn-row btn-row--start">
                <a className="btn btn--dark" href={p.url} target={soon ? undefined : '_blank'} rel={soon ? undefined : 'noopener noreferrer'}>
                  {cta} <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a className="btn btn--ghost" href="#pricing">
                  {p.price} <span className="pdp-hero-sep" aria-hidden="true">·</span> Pricing
                </a>
              </div>

              <ul className="pdp-hero-meta" aria-label="Highlights">
                {p.facts.map((f) => (
                  <li key={f}>
                    <Check size={14} aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pd-media pdp-hero-media">
              <ProductVisual p={p} />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Key Features */}
      <section className="pdp-section" id="key-features" aria-labelledby="kf-title">
        <div className="wrap">
          <div className="section-head">
            <span className="pill pdp-pill--icon"><Sparkles size={14} aria-hidden="true" />Key features</span>
            <h2 id="kf-title">Built to ship {p.kind.toLowerCase()} workflows fast</h2>
            <p>{p.tagline}</p>
          </div>
          <div className="pdp-kgrid" style={{ '--cols': Math.min(p.keyFeatures.length, 4) } as React.CSSProperties}>
            {p.keyFeatures.map((kf, idx) => (
              <article key={kf.title} className="card pdp-tile pdp-kcard">
                <div className="pdp-tile-head">
                  <span className="pdp-tile-icon"><ProductIcon name={kf.icon} size={22} strokeWidth={1.9} /></span>
                  <span className="pdp-kcard-num mono-num">{String(idx + 1).padStart(2, '0')}</span>
                </div>
                <h3>{kf.title}</h3>
                <p>{kf.text}</p>
                <span className="pdp-tile-wm" aria-hidden="true">
                  <ProductIcon name={kf.icon} size={108} strokeWidth={1.4} />
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Components Library / Templates / Integrations */}
      <section className="pdp-section pdp-section--alt pdp-blueprint" id="library" aria-labelledby="lib-title">
        <div className="wrap">
          <div className="section-head">
            <span className="pill pdp-pill--icon"><Blocks size={14} aria-hidden="true" />{p.library.pill}</span>
            <h2 id="lib-title">{p.library.title}</h2>
            <p>{p.library.subtitle}</p>
          </div>
          <div className="grid grid--3 pdp-lib-grid">
            {p.library.items.map((item) => (
              <article key={item.name} className="card pdp-tile pdp-lib-card">
                <div className="pdp-tile-head">
                  <span className="pdp-tile-icon"><ProductIcon name={item.icon} size={22} strokeWidth={1.9} /></span>
                  <span className="tag">{item.tag}</span>
                </div>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <span className="pdp-tile-wm" aria-hidden="true">
                  <ProductIcon name={item.icon} size={112} strokeWidth={1.4} />
                </span>
              </article>
            ))}
          </div>
          <div className="pdp-integrations">
            <div className="pdp-integrations-meta">
              <span className="icon-chip pdp-integrations-chip"><Plug size={18} aria-hidden="true" /></span>
              <div>
                <h3>{p.library.integrationsTitle}</h3>
                <p>Ready out of the box inside {p.platform}</p>
              </div>
            </div>
            <ul>
              {p.library.integrations.map((item) => (
                <li key={item}>
                  <IntegrationIcon label={item} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. All Features */}
      <section className="pdp-section" id="all-features" aria-labelledby="inc-title">
        <div className="wrap">
          <div className="section-head">
            <span className="pill pdp-pill--icon"><ListChecks size={14} aria-hidden="true" />All features</span>
            <h2 id="inc-title">Everything in {p.name}</h2>
            <p>Every capability included out of the box, plus how setup works inside {p.platform}.</p>
          </div>

          <ul
            className="pdp-fgrid"
            style={{ '--fcols': p.features.length >= 8 ? 4 : 3 } as React.CSSProperties}
          >
            {p.features.map((f) => (
              <li key={f.title} className="card pdp-tile pdp-fcard">
                <div className="pdp-tile-head">
                  <span className="pdp-tile-icon pdp-fcard-icon"><ProductIcon name={f.icon} size={20} strokeWidth={1.9} /></span>
                </div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
                <span className="pdp-tile-wm" aria-hidden="true">
                  <ProductIcon name={f.icon} size={96} strokeWidth={1.4} />
                </span>
              </li>
            ))}
          </ul>

          <div className="pdp-flow">
            <div className="pdp-flow-head">
              <span className="pill pdp-pill--icon"><Workflow size={14} aria-hidden="true" />How it works</span>
              <h3>Get started in {p.steps.length} steps</h3>
            </div>
            <ol className="pdp-flow-list" style={{ '--steps': p.steps.length } as React.CSSProperties}>
              {p.steps.map((s, idx) => {
                const last = idx === p.steps.length - 1;
                return (
                  <li key={s} className="pdp-flow-step">
                    <div className="pdp-flow-top">
                      <span className="pdp-flow-n mono-num">{String(idx + 1).padStart(2, '0')}</span>
                      <span className={`pdp-flow-arrow ${last ? 'pdp-flow-arrow--done' : ''}`} aria-hidden="true">
                        {last ? <CheckCircle2 size={16} /> : <ArrowRight size={16} />}
                      </span>
                    </div>
                    <p>{s}</p>
                  </li>
                );
              })}
            </ol>
          </div>

          {p.bestFor && (
            <div className="pdp-audience">
              <span className="pdp-audience-label">
                <Users size={15} aria-hidden="true" />
                Built for
              </span>
              <ul>
                {p.bestFor.map((t) => (
                  <li key={t}>
                    <CheckCircle2 size={15} aria-hidden="true" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* 5. Pricing Cards */}
      <section className="pdp-section pdp-section--alt" id="pricing" aria-labelledby="pricing-title">
        <div className="wrap">
          <div className="section-head">
            <span className="pill pdp-pill--icon"><CreditCard size={14} aria-hidden="true" />Pricing</span>
            <h2 id="pricing-title">Simple, transparent pricing</h2>
            <p>{p.priceNote}</p>
          </div>
          <div className="pdp-pricing-grid">
            {p.pricing.map((tier) => {
              const href = tier.ctaHref ?? p.url;
              const external = !soon && !tier.ctaHref;
              return (
                <article key={tier.name} className={`pdp-price ${tier.featured ? 'pdp-price--featured' : ''}`}>
                  <header className="pdp-price-head">
                    <div className="pdp-price-top">
                      <span className="pdp-price-name">
                        <span className="pdp-price-icon"><PricingIcon name={tier.name} featured={tier.featured} /></span>
                        <h3>{tier.name}</h3>
                      </span>
                      {tier.badge && (
                        <span className={`badge ${tier.featured ? 'badge--live' : 'tag'}`}>
                          {tier.badge}
                        </span>
                      )}
                    </div>
                    <div className="pdp-price-amount">
                      <strong className="mono-num">{tier.price}</strong>
                      {tier.period && <span>{tier.period}</span>}
                    </div>
                    <p>{tier.description}</p>
                  </header>
                  <ul className="pdp-price-list">
                    {tier.highlights.map((h) => (
                      <li key={h}>
                        <Check size={15} aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <footer className="pdp-price-foot">
                    <a
                      className={`btn ${tier.featured ? 'btn--lime' : 'btn--dark'}`}
                      href={href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                    >
                      {tier.ctaLabel} <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </footer>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Founder Note / Vision */}
      <section className="pdp-section" id="vision" aria-labelledby="vision-title">
        <div className="wrap">
          <article className="pdp-vision">
            <div className="pdp-vision-note">
              <span className="pill pdp-pill--icon pdp-vision-pill">
                <Compass size={14} aria-hidden="true" />Founder note &amp; vision
              </span>
              <Quote className="pdp-vision-icon" size={28} aria-hidden="true" />
              <blockquote>“{p.founderNote.quote}”</blockquote>
              <p className="pdp-vision-author">
                <strong>{p.founderNote.author}</strong>
                <span>{p.founderNote.role}</span>
              </p>
            </div>
            <div className="pdp-vision-body">
              <h2 id="vision-title">{p.founderNote.visionTitle}</h2>
              <p>{p.founderNote.visionText}</p>
              <ul className="pdp-vision-pillars">
                {p.founderNote.pillars.map((pillar, i) => (
                  <li key={pillar.title}>
                    <span className="pdp-vision-picon">
                      <ProductIcon name={PILLAR_ICONS[i % PILLAR_ICONS.length]} size={16} />
                    </span>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="pdp-section pdp-section--alt" id="faq" aria-labelledby="pfaq-title">
        <div className="wrap wrap--narrow">
          <div className="section-head">
            <span className="pill pdp-pill--icon"><HelpCircle size={14} aria-hidden="true" />FAQ</span>
            <h2 id="pfaq-title">Questions about {p.name}</h2>
            <p>Answers on setup, compatibility, pricing and marketplace licensing.</p>
          </div>
          <div className="faq pdp-faq">
            {faq.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Final CTA (followed by 9. SiteFooter in app/layout.tsx) */}
      <section className="pdp-section" id="cta" aria-labelledby="pdp-cta-title">
        <div className="wrap">
          <div className="cta-band pdp-cta">
            <span className="pill pdp-pill--icon"><Rocket size={14} aria-hidden="true" />Ready to launch</span>
            <h2 id="pdp-cta-title">{p.finalCta.title}</h2>
            <p>{p.finalCta.text}</p>
            <div className="btn-row">
              <a className="btn btn--dark" href={p.url} target={soon ? undefined : '_blank'} rel={soon ? undefined : 'noopener noreferrer'}>
                {cta} <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <Link className="btn btn--ghost" href="/products">
                <LayoutGrid size={15} aria-hidden="true" />
                Browse all products
              </Link>
              <a className="btn btn--ghost" href={CONTACT_URL}>
                <MessageSquare size={15} aria-hidden="true" />
                Request a custom build
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
