# Muscle Box Pro

Next.js 15 (App Router) frontend deployed on Vercel. Backend runs on Supabase (Auth, Postgres,
Edge Functions). Transactional email via SMTP + nodemailer.

> **Read [docs/supabase-gotchas.md](docs/supabase-gotchas.md) before creating any table or
> touching auth.** Supabase's defaults are permissive and implicit — RLS is off by default for
> tables created via SQL migrations, and `user_metadata` is writable by the user. Both have
> already caused real problems here. Open work is tracked in [.claude/TODO.md](.claude/TODO.md).

## Setup

```bash
npm install
cp .env.example .env.local
```

Set your Supabase project values in `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-publishable-key
```

Both are public by design — they ship in the client bundle. They are identifiers, not
credentials; see gotchas §3.

## Development

```bash
npm run dev          # http://localhost:3000  (Next + turbopack)
npm test             # vitest
npm run check        # tsc
```

## Deploy

### Corporate partnership and demo pages

The office SEO cluster starts at `/protein-vending-machine-for-offices`, with a distinct India
planning guide and eight city enquiry guides. Content and canonical paths live in
[`shared/seo/officePages.ts`](shared/seo/officePages.ts); a shared server-rendered layout keeps
the pages aligned with the workplace design. City guides do not claim confirmed service coverage.
All enquiries use the existing office demo form and endpoint. Flat market URLs are rewritten to
the static market route; internal slash URLs redirect to the canonical flat form. Unknown markets
return 404. Sitemap, `llms.txt` and IndexNow include all ten canonical pages.
The shared footer groups workplace and gym journeys, and lists the office guides and gym cities
under Locations, preserving every existing link.

`/office-partnership` and `/office-demo` have a separate corporate enquiry journey. The form calls
`POST /office/enquiries`; admin reads `GET /admin/office-enquiries` from the existing AWS API origin.
**Backend implementation and deployment are required before the form is released.** See
[the backend handoff](docs/office-enquiries-backend-requirements.md) for the contract and release checks.
The existing Supabase gym demo pipeline is unchanged. This feature does not implement employee
allowances, billing or subsidy enforcement.

**Frontend** — push to Vercel. Set `NEXT_PUBLIC_SUPABASE_URL` and
`NEXT_PUBLIC_SUPABASE_ANON_KEY` in Vercel env vars.

Note: `next.config.mjs` sets a strict CSP whose `connect-src` hardcodes the Supabase project
URL. If the project ref changes, update it or **every form fails silently in production only**
(`next dev` does not apply these headers the same way).

### Production go-live: machine console, shop, /join and /drinks

Every `NEXT_PUBLIC_MBP_*` value is read at build time, so redeploy after changing one. `.env.example`
says what each one does.

