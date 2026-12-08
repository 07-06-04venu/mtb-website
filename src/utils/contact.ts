import { whatsappLink } from '../data/company';

export interface EnquiryFormData {
  name: string;
  phone: string;
  email: string;
  company: string;
  location: string;
  requirement: string;
  message: string;
}

export const emptyEnquiry: EnquiryFormData = {
  name: '',
  phone: '',
  email: '',
  company: '',
  location: '',
  requirement: '',
  message: '',
};

export const requirementOptions = [
  'Home Lift',
  'MRL Lift',
  'Hospital Lift',
  'Goods Lift',
  'Modernization',
  'AMC',
  'Preventive Maintenance',
  'Breakdown Support',
  'IoT Monitoring',
  'Other',
] as const;

export type EnquiryErrors = Partial<Record<keyof EnquiryFormData, string>>;

const PHONE_RE = /^[+]?[\d\s-]{10,15}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEnquiry(data: EnquiryFormData): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (!data.name.trim()) errors.name = 'Please enter your name.';
  if (!data.phone.trim()) errors.phone = 'Please enter your phone number.';
  else if (!PHONE_RE.test(data.phone.trim()))
    errors.phone = 'Please enter a valid phone number.';
  if (data.email.trim() && !EMAIL_RE.test(data.email.trim()))
    errors.email = 'Please enter a valid email address.';
  if (!data.location.trim()) errors.location = 'Please enter your location.';
  if (!data.requirement) errors.requirement = 'Please select a requirement.';
  if (data.message.trim().length < 10)
    errors.message = 'Please add a short message (at least 10 characters).';
  return errors;
}

function buildWhatsAppMessage(data: EnquiryFormData): string {
  const lines = [
    'New enquiry from the MTB Lifts website',
    '',
    `Name: ${data.name.trim()}`,
    `Phone: ${data.phone.trim()}`,
  ];
  if (data.email.trim()) lines.push(`Email: ${data.email.trim()}`);
  if (data.company.trim()) lines.push(`Company / Organization: ${data.company.trim()}`);
  if (data.location.trim()) lines.push(`Location: ${data.location.trim()}`);
  lines.push(`Requirement: ${data.requirement}`);
  lines.push(`Message: ${data.message.trim()}`);
  return lines.join('\n');
}

export type SubmitResult =
  | { ok: true; via: 'api' | 'whatsapp' }
  | { ok: false; error: string };

/**
 * API-ready enquiry submission.
 * - When VITE_ENQUIRY_ENDPOINT is configured at build time, the form POSTs
 *   JSON to that endpoint. No API keys are ever shipped to the browser.
 * - Without a backend, the enquiry is delivered through WhatsApp using the
 *   verified MTB phone number. Nothing is stored in localStorage.
 */
export async function submitEnquiry(data: EnquiryFormData): Promise<SubmitResult> {
  const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT;
  if (endpoint) {
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      return { ok: true, via: 'api' };
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : 'Submission failed.' };
    }
  }
  window.open(whatsappLink(buildWhatsAppMessage(data)), '_blank', 'noopener');
  return { ok: true, via: 'whatsapp' };
}
