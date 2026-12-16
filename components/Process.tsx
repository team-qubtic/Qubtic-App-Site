'use client';
import { useEffect, useRef } from 'react';
import { setupGsap } from '@/lib/gsap';
import { CONTACT_URL } from '@/lib/site';

const steps = [
  { t: 'Share your brief', d: 'Tell us the platform, the problem and who it is for. A few lines is enough to start.' },
  { t: 'Get a clear scope', d: 'We reply with what we would build, how it would work and what it would cost.' },
  { t: 'Review a working preview', d: 'You see the app, plugin or template running before it is final, and send feedback.' },
  { t: 'Launch and support', d: 'We publish it to the marketplace or hand it over, and stay available for fixes.' },
];

export function Process() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const { gsap } = setupGsap();
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo('.proc__fill', { scaleX: 0 }, { scaleX: 1, ease: 'none', transformOrigin: 'left', scrollTrigger: { trigger: '.proc__track', start: 'top 80%', end: 'bottom 55%', scrub: 0.5 } });
        gsap.utils.toArray<HTMLElement>('.proc__step').forEach((el) => {
          gsap.fromTo(el.querySelector('.proc__n'), { scale: 0.7 }, { scale: 1, ease: 'back.out(2)', scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none reverse' } });
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="section section--tight" aria-labelledby="proc-title">
      <div className="wrap" ref={root}>
        <div className="section__head">
          <span className="pill">Custom builds</span>
          <h2 id="proc-title">How a custom app, plugin or template comes together</h2>
          <p>A simple path from idea to a live listing, with you in the loop at every step.</p>
        </div>
        <div className="proc__track">
          <span className="proc__rail" aria-hidden="true"><span className="proc__fill" /></span>
          <ol className="proc">
            {steps.map((s, i) => (
              <li key={s.t} className="proc__step">
                <span className="proc__n" aria-hidden="true">{i + 1}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="center"><a className="btn btn--dark" href={CONTACT_URL}>Start with a brief</a></div>
      </div>
    </section>
  );
}
