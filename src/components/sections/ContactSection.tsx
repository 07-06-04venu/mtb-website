import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { company, whatsappLink } from '../../data/company';
import {
  emptyEnquiry,
  requirementOptions,
  validateEnquiry,
  submitEnquiry,
} from '../../utils/contact';
import type { EnquiryErrors } from '../../utils/contact';
import { Icon, WhatsAppIcon } from '../svg/Icons';
import SectionHeader from '../ui/SectionHeader';
import Reveal from '../ui/Reveal';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const fieldClasses = (hasError: boolean) => `field${hasError ? ' field--error' : ''}`;

export default function ContactSection() {
  const [data, setData] = useState(emptyEnquiry);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [delivery, setDelivery] = useState<'api' | 'whatsapp'>('whatsapp');

  const set =
    (field: keyof typeof emptyEnquiry) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setData(prev => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
    };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errs = validateEnquiry(data);
    setErrors(errs);
    if (Object.values(errs).some(Boolean)) return;
    setStatus('submitting');
    const result = await submitEnquiry(data);
    if (result.ok) {
      setDelivery(result.via);
      setStatus('success');
    } else {
      setStatus('error');
    }
  };

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <div className="contact-inner">
          <Reveal className="contact-info">
            <SectionHeader
              align="left"
              eyebrow="Contact Us"
              title="Let's Talk About Your Project"
              lead="Send an enquiry for quotations, site inspection, AMC, modernization or breakdown support. Our team responds promptly."
            />
            <ul className="contact-list">
              <li>
                <span className="contact-icon">
                  <Icon name="phone" size={20} />
                </span>
                <div>
                  <span className="contact-label">Phone</span>
                  <a href={company.tel}>{company.phoneDisplay}</a>
                </div>
              </li>
              <li>
                <span className="contact-icon">
                  <Icon name="mail" size={20} />
                </span>
                <div>
                  <span className="contact-label">Email</span>
                  <a href={company.mailto}>{company.email}</a>
                </div>
              </li>
              <li>
                <span className="contact-icon">
                  <Icon name="globe" size={20} />
                </span>
                <div>
                  <span className="contact-label">Website</span>
                  <a href="https://www.mtblifts.com" target="_blank" rel="noopener noreferrer">
                    {company.website}
                  </a>
                </div>
              </li>
            </ul>
            <a
              href={whatsappLink()}
              className="btn btn--whatsapp btn--lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon size={20} />
              <span className="btn-label">Chat on WhatsApp</span>
            </a>
            <p className="contact-response">
              Available for quotes and site visits · 24×7 breakdown support
            </p>
          </Reveal>

          <Reveal delay={120} className="contact-form-wrap">
            {status === 'success' ? (
              <div className="form-success" role="status">
                <span className="form-success-icon" aria-hidden="true">
                  <Icon name="check" size={28} />
                </span>
                <h3 className="form-success-title">
                  Thank you{data.name ? `, ${data.name.split(' ')[0]}` : ''}!
                </h3>
                <p className="form-success-text">
                  {delivery === 'whatsapp'
                    ? 'Your enquiry has been prepared on WhatsApp — press Send in the opened chat to deliver it to our team.'
                    : 'Your enquiry has been sent to our team. We will get back to you shortly.'}
                </p>
                <button
                  type="button"
                  className="btn btn--outline btn--md"
                  onClick={() => {
                    setData(emptyEnquiry);
                    setStatus('idle');
                  }}
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form className="enquiry-form" onSubmit={onSubmit} noValidate>
                <h3 className="form-title">Enquiry Form</h3>

                <div className="form-row">
                  <div className={fieldClasses(Boolean(errors.name))}>
                    <label htmlFor="enq-name">Full name *</label>
                    <input
                      id="enq-name"
                      type="text"
                      autoComplete="name"
                      value={data.name}
                      onChange={set('name')}
                      aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name && (
                      <p className="field-error" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div className={fieldClasses(Boolean(errors.phone))}>
                    <label htmlFor="enq-phone">Phone number *</label>
                    <input
                      id="enq-phone"
                      type="tel"
                      autoComplete="tel"
                      value={data.phone}
                      onChange={set('phone')}
                      aria-invalid={Boolean(errors.phone)}
                    />
                    {errors.phone && (
                      <p className="field-error" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="form-row">
                  <div className={fieldClasses(Boolean(errors.email))}>
                    <label htmlFor="enq-email">Email address</label>
                    <input
                      id="enq-email"
                      type="email"
                      autoComplete="email"
                      value={data.email}
                      onChange={set('email')}
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && (
                      <p className="field-error" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="enq-company">Company / Organization</label>
                    <input
                      id="enq-company"
                      type="text"
                      autoComplete="organization"
                      value={data.company}
                      onChange={set('company')}
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className={fieldClasses(Boolean(errors.location))}>
                    <label htmlFor="enq-location">Location *</label>
                    <input
                      id="enq-location"
                      type="text"
                      value={data.location}
                      onChange={set('location')}
                      aria-invalid={Boolean(errors.location)}
                    />
                    {errors.location && (
                      <p className="field-error" role="alert">
                        {errors.location}
                      </p>
                    )}
                  </div>
                  <div className={fieldClasses(Boolean(errors.requirement))}>
                    <label htmlFor="enq-requirement">Requirement *</label>
                    <select
                      id="enq-requirement"
                      value={data.requirement}
                      onChange={set('requirement')}
                      aria-invalid={Boolean(errors.requirement)}
                    >
                      <option value="">Select a requirement</option>
                      {requirementOptions.map(opt => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.requirement && (
                      <p className="field-error" role="alert">
                        {errors.requirement}
                      </p>
                    )}
                  </div>
                </div>

                <div className={fieldClasses(Boolean(errors.message))}>
                  <label htmlFor="enq-message">Tell us about your project *</label>
                  <textarea
                    id="enq-message"
                    rows={4}
                    value={data.message}
                    onChange={set('message')}
                    aria-invalid={Boolean(errors.message)}
                  />
                  {errors.message && (
                    <p className="field-error" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                {status === 'error' && (
                  <p className="form-error" role="alert">
                    We couldn&rsquo;t send your enquiry. Please try again or contact us directly on{' '}
                    {company.phoneDisplay}.
                  </p>
                )}

                <button
                  type="submit"
                  className="btn btn--primary btn--lg btn--block"
                  disabled={status === 'submitting'}
                >
                  <span className="btn-label">
                    {status === 'submitting' ? 'Sending…' : 'Submit Enquiry'}
                  </span>
                  <Icon name="arrow-right" size={18} className="btn-icon" />
                </button>
                <p className="form-note">We only use your details to respond to this enquiry.</p>

              </form>
            )}

          </Reveal>
        </div>
      </div>
    </section>
  );
}
