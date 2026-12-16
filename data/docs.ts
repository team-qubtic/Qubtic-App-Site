import { products, type Product } from './products';

export type DocBlock =
  | { t: 'p'; text: string }
  | { t: 'ul'; items: string[] }
  | { t: 'ol'; items: string[] }
  | { t: 'note'; title: string; text: string }
  | { t: 'specs'; rows: { label: string; value: string }[] };

export type DocSection = {
  id: string;
  title: string;
  blocks: DocBlock[];
};

export type DocPage = {
  slug: string;
  productId: string;
  title: string;
  summary: string;
  readTime: number;
  sections: DocSection[];
};

export const docs: DocPage[] = [
  {
    slug: 'frame-drop',
    productId: 'frame-drop',
    title: 'Frame Drop Documentation',
    summary:
      'Install Frame Drop in Framer, insert responsive sections or one-click page recipes, sync your brand tokens, preview breakpoints and export launch handoff reports.',
    readTime: 4,
    sections: [
      {
        id: 'overview',
        title: 'Overview & requirements',
        blocks: [
          {
            t: 'p',
            text: 'Frame Drop runs directly inside the Framer editor as a marketplace plugin. It gives designers 30+ responsive sections, one-click page recipes, centralized brand tokens, live breakpoint previews and pre-publish quality checks.',
          },
          {
            t: 'specs',
            rows: [
              { label: 'Platform', value: 'Framer (Plugin)' },
              { label: 'Section library', value: '30+ responsive sections' },
              { label: 'Preview breakpoints', value: '375px mobile, 768px tablet, 1200px desktop' },
              { label: 'Theme modes', value: 'Light and dark plugin UI' },
            ],
          },
        ],
      },
      {
        id: 'installation',
        title: 'Installation & first launch',
        blocks: [
          {
            t: 'ol',
            items: [
              'Open Frame Drop on the Framer Marketplace and install it to your workspace.',
              'Open any Framer project and launch Frame Drop from the Plugins menu inside the canvas.',
              'Choose whether to drop individual sections or start from a full page recipe.',
            ],
          },
          {
            t: 'note',
            title: 'No coding required',
            text: 'Every section drops straight onto your Framer canvas as native editable layers that respond to your project styles.',
          },
        ],
      },
      {
        id: 'sections-and-recipes',
        title: 'Sections & one-click page recipes',
        blocks: [
          {
            t: 'p',
            text: 'Use individual sections-including heroes, navigation bars, pricing blocks, feature grids and footers-or start faster with a curated page recipe that inserts a complete section sequence in one click.',
          },
          {
            t: 'ul',
            items: [
              'Studio Homepage: hero, highlights, capabilities and closing CTA structured for agencies and service studios.',
              'Creative Portfolio: visual-first flow designed to present projects and case studies cleanly.',
              'Product Launch: structured narrative covering headline, features, pricing and launch CTA.',
            ],
          },
        ],
      },
      {
        id: 'brand-tokens',
        title: 'Brand tokens & Framer token sync',
        blocks: [
          {
            t: 'p',
            text: 'Configure your colors, typography, surface styles and corner radius centrally inside Frame Drop so every dropped section matches your visual identity automatically.',
          },
          {
            t: 'ol',
            items: [
              'Open the Brand Tokens panel inside Frame Drop.',
              'Import existing text styles and color variables directly from your active Framer project.',
              'Map your imported tokens to the plugin components before inserting sections onto the canvas.',
            ],
          },
        ],
      },
      {
        id: 'images-and-previews',
        title: 'Image library & breakpoint preview',
        blocks: [
          {
            t: 'p',
            text: 'Populate media slots using built-in Unsplash presets organized by theme, or paste your own image assets from HTTPS URLs.',
          },
          {
            t: 'p',
            text: 'Before finalizing your layout, switch between the 375px mobile, 768px tablet and 1200px desktop previews inside the plugin to inspect spacing and hierarchy.',
          },
        ],
      },
      {
        id: 'quality-checks-handoff',
        title: 'Pre-publish quality checks & handoff report',
        blocks: [
          {
            t: 'p',
            text: 'Run Frame Drop’s pre-publish checks to catch low-contrast text, missing content, broken links and accessibility gaps before pushing your site live.',
          },
          {
            t: 'p',
            text: 'Once checks pass, export a structured Markdown handoff report containing your page composition, brand token settings, quality check results and a launch checklist for clients or teammates.',
          },
        ],
      },
    ],
  },
  {
    slug: 'telegram-commerce',
    productId: 'telegram-commerce',
    title: 'Telegram Commerce Documentation',
    summary:
      'Connect a Telegram bot via BotFather, import or bind Framer CMS products, style the seven storefront components on your canvas and receive structured orders in Telegram.',
    readTime: 5,
    sections: [
      {
        id: 'overview',
        title: 'How Telegram Commerce works',
        blocks: [
          {
            t: 'p',
            text: 'Telegram Commerce turns a Framer CMS collection into a lightweight storefront. Customers browse products, add items to a floating shopping cart and submit a checkout form-and every order arrives directly in your Telegram chat.',
          },
          {
            t: 'specs',
            rows: [
              { label: 'Platform', value: 'Framer (Plugin)' },
              { label: 'Included components', value: '7 drag-and-drop storefront components' },
              { label: 'Setup time', value: 'About 2 minutes after BotFather setup' },
              { label: 'Backend / gateway', value: 'None required (you confirm payment & delivery)' },
            ],
          },
        ],
      },
      {
        id: 'botfather-setup',
        title: 'Step 1: Create your Telegram bot & chat ID',
        blocks: [
          {
            t: 'ol',
            items: [
              'Open Telegram and start a conversation with @BotFather.',
              'Run /newbot, follow the prompts to name your bot and copy the generated bot token.',
              'Start a chat with your new bot (or add it to your orders group) and note your target chat ID.',
              'Open Telegram Commerce in Framer and paste your bot token and chat ID into the setup panel.',
            ],
          },
          {
            t: 'note',
            title: 'Private by design',
            text: 'Published Framer storefronts never expose your Telegram account or bot token in client-side code.',
          },
        ],
      },
      {
        id: 'catalog-import',
        title: 'Step 2: Import CSV / XLSX or bind Framer CMS',
        blocks: [
          {
            t: 'p',
            text: 'You can connect an existing Framer CMS product collection or upload a spreadsheet directly inside the plugin.',
          },
          {
            t: 'ul',
            items: [
              'Upload a CSV or XLSX file (including standard WooCommerce product exports).',
              'Telegram Commerce automatically builds the CMS collection, creates a field per column and imports each row as a product.',
              'Edit product prices and stock levels inside the plugin with built-in protection against overwriting newer Framer edits.',
            ],
          },
        ],
      },
      {
        id: 'components',
        title: 'Step 3: Place & style the 7 components',
        blocks: [
          {
            t: 'p',
            text: 'Drag the included storefront components onto your Framer canvas, bind them to your CMS fields and customize colors, typography, spacing, corner radius and light or dark themes in the Framer properties panel.',
          },
          {
            t: 'ul',
            items: [
              'Product Grid & Product Card: displays 2 to 6 columns with configurable pagination (9 products per page by default).',
              'Product Details: full CMS-bound item layout for individual product pages.',
              'Shopping Cart: floating bag showing live item count, item breakdown dropdown and checkout fields (email, phone or Telegram username).',
              'Order Button & Stock Badge: add-to-cart action paired with live stock status.',
              'Contact Bubble: quick customer message shortcut placed directly on storefront pages.',
            ],
          },
        ],
      },
      {
        id: 'order-messages',
        title: 'Order messages & fulfillment',
        blocks: [
          {
            t: 'p',
            text: 'When a buyer submits the cart checkout form, your Telegram chat receives a formatted order message containing line items, quantities, subtotal, buyer contact details and the source page URL.',
          },
          {
            t: 'note',
            title: 'Payment confirmation',
            text: 'Telegram Commerce does not process card payments. You confirm payment and arrange delivery directly with the buyer inside Telegram.',
          },
        ],
      },
    ],
  },
  {
    slug: 'kairo-e-commerce',
    productId: 'kairo-e-commerce',
    title: 'Kairo E-Commerce Documentation',
    summary:
      'Get started with the Kairo E-Commerce Framer template: remixing your single-use license, editing the four included pages, updating shop filters and restyling brand typography.',
    readTime: 3,
    sections: [
      {
        id: 'overview',
        title: 'Template overview',
        blocks: [
          {
            t: 'p',
            text: 'Kairo E-Commerce is a minimal Framer storefront template designed for fashion, lifestyle and independent brands. It ships with four pre-linked responsive pages and built-in shop filtering.',
          },
          {
            t: 'specs',
            rows: [
              { label: 'Platform', value: 'Framer (Template)' },
              { label: 'Included pages', value: 'Home, Shop, About, Contact' },
              { label: 'Pricing', value: '$15 single-use license (Framer community terms)' },
              { label: 'Responsive support', value: 'Desktop, tablet and mobile' },
            ],
          },
        ],
      },
      {
        id: 'remix-and-setup',
        title: 'Preview & remix into Framer',
        blocks: [
          {
            t: 'ol',
            items: [
              'Open Kairo E-Commerce on the Framer Marketplace and inspect the live preview across desktop and mobile.',
              'Purchase the single-use license ($15) to add the template to your Framer account.',
              'Open the remixed project inside Framer to begin replacing sample products and brand copy.',
            ],
          },
        ],
      },
      {
        id: 'shop-and-filters',
        title: 'Shop page, filters & product cards',
        blocks: [
          {
            t: 'p',
            text: 'The Shop page includes interactive category and price filters paired with hover-ready product cards that stay legible on touch devices.',
          },
          {
            t: 'ul',
            items: [
              'Update product titles, prices, categories and imagery directly in Framer.',
              'Keep product imagery consistent in aspect ratio so catalog rows remain visually balanced.',
            ],
          },
        ],
      },
      {
        id: 'restyle-and-publish',
        title: 'Restyling colors, type & publishing',
        blocks: [
          {
            t: 'p',
            text: 'Kairo uses Framer color and text styles so you can swap brand palettes and large editorial typography globally without rebuilding individual sections.',
          },
          {
            t: 'note',
            title: 'Pair with Telegram Commerce',
            text: 'If you want lightweight cart checkout routed straight to Telegram, Kairo sits alongside Telegram Commerce in the Qubtic commerce line.',
          },
        ],
      },
    ],
  },
  {
    slug: 'spin-qube',
    productId: 'spin-qube',
    title: 'Spin Qube Documentation',
    summary:
      'Add a spin-to-win lead capture wheel to your Wix site, configure prize odds, preview styling live, enable Pro triggers and checkout coupons and monitor conversions.',
    readTime: 4,
    sections: [
      {
        id: 'overview',
        title: 'Overview & plan comparison',
        blocks: [
          {
            t: 'p',
            text: 'Spin Qube adds an interactive spin-the-wheel popup to Wix sites. Visitors enter an email before revealing their prize, and every spin and captured lead is recorded in your app dashboard.',
          },
          {
            t: 'specs',
            rows: [
              { label: 'Platform', value: 'Wix (App Market)' },
              { label: 'Free plan', value: 'Up to 3 segments, email capture, timed delay trigger, live preview' },
              { label: 'Pro plan', value: 'Unlimited segments, scroll/exit-intent/floating triggers & checkout coupons' },
            ],
          },
        ],
      },
      {
        id: 'install-and-prizes',
        title: 'Install & configure prizes and odds',
        blocks: [
          {
            t: 'ol',
            items: [
              'Install Spin Qube from the Wix App Market and open the app settings inside your Wix site.',
              'Add your wheel segments (up to 3 on Free, unlimited on Pro) with clear prize labels.',
              'Set the win probability for each prize so high-value discounts appear at the exact rate you choose.',
            ],
          },
        ],
      },
      {
        id: 'styling-and-preview',
        title: 'Brand styling with live preview',
        blocks: [
          {
            t: 'p',
            text: 'Match the wheel colors, background and call-to-action wording to your brand. Every edit updates in the live preview-available on both the Free and Pro plans-before your visitors ever see it.',
          },
        ],
      },
      {
        id: 'triggers-and-coupons',
        title: 'Popup triggers & Wix checkout coupons',
        blocks: [
          {
            t: 'ul',
            items: [
              'Free plan: triggers automatically after a configurable timed delay.',
              'Pro plan: adds scroll-depth triggers, exit-intent detection and a floating launcher button.',
              'Pro checkout coupons: deliver real discount codes to wheel winners so they can redeem rewards right at Wix checkout.',
            ],
          },
          {
            t: 'note',
            title: 'Spin & lead dashboard',
            text: 'Track total spins alongside captured emails in your Spin Qube dashboard to tune prize odds and trigger timing over time.',
          },
        ],
      },
    ],
  },
  {
    slug: 'sales-popup',
    productId: 'sales-popup',
    title: 'Sales Popup Documentation',
    summary:
      'Set up countdown timer bars, one-click coupon popups, free shipping bars and announcement banners on Wix with 14 presets, scheduling, page targeting and analytics.',
    readTime: 4,
    sections: [
      {
        id: 'overview',
        title: 'Overview & plans',
        blocks: [
          {
            t: 'p',
            text: 'Sales Popup: Sale Banners helps Wix stores promote time-sensitive offers without editing site code. Choose a widget style, customize a preset in the visual editor, schedule campaign dates and measure clicks.',
          },
          {
            t: 'specs',
            rows: [
              { label: 'Platform', value: 'Wix (App Market)' },
              { label: 'Widget styles', value: '6 styles (countdown, coupon, shipping, announcement, promo card & more)' },
              { label: 'Presets', value: '14 ready-made designs' },
              { label: 'Free vs Starter', value: 'Free: countdown timer (2 designs) · Starter ($2.99/mo): all widgets, scheduling & analytics' },
            ],
          },
        ],
      },
      {
        id: 'widgets-and-presets',
        title: 'Choosing a widget style & preset',
        blocks: [
          {
            t: 'ol',
            items: [
              'Install Sales Popup from the Wix App Market and open the visual editor.',
              'Select a widget format: countdown timer bar, one-click copy coupon popup, free shipping bar, scrolling announcement bar or floating promo card.',
              'Pick one of the 14 presets and adjust colors, gradients, typography, sizing and seasonal artwork with instant live preview.',
            ],
          },
        ],
      },
      {
        id: 'scheduling-and-targeting',
        title: 'Scheduling & page targeting',
        blocks: [
          {
            t: 'p',
            text: 'On the $2.99/mo Starter plan, set start and end dates for every campaign so flash sales go live and end automatically without manual edits.',
          },
          {
            t: 'ul',
            items: [
              'Choose which pages display each widget.',
              'Place widgets as a sticky top/bottom bar, a corner floating popup or embedded directly inside the Wix editor.',
            ],
          },
        ],
      },
      {
        id: 'analytics',
        title: 'Views, clicks & device analytics',
        blocks: [
          {
            t: 'p',
            text: 'Monitor views, clicks and device breakdowns inside your Sales Popup dashboard to compare how different presets and placements perform.',
          },
          {
            t: 'note',
            title: 'Cookie consent notice',
            text: 'Detailed campaign analytics apply to site visitors who accept cookies on your Wix storefront.',
          },
        ],
      },
    ],
  },
  {
    slug: 'ecom-link',
    productId: 'ecom-link',
    title: 'Ecom Link Documentation',
    summary:
      'Upcoming Qubtic ecommerce plugin for Framer. Learn how Ecom Link fits into the Qubtic commerce line and how early store requests shape its first release.',
    readTime: 2,
    sections: [
      {
        id: 'status',
        title: 'Current status & early access',
        blocks: [
          {
            t: 'p',
            text: 'Ecom Link is currently in active development. Full setup instructions, supported components and Framer Marketplace pricing will be published at launch.',
          },
          {
            t: 'specs',
            rows: [
              { label: 'Platform', value: 'Framer (Plugin)' },
              { label: 'Release status', value: 'In development (Coming soon)' },
              { label: 'Ecosystem', value: 'Sits alongside Telegram Commerce & Kairo E-Commerce' },
            ],
          },
        ],
      },
      {
        id: 'request-features',
        title: 'Share your store workflow',
        blocks: [
          {
            t: 'ol',
            items: [
              'Send a short description of your Framer store setup through the Qubtic contact page.',
              'Let us know which catalog, checkout or integration workflows matter most for your team.',
              'Join the early list to be notified first when Ecom Link launches on the Framer Marketplace.',
            ],
          },
          {
            t: 'note',
            title: 'Need something live today?',
            text: 'Check out Telegram Commerce for Framer CMS-to-Telegram orders, or contact Qubtic for a custom Framer commerce plugin.',
          },
        ],
      },
    ],
  },
];

export const docPath = (slug: string) => `/docs/${slug}`;

export function getDoc(slug: string) {
  return docs.find((d) => d.slug === slug);
}

export function getDocProduct(doc: DocPage): Product | undefined {
  return products.find((p) => p.id === doc.productId);
}
