'use client';
import { useId, useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Globe, Layers, RotateCcw } from 'lucide-react';
import { products } from '@/data/products';
import { allItems, roadmapPath, type Status } from '@/data/roadmap';
import { ProductLogo } from './ProductLogo';
import { StatusPill } from './StatusPill';

const columns: Status[] = ['building', 'planned', 'exploring'];
const platforms = ['All', 'Framer', 'Wix'] as const;
type PlatformFilter = (typeof platforms)[number];

export function RoadmapBoard() {
  const selectId = useId();
  const [platform, setPlatform] = useState<PlatformFilter>('All');
  const [productId, setProductId] = useState<string>('all');

  const boardItems = allItems().filter((i) => columns.includes(i.status));
  const visibleProducts = platform === 'All' ? products : products.filter((p) => p.platform === platform);

  const handlePlatform = (next: PlatformFilter) => {
    setPlatform(next);
    if (next !== 'All' && productId !== 'all') {
      const selected = products.find((p) => p.id === productId);
      if (selected && selected.platform !== next) setProductId('all');
    }
  };

  const countForPlatform = (plat: PlatformFilter) =>
    plat === 'All' ? boardItems.length : boardItems.filter((i) => i.product.platform === plat).length;

  const countForProduct = (id: string) =>
    boardItems.filter((i) => i.product.id === id).length;

  const filtered = boardItems.filter((i) => {
    if (platform !== 'All' && i.product.platform !== platform) return false;
    if (productId !== 'all' && i.product.id !== productId) return false;
    return true;
  });

  const isFiltered = platform !== 'All' || productId !== 'all';

  return (
    <>
      <div className="rm-board-head">
        <h2 id="board-title" className="h3-like">Coming up, across all products</h2>
        {isFiltered && (
          <button
            type="button"
            className="rm-reset"
            onClick={() => {
              setPlatform('All');
              setProductId('all');
            }}
          >
            <RotateCcw size={13} aria-hidden="true" />
            Reset filter
          </button>
        )}
      </div>

      <div className="rm-filters">
        <div className="rm-filter-row" role="group" aria-label="Filter roadmap by platform">
          <span className="rm-filter-label"><Globe size={14} aria-hidden="true" />Platform</span>
          <div className="rm-filter-pills">
            {platforms.map((plat) => (
              <button
                key={plat}
                type="button"
                className="rm-pill"
                aria-pressed={platform === plat}
                onClick={() => handlePlatform(plat)}
              >
                <span>{plat}</span>
                <em>{countForPlatform(plat)}</em>
              </button>
            ))}
          </div>
        </div>

        <div className="rm-filter-select">
          <label className="rm-filter-label" htmlFor={selectId}>
            <Layers size={14} aria-hidden="true" />
            Product
          </label>
          <div className="rm-select-wrap">
            <select
              id={selectId}
              name="product"
              className="rm-select"
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
            >
              <option value="all">All products ({countForPlatform(platform)})</option>
              {visibleProducts.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({countForProduct(p.id)})
                </option>
              ))}
            </select>
            <ChevronDown size={15} className="rm-select-chev" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="rm-board">
        {columns.map((s) => {
          const col = filtered.filter((i) => i.status === s);
          return (
            <div key={s} className="rm-col">
              <h3 className="rm-col-head">
                <StatusPill status={s} />
                <span>{col.length}</span>
              </h3>
              {col.length > 0 ? (
                <ul>
                  {col.map((i) => (
                    <li key={i.product.id + i.title} className="rm-card">
                      <Link href={roadmapPath(i.product)} className="rm-card-link">
                        <span className="rm-card-prod">
                          <ProductLogo name={i.product.name} logo={i.product.logo} size={22} />
                          <span>{i.product.name}</span>
                          <span className="rm-card-plat">{i.product.platform}</span>
                        </span>
                        <strong>{i.title}</strong>
                        <span className="rm-card-text">{i.text}</span>
                        <span className="rm-card-when">{i.when}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="rm-col-empty">No items match this filter.</p>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
