import { usePageMeta } from '../hooks/usePageMeta';
import { pageMeta } from '../data/seo';
import {
  featuredProject,
  clientStories,
  clientRegions,
  clientPartnershipNote,
} from '../data/projects';
import InnerPageHero from '../components/ui/InnerPageHero';
import { Icon } from '../components/svg/Icons';
import Reveal from '../components/ui/Reveal';
import CorporateCTA from '../components/ui/CorporateCTA';
import Button from '../components/ui/Button';

export default function Projects() {
  usePageMeta(pageMeta.projects);

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Projects & Clients', isCurrent: true },
  ];

  const heroCta = (
    <Button to="/contact" variant="white" size="lg" icon="arrow-right">
      Get a Quote
    </Button>
  );

  return (
    <>
      <InnerPageHero
        variant="projects"
        eyebrow="Our Projects & Clients"
        title="Partnerships That Keep Buildings Moving"
        lead={clientPartnershipNote}
        breadcrumbs={breadcrumbs}
        ctaButtons={heroCta}
      />

      <section className="section projects">
        <div className="container">
          <Reveal>
            <article className="featured-project">
              <div className="featured-project-art" aria-hidden="true">
                <Icon name="building" size={64} />
                <span className="featured-project-tag">Featured</span>
              </div>
              <div className="featured-project-body">
                <h2 className="featured-project-title">{featuredProject.name}</h2>
                <p className="featured-project-meta">
                  {featuredProject.location} · {featuredProject.elevatorType} ·{' '}
                  {featuredProject.application}
                </p>
                <p className="featured-project-text">{featuredProject.description}</p>
              </div>
            </article>
          </Reveal>

          <h2 className="section-subtitle">Client Partnerships</h2>
          <div className="client-stories-grid">
            {clientStories.map((story, i) => (
              <Reveal key={story.id} delay={i * 90}>
                <article className="client-story">
                  <Icon name="quote" size={26} className="client-story-quote" />
                  <p className="client-story-text">{story.quote}</p>
                  <p className="client-story-name">{story.name}</p>
                  {story.organization && <p className="client-story-org">{story.organization}</p>}
                  <p className="client-story-role">{story.role}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <h2 className="section-subtitle">Partnerships Across Regions</h2>
          <div className="regions-grid regions-grid--page">
            {clientRegions.map(region => (
              <div key={region.id} className="region-card">
                <h3 className="region-name">{region.region}</h3>
                <ul className="region-clients">
                  {region.clients.map(client => (
                    <li key={client}>{client}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="section-cta-row">
            <Button to="/contact" variant="primary" size="lg" icon="arrow-right">
              Start Your Project with Us
            </Button>
          </div>
        </div>
      </section>

      <CorporateCTA
        title="Let's build your next vertical transportation project"
        text="From single residential lifts to complex multi-elevator commercial installations — MTB Lifts delivers on time, on budget, and with full lifecycle support."
        primaryCta={
          <Button to="/contact" variant="primary" size="lg" icon="arrow-right">
            Start a Project
          </Button>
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
