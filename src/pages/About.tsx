import { usePageMeta } from '../hooks/usePageMeta';
import { pageMeta } from '../data/seo';
import InnerPageHero from '../components/ui/InnerPageHero';
import Reveal from '../components/ui/Reveal';
import SectionHeader from '../components/ui/SectionHeader';
import CeoMessage from '../components/sections/CeoMessage';
import Values from '../components/sections/Values';
import Stats from '../components/sections/Stats';
import CorporateCTA from '../components/ui/CorporateCTA';
import { company } from '../data/company';

const milestones = [
  {
    year: '2006',
    title: 'The Journey Begins',
    text: 'MTB Lifts begins delivering reliable, safe and innovative elevator solutions across residential, commercial, hospital and industrial sectors.',
  },
  {
    year: '2017',
    title: 'Incorporation',
    text: 'The company is incorporated as MTB Lifts Private Limited, strengthening its commitment to quality, professionalism and customer satisfaction.',
  },
  {
    year: 'Today',
    title: 'A Trusted Industry Name',
    text: 'With 1,500+ successful elevator installations and ongoing maintenance support, MTB Lifts is a trusted partner for installation, modernization, AMC, preventive maintenance and 24×7 breakdown support.',
  },
];

export default function About() {
  usePageMeta(pageMeta.about);

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'About', isCurrent: true },
  ];

  const heroCta = (
    <a href="https://wa.me/919100174777" target="_blank" rel="noopener noreferrer" className="btn btn--white btn--lg">
      Chat on WhatsApp
    </a>
  );

  return (
    <>
      <InnerPageHero
        variant="about"
        eyebrow="About MTB Lifts"
        title="A Trusted Name in the Elevator Industry"
        lead="Safe, reliable and future-ready vertical transportation — delivered with precision engineering and dependable service since 2006."
        breadcrumbs={breadcrumbs}
        ctaButtons={heroCta}
      />

      <section className="section about-intro">
        <div className="container">
          <div className="about-intro-grid">
            <Reveal className="about-intro-content">
              <span className="eyebrow">ABOUT MTB LIFTS</span>
              <h1>Engineering Vertical Mobility Since 2006</h1>
              <p>
                MTB Lifts is dedicated to delivering reliable, innovative and thoughtfully engineered vertical mobility solutions. With a strong foundation in elevator engineering, we combine modern technology, quality components and dependable service to meet the evolving needs of residential, commercial and industrial buildings.
              </p>
              <p>
                From consultation and design to installation, maintenance and modernization, our commitment is to safety, performance and lasting customer satisfaction.
              </p>
              <div className="about-intro-cta">
                <a href="/solutions" className="btn btn--primary btn--lg">
                  Explore Our Solutions
                </a>
              </div>
            </Reveal>
            <Reveal delay={120} className="about-intro-image">
            <div className="about-intro-image-wrapper">
              <img src="/images/about us image.png" alt="Premium elevator installation by MTB Lifts" loading="lazy" />
            </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Stats />

      <section className="section milestones">
        <div className="container">
          <SectionHeader eyebrow="Milestones" title="Key Moments in Our Journey" />
          <ol className="milestone-list">
            {milestones.map((m, i) => (
              <Reveal key={m.year} delay={i * 110}>
                <li className="milestone-card">
                  <span className="milestone-year">{m.year}</span>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CeoMessage />
      <Values />

      <CorporateCTA
        title="Partner with a company that puts safety and service first"
        text="MTB Lifts has been delivering elevator solutions since 2006. Whether you're planning a new installation, modernizing an existing system, or need reliable maintenance — we're ready to help."
        primaryCta={
          <a href="/contact" className="btn btn--primary btn--lg" style={{ display: 'inline-flex' }}>
            Get in Touch
          </a>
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
