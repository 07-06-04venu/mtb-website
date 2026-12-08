/**
 * Projects and client references.
 * All names are published in "MTB LIFTS PVT LTD PROFILE.pdf".
 * No names from other sources are added. No testimonials are invented.
 */

export interface FeaturedProject {
  id: string;
  name: string;
  location: string;
  elevatorType: string;
  application: string;
  description: string;
  /** Optional real photograph path — added later when approved imagery is available. */
  image?: string;
}

export interface ClientStory {
  id: string;
  name: string;
  organization?: string;
  role: string;
  quote: string;
}

export interface ClientRegion {
  id: string;
  region: string;
  clients: string[];
}

export const featuredProject: FeaturedProject = {
  id: 'nirvana-madhapur',
  name: 'Nirvana',
  location: 'Madhapur',
  elevatorType: '10-passenger lift',
  application: 'Residential',
  description:
    'Eight-storeyed building with a 10-passenger lift, successfully running since 2014.',
};

export const clientStories: ClientStory[] = [
  {
    id: 'kantha-rao',
    name: 'Kantha Rao',
    organization: 'PNR Bath House',
    role: 'Engineer and long-standing supporter',
    quote:
      'From the start until today, Sir has been a constant pillar of support for MTB Lifts. As an engineer, his prestigious projects proudly feature our elevators, reflecting his trust in our quality and innovation.',
  },
  {
    id: 'subbirami-reddy',
    name: 'Subbirami Reddy',
    role: 'Respected builder',
    quote:
      'Every one of his projects has proudly featured our elevators, reflecting his confidence in our quality, reliability, and IoT-driven innovation.',
  },
  {
    id: 'guravaih-naidu',
    name: 'Guravaih Naidu',
    role: 'Distinguished builder',
    quote:
      'All of his projects, including those in Sri City, have proudly featured our elevators, reflecting his confidence in our quality, reliability, and innovation.',
  },
];

export const clientRegions: ClientRegion[] = [
  {
    id: 'nellore',
    region: 'Nellore',
    clients: [
      'Bharath Builders',
      'United Infra',
      'AVK Projects',
      'SSB Constructions',
      'Bhavani Properties',
      'Lumbini Projects',
      'Vivek Constructions',
    ],
  },
  {
    id: 'vijayawada',
    region: 'Vijayawada',
    clients: ['SS Planners', 'N. Subba Rao', 'C V Narayana', 'Malakondaiah', 'Dastagiri'],
  },
  {
    id: 'rajahmundry',
    region: 'Rajahmundry',
    clients: [
      'Sri Kalyani Constructions',
      'Srikar Srinivas (Architect)',
      'Murthy (Structural Engineer)',
      'Abhaya Constructions',
      'MK Builders',
      'HM Builders',
    ],
  },
  {
    id: 'hyderabad',
    region: 'Hyderabad',
    clients: ['My Homes Ankura Projects, Tellapur', 'Rangarao', 'Hyder Suncity', 'A.P. Rathanam'],
  },
];

/** Verified statement used across the website (from the profile's client pages). */
export const clientPartnershipNote =
  'Our partnerships are enduring, with many projects still continuing with MTB Lifts.';