1. **Backend first** (mbp-backend, the owner's call). `MbpMachineIot-prod` is deployed. Next are
   `MbpMachine-prod`, then `MbpMachineAdmin-prod`. The `/admin-machines-dashboard` console needs `MbpMachineAdmin-prod`,
   because production derives its host as `api.muscleboxpro.com/machine-admin`. `MbpShop-prod` is approved
   for production (2026-10-04).
2. **Vercel production environment**
   - Leave unset, because they derive from `api.muscleboxpro.com`: `NEXT_PUBLIC_MBP_API_URL`, the
     two franchise API URLs, and the machine admin, machine IoT, shop and shop admin URLs.
   - Set `NEXT_PUBLIC_MBP_FRANCHISE_DOCS_ORIGIN` to the production franchise docs bucket.
   - Once `MbpMachineAdmin-prod` is deployed, set `NEXT_PUBLIC_MBP_MACHINE_FILES_BUCKET_ORIGIN` to
     `https://mbp-machine-files-prod-863181491735.s3.ap-south-1.amazonaws.com` and
     `NEXT_PUBLIC_MBP_MACHINE_FILES_CDN_ORIGIN` to that stack's `FilesBaseUrl`. Without them, drink
     picture uploads and images are blocked by the CSP.
   - There is no switch for the shop: `/join`, `/drinks`, the Shop pages and Remote control go live
     with the deploy. So merge only once `/shop`, `/shop-admin` and `/machine-admin` on
     `api.muscleboxpro.com` answer with JSON, not API Gateway's `Missing Authentication Token`.
   - Register the Razorpay shop webhook for production, or paid orders never get their code.
3. **SEO side effects.** A production build pings IndexNow with every URL in `INDEXNOW_URLS`
   (`next.config.mjs`), `/join` and `/drinks` included. A local `next build` pings it too.
4. **After the deploy**, check `/sitemap.xml`, `/robots.txt` and `/llms.txt`. Check that `/admin-machines-dashboard`
   loads a machine and that a drink picture shows. Once the shop is on, buy a drink on `/drinks` to
   check that the Razorpay checkout passes the CSP.

**Edge Functions** — deploy via Supabase CLI:

```bash
supabase functions deploy demo-request campaign-request contact-request investor-request \
  auth-signup verify-email resend-verification forgot-password health
```

`send-email` also exists but is unused and slated for deletion — see TODO A3.

**Secrets** — set in Supabase. The `SUPABASE_` prefix is reserved by the platform, which is why
the service-role vars carry an `ENV_` prefix (gotchas §8):

```bash
supabase secrets set \
  ENV_SUPABASE_URL=... ENV_SUPABASE_SERVICE_ROLE_KEY=... SUPABASE_ANON_KEY=... \
  SMTP_HOST=... SMTP_PORT=465 SMTP_SECURE=true SMTP_USER=... SMTP_PASS=... \
  SMTP_FROM="Muscle Box Pro <no-reply@muscleboxpro.com>" \
  EMAIL_VERIFICATION_SECRET=... EMAIL_VERIFICATION_TTL_MINUTES=60 \
  EMAIL_VERIFICATION_URL_BASE=... FRONTEND_URL=... PASSWORD_RESET_REDIRECT_URL=...
```

See `supabase/functions/.env` for the full list, including the `*_REQUEST_CC` and IMAP vars used
by the local dashboard.

**Database** — apply migrations:

```bash
supabase db push
```

## Project Structure

```
app/                 Next.js App Router — route shells: metadata + JSON-LD only
client/src/
  pages/             the actual page components, rendered by app/*/page.tsx
  components/ui/     shadcn/ui + Radix
  lib/               supabase client, auth helpers, query client
shared/
  validation/        Zod schemas (shared between client + edge functions)
  email/             HTML email templates
lib/                 Edge function utilities (Supabase admin client, SMTP, env)
supabase/
  functions/         Supabase Edge Functions (Deno — not Node, see gotchas §10)
  migrations/        SQL migrations
local_dashboard/     Standalone Express app (on-prem): IMAP inbox tool + PhonePe bridge
docs/                Engineering notes
```

The `app/` ↔ `client/src/pages/` split is a leftover of a Vite→Next migration. `@` aliases to
`client/src`, `@shared` to `shared/` (configured in `next.config.mjs`).

## Setup Supabase CLI

```bash
supabase login
supabase link --project-ref esyfzbcoufjcnakloahc
supabase functions deploy
supabase db push
```

## Local dashboard

Separate CommonJS Express app, not part of the Next build:

```bash
cd local_dashboard && npm install && npm start   # http://localhost:4000
```

Provides an IMAP inbox/reply tool, a Supabase stats view, and the PhonePe payment bridge for
vending machines (`/order/*`), exposed via ngrok. The payment bridge is being rebuilt on AWS —
code and design now live in a separate repo, `mbp-backend`
(`~/github/mbp-backend` — see `docs/payment-api-design.md` there). Tasks in
[.claude/TODO.md](.claude/TODO.md) Track B.

> The `/order/*` routes verify the vendor's `key` / `key-md5` / `timestamp` headers
> (`lib/gsAuth.js`), but **`GS_AUTH_MODE` defaults to `observe` — failures are logged, not
> rejected**, until one real machine request confirms the digest construction. Set `GS_API_KEY` and
> `GS_API_SECRET` in `local_dashboard/.env`, then `GS_AUTH_MODE=enforce`. The refund endpoint is
> still a stub that refunds nothing. Do not point a production machine at this. See TODO A4.
