/**
 * Per-page SEO metadata. Canonical URLs use the production domain.
 */

export interface PageMeta {
  title: string;
  description: string;
  canonical: string;
}

const SITE = 'https://www.mtblifts.com';

export const pageMeta: Record<string, PageMeta> = {
  home: {
    title: 'MTB Lifts | Elevator Solutions, Installation, AMC & Modernization',
    description:
      'MTB Lifts Private Limited — safe, reliable and future-ready elevator solutions since 2006. Belt-driven home lifts, MRL elevators, hospital, goods, hydraulic and capsule lifts with installation, AMC, modernization, 24×7 breakdown support and IoT monitoring.',
    canonical: `${SITE}/`,
  },
  solutions: {
    title: 'Elevator Solutions | MTB Lifts',
    description:
      'Explore MTB Lifts elevator solutions — belt-driven home lifts, MRL elevators, hospital lifts, goods lifts, hydraulic lifts and capsule lifts, customized to your building requirements.',
    canonical: `${SITE}/solutions`,
  },
  services: {
    title: 'Services | MTB Lifts',
    description:
      'MTB Lifts services — new installation, design & customization, testing & commissioning, AMC, preventive maintenance, modernization, spare parts, 24×7 breakdown support and IoT smart monitoring.',
    canonical: `${SITE}/services`,
  },
  industries: {
    title: 'Industries We Serve | MTB Lifts',
    description:
      'MTB Lifts delivers elevator solutions for residential, commercial, healthcare, hospitality and industrial sectors.',
    canonical: `${SITE}/industries`,
  },
  technology: {
    title: 'Technology & IoT Smart Monitoring | MTB Lifts',
    description:
      'MTB Lifts IoT-enabled smart monitoring — real-time elevator performance tracking, fault notifications, maintenance schedules and equipment health for proactive service and reduced downtime.',
    canonical: `${SITE}/technology`,
  },
  projects: {
    title: 'Projects & Clients | MTB Lifts',
    description:
      'MTB Lifts projects and client partnerships across Vijayawada, Hyderabad, Nellore and Rajahmundry — including the Nirvana Madhapur installation running since 2014.',
    canonical: `${SITE}/projects`,
  },
  about: {
    title: 'About Us | MTB Lifts',
    description:
      'Established in 2006 and incorporated as MTB Lifts Private Limited in 2017 — a trusted elevator company with 1,500+ successful elevator installations and ongoing maintenance support.',
    canonical: `${SITE}/about`,
  },
  contact: {
    title: 'Contact MTB Lifts | Get a Quote',
    description:
      'Contact MTB Lifts Private Limited for quotations, site inspection, AMC and breakdown support. Call +91 91001 74777 or email mtblifts@gmail.com.',
    canonical: `${SITE}/contact`,
  },
};
