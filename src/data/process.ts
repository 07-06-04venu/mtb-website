/**
 * "How We Work" process — six steps as described in the company profile.
 */

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    step: '01',
    title: 'Requirement Analysis',
    description:
      'We start by understanding client needs, site conditions, and project goals in detail.',
  },
  {
    step: '02',
    title: 'Design & Customization',
    description:
      'Using CAD precision and modern visualization tools, we tailor solutions that balance functionality, aesthetics, and compliance.',
  },
  {
    step: '03',
    title: 'Material Sourcing',
    description:
      'High-quality components and materials are carefully selected from trusted suppliers to meet durability and safety standards.',
  },
  {
    step: '04',
    title: 'Assembly & Installation',
    description:
      'Our expert technicians integrate sourced materials into complete systems, ensuring seamless installation and performance.',
  },
  {
    step: '05',
    title: 'Testing & Quality Assurance',
    description:
      'Every installation undergoes rigorous checks to guarantee safety, reliability, and long-term durability.',
  },
  {
    step: '06',
    title: 'Maintenance & Support',
    description:
      'With IoT-driven monitoring and predictive diagnostics, we provide proactive service to minimize downtime and maximize efficiency.',
  },
];
