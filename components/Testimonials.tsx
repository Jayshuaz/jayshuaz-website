import type { Testimonial } from '@/lib/testimonials';

export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <section className="section testimonials" aria-labelledby="proof-heading">
      <div className="section-heading">
        <p className="eyebrow">Proof</p>
        <h2 id="proof-heading">Testimonials and case studies</h2>
        <p>
          This section is wired to editable content, but no testimonials are published until the
          founder supplies real customer quotes.
        </p>
      </div>
      {testimonials.length === 0 ? (
        <div className="empty-state">Real testimonials will appear here after founder review.</div>
      ) : (
        <div className="testimonial-grid">
          {testimonials.map((item) => (
            <figure key={`${item.name}-${item.property || item.role}`} className="testimonial-card">
              <blockquote>{item.quote}</blockquote>
              <figcaption>
                <strong>{item.name}</strong>
                {(item.role || item.property) && <span>{[item.role, item.property].filter(Boolean).join(' · ')}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}
