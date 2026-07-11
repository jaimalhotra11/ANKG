# ANKG & Associates — Next.js Website

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Fonts**: `next/font/google` (Playfair Display, Inter) — self-hosted at build time, no external font requests
- **Animations**: CSS scroll-reveal (no library dependency)
- **Images**: Next.js Image component with remote patterns
- **TypeScript**: Fully typed
- **SEO**: Metadata API, sitemap.xml, robots.txt, JSON-LD schema
- **Content**: centralized in `src/lib/content.ts`, `src/lib/blog.ts`, `src/lib/complianceCalendar.ts` — single source of truth for firm info, partner bios, services, credentials, blog articles, and compliance due dates

## Pages
- `/` — Homepage
- `/about/firm` — About the Firm
- `/about/partners` — Partners (CA Naresh Gupta & CA Asha Sharma)
- `/about/values` — Values & Strength
- `/services/*` — 10 service pages (audit, income-tax, gst, accounting, financial-planning, startup, registrations, nbfc, iec, succession)
- `/blog` — Blog listing with category filter
- `/blog/[slug]` — Full-length blog articles
- `/compliance-calendar` — Quarterly compliance calendar
- `/career` — Career, with Formspree-backed application form
- `/contact` — Contact, with Formspree-backed enquiry form
- `/privacy` — Privacy Policy

## Setup & Run

```bash
npm install
cp .env.local.example .env.local   # then fill in real values
npm run dev        # Development server on http://localhost:3000
npm run build      # Production build
npm run start      # Start production server
```

## Environment Variables

See `.env.local.example`. Required before forms and search verification work in production:

- `NEXT_PUBLIC_FORMSPREE_CONTACT_ID` / `NEXT_PUBLIC_FORMSPREE_CAREER_ID` — create two forms at [formspree.io](https://formspree.io) and paste each form's ID here. Until set, both forms show a friendly "not yet connected" message with a direct email/phone fallback instead of failing silently.
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` — the content value of the Google Search Console HTML verification tag.

## Deployment (Vercel — Recommended)

1. Push this code to GitHub
2. Import the repo in [vercel.com](https://vercel.com)
3. Set the environment variables above in the Vercel project settings
4. Deploy — Vercel auto-detects Next.js

## After Deployment
1. Confirm `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` is set, then submit `https://ankgassociates.com/sitemap.xml` to Google Search Console
2. Set up Google Business Profile for both Gurugram and Delhi offices
3. Verify the two Formspree forms are receiving submissions in production
4. Confirm the Google Maps embed on `/contact` resolves to the correct pin for the office address

## Content & Compliance Notes

Website copy is written to align with ICAI's Code of Ethics restrictions on advertising and solicitation: no superlative claims ("best", "leading", "No. 1"), no client testimonials, no comparison with other firms, and no unverifiable statistics. Only factual, verifiable information is used — founding year, empanelments, individually-named partner experience, and qualifications. When adding new copy, keep to the same standard.

## Color Palette
- `ink` (#0D1B2A) — Primary dark
- `gold` (#C8973A) — Brand accent
- `sage` (#1E5C45) — Secondary accent
- `cream` (#FAFAF8) — Light background
# ANKG
