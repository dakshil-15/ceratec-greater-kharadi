# Codename Greater Kharadi — Landing Page

Landing page for **Codename Greater Kharadi**, Awhalwadi, Pune by Ceratec Group. Built with Next.js 16 (App Router), React 19, GSAP + ScrollTrigger and Lenis.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

| Script              | What it does                         |
| ------------------- | ------------------------------------ |
| `npm run dev`       | Local dev server                     |
| `npm run build`     | Production build                     |
| `npm start`         | Serve the production build           |
| `npm run lint`      | ESLint                               |
| `npm run typecheck` | Generate route types and run `tsc`   |
| `npm run db:migrate` | Create / update the `leads` table (reads `DATABASE_URL` from `.env.local` or the environment) |

## Environment variables

| Variable               | Purpose                                                                                       |
| ---------------------- | --------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Public URL of the site, used for absolute Open Graph image URLs.                              |
| `DATABASE_URL`         | PostgreSQL connection string (Neon, Supabase, Vercel Postgres, RDS...). Leads are stored here and shown in the admin panel. |
| `LEAD_WEBHOOK_URL`     | Optional CRM / webhook that also receives every lead as JSON.                                  |
| `ADMIN_EMAIL`          | Admin panel login email.                                                                      |
| `ADMIN_PASSWORD`       | Admin panel password. Use a long, unique one.                                                 |
| `ADMIN_SESSION_SECRET` | 32+ character random string that signs the admin session cookie. Changing it signs everyone out. |

Set at least one of `DATABASE_URL` or `LEAD_WEBHOOK_URL` in production; with neither, leads are accepted but only logged. A form submission only fails for the visitor when the lead could be saved nowhere.

## Leads admin panel

`/admin` (noindex, login required):

- **Dashboard**: leads today / 7 / 30 days / all time, counts by status, leads per day for 30 days, and breakdowns by form, UTM campaign, configuration and intent.
- **Leads**: search by name, phone or email; filter by status, form, configuration and date range (IST); 25 per page; change status inline; bulk delete.
- **Lead detail**: all form and tracking fields, call / WhatsApp buttons, status and notes, delete.
- **Export CSV**: downloads every lead matching the current filters.

Setup: set `DATABASE_URL` and the three `ADMIN_*` variables, then run `npm run db:migrate` once. The schema lives in `db/schema.sql` and is safe to re-run.

## Project structure

```
app/
  layout.tsx            Fonts (next/font), global CSS, base metadata
  page.tsx              Landing page: metadata, JSON-LD and section order
  thank-you/            Post-submission page (personalised via ?name=&intent=visit)
  api/lead/route.ts     Validates leads, stores them in Postgres and forwards them to LEAD_WEBHOOK_URL
  admin/                Leads admin panel (login, dashboard, leads list/detail, CSV export)
  globals.css           Full stylesheet
components/
  landing/sections/     Server-rendered page sections
  landing/*.tsx         Interactive client pieces (forms, tabs, drawer, popup, floor plans)
  landing/LandingProvider.tsx  Shared state: menu, popups, scroll lock, form pre-selection
lib/
  content.ts            All copy, prices, amenities, distances and plan data
  landing/motion.ts     GSAP / ScrollTrigger / Lenis choreography
  landing/silk.ts       WebGL hero background
  analytics.ts          dataLayer events for GTM / GA4
  leads.ts              Lead types, statuses and list query parsing (shared)
  server/               Server-only: Postgres client, admin session auth, lead queries
db/schema.sql           Leads table
proxy.ts                Sends `X-Robots-Tag: noindex` on localhost, dev.*, firsteconomy.com hosts and /admin
public/assets/          Images (pre-optimised WebP with 800w variants)
```

Most copy and pricing changes only need edits in `lib/content.ts`.

## Analytics events

Pushed to `window.dataLayer` (no personal data): `call_click`, `whatsapp_click`, `cta_click`, `configuration_select`, `masterplan_view`, `floor_plan_view`, `enquiry_modal_open`, `form_start`, `form_error`, `generate_lead`, `site_visit_request`, `thank_you_view`.

## Branching

- `main`: production
- `dev`: integration; feature branches merge here first
- `feature/*`: one branch per piece of work, opened as a PR into `dev`
