/**
 * Blog posts. Add a post here and /blog, /blog/[slug], the sitemap and related-post lists pick it up.
 * PLACEHOLDER CONTENT: the guides below are starter drafts. Product facts come from data/products.ts;
 * dates and the "Qubtic team" byline are placeholders to replace before launch.
 */
export type Block =
  | { t: 'p'; text: string }
  | { t: 'h2'; text: string }
  | { t: 'ul'; items: string[] }
  | { t: 'ol'; items: string[] }
  | { t: 'note'; title: string; text: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: 'Wix growth' | 'Framer commerce' | 'Framer design' | 'Strategy';
  date: string; // ISO yyyy-mm-dd
  author: string;
  /** Product ids this post is about. The first one is shown in the sidebar and on the cover. */
  productIds: string[];
  /** Cover tint. Replace the generated cover with a real image later via `image`. */
  tone: 'forest' | 'emerald' | 'gold' | 'mint';
  image?: string;
  blocks: Block[];
};

export const posts: Post[] = [
  {
    slug: 'collect-more-emails-spin-to-win-wix',
    title: 'How to collect more emails on a Wix site with a spin-to-win wheel',
    excerpt: 'A spin-to-win popup gives visitors a reason to share an email. Here is how to set the prizes, the odds and the timing so it feels fun instead of pushy.',
    category: 'Wix growth',
    date: '2026-12-02',
    author: 'Qubtic team',
    productIds: ['spin-qube'],
    tone: 'emerald',
    blocks: [
      { t: 'p', text: 'Most visitors leave a store without buying and without leaving any way to reach them again. A spin-to-win wheel changes the trade: the visitor gives an email, and in return gets a chance at a reward they can see. Done well, it feels like a small game. Done badly, it feels like a wall.' },
      { t: 'h2', text: 'Why a wheel beats a plain signup box' },
      { t: 'p', text: 'A static "join our newsletter" form asks for something and offers nothing visible. A wheel shows the reward first, then asks for the email before revealing the result. That order is what makes people take part.' },
      { t: 'h2', text: 'Choose prizes you can afford' },
      { t: 'p', text: 'Every segment on the wheel is a promise. Spin Qube lets you set the win probability of each prize, so you decide how often the big discount appears. A practical split is a few small, frequent rewards and one rare larger one.' },
      { t: 'ul', items: ['Use two or three real discounts, not eight.', 'Keep a "better luck next time" segment only if it fits your brand, and never make it the only outcome.', 'Give the top prize a low probability and cap what it costs you.'] },
      { t: 'h2', text: 'Time the popup so it helps' },
      { t: 'p', text: 'On the Free plan the wheel appears after a timed delay. The Pro plan adds scroll triggers, exit intent and a floating button. Exit intent catches people who were about to leave anyway, and a floating button lets curious visitors open the wheel when they choose, which keeps it from interrupting shoppers.' },
      { t: 'h2', text: 'Match the wheel to your brand' },
      { t: 'p', text: 'Colors and wording are editable with a live preview, including on the Free plan. Use your own brand colors, write a short headline that says what the visitor can win, and keep the button text specific, such as "Spin for my discount".' },
      { t: 'note', title: 'Check what the wheel gives you back', text: 'Spin Qube tracks how many people spun and how many left an email. If spins are high and emails are low, shorten the form. If both are low, move the trigger.' },
      { t: 'h2', text: 'A simple launch plan' },
      { t: 'ol', items: ['Install Spin Qube from the Wix App Market.', 'Add two or three prizes and set the odds.', 'Style the wheel with your brand colors and write the headline.', 'Pick the trigger and publish.', 'Review spins and leads after a week and adjust the odds or timing.'] },
    ],
  },
  {
    slug: 'sale-banners-countdown-coupons-free-shipping',
    title: 'Sale banners that work: countdowns, coupons and free shipping bars',
    excerpt: 'Three small widgets do most of the work in a promotion. Learn when to use a countdown, a coupon popup or a free shipping bar, and how to schedule them.',
    category: 'Wix growth',
    date: '2026-11-18',
    author: 'Qubtic team',
    productIds: ['sales-popup'],
    tone: 'gold',
    blocks: [
      { t: 'p', text: 'A sale only works if shoppers notice it, understand it and know when it ends. Banners and popups carry that message across every page without redesigning your site. The trick is choosing the right widget for the job.' },
      { t: 'h2', text: 'Countdown bar: for sales with a real end' },
      { t: 'p', text: 'A countdown is honest urgency. Use it for flash sales and seasonal offers that really do finish at a set time. Sales Popup includes a countdown timer even on its Free plan, with two designs.' },
      { t: 'h2', text: 'Coupon popup: for a code people can use right now' },
      { t: 'p', text: 'A coupon popup shows a code with one-click copy, so shoppers do not have to type it. It suits welcome offers and promotions where the code is the whole message.' },
      { t: 'h2', text: 'Free shipping bar: for lifting basket size' },
      { t: 'p', text: 'A slim bar at the top that states your free shipping offer answers a question many shoppers have before they reach checkout. Keep the wording short and put the condition in the first line.' },
      { t: 'h2', text: 'Schedule everything' },
      { t: 'p', text: 'Set start and end dates when you build the campaign so a banner never outlives its offer. Starting and ending on time matters more than the design.' },
      { t: 'ul', items: ['Pick a preset and adjust colors, fonts and sizes to match your site.', 'Choose the pages where the widget should appear.', 'Use a sticky bar for site-wide messages and a corner popup for a single offer.'] },
      { t: 'note', title: 'Measure it', text: 'Sales Popup shows views, clicks and device types. Detailed analytics apply to visitors who accept cookies, so treat the numbers as a trend, not an exact count.' },
    ],
  },
  {
    slug: 'sell-from-framer-without-a-backend-telegram',
    title: 'Sell from a Framer site without a backend: orders straight to Telegram',
    excerpt: 'If you sell a short catalog and already talk to customers on Telegram, you may not need a payment gateway. Here is how the order flow works and when it fits.',
    category: 'Framer commerce',
    date: '2026-11-04',
    author: 'Qubtic team',
    productIds: ['telegram-commerce'],
    tone: 'forest',
    blocks: [
      { t: 'p', text: 'Not every shop needs a full ecommerce backend. If you sell a handful of products and confirm orders in a chat, a simpler flow can be faster to launch and easier to run. Telegram Commerce is built for that case.' },
      { t: 'h2', text: 'How the flow works' },
      { t: 'p', text: 'Your products live in a Framer CMS collection. Customers add items to a cart and fill in a checkout form with an email, phone number or Telegram username. When they submit, a message arrives in your Telegram chat with the items, quantities, subtotal, contact details and the page the order came from.' },
      { t: 'note', title: 'No payment processing', text: 'Telegram Commerce does not take payments. You confirm payment and delivery with the customer yourself. That is the point: there is no gateway or backend to manage.' },
      { t: 'h2', text: 'Who it suits' },
      { t: 'ul', items: ['Small shops that already chat with customers on Telegram.', 'Creators selling a short catalog.', 'Anyone who wants to test demand before building a full store.'] },
      { t: 'h2', text: 'Get set up in a few steps' },
      { t: 'ol', items: ['Create a bot with BotFather in Telegram.', 'Paste the bot token and your chat ID into the plugin.', 'Import products from a CSV or XLSX file, or use your CMS collections.', 'Place the components, bind them to CMS fields and publish.'] },
      { t: 'p', text: 'The plugin ships seven components: Product Grid, Product Card, Product Details, Shopping Cart, Order Button, Stock Badge and Contact Bubble. You style them on the canvas with the Framer properties panel.' },
      { t: 'h2', text: 'When to choose something else' },
      { t: 'p', text: 'If you need card payments at checkout, automatic inventory sync across channels or tax handling, a full ecommerce platform is the better fit. Telegram Commerce is for conversations, not for checkout automation.' },
    ],
  },
  {
    slug: 'launch-framer-page-faster-frame-drop-checklist',
    title: 'A checklist to launch a Framer page faster with ready-made sections',
    excerpt: 'Speed comes from a repeatable order of work. This checklist covers sections, brand settings, previews and the checks to run before you publish.',
    category: 'Framer design',
    date: '2026-10-21',
    author: 'Qubtic team',
    productIds: ['frame-drop'],
    tone: 'mint',
    blocks: [
      { t: 'p', text: 'Building every page from a blank canvas is slow, and it makes consistency hard when you ship many sites. A good section library and a fixed order of work fix both. This checklist follows the flow Frame Drop is designed around.' },
      { t: 'h2', text: '1. Start from a page recipe' },
      { t: 'p', text: 'Pick the page type first. Frame Drop includes recipes such as Studio Homepage, Creative Portfolio and Product Launch, each a curated order of sections. You can then reorder or swap anything.' },
      { t: 'h2', text: '2. Set brand tokens once' },
      { t: 'p', text: 'Define colors, typography, surface styles and corner radius in one place and apply them to every section. If your Framer project already has text styles and color variables, import them and map them to the plugin components.' },
      { t: 'h2', text: '3. Preview three breakpoints' },
      { t: 'p', text: 'Check mobile at 375px, tablet at 768px and desktop at 1200px without leaving the plugin. Fix spacing problems while the structure is still easy to change.' },
      { t: 'h2', text: '4. Run the pre-publish checks' },
      { t: 'ul', items: ['Low-contrast text.', 'Missing content and placeholder text.', 'Broken links.', 'Basic accessibility issues.'] },
      { t: 'h2', text: '5. Hand it off' },
      { t: 'p', text: 'Export a Markdown report with the page composition, brand settings, check results and a launch checklist, so a client or teammate can see exactly what was built.' },
      { t: 'note', title: 'Images', text: 'Add Unsplash presets by theme, or use your own images from HTTPS URLs. Replace placeholder photos before you publish.' },
    ],
  },
  {
    slug: 'choosing-a-framer-ecommerce-template',
    title: 'Choosing a Framer ecommerce template: what to look for in a store layout',
    excerpt: 'A good store template saves weeks, but only if the structure fits your catalog. Here is what to check before you buy: pages, filters, product cards and responsiveness.',
    category: 'Framer commerce',
    date: '2026-10-07',
    author: 'Qubtic team',
    productIds: ['kairo-e-commerce'],
    tone: 'forest',
    blocks: [
      { t: 'p', text: 'A template is a bundle of decisions someone else already made. The right one matches how your customers browse. The wrong one fights your catalog on every page.' },
      { t: 'h2', text: 'Check the page set' },
      { t: 'p', text: 'At minimum a store needs Home, Shop, About and Contact. Kairo ships with exactly those four, already linked and styled, so you can swap in your content instead of wiring navigation.' },
      { t: 'h2', text: 'Test the shop page filters' },
      { t: 'p', text: 'Category and price filters help shoppers narrow a catalog quickly. Open the live preview, use the filters on a phone, and check that nothing jumps or hides behind a menu.' },
      { t: 'h2', text: 'Look closely at product cards' },
      { t: 'ul', items: ['Do they stay readable on touch screens, where there is no hover?', 'Is the price clear at a glance?', 'Can you add a second image or a badge without breaking the layout?'] },
      { t: 'h2', text: 'Confirm it is responsive' },
      { t: 'p', text: 'Layouts should be tuned for mobile, tablet and desktop. Resize the preview and watch for text that wraps badly or images that crop in odd places.' },
      { t: 'h2', text: 'Make sure it is easy to restyle' },
      { t: 'p', text: 'You will change colors and text styles. A good template lets you do that in Framer without rebuilding sections. Kairo uses bold, minimal type that suits fashion and lifestyle catalogs and restyles from the Framer panels.' },
      { t: 'note', title: 'Selling from the template', text: 'A template gives you the storefront design. For checkout you still need a way to take orders, such as a plugin that sends them to your chat or an ecommerce service you connect yourself.' },
    ],
  },
  {
    slug: 'framer-or-wix-for-a-small-online-store',
    title: 'Framer or Wix for a small online store: which should you pick?',
    excerpt: 'Both can run a small shop. The better choice depends on how much design control you want and which tools you need around the store. A balanced way to decide.',
    category: 'Strategy',
    date: '2026-09-23',
    author: 'Qubtic team',
    productIds: ['kairo-e-commerce', 'spin-qube'],
    tone: 'emerald',
    blocks: [
      { t: 'p', text: 'We build for both platforms, so we see the trade-offs from each side. This is not a ranking. It is a way to match a platform to the way you work.' },
      { t: 'h2', text: 'Choose Framer when design control comes first' },
      { t: 'p', text: 'Framer is a visual design tool that publishes sites. It suits designers and brands who want precise layouts, motion and typography, and who sell a short or curated catalog. Templates such as Kairo and plugins such as Frame Drop and Telegram Commerce speed up the common parts.' },
      { t: 'h2', text: 'Choose Wix when you want business tools built in' },
      { t: 'p', text: 'Wix offers an app market and business features around the site. It suits owners who want to add features through apps, such as lead capture with Spin Qube or promotions with Sales Popup, without leaving the editor.' },
      { t: 'h2', text: 'Questions to ask yourself' },
      { t: 'ul', items: ['How many products will you sell, and how often will they change?', 'Do you need card payments at checkout, or can you confirm orders by chat?', 'Who will edit the site day to day: a designer or the shop owner?', 'Which marketing tools do you need, such as popups, banners and email capture?'] },
      { t: 'note', title: 'You can start small', text: 'A short catalog does not need the heaviest setup. Launch with the simplest flow that takes real orders, then move up when the shop outgrows it.' },
      { t: 'p', text: 'If you are not sure, tell us what you sell and how you want to take orders. We build custom apps, plugins and templates for both platforms.' },
    ],
  },
];

export const categories = ['All', ...Array.from(new Set(posts.map((p) => p.category)))];
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const postPath = (p: Post) => `/blog/${p.slug}`;

export function readMinutes(p: Post) {
  const words = p.blocks.map((b) => ('text' in b ? b.text : 'items' in b ? b.items.join(' ') : '') + ('title' in b ? ' ' + b.title : '')).join(' ').split(/\s+/).length;
  return Math.max(2, Math.round(words / 200));
}
export function formatDate(iso: string) {
  return new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}
export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
