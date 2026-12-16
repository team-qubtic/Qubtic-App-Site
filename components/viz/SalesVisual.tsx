'use client';
import { useEffect, useState } from 'react';
import { Viz } from './Viz';

export function SalesVisual({ tone = 'light', ratio }: { tone?: 'light' | 'dark'; ratio?: string }) {
  const [s, setS] = useState(2 * 3600 + 14 * 60 + 9);
  useEffect(() => { const id = setInterval(() => setS((v) => (v <= 0 ? 9000 : v - 1)), 1000); return () => clearInterval(id); }, []);
  const p = (n: number) => String(n).padStart(2, '0');
  const parts = [p(Math.floor(s / 3600)), p(Math.floor((s % 3600) / 60)), p(s % 60)];
  return (
    <Viz ratio={ratio} label="Animated sale banner with countdown and coupon popup" tone={tone}>
      <div className="sale">
        <div className="sale__bar">
          <div className="sale__ticker"><span>Flash sale: 20% off everything</span><span>Free shipping over $50</span><span>Flash sale: 20% off everything</span><span>Free shipping over $50</span></div>
        </div>
        <div className="sale__count">
          <small>Ends in</small>
          {parts.map((x, i) => <b key={i}>{x}</b>)}
        </div>
        <div className="sale__page">
          <i /><i /><i /><i /><i /><i />
        </div>
        <div className="sale__coupon"><span>Use code</span><strong>SAVE20</strong><em>Copy</em></div>
      </div>
    </Viz>
  );
}
