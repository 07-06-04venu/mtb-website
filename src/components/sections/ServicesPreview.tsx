import { services } from '../../data/services';
import { Icon, type IconName } from '../svg/Icons';
import SectionHeader from '../ui/SectionHeader';
import Button from '../ui/Button';
import Reveal from '../ui/Reveal';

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

export default function ServicesPreview() {
  return (
    <section className="section services" id="services">
      <div className="container">
        <SectionHeader
          eyebrow="Our Services"
          title="Lifecycle Care, From Installation to Support"
          lead="Comprehensive elevator and automation solutions combining engineering expertise, trusted supplier partnerships and advanced IoT-driven technology."
        />
        <div className="services-grid">
          {services.map((service, i) => (
            <Reveal key={service.id} delay={i * 90}>
              <article className="service-card">
                <span className="service-icon">
                  <Icon name={serviceIcons[service.id] ?? 'cog'} size={24} />
                </span>
                <h3 className="service-card-title">{service.title}</h3>
                <p className="service-card-text">{service.summary}</p>
                <ul className="service-highlights">
                  {service.highlights?.slice(0, 3).map((h, idx) => (
                    <li key={idx}>{h}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="section-cta-row">
          <Button to="/services" variant="outline" size="lg" icon="arrow-right">
            Explore all services
          </Button>
        </div>
      </div>
    </section>
  );
}
