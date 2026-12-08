import { Icon } from '../svg/Icons';
import Button from '../ui/Button';
import { company, whatsappLink } from '../../data/company';

const trustItems = [
  { icon: 'shield-check' as const, title: 'Safe & Certified', detail: 'Engineering excellence' },
  { icon: 'gauge' as const, title: 'Reliable Performance', detail: 'Built for long-term reliability' },
  { icon: 'smartphone' as const, title: 'Innovative Technology', detail: 'IoT-enabled smart monitoring' },
  { icon: 'life-buoy' as const, title: '24×7 Support', detail: 'Always here when you need us' },
];

/** Primary home-page introduction. The image is a replaceable local asset. */
export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-media" aria-hidden="true">
        <img src="/images/hero-elevator-lobby.png" alt="" className="hero-image" />
        <div className="hero-overlay" />
      </div>
      <div className="container hero-inner">
        <div className="hero-content">
          <span className="eyebrow hero-eyebrow">Elevating experiences. Delivering trust.</span>
          <h1 id="hero-title" className="hero-title">
            Engineering vertical<br /> mobility for <em>modern buildings.</em>
          </h1>
          <p className="hero-lead">
            Safe, reliable and innovative elevator solutions designed for residential, commercial,
            healthcare and industrial environments.
          </p>
          <div className="hero-cta">
            <Button to="/contact" variant="accent" size="lg" icon="arrow-right">Get a Quote</Button>
            <Button to="/solutions" variant="outline" size="lg" icon="arrow-right">Explore Solutions</Button>
          </div>
        </div>
        <aside className="hero-trust-panel" aria-label="MTB Lifts engineering commitments">
          <ul className="trust-panel-list">
            {trustItems.map(({ icon, title, detail }) => (
              <li className="trust-panel-item" key={title}>
                <span className="trust-item-icon"><Icon name={icon} size={20} /></span>
                <span><strong>{title}</strong><small>{detail}</small></span>
              </li>
            ))}
          </ul>
          <div className="trust-panel-actions">
            <a href={company.tel}><Icon name="phone" size={16} /> Call Now</a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer"><Icon name="message-square" size={16} /> WhatsApp</a>
          </div>
        </aside>
      </div>
    </section>
  );
}
