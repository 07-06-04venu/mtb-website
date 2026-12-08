import { usePageMeta } from '../hooks/usePageMeta';
import { pageMeta } from '../data/seo';
import { products } from '../data/products';
import InnerPageHero from '../components/ui/InnerPageHero';
import ImageContentSection from '../components/ui/ImageContentSection';
import BenefitList from '../components/ui/BenefitList';
import ApplicationList from '../components/ui/ApplicationList';
import CorporateCTA, { defaultPrimaryCta, defaultSecondaryCta } from '../components/ui/CorporateCTA';
import Reveal from '../components/ui/Reveal';
import Button from '../components/ui/Button';
import VideoPlayer from '../components/ui/VideoPlayer';
import { getSolutionImage } from '../data/images';

/**
 * Generate meaningful alt text for each solution image
 */
function getImageAlt(id: string, title: string): string {
  const altMap: Record<string, string> = {
    'home-lifts': 'Premium residential home lift installed in a modern villa',
    'belt-driven-home-lifts': 'Belt-driven home lift with compact residential installation',
    'mrl-elevators': 'Machine-room-less elevator in a modern building lobby',
    'hospital-lifts': 'Hospital elevator designed for healthcare facilities with wide entrance',
    'goods-lifts': 'Industrial goods lift for material handling in a warehouse',
    'hydraulic-lifts': 'Hydraulic lift system for commercial building',
    'capsule-lifts': 'Panoramic glass capsule lift in a commercial building atrium',
  };
  return altMap[id] || `${title} installation`;
}

export default function Solutions() {
  usePageMeta(pageMeta.solutions);

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Solutions', isCurrent: true },
  ];

  const heroCta = (
    <Button to="/contact" variant="white" size="lg" icon="arrow-right">
      Get a Quote
    </Button>
  );

  return (
    <>
      <InnerPageHero
        variant="solutions"
        heroImage="home-lifts"
        eyebrow="Our Solutions"
        title="Engineered for Every Building Need"
        lead="From modern homes to specialized healthcare facilities, our elevator systems deliver precision, safety, and efficiency — backed by 24×7 support and IoT-enabled monitoring."
        breadcrumbs={breadcrumbs}
        ctaButtons={heroCta}
      />

      <div className="container product-list">
        {products.map((product, i) => {
          const images = getSolutionImage(product.id);
          const isEven = i % 2 === 1;
          const sectionId = product.slug;

          return (
            <section
              id={sectionId}
              key={product.id}
              className="product-detail-section"
              aria-labelledby={`${sectionId}-title`}
            >
{/* Overview section with image + content */}
               <ImageContentSection
                 alternate={isEven}
                 eyebrow={`Solution ${String(i + 1).padStart(2, '0')} / ${String(products.length).padStart(2, '0')}`}
                 title={product.title}
                 image={images.contentImage}
                 imageAlt={getImageAlt(product.id, product.title)}
                 delay={i * 100}
               >
                 <p>{product.description}</p>
                 <p className="product-detail-tagline">{product.tagline}</p>
                 {product.id === 'home-lifts' && (
                   <div style={{ marginTop: '20px' }}>
                     <Button to="/solutions/home-lifts" variant="primary" icon="arrow-right">
                       Explore Home Lifts (Rope & Belt Driven)
                     </Button>
                   </div>
                 )}
                 {product.id === 'commercial-lifts' && (
                   <div style={{ marginTop: '20px' }}>
                     <Button to="/solutions/commercial-lifts" variant="primary" icon="arrow-right">
                       Explore Commercial Lifts
                     </Button>
                   </div>
                 )}
                 {product.id === 'mrl-elevators' && (
                   <div style={{ marginTop: '20px' }}>
                     <Button to="/solutions/mrl-elevators" variant="primary" icon="arrow-right">
                       Explore MRL Elevators
                     </Button>
                   </div>
                 )}
                 {product.id === 'capsule-lifts' && (
                   <div style={{ marginTop: '20px' }}>
                     <Button to="/solutions/capsule-lifts" variant="primary" icon="arrow-right">
                       Explore Capsule Lifts
                     </Button>
                   </div>
                 )}
               </ImageContentSection>

               {/* Video showcase for supported products */}
               {(product.id === 'home-lifts' || product.id === 'commercial-lifts' || product.id === 'mrl-elevators') && (
                 <Reveal delay={i * 100 + 50}>
                   <section className="product-video-section">
                     <div className="container">
                       <h3 className="product-video-title">Watch {product.title} in Action</h3>
                       <VideoPlayer
                         src={
                           product.id === 'home-lifts'
                             ? '/images/home-lift.mp4'
                             : product.id === 'commercial-lifts'
                             ? '/images/commercial.mp4'
                             : '/images/mrl.mp4'
                         }
                         title={`MTB Lifts ${product.title} Showcase`}
                       />
                     </div>
                   </section>
                 </Reveal>
               )}

               {/* Benefits, Applications, Facts section */}
              <div className="section product-facts-section">
                <div className="container">
                  <div className="product-facts-grid">
                    <div className="product-facts-main">
                      <BenefitList
                        benefits={product.benefits.map(b => {
                          const parts = b.split(' ');
                          return {
                            heading: parts.slice(0, 3).join(' '),
                            description: parts.slice(3).join(' ') || b,
                          };
                        })}
                        delay={80}
                      />

                      <Reveal delay={120}>
                        <div className="product-facts-dl">
                          <dl className="product-facts">
                            <div>
                              <dt>Applications</dt>
                              <dd>{product.applications}</dd>
                            </div>
                            <div>
                              <dt>Safety</dt>
                              <dd>{product.safety}</dd>
                            </div>
                            <div>
                              <dt>Technology</dt>
                              <dd>{product.technology}</dd>
                            </div>
                          </dl>
                        </div>
                      </Reveal>
                    </div>

                    <div className="product-facts-sidebar">
                      <Reveal delay={160}>
                        <ApplicationList
                          title="Applications"
                          applications={product.applications.split(', ').map(s => s.trim())}
                          icon="building"
                          delay={0}
                        />
                      </Reveal>

                      <Reveal delay={200}>
                        <div className="product-detail-cta">
                          <Button to="/contact" variant="primary" icon="arrow-right">
                            Request a quotation
                          </Button>
                        </div>
                      </Reveal>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <CorporateCTA
        title="Need the right elevator for your building?"
        text="Talk to MTB Lifts about your requirements. We'll help you select, design, and install the optimal solution."
        primaryCta={defaultPrimaryCta}
        secondaryCta={defaultSecondaryCta}
      />
    </>
  );
}
