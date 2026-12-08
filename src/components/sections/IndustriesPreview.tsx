import { industries } from '../../data/industries';
import { Icon, type IconName } from '../svg/Icons';
import SectionHeader from '../ui/SectionHeader';
import Button from '../ui/Button';
import Reveal from '../ui/Reveal';

const industryIcons: Record<string, IconName> = {
  residential: 'home',
  commercial: 'building',
  healthcare: 'medical',
  hospitality: 'sparkle',
  industrial: 'factory',
};

export default function IndustriesPreview() {
  return (
    <section className="section industries" id="industries">
      <div className="container">
        <SectionHeader
          eyebrow="Industries We Serve"
          title="Built for the sectors that move society"
          lead="Residential, commercial, healthcare, hospitality and industrial — vertical transportation systems that meet the evolving needs of every sector we serve."
        />
        <div className="industries-grid">
          {industries.map((industry, i) => (
            <Reveal key={industry.id} delay={i * 70}>
              <article className="industry-card">
                <span className="industry-icon">
                  <Icon name={industryIcons[industry.id] ?? 'building'} size={28} />
                </span>
                <h3 className="industry-card-title">{industry.title}</h3>
                <p className="industry-card-text">{industry.description}</p>
                <p className="industry-card-focus">{industry.focus}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="section-cta-row">
          <Button to="/industries" variant="outline" size="lg" icon="arrow-right">
            Learn how we serve each sector
          </Button>
        </div>
      </div>
    </section>
  );
}
