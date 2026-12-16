'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { setupGsap } from '@/lib/gsap';

/** Keep in sync with styles/motion.css. These elements fade and rise into view once. */
export const REVEAL = [
  '.section-head', '.goal', '.bento-cell', '.pcard', '.row-copy', '.row-media', '.platform',
  '.stats li', '.proc-step', '.faq details', '.cta-band', '.custom', '.pd-top > *', '.pd-features li',
  '.pd-steps', '.bestfor', '.compare', '.list-group .grid > *', '.phero .wrap > *',
  '.pdp-kcard', '.pdp-lib-card', '.pdp-integrations', '.pdp-fcard', '.pdp-flow', '.pdp-audience', '.pdp-price', '.pdp-vision',
].join(',');

export function Motion() {
  const path = usePathname();
  useEffect(() => {
    const { gsap, ScrollTrigger } = setupGsap();
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        ScrollTrigger.batch(REVEAL, {
          start: 'top 90%',
          once: true,
          onEnter: (els) =>
            gsap.to(els, {
              opacity: 1, y: 0, duration: 0.85, stagger: 0.09, ease: 'power3.out', overwrite: true,
              // Hand control back to CSS so hover transforms and transitions work normally.
              onComplete: () => els.forEach((el) => { el.classList.add('is-revealed'); gsap.set(el, { clearProps: 'opacity,transform' }); }),
            }),
        });
        gsap.utils.toArray<HTMLElement>('.row-media .viz, .pd-media .viz').forEach((el) => {
          gsap.fromTo(el, { y: 24 }, { y: -24, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
        });
      });
      // Safety net: never leave content hidden if a trigger misses.
      const t = window.setTimeout(() => document.querySelectorAll<HTMLElement>(REVEAL).forEach((el) => { if (!el.classList.contains('is-revealed') && getComputedStyle(el).opacity === '0') gsap.to(el, { opacity: 1, y: 0, duration: 0.4, onComplete: () => { el.classList.add('is-revealed'); gsap.set(el, { clearProps: 'opacity,transform' }); } }); }), 6000);
      requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => { window.clearTimeout(t); ctx.revert(); };
    });
    return () => mm.revert();
  }, [path]);
  return null;
}
