# Backend requests from the dashboard work (2026-12)

For the backend agent (`mbp-backend`). Everything here is something the frontend already supports and
is waiting on, or a small clean-up it found. The frontend is feature-detected throughout: each piece
switches on when the backend sends the new keys, and nothing breaks before then. Order below is the
suggested order of work.

Frontend plan and status: [dashboard-changes-2026-12.md](dashboard-changes-2026-12.md).

| # | Request | Size | Blocks |
| --- | --- | --- | --- |
| 1 | Merge and deploy `app-ota-reporting` (app version reporting, Part A) | Small | App column, filters and App card in the admin console |
| 2 | 30-day gym and franchise sessions | Small | "Stay signed in" and the nav Dashboard button |
| 3 | App releases, offers, audit, `apk` upload, `apps.*` permissions (Part B) | Large | The App versions page |
| 4 | Powder in real grams | Large | Grams per unit, recipes in grams |
| 5 | A different powder per machine | Large | Powders page, per-jar powder choice. Needs 4 first |
| 6 | Email and link clean-up | Small | Nothing; wrong or dated wording |
| 7 | Optional: one login call that returns every role | Optional | A role chooser for shared emails |
| 8 | Console role hint: use the right session when one browser holds several | Small | Nothing; the wrong role's data shows (backlog) |

## 1. Deploy app version reporting (Part A)

Already built on branch `app-ota-reporting` (commit `0957ddb`). It needs merging to `main`, then
sandbox, then prod.

The frontend reads, for admin callers only (absent for franchise, gym and operator):

- `GET machines` rows and `GET machines/{sn}`: `appVersionCode`, `appVersionName`, `appBuild`,
  `appReportedAt`, `updateState`, `updateTarget`, `updateError`, `gsApps`, `gsEnabled`,
  `offeredVersionCode`. `null` means the machine has not reported; a missing key means "not yours to see".
- `GET machines` query: `appVersion`, `updateState`, `gsEnabled=yes`, `notLatest=yes`.
- `GET machines` response key `appVersions: [{ versionCode, versionName, machines }]`, newest first, over
  all machines.

Contract text: `mbp-machine/docs/HANDOFF-DASHBOARD-APP-VERSIONS.md` §2.

## 2. 30-day gym and franchise sessions

Details: [partner-session-backend-requirements.md](partner-session-backend-requirements.md).

- `mbp_gym` and `mbp_franchise` cookie `Max-Age` and token expiry: 30 days (today about 12 hours).
  Admin and operator stay as they are.
- `GET /gym/session` and `POST /login` (gym portal entry) return `expiresAt` (ISO), as the franchise routes already do.
- Optional: sliding expiry, so an unused session lapses after 30 days.
- `POST /logout` must end gym and franchise sessions on the server, not just clear the
  cookie, because the credential now lives 30 days.
- Password reset and set-password revoke that user's existing sessions.

## 3. App releases and offers (Part B)

Contract text: `mbp-machine/docs/HANDOFF-DASHBOARD-APP-VERSIONS.md` §5. The frontend is built to it
exactly (`shared/admin/appsSchema.ts`, `client/src/lib/appsApi.ts`). Summary of what it calls:

- **Upload:** `POST uploads` accepts `kind: "apk"`, `contentType: "application/vnd.android.package-archive"`,
  up to 100 MB; the browser PUTs to the presigned URL (no cookies) and then calls
  `POST uploads/{uploadId}/complete`.
- `POST apps/releases` `{ uploadId }` reads and checks the file. 201 `{ release }`. Refusals are 422 with
  `fieldErrors.file` as a plain sentence: wrong app, version not higher than the last, version at or above
  34712, signed with a different key, file did not arrive. The page shows that sentence as given.
- `GET apps/releases` `{ items: Release[] }`, newest first. `Release`: `{ versionCode, versionName, sha256,
  size, signedBy, uploadedBy, uploadedAt, counts: { onIt, offered, downloading, waiting, failed } }`. The
  counts come from the server; the browser never computes them.
- `POST apps/offers` `{ versionCode, serials, note }` creates a **pending** offer (201 `{ offer }`). 422 when
  `serials` is empty or over 50, a machine does not exist, or the canary rule fails (more than 3 machines
  until one has run that version, idle, for 10 minutes). The page shows the message as given.
- `GET apps/offers?state=pending|active|closed` `{ items: Offer[] }`. `Offer`: `{ id, versionCode,
  versionName, serials, note, state: pending|active|rejected|stopped, requestedBy, requestedAt, approvedBy,
  approvedAt, counts }`.
- `POST apps/offers/{id}/approve` (a different admin from the requester), `.../reject`, `.../stop`. Each
  returns `{ offer }`.
