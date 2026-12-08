import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Icon } from '../svg/Icons';
import Button from '../ui/Button';
import { navItems } from '../../data/nav';
import { company } from '../../data/company';

/** Verified company facts shown in the corporate information bar. */
const infobarFacts = [
  `Established ${company.established}`,
  `Incorporated ${company.incorporated}`,
  '1200+ Elevators in Regular Service',
  '24×7 Support',
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const [lastPath, setLastPath] = useState(location.pathname);

  // Close the mobile menu when the route changes. Adjusting state during
  // render is the recommended React pattern for deriving state from a change.
  if (lastPath !== location.pathname) {
    setLastPath(location.pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className={`header${scrolled ? ' is-scrolled' : ''}`}>
      {/* LEVEL 1 — Corporate information bar (desktop) */}
      <div className="header-infobar">
        <div className="container header-infobar-inner">
          <ul className="header-infobar-list" aria-label="Company at a glance">
            {infobarFacts.map((fact, i) => (
              <li key={fact} className="header-infobar-item">
                {i > 0 && <span className="header-infobar-sep" aria-hidden="true">|</span>}
                <span>{fact}</span>
              </li>
            ))}
          </ul>
        <div className="header-infobar-actions">
          <a href={company.tel} className="header-infobar-link">
            <Icon name="phone" size={15} />
            {company.phoneDisplay}
          </a>
          <a href={company.mailto} className="header-infobar-link">
            <Icon name="mail" size={15} />
            {company.email}
          </a>
        </div>
        </div>
      </div>

      {/* LEVEL 2 — Main navigation */}
      <div className="container header-inner">
        <Link to="/" aria-label="MTB Lifts Private Limited — home" className="header-logo">
          <img src="/images/logo.png" alt="MTB Lifts Private Limited" className="header-logo-img" />
          <span className="logo-text">
            <span className="logo-name">MTB <em>LIFTS</em></span>
            <span className="logo-sub">Private Limited</span>
          </span>
        </Link>

        <nav className={`header-nav${open ? ' is-open' : ''}`} aria-label="Primary" id="primary-nav">
          <ul className="header-nav-list">
            {navItems.map(item => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) => (isActive ? 'nav-link is-active' : 'nav-link')}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="header-nav-cta">
            <Button variant="accent" to="/contact" icon="arrow-right">
              Get a Quote
            </Button>
          </div>
        </nav>

        <button
          type="button"
          className="header-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(v => !v)}
        >
          <Icon name={open ? 'close' : 'menu'} size={26} />
        </button>
      </div>
    </header>
  );
}
