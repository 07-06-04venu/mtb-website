import { usePageMeta } from '../hooks/usePageMeta';
import { pageMeta } from '../data/seo';
import InnerPageHero from '../components/ui/InnerPageHero';
import TechnologyVisual from '../components/svg/TechnologyVisual';
import TechnologyFeatures from '../components/sections/TechnologyFeatures';
import Reveal from '../components/ui/Reveal';
import SectionHeader from '../components/ui/SectionHeader';
import CorporateCTA from '../components/ui/CorporateCTA';
import Button from '../components/ui/Button';
import VideoPlayer from '../components/ui/VideoPlayer';

export default function Technology() {
  usePageMeta(pageMeta.technology);

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Technology', isCurrent: true },
  ];

  const heroCta = (
    <Button to="/contact" variant="white" size="lg" icon="arrow-right">
      Get a Quote
    </Button>
  );

  return (
    <>
      <InnerPageHero
        variant="technology"
        eyebrow="Technology"
        title="IoT-Enabled Smart Monitoring for Proactive Elevator Care"
        lead="Real-time tracking of elevator performance, fault alerts, maintenance schedules and operational health — improving reliability and reducing downtime."
        breadcrumbs={breadcrumbs}
        ctaButtons={heroCta}
      />

      <section className="section technology technology--premium" id="technology">
        <div className="container">
          <div className="technology-premium-grid">
            <div className="technology-content">
              <Reveal>
                <SectionHeader
                  align="left"
                  eyebrow="Technology"
                  title={
                    <>
                      IoT-enabled smart monitoring for <em>predictive care</em>
                    </>
                  }
                  lead="Every MTB Lifts installation can be connected to an IoT-enabled monitoring platform for real-time visibility, fault alerts, maintenance intelligence and equipment health."
                />
              </Reveal>

              <Reveal delay={100}>
                <TechnologyFeatures />
              </Reveal>

              <Reveal delay={200}>
                <div className="technology-cta">
                  <Button to="/technology" variant="primary" icon="arrow-right">
                    Discover our technology
                  </Button>
                </div>
              </Reveal>
            </div>

            <div className="technology-visual-column">
              <Reveal delay={80} className="technology-visual-wrapper">
                <TechnologyVisual />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section technology-video">
        <div className="container">
          <Reveal>
            <h2 className="technology-video-title">MTB Lifts Technology Showcase</h2>
            <VideoPlayer
              src="/images/mtl-technology.mp4"
              title="MTB Lifts Technology Showcase"
            />
          </Reveal>
        </div>
      </section>

      <section className="section technology-features">
        <div className="container">
          <Reveal>
            <SectionHeader
              eyebrow="What the Platform Tracks"
              title="Four Signals, One Clear Picture"
              lead="Our IoT-enabled platform brings the elevator and its service data together in one view."
            />
          </Reveal>
          <div className="tech-feature-grid">
            <Reveal delay={80}>
              <article className="tech-feature-card">
                <span className="tech-feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="26" height="26">
                    <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                </span>
                <h3>Performance Tracking</h3>
                <p>Continuous, real-time visibility into how each elevator is performing.</p>
              </article>
            </Reveal>
            <Reveal delay={160}>
              <article className="tech-feature-card">
                <span className="tech-feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="26" height="26">
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                  </svg>
                </span>
                <h3>Fault Alerts</h3>
                <p>Instant notifications when a fault occurs, so response can start immediately.</p>
              </article>
            </Reveal>
            <Reveal delay={240}>
              <article className="tech-feature-card">
                <span className="tech-feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="26" height="26">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </span>
                <h3>Maintenance Schedules</h3>
                <p>Clear visibility into upcoming service windows and maintenance plans.</p>
              </article>
            </Reveal>
            <Reveal delay={320}>
              <article className="tech-feature-card">
                <span className="tech-feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="26" height="26">
                    <path d="M4 14s1-2 4-2 6 1 6 1" />
                    <line x1="18" y1="0" x2="18" y2="4" />
                    <line x1="6" y1="20" x2="6" y2="24" />
                  </svg>
                </span>
                <h3>Equipment Health</h3>
                <p>Operational health signals that support predictive maintenance and reduced downtime.</p>
              </article>
            </Reveal>
          </div>

          <Reveal delay={400}>
            <div className="technology-banner">
              <h2>Predictive Maintenance, Fewer Surprises</h2>
              <p>
                Continuous monitoring enables predictive maintenance \u2014 minimizing downtime and
                improving overall system reliability across your building.
              </p>
              <Button to="/contact" variant="accent" size="lg" icon="arrow-right">
                Discuss IoT for your elevators
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <CorporateCTA
        title="Ready to add smart monitoring to your elevators?"
        text="MTB Lifts integrates IoT sensors and cloud analytics into new installations and existing fleets. Talk to us about a pilot project."
        primaryCta={
          <Button to="/contact" variant="primary" size="lg" icon="arrow-right">
            Start IoT Discussion
          </Button>
        }
        secondaryCta={
          <a href="https://wa.me/919100174777" target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--lg">
            Chat on WhatsApp
          </a>
        }
      />
    </>
  );
}
