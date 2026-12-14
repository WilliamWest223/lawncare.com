<!-- project-scaffold:begin -->
# lawncare.com
Full-stack marketing + booking website for Lewis Lawn Care (Next.js 15 App Router, plain JavaScript, no TypeScript).

## Commands
- Install: `npm ci`
- Dev: `npm run dev`
- Build: `npm run build`
- Start: `npm run start`
- No tests. `npm run lint` is not usable: no ESLint config exists, so `next lint` opens an interactive setup prompt. Use `npm run build` as the check.
- Done means `npm run build` passes.

## Conventions the code can't show
- API routes are Route Handlers in `app/api/*/route.js`; there are no Server Actions. Validate input there.
- Data is JSON files under `data/` via `lib/db.js` (gitignored runtime data); never commit it.
- Admin auth is `lib/auth.js` and needs `ADMIN_PASSWORD` (see `.env.example`). Values go in `.env.local`, never in code or this file.
- Shared UI lives in `components/`; service/pricing data in `lib/services.js`.
<!-- project-scaffold:end -->
