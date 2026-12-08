import TechnologyVisual from '../svg/TechnologyVisual';
import Button from '../ui/Button';
import SectionHeader from '../ui/SectionHeader';
import Reveal from '../ui/Reveal';

const telemetry = [
  'Real-time elevator performance tracking',
  'Instant fault alerts & notifications',
  'Maintenance schedule visibility',
  'Equipment health monitoring',
];

export default function Technology() {
  return (
    <section className="section technology" id="technology">
      <div className="container">
        <div className="technology-inner">
          <Reveal className="technology-copy">
            <SectionHeader
              align="left"
              eyebrow="Technology"
              title={
                <>
                  IoT-enabled smart monitoring for <em>predictive care</em>
                </>
              }
              lead="Every MTB Lifts installation can be connected to our IoT-enabled smart monitoring platform — real-time tracking of elevator performance, fault alerts, maintenance schedules and operational health for improved reliability and reduced downtime."
            />
            <ul className="check-list">
              {telemetry.map(item => (
                <li key={item}>
                  <span className="check-dot" aria-hidden="true">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="technology-cta">
              <Button to="/technology" variant="primary" icon="arrow-right">
                Discover our technology
              </Button>
            </div>
          </Reveal>
          <Reveal delay={120} className="technology-art">
            <TechnologyVisual />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
