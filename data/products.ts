export type ProductIconName =
  | 'layers'
  | 'sparkles'
  | 'palette'
  | 'shield'
  | 'send'
  | 'shopping-bag'
  | 'file-spreadsheet'
  | 'lock'
  | 'zap'
  | 'sliders'
  | 'percent'
  | 'bar-chart'
  | 'clock'
  | 'layout'
  | 'smartphone'
  | 'layout-template'
  | 'credit-card'
  | 'panel-bottom'
  | 'briefcase'
  | 'rocket'
  | 'shopping-cart'
  | 'package'
  | 'message-circle'
  | 'ticket'
  | 'truck'
  | 'megaphone'
  | 'mouse-pointer-click'
  | 'blocks'
  | 'workflow'
  | 'globe'
  | 'compass'
  | 'file-text'
  | 'home'
  | 'eye'
  | 'image'
  | 'filter'
  | 'type'
  | 'calendar-clock'
  | 'target'
  | 'users';

export type ProductKeyFeature = {
  icon: ProductIconName;
  title: string;
  text: string;
};

export type ProductLibraryItem = {
  icon: ProductIconName;
  name: string;
  tag: string;
  description: string;
};

export type ProductLibrary = {
  pill: string;
  title: string;
  subtitle: string;
  items: ProductLibraryItem[];
  integrationsTitle: string;
  integrations: string[];
};

export type ProductPricingTier = {
  name: string;
  badge?: string;
  price: string;
  period?: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  ctaHref?: string;
  featured?: boolean;
};

export type ProductFounderNote = {
  quote: string;
  author: string;
  role: string;
  visionTitle: string;
  visionText: string;
  pillars: { title: string; text: string }[];
};

export type ProductFaq = {
  q: string;
  a: string;
};

export type Product = {
  id: string;
  name: string;
  short: string;
  platform: 'Framer' | 'Wix' | 'Shopify';
  kind: 'Plugin' | 'App' | 'Template';
  status: 'live' | 'soon';
  url: string;
  /** Optional logo in /public/logos. Falls back to an initial. */
  logo?: string;
  /** Who it suits. Shown on the product page. */
  bestFor?: string[];
  /** Real media. When set, it replaces the animated illustration on product pages. */
  media?: { image?: string; video?: string };
  tagline: string;
  summary: string;
  keyFeatures: ProductKeyFeature[];
  library: ProductLibrary;
  features: { icon: ProductIconName; title: string; text: string }[];
  steps: string[];
  pricing: ProductPricingTier[];
  founderNote: ProductFounderNote;
  productFaqs: ProductFaq[];
  finalCta: { title: string; text: string };
  price: string;
  priceNote: string;
  facts: string[];
  keywords: string[];
};

function CONTACT(name: string) {
  return `https://qubtic.tech/contact?topic=${encodeURIComponent(name)}`;
}

