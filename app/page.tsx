import Link from 'next/link';
import { ServiceCard } from '@/components/ServiceCard';
import { Testimonials } from '@/components/Testimonials';
import { getTestimonials } from '@/lib/testimonials';
import { services, tiers } from '@/lib/services';

export default async function HomePage() {
  const testimonials = await getTestimonials();
  const featured = services.filter((service) =>
    ['free-listing-audit', 'managed-calendar-rate-retainer', 'new-property-launch-package'].includes(
      service.slug,
    ),
  );

  return (
    <>
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">BnB OTA onboarding and management</p>
          <h1>Jayshuaz Software Solutions</h1>
          <p>
            Turn scattered listing tasks into a clean lead, booking, and retention system for your
            property business.
          </p>
          <div className="hero-actions">
            <Link href="/lead-audit" className="primary-button">
              Get a free listing audit
            </Link>
            <Link href="/portfolio-consultation" className="secondary-button">
              Book portfolio strategy
            </Link>
          </div>
        </div>
        <div className="hero-media" aria-hidden="true">
          <img src="/jayshuaz-marketing-poster.png" alt="" />
        </div>
      </section>

      <section className="section compact-grid" aria-labelledby="ladder-heading">
        <div className="section-heading">
          <p className="eyebrow">Service ladder</p>
          <h2 id="ladder-heading">Start with the right level of help</h2>
        </div>
        <div className="tier-grid">
          {tiers.map((tier) => (
            <article key={tier.id} className="tier-card">
              <span>{tier.title}</span>
              <h3>{tier.label}</h3>
              <p>{tier.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="featured-services">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow">Services</p>
            <h2 id="featured-services">Built around owner intent</h2>
          </div>
          <Link href="/services" className="text-link">
            View all services
          </Link>
        </div>
        <div className="service-grid">
          {featured.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>

      <section className="section process" aria-labelledby="process-heading">
        <div className="section-heading">
          <p className="eyebrow">How it works</p>
          <h2 id="process-heading">A simple operating path</h2>
        </div>
        <div className="process-grid">
          {[
            ['01', 'Share your property context'],
            ['02', 'Jayshuaz reviews the listing or launch needs'],
            ['03', 'You receive a practical audit or strategy path'],
            ['04', 'Move into setup, retainer, or portfolio support'],
          ].map(([number, title]) => (
            <div className="process-step" key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
            </div>
          ))}
        </div>
      </section>

      <Testimonials testimonials={testimonials} />
    </>
  );
}
