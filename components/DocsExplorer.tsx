'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import { docs, docPath, getDocProduct } from '@/data/docs';
import { ProductLogo } from './ProductLogo';

const platforms = ['All', 'Framer', 'Wix'] as const;
type PlatformFilter = (typeof platforms)[number];

export function DocsExplorer() {
  const [platform, setPlatform] = useState<PlatformFilter>('All');
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();

  const entries = docs
    .map((doc) => ({ doc, product: getDocProduct(doc)! }))
    .filter(({ doc, product }) => {
      if (!product) return false;
      if (platform !== 'All' && product.platform !== platform) return false;
      if (!q) return true;
      const haystack = [
        doc.title,
        doc.summary,
        product.name,
        product.tagline,
        product.platform,
        product.kind,
        ...doc.sections.map((s) => s.title),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

  return (
    <>
      <div className="docs-toolbar">
        <div className="rm-filter-pills" role="group" aria-label="Filter documentation by platform">
          {platforms.map((plat) => (
            <button
              key={plat}
              type="button"
              className="rm-pill"
              aria-pressed={platform === plat}
              onClick={() => setPlatform(plat)}
            >
              <span>{plat}</span>
            </button>
          ))}
        </div>

        <label className="docs-search">
          <Search size={16} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search docs (e.g. BotFather, CSV, tokens, coupons)..."
            aria-label="Search documentation"
          />
        </label>
      </div>

      {entries.length > 0 ? (
        <div className="grid grid--3 docs-grid">
          {entries.map(({ doc, product }) => {
            const soon = product.status === 'soon';
            return (
              <article key={doc.slug} className="docs-card">
                <Link href={docPath(doc.slug)} className="docs-card-link">
                  <span className="docs-card-head">
                    <ProductLogo name={product.name} logo={product.logo} size={44} />
                    <span className="docs-card-title">
                      <strong>{product.name}</strong>
                      <em>{product.platform} {product.kind.toLowerCase()}</em>
                    </span>
                    {soon && <span className="badge badge--soon">Soon</span>}
                  </span>

                  <span className="docs-card-summary">{product.tagline}</span>

                  <span className="docs-card-foot">
                    <span className="docs-read-time">{doc.sections.length} guides · {doc.readTime} min</span>
                    <span className="docs-card-go">Read docs <ArrowRight size={15} aria-hidden="true" /></span>
                  </span>
                </Link>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="docs-empty">
          <p>No documentation guides match &ldquo;{query}&rdquo;.</p>
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() => {
              setPlatform('All');
              setQuery('');
            }}
          >
            Reset search
          </button>
        </div>
      )}
    </>
  );
}
