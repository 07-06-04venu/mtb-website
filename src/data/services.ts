/**
 * Services offered by MTB Lifts, following the company profile.
 */

export interface Service {
  id: string;
  title: string;
  /** One-line summary for cards and previews. */
  summary: string;
  /** What MTB provides. */
  provides: string;
  /** Why it matters. */
  why: string;
  /** Customer benefit. */
  benefit: string;
  /** Key highlights for preview cards. */
  highlights?: string[];
}

export const services: Service[] = [
  {
    id: 'new-installation',
    title: 'New Installation',
    summary: 'Design, supply, installation, testing and commissioning of elevators.',
    provides:
      'Complete elevator projects — design, supply, installation, testing and commissioning — delivered as one responsibility.',
    why: 'A single accountable partner keeps the project coordinated, on-schedule and quality-consistent from shaft to handover.',
    benefit: 'A reliable elevator system installed to strict quality and safety standards.',
    highlights: ['Single-point responsibility', 'CAD-precision design', 'Safety-commissioned handover'],
  },
  {
    id: 'design-customization',
    title: 'Design & Customization',
    summary: 'Solutions tailored with CAD precision and modern visualization.',
    provides:
      'Customized elevator solutions built with CAD precision and modern visualization tools, balancing functionality, aesthetics and compliance.',
    why: 'Every building has different space, traffic and architectural requirements; a tailored design fits the building rather than forcing a standard unit.',
    benefit: 'An elevator that integrates with your building design and operational needs.',
    highlights: ['BIM/CAD workflows', 'Space-optimized shafts', 'Architectural integration'],
  },
  {
    id: 'testing-commissioning',
    title: 'Testing & Commissioning',
    summary: 'Rigorous quality checks before every handover.',
    provides:
      'Every installation undergoes rigorous checks to guarantee safety, reliability and long-term durability before commissioning.',
    why: 'Validation before handover protects passengers and prevents operational surprises during service life.',
    benefit: 'A verified, commissioned elevator ready for dependable operation.',
    highlights: ['Load & safety tests', 'Regulatory compliance', 'Performance validation'],
  },
  {
    id: 'amc',
    title: 'AMC',
    summary: 'Annual Maintenance Contracts for lifecycle reliability.',
    provides:
      'Comprehensive Annual Maintenance Contracts (AMC) covering scheduled attention to keep elevators operating reliably throughout their lifecycle.',
    why: 'Regular professional attention extends equipment life and keeps performance consistent.',
    benefit: 'Predictable upkeep and dependable elevator operation under a single contract.',
    highlights: ['Fixed annual cost', 'Priority response', 'Lifecycle tracking'],
  },
  {
    id: 'preventive-maintenance',
    title: 'Preventive Maintenance',
    summary: 'Scheduled care that finds issues before they interrupt.',
    provides:
      'Proactive, scheduled maintenance that identifies developing issues early and maintains dependable elevator operation.',
    why: 'Preventive care reduces the chance of breakdowns and keeps the elevator in good running condition.',
    benefit: 'Fewer interruptions and a longer, healthier equipment life.',
    highlights: ['Scheduled inspections', 'Condition-based servicing', 'Digital service logs'],
  },
  {
    id: 'modernization',
    title: 'Modernization',
    summary: 'Upgrade existing elevators for performance and safety.',
    provides:
      'Modernization services that upgrade existing elevators for better performance, safety and operational efficiency.',
    why: 'Older installations can be refreshed with modern components and control technology instead of full replacement.',
    benefit: 'An updated elevator that performs better without the cost of a new shaft.',
    highlights: ['Controller upgrades', 'Energy-efficient drives', 'Code compliance updates'],
  },
  {
    id: 'spare-parts-support',
    title: 'Spare Parts Support',
    summary: 'Reliable spares to minimize downtime.',
    provides:
      'Dependable spare-parts support that keeps equipment ready and minimizes downtime when components are needed.',
    why: 'Fast access to the right parts keeps service visits effective and elevators available.',
    benefit: 'Less downtime and faster resolution when parts are required.',
    highlights: ['OEM-grade components', 'Stocked inventory', 'Next-day delivery'],
  },
  {
    id: 'breakdown-support',
    title: '24×7 Breakdown Support',
    summary: 'Emergency response whenever it is needed.',
    provides:
      '24×7 emergency breakdown assistance with prompt response times from skilled service engineers.',
    why: 'Elevators serve buildings around the clock; support must be available when incidents happen, not just during business hours.',
    benefit: 'Immediate access to help whenever an elevator needs urgent attention.',
    highlights: ['Round-the-clock dispatch', 'Engineer on-call', 'Rapid response SLA'],
  },
  {
    id: 'iot-monitoring',
    title: 'IoT / Smart Monitoring',
    summary: 'Real-time performance monitoring and proactive service.',
    provides:
      'IoT-enabled smart monitoring with real-time tracking of elevator performance, fault notifications, maintenance schedules and equipment health.',
    why: 'Continuous visibility enables predictive maintenance, minimizing downtime and improving overall system reliability.',
    benefit: 'Proactive service and reduced downtime through operational visibility.',
    highlights: ['Real-time dashboards', 'Predictive alerts', 'Remote diagnostics'],
  },
];
