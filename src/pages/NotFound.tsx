import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

export default function NotFound() {
  return (
    <section className="page-hero page-hero--center">
      <div className="container page-hero-inner">
        <span className="eyebrow">404</span>
        <h1 className="page-hero-title">This page is not on the elevator&rsquo;s floor list</h1>
        <p className="page-hero-lead">
          The page you&rsquo;re looking for doesn&rsquo;t exist or has moved. Let&rsquo;s get you
          back to ground level.
        </p>
        <div className="hero-cta">
          <Button to="/" variant="accent" size="lg" icon="arrow-right">
            Back to Home
          </Button>
          <Link to="/contact" className="btn btn--outline btn--lg">
            <span className="btn-label">Contact MTB Lifts</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
