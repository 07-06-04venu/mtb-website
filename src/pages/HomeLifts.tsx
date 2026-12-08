import { usePageMeta } from '../hooks/usePageMeta';
import { pageMeta } from '../data/seo';
import InnerPageHero from '../components/ui/InnerPageHero';
import Button from '../components/ui/Button';
import CorporateCTA, { defaultPrimaryCta, defaultSecondaryCta } from '../components/ui/CorporateCTA';
import Reveal from '../components/ui/Reveal';
import { getSolutionImage } from '../data/images';
import VideoPlayer from '../components/ui/VideoPlayer';
import '../styles/home-lifts.css';

export default function HomeLifts() {
  usePageMeta({
    ...pageMeta.solutions,
    title: 'Home Lifts | Rope-Driven & Belt-Driven Residential Elevators | MTB Lifts',
    description: 'Premium residential home lifts - Rope-driven and belt-driven technologies. Minimal pit requirements, space-efficient design, custom cabin options for modern homes.',
  });

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Solutions', href: '/solutions' },
    { label: 'Home Lifts', isCurrent: true },
  ];

  const heroCta = (
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
      <Button to="/contact" variant="white" size="lg" icon="arrow-right">
        Request a Consultation
      </Button>
    </div>
  );

  const ropeDrivenImage = getSolutionImage('home-lifts').contentImage;
  const beltDrivenImage = getSolutionImage('belt-driven-home-lifts').contentImage;

  return (
    <>
      <InnerPageHero
        variant="solutions"
        heroImage="home-lifts"
        eyebrow="Residential Solutions"
        title="Home Lifts – Designed Around Your Home"
        lead="Discover two innovative residential elevator technologies designed to maximize comfort, space and architectural flexibility."
        breadcrumbs={breadcrumbs}
        ctaButtons={heroCta}
      />

      <section className="home-lifts-intro">
        <div className="container">
          <Reveal>
            <div className="home-lifts-intro-content">
              <span className="eyebrow">Two Technologies. One Vision.</span>
              <h2>Choose the Right Solution for Your Home</h2>
              <p>MTB Lifts offers two distinct home lift technologies, each engineered to meet different architectural requirements and lifestyle preferences. Both deliver premium safety, comfort and reliability.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="home-lifts-video">
        <div className="container">
          <Reveal>
            <VideoPlayer
              src="/images/home-lift.mp4"
              title="MTB Lifts Home Elevator Showcase"
            />
          </Reveal>
        </div>
      </section>

      <section className="home-lift-tech" id="rope-driven">
        <div className="container">
          <div className="home-lift-tech-grid">
            <Reveal className="home-lift-tech-content">
              <span className="eyebrow">Technology 01</span>
              <h2>Rope-Driven Home Lifts</h2>
              <p className="home-lift-tech-tagline">Smart Engineering. Minimal Space Requirements.</p>
              <p className="home-lift-tech-desc">
                Experience reliable residential mobility with advanced rope-driven elevator technology. Thoughtfully engineered to accommodate homes with limited structural space, offering minimal pit requirements and reduced overhead requirements, subject to the selected model's specifications.
              </p>
              <h3>Key Advantages</h3>
              <ul className="home-lift-advantages">
                <li>Minimal pit requirements.</li>
                <li>Reduced overhead requirements.</li>
                <li>Designed for residential buildings.</li>
                <li>Smooth and reliable operation.</li>
                <li>Premium cabin customization.</li>
                <li>Efficient use of available building space.</li>
              </ul>
              <div className="home-lift-tech-cta">
                <Button to="/contact" variant="primary" icon="arrow-right">
                  Explore Rope-Driven Lifts
                </Button>
              </div>
            </Reveal>
            <Reveal delay={100} className="home-lift-tech-image">
              <div className="home-lift-image-wrapper">
                <img src={ropeDrivenImage} alt="Premium rope-driven home lift installation in modern residential setting" loading="lazy" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="home-lift-tech home-lift-tech-alt" id="belt-driven">
        <div className="container">
          <div className="home-lift-tech-grid">
            <Reveal className="home-lift-tech-image">
              <div className="home-lift-image-wrapper">
                <img src={beltDrivenImage} alt="Spacious belt-driven home lift cabin with elegant interior design" loading="lazy" />
              </div>
            </Reveal>
            <Reveal delay={100} className="home-lift-tech-content">
              <span className="eyebrow">Technology 02</span>
              <h2>Belt-Driven Home Lifts</h2>
              <p className="home-lift-tech-tagline">More Cabin Space. Smarter Space Utilization.</p>
              <p className="home-lift-tech-desc">
                Discover advanced belt-driven home lift technology designed to make better use of available installation space. Its compact engineering allows more flexibility in cabin dimensions, delivering a spacious and comfortable residential elevator experience.
              </p>
              <h3>Key Advantages</h3>
              <ul className="home-lift-advantages">
                <li>Advanced belt-driven technology.</li>
                <li>Space-efficient installation design.</li>
                <li>More usable cabin space within suitable shaft dimensions.</li>
                <li>Smooth and quiet travel.</li>
                <li>Modern and elegant cabin designs.</li>
                <li>Intelligent engineering for contemporary homes.</li>
              </ul>
              <div className="home-lift-tech-cta">
                <Button to="/contact" variant="primary" icon="arrow-right">
                  Explore Belt-Driven Lifts
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="home-lift-comparison">
        <div className="container">
          <Reveal>
            <div className="home-lift-comparison-header">
              <span className="eyebrow">Comparison</span>
              <h2>Choose the Right Home Lift Technology</h2>
              <p>Compare key features to determine which technology best suits your home's requirements.</p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="comparison-table-wrapper">
              <table className="comparison-table">
                <thead>
                  <tr>
                    <th>Feature</th>
                    <th>Rope-Driven</th>
                    <th>Belt-Driven</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Technology</strong></td>
                    <td>Rope-driven system</td>
                    <td>Belt-driven system</td>
                  </tr>
                  <tr>
                    <td><strong>Pit requirements</strong></td>
                    <td>Minimal, model-dependent</td>
                    <td>Model-dependent</td>
                  </tr>
                  <tr>
                    <td><strong>Overhead requirements</strong></td>
                    <td>Reduced, model-dependent</td>
                    <td>Model-dependent</td>
                  </tr>
                  <tr>
                    <td><strong>Space utilization</strong></td>
                    <td>Compact installation options</td>
                    <td>Space-efficient cabin design</td>
                  </tr>
                  <tr>
                    <td><strong>Cabin design</strong></td>
                    <td>Customizable</td>
                    <td>More usable cabin space where configuration permits</td>
                  </tr>
                </tbody>
              </table>
              <p className="comparison-note">* Only publish technical specifications verified against MTB Lifts product documentation. Specifications are model-dependent and subject to site conditions.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <CorporateCTA
        title="Request a Home Lift Consultation"
        text="Our experts will assess your space, understand your requirements, and recommend the ideal home lift solution for your residence."
        primaryCta={(
          <Button to="/contact" variant="white" size="lg" icon="arrow-right">
            Request a Consultation
          </Button>
        )}
        secondaryCta={defaultSecondaryCta}
      />
    </>
  );
}
