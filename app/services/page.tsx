import type { Metadata } from 'next';
import { ServiceCard } from '@/components/ServiceCard';
import { getTierServices, tiers } from '@/lib/services';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Three-tier OTA onboarding, management, and portfolio strategy services for BnB owners.',
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero narrow">
        <p className="eyebrow">Services</p>
        <h1>Three tiers for every stage of BnB growth</h1>
        <p>
          Choose the contact path that matches intent: audits and recurring services use the lead
          form, while high-ticket strategy work goes straight to booking.
        </p>
      </section>

      {tiers.map((tier) => (
        <section key={tier.id} className="section" aria-labelledby={`${tier.id}-heading`}>
          <div className="section-heading">
            <p className="eyebrow">{tier.title}</p>
            <h2 id={`${tier.id}-heading`}>{tier.label}</h2>
            <p>{tier.description}</p>
          </div>
          <div className="service-grid">
            {getTierServices(tier.id).map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
