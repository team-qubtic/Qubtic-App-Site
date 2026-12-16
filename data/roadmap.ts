import { products, type Product } from './products';

/**
 * Roadmap. One entry per product id; the /roadmap pages are built from this file.
 * "shipped" items restate what the product already does (from data/products.ts).
 * PLACEHOLDER: every "building", "planned" and "exploring" item below is a draft idea, not a commitment.
 * Replace them with your real plans before publishing.
 */
export type Status = 'shipped' | 'building' | 'planned' | 'exploring';

export type RoadmapItem = { title: string; text: string; status: Status; when: string };

export const statusMeta: Record<Status, { label: string; note: string }> = {
  shipped: { label: 'Shipped', note: 'Available now' },
  building: { label: 'In progress', note: 'Being built' },
  planned: { label: 'Planned', note: 'Next in line' },
  exploring: { label: 'Exploring', note: 'Under consideration' },
};
export const statusOrder: Status[] = ['building', 'planned', 'exploring', 'shipped'];

export const roadmap: Record<string, RoadmapItem[]> = {
  'frame-drop': [
    { title: '30+ responsive sections', text: 'Heroes, navigation, pricing, footers and more, ready to drop on the canvas.', status: 'shipped', when: 'Live' },
    { title: 'Page recipes', text: 'One-click section orders such as Studio Homepage and Product Launch.', status: 'shipped', when: 'Live' },
    { title: 'Pre-publish quality checks', text: 'Contrast, content, links and accessibility checks before you go live.', status: 'shipped', when: 'Live' },
    { title: 'Team handoff report', text: 'Markdown export with page composition, brand settings and a launch checklist.', status: 'shipped', when: 'Live' },
    { title: 'More section families', text: 'New section styles for blogs, case studies and event pages.', status: 'building', when: 'Q1 2027' },
    { title: 'More page recipes', text: 'Extra starting points for agencies, SaaS and local businesses.', status: 'planned', when: 'Q2 2027' },
    { title: 'Shareable brand presets', text: 'Save a brand token set and reuse it across projects.', status: 'exploring', when: 'Later' },
  ],
  'telegram-commerce': [
    { title: 'Seven store components', text: 'Product Grid, Card, Details, Cart, Order Button, Stock Badge and Contact Bubble.', status: 'shipped', when: 'Live' },
    { title: 'Rich Telegram order messages', text: 'Items, quantities, subtotal, buyer contact details and the source page.', status: 'shipped', when: 'Live' },
    { title: 'CSV and XLSX import', text: 'Build a CMS collection from a spreadsheet, including WooCommerce exports.', status: 'shipped', when: 'Live' },
    { title: 'Price and stock editing', text: 'Edit prices and stock per product with overwrite protection.', status: 'shipped', when: 'Live' },
    { title: 'Order notes and variants', text: 'Let buyers add notes and choose sizes or colors before they order.', status: 'building', when: 'Q1 2027' },
    { title: 'Multiple chats', text: 'Route different product groups to different Telegram chats.', status: 'planned', when: 'Q2 2027' },
    { title: 'More languages for checkout text', text: 'Translate cart and form labels.', status: 'exploring', when: 'Later' },
  ],
  'ecom-link': [
    { title: 'First public release', text: 'Ecommerce plugin for Framer stores, listed on the Framer Marketplace.', status: 'building', when: 'Q1 2027' },
    { title: 'Early access list', text: 'Collect store setups from interested owners and shape the first release around them.', status: 'building', when: 'Open now' },
    { title: 'Launch pricing', text: 'Publish plans and pricing alongside the release.', status: 'planned', when: 'At launch' },
    { title: 'Template pairing with Kairo', text: 'Guides for using the plugin with the Kairo storefront template.', status: 'exploring', when: 'Later' },
  ],
  'kairo-e-commerce': [
    { title: 'Home, Shop, About and Contact pages', text: 'Four ready pages, already linked and styled.', status: 'shipped', when: 'Live' },
    { title: 'Shop filters and product cards', text: 'Category and price filters with hover-ready cards.', status: 'shipped', when: 'Live' },
    { title: 'Responsive layouts', text: 'Tuned for mobile, tablet and desktop.', status: 'shipped', when: 'Live' },
    { title: 'Journal and lookbook pages', text: 'Extra pages for editorial content and seasonal collections.', status: 'planned', when: 'Q2 2027' },
    { title: 'Dark theme variant', text: 'An alternate color set you can switch to in Framer.', status: 'exploring', when: 'Later' },
  ],
  'spin-qube': [
    { title: 'Spin-to-win wheel with email capture', text: 'Visitors enter an email before the prize is revealed.', status: 'shipped', when: 'Live' },
    { title: 'Custom odds and live preview', text: 'Set the win probability of each prize and preview as you edit.', status: 'shipped', when: 'Live' },
    { title: 'Pro triggers and checkout coupons', text: 'Scroll, exit intent and floating button triggers, plus checkout discount codes.', status: 'shipped', when: 'Live' },
    { title: 'Spin and lead tracking', text: 'See spins and leads in the dashboard.', status: 'shipped', when: 'Live' },
    { title: 'More wheel themes', text: 'Seasonal and holiday designs ready to apply.', status: 'building', when: 'Q1 2027' },
    { title: 'Export leads', text: 'Download collected emails as a file.', status: 'planned', when: 'Q2 2027' },
    { title: 'Scratch card game', text: 'A second game type alongside the wheel.', status: 'exploring', when: 'Later' },
  ],
  'sales-popup': [
    { title: 'Six widget styles and 14 presets', text: 'Countdown, coupon, free shipping, announcement and promo card widgets.', status: 'shipped', when: 'Live' },
    { title: 'Scheduling and page targeting', text: 'Start and end dates, and the pages where a widget shows.', status: 'shipped', when: 'Live' },
    { title: 'Views and clicks analytics', text: 'Track views, clicks and devices.', status: 'shipped', when: 'Live' },
    { title: 'More seasonal presets', text: 'New designs for holidays and sale events.', status: 'building', when: 'Q1 2027' },
    { title: 'Recurring campaigns', text: 'Repeat a campaign on a weekly or monthly schedule.', status: 'planned', when: 'Q2 2027' },
    { title: 'Visitor-based targeting', text: 'Show different widgets to new and returning visitors.', status: 'exploring', when: 'Later' },
  ],
};

export const getRoadmap = (id: string) => roadmap[id] ?? [];
export const roadmapPath = (p: Product) => `/roadmap/${p.id}`;

export function progress(id: string) {
  const items = getRoadmap(id);
  const done = items.filter((i) => i.status === 'shipped').length;
  return { done, total: items.length, pct: items.length ? Math.round((done / items.length) * 100) : 0 };
}
export const allItems = () => products.flatMap((p) => getRoadmap(p.id).map((i) => ({ ...i, product: p })));
