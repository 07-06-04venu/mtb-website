import { companyValues } from '../../data/values';
import { Icon, type IconName } from '../svg/Icons';
import SectionHeader from '../ui/SectionHeader';
import Reveal from '../ui/Reveal';

const valueIcons: Record<string, IconName> = {
  Integrity: 'scale',
  Innovation: 'lightbulb',
  Quality: 'badge-check',
  'Customer Focus': 'users',
  Reliability: 'shield-check',
  Sustainability: 'leaf',
};

export default function Values() {
  return (
    <section className="section values">
      <div className="container">
        <SectionHeader
          eyebrow="The Company Values"
          title="What Defines How We Serve"
          lead="Our values define who we are and how we serve our clients — in every project, from installation to ongoing support."
        />
        <div className="values-grid">
          {companyValues.map((value, i) => (
            <Reveal key={value.title} delay={i * 90}>
              <article className="value-card">
                <span className="value-icon">
                  <Icon name={valueIcons[value.title] ?? 'award'} size={26} />
                </span>
                <h3 className="value-card-title">{value.title}</h3>
                <p className="value-card-text">{value.detail}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
