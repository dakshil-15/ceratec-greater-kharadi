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

## Environment variables

| Variable               | Purpose                                                                                       |
| ---------------------- | --------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Public URL of the site, used for absolute Open Graph image URLs.                              |
| `LEAD_WEBHOOK_URL`     | CRM / webhook that receives leads as JSON. **Required in production**: without it, leads are accepted but only logged on the server. |

## Project structure

```
app/
  layout.tsx            Fonts (next/font), global CSS, base metadata
  page.tsx              Landing page: metadata, JSON-LD and section order
  thank-you/            Post-submission page (personalised via ?name=&intent=visit)
  api/lead/route.ts     Validates leads and forwards them to LEAD_WEBHOOK_URL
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
proxy.ts                Sends `X-Robots-Tag: noindex` on localhost, dev.* and firsteconomy.com hosts
public/assets/          Images (pre-optimised WebP with 800w variants)
```

Most copy and pricing changes only need edits in `lib/content.ts`.

## Analytics events

Pushed to `window.dataLayer` (no personal data): `call_click`, `whatsapp_click`, `cta_click`, `configuration_select`, `masterplan_view`, `floor_plan_view`, `enquiry_modal_open`, `form_start`, `form_error`, `generate_lead`, `site_visit_request`, `thank_you_view`.

## Branching

- `main`: production
- `dev`: integration; feature branches merge here first
- `feature/*`: one branch per piece of work, opened as a PR into `dev`
