/**
 * Industry sectors served by MTB Lifts.
 * Sector names and positioning follow the company profile.
 */

export interface Industry {
  id: string;
  title: string;
  description: string;
  focus: string;
}

export const industries: Industry[] = [
  {
    id: 'residential',
    title: 'Residential',
    description:
      'Comfort, aesthetics, reliability and space-conscious solutions for modern homes and residential buildings.',
    focus: 'Home lifts and space-efficient passenger mobility.',
  },
  {
    id: 'commercial',
    title: 'Commercial',
    description:
      'Reliable vertical mobility for offices, commercial buildings and developments that move people continuously.',
    focus: 'Dependable passenger and MRL elevators for daily traffic.',
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    description:
      'Elevator solutions designed around healthcare building requirements — for patients, staff and equipment.',
    focus: 'Hospital lifts emphasizing comfort, safety and uninterrupted operation.',
  },
  {
    id: 'hospitality',
    title: 'Hospitality',
    description:
      'Comfort-focused and aesthetically integrated elevator solutions for hotels and hospitality spaces.',
    focus: 'Aesthetic integration with dependable passenger mobility.',
  },
  {
    id: 'industrial',
    title: 'Industrial',
    description:
      'Durable vertical transportation solutions for demanding industrial and commercial applications.',
    focus: 'Goods lifts engineered for robust material handling.',
  },
];
