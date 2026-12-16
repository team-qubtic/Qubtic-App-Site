import { Viz } from './Viz';

export function FrameDropVisual({ tone = 'light', ratio }: { tone?: 'light' | 'dark'; ratio?: string }) {
  return (
    <Viz ratio={ratio} label="Animated page sections dropping into a Framer canvas" tone={tone}>
      <div className="fd">
        <div className="fd__top"><i /><i /><i /></div>
        <div className="fd__page">
          <div className="fd__sec fd__sec--nav" />
          <div className="fd__sec fd__sec--hero"><b /><b /><em /></div>
          <div className="fd__sec fd__sec--feat"><i /><i /><i /></div>
          <div className="fd__sec fd__sec--price"><i /><i /></div>
          <div className="fd__sec fd__sec--foot" />
        </div>
        <div className="fd__tokens"><u style={{ background: '#0C3823' }} /><u style={{ background: '#1F8A5B' }} /><u style={{ background: '#EDBB5E' }} /></div>
        <div className="fd__check">Quality check passed</div>
      </div>
    </Viz>
  );
}
