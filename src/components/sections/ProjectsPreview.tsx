import {
  featuredProject,
  clientStories,
  clientRegions,
  clientPartnershipNote,
} from '../../data/projects';
import { Icon } from '../svg/Icons';
import SectionHeader from '../ui/SectionHeader';
import Button from '../ui/Button';
import Reveal from '../ui/Reveal';

export default function ProjectsPreview() {
  return (
    <section className="section projects" id="projects">
      <div className="container">
        <SectionHeader
          eyebrow="Our Projects & Clients"
          title="Trusted on Projects That Keep Moving"
          lead={clientPartnershipNote}
        />

        <Reveal>
          <article className="featured-project">
            <div className="featured-project-art" aria-hidden="true">
              <Icon name="building" size={64} />
              <span className="featured-project-tag">Featured</span>
            </div>
            <div className="featured-project-body">
              <h3 className="featured-project-title">{featuredProject.name}</h3>
              <p className="featured-project-meta">
                {featuredProject.location} · {featuredProject.elevatorType} · {featuredProject.application}
              </p>
              <p className="featured-project-text">{featuredProject.description}</p>
            </div>
          </article>
        </Reveal>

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

        <div className="regions">
          <h3 className="regions-title">Partnerships Across Regions</h3>
          <div className="regions-grid">
            {clientRegions.map(region => (
              <div key={region.id} className="region-card">
                <h4 className="region-name">{region.region}</h4>
                <ul className="region-clients">
                  {region.clients.map(client => (
                    <li key={client}>{client}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="section-cta-row">
          <Button to="/projects" variant="outline" size="lg" icon="arrow-right">
            View all projects
          </Button>
        </div>
      </div>
    </section>
  );
}
