'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { Logo } from './Logo';
import { ProductLogo } from './ProductLogo';
import { CONTACT_URL } from '@/lib/site';
import type { NavPlatform } from '@/data/catalog';

/** Products shown per category in the menu. Extra products stay reachable through "View all". */
const MAX_PER_GROUP = 4;

export function SiteNav({ tree }: { tree: NavPlatform[] }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const on = () => setStuck(window.scrollY > 12);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => setOpen(false), [path]);

  const cur = (href: string) => (path === href ? 'page' : undefined);
  const inSection = (href: string) => path === href || path.startsWith(href + '/');

  return (
    <header className={`nav ${stuck ? 'nav--stuck' : ''}`}>
      <div className="nav-bar">
        <Logo />
        <nav className="nav-links" aria-label="Primary" data-open={open}>
          <Link href="/" aria-current={cur('/')}>Home</Link>
          <div className="dd pm-root" data-active={inSection('/products')}>
            <Link href="/products" className="dd-trigger" aria-haspopup="true" aria-current={cur('/products')}>
              Products <ChevronDown size={14} aria-hidden="true" />
            </Link>
            <div className="pm">
              {tree.map((plat) => (
                <div key={plat.href} className="pm-row">
                  <Link href={plat.href} className="pm-plat">
                    <ProductLogo name={plat.label} logo={plat.logo} size={36} />
                    <span>{plat.label}</span>
                  </Link>
                  <div className="pm-groups">
                    {plat.groups.map((g) => (
                      <div key={g.href} className="pm-group">
                        <Link href={g.href} className="pm-title">{g.label}</Link>
                        <ul>
                          {g.items.slice(0, MAX_PER_GROUP).map((i) => (
                            <li key={i.href}>
                              <Link href={i.href} aria-current={cur(i.href)}>
                                <ProductLogo name={i.name} logo={i.logo} size={24} />{i.name}{i.soon && <em>Soon</em>}
                              </Link>
                            </li>
                          ))}
                        </ul>
                        {g.items.length > MAX_PER_GROUP && (
                          <Link href={g.href} className="pm-all">View all {g.items.length}</Link>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <Link href="/docs" aria-current={inSection('/docs') ? 'page' : undefined}>Docs</Link>
          <Link href="/roadmap" aria-current={inSection('/roadmap') ? 'page' : undefined}>Roadmap</Link>
          <Link href="/blog" aria-current={inSection('/blog') ? 'page' : undefined}>Blog</Link>
          <Link href="/#faq">FAQ</Link>
          <a className="btn btn--dark nav-cta-mobile" href={CONTACT_URL}>Request a custom build <ArrowUpRight size={15} aria-hidden="true" /></a>
        </nav>
        <a className="btn btn--dark btn--sm nav-cta" href={CONTACT_URL}>Request a custom build <ArrowUpRight size={14} aria-hidden="true" /></a>
        <button className="nav-toggle" aria-expanded={open} aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>
    </header>
  );
}
