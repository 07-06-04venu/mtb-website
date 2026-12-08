import { company, whatsappLink } from '../../data/company';
import Button from '../ui/Button';
import { Icon } from '../svg/Icons';
import Reveal from '../ui/Reveal';

export default function CtaBanner() {
  return (
    <section className="section cta-banner">
      <div className="container">
        <Reveal>
          <div className="cta-banner-inner">
            <div className="cta-banner-copy">
              <span className="eyebrow">Ready to Move Forward?</span>
              <h2 className="cta-banner-title">
                Let's build <em>vertical solutions that last.</em>
              </h2>
              <p className="cta-banner-text">
                Whether you are planning a new installation, modernizing an existing system, or seeking a reliable maintenance partner — we deliver precision engineering backed by 24×7 support and IoT-driven monitoring.
              </p>
            </div>
            <div className="cta-banner-actions">
            <Button to="/contact" variant="white" size="lg" icon="arrow-right">
              Get a Quote
            </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
