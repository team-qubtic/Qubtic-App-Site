'use client';
import { useState } from 'react';

const options = ['All', 'Framer', 'Wix', 'Shopify'] as const;

export function ProductFilter({ children, counts }: { children: React.ReactNode; counts: Record<string, number> }) {
  const [f, setF] = useState<(typeof options)[number]>('All');
  return (
    <div className="pfilter" data-filter={f}>
      <div className="pfilter__bar" role="group" aria-label="Filter products by platform">
        {options.map((o) => (
          <button key={o} type="button" aria-pressed={f === o} onClick={() => setF(o)}>
            {o} <span>{o === 'Shopify' ? 'soon' : counts[o]}</span>
          </button>
        ))}
      </div>
      <p className="pfilter__empty" role="status">Shopify apps are planned. Send a brief and we will build one for your store.</p>
      {children}
    </div>
  );
}
