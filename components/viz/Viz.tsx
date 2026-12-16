import type { ReactNode } from 'react';

/** Animated illustration frame. Sizes inside use container units (cqw), so it scales anywhere. */
export function Viz({ label, tone = 'light', ratio = '4 / 3', children }: { label: string; tone?: 'light' | 'dark'; ratio?: string; children: ReactNode }) {
  return (
    <div className={`viz viz--${tone}`} style={{ '--ratio': ratio } as React.CSSProperties} role="img" aria-label={label}>
      <div className="viz-inner" aria-hidden="true">{children}</div>
    </div>
  );
}
