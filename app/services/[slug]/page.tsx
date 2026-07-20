import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getService, services } from '@/lib/services';

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = getService(params.slug);
  if (!service) return {};

  return {
    title: service.title,
    description: service.summary,
  };
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = getService(params.slug);

  if (!service) {
    notFound();
  }

  const actionHref = service.leadPath === 'booking' ? '/portfolio-consultation' : '/lead-audit';

  return (
    <article>
      <section className="page-hero narrow">
        <p className="eyebrow">{service.tierLabel}</p>
        <h1>{service.title}</h1>
        <p>{service.summary}</p>
        <Link href={actionHref} className="primary-button">
          {service.leadPath === 'booking' ? 'Book the strategy call' : 'Start the lead form'}
        </Link>
      </section>

      <section className="section detail-grid">
        <div>
          <p className="eyebrow">Who it is for</p>
          <h2>{service.audience}</h2>
          <p className="price-line">{service.price}</p>
        </div>
        <div className="detail-panel">
          <h3>What is included</h3>
          <ul>
            {service.includes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="detail-panel">
          <h3>Expected outcomes</h3>
          <ul>
            {service.outcomes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
