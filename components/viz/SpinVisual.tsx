import { Viz } from './Viz';

const seg = [
  ['#0C3823', '10%'], ['#EDBB5E', '25%'], ['#1F8A5B', 'Free ship'], ['#F7F4ED', '5%'],
  ['#176B45', '15%'], ['#EDBB5E', '20%'], ['#0C3823', 'Try again'], ['#F7F4ED', '30%'],
];

export function SpinVisual({ tone = 'dark', ratio }: { tone?: 'light' | 'dark'; ratio?: string }) {
  return (
    <Viz ratio={ratio} label="Animated spin-to-win wheel capturing an email address" tone={tone}>
      <div className="spin">
        <div className="spin__wheel">
          <svg viewBox="-100 -100 200 200">
            {seg.map(([c, t], i) => {
              const a0 = (i * 45 - 22.5) * Math.PI / 180, a1 = ((i + 1) * 45 - 22.5) * Math.PI / 180;
              const d = `M0 0 L${96 * Math.sin(a0)} ${-96 * Math.cos(a0)} A96 96 0 0 1 ${96 * Math.sin(a1)} ${-96 * Math.cos(a1)} Z`;
              const dark = c === '#0C3823' || c === '#176B45' || c === '#1F8A5B';
              return (
                <g key={i}>
                  <path d={d} fill={c} stroke="#fff" strokeWidth="1.5" />
                  <text transform={`rotate(${i * 45}) translate(0 -66)`} textAnchor="middle" fontSize="11" fontWeight="800" fill={dark ? '#fff' : '#0C3823'} fontFamily="inherit">{t}</text>
                </g>
              );
            })}
            <circle r="16" fill="#fff" stroke="#0C3823" strokeWidth="3" />
            <text textAnchor="middle" y="4" fontSize="11" fontWeight="800" fill="#0C3823">SPIN</text>
          </svg>
        </div>
        <div className="spin__pin" />
        <div className="spin__card">
          <b>You won 15% off</b>
          <span>Enter your email to claim</span>
          <i><em>you@email.com</em></i>
        </div>
        {[...Array(10)].map((_, i) => <u key={i} className="spin__dot" style={{ ['--i' as string]: i }} />)}
      </div>
    </Viz>
  );
}
