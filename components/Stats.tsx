'use client';
import { useEffect, useRef } from 'react';
import { setupGsap } from '@/lib/gsap';

const stats = [
  { n: 6, suffix: '', label: 'Products in the catalog' },
  { n: 2, suffix: '', label: 'Marketplaces: Framer and Wix' },
  { n: 30, suffix: '+', label: 'Responsive sections in Frame Drop' },
  { n: 7, suffix: '', label: 'Store components in Telegram Commerce' },
  { n: 14, suffix: '', label: 'Banner presets in Sales Popup' },
];

export function Stats() {
  const root = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const { gsap } = setupGsap();
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
          const end = Number(el.dataset.count);
          const o = { v: 0 };
          gsap.to(o, { v: end, duration: 1.4, ease: 'power2.out', snap: { v: 1 },
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
            onUpdate: () => { el.textContent = String(o.v); } });
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="section section--tight" aria-label="Qubtic apps at a glance">
      <div className="wrap">
        <ul className="stats" ref={root}>
          {stats.map((s) => (
            <li key={s.label}>
              <strong><span data-count={s.n}>{s.n}</span>{s.suffix}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
