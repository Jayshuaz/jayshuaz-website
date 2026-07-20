'use client';

import { FormEvent, useMemo, useState } from 'react';
import { services } from '@/lib/services';

type LeadType = 'no_listings' | 'underperforming';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export function LeadForm() {
  const [leadType, setLeadType] = useState<LeadType>('underperforming');
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');

  const tierOneTwoServices = useMemo(
    () => services.filter((service) => service.leadPath === 'audit-form'),
    [],
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('submitting');
    setMessage('');

    const form = new FormData(event.currentTarget);
    const payload = {
      leadType,
      serviceInterest: String(form.get('serviceInterest') || ''),
      propertyName: String(form.get('propertyName') || ''),
      location: String(form.get('location') || ''),
      contactName: String(form.get('contactName') || ''),
      email: String(form.get('email') || ''),
      phone: String(form.get('phone') || ''),
      propertyCount: String(form.get('propertyCount') || ''),
      message: String(form.get('message') || ''),
      sourcePage: 'lead-audit',
      otaLinks: {
        airbnb: String(form.get('airbnbLink') || ''),
        booking: String(form.get('bookingLink') || ''),
        other: String(form.get('otherOtaLink') || ''),
      },
      whatsappOptIn: form.get('whatsappOptIn') === 'on',
    };

    const response = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      event.currentTarget.reset();
      setLeadType('underperforming');
      setStatus('success');
      setMessage('Thanks. Your request was received and Jayshuaz will follow up manually.');
      return;
    }

    const data = (await response.json().catch(() => null)) as { error?: string } | null;
    setStatus('error');
    setMessage(data?.error || 'Something went wrong. Please try again or use WhatsApp.');
  }

  return (
    <form className="lead-form" onSubmit={handleSubmit}>
      <fieldset>
        <legend>Where are you now?</legend>
        <label className="radio-card">
          <input
            type="radio"
            name="leadType"
            value="underperforming"
            checked={leadType === 'underperforming'}
            onChange={() => setLeadType('underperforming')}
          />
          <span>
            <strong>I am listed but underperforming</strong>
            <small>Share the existing OTA links so Jayshuaz can review what is live.</small>
          </span>
        </label>
        <label className="radio-card">
          <input
            type="radio"
            name="leadType"
            value="no_listings"
            checked={leadType === 'no_listings'}
            onChange={() => setLeadType('no_listings')}
          />
          <span>
            <strong>I have no listings yet</strong>
            <small>Start with property basics and the launch channel you want first.</small>
          </span>
        </label>
      </fieldset>

      <div className="form-grid">
        <label>
          Service interest
          <select name="serviceInterest" required defaultValue="free-listing-audit">
            {tierOneTwoServices.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.title}
              </option>
            ))}
          </select>
        </label>
        <label>
          Property name
          <input name="propertyName" required maxLength={120} />
        </label>
        <label>
          Location
          <input name="location" required maxLength={160} placeholder="City, region, country" />
        </label>
        <label>
          Number of properties
          <input name="propertyCount" inputMode="numeric" maxLength={4} placeholder="1" />
        </label>
        <label>
          Your name
          <input name="contactName" required maxLength={120} />
        </label>
        <label>
          Email
          <input name="email" type="email" required maxLength={160} />
        </label>
        <label>
          Phone or WhatsApp
          <input name="phone" required maxLength={40} />
        </label>
      </div>

      {leadType === 'underperforming' ? (
        <div className="conditional-panel">
          <h3>Current listing links</h3>
          <label>
            Airbnb link
            <input name="airbnbLink" type="url" placeholder="https://www.airbnb.com/rooms/..." />
          </label>
          <label>
            Booking.com link
            <input name="bookingLink" type="url" placeholder="https://www.booking.com/hotel/..." />
          </label>
          <label>
            Other OTA link
            <input name="otherOtaLink" type="url" />
          </label>
        </div>
      ) : (
        <div className="conditional-panel">
          <h3>Launch context</h3>
          <p>
            No OTA links needed yet. Tell us whether the property is ready for guests, under
            renovation, or still being prepared.
          </p>
        </div>
      )}

      <label>
        What should Jayshuaz know first?
        <textarea name="message" rows={5} maxLength={1200} />
      </label>

      <label className="checkbox-line">
        <input name="whatsappOptIn" type="checkbox" />
        <span>Jayshuaz may follow up by WhatsApp about this audit request.</span>
      </label>

      <p className="privacy-note">
        We will only use these details to prepare and send your audit or service follow-up. No PII is
        sent to analytics events.
      </p>

      <button type="submit" className="primary-button" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Sending...' : 'Submit audit request'}
      </button>
      {message && <p className={`form-status ${status}`}>{message}</p>}
    </form>
  );
}
