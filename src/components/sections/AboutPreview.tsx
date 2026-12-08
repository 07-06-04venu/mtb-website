import { Link } from 'react-router-dom';
import { Icon } from '../svg/Icons';
import SectionHeader from '../ui/SectionHeader';
import Button from '../ui/Button';
import Reveal from '../ui/Reveal';

const timeline = [
  {
    year: '2006',
    title: 'The Journey Begins',
    text: 'MTB Lifts starts delivering reliable, safe and innovative elevator solutions across residential, commercial, hospital and industrial sectors.',
  },
  {
    year: '2017',
    title: 'Incorporation',
    text: 'The company is incorporated as MTB Lifts Private Limited, strengthening its commitment to quality, professionalism and customer satisfaction.',
  },
  {
    year: 'Today',
    title: '1,500+ Installations',
    text: 'A trusted partner for installation, modernization, AMC, preventive maintenance and 24×7 breakdown support — with IoT-enabled smart monitoring.',
  },
];

export default function AboutPreview() {
  return (
    <section className="section about-preview" id="about">
      <div className="container about-inner">
        <Reveal className="about-copy">
          <SectionHeader
            align="left"
            eyebrow="About MTB Lifts"
            title="A Trusted Name in the Elevator Industry"
            lead="Established in 2006 and incorporated in 2017, MTB Lifts delivers customized elevator solutions using premium-quality components, modern design practices and strict safety standards."
          />
          <p className="about-text">
            Today we specialize in belt-driven home lifts and machine room-less (MRL) elevators —
            compact, energy-efficient and smooth-operating solutions designed for modern buildings.
            Our focus on innovation, quality and responsive after-sales service has helped us build
            long-term relationships with customers.
          </p>
          <div className="about-cta">
            <Button to="/about" variant="primary" icon="arrow-right">
              More about us
            </Button>
          </div>
        </Reveal>
        <Reveal delay={120} className="about-timeline">
          <ol className="timeline">
            {timeline.map((item, i) => (
              <li key={item.year} className="timeline-item">
                <span className="timeline-dot" aria-hidden="true" />
                <div className="timeline-card">
                  <span className="timeline-year">{item.year}</span>
                  <h3 className="timeline-title">{item.title}</h3>
                  <p className="timeline-text">{item.text}</p>
                </div>
                {i < timeline.length - 1 && <span className="timeline-line" aria-hidden="true" />}
              </li>
            ))}
          </ol>
          <Link to="/about" className="text-link">
            Read the full company story
            <Icon name="arrow-right" size={15} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
