import { Viz } from './Viz';

export function FrameDropVisual({ tone = 'light', ratio }: { tone?: 'light' | 'dark'; ratio?: string }) {
  return (
    <Viz ratio={ratio} label="Animated page sections dropping into a Framer canvas" tone={tone}>
      <div className="fd">
        <div className="fd-top"><i /><i /><i /></div>
        <div className="fd-page">
          <div className="fd-sec fd-sec--nav" />
          <div className="fd-sec fd-sec--hero"><b /><b /><em /></div>
          <div className="fd-sec fd-sec--feat"><i /><i /><i /></div>
          <div className="fd-sec fd-sec--price"><i /><i /></div>
          <div className="fd-sec fd-sec--foot" />
        </div>
        <div className="fd-tokens"><u style={{ background: 'var(--forest)' }} /><u style={{ background: 'var(--emerald)' }} /><u style={{ background: 'var(--lime)' }} /></div>
        <div className="fd-check">Quality check passed</div>
      </div>
    </Viz>
  );
}
