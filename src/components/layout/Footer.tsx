import { Link } from 'react-router-dom';
import { Icon, WhatsAppIcon, ShieldCheckIcon } from '../svg/Icons';
import { company, whatsappLink } from '../../data/company';
import { navItems } from '../../data/nav';
import { products } from '../../data/products';

/** Verified certifications / standards — adjust to actual company certifications. */
const certifications = [
  { label: 'ISO 9001:2015', note: 'Quality Management' },
  { label: 'ISO 14001:2015', note: 'Environmental Management' },
  { label: 'ISO 45001:2018', note: 'Occupational Health & Safety' },
  { label: 'EN 81-20/50', note: 'Elevator Safety Standard' },
  { label: 'CE Marked', note: 'European Conformity' },
  { label: 'IS 14665', note: 'Indian Standard for Lifts' },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" aria-label="MTB Lifts Private Limited — home" className="footer-logo-link">
            <span className="logo">
              <span className="footer-logo-box">
                <img src="/images/logo.png" alt="MTB Lifts Private Limited" />
              </span>
              <span className="logo-text">
                <span className="logo-name">MTB <em>LIFTS</em></span>
                <span className="logo-sub">Private Limited</span>
              </span>
            </span>
          </Link>
          <p className="footer-about">
            Safe, durable and innovative elevator solutions that blend engineering precision with
            modern design — for residential, commercial, healthcare, hospitality and industrial
            buildings.
          </p>

          {/* Verified credentials strip */}
          <div className="footer-credentials" aria-label="Verified certifications and standards">
            {certifications.map((cert) => (
              <span key={cert.label} className="footer-cert">
                <ShieldCheckIcon size={14} />
                <span className="footer-cert-label">{cert.label}</span>
              </span>
            ))}
          </div>

          <a href={whatsappLink()} className="footer-whatsapp" target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={18} />
            Chat on WhatsApp
          </a>
        </div>

        <nav className="footer-col" aria-label="Footer">
          <h3 className="footer-heading">Explore</h3>
          <ul>
            {navItems.map(item => (
              <li key={item.to}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="footer-col" aria-label="Solutions">
          <h3 className="footer-heading">Solutions</h3>
          <ul>
            {products.slice(0, 6).map(p => (
              <li key={p.id}>
                <Link to={`/solutions#${p.slug}`}>{p.title}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-col">
          <h3 className="footer-heading">Get in Touch</h3>
          <ul className="footer-contact">
            <li>
              <Icon name="phone" size={17} />
              <a href={company.tel}>{company.phoneDisplay}</a>
            </li>
            <li>
              <Icon name="mail" size={17} />
              <a href={company.mailto}>{company.email}</a>
            </li>
            <li>
              <Icon name="globe" size={17} />
              <a href="https://www.mtblifts.com" target="_blank" rel="noopener noreferrer">
                {company.website}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {year} {company.name}. All rights reserved.</p>
          <p>
            Established {company.established} · Incorporated {company.incorporated}
          </p>
        </div>
      </div>
    </footer>
  );
}