export const products: Product[] = [
  {
    id: 'frame-drop',
    bestFor: [
      'Designers and agencies building many Framer sites',
      'Freelancers who need consistent, accessible pages fast',
      'Teams that hand pages to clients and need a report',
    ],
    logo: '/logos/frame-drop.png',
    name: 'Frame Drop',
    short: 'Drop in ready-made sections',
    platform: 'Framer',
    kind: 'Plugin',
    status: 'live',
    url: 'https://www.framer.com/marketplace/plugins/frame-drop/',
    tagline: 'Build a full Framer page from 30+ ready-made sections.',
    summary:
      'Frame Drop is a Framer plugin that gives designers a library of responsive sections, one-click page recipes and a brand token system, so a launch-ready page takes minutes instead of days. It also checks your canvas for contrast, content and accessibility problems before you publish.',
    keyFeatures: [
      {
        icon: 'layers',
        title: '30+ responsive sections',
        text: 'Heroes, navigation, pricing, feature grids and footers ready to drop onto your Framer canvas.',
      },
      {
        icon: 'palette',
        title: 'Brand token sync',
        text: 'Import your Framer text styles and color variables, or set central tokens once and apply everywhere.',
      },
      {
        icon: 'smartphone',
        title: 'Live breakpoint preview',
        text: 'Preview 375px mobile, 768px tablet and 1200px desktop layouts before anything lands on the page.',
      },
      {
        icon: 'shield',
        title: 'Pre-publish quality checks',
        text: 'Spot low-contrast text, missing content, broken links and accessibility gaps prior to launch.',
      },
    ],
    library: {
      pill: 'Section library & recipes',
      title: 'Sections, page recipes and Framer integrations',
      subtitle: 'Start with a single responsive section or assemble an entire layout using a curated one-click recipe.',
      items: [
        { icon: 'layout-template', name: 'Hero & Navigation', tag: 'Sections', description: 'Top bars and above-the-fold hero layouts structured for clear hierarchy and fast editing.' },
        { icon: 'credit-card', name: 'Pricing & Feature Grids', tag: 'Sections', description: 'Balanced comparison tables, feature cards and scannable product breakdowns.' },
        { icon: 'panel-bottom', name: 'Footers & CTA Bands', tag: 'Sections', description: 'Conversion-focused closing bands and multi-column footers ready for brand tokens.' },
        { icon: 'briefcase', name: 'Studio Homepage', tag: 'Page Recipe', description: 'One-click curated section order tailored for design studios, agencies and service teams.' },
        { icon: 'palette', name: 'Creative Portfolio', tag: 'Page Recipe', description: 'Visual-first layout flow built to showcase case studies and client work cleanly.' },
        { icon: 'rocket', name: 'Product Launch', tag: 'Page Recipe', description: 'Complete launch sequence combining hero, highlights, pricing and final call to action.' },
      ],
      integrationsTitle: 'Works natively with',
      integrations: [
        'Framer Canvas',
        'Framer Text Styles & Color Variables',
        'Unsplash Theme Presets',
        'HTTPS Image URLs',
        'Markdown Handoff Reports',
      ],
    },
    features: [
      { icon: 'layers', title: '30+ responsive sections', text: 'Heroes, navigation, pricing, footers and more, dropped straight onto the Framer canvas.' },
      { icon: 'rocket', title: 'One-click page recipes', text: 'Start from a curated section order such as Studio Homepage, Creative Portfolio or Product Launch.' },
      { icon: 'palette', title: 'Central brand tokens', text: 'Set colors, typography, surface styles and corner radius once and apply them to every section.' },
      { icon: 'workflow', title: 'Framer token sync', text: 'Import your project text styles and color variables and map them to the plugin components.' },
      { icon: 'eye', title: 'Live breakpoint preview', text: 'Switch between 375px mobile, 768px tablet and 1200px desktop without leaving the plugin.' },
      { icon: 'shield', title: 'Pre-publish quality checks', text: 'Find low-contrast text, missing content, broken links and accessibility issues before you go live.' },
      { icon: 'file-text', title: 'Team handoff report', text: 'Export a Markdown document with page composition, brand settings, check results and a launch checklist.' },
      { icon: 'image', title: 'Image library', text: 'Add Unsplash presets by theme, or use your own images from HTTPS URLs.' },
    ],
    steps: [
      'Open Frame Drop inside Framer.',
      'Drop sections or start from a page recipe.',
      'Set brand tokens or sync them from your project.',
      'Run the quality checks, publish, and export the handoff report.',
    ],
    pricing: [
      {
        name: 'Marketplace Listing',
        badge: 'Official plugin',
        price: 'See Framer',
        period: 'current listing terms',
        description: 'Get Frame Drop directly through the Framer Marketplace with instant updates inside your Framer workspace.',
        highlights: [
          '30+ responsive Framer sections',
          'One-click page recipes',
          'Central brand tokens & Framer token sync',
          '3-breakpoint live preview & quality checks',
          'Markdown team handoff report export',
        ],
        ctaLabel: 'Get it on Framer Marketplace',
        featured: true,
      },
      {
        name: 'Custom Plugin or Pack',
        badge: 'Studio',
        price: 'Custom',
        period: 'built on request',
        description: 'Need custom section libraries, bespoke recipes or an internal design-system plugin tailored to your agency?',
        highlights: [
          'Custom Framer sections matched to your system',
          'Bespoke brand token mapping',
          'Tailored launch checklists and workflows',
          'Direct collaboration with Qubtic',
        ],
        ctaLabel: 'Request a custom build',
        ctaHref: CONTACT('Frame Drop Custom'),
      },
    ],
    founderNote: {
      quote:
        'We built Frame Drop because rebuilding the same responsive heroes, grids and contrast fixes on every Framer project costs days that should go into craft and client strategy.',
      author: 'Qubtic Studio',
      role: 'Creators of Frame Drop',
      visionTitle: 'Repeatable structure, zero design compromise',
      visionText:
        'Our goal with Frame Drop is to give Framer designers a dependable foundation-one that adapts to your existing tokens, previews every breakpoint early and ships cleaner, more accessible sites.',
      pillars: [
        { title: 'Token-first workflow', text: 'Sections inherit your colors, typography and corner radius automatically.' },
        { title: 'Accessibility built in', text: 'Catch contrast and broken-link issues before a client ever sees staging.' },
        { title: 'Clean team handoff', text: 'Generate structured Markdown reports straight from your canvas.' },
      ],
    },
    productFaqs: [
      {
        q: 'What is Frame Drop?',
        a: 'Frame Drop is a Framer plugin with 30+ responsive sections, one-click page recipes, a brand token system, breakpoint previews and pre-publish quality checks.',
      },
      {
        q: 'Does Frame Drop sync with my existing Framer project styles?',
        a: 'Yes. You can import your project text styles and color variables directly into Frame Drop and map them to the plugin sections.',
      },
      {
        q: 'What does the pre-publish quality check inspect?',
        a: 'It checks your page for low-contrast text, missing content, broken links and accessibility problems before you publish.',
      },
      {
        q: 'How does the team handoff report work?',
        a: 'Frame Drop exports a Markdown document summarizing your page composition, brand settings, check results and a launch checklist.',
      },
      {
        q: 'Where do I install and check pricing for Frame Drop?',
        a: 'Frame Drop is distributed and priced on the official Framer Marketplace listing.',
      },
    ],
    finalCta: {
      title: 'Build your next Framer site faster with Frame Drop',
      text: 'Drop responsive sections, sync your brand tokens and verify quality before launch-straight inside Framer.',
    },
    price: 'See Framer',
    priceNote: 'Pricing is shown on the Framer Marketplace listing.',
    facts: ['30+ sections', '3 breakpoints', 'Light and dark UI'],
    keywords: ['Framer plugin', 'Framer sections', 'Framer page builder', 'Framer design system', 'Framer accessibility check'],
  },
  {
    id: 'telegram-commerce',
    bestFor: [
      'Small shops that already chat with customers on Telegram',
      'Creators selling a short catalog',
      'Anyone who wants a store without a backend or gateway',
    ],
    logo: '/logos/telegram-commerce.png',
    name: 'Telegram Commerce',
    short: 'Orders from Framer to Telegram',
    platform: 'Framer',
    kind: 'Plugin',
    status: 'live',
    url: 'https://www.framer.com/marketplace/plugins/telegram-commerce/',
    tagline: 'Turn your Framer CMS into a storefront that sends orders to Telegram.',
    summary:
      'Telegram Commerce turns a Framer CMS collection into a working shop. Customers fill a cart and check out, and every order lands in your Telegram chat with items, quantities, contact details and the page it came from. There is no backend and no payment gateway: you confirm payment and delivery yourself.',
    keyFeatures: [
      {
        icon: 'shopping-bag',
        title: '7 storefront components',
        text: 'Product Grid, Product Card, Product Details, Shopping Cart, Order Button, Stock Badge and Contact Bubble.',
      },
      {
        icon: 'send',
        title: 'Direct Telegram orders',
        text: 'Every checkout delivers items, quantities, subtotal, buyer contact info and source page to your Telegram chat.',
      },
      {
        icon: 'file-spreadsheet',
        title: 'CSV & XLSX catalog import',
        text: 'Upload a spreadsheet or WooCommerce export to generate the CMS collection and import every product row.',
      },
      {
        icon: 'lock',
        title: 'No backend, private tokens',
        text: 'Published storefronts never expose your account or bot token, and you handle payment confirmation directly.',
      },
    ],
    library: {
      pill: 'Components library & integrations',
      title: 'Seven canvas components and spreadsheet integrations',
      subtitle: 'Bind ready-made storefront blocks to Framer CMS fields and style them directly in the properties panel.',
      items: [
        { icon: 'layout', name: 'Product Grid & Product Card', tag: 'Component', description: 'Adjustable 2 to 6 column grid with pagination (9 per page default) and light or dark styling.' },
        { icon: 'package', name: 'Product Details', tag: 'Component', description: 'Dedicated product detail view bound cleanly to your Framer CMS collection fields.' },
        { icon: 'shopping-cart', name: 'Shopping Cart', tag: 'Component', description: 'Floating bag with live item counter, item list dropdown and buyer checkout fields.' },
        { icon: 'shopping-bag', name: 'Order Button & Stock Badge', tag: 'Component', description: 'Direct add-to-cart trigger paired with clear stock status synced to each item.' },
        { icon: 'message-circle', name: 'Contact Bubble', tag: 'Component', description: 'Always-accessible chat bubble for direct customer questions alongside your catalog.' },
        { icon: 'file-spreadsheet', name: 'CSV / XLSX / WooCommerce Sync', tag: 'Integration', description: 'Auto-build CMS fields from spreadsheets and safely edit price and stock without overwriting edits.' },
      ],
      integrationsTitle: 'Connects cleanly with',
      integrations: [
        'Framer CMS Collections',
        'Telegram BotFather',
        'CSV & XLSX Spreadsheets',
        'WooCommerce Product Exports',
        'Framer Properties Panel',
      ],
    },
    features: [
      { icon: 'blocks', title: 'Seven ready-made components', text: 'Product Grid, Product Card, Product Details, Shopping Cart, Order Button, Stock Badge and Contact Bubble.' },
      { icon: 'palette', title: 'Style on the canvas', text: 'Bind components to CMS fields, then change colors, type, spacing, radius and light or dark themes in the Framer properties panel.' },
      { icon: 'shopping-cart', title: 'Smart shopping cart', text: 'A floating bag shows a live item count, opens a dropdown of items and a checkout form for email, phone or Telegram username.' },
      { icon: 'send', title: 'Rich order messages', text: 'Each Telegram message lists items, quantities, subtotal, buyer contact details and the source page.' },
      { icon: 'file-spreadsheet', title: 'CSV and XLSX import', text: 'Upload a file and the plugin builds the CMS collection, adds a field per column and imports each row as a product. WooCommerce exports work too.' },
      { icon: 'sliders', title: 'Price and stock editing', text: 'Edit prices and stock per product, with protection against overwriting newer Framer edits.' },
      { icon: 'layout', title: 'Pagination and grid control', text: 'Nine products per page by default, adjustable, with 2 to 6 columns.' },
      { icon: 'lock', title: 'Private by design', text: 'Published storefronts never expose your account or bot token.' },
    ],
    steps: [
      'Create a bot with BotFather in Telegram.',
      'Paste the bot token and your chat ID into the plugin.',
      'Import products from CSV or XLSX, or use your CMS collections.',
      'Place the components, bind them to CMS fields and publish.',
    ],
    pricing: [
      {
        name: 'Free Core',
        price: 'Free',
        period: 'core storefront setup',
        description: 'Launch a Framer CMS storefront connected to Telegram with the core components and visual canvas styling.',
        highlights: [
          'Framer CMS collection binding',
          'Telegram BotFather order routing',
          'Canvas styling in Framer properties',
          'Private published storefront architecture',
        ],
        ctaLabel: 'Try free on Framer',
      },
      {
        name: 'Pro License',
        badge: 'Per site',
        price: 'See Framer',
        period: 'monthly, yearly & lifetime',
        description: 'Unlock the full commerce workflow with flexible Monthly, Yearly or Lifetime per-site plans on the Framer Marketplace.',
        highlights: [
          'All 7 ready-made storefront components',
          'CSV, XLSX & WooCommerce catalog import',
          'Safe price & stock editing',
          'Configurable pagination & 2–6 column grids',
          'Monthly, yearly or lifetime per-site options',
        ],
        ctaLabel: 'Get Pro on Framer Marketplace',
        featured: true,
      },
    ],
    founderNote: {
      quote:
        'Many independent shops and creators already close orders inside Telegram chats-they shouldn’t have to maintain a heavy e-commerce backend just to sell from a Framer site.',
      author: 'Qubtic Studio',
      role: 'Creators of Telegram Commerce',
      visionTitle: 'Commerce as light as a message',
      visionText:
        'We designed Telegram Commerce around simplicity: use Framer CMS for your catalog, keep your site fast with zero backend servers and receive structured orders directly where you talk to buyers.',
      pillars: [
        { title: '2-minute bot setup', text: 'Paste a BotFather token and chat ID, bind your CMS and publish.' },
        { title: 'No gateway lock-in', text: 'Confirm payment and fulfillment with buyers in the way that fits your market.' },
        { title: 'Safe CMS editing', text: 'Built-in checks prevent accidental overwrites of newer Framer edits.' },
      ],
    },
    productFaqs: [
      {
        q: 'What is Telegram Commerce?',
        a: 'Telegram Commerce turns a Framer CMS collection into a storefront where customer cart orders are sent straight to your Telegram chat.',
      },
      {
        q: 'Does Telegram Commerce process payments?',
        a: 'No. Every order arrives in your Telegram chat with items, quantities and buyer contact details so you can confirm payment and delivery yourself.',
      },
      {
        q: 'How long does setup take?',
        a: 'About two minutes once you create a bot with BotFather and paste your bot token and chat ID into the plugin.',
      },
      {
        q: 'Can I import an existing product catalog?',
        a: 'Yes. Upload a CSV or XLSX file-including WooCommerce exports-and the plugin builds the CMS collection and imports each row as a product.',
      },
      {
        q: 'Are my Telegram credentials exposed on the live site?',
        a: 'No. Telegram Commerce is private by design and never exposes your account or bot token on published storefronts.',
      },
    ],
    finalCta: {
      title: 'Turn your Framer CMS into a shop in minutes',
      text: 'Drop in the storefront components, connect your Telegram bot and start receiving clean order messages.',
    },
    price: 'Free + Pro',
    priceNote: 'Monthly, yearly and lifetime Pro plans, licensed per site. Current prices are on the Framer listing.',
    facts: ['7 components', 'About 2 minute setup', 'No backend'],
    keywords: ['Framer ecommerce', 'Telegram orders', 'Framer CMS store', 'Framer shopping cart', 'Telegram bot checkout'],
  },
  {
    id: 'ecom-link',
    bestFor: ['Framer site owners who sell products', 'Studios building stores for clients'],
    name: 'Ecom Link',
    short: 'Ecommerce for Framer, coming soon',
    platform: 'Framer',
    kind: 'Plugin',
    status: 'soon',
    url: CONTACT('Ecom Link'),
    tagline: 'The next Qubtic ecommerce plugin for Framer is on the way.',
    summary:
      'Ecom Link is the upcoming Framer plugin in the Qubtic commerce line, built for stores that sell from a Framer site. Full details and pricing will be published at launch. Tell us what you need from it and we will shape the first release around real stores.',
    keyFeatures: [
      {
        icon: 'shopping-bag',
        title: 'Built for Framer stores',
        text: 'Designed to work right inside Framer alongside the CMS collections and components you already use.',
      },
      {
        icon: 'layers',
        title: 'Part of the Qubtic commerce line',
        text: 'Built as a companion to Telegram Commerce and the Kairo E-Commerce storefront template.',
      },
      {
        icon: 'sliders',
        title: 'Shaped by early requests',
        text: 'Share your store workflow before launch so real merchant requirements guide what ships first.',
      },
    ],
    library: {
      pill: 'Planned modules & integrations',
      title: 'Designed for the Framer commerce ecosystem',
      subtitle: 'Built to sit naturally alongside Framer CMS, Qubtic storefront templates and native canvas components.',
      items: [
        { icon: 'blocks', name: 'Storefront Components', tag: 'In development', description: 'Clean, native Framer commerce blocks built for rapid restyling on the canvas.' },
        { icon: 'workflow', name: 'Framer CMS Integration', tag: 'Planned', description: 'Direct mapping to Framer CMS product collections with minimal configuration.' },
        { icon: 'shopping-bag', name: 'Qubtic Commerce Line', tag: 'Ecosystem', description: 'Sits next to Telegram Commerce and Kairo E-Commerce for flexible Framer selling.' },
      ],
      integrationsTitle: 'Planned compatibility',
      integrations: ['Framer Canvas', 'Framer CMS Collections', 'Kairo E-Commerce Template', 'Qubtic Commerce Line'],
    },
    features: [
      { icon: 'shopping-bag', title: 'Built for Framer stores', text: 'Designed to work inside Framer, next to the CMS and components you already use.' },
      { icon: 'layers', title: 'Part of the Qubtic commerce line', text: 'Sits alongside Telegram Commerce and the Kairo template.' },
      { icon: 'sliders', title: 'Shaped by early requests', text: 'Send your use case and it can influence what ships first.' },
    ],
    steps: [
      'Join the early list by contacting Qubtic.',
      'Share the store setup you want to run.',
      'Get notified when the plugin reaches the Framer Marketplace.',
    ],
    pricing: [
      {
        name: 'Early Access List',
        badge: 'Upcoming',
        price: 'Coming soon',
        period: 'pricing announced at launch',
        description: 'Register your interest and tell us what store capabilities you need most for your Framer projects.',
        highlights: [
          'First notification when Ecom Link launches',
          'Opportunity to shape v1 features',
          'Direct feedback loop with the Qubtic team',
        ],
        ctaLabel: 'Ask about Ecom Link',
        featured: true,
      },
      {
        name: 'Custom Commerce Build',
        badge: 'Studio',
        price: 'Custom',
        period: 'available now',
        description: 'Need a tailored Framer commerce plugin or integration on a tight timeline? Qubtic builds custom plugins on request.',
        highlights: [
          'Custom plugin built for your exact store',
          'Framer CMS & third-party API integration',
          'Direct studio delivery and support',
        ],
        ctaLabel: 'Request a custom build',
        ctaHref: CONTACT('Custom Framer Commerce Plugin'),
      },
    ],
    founderNote: {
      quote:
        'Every Framer store has different catalog and checkout needs. Instead of guessing in a vacuum, we are shaping Ecom Link’s first release around real workflows sent by store owners and studios.',
      author: 'Qubtic Studio',
      role: 'Builders of Ecom Link',
      visionTitle: 'Focused Framer commerce without bloat',
      visionText:
        'Our vision for the Qubtic commerce line is simple: keep your design freedom inside Framer while giving merchants practical, reliable tools to turn visitors into customers.',
      pillars: [
        { title: 'Native Framer feel', text: 'Designed to behave like the rest of your Framer canvas and CMS.' },
        { title: 'Merchant-led roadmap', text: 'Early briefs directly prioritize the integrations we ship first.' },
        { title: 'Lightweight footprint', text: 'Clean storefront components that stay fast on mobile and desktop.' },
      ],
    },
    productFaqs: [
      {
        q: 'What is Ecom Link?',
        a: 'Ecom Link is an upcoming Qubtic ecommerce plugin for Framer, sitting alongside Telegram Commerce and the Kairo template.',
      },
      {
        q: 'When will Ecom Link be released?',
        a: 'Ecom Link is currently in development. Contact Qubtic to join the early list and hear first when it launches on the Framer Marketplace.',
      },
      {
        q: 'How much will Ecom Link cost?',
        a: 'Full pricing and plan details will be published on the Framer Marketplace at launch.',
      },
      {
        q: 'Can I request specific features before launch?',
        a: 'Yes. Send your store setup and requirements through our contact page and they can directly influence the first release.',
      },
    ],
    finalCta: {
      title: 'Want early access to Ecom Link?',
      text: 'Tell us what your Framer store needs and be the first to know when Ecom Link goes live.',
    },
    price: 'Coming soon',
    priceNote: 'Pricing will be announced at launch.',
    facts: ['Framer plugin', 'In development'],
    keywords: ['Framer ecommerce plugin', 'Framer store', 'Ecom Link'],
  },
  {
    id: 'kairo-e-commerce',
    bestFor: [
      'Fashion, lifestyle and small brands',
      'Designers who want a store template to restyle',
      'Launching a shop on Framer quickly',
    ],
    name: 'Kairo E-Commerce',
    short: 'Minimal storefront template',
    platform: 'Framer',
    kind: 'Template',
    status: 'live',
    url: 'https://www.framer.com/marketplace/templates/kairo-e-commerce/',
    tagline: 'A bold, minimal Framer storefront for fashion, lifestyle and small brands.',
    summary:
      'Kairo is a Framer template for brands that sell online. It ships with Home, Shop, About and Contact pages, a shop with category and price filters, hover-ready product cards and responsive layouts for mobile, tablet and desktop. Colors and text styles are easy to change.',
    keyFeatures: [
      {
        icon: 'layout',
        title: 'Four ready-linked pages',
        text: 'Home, Shop, About and Contact pages already styled, linked and structured for a clean brand launch.',
      },
      {
        icon: 'sliders',
        title: 'Category & price filters',
        text: 'Help shoppers narrow your catalog effortlessly on the Shop page with clean category and price controls.',
      },
      {
        icon: 'sparkles',
        title: 'Hover-ready product cards',
        text: 'Minimal product cards that respond smoothly to pointer interactions while staying clear on touch devices.',
      },
      {
        icon: 'palette',
        title: 'Global style customization',
        text: 'Swap brand colors and typography styles across Framer without having to rebuild individual sections.',
      },
    ],
    library: {
      pill: 'Templates & storefront structure',
      title: 'Included pages, shop filters and responsive layouts',
      subtitle: 'Every core page and commerce component needed to launch a minimal Framer store is already wired up.',
      items: [
        { icon: 'home', name: 'Home Page', tag: 'Page Template', description: 'Bold, minimal storefront landing layout built to showcase hero drops and key collections.' },
        { icon: 'shopping-bag', name: 'Shop Page', tag: 'Page Template', description: 'Catalog grid featuring built-in category and price filters for effortless browsing.' },
        { icon: 'file-text', name: 'About Page', tag: 'Page Template', description: 'Editorial story layout crafted for fashion, lifestyle and independent consumer brands.' },
        { icon: 'message-circle', name: 'Contact Page', tag: 'Page Template', description: 'Clean inquiry and customer support page styled to match the rest of the storefront.' },
        { icon: 'sparkles', name: 'Hover Product Cards', tag: 'Component', description: 'Responsive product cards with smooth hover polish and legible mobile presentation.' },
        { icon: 'smartphone', name: 'Multi-Breakpoint Grid', tag: 'Layout System', description: 'Tuned spacing and typography across desktop, tablet and mobile screens.' },
      ],
      integrationsTitle: 'Built for',
      integrations: [
        'Framer Marketplace Remix',
        'Framer Global Color & Text Styles',
        'Mobile, Tablet & Desktop Breakpoints',
        'Telegram Commerce Line Compatible',
      ],
    },
    features: [
      { icon: 'filter', title: 'Shop page with filters', text: 'Category and price filters help shoppers narrow a catalog quickly.' },
      { icon: 'mouse-pointer-click', title: 'Product cards with hover effects', text: 'Clean cards that respond to the pointer and stay readable on touch screens.' },
      { icon: 'layout-template', title: 'Four ready pages', text: 'Home, Shop, About and Contact, already linked and styled.' },
      { icon: 'smartphone', title: 'Fully responsive', text: 'Layouts tuned for mobile, tablet and desktop.' },
      { icon: 'palette', title: 'Easy to restyle', text: 'Change colors and text styles in Framer without rebuilding sections.' },
      { icon: 'type', title: 'Bold, minimal type', text: 'Large typography that suits fashion and lifestyle catalogs.' },
    ],
    steps: [
      'Open the live preview and check the layout.',
      'Buy the template on the Framer Marketplace.',
      'Swap in your products, colors and text.',
      'Publish your store.',
    ],
    pricing: [
      {
        name: 'Single-Use License',
        badge: 'Official template',
        price: '$15',
        period: 'one-time on Framer',
        description: 'Complete Kairo E-Commerce Framer template under Framer community terms with all four pages and shop filters.',
        highlights: [
          'Home, Shop, About & Contact pages',
          'Shop page with category & price filters',
          'Hover-ready responsive product cards',
          'Desktop, tablet & mobile layouts',
          'Easy color & text style customization',
        ],
        ctaLabel: 'Get it on Framer Marketplace',
        featured: true,
      },
      {
        name: 'Custom Store Setup',
        badge: 'Studio',
        price: 'Custom',
        period: 'on request',
        description: 'Want Qubtic to tailor Kairo to your brand identity, import your catalog or add custom Framer pages?',
        highlights: [
          'Custom brand styling & layout adjustments',
          'Product catalog setup in Framer',
          'Optional Telegram Commerce integration',
          'Direct studio delivery',
        ],
        ctaLabel: 'Request custom setup',
        ctaHref: CONTACT('Kairo E-Commerce Custom'),
      },
    ],
    founderNote: {
      quote:
        'Independent fashion and lifestyle brands deserve a storefront with strong editorial typography-without spending weeks stripping down bloated multi-purpose themes.',
      author: 'Qubtic Studio',
      role: 'Designers of Kairo E-Commerce',
      visionTitle: 'Minimal storefronts that launch in an afternoon',
      visionText:
        'We crafted Kairo to stay out of the way of your product photography while giving shoppers fast filtering, crisp hover feedback and a calm, memorable brand impression.',
      pillars: [
        { title: 'Editorial presence', text: 'Bold typography paired with generous whitespace for product focus.' },
        { title: 'Friction-free filtering', text: 'Category and price filters help buyers find items in seconds.' },
        { title: 'Effortless restyling', text: 'Update global colors and text styles without touching layout structure.' },
      ],
    },
    productFaqs: [
      {
        q: 'What is Kairo E-Commerce?',
        a: 'Kairo E-Commerce is a bold, minimal Framer storefront template designed for fashion, lifestyle and small brands.',
      },
      {
        q: 'Which pages come with Kairo?',
        a: 'It includes four linked, responsive pages: Home, Shop (with category and price filters), About and Contact.',
      },
      {
        q: 'What does the $15 license cover?',
        a: 'The $15 purchase grants a single-use license under Framer community terms through the official Framer Marketplace.',
      },
      {
        q: 'Is Kairo easy to customize with my brand colors and fonts?',
        a: 'Yes. Colors and text styles are structured in Framer so you can restyle the entire storefront without rebuilding sections.',
      },
      {
        q: 'Can Qubtic customize Kairo or build a bespoke template for my brand?',
        a: 'Yes. Reach out through our contact page with your brief and we can adapt Kairo or build a custom Framer template.',
      },
    ],
    finalCta: {
      title: 'Launch a sharp minimal storefront with Kairo',
      text: 'Preview the live layout, remix the template in Framer and customize it with your brand in minutes.',
    },
    price: '$15',
    priceNote: 'Single-use license under Framer community terms.',
    facts: ['4 pages', 'Live preview', 'Single-use license'],
    keywords: ['Framer template', 'Framer ecommerce template', 'Minimal store template', 'Fashion store Framer'],
  },
  {
    id: 'spin-qube',
    bestFor: [
      'Stores growing an email list',
      'Wix sites running discount campaigns',
      'Seasonal promotions that need a playful hook',
    ],
    logo: '/logos/spin-qube.png',
    name: 'Spin Qube',
    short: 'Spin-to-win lead popup',
    platform: 'Wix',
    kind: 'App',
    status: 'live',
    url: 'https://www.wix.com/app-market/qubtic-spin-qube-1',
    tagline: 'A spin-to-win wheel that turns visitors into email leads.',
    summary:
      'Spin Qube adds a spin-the-wheel popup to your Wix site. Visitors spin, enter their email and win a prize such as a discount. You control the odds, the colors and the wording, and every spin and lead is tracked in a dashboard.',
    keyFeatures: [
      {
        icon: 'zap',
        title: 'Playful lead capture',
        text: 'Visitors enter an email before revealing their prize, saving every new lead straight to your dashboard.',
      },
      {
        icon: 'percent',
        title: 'Custom prize odds',
        text: 'Set exact win probabilities for every wheel segment so you stay in control of promotional margins.',
      },
      {
        icon: 'palette',
        title: 'Live brand preview',
        text: 'Style wheel colors and copy with instant live preview inside Wix-included on the Free plan.',
      },
      {
        icon: 'bar-chart',
        title: 'Smart triggers & coupons',
        text: 'Pro unlocks scroll, exit-intent and floating button triggers, unlimited segments and checkout coupons.',
      },
    ],
    library: {
      pill: 'Wheel engine, triggers & integrations',
      title: 'Triggers, prize controls and Wix store integrations',
      subtitle: 'Configure how the wheel looks, when it appears and which rewards winners receive at checkout.',
      items: [
        { icon: 'clock', name: 'Timed Delay Trigger', tag: 'Free Trigger', description: 'Show the spin wheel automatically after a visitor spends a set delay on your site.' },
        { icon: 'mouse-pointer-click', name: 'Exit-Intent & Scroll Triggers', tag: 'Pro Trigger', description: 'Capture leaving visitors or engaged scrollers at the highest-converting moment.' },
        { icon: 'zap', name: 'Floating Launcher Button', tag: 'Pro Trigger', description: 'Keep a subtle floating button on screen so shoppers can open the wheel anytime.' },
        { icon: 'percent', name: 'Prize & Probability Matrix', tag: 'Wheel Engine', description: 'Up to 3 segments on Free, or unlimited prize segments with custom odds on Pro.' },
        { icon: 'ticket', name: 'Wix Checkout Coupons', tag: 'Pro Integration', description: 'Deliver real discount codes winners can apply directly during Wix checkout.' },
        { icon: 'bar-chart', name: 'Spin & Lead Dashboard', tag: 'Analytics', description: 'Monitor total spins and captured emails together in one clean Wix dashboard.' },
      ],
      integrationsTitle: 'Built for Wix',
      integrations: [
        'Wix App Market',
        'Wix Editor Live Preview',
        'Wix Checkout Coupons (Pro)',
        'Lead & Spin Tracking Dashboard',
      ],
    },
    features: [
      { icon: 'users', title: 'Lead capture', text: 'Visitors enter an email before the reward is revealed, and each lead is saved in your dashboard.' },
      { icon: 'percent', title: 'Custom odds', text: 'Set the win probability of each prize so you decide what the wheel gives away.' },
      { icon: 'eye', title: 'Brand styling with live preview', text: 'Match your colors and wording and preview the wheel as you edit, even on the Free plan.' },
      { icon: 'ticket', title: 'Checkout coupons on Pro', text: 'Winners receive discount codes they can use at checkout.' },
      { icon: 'zap', title: 'Smart triggers on Pro', text: 'Show the wheel on scroll, on exit intent, or from a floating button. Free uses a timed delay.' },
      { icon: 'bar-chart', title: 'Spin and lead tracking', text: 'See how many people spun and how many left their email.' },
    ],
    steps: [
      'Install Spin Qube from the Wix App Market.',
      'Add prizes, set the odds and style the wheel.',
      'Choose when the popup appears.',
      'Publish and watch leads arrive in the dashboard.',
    ],
    pricing: [
      {
        name: 'Free',
        price: '$0',
        period: 'free forever',
        description: 'Start collecting email leads on Wix with custom styling and a live wheel preview.',
        highlights: [
          'Up to 3 prize segments',
          'Email lead capture & dashboard storage',
          'Timed delay popup trigger',
          'Full brand colors, copy & live preview',
        ],
        ctaLabel: 'Install Free on Wix',
      },
      {
        name: 'Pro',
        badge: 'Full triggers & coupons',
        price: 'See Wix',
        period: 'current pricing on Wix',
        description: 'Unlock unlimited wheel segments, advanced triggers and checkout discount coupons for growing stores.',
        highlights: [
          'Unlimited prize segments & custom odds',
          'Exit-intent, scroll & floating button triggers',
          'Wix checkout coupon rewards',
          'Full spin and lead tracking dashboard',
        ],
        ctaLabel: 'Get Pro on Wix App Market',
        featured: true,
      },
    ],
    founderNote: {
      quote:
        'Static "subscribe for 10% off" popups get dismissed on reflex. Turning that prompt into a fair, branded spin gives visitors a reason to engage-and gives store owners full control over the odds.',
      author: 'Qubtic Studio',
      role: 'Creators of Spin Qube',
      visionTitle: 'Higher opt-in rates without giving away your margin',
      visionText:
        'We built Spin Qube to feel seamless inside Wix: live visual editing, clear probability controls and native checkout coupon delivery so playful promotions translate directly into measurable sales.',
      pillars: [
        { title: 'Margin-safe odds', text: 'Weight every prize segment precisely so high discounts stay controlled.' },
        { title: 'Right-time triggers', text: 'Match popups to scroll depth or exit intent instead of interrupting early.' },
        { title: 'No-code Wix setup', text: 'Install, style with live preview and publish in minutes.' },
      ],
    },
    productFaqs: [
      {
        q: 'What is Spin Qube?',
        a: 'Spin Qube is a Wix app that adds an interactive spin-the-wheel popup to capture visitor email leads and award prizes such as discounts.',
      },
      {
        q: 'What is included in the Free plan vs Pro?',
        a: 'Free includes up to 3 segments, email capture, a timed delay trigger and live brand preview. Pro adds unlimited segments, scroll, exit-intent and floating button triggers, plus checkout coupons.',
      },
      {
        q: 'Can I control how often each prize is won?',
        a: 'Yes. You set the win probability for every prize segment on the wheel so you stay in full control of giveaways.',
      },
      {
        q: 'Do winners receive real Wix checkout discount codes?',
        a: 'Yes, on the Pro plan winners receive discount codes they can apply directly at checkout.',
      },
      {
        q: 'Where can I check current Pro pricing and install Spin Qube?',
        a: 'Visit Spin Qube’s official listing on the Wix App Market for current Pro pricing and one-click installation.',
      },
    ],
    finalCta: {
      title: 'Turn casual Wix visitors into email leads today',
      text: 'Install Spin Qube free from the Wix App Market, customize your prizes and start capturing leads.',
    },
    price: 'Free + Pro',
    priceNote: 'Free: up to 3 segments, email only, delay trigger. Pro adds unlimited segments, all triggers and checkout coupons. See Wix for current prices.',
    facts: ['Free plan', 'Live demo', 'Worldwide'],
    keywords: ['Wix spin to win', 'Wix lead capture', 'Wix popup app', 'Wix discount wheel', 'email popup Wix'],
  },
  {
    id: 'sales-popup',
    bestFor: [
      'Flash sales and seasonal offers',
      'Stores that want free shipping and coupon bars',
      'Wix sites that need scheduled banners',
    ],
    logo: '/logos/sales-popup.png',
    name: 'Sales Popup: Sale Banners',
    short: 'Countdowns, coupons and banners',
    platform: 'Wix',
    kind: 'App',
    status: 'live',
    url: 'https://www.wix.com/app-market/qubtic-sales-popup',
    tagline: 'Countdown timers, coupon popups and announcement bars for your Wix store.',
    summary:
      'Sales Popup helps you promote offers on a Wix site with countdown timer bars, one-click copy coupon popups, free shipping bars, scrolling announcement bars and floating promo cards. Pick from 14 presets, schedule the campaign and choose the pages it shows on.',
    keyFeatures: [
      {
        icon: 'layout',
        title: 'Six promo widget styles',
        text: 'Countdown bars, one-click copy coupon popups, free shipping bars, announcement bars and promo cards.',
      },
      {
        icon: 'sparkles',
        title: '14 ready-made presets',
        text: 'Start from polished designs and adjust colors, gradients, fonts, sizes and seasonal artwork.',
      },
      {
        icon: 'clock',
        title: 'Automated scheduling',
        text: 'Set exact start and end dates so flash sales and holiday offers go live and wrap up on time.',
      },
      {
        icon: 'bar-chart',
        title: 'Page targeting & analytics',
        text: 'Choose sticky bars, corner popups or editor placement per page and track views, clicks and devices.',
      },
    ],
    library: {
      pill: 'Widget library, presets & targeting',
      title: 'Six widget styles and 14 ready presets for Wix',
      subtitle: 'Pick a promotional format, start from a curated preset and target the exact pages where offers convert best.',
      items: [
        { icon: 'clock', name: 'Countdown Timer Bar', tag: 'Widget Style', description: 'Create clear urgency for flash drops and weekend deals (2 designs included on Free).' },
        { icon: 'ticket', name: 'Coupon Copy Popup', tag: 'Widget Style', description: 'One-click copy promo codes so shoppers apply discounts smoothly at checkout.' },
        { icon: 'truck', name: 'Free Shipping Bar', tag: 'Widget Style', description: 'Communicate free-shipping offers clearly across storefront and cart pages.' },
        { icon: 'megaphone', name: 'Announcement Bar', tag: 'Widget Style', description: 'Scrolling top or bottom bars for storewide news, restocks and shipping cutoffs.' },
        { icon: 'sparkles', name: 'Floating Promo Card', tag: 'Widget Style', description: 'Compact corner card that highlights featured offers without blocking page browsing.' },
        { icon: 'palette', name: '14 Brand & Seasonal Presets', tag: 'Presets', description: 'Ready-to-customize themes with editable gradients, fonts, sizing and artwork.' },
      ],
      integrationsTitle: 'Wix controls & tracking',
      integrations: [
        'Wix App Market',
        'Visual Live Preview Editor',
        'Sticky Bar, Corner Popup & Editor Placement',
        'Page-Level Targeting & Date Scheduling',
        'Cookie-Aware Views & Clicks Analytics',
      ],
    },
    features: [
      { icon: 'layout', title: 'Six widget styles', text: 'Countdown bar, coupon popup, free shipping bar, announcement bar, promo card and more.' },
      { icon: 'sparkles', title: '14 ready presets', text: 'Start from a design and adjust colors, gradients, fonts, sizes and seasonal artwork.' },
      { icon: 'eye', title: 'Visual editor with live preview', text: 'See every change before it goes on your site.' },
      { icon: 'calendar-clock', title: 'Scheduling', text: 'Set start and end dates so a flash sale ends on time.' },
      { icon: 'target', title: 'Page targeting', text: 'Show a widget on selected pages as a sticky bar, a corner popup, or placed in the editor.' },
      { icon: 'bar-chart', title: 'Views and clicks analytics', text: 'Track views, clicks and devices. Detailed analytics apply to visitors who accept cookies.' },
    ],
    steps: [
      'Install Sales Popup from the Wix App Market.',
      'Choose a widget style and preset.',
      'Set dates and the pages it appears on.',
      'Publish and track views and clicks.',
    ],
    pricing: [
      {
        name: 'Free',
        price: '$0',
        period: 'free forever',
        description: 'Add a countdown timer bar with live preview to promote time-sensitive offers on your Wix site.',
        highlights: [
          'Countdown timer widget',
          '2 built-in designs',
          'Visual editor with live preview',
          'Instant Wix App Market install',
        ],
        ctaLabel: 'Start Free on Wix',
      },
      {
        name: 'Starter',
        badge: 'All widgets & scheduling',
        price: '$2.99',
        period: 'per month',
        description: 'Unlock all 6 widget styles, 14 presets, one-click coupons, scheduling, page targeting and campaign analytics.',
        highlights: [
          'All 6 widget styles & 14 presets',
          'One-click copy coupon popups & shipping bars',
          'Start & end date campaign scheduling',
          'Page-level targeting & sticky/corner placement',
          'Views, clicks & device analytics',
        ],
        ctaLabel: 'Get Starter on Wix App Market',
        featured: true,
      },
    ],
    founderNote: {
      quote:
        'Running a weekend flash sale shouldn’t require installing three separate popup apps or manually swapping banners at midnight when an offer ends.',
      author: 'Qubtic Studio',
      role: 'Creators of Sales Popup',
      visionTitle: 'Every high-converting promo format in one calm editor',
      visionText:
        'We built Sales Popup so Wix merchants can schedule countdowns, coupon bars and announcements from one visual editor-with clean presets and privacy-respecting analytics included.',
      pillars: [
        { title: '6 formats, 1 app', text: 'Countdowns, coupons, shipping bars and promo cards under one roof.' },
        { title: 'Set-and-forget dates', text: 'Schedule campaigns ahead of time so launches and end times stay exact.' },
        { title: 'Privacy-aware metrics', text: 'Track views, clicks and devices while respecting visitor cookie consent.' },
      ],
    },
    productFaqs: [
      {
        q: 'What is Sales Popup: Sale Banners?',
        a: 'Sales Popup is a Wix app for running countdown timer bars, one-click copy coupon popups, free shipping bars, announcement bars and floating promo cards.',
      },
      {
        q: 'What is included in Free vs Starter ($2.99/mo)?',
        a: 'The Free plan includes a countdown timer with 2 designs. Starter at $2.99/month unlocks all 6 widget styles, 14 presets, coupons, scheduling, page targeting and analytics.',
      },
      {
        q: 'Can I schedule flash sales ahead of time?',
        a: 'Yes. On the Starter plan you can set exact start and end dates so campaigns publish and stop automatically.',
      },
      {
        q: 'Can I control which pages display a widget?',
        a: 'Yes. You can target selected pages and place widgets as a sticky bar, corner popup or directly inside the Wix editor.',
      },
      {
        q: 'How do analytics work with visitor cookie consent?',
        a: 'Sales Popup tracks views, clicks and devices, with detailed analytics applying to visitors who accept cookies.',
      },
    ],
    finalCta: {
      title: 'Launch sharper sales banners on your Wix store',
      text: 'Start free with a countdown timer or unlock all 6 promo widgets, 14 presets and scheduling for $2.99/mo.',
    },
    price: 'Free + $2.99/mo',
    priceNote: 'Free: countdown timer with 2 designs. Starter at $2.99 per month adds all widgets, coupons, analytics and scheduling.',
    facts: ['14 presets', '6 widget styles', 'Free plan'],
    keywords: ['Wix countdown timer', 'Wix announcement bar', 'Wix coupon popup', 'Wix sale banner', 'free shipping bar Wix'],
  },
];

