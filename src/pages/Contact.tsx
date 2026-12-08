import { usePageMeta } from '../hooks/usePageMeta';
import { pageMeta } from '../data/seo';
import InnerPageHero from '../components/ui/InnerPageHero';
import ContactSection from '../components/sections/ContactSection';
import { company } from '../data/company';
import CorporateCTA from '../components/ui/CorporateCTA';
import Button from '../components/ui/Button';

export default function Contact() {
  usePageMeta(pageMeta.contact);

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Contact', isCurrent: true },
  ];

  const heroCta = (
    <Button to="tel:+919100174777" variant="white" size="lg" icon="phone">
      Call Now
    </Button>
  );

  return (
    <>
      <InnerPageHero
        variant="contact"
        eyebrow="Contact Us"
        title="Let's talk about your next elevator"
        lead={`Quotations, site inspection, AMC, modernization, IoT monitoring or breakdown support — reach us on ${company.phoneDisplay} or send an enquiry.`}
        breadcrumbs={breadcrumbs}
        ctaButtons={heroCta}
      />

      <ContactSection />

      <CorporateCTA
        title="Prefer a direct conversation?"
        text="Call us directly for immediate assistance with breakdowns, urgent quotes, or technical questions. Our team is available 24×7 for emergency support."
        primaryCta={
          <Button to="tel:+919100174777" variant="primary" size="lg" icon="phone">
            Call +91 91001 74777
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
