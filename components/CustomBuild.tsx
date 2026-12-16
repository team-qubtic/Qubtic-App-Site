import { CONTACT_URL } from '@/lib/site';
import { Blocks, Puzzle, LayoutTemplate } from 'lucide-react';

const items = [
  { icon: Blocks, title: 'Custom app', text: 'A Wix app, or a Shopify app when we add that platform, built around your workflow.' },
  { icon: Puzzle, title: 'Custom plugin', text: 'A Framer plugin that automates the job your team repeats on every project.' },
  { icon: LayoutTemplate, title: 'Custom template', text: 'A Framer template designed for your niche, ready to sell or ready to hand to a client.' },
];

export function CustomBuild() {
  return (
    <section className="section section--tight" aria-labelledby="custom-title">
      <div className="wrap">
        <div className="custom">
          <div className="custom__copy">
            <h2 id="custom-title">Do not see what you need? We build it on request.</h2>
            <p>
              Qubtic is the team behind every product here, so a custom build uses the same tested approach: a clear brief,
              a working first version, and a listing or handoff you can use.
            </p>
            <a className="btn btn--lime" href={CONTACT_URL}>Send a brief</a>
          </div>
          <ul className="custom__list">
            {items.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <span className="icon-chip" aria-hidden="true"><Icon size={20} /></span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
