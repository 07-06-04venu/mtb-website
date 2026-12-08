import { usePageMeta } from '../hooks/usePageMeta';
import { pageMeta } from '../data/seo';
import { services } from '../data/services';
import { processSteps } from '../data/process';
import InnerPageHero from '../components/ui/InnerPageHero';
import { Icon, type IconName } from '../components/svg/Icons';
import Reveal from '../components/ui/Reveal';
import SectionHeader from '../components/ui/SectionHeader';
import CorporateCTA from '../components/ui/CorporateCTA';
import Button from '../components/ui/Button';

const serviceIcons: Record<string, IconName> = {
  'new-installation': 'elevator',
  'design-customization': 'sliders',
  'testing-commissioning': 'shield-check',
  amc: 'calendar',
  'preventive-maintenance': 'refresh',
  modernization: 'cog',
  'spare-parts-support': 'wrench',
  'breakdown-support': 'life-buoy',
  'iot-monitoring': 'activity',
};

export default function Services() {
  usePageMeta(pageMeta.services);

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Services', isCurrent: true },
  ];

  const heroCta = (
    <Button to="/contact" variant="white" size="lg" icon="arrow-right">
      Get a Quote
    </Button>
  );

  return (
    <>
      <InnerPageHero
        variant="services"
        eyebrow="Our Services"
        title="Lifecycle Care, From Installation to Support"
        lead="Comprehensive elevator and automation solutions combining engineering expertise, trusted supplier partnerships and advanced IoT-driven technology — all under one accountable partner."
        breadcrumbs={breadcrumbs}
        ctaButtons={heroCta}
      />

      <section className="section services">
        <div className="container">
          <div className="service-detail-grid">
            {services.map((service, i) => (
              <Reveal key={service.id} delay={i * 90}>
                <article className="service-detail-card">
                  <div className="service-detail-head">
                    <span className="service-icon">
                      <Icon name={serviceIcons[service.id] ?? 'cog'} size={24} />
                    </span>
                    <h2 className="service-detail-title">{service.title}</h2>
                  </div>
                  <p className="service-detail-summary">{service.summary}</p>
                  <dl className="service-detail-facts">
                    <div>
                      <dt>What we provide</dt>
                      <dd>{service.provides}</dd>
                    </div>
                    <div>
                      <dt>Why it matters</dt>
                      <dd>{service.why}</dd>
                    </div>
                    <div>
                      <dt>Your benefit</dt>
                      <dd>{service.benefit}</dd>
                    </div>
                  </dl>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section process">
        <div className="container">
          <SectionHeader
            eyebrow="How We Work"
            title="A Disciplined Six-Step Delivery Process"
            lead="The same rigorous process behind every MTB Lifts project."
          />
          <ol className="process-grid">
            {processSteps.map((step, i) => (
              <Reveal key={step.step} delay={i * 90} className="process-item">
                <li className="process-card">
                  <span className="process-step">{step.step}</span>
                  <h3 className="process-title">{step.title}</h3>
                  <p className="process-text">{step.description}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CorporateCTA
        title="Ready to discuss your service requirements?"
        text="From new installations to 24×7 breakdown support — MTB Lifts delivers lifecycle care for every elevator. Contact us for a custom service plan."
        primaryCta={
          <Button to="/contact" variant="primary" size="lg" icon="arrow-right">
            Get a Service Quote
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
