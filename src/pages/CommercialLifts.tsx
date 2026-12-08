import { usePageMeta } from '../hooks/usePageMeta';
import { pageMeta } from '../data/seo';
import InnerPageHero from '../components/ui/InnerPageHero';
import Button from '../components/ui/Button';
import CorporateCTA, { defaultPrimaryCta, defaultSecondaryCta } from '../components/ui/CorporateCTA';
import Reveal from '../components/ui/Reveal';
import { getSolutionImage } from '../data/images';
import { Link } from 'react-router-dom';
import { Icon } from '../components/svg/Icons';
import VideoPlayer from '../components/ui/VideoPlayer';
import '../styles/commercial-lifts.css';

export default function CommercialLifts() {
  usePageMeta({
    ...pageMeta.solutions,
    title: 'Commercial Lifts | Hospital & Bed Lifts, Goods & Freight Lifts | MTB Lifts',
    description: 'Commercial elevator solutions for hospitals, healthcare facilities, warehouses and industrial environments. Hospital & Bed Lifts and Goods & Freight Lifts.',
  });

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Solutions', href: '/solutions' },
    { label: 'Commercial Lifts', isCurrent: true },
  ];

  const heroCta = (
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
      <Button to="/contact" variant="white" size="lg" icon="arrow-right">
        Request a Consultation
      </Button>
    </div>
  );

  const hospitalImage = getSolutionImage('hospital-lifts').contentImage;
  const goodsImage = getSolutionImage('goods-lifts').contentImage;

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <InnerPageHero
        variant="solutions"
        heroImage="hospital-lifts"
        eyebrow="Commercial Solutions"
        title="Commercial Lifts"
        lead="Reliable vertical mobility solutions for healthcare, industrial and commercial environments."
        breadcrumbs={breadcrumbs}
        ctaButtons={heroCta}
      />

      <section className="commercial-lifts-intro">
        <div className="container">
          <Reveal>
            <div className="commercial-lifts-intro-content">
              <span className="eyebrow">Engineered for Demanding Environments</span>
              <h2>Every Commercial Building Has Unique Requirements</h2>
              <p>Every commercial building has unique transportation requirements. MTB Lifts offers elevator solutions designed around operational demands, building layouts, passenger movement and material handling requirements.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="commercial-video">
        <div className="container">
          <Reveal>
            <VideoPlayer
              src="/images/commercial.mp4"
              title="MTB Lifts Commercial Elevator Showcase"
            />
          </Reveal>
        </div>
      </section>

      <section className="commercial-product-showcase">
        <div className="container">
          <Reveal>
            <div className="showcase-header">
              <span className="eyebrow">Product Portfolio</span>
              <h2>Commercial Elevator Solutions for Every Environment</h2>
            </div>
          </Reveal>
          <div className="showcase-grid">
            <Reveal>
              <article className="showcase-card">
                <div className="showcase-card-image">
                  <img src={hospitalImage} alt="Modern hospital elevator with stretcher accommodation" loading="lazy" />
                  <div className="showcase-card-overlay" />
                </div>
                <div className="showcase-card-body">
                  <h3>Hospital & Bed Lifts</h3>
                  <p>Supporting Healthcare. Moving with Care. Designed for healthcare environments where dependable vertical transportation is essential.</p>
                  <ul className="showcase-highlights">
                    <li>Spacious cabin for beds and stretchers</li>
                    <li>Wide doors for easy movement</li>
                    <li>Hygienic, durable finishes</li>
                  </ul>
                  <button onClick={() => scrollToSection('hospital-bed-lifts')} className="showcase-btn">
                    <span>Explore Details</span>
                    <Icon name="arrow-right" size={18} />
                  </button>
                </div>
              </article>
            </Reveal>
            <Reveal delay={100}>
              <article className="showcase-card">
                <div className="showcase-card-image">
                  <img src={goodsImage} alt="Industrial freight elevator for goods transportation" loading="lazy" />
                  <div className="showcase-card-overlay" />
                </div>
                <div className="showcase-card-body">
                  <h3>Goods & Freight Lifts</h3>
                  <p>Built for Heavy Loads. Engineered for Performance. Reliable transportation of materials, equipment and goods for demanding operations.</p>
                  <ul className="showcase-highlights">
                    <li>Heavy-duty cabin construction</li>
                    <li>Configurable load capacities</li>
                    <li>Durable flooring and finishes</li>
                  </ul>
                  <button onClick={() => scrollToSection('goods-freight-lifts')} className="showcase-btn">
                    <span>Explore Details</span>
                    <Icon name="arrow-right" size={18} />
                  </button>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="commercial-lift-detail" id="hospital-bed-lifts">
        <div className="container">
          <div className="commercial-lift-detail-grid">
            <Reveal className="commercial-lift-detail-content">
              <span className="eyebrow">Product 01</span>
              <h2>Hospital & Bed Lifts</h2>
              <p className="commercial-lift-detail-tagline">Supporting Healthcare. Moving with Care.</p>
              <p className="commercial-lift-detail-desc">
                Designed for healthcare environments where dependable vertical transportation is essential. Hospital lift solutions accommodate patient beds, medical equipment, healthcare professionals and visitors while supporting efficient movement between floors.
              </p>
              <h3>Key Features</h3>
              <ul className="commercial-lift-features">
                <li>Spacious cabin configurations for hospital beds and stretchers.</li>
                <li>Wide door options for easier patient and equipment movement.</li>
                <li>Smooth acceleration and deceleration.</li>
                <li>Durable and easy-to-maintain cabin finishes.</li>
                <li>Appropriate lighting and clear control interfaces.</li>
                <li>Reliable operation for demanding healthcare environments.</li>
                <li>Customizable cabin dimensions based on project requirements.</li>
              </ul>
              <h3>Applications</h3>
              <div className="application-tags">
                <span>Multi-specialty hospitals</span>
                <span>Medical colleges</span>
                <span>Clinics and healthcare centres</span>
                <span>Nursing homes</span>
                <span>Diagnostic centres</span>
              </div>
              <div className="commercial-lift-detail-cta">
                <Button to="/contact" variant="primary" icon="arrow-right">
                  Request Hospital Lift Consultation
                </Button>
              </div>
            </Reveal>
            <Reveal delay={100} className="commercial-lift-detail-image">
              <div className="commercial-lift-image-wrapper">
                <img src={hospitalImage} alt="Modern hospital elevator with spacious cabin for patient transport" loading="lazy" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="commercial-lift-detail commercial-lift-detail-alt" id="goods-freight-lifts">
        <div className="container">
          <div className="commercial-lift-detail-grid">
            <Reveal className="commercial-lift-detail-image">
              <div className="commercial-lift-image-wrapper">
                <img src={goodsImage} alt="Industrial goods and freight lift for material handling" loading="lazy" />
              </div>
            </Reveal>
            <Reveal delay={100} className="commercial-lift-detail-content">
              <span className="eyebrow">Product 02</span>
              <h2>Goods & Freight Lifts</h2>
              <p className="commercial-lift-detail-tagline">Built for Heavy Loads. Engineered for Performance.</p>
              <p className="commercial-lift-detail-desc">
                Commercial and industrial environments require reliable transportation of materials, equipment and goods. Our goods lift solutions are designed to support demanding material-handling operations with practical cabin configurations and durable construction.
              </p>
              <h3>Key Features</h3>
              <ul className="commercial-lift-features">
                <li>Heavy-duty cabin construction.</li>
                <li>Configurable load capacities.</li>
                <li>Spacious cabin dimensions for material handling.</li>
                <li>Durable flooring and interior finishes.</li>
                <li>Suitable door configurations for loading and unloading.</li>
                <li>Reliable operation for frequent transportation cycles.</li>
                <li>Configurable solutions according to building and operational requirements.</li>
              </ul>
              <h3>Applications</h3>
              <div className="application-tags">
                <span>Warehouses and distribution centres</span>
                <span>Manufacturing facilities</span>
                <span>Shopping malls and retail buildings</span>
                <span>Hotels and commercial kitchens</span>
                <span>Industrial facilities</span>
                <span>Hospitals and institutional buildings</span>
              </div>
              <div className="commercial-lift-detail-cta">
                <Button to="/contact" variant="primary" icon="arrow-right">
                  Request Goods Lift Consultation
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="commercial-comparison">
        <div className="container">
          <Reveal>
            <div className="commercial-comparison-header">
              <span className="eyebrow">Comparison</span>
              <h2>Understanding Commercial Lift Requirements</h2>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="comparison-table-wrapper">
              <table className="comparison-table">
                <thead>
                  <tr>
                    <th>Requirement</th>
                    <th>Hospital & Bed Lifts</th>
                    <th>Goods & Freight Lifts</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Primary purpose</strong></td>
                    <td>Patient and medical equipment transportation</td>
                    <td>Goods and material transportation</td>
                  </tr>
                  <tr>
                    <td><strong>Cabin design</strong></td>
                    <td>Bed and stretcher-friendly</td>
                    <td>Cargo and trolley-friendly</td>
                  </tr>
                  <tr>
                    <td><strong>Door configuration</strong></td>
                    <td>Suitable for patient movement</td>
                    <td>Suitable for loading operations</td>
                  </tr>
                  <tr>
                    <td><strong>Interior</strong></td>
                    <td>Hygienic, durable finishes</td>
                    <td>Heavy-duty, durable finishes</td>
                  </tr>
                  <tr>
                    <td><strong>Main priority</strong></td>
                    <td>Patient comfort and operational reliability</td>
                    <td>Load handling and operational efficiency</td>
                  </tr>
                </tbody>
              </table>
              <p className="comparison-note">* Final configurations depend on building dimensions, load requirements, applicable standards and project specifications.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <CorporateCTA
        title="Planning a Commercial Elevator Project?"
        text="Let our team help you identify the right elevator solution for your building and operational requirements."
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