export const faqs = [
  { q: 'What does Qubtic build?', a: 'Qubtic builds apps, plugins and templates for website platforms. Today that means Framer plugins and templates, and Wix apps. Shopify apps are planned.' },
  { q: 'Where do I get the products?', a: 'Each product is sold through its own marketplace: the Framer Marketplace for plugins and templates, and the Wix App Market for Wix apps. Every product page here links to its official listing.' },
  { q: 'Do I need a developer to use them?', a: 'No. The plugins and apps work inside the Framer and Wix editors, and you set them up visually. Telegram Commerce, for example, takes about two minutes once you have a Telegram bot.' },
  { q: 'Does Telegram Commerce process payments?', a: 'No. It sends each order to your Telegram chat. You confirm payment and delivery yourself, so there is no payment gateway or backend to manage.' },
  { q: 'Is there a free plan?', a: 'Spin Qube and Sales Popup both have free plans, and Telegram Commerce offers Pro plans on top of its core features. Frame Drop and Kairo are priced on the Framer Marketplace.' },
  { q: 'When will Shopify be supported?', a: 'Shopify is on the roadmap. Contact Qubtic if you want a Shopify app and we will factor your use case into the plan.' },
  { q: 'Can Qubtic build a custom app, plugin or template?', a: 'Yes. Qubtic builds custom apps, plugins and templates on request for Framer, Wix and, in future, Shopify. Send a short brief through the contact page.' },
  { q: 'What is Ecom Link?', a: 'Ecom Link is an upcoming Qubtic ecommerce plugin for Framer. It is not released yet. Contact Qubtic to hear first when it launches.' },
];
