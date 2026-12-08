/**
 * Verified company information.
 * Source: "MTB LIFTS PVT LTD PROFILE.pdf" (supplied with this project).
 * Nothing here is invented; facts not present in the profile are omitted.
 */

const DEFAULT_WHATSAPP_MESSAGE =
  'Hello MTB Lifts, I would like to enquire about an elevator solution.';

export const company = {
  name: 'MTB Lifts Private Limited',
  shortName: 'MTB Lifts',
  established: 2006,
  incorporated: 2017,
  phoneDisplay: '+91 91001 74777',
  phoneE164: '+919100174777',
  tel: 'tel:+919100174777',
  email: 'mtblifts@gmail.com',
  mailto: 'mailto:mtblifts@gmail.com',
  website: 'www.mtblifts.com',
  whatsappBase: 'https://wa.me/919100174777',
  profileUrl: '/documents/MTB-Lifts-Company-Profile.pdf',
  heroTitle: 'Moving People. Moving Possibilities.',
} as const;

/** Build a WhatsApp deep link with a prefilled message. */
export function whatsappLink(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `${company.whatsappBase}?text=${encodeURIComponent(message)}`;
}

/** Professional trust statistics for the home page */
export const companyStats = [
  { value: 2006, suffix: '', label: 'Established', note: 'Founded by industry veterans' },
  { value: 2017, suffix: '', label: 'Incorporated', note: 'Private Limited Company' },
  { value: 1000, suffix: '+', label: 'Installations', note: 'Across residential & commercial' },
  { value: 900, suffix: '+', label: 'In Service', note: 'Actively maintained units' },
  { value: 24, suffix: '×7', label: 'Support', note: 'Breakdown response guarantee' },
] as const;
