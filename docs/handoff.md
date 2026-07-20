# Phase 1 Handoff

Implemented foundation:

- Migrated from static-only runtime to Next.js App Router.
- Added service overview and service detail routes for all three tiers.
- Added conditional lead form for `no_listings` and `underperforming` paths.
- Added `/api/leads` with validation, basic in-memory rate limiting, optional Postgres insert, and optional Resend notifications.
- Added repo-backed testimonial collection that renders cleanly with zero published testimonials.
- Added site-wide WhatsApp CTA and Tier 3 booking page.
- Added database schema, README runbook, contributor notes, and CI workflow.

Deferred Phase 2 by design:

- Automated audit scoring: defer until enough lead volume exists to justify scoring logic and calibration.
- Payment automation for monthly retainers: defer until retainer pricing and billing workflow are decided.
- Multi-property portfolio dashboard: defer until owner/operator requirements are concrete.

Pre-launch tasks for founder/operator:

- Configure Vercel environment variables from `.env.example`.
- Create the Postgres table with `db/schema.sql`.
- Set real Calendly URL.
- Configure uptime checks for `/` and `/api/leads`.
- Confirm GitHub branch protection for `master` with PR review required.
