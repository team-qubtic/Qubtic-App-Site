'use client';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ProductVisual } from './ProductVisual';
import { ProductLogo } from './ProductLogo';
import { products } from '@/data/products';
import { setupGsap } from '@/lib/gsap';

const list = products.filter((p) => p.status === 'live');

export function Showcase() {
  const root = useRef<HTMLElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const { gsap, ScrollTrigger } = setupGsap();
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const st = ScrollTrigger.create({
        trigger: root.current,
        pinReparent: false,
        start: 'top top',
        end: `+=${list.length * 55}%`,
        pin: true,
        onUpdate: (self) => setActive(Math.min(list.length - 1, Math.floor(self.progress * list.length))),
      });
      return () => st.kill(true);
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={holder} className="showcase-holder">
    <section className="showcase" ref={root} aria-labelledby="showcase-title">
      <div className="showcase__bg" aria-hidden="true"><i className="sb sb--a" /><i className="sb sb--b" /><i className="sb sb--ring" /><i className="sb sb--dots" /></div>
      <div className="wrap showcase__inner">
        <div className="showcase__copy">
          <span className="pill">What we ship</span>
          <h2 id="showcase-title">Five products. One studio. Two platforms.</h2>
          <p>Scroll through what Qubtic ships today. Each one has its own marketplace listing.</p>
          <ol className="showcase__list">
            {list.map((p, i) => (
              <li key={p.id} data-on={i === active}>
                <button type="button" onClick={() => setActive(i)} aria-pressed={i === active}>
                  <span className="showcase__name"><ProductLogo name={p.name} logo={p.logo} size={30} />{p.name}</span>
                  <span className="showcase__meta">{p.platform} {p.kind.toLowerCase()}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="showcase__stage">
          <span className="showcase__plate" aria-hidden="true" />
          {list.map((p, i) => (
            <article key={p.id} className="showcase__panel" data-on={i === active} aria-hidden={i !== active}>
              <div className="showcase__viz"><ProductVisual p={p} tone="light" /></div>
              <div className="showcase__card">
                <h3 className="pcard__name"><ProductLogo name={p.name} logo={p.logo} size={32} />{p.name}</h3>
                <p>{p.tagline}</p>
                <a href={p.url} target="_blank" rel="noopener" tabIndex={i === active ? 0 : -1}>
                  View on {p.platform === 'Wix' ? 'Wix App Market' : 'Framer Marketplace'} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
    </div>
  );
}
