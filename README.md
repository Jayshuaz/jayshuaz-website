# Jayshuaz Website Platform

Next.js lead-generation and light-CRM platform for Jayshuaz Software Solutions.

## Architecture

- Next.js App Router on Vercel.
- Serverless API route at `/api/leads` for lead submissions.
- Managed Postgres via `DATABASE_URL` or Vercel `POSTGRES_URL`.
- Resend for founder notifications and lead acknowledgments.
- Testimonials/case studies are repo-backed JSON files in `content/testimonials` so the public site renders safely with zero entries and never fabricates proof.
- Calendly-style Tier 3 path is embedded at `/portfolio-consultation` through `NEXT_PUBLIC_CALENDLY_URL`.
- WhatsApp click-to-chat is site-wide and mobile-visible.

## Local Setup

1. Install dependencies: `npm install`
2. Copy env example: `.env.example` to `.env.local`
3. Create the database table using `db/schema.sql`
4. Run dev server: `npm run dev`
5. Visit `http://localhost:3000`

## Required Environment Variables

- `DATABASE_URL` or `POSTGRES_URL`
- `RESEND_API_KEY`
- `FOUNDER_EMAIL`
- `LEAD_EMAIL_FROM`
- `NEXT_PUBLIC_WHATSAPP_NUMBER`
- `NEXT_PUBLIC_CALENDLY_URL`
- `NEXT_PUBLIC_SITE_URL`

If DB or email variables are missing, `/api/leads` accepts valid test payloads and reports skipped delivery in JSON. Production must configure both.

## Deployment

Vercel should detect `framework: nextjs` from `vercel.json`. Preview deployments should run automatically on PRs, and `master` should remain production.

Rollback path: in Vercel, open the project Deployments tab, choose the last known-good deployment, select the deployment menu, and promote or rollback to it.

## Operations Runbook

If form submissions are not arriving:

1. Submit a test request to `/lead-audit` and check the browser response.
2. Check Vercel function logs for `/api/leads`; do not log PII while debugging.
3. Confirm `DATABASE_URL` or `POSTGRES_URL` is set and the table in `db/schema.sql` exists.
4. Confirm `RESEND_API_KEY`, `FOUNDER_EMAIL`, and `LEAD_EMAIL_FROM` are set.
5. Check Resend provider status and delivery logs.
6. Use the site-wide WhatsApp path as temporary manual fallback while resolving delivery.

Monitoring to configure in production:

- Uptime check for `/`.
- Uptime check for `/api/leads` using `GET`.
- Vercel serverless error alerts at minimum; add Sentry if function error volume becomes meaningful.

Weekly founder checklist:

- Review testimonial/case-study content for stale claims.
- Confirm Calendly link still loads.
- Review new leads and update lead status outside the public site until CRM workflow expands.
