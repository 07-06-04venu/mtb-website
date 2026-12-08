/**
 * Elevator solution families offered by MTB Lifts.
 * Terminology and claims follow "MTB LIFTS PVT LTD PROFILE.pdf".
 * No speed / capacity / dimension / warranty specifications are included
 * because the profile does not publish them.
 */

export type IllustrationVariant =
  | 'home'
  | 'belt'
  | 'mrl'
  | 'hospital'
  | 'goods'
  | 'hydraulic'
  | 'capsule';

export interface Product {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  /** Short card description shown on the homepage grid. */
  short: string;
  /** Detailed description shown on the Solutions page. */
  description: string;
  applications: string;
  benefits: string[];
  safety: string;
  technology: string;
  illustration: IllustrationVariant;
}

export const products: Product[] = [
  {
    id: 'home-lifts',
    slug: 'home-lifts',
    title: 'Home Lifts',
    tagline: 'Premium residential elevator solutions engineered for modern homes.',
    short:
      'Premium residential elevator solutions engineered for modern homes, combining advanced technology, elegant design, space efficiency and dependable performance. Available in Rope-Driven and Belt-Driven variants.',
    description:
      'MTB Lifts designs, supplies and installs premium home lifts tailored to modern residential buildings and private homes. Our consolidated Home Lifts category offers two distinct technologies - Rope-Driven and Belt-Driven - each engineered to meet different architectural requirements while maintaining maximum safety, comfort and operational efficiency.',
    applications: 'Modern residential buildings and private homes.',
    benefits: [
      'Two technology options: Rope-Driven and Belt-Driven',
      'Space-conscious design that respects usable floor area',
      'Smooth and quiet operation for everyday residential use',
      'Premium cabin customization options',
    ],
    safety: 'Built with strict safety standards and passenger-protection systems.',
    technology: 'Rope-driven and belt-driven traction technologies with modern control systems.',
    illustration: 'home',
  },
  {
    id: 'belt-driven-home-lifts',
    slug: 'belt-driven-home-lifts',
    title: 'Belt-Driven Home Lifts',
    tagline: 'Smooth. Silent. Space-saving.',
    short:
      'Our specialization — belt-driven home lift technology delivering smooth, silent, energy-efficient and space-saving systems for modern homes.',
    description:
      'MTB Lifts specializes in Belt-Driven Home Lift Technology — smooth, silent, energy-efficient and space-saving elevator systems designed for modern homes. The technology supports compact installations while preserving passenger comfort and dependable operation.',
    applications: 'Modern homes and premium residential projects.',
    benefits: [
      'Silent operation for a calm living environment',
      'Energy-efficient drive technology',
      'Space-saving design for compact residential layouts',
    ],
    safety: 'Installed under strict safety standards and rigorous quality checks.',
    technology: 'Belt-driven traction technology with advanced control systems.',
    illustration: 'belt',
  },
  {
    id: 'mrl-elevators',
    slug: 'mrl-elevators',
    title: 'MRL Elevators – Machine Room-Less Technology',
    tagline: 'Engineered for Height. Designed for Efficiency.',
    short:
      'Advanced Machine Room-Less elevator technology integrating compact, high-efficiency machinery within the shaft for space optimization and superior performance.',
    description:
      "Experience advanced vertical mobility with MTB Lifts' Machine Room-Less elevator technology. Designed to eliminate the need for a separate machine room, MRL elevators integrate compact, high-efficiency machinery within the elevator shaft, optimizing valuable building space while delivering smooth, reliable and energy-conscious performance. With advanced gearless traction technology, intelligent control systems and modern engineering, MRL elevators offer an efficient solution for contemporary residential and commercial developments, with high-performance configurations available according to project requirements.",
    applications: 'High-rise residential towers, premium commercial developments, corporate offices, hotels, mixed-use developments and modern multi-storey apartments.',
    benefits: [
      'Machine Room-Less design - eliminates separate machine room',
      'Advanced gearless permanent magnet motor technology',
      'High-speed performance configurations available per project',
      'Energy-efficient with potential regenerative drive options',
      'Smooth and comfortable ride with precise leveling',
      'Intelligent VVVF control systems',
    ],
    safety: 'Engineered to meet rigorous safety standards with advanced control and protection systems.',
    technology: 'Gearless permanent magnet synchronous motor with VVVF drives and intelligent control systems.',
    illustration: 'mrl',
  },
  {
    id: 'commercial-lifts',
    slug: 'commercial-lifts',
    title: 'Commercial Lifts',
    tagline: 'Reliable vertical mobility for healthcare and industry.',
    short:
      'Advanced commercial elevator solutions engineered for hospitals, industrial facilities, warehouses and demanding commercial environments. Designed for dependable operation, efficient transportation and long-term performance.',
    description:
      'Every commercial building has unique transportation requirements. MTB Lifts offers elevator solutions designed around operational demands, building layouts, passenger movement and material handling requirements, combining Hospital & Bed Lifts and Goods & Freight Lifts in one comprehensive category.',
    applications: 'Hospitals, medical facilities, warehouses, manufacturing facilities, commercial buildings.',
    benefits: [
      'Hospital & Bed Lifts for healthcare environments',
      'Goods & Freight Lifts for material handling',
      'Designed for demanding commercial operations',
      'Dependable operation and long-term performance',
    ],
    safety: 'Built to stringent safety standards for commercial and healthcare environments.',
    technology: 'Advanced commercial elevator systems with specialized configurations.',
    illustration: 'hospital',
  },
  {
    id: 'capsule-lifts',
    slug: 'capsule-lifts',
    title: 'Capsule Lifts',
    tagline: 'Aesthetic design with premium presence.',
    short:
      'Capsule lifts combining modern visuals with quality engineering for architecturally distinctive spaces.',
    description:
      'Capsule lifts blend modern visuals with quality engineering, creating a premium presence in architecturally distinctive spaces. MTB Lifts supplies capsule lifts that contribute to the aesthetics of the building while delivering dependable vertical mobility.',
    applications: 'Hotels, commercial lobbies and premium residential spaces.',
    benefits: [
      'Distinctive aesthetic integration',
      'Premium visual presence in lobbies and interiors',
      'Dependable vertical mobility',
    ],
    safety: 'Quality engineering and strict safety standards throughout.',
    technology: 'Modern design integrated with advanced control systems.',
    illustration: 'capsule',
  },
];

