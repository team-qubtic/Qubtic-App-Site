'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { StoreVisual } from './viz/StoreVisual';
import { ProductLogo } from './ProductLogo';
import { setupGsap } from '@/lib/gsap';
import { CONTACT_URL } from '@/lib/site';

function useCountdown(seconds: number) {
  const [left, setLeft] = useState(seconds);
  useEffect(() => {
    const id = setInterval(() => setLeft((s) => (s <= 0 ? seconds : s - 1)), 1000);
    return () => clearInterval(id);
  }, [seconds]);
  const p = (n: number) => String(n).padStart(2, '0');
  return `${p(Math.floor(left / 3600))}:${p(Math.floor((left % 3600) / 60))}:${p(left % 60)}`;
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const clock = useCountdown(2 * 3600 + 14 * 60 + 9);

  useEffect(() => {
    const { gsap, ScrollTrigger } = setupGsap();
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // When the intro ends, remove the inline styles GSAP added so CSS edits apply to these elements.
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, onComplete: () => gsap.set('.hero-in', { clearProps: 'all' }) });
        tl.from('.hero-in', { y: 28, opacity: 0, duration: 0.8, stagger: 0.1 })
          .from('.hero-frame', { y: 70, opacity: 0, scale: 0.96, duration: 1 }, '-=0.5')
          .from('.fcard', { scale: 0.85, opacity: 0, y: 20, duration: 0.7, stagger: 0.12, ease: 'back.out(1.6)' }, '-=0.5');

        gsap.utils.toArray<HTMLElement>('.fcard').forEach((el, i) => {
          gsap.to(el, {
            y: (i % 2 ? -1 : 1) * (50 + i * 14),
            ease: 'none',
            scrollTrigger: { trigger: '.hero-stage', start: 'top 70%', end: 'bottom top', scrub: 0.6 },
          });
        });
        gsap.to('.hero-frame', {
          scale: 1.04,
          ease: 'none',
          scrollTrigger: { trigger: '.hero-stage', start: 'top 60%', end: 'bottom top', scrub: 0.6 },
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="hero" ref={root} aria-labelledby="hero-title">
      <div className="hero-glow" aria-hidden="true" />
      <div className="wrap hero-inner">
        <p className="pill hero-in"><span className="pill-tag">New</span> Wix apps and Framer plugins, live now</p>
        <h1 id="hero-title" className="hero-in">Apps, plugins and templates that help your site sell</h1>
        <p className="hero-lead hero-in">
          Qubtic builds ready-made tools for Framer and Wix, with Shopify next. Capture leads, announce sales, take orders on Telegram and launch pages faster.
        </p>
        <div className="btn-row hero-in">
          <Link className="btn btn--dark" href="/products">Browse products <ArrowRight size={16} aria-hidden="true" /></Link>
          <a className="btn btn--ghost" href={CONTACT_URL}>Request a custom build</a>
        </div>

        <div className="hero-stage">
          <div className="hero-frame">
            {/* Swap for a real hero video later: <MediaSlot video="/videos/hero.mp4" alt="..." ratio="16/10" /> */}
            <StoreVisual ratio="16 / 10" />
          </div>

          <aside className="fcard fcard--a" aria-label="Spin Qube example">
            <ProductLogo name="Spin Qube" logo="/logos/spin-qube.png" size={42} />
            <div><strong>Spin Qube</strong><span>New lead won 15% off</span></div>
          </aside>
          <aside className="fcard fcard--b" aria-label="Sales Popup example">
            <ProductLogo name="Sales Popup" logo="/logos/sales-popup.png" size={42} />
            <div><strong>Flash sale ends in</strong><span className="mono-num">{clock}</span></div>
          </aside>
          <aside className="fcard fcard--c" aria-label="Telegram Commerce example">
            <ProductLogo name="Telegram Commerce" logo="/logos/telegram-commerce.png" size={42} />
            <div><strong>New order in Telegram</strong><span>3 items, ready to confirm</span></div>
          </aside>
          <aside className="fcard fcard--d" aria-label="Frame Drop example">
            <ProductLogo name="Frame Drop" logo="/logos/frame-drop.png" size={42} />
            <div><strong>Frame Drop check</strong><span>0 contrast issues found</span></div>
          </aside>
        </div>
      </div>
    </section>
  );
}
