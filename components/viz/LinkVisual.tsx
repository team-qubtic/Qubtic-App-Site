import { Viz } from './Viz';

export function LinkVisual({ tone = 'dark', ratio }: { tone?: 'light' | 'dark'; ratio?: string }) {
  return (
    <Viz ratio={ratio} label="Animated link between an online store and a Framer site" tone={tone}>
      <div className="lnk">
        <div className="lnk-node lnk-node--a"><span>Store</span></div>
        <div className="lnk-wire"><u /><u /><u /></div>
        <div className="lnk-node lnk-node--b"><span>Framer</span></div>
      </div>
    </Viz>
  );
}
