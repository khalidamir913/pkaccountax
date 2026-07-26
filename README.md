# PKAccountax Website

Marketing website for PKAccountax — bookkeeping, accounting, payroll, tax preparation & planning,
and financial management for U.S. startups, SMEs, and corporations.

Built with Next.js 14 (App Router) + TypeScript, Tailwind CSS with a custom design-token theme,
Framer Motion, and React Hook Form + Zod for the contact form.

## Project structure

```
src/
  app/
    page.tsx                    Home
    services/page.tsx           Services overview
    services/[slug]/page.tsx    Individual service pages (bookkeeping, accounting, payroll, tax,
                                 financial-management) — statically generated per service
    about/page.tsx               About / Founder
    contact/page.tsx             Contact form + booking CTA
    privacy/page.tsx             Privacy policy
    api/contact/route.ts         Contact form submission handler
    sitemap.ts / robots.ts       SEO
  components/                    Shared UI (Navbar, Footer, Button, Section, Reveal, LedgerCard, ...)
  components/home/                Home-page-only sections
  lib/services-data.ts            All service copy (included items, audiences, FAQs)
  lib/contact-schema.ts           Zod schema shared by the client form and the API route
```

## Getting started

Requires Node.js 18.18+ (Node 20+ recommended).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm run start
```

## Contact form email (Resend)

The contact form posts to `/api/contact`. Without any environment variables set, submissions are
validated and logged server-side, so the form works end-to-end in local development with zero
setup.

To send real notification emails via [Resend](https://resend.com):

1. Copy `.env.example` to `.env.local`.
2. Set `RESEND_API_KEY` to your Resend API key.
3. Set `CONTACT_TO_EMAIL` to the inbox that should receive submissions.
4. Update the `from` address in `src/app/api/contact/route.ts` once you've verified a sending
   domain in Resend (the default `onboarding@resend.dev` only works for testing).

No `resend` SDK dependency is required — the route calls Resend's HTTP API directly with `fetch`.

## Before launch

- **Stats band** (`src/components/home/StatsBand.tsx`): the four numbers are placeholders marked
  with `// PLACEHOLDER` — replace with real, verified figures.
- **Testimonials** (`src/components/home/Testimonials.tsx`): replace the bracketed placeholder
  quotes with real, permissioned client testimonials.
- **Founder portrait**: drop a photo at `public/mehmood-khan.jpg` and swap in the commented
  `next/image` block in `src/components/home/FounderSection.tsx` and `src/app/about/page.tsx`
  (the initials placeholder is used until then).
- Update `metadataBase` / canonical URLs in `src/app/layout.tsx` and `src/app/sitemap.ts` if the
  production domain differs from `https://pkaccountax.com`.

## Deploy to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project at [vercel.com/new](https://vercel.com/new) — no extra configuration needed,
   Vercel auto-detects Next.js.
3. Add `RESEND_API_KEY` and `CONTACT_TO_EMAIL` as environment variables in the Vercel project
   settings if you want the contact form to send real emails.
4. Point the `pkaccountax.com` domain at the Vercel project in the Domains tab.

## Design tokens

Defined in `tailwind.config.ts` and `src/app/globals.css`:

| Token | Value | Usage |
|---|---|---|
| `white` | `#FFFFFF` | Primary background |
| `ink` | `#0A0A0A` | Text, dark sections, footer |
| `green` | `#22C55E` | CTAs, accents, highlights |
| `green-dark` | `#15803D` | Hover states, small green text on white (AA contrast) |
| `gray` | `#F5F7F6` | Alternate section background |
| `line` | `rgba(10,10,10,0.08)` | Borders, dividers |

Font is Poppins (400/500/600/700) loaded via `next/font/google` with `display: swap`.