- `GET apps/audit` `{ items: [{ at, by, action, versionCode, serials?, note? }], nextCursor }`.
- **Permissions**, appended after `assets.edit` in `services/machine/src/admin/lib/permissions.ts` in this
  order: `apps.view`, `apps.edit`, `apps.approve.edit`. Admins hold all three. The frontend list in
  `shared/admin/viewerSchema.ts` mirrors the backend's order.

How the page decides who may approve: it disables the button when the offer's `requestedBy` equals the
viewer's email or name. The backend must enforce it; the button state is only an explanation. So
`requestedBy` should be the admin's email.

## 4. Powder in real grams

Full detail: [powder-grams-backend-requirements.md](powder-grams-backend-requirements.md). In short:
material `gramsPerUnit`, recipe lines carry `grams` (with `qty` derived), dispense and sold-out and cost
work in grams, the constant is stored on the order, and a short migration. `expendRate` stays stored and
required until the frontend stops sending it.

## 5. A different powder per machine

Full detail: [machine-powder-backend-requirements.md](machine-powder-backend-requirements.md). In short:
global `Powder` records (`GET/POST /powders`, `PATCH /powders/{id}`), a per-jar choice
(`PUT machines/{sn}/stock/{slotId}/powder`), stock rows carry `powder` and `gramsPerUnit`, and new
permissions `stock.powder.edit`, `powders.view`, `powders.edit`.

Permissions 3 and 5 both extend the same list; keep them in one change so the order stays consistent with
`shared/admin/viewerSchema.ts`.

## 6. Email and link clean-up

Gyms and franchises now sign in at one page (`/login`) and reset at one page (`/forgot-password`). Both
ask `POST /password-reset`. The frontend follows `mbp-backend/docs/frontend-auth-contract.md`:
`POST /login`, `POST /logout` and `POST /password-reset`, with the old per-role routes gone.

- **Gym dashboard email** (`domain/emailTemplates.ts`, around lines 734 and 768) says "Forgotten it? Reply
  to this email and we will issue a reset link." Gyms reset themselves now. Use the franchise wording:
  "use the reset link on the sign-in page".
- **Login links.** `gymLoginUrl` and `franchiseLoginUrl` (`domain/slug.ts`) build `/gym/login` and
  `/franchise/login`. The site redirects both to `/login`, so nothing is broken. Point them at
  `<base>/login` when convenient, then both button labels ("Gym Sign In", "Franchise Sign In") can read
  "Sign In".
- **Set-password links** (`/gym/set-password/<handle>`, `/franchise/set-password/<handle>`) are correct and
  should not change.
- **Supabase `forgot-password` function** (`supabase/functions` in the frontend repo) has
  `PASSWORD_RESET_REDIRECT_URL` pointing at `/forgot-password`. That page now handles gym and franchise
  resets only, so the function is a leftover from the removed customer login. If nothing calls it, delete
  it; do not repoint it.

## 7. Optional: one login call that returns every role

Today the browser tries franchise, then gym, one request each, and stops at the first success.
That is up to three round trips and, when one email is both a franchise and a gym owner, franchise wins and
the gym is unreachable from that email.

Optional `POST /auth/login` `{ email, password }` that checks all classes and returns the roles it matched,
setting a cookie only after the caller picks one if there is more than one. If this is built, the frontend
will show a chooser. Not needed for anything else here.

## 8. Console role hint (backlog, found in production 2026-12-13)

When one Chrome profile is signed in as admin and as a partner, the partner console shows admin data.
Signing out of admin fixes it.

Cause: `mbp_admin` and `mbp_partner` are both sent to `api.muscleboxpro.com`, and `resolveActor`
(`services/machine/src/admin/lib/actor.ts`) takes the first valid session in `PRECEDENCE`
(admin, franchise, operator, partner). The console never says which role the page is for. The same
happens for franchise or operator next to partner. Only the machine console is affected; the gym and
franchise dashboards read their own cookie.

Fix, backend first:

- Accept a header, for example `X-Console-Role: admin | franchise | partner | operator`, and try that
  role's cookie first. It only reorders; the cookie must still verify, so nothing new is granted.
- Add the header to `Access-Control-Allow-Headers` in `services/machine/src/admin/lib/respond.ts`
  (today `Content-Type, Authorization, X-View-As-Partner`). The frontend must not send it before this is
  deployed, or the browser rejects every console request in the preflight.
- Frontend, after that: send the header from `apiRequest` (`client/src/lib/apiClient.ts`) using the
  console the page belongs to (`/admin-machines-dashboard`, `/partner/...`, `/franchise/...`,
  `/operator/...`).

Until then: use a separate Chrome profile or an incognito window for the second role.
