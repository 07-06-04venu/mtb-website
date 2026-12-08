import { usePageMeta } from '../hooks/usePageMeta';
import { pageMeta } from '../data/seo';
import InnerPageHero from '../components/ui/InnerPageHero';
import Button from '../components/ui/Button';
import CorporateCTA, { defaultSecondaryCta } from '../components/ui/CorporateCTA';
import Reveal from '../components/ui/Reveal';
import { getSolutionImage } from '../data/images';
import '../styles/capsule-lifts.css';

export default function CapsuleLifts() {
  usePageMeta({
    ...pageMeta.solutions,
    title: 'Capsule Lifts | Panoramic Glass Elevators | MTB Lifts',
    description: 'Premium capsule lifts combining modern aesthetics with quality engineering for architecturally distinctive spaces.',
  });

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Solutions', href: '/solutions' },
    { label: 'Capsule Lifts', isCurrent: true },
  ];

  const heroCta = (
    <Button to="/contact" variant="white" size="lg" icon="arrow-right">
      Get a Quote
    </Button>
  );

  const capsuleImage = getSolutionImage('capsule-lifts').contentImage;

  return (
    <>
      <InnerPageHero
        variant="solutions"
        heroImage="capsule-lifts"
        eyebrow="Architectural Elevators"
        title="Capsule Lifts"
        lead="Aesthetic design with premium presence for architecturally distinctive spaces."
        breadcrumbs={breadcrumbs}
        ctaButtons={heroCta}
      />

      <section className="capsule-overview">
        <div className="container">
          <Reveal>
            <div className="capsule-overview-content">
              <span className="eyebrow">Premium Presence</span>
              <h2>Elevating Architectural Design</h2>
              <p>Capsule lifts blend modern visuals with quality engineering, creating a premium presence in architecturally distinctive spaces. MTB Lifts supplies capsule lifts that contribute to the aesthetics of the building while delivering dependable vertical mobility.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="capsule-features">
        <div className="container">
          <Reveal>
            <div className="capsule-features-header">
              <span className="eyebrow">Features</span>
              <h2>Premium Design & Performance</h2>
            </div>
          </Reveal>
          <div className="capsule-features-grid">
            <Reveal>
              <article className="capsule-feature-card">
                <h3>Distinctive Aesthetic Integration</h3>
                <p>Designed to complement modern architectural styles with panoramic views and elegant finishes.</p>
              </article>
            </Reveal>
            <Reveal delay={100}>
              <article className="capsule-feature-card">
                <h3>Premium Visual Presence</h3>
                <p>Creates a striking focal point in lobbies, atriums and premium residential spaces.</p>
              </article>
            </Reveal>
            <Reveal delay={200}>
              <article className="capsule-feature-card">
                <h3>Dependable Vertical Mobility</h3>
                <p>Quality engineering and strict safety standards ensure reliable performance.</p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="capsule-applications">
        <div className="container">
          <Reveal>
            <div className="capsule-applications-header">
              <span className="eyebrow">Applications</span>
              <h2>Ideal For Premium Spaces</h2>
            </div>
          </Reveal>
          <div className="capsule-applications-content">
            <Reveal>
              <ul className="capsule-app-list">
                <li>Hotels and hospitality buildings</li>
                <li>Commercial lobbies and atriums</li>
                <li>Premium residential spaces</li>
                <li>Shopping malls and retail centers</li>
                <li>Corporate headquarters</li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <CorporateCTA
        title="Enhance Your Building's Architecture"
        text="Talk to MTB Lifts about capsule elevator solutions for your architecturally distinctive project."
        primaryCta={(
          <Button to="/contact" variant="white" size="lg" icon="arrow-right">
            Request a Quote
          </Button>
        )}
        secondaryCta={defaultSecondaryCta}
      />
    </>
  );
}
