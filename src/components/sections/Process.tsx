import { processSteps } from '../../data/process';
import SectionHeader from '../ui/SectionHeader';
import Reveal from '../ui/Reveal';

export default function Process() {
  return (
    <section className="section process" id="process">
      <div className="container">
        <SectionHeader
          eyebrow="How We Work"
          title="A Disciplined Six-Step Delivery Process"
          lead="From understanding the site to proactive maintenance — every project follows a rigorous, transparent process."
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
  );
}
