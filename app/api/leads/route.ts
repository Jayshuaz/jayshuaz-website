import { neon } from '@neondatabase/serverless';
import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

type LeadPayload = {
  leadType?: string;
  serviceInterest?: string;
  propertyName?: string;
  location?: string;
  contactName?: string;
  email?: string;
  phone?: string;
  propertyCount?: string;
  message?: string;
  sourcePage?: string;
  otaLinks?: Record<string, string>;
  whatsappOptIn?: boolean;
};

const rateLimit = new Map<string, { count: number; resetAt: number }>();
const windowMs = 60_000;
const maxRequests = 5;

function clientKey(request: NextRequest) {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
}

function isRateLimited(key: string) {
  const now = Date.now();
  const current = rateLimit.get(key);

  if (!current || current.resetAt < now) {
    rateLimit.set(key, { count: 1, resetAt: now + windowMs });
    return false;
  }

  current.count += 1;
  return current.count > maxRequests;
}

function requiredString(value: unknown, max = 200) {
  return typeof value === 'string' && value.trim().length > 0 && value.trim().length <= max;
}

function validate(payload: LeadPayload) {
  if (!['no_listings', 'underperforming'].includes(payload.leadType || '')) {
    return 'Choose whether you have no listings or are listed but underperforming.';
  }

  if (!requiredString(payload.serviceInterest) || !requiredString(payload.propertyName, 120)) {
    return 'Service interest and property name are required.';
  }

  if (!requiredString(payload.location, 160) || !requiredString(payload.contactName, 120)) {
    return 'Location and contact name are required.';
  }

  if (!requiredString(payload.email, 160) || !payload.email?.includes('@')) {
    return 'A valid email is required.';
  }

  if (!requiredString(payload.phone, 40)) {
    return 'Phone or WhatsApp number is required.';
  }

  return null;
}

async function sendEmail(payload: LeadPayload) {
  const apiKey = process.env.RESEND_API_KEY;
  const founderEmail = process.env.FOUNDER_EMAIL;
  const from = process.env.LEAD_EMAIL_FROM;

  if (!apiKey || !founderEmail || !from) {
    return { skipped: true };
  }

  const subject = `New Jayshuaz lead: ${payload.propertyName}`;
  const html = `
    <h1>New Jayshuaz lead</h1>
    <p><strong>Path:</strong> ${payload.leadType}</p>
    <p><strong>Service:</strong> ${payload.serviceInterest}</p>
    <p><strong>Property:</strong> ${payload.propertyName}</p>
    <p><strong>Location:</strong> ${payload.location}</p>
    <p><strong>Contact:</strong> ${payload.contactName}</p>
    <p><strong>Email:</strong> ${payload.email}</p>
    <p><strong>Phone:</strong> ${payload.phone}</p>
    <p><strong>WhatsApp opt-in:</strong> ${payload.whatsappOptIn ? 'Yes' : 'No'}</p>
    <p><strong>OTA links:</strong> ${Object.values(payload.otaLinks || {}).filter(Boolean).join(', ') || 'None supplied'}</p>
    <p><strong>Message:</strong></p>
    <p>${payload.message || 'No extra message supplied.'}</p>
  `;

  const headers = {
    Authorization: `Bearer ${apiKey}`,
    'Content-Type': 'application/json',
  };

  const founderResponse = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers,
    body: JSON.stringify({ from, to: founderEmail, subject, html }),
  });

  const leadResponse = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers,
    body: JSON.stringify({
      from,
      to: payload.email,
      subject: 'Jayshuaz received your audit request',
      html: `<p>Hi ${payload.contactName},</p><p>Thanks for contacting Jayshuaz Software Solutions. Your request was received and will be reviewed manually.</p><p>Regards,<br/>Jayshuaz Software Solutions</p>`,
    }),
  });

  if (!founderResponse.ok || !leadResponse.ok) {
    throw new Error('Email provider rejected the notification request.');
  }

  return { skipped: false };
}

async function insertLead(payload: LeadPayload) {
  const databaseUrl = process.env.DATABASE_URL || process.env.POSTGRES_URL;

  if (!databaseUrl) {
    return { skipped: true };
  }

  const sql = neon(databaseUrl);

  await sql`
    insert into lead_submissions (
      lead_type,
      service_interest,
      property_name,
      location,
      contact_name,
      email,
      phone,
      property_count,
      message,
      source_page,
      ota_links,
      whatsapp_opt_in,
      status,
      metadata
    ) values (
      ${payload.leadType},
      ${payload.serviceInterest},
      ${payload.propertyName},
      ${payload.location},
      ${payload.contactName},
      ${payload.email},
      ${payload.phone},
      ${payload.propertyCount || null},
      ${payload.message || null},
      ${payload.sourcePage || 'unknown'},
      ${JSON.stringify(payload.otaLinks || {})},
      ${Boolean(payload.whatsappOptIn)},
      'new',
      ${JSON.stringify({ scorecardVersion: null, automatedScoring: false })}
    )
  `;

  return { skipped: false };
}

export async function POST(request: NextRequest) {
  const key = clientKey(request);

  if (isRateLimited(key)) {
    return NextResponse.json({ error: 'Too many requests. Please try again in a minute.' }, { status: 429 });
  }

  let payload: LeadPayload;
  try {
    payload = (await request.json()) as LeadPayload;
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const validationError = validate(payload);
  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  try {
    const db = await insertLead(payload);
    const email = await sendEmail(payload);

    return NextResponse.json({ ok: true, db, email });
  } catch {
    return NextResponse.json(
      { error: 'The request was valid, but the server could not finish delivery.' },
      { status: 502 },
    );
  }
}

export async function GET() {
  return NextResponse.json({ ok: true, route: 'lead-submissions' });
}
