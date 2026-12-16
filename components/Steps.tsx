'use client';
import { useEffect, useRef } from 'react';
import { FrameDropVisual } from './viz/FrameDropVisual';
import { setupGsap } from '@/lib/gsap';

const steps = [
  { title: 'Pick a product', text: 'Choose a Framer plugin, a Framer template or a Wix app from the Qubtic catalog. Each page lists features, pricing and what is included.' },
  { title: 'Install from the marketplace', text: 'Open the official Framer Marketplace or Wix App Market listing and add it to your site in a few clicks.' },
  { title: 'Style it and publish', text: 'Match colors, wording and placement to your brand, preview it live, then publish. Track results in the app dashboard where one is included.' },
];

export function Steps() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const { gsap } = setupGsap();
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo('.steps__fill', { scaleY: 0 }, {
          scaleY: 1, ease: 'none', transformOrigin: 'top',
          scrollTrigger: { trigger: '.steps__list', start: 'top 70%', end: 'bottom 60%', scrub: 0.5 },
        });
        gsap.utils.toArray<HTMLElement>('.steps__item').forEach((el) => {
          gsap.fromTo(el, { '--on': 0 }, { '--on': 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 70%', end: 'top 50%', scrub: true } });
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="section" aria-labelledby="steps-title">
      <div className="wrap" ref={root}>
        <div className="section__head">
          <span className="pill">How it works</span>
          <h2 id="steps-title">From listing to live site in three steps</h2>
          <p>No developer, no backend work, and no long setup.</p>
        </div>
        <div className="steps">
          <ol className="steps__list">
            <span className="steps__rail" aria-hidden="true"><span className="steps__fill" /></span>
            {steps.map((s, i) => (
              <li key={s.title} className="steps__item">
                <span className="steps__n" aria-hidden="true">{i + 1}</span>
                <div className="card"><h3>{s.title}</h3><p>{s.text}</p></div>
              </li>
            ))}
          </ol>
          <div className="steps__media">
            <FrameDropVisual tone="dark" />
          </div>
        </div>
      </div>
    </section>
  );
}
