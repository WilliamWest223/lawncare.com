# Lewis Lawn Care

Full-stack marketing and booking website for Lewis Lawn Care, built with
Next.js 16 (App Router).

## Features

- Landing page with an animated hero, service cards, a four-step process,
  testimonials, a marquee, and CTA bands
- Instant quote calculator: a lawn size slider plus a service and frequency
  picker with live pricing. Quotes are saved to the backend.
- Online booking with a date picker and live time-slot availability. The server
  rejects double bookings.
- Before/after slider on the gallery page that you can drag to compare
- Contact form. Messages are stored and show up in the admin dashboard.
- Admin dashboard (`/admin`), password protected, with quotes, bookings, and
  messages, KPI cards, a quoted-pipeline total, and status tracking for each lead
- Custom design system: Fraunces + Karla, a grain texture, scroll-reveal
  animations, and a fully responsive layout

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Admin access

Visit `/admin`. There is no default password: copy `.env.example` to `.env.local`
and set `ADMIN_PASSWORD` (and set the same variable in your host's environment).
If it is unset, the admin area refuses every login.

## Data storage

Leads are stored as JSON under `data/` (git-ignored), so there's no database to
set up. You can swap `lib/db.js` for Postgres/Supabase later without touching
the code that calls it from the routes.

## Pushing to GitHub

```bash
git remote add origin https://github.com/<your-username>/lewis-lawn-care.git
git push -u origin main
```

## Deploying

Works out of the box on any Node host (`npm run build && npm start`).
On serverless hosts (Vercel), the JSON file store doesn't persist, so connect a
database for production.

## Replacing placeholder art

Gallery images are stylized SVG scenes (`components/LawnScene.js`). Drop real photos
into `public/` and swap the `<LawnScene />` components for `<Image />` when ready.
