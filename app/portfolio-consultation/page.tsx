import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Portfolio Consultation',
  description: 'Book a high-ticket strategy call for pricing, portfolio management, or new property launches.',
};

export default function PortfolioConsultationPage() {
  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL || 'https://calendly.com/jayshuaz/portfolio-consultation';

  return (
    <>
      <section className="page-hero narrow">
        <p className="eyebrow">Tier 3 booking path</p>
        <h1>Book a focused portfolio or launch strategy call</h1>
        <p>
          High-ticket prospects should not have to squeeze into a generic form. Use this booking
          path for dynamic pricing, portfolio management, and new launch packages.
        </p>
      </section>
      <section className="section booking-section">
        <div className="booking-frame">
          <iframe title="Book a Jayshuaz consultation" src={calendlyUrl} loading="lazy" />
        </div>
      </section>
    </>
  );
}
