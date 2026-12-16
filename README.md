# Qubtic Apps website

Next.js (App Router) + plain external CSS (no Tailwind) + GSAP ScrollTrigger. Pages: Home (`/`) and Products (`/products`).

## Run
    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

## Where things live
- `data/products.ts` all product copy, prices, links and FAQs (edit here, both pages update)
- `styles/` globals.css, layout.css, home.css, products.css (brand tokens are at the top of globals.css)
- `lib/site.ts` site URL, contact link, shared placeholder path. Set `NEXT_PUBLIC_SITE_URL` for the real domain.

## Adding your images and videos later
Every image/video slot is a `<MediaSlot />` that falls back to `/public/images/placeholder.svg`.
Pass `src="/images/frame-drop.webp"` or `video="/videos/frame-drop.mp4"` to replace one slot.
Videos autoplay muted and loop. Use real alt text when you swap an image in.
