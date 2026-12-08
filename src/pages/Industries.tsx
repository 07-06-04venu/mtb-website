import { usePageMeta } from '../hooks/usePageMeta';
import { pageMeta } from '../data/seo';
import { industries } from '../data/industries';
import InnerPageHero from '../components/ui/InnerPageHero';
import { Icon, type IconName } from '../components/svg/Icons';
import Reveal from '../components/ui/Reveal';
import CorporateCTA from '../components/ui/CorporateCTA';
import Button from '../components/ui/Button';

const industryIcons: Record<string, IconName> = {
  residential: 'home',
  commercial: 'building',
  healthcare: 'medical',
  hospitality: 'sparkle',
  industrial: 'factory',
};

export default function Industries() {
  usePageMeta(pageMeta.industries);

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Industries', isCurrent: true },
  ];

  const heroCta = (
    <Button to="/contact" variant="white" size="lg" icon="arrow-right">
      Get a Quote
    </Button>
  );

  return (
    <>
      <InnerPageHero
        variant="industries"
        eyebrow="Industries We Serve"
        title="Vertical Transportation for Every Sector"
        lead="Residential, commercial, healthcare, hospitality and industrial — safe, reliable and innovative systems that meet the evolving needs of the sectors we serve."
        breadcrumbs={breadcrumbs}
        ctaButtons={heroCta}
      />

      <section className="section industries-detail">
        <div className="container">
          <div className="industry-detail-list">
            {industries.map((industry, i) => (
              <Reveal key={industry.id} delay={i * 80}>
                <article className="industry-detail-card">
                  <span className="industry-icon">
                    <Icon name={industryIcons[industry.id] ?? 'building'} size={30} />
                  </span>
                  <div className="industry-detail-copy">
                    <span className="eyebrow">
                      {String(i + 1).padStart(2, '0')} / {String(industries.length).padStart(2, '0')}
                    </span>
                    <h2 className="h2">{industry.title}</h2>
                    <p>{industry.description}</p>
                    <p className="industry-focus">Focus: {industry.focus}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="section-cta-row">
            <Button to="/solutions" variant="outline" size="lg" icon="arrow-right">
              Match a solution to your sector
            </Button>
          </div>
        </div>
      </section>

      <CorporateCTA
        title="Elevator solutions tailored to your industry"
        text="Every sector has unique vertical transportation needs. Let MTB Lifts design a solution that fits your building, budget, and operational requirements."
        primaryCta={
          <Button to="/solutions" variant="primary" size="lg" icon="arrow-right">
            Explore Solutions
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
