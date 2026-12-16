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
  /** Real media. When set, it replaces the animated illustration on product pages. */
  /** Who it suits. Shown on the product page. */
  bestFor?: string[];
  media?: { image?: string; video?: string };
  tagline: string;
  summary: string;
  features: { title: string; text: string }[];
  steps: string[];
  price: string;
  priceNote: string;
  facts: string[];
  keywords: string[];
};

export const products: Product[] = [
  {
    id: 'frame-drop',
    bestFor: ['Designers and agencies building many Framer sites', 'Freelancers who need consistent, accessible pages fast', 'Teams that hand pages to clients and need a report'],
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
    features: [
      { title: '30+ responsive sections', text: 'Heroes, navigation, pricing, footers and more, dropped straight onto the Framer canvas.' },
      { title: 'One-click page recipes', text: 'Start from a curated section order such as Studio Homepage, Creative Portfolio or Product Launch.' },
      { title: 'Central brand tokens', text: 'Set colors, typography, surface styles and corner radius once and apply them to every section.' },
      { title: 'Framer token sync', text: 'Import your project text styles and color variables and map them to the plugin components.' },
      { title: 'Live breakpoint preview', text: 'Switch between 375px mobile, 768px tablet and 1200px desktop without leaving the plugin.' },
      { title: 'Pre-publish quality checks', text: 'Find low-contrast text, missing content, broken links and accessibility issues before you go live.' },
      { title: 'Team handoff report', text: 'Export a Markdown document with page composition, brand settings, check results and a launch checklist.' },
      { title: 'Image library', text: 'Add Unsplash presets by theme, or use your own images from HTTPS URLs.' },
    ],
    steps: ['Open Frame Drop inside Framer.', 'Drop sections or start from a page recipe.', 'Set brand tokens or sync them from your project.', 'Run the quality checks, publish, and export the handoff report.'],
    price: 'See Framer',
    priceNote: 'Pricing is shown on the Framer Marketplace listing.',
    facts: ['30+ sections', '3 breakpoints', 'Light and dark UI'],
    keywords: ['Framer plugin', 'Framer sections', 'Framer page builder', 'Framer design system', 'Framer accessibility check'],
  },
  {
    id: 'telegram-commerce',
    bestFor: ['Small shops that already chat with customers on Telegram', 'Creators selling a short catalog', 'Anyone who wants a store without a backend or gateway'],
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
    features: [
      { title: 'Seven ready-made components', text: 'Product Grid, Product Card, Product Details, Shopping Cart, Order Button, Stock Badge and Contact Bubble.' },
      { title: 'Style on the canvas', text: 'Bind components to CMS fields, then change colors, type, spacing, radius and light or dark themes in the Framer properties panel.' },
      { title: 'Smart shopping cart', text: 'A floating bag shows a live item count, opens a dropdown of items and a checkout form for email, phone or Telegram username.' },
      { title: 'Rich order messages', text: 'Each Telegram message lists items, quantities, subtotal, buyer contact details and the source page.' },
      { title: 'CSV and XLSX import', text: 'Upload a file and the plugin builds the CMS collection, adds a field per column and imports each row as a product. WooCommerce exports work too.' },
      { title: 'Price and stock editing', text: 'Edit prices and stock per product, with protection against overwriting newer Framer edits.' },
      { title: 'Pagination and grid control', text: 'Nine products per page by default, adjustable, with 2 to 6 columns.' },
      { title: 'Private by design', text: 'Published storefronts never expose your account or bot token.' },
    ],
    steps: ['Create a bot with BotFather in Telegram.', 'Paste the bot token and your chat ID into the plugin.', 'Import products from CSV or XLSX, or use your CMS collections.', 'Place the components, bind them to CMS fields and publish.'],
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
    features: [
      { title: 'Built for Framer stores', text: 'Designed to work inside Framer, next to the CMS and components you already use.' },
      { title: 'Part of the Qubtic commerce line', text: 'Sits alongside Telegram Commerce and the Kairo template.' },
      { title: 'Shaped by early requests', text: 'Send your use case and it can influence what ships first.' },
    ],
    steps: ['Join the early list by contacting Qubtic.', 'Share the store setup you want to run.', 'Get notified when the plugin reaches the Framer Marketplace.'],
    price: 'Coming soon',
    priceNote: 'Pricing will be announced at launch.',
    facts: ['Framer plugin', 'In development'],
    keywords: ['Framer ecommerce plugin', 'Framer store', 'Ecom Link'],
  },
  {
    id: 'kairo-e-commerce',
    bestFor: ['Fashion, lifestyle and small brands', 'Designers who want a store template to restyle', 'Launching a shop on Framer quickly'],
    name: 'Kairo E-Commerce',
    short: 'Minimal storefront template',
    platform: 'Framer',
    kind: 'Template',
    status: 'live',
    url: 'https://www.framer.com/marketplace/templates/kairo-e-commerce/',
    tagline: 'A bold, minimal Framer storefront for fashion, lifestyle and small brands.',
    summary:
      'Kairo is a Framer template for brands that sell online. It ships with Home, Shop, About and Contact pages, a shop with category and price filters, hover-ready product cards and responsive layouts for mobile, tablet and desktop. Colors and text styles are easy to change.',
    features: [
      { title: 'Shop page with filters', text: 'Category and price filters help shoppers narrow a catalog quickly.' },
      { title: 'Product cards with hover effects', text: 'Clean cards that respond to the pointer and stay readable on touch screens.' },
      { title: 'Four ready pages', text: 'Home, Shop, About and Contact, already linked and styled.' },
      { title: 'Fully responsive', text: 'Layouts tuned for mobile, tablet and desktop.' },
      { title: 'Easy to restyle', text: 'Change colors and text styles in Framer without rebuilding sections.' },
      { title: 'Bold, minimal type', text: 'Large typography that suits fashion and lifestyle catalogs.' },
    ],
    steps: ['Open the live preview and check the layout.', 'Buy the template on the Framer Marketplace.', 'Swap in your products, colors and text.', 'Publish your store.'],
    price: '$15',
    priceNote: 'Single-use license under Framer community terms.',
    facts: ['4 pages', 'Live preview', 'Single-use license'],
    keywords: ['Framer template', 'Framer ecommerce template', 'Minimal store template', 'Fashion store Framer'],
  },
  {
    id: 'spin-qube',
    bestFor: ['Stores growing an email list', 'Wix sites running discount campaigns', 'Seasonal promotions that need a playful hook'],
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
    features: [
      { title: 'Lead capture', text: 'Visitors enter an email before the reward is revealed, and each lead is saved in your dashboard.' },
      { title: 'Custom odds', text: 'Set the win probability of each prize so you decide what the wheel gives away.' },
      { title: 'Brand styling with live preview', text: 'Match your colors and wording and preview the wheel as you edit, even on the Free plan.' },
      { title: 'Checkout coupons on Pro', text: 'Winners receive discount codes they can use at checkout.' },
      { title: 'Smart triggers on Pro', text: 'Show the wheel on scroll, on exit intent, or from a floating button. Free uses a timed delay.' },
      { title: 'Spin and lead tracking', text: 'See how many people spun and how many left their email.' },
    ],
    steps: ['Install Spin Qube from the Wix App Market.', 'Add prizes, set the odds and style the wheel.', 'Choose when the popup appears.', 'Publish and watch leads arrive in the dashboard.'],
    price: 'Free + Pro',
    priceNote: 'Free: up to 3 segments, email only, delay trigger. Pro adds unlimited segments, all triggers and checkout coupons. See Wix for current prices.',
    facts: ['Free plan', 'Live demo', 'Worldwide'],
    keywords: ['Wix spin to win', 'Wix lead capture', 'Wix popup app', 'Wix discount wheel', 'email popup Wix'],
  },
  {
    id: 'sales-popup',
    bestFor: ['Flash sales and seasonal offers', 'Stores that want free shipping and coupon bars', 'Wix sites that need scheduled banners'],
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
    features: [
      { title: 'Six widget styles', text: 'Countdown bar, coupon popup, free shipping bar, announcement bar, promo card and more.' },
      { title: '14 ready presets', text: 'Start from a design and adjust colors, gradients, fonts, sizes and seasonal artwork.' },
      { title: 'Visual editor with live preview', text: 'See every change before it goes on your site.' },
      { title: 'Scheduling', text: 'Set start and end dates so a flash sale ends on time.' },
      { title: 'Page targeting', text: 'Show a widget on selected pages as a sticky bar, a corner popup, or placed in the editor.' },
      { title: 'Views and clicks analytics', text: 'Track views, clicks and devices. Detailed analytics apply to visitors who accept cookies.' },
    ],
    steps: ['Install Sales Popup from the Wix App Market.', 'Choose a widget style and preset.', 'Set dates and the pages it appears on.', 'Publish and track views and clicks.'],
    price: 'Free + $2.99/mo',
    priceNote: 'Free: countdown timer with 2 designs. Starter at $2.99 per month adds all widgets, coupons, analytics and scheduling.',
    facts: ['14 presets', '6 widget styles', 'Free plan'],
    keywords: ['Wix countdown timer', 'Wix announcement bar', 'Wix coupon popup', 'Wix sale banner', 'free shipping bar Wix'],
  },
];

function CONTACT(name: string) {
  return `https://qubtic.tech/contact?topic=${encodeURIComponent(name)}`;
}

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
