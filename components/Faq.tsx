import { faqs } from '@/data/products';

export function Faq() {
  return (
    <section className="section" id="faq" aria-labelledby="faq-title">
      <div className="wrap wrap--narrow">
        <div className="section__head">
          <span className="pill">FAQ</span>
          <h2 id="faq-title">Questions about Qubtic apps, plugins and templates</h2>
          <p>Short answers about marketplaces, pricing, setup and custom work.</p>
        </div>
        <div className="faq">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
