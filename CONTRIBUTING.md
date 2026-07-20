# Contributor Notes

This repo is a small Next.js platform, not just a static marketing page.

## Guardrails

- Do not commit secrets or customer PII.
- Do not fabricate testimonials, case-study metrics, or prices.
- Keep automated audit scoring out of Phase 1; submissions are structured for manual founder review first.
- Keep high-ticket Tier 3 prospects on `/portfolio-consultation`, not the generic lead form.
- Treat `content/testimonials` as founder-editable content.

## Checks

Run before opening a PR:

- `npm run lint`
- `npm run typecheck`
- `npm run build`

## PR Shape

Prefer small PRs: migration, service pages, lead form/API, CMS content, CI/docs.
