import { Viz } from './Viz';

export function StoreVisual({ tone = 'light', ratio }: { tone?: 'light' | 'dark'; ratio?: string }) {
  return (
    <Viz label="Animated storefront with product cards and filters" tone={tone} ratio={ratio}>
      <div className="store">
        <div className="store__nav"><b>Kairo</b><span /><span /><span /></div>
        <div className="store__filters"><em>All</em><em>Tops</em><em>Bags</em><em>Under $50</em></div>
        <div className="store__grid">
          {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} className="store__card" style={{ ['--i' as string]: i }}><i /><b /><span /></div>)}
        </div>
      </div>
    </Viz>
  );
}
