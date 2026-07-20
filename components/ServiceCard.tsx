import Link from 'next/link';
import type { Service } from '@/lib/services';

export function ServiceCard({ service }: { service: Service }) {
  const actionHref = service.leadPath === 'booking' ? '/portfolio-consultation' : '/lead-audit';

  return (
    <article className="service-card">
      <p className="eyebrow">{service.tierLabel}</p>
      <h3>{service.title}</h3>
      <p>{service.summary}</p>
      <div className="service-meta">
        <span>{service.price}</span>
      </div>
      <div className="card-actions">
        <Link href={`/services/${service.slug}`}>View details</Link>
        <Link href={actionHref} className="text-link">
          {service.leadPath === 'booking' ? 'Book call' : 'Start audit'}
        </Link>
      </div>
    </article>
  );
}
