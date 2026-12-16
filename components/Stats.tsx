'use client';
import { useEffect, useRef } from 'react';
import { Globe, Layers, Package, ShoppingBag, Sparkles } from 'lucide-react';
import { setupGsap } from '@/lib/gsap';

const stats = [
  { icon: Package, tag: 'Catalog', n: 6, suffix: '', label: 'Products in the catalog' },
  { icon: Globe, tag: 'Platforms', n: 2, suffix: '', label: 'Framer & Wix platforms' },
  { icon: Layers, tag: 'Frame Drop', n: 30, suffix: '+', label: 'Responsive sections' },
  { icon: ShoppingBag, tag: 'Telegram', n: 7, suffix: '', label: 'Storefront components' },
  { icon: Sparkles, tag: 'Sales Popup', n: 14, suffix: '', label: 'Banner & popup presets' },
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
          gsap.to(o, {
            v: end,
            duration: 1.4,
            ease: 'power2.out',
            snap: { v: 1 },
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
            onUpdate: () => {
              el.textContent = String(o.v);
            },
          });
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="section stats-sec" aria-label="Qubtic apps at a glance">
      <div className="wrap">
        <ul className="stats" ref={root}>
          {stats.map((s) => {
            const Icon = s.icon;
            return (
              <li key={s.label}>
                <div className="stats-top">
                  <span className="stats-icon"><Icon size={16} aria-hidden="true" /></span>
                  <span className="stats-tag">{s.tag}</span>
                </div>
                <strong className="mono-num"><span data-count={s.n}>{s.n}</span>{s.suffix}</strong>
                <span className="stats-label">{s.label}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
