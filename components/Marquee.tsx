const topics = ['Lead capture', 'Sale banners', 'Telegram orders', 'Page recipes', 'Coupon popups', 'Storefront templates', 'Brand tokens', 'Custom builds'];

function Row({ items, reverse = false, label }: { items: { key: string; node: React.ReactNode }[]; reverse?: boolean; label: string }) {
  return (
    <div className="mq" aria-label={label}>
      <div className={`mq__track ${reverse ? 'mq__track--rev' : ''}`} aria-hidden="true">
        {[0, 1].map((k) => (
          <ul key={k}>{items.map((i) => <li key={`${k}-${i.key}`}>{i.node}</li>)}</ul>
        ))}
      </div>
      <ul className="sr-only">{items.map((i) => <li key={i.key}>{i.key}</li>)}</ul>
    </div>
  );
}

export function Marquee() {
  const row = topics.map((t) => ({ key: t, node: <span className="mq__word">{t}</span> }));
  return (
    <section className="marquee" aria-label="What Qubtic builds">
      <p className="marquee__label">Built by Qubtic for the platforms you already use</p>
      <Row items={row} reverse label="What you can do" />
    </section>
  );
}
