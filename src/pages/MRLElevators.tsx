import { usePageMeta } from '../hooks/usePageMeta';
import { pageMeta } from '../data/seo';
import InnerPageHero from '../components/ui/InnerPageHero';
import Button from '../components/ui/Button';
import CorporateCTA from '../components/ui/CorporateCTA';
import Reveal from '../components/ui/Reveal';
import { getSolutionImage } from '../data/images';
import { Icon } from '../components/svg/Icons';
import VideoPlayer from '../components/ui/VideoPlayer';
import '../styles/mrl-elevators.css';

export default function MRLElevators() {
  usePageMeta({
    ...pageMeta.solutions,
    title: 'MRL Elevators | Machine Room-Less Technology | MTB Lifts',
    description: 'Advanced Machine Room-Less elevator technology - gearless traction, energy-efficient, space-optimizing solutions for modern high-performance buildings.',
  });

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Solutions', href: '/solutions' },
    { label: 'MRL Elevators', isCurrent: true },
  ];

  const heroCta = (
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
      <Button to="/contact" variant="white" size="lg" icon="arrow-right">
        Request a Consultation
      </Button>
    </div>
  );

  const mrlImage = getSolutionImage('mrl-elevators').contentImage;

  return (
    <>
      <InnerPageHero
        variant="solutions"
        heroImage="mrl-elevators"
        eyebrow="Machine Room-Less Technology"
        title="MRL Elevators – Machine Room-Less Technology"
        lead="Engineered for Height. Designed for Efficiency."
        breadcrumbs={breadcrumbs}
        ctaButtons={heroCta}
      />

      <section className="mrl-overview">
        <div className="container">
          <Reveal>
            <div className="mrl-overview-content">
              <span className="eyebrow">Advanced Vertical Mobility</span>
              <h2>Intelligent Technology. Exceptional Performance.</h2>
              <p>Experience advanced vertical mobility with MTB Lifts' Machine Room-Less elevator technology. Designed to eliminate the need for a separate machine room, MRL elevators integrate compact, high-efficiency machinery within the elevator shaft, optimizing valuable building space while delivering smooth, reliable and energy-conscious performance.</p>
              <p>With advanced gearless traction technology, intelligent control systems and modern engineering, MRL elevators offer an efficient solution for contemporary residential and commercial developments, with high-performance configurations available according to project requirements.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mrl-video">
        <div className="container">
          <Reveal>
            <VideoPlayer
              src="/images/mrl.mp4"
              title="MTB Lifts MRL Elevator Showcase"
            />
          </Reveal>
        </div>
      </section>

      <section className="mrl-features">
        <div className="container">
          <Reveal>
            <div className="mrl-features-header">
              <span className="eyebrow">Major Advantages</span>
              <h2>Premium Features for Modern Buildings</h2>
            </div>
          </Reveal>
          <div className="mrl-features-grid">
            <Reveal>
              <article className="mrl-feature-card">
                <div className="mrl-feature-icon">
                  <Icon name="building" size={32} />
                </div>
                <h3>Designed for High-Rise Applications</h3>
                <p>Advanced elevator configurations designed to support demanding vertical transportation requirements in suitable multi-storey and high-rise buildings.</p>
              </article>
            </Reveal>
            <Reveal delay={50}>
              <article className="mrl-feature-card">
                <div className="mrl-feature-icon">
                  <Icon name="arrow-up" size={32} />
                </div>
                <h3>High-Speed Performance</h3>
                <p>Engineered for efficient passenger movement, with speed configurations selected according to building height, traffic and project requirements.</p>
              </article>
            </Reveal>
            <Reveal delay={100}>
              <article className="mrl-feature-card">
                <div className="mrl-feature-icon">
                  <Icon name="layers" size={32} />
                </div>
                <h3>Machine Room-Less Design</h3>
                <p>Eliminates the need for a separate machine room by integrating compact elevator machinery within the shaft, helping architects and builders optimize building space.</p>
              </article>
            </Reveal>
            <Reveal delay={150}>
              <article className="mrl-feature-card">
                <div className="mrl-feature-icon">
                  <Icon name="gauge" size={32} />
                </div>
                <h3>Energy-Efficient Technology</h3>
                <p>Advanced gearless permanent magnet motor technology and intelligent VVVF control can improve operating efficiency and deliver smooth acceleration and deceleration.</p>
              </article>
            </Reveal>
            <Reveal delay={200}>
              <article className="mrl-feature-card">
                <div className="mrl-feature-icon">
                  <Icon name="leaf" size={32} />
                </div>
                <h3>Eco-Friendly Engineering</h3>
                <p>Energy-conscious components, efficient standby operation and optional regenerative drive technology can help reduce energy consumption and environmental impact.</p>
              </article>
            </Reveal>
            <Reveal delay={250}>
              <article className="mrl-feature-card">
                <div className="mrl-feature-icon">
                  <Icon name="check" size={32} />
                </div>
                <h3>Smooth and Comfortable Ride</h3>
                <p>Precision control technology supports comfortable acceleration, accurate floor leveling, reduced vibration and quiet operation.</p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mrl-sustainability">
        <div className="container">
          <div className="mrl-sustainability-grid">
            <Reveal className="mrl-sustainability-content">
              <span className="eyebrow">Sustainability</span>
              <h2>Moving Towards a Greener Tomorrow</h2>
              <p>At MTB Lifts, efficient engineering and responsible building design go hand in hand. Our MRL elevator solutions focus on optimized space utilization, energy-conscious drive technology and intelligent operation to support more sustainable buildings.</p>
              <ul className="mrl-sustainability-list">
                <li>Reduced building space requirements.</li>
                <li>High-efficiency gearless motor options.</li>
                <li>Regenerative energy recovery where available.</li>
                <li>Energy-saving LED lighting.</li>
                <li>Intelligent standby operation where supported.</li>
                <li>Reduced reliance on separate machine-room construction.</li>
              </ul>
            </Reveal>
            <Reveal delay={100} className="mrl-sustainability-image">
              <div className="mrl-image-wrapper">
                <img src={mrlImage} alt="Sustainable elevator technology for green buildings" loading="lazy" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mrl-applications">
        <div className="container">
          <Reveal>
            <div className="mrl-applications-header">
              <span className="eyebrow">Applications</span>
              <h2>Engineered for Modern Buildings</h2>
              <p className="mrl-applications-subtitle">Versatile MRL elevator solutions designed to meet the performance, efficiency and space requirements of modern architecture.</p>
            </div>
          </Reveal>
          <div className="mrl-applications-compact">
            <Reveal>
              <article className="mrl-app-compact-card">
                <div className="mrl-app-compact-icon">
                  <Icon name="home" size={28} />
                </div>
                <div>
                  <h3>Residential</h3>
                  <p>Modern apartments and high-rise residential developments.</p>
                </div>
              </article>
            </Reveal>
            <Reveal delay={50}>
              <article className="mrl-app-compact-card">
                <div className="mrl-app-compact-icon">
                  <Icon name="building" size={28} />
                </div>
                <div>
                  <h3>Commercial</h3>
                  <p>Corporate offices and premium commercial buildings.</p>
                </div>
              </article>
            </Reveal>
            <Reveal delay={100}>
              <article className="mrl-app-compact-card">
                <div className="mrl-app-compact-icon">
                  <Icon name="globe" size={28} />
                </div>
                <div>
                  <h3>Hospitality</h3>
                  <p>Hotels and mixed-use developments.</p>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <CorporateCTA
        title="Looking for a Smarter Vertical Mobility Solution?"
        text="Discover how MTB Lifts MRL technology can complement your building design with efficient space utilization, modern engineering and reliable vertical transportation."
        primaryCta={(
          <Button to="/contact" variant="white" size="lg" icon="arrow-right">
            Request a Consultation
          </Button>
        )}
        secondaryCta={(
          <Button to="/contact" variant="ghost" size="lg" icon="arrow-right">
            Get a Quote
          </Button>
        )}
      />
    </>
  );
}
