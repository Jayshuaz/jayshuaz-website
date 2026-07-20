export type ServiceTier = 'tier-1' | 'tier-2' | 'tier-3';

export type Service = {
  slug: string;
  tier: ServiceTier;
  tierLabel: string;
  title: string;
  summary: string;
  audience: string;
  price: string;
  leadPath: 'audit-form' | 'booking';
  includes: string[];
  outcomes: string[];
};

export const services: Service[] = [
  {
    slug: 'free-listing-audit',
    tier: 'tier-1',
    tierLabel: 'Tier 1: Lead magnet',
    title: 'Free Listing Audit',
    summary: 'A practical review of your current OTA presence, gaps, and next best fixes.',
    audience: 'Owners already listed on Airbnb, Booking.com, or another OTA but not seeing enough quality bookings.',
    price: 'Free manual audit',
    leadPath: 'audit-form',
    includes: [
      'Listing basics review',
      'Visibility and conversion notes',
      'Priority fixes for photos, copy, amenities, and pricing signals',
      'Manual founder follow-up by email or WhatsApp',
    ],
    outcomes: [
      'Know what is holding the listing back',
      'Get a clean path toward stronger OTA performance',
    ],
  },
  {
    slug: 'booking-onboarding-expansion',
    tier: 'tier-1',
    tierLabel: 'Tier 1: Lead magnet',
    title: 'Booking.com Onboarding and Multi-Channel Expansion',
    summary: 'Get a property live beyond Airbnb with clean setup, stronger listing content, and fewer launch mistakes.',
    audience: 'Owners with no OTA listing yet, or owners ready to expand from one booking channel to several.',
    price: 'Get a quote',
    leadPath: 'audit-form',
    includes: [
      'Booking.com account and property setup guidance',
      'Listing structure, amenities, house rules, and guest policy setup',
      'OTA-ready descriptions and launch checklist',
      'Channel expansion recommendations based on property type',
    ],
    outcomes: ['Launch on the right channels', 'Avoid avoidable setup friction and missed listing fields'],
  },
  {
    slug: 'channel-manager-setup',
    tier: 'tier-2',
    tierLabel: 'Tier 2: Recurring revenue',
    title: 'Channel Manager Setup',
    summary: 'Connect calendars, rates, availability, and OTA workflows so the business can scale without double bookings.',
    audience: 'Owners listed on multiple OTAs or preparing to manage more than one channel.',
    price: 'Get a quote',
    leadPath: 'audit-form',
    includes: [
      'Channel manager selection support',
      'Calendar and availability connection checks',
      'Rate and restriction setup review',
      'Owner handoff notes for day-to-day use',
    ],
    outcomes: ['Reduce double-booking risk', 'Create a more reliable operational base for recurring bookings'],
  },
  {
    slug: 'managed-calendar-rate-retainer',
    tier: 'tier-2',
    tierLabel: 'Tier 2: Recurring revenue',
    title: 'Managed Calendar and Rate Retainer',
    summary: 'Ongoing calendar hygiene and rate adjustments for owners who want a steady operational partner.',
    audience: 'Busy BnB owners who want recurring support without hiring a full-time revenue manager.',
    price: 'Monthly retainer',
    leadPath: 'audit-form',
    includes: [
      'Calendar health checks',
      'Seasonal rate and availability updates',
      'Booking window and minimum-stay recommendations',
      'Monthly performance review notes',
    ],
    outcomes: ['Keep listings maintained', 'Improve booking readiness without founder guesswork'],
  },
  {
    slug: 'review-reputation-management',
    tier: 'tier-2',
    tierLabel: 'Tier 2: Recurring revenue',
    title: 'Review and Reputation Management',
    summary: 'A light operational system for review responses, guest feedback patterns, and listing trust signals.',
    audience: 'Owners with active guest flow who need consistent reputation care across channels.',
    price: 'Get a quote',
    leadPath: 'audit-form',
    includes: [
      'Review response templates and tone guidance',
      'Recurring reputation checks',
      'Guest feedback pattern notes',
      'Listing trust-signal improvement suggestions',
    ],
    outcomes: ['Protect owner reputation', 'Turn guest feedback into practical operating improvements'],
  },
  {
    slug: 'dynamic-pricing-strategy',
    tier: 'tier-3',
    tierLabel: 'Tier 3: High-ticket',
    title: 'Dynamic Pricing Strategy',
    summary: 'A deeper pricing plan for properties ready to compete on demand, seasonality, and channel mix.',
    audience: 'Owners with booking history or high-potential listings who need more than static nightly rates.',
    price: 'Book a strategy call',
    leadPath: 'booking',
    includes: [
      'Pricing baseline review',
      'Seasonality and demand assumptions',
      'Rate-band recommendations',
      'Implementation plan for owner or manager execution',
    ],
    outcomes: ['Move beyond guesswork pricing', 'Create a pricing strategy that can be maintained over time'],
  },
  {
    slug: 'multi-property-portfolio-management',
    tier: 'tier-3',
    tierLabel: 'Tier 3: High-ticket',
    title: 'Multi-Property Portfolio Management',
    summary: 'Operational structure for owners managing multiple properties, channels, and guest expectations.',
    audience: 'Owners or operators with several listings who need a cleaner management layer.',
    price: 'Book a consultation',
    leadPath: 'booking',
    includes: [
      'Portfolio setup review',
      'Channel and calendar operating model',
      'Reporting and owner visibility recommendations',
      'Priority roadmap for scaling without chaos',
    ],
    outcomes: ['Get a scalable operating structure', 'Reduce manual coordination as the property count grows'],
  },
  {
    slug: 'new-property-launch-package',
    tier: 'tier-3',
    tierLabel: 'Tier 3: High-ticket',
    title: 'New Property Launch Package',
    summary: 'End-to-end launch planning for a new BnB property entering OTA channels for the first time.',
    audience: 'Owners preparing a property for launch who want setup, positioning, and channel decisions handled carefully.',
    price: 'Book a launch call',
    leadPath: 'booking',
    includes: [
      'Launch readiness checklist',
      'OTA and website positioning plan',
      'Listing content and channel rollout sequence',
      'Post-launch optimization milestones',
    ],
    outcomes: ['Launch with fewer blind spots', 'Create the base for repeatable booking operations'],
  },
];

export const tiers = [
  {
    id: 'tier-1' as const,
    title: 'Tier 1',
    label: 'Audit and launch help',
    description: 'For owners who need a clear starting point, a first OTA listing, or a quick expansion path.',
  },
  {
    id: 'tier-2' as const,
    title: 'Tier 2',
    label: 'Recurring operations',
    description: 'For owners who want dependable monthly support across calendars, rates, channels, and reputation.',
  },
  {
    id: 'tier-3' as const,
    title: 'Tier 3',
    label: 'Strategy and portfolio growth',
    description: 'For high-value properties, portfolios, and new launches that deserve a focused strategy call.',
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function getTierServices(tier: ServiceTier) {
  return services.filter((service) => service.tier === tier);
}
