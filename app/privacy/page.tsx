import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'How Jayshuaz Software Solutions handles lead and audit request information.',
};

export default function PrivacyPage() {
  return (
    <section className="page-hero narrow legal-copy">
      <p className="eyebrow">Privacy</p>
      <h1>Lead information is used only for service follow-up</h1>
      <p>
        Jayshuaz Software Solutions collects the property, contact, and listing details you submit so
        the founder can review your request and reply with an audit or relevant service path.
      </p>
      <p>
        Personal information is stored in the lead database, sent to the founder notification inbox,
        and not included in analytics events. Access should stay limited to the application service
        role and the founder operational inbox.
      </p>
      <p>
        To request deletion or correction, contact softwaresolutionsjayshuaz@gmail.com or use the
        site-wide WhatsApp link.
      </p>
    </section>
  );
}
