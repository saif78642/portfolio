# Mohammad Saif Khan, portfolio

React and Vite single-page portfolio. Content lives in `src/data/portfolioData.js`; edit there, then `npm run build`.

Design: Hallmark Console theme (graphite), audit-trail layout with studio-retouched portrait. No invented metrics.

## Contact form (Nodemailer)
The contact form posts to `/api/contact`, powered by a shared Nodemailer handler (`server/contactHandler.js`):
- **Local (`npm run dev` / `npm run preview`)**: Vite server middleware in `vite.config.js` handles `POST /api/contact`. Copy `.env.example` to `.env` and fill in your 16-character Gmail App Password (`SMTP_PASS`).
- **Production (Cloudflare Pages)**: `functions/api/contact.js` uses `nodejs_compat` (`wrangler.toml`). Add `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_TO`, and `CONTACT_FROM` in Cloudflare Pages (`Settings -> Environment variables`), or set the password secret via `npx wrangler pages secret put SMTP_PASS`.

If SMTP credentials are not configured yet, the endpoint returns `503 SMTP_NOT_CONFIGURED` and the UI offers a one-click pre-filled `mailto:` fallback link so visitors never lose their message.

## Harness² loop
Propose-Probe-Compose, deterministic probe: `npm run probe` (or `python3 probe_frontend.py`) — 20 checks:
schema, canonical, robots, sitemap, OG/Twitter image, portrait assets, fonts, motion,
focus, print contrast, skip link, ARIA states, Nodemailer backend config, accessible contact form,
touch targets, truthfulness, and bundle size.
Run it after every change; a failing probe blocks deploy. Model-backed Harness²
benchmark lanes stay gated per the connector doc.
