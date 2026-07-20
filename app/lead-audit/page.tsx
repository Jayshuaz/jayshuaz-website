import type { Metadata } from 'next';
import { LeadForm } from '@/components/LeadForm';

export const metadata: Metadata = {
  title: 'Free Listing Audit',
  description: 'Submit property details for a manual Jayshuaz OTA listing audit.',
};

export default function LeadAuditPage() {
  return (
    <>
      <section className="page-hero narrow">
        <p className="eyebrow">Free manual audit</p>
        <h1>Tell Jayshuaz where your property stands today</h1>
        <p>
          The form branches for new properties and underperforming live listings, then stores the
          submission for founder review and follow-up.
        </p>
      </section>
      <section className="section form-section">
        <LeadForm />
      </section>
    </>
  );
}
