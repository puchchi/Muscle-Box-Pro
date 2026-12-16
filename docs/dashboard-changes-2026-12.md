# Dashboard changes: todo, current state and backend needs

Written 2026-12-04. Repos: frontend `Muscle-Box-Pro`, backend `mbp-backend` (`services/machine`), machine app `mbp-machine`.
Everything under "Current state" was checked in code or in the repos' docs, not assumed.

## Status

*2026-12-07:* items 3 and 4 are superseded by [partners-plan.md](partners-plan.md): consume rate is replaced by calibration from weigh tests, powders by material sets. Role `gym` is now `partner` and `/gym/dashboard` is `/partner/dashboard` throughout.

| Item | State |
| --- | --- |
| 5. Rename and admin-only | Done (2026-12-05). D1 taken as recommended: other roles use their own prefix |
| 2. One login | Done (2026-12-05). Frontend only; D2 taken as franchise first, then gym |
| 1A. App versions, list and detail | Done (2026-12-05), against the contract on backend branch `app-ota-reporting` |
| 3. Real grams for powder | Frontend done (2026-12-05). Backend open: [docs/powder-grams-backend-requirements.md](powder-grams-backend-requirements.md). Extended 2026-12-07: calibration from three tests replaces the single-test helper ([partners-backend-requirements.md](partners-backend-requirements.md) B1) |
| 4. Different powder per machine | Frontend done for phase 1 (2026-12-05), **superseded 2026-12-07 by material sets** ([partners-plan.md](partners-plan.md)). The backend never built it; the Powders page is to be removed |
| 6. Sign out top right, partners stay signed in | Frontend done (2026-12-06). Backend open: [docs/partner-session-backend-requirements.md](partner-session-backend-requirements.md) |
| 1B. App versions page | Frontend done (2026-12-06), tested against the handoff contract. Backend open: `apps/*` routes, `apk` upload kind, `apps.*` permissions |

## Suggested order

1. **5. Rename `/machines` and make it admin-only.** Do it first: every new page below would otherwise be built twice.
2. **2. One login screen.** Frontend only.
3. **1A. App versions on the machines list and detail.** Backend is ready on branch `app-ota-reporting`.
4. **3. Real grams for powder.** Needs backend.
5. **4. Different powder per machine in the same jar.** Builds on 3 and needs backend.
6. **1B. App versions page (releases, offers, approval).** Backend not started; build against a mock.

## Decisions needed before building

| # | Question | Why it matters | Recommendation |
| --- | --- | --- | --- |
| D1 | When `/machines` becomes admin-only, what do franchise, gym and operator get? | Franchise today uses the machine console for everything in the franchise guide (machines, statistics, orders, stock, remote control). Gym links to it. Operators sign in on it | Keep the console components, mount them under each role's own prefix (see item 5). Nobody loses a feature |
| D2 | A person with the same email as a gym owner and a franchise owner: which dashboard? | A single login tries franchise first, then gym | Backend returns all roles for the account; UI shows a chooser. Until then: franchise wins, documented |
| D3 | Item 3: replace "Consume rate" with what? | See item 3 | `gramsPerUnit` (grams of powder per board unit), set per material |
| D4 | Item 4: do two machines differ in the same jar by **brand of the same flavour**, or by **flavour**? | Brand swap only needs a different calibration and cost per machine. A flavour swap also changes which drinks the machine can sell | Phase 1 covers brand swap (jar stays the recipe's reference). Flavour swap is phase 2 |

## 1. App versions (handoff from the machine agent)

Source: `mbp-machine/docs/HANDOFF-DASHBOARD-APP-VERSIONS.md`. Admins only; franchise, gym and operator must see nothing new and no empty column.

### Current state

- Backend Part A (version, update state and GS fields on `GET machines` and `GET machines/{sn}`, new filters, `appVersions` counts) is committed on `mbp-backend` branch `app-ota-reporting` (commit `0957ddb`), not yet on `main` or sandbox.
- Backend Part B (`apps/releases`, `apps/offers`, `apps/audit`, `apk` upload kind, `apps.*` permissions) does not exist yet.
- Frontend: `machineRowSchema` and `machineSchema` in `shared/admin/machinesSchema.ts` ignore unknown keys, so nothing breaks today. `MachineListFilters` in `shared/admin/machines.ts` has no app filters. `PERMISSIONS` in `shared/admin/viewerSchema.ts` mirrors the backend list and has no `apps.*`. `UploadKind` has no `apk`.

### Part A tasks

- [x] Schema: the ten optional fields on `machineRowSchema` and `machineSchema`, `appVersions` on `machineListSchema`. An absent key means "not yours to see"; null means the machine has not reported (`seesApp` in `machines/appRules.ts`).
- [x] Filters: `appVersion`, `updateState`, `gsEnabled`, `notLatest` in `MachineListFilters`, `machineFilters()` and the query string.
- [x] Machines list: **App** column (name, code in brackets, build in the tooltip, dash when null) and **GS** column (red Enabled badge). Both appear only when the response carries `appVersions`, so franchise, gym and operator see no new or empty column.
- [x] Count strip above the table: one chip per version from `appVersions`, each applies the App version filter.
- [x] Filters: App version dropdown, Update state, Not on the latest, GS enabled.
- [x] Machine page: **App** card under Machine facts on the Settings tab (`machines/AppPanel.tsx`): version and code, build, reported time, update chip in the handoff colours, `updateError` when failed, offered version, vendor apps by friendly name with GS in red. The chip greys and says "as of" when an offline machine's report is stale.
- [x] Flags where the admin already looks: "GS enabled on N" and "Update failed on N" in the strip, shown only when above zero, each applying its filter. Counts come from `GET machines?...&pageSize=1` (`total`), so no backend change.
- [x] Tests: `adminMachineApp.test.tsx` (schema, rules, panel, list columns, filters, flags, and that a non-admin response shows nothing).

### Part B tasks (built against the contract, tested with mocks)

- [x] `PERMISSIONS`: `apps.view`, `apps.edit`, `apps.approve.edit` (the backend list in `services/machine/src/admin/lib/permissions.ts` must gain them in the same order).
- [x] `UploadKind` gains `apk`; reuse `uploadMachineFile` with a progress callback (it uses `fetch`, so progress needs `XMLHttpRequest` for the PUT).
- [x] API client and Zod schemas for `Release`, `Offer`, audit rows (contract in handoff section 5).
- [x] App versions page: releases table with live counts, fleet table, New release dialog (shows what the backend found, or its refusal sentence), Offer to machines (picker, no "all", cap 50, canary message shown as given), pending offers with Approve (disabled for the requester, "needs a second admin") and Reject, active offers with Stop and its explanation, audit list.
- [x] Nav item in the console shell, shown only with `apps.view`.

The page is `AdminMachineApps.tsx` at `/admin-machines-dashboard/apps`, with `ReleaseDialog`, `OfferDialog`, `appsRules.ts`, `lib/appsApi.ts` and `shared/admin/appsSchema.ts`. Until the backend ships, the lists show the server's "not found" in the usual error panel.

### Backend needs

- Merge and deploy `app-ota-reporting` to sandbox, then prod.
- Build Part B routes and permissions per the handoff contract.

## 2. One login screen for gym and franchise

### Current state

- Four sign-in screens exist: `/gym/login` (`GymLogin.tsx`), `/franchise/login` (`FranchiseLogin.tsx`), `/admin/login`, and `/machines/sign-in` (`OperatorAuth.tsx`).
- **`/machines/sign-in` already is a merged login.** `client/src/lib/machineConsoleSignIn.ts` tries admin, franchise and gym by email (operator by ID) one after another and reports only wrong, throttled or network, so it does not reveal which kind of account an email is.
- Each role has its own cookie (`mbp_admin`, `mbp_franchise`, `mbp_gym`, `mbp_operator`) and its own session endpoint. Dashboards guard themselves and redirect to their own login when signed out.
- `homeFor(role)` in `MachinesShell.tsx` sends franchise to `/franchise/dashboard`, but **gym and operator fall through to `/machines`**, not `/gym/dashboard`. A gym owner who signs in on the console screen lands in the machine console.
- Password reset: `requestMachineConsolePasswordReset` already asks both the franchise and gym endpoints. Set-password invite pages stay per role because they are keyed by the emailed handle.

### Tasks

- [x] New `/login` and `/forgot-password` (`pages/auth/SignIn.tsx`) built on `signInToMachineConsole`; email or operator ID, one error message, throttled and network messages kept.
- [x] After sign-in: franchise to `/franchise/dashboard`, gym to `/gym/dashboard`, admin to `/admin`, operator to `/operator/console`. The session from the login response is handed to the dashboard through the query cache, as the old pages did.
- [x] Someone already signed in is forwarded on arrival (`findSignedInRole` probes all four sessions in one go).
- [x] `/gym/login`, `/franchise/login`, `/operator/login`, the console sign-in paths and the per-role forgot-password pages redirect (308) to `/login` and `/forgot-password`. The old `/login` to `/gym/login` redirect is gone.
- [x] Every link points at `/login`: navbar (one LOGIN button instead of the two-portal menu), footer, franchise and partnership pages, both onboarding done screens, set-password pages, auth callback, and the dashboards' signed-out redirects. `robots.txt` updated.
- [x] Removed `GymLogin`, `FranchiseLogin`, `GymForgotPassword`, `FranchiseForgotPassword` and their tests.
- [x] Tests: sign-in routing per role, already-signed-in forwarding, `findSignedInRole`, navbar and footer.
- [x] `/admin/login` stays as the only admin entry. `/login` is for gym, franchise and operator; it no longer tries admin, and the old `/admin-machines-dashboard/sign-in` and `/forgot-password` redirect to `/admin/login`.

### Backend

Done: the frontend calls the shared `POST /login`, `POST /logout` and `POST /password-reset` from
`mbp-backend/docs/frontend-auth-contract.md`. One request signs in; an email that holds both a gym and a
franchise gets a chooser, and a switcher in the console top bar and the gym header changes portal without a
request. Throttled sign-in disables the form and counts down from `Retry-After`.

- Ask for the backend: expose `Retry-After` to the browser (`Access-Control-Expose-Headers: Retry-After`).
  Without it the countdown is skipped and the form shows the plain "wait a few minutes" message.
- Deploy order matters: the old per-role routes answer 404 once the backend is live, and the new ones fail
  against a backend that has not deployed. Flip each environment's frontend after its backend.

## 3. Powder in real grams, with a calibration constant

### Current state (verified)

- A recipe line's `qty` is **not grams**. `mbp-machine/docs/API-REQUIREMENTS.md` (lines 264-272) defines it as "the canister motor time the board is sent, before local tuning". The backend stores whatever the recipe author types and sends it unchanged (`domain/goodsView.ts#buildProductView`). Unit calibration is per machine, on the machine (operator screens Ops2/Ops3). The editor already says "Amounts are board units" (`GoodEditor.tsx:362`), but labels the column "Powder amount".
- That is why 75 in the recipe gives about 40 g: 75 board units, not 75 g.
- `expendRate` ("Consume rate", "Per second. For reference.") is stored by the backend (`admin/repo/materials.ts`) and echoed in the machine's material and stock lists, but **the machine app does not read it** (API-REQUIREMENTS lines 304 and 750). Removing it from the dashboard is safe, as long as the backend keeps sending the field the vendor wire format expects.
- Stock is wrong by the same ratio. A drink's stock deduction is `expendTime` (board units, after local tuning) taken straight off a level that is restocked in grams (`domain/dispense.ts`). The same number drives cost of drinks (`inventory-backend-requirements.md`), so COGS is overstated too.
- Capacity is a free number in the material's unit, up to 100000 (`AdminMachineMaterials.tsx:56-57`), copied into every machine's stock row. The 5000 g seeds (`seed.prod-model.json`) are not what a 4 L jar holds.

### Proposal

Material gets **`gramsPerUnit`**: grams of this powder per board unit (for example 40 / 75 = 0.533). It replaces "Consume rate" in the dashboard.

- Recipe lines are entered in **grams** for powder. The backend sends the machine `qty = round(grams / gramsPerUnit)`.
- Stock and cost: deduction = `expendTime x gramsPerUnit`, so levels, restocks and COGS are all in real grams.
- Capacity: entered in grams, with a hint showing the jar volume ("A full jar. A 4 L jar holds about N g of this powder"). Optionally store `jarLitres` and `bulkDensityGPerL` and derive capacity. Decide with item 4.
- Per-machine tuning on the machine still exists, so the constant is a nominal value; keep calibrating on the machine.
- Water and ice are not covered (pump time and ice count); same idea can follow for `waterQty` (ml per unit).

### Frontend tasks

- [x] `materialSchema`, `recipeLineSchema`, `MaterialInput`, `RecipeLineInput`: `gramsPerUnit` on materials (absent = older backend, null = not measured), `grams` on recipe lines.
- [x] Materials page: "Grams per unit" replaces "Consume rate" in the list and the form once the backend returns the key; a "work it out from a test" helper; capacity labelled in grams with the 4 L jar hint. The form still sends `expendRate`, which the backend requires.
- [x] Recipe editor: powder in grams with "= N units on the machine" beside it; a saved line shows its stored grams, or units times the constant when none are stored; materials without a constant stay in board units with a note.
- [x] Save sends `grams` and the `qty` they come to, so a backend that only knows `qty` still gets the right units.
- [x] Stock tab and restock dialogs need no change: values are grams once capacity is real.
- [x] Tests: `adminMachineGrams.test.tsx` (conversion, material and recipe validation, the editor, and that an older backend looks unchanged).
- [ ] Remove the consume-rate path and the `expendRate` field from the payload once the backend no longer requires it.

### Backend needs

Specified in [powder-grams-backend-requirements.md](powder-grams-backend-requirements.md). In short:

- Material: add `gramsPerUnit` (required for powder and sugar), keep `expendRate` stored but unused; return and accept `gramsPerUnit` on `/models/{id}/materials`.
- Recipe: store grams for powder lines; build `formulaList.qty` as board units in `buildProductView`; rebuild every machine's products when a material's constant changes (it already rebuilds on material save).
- `soldOutRecipe`: sold-out check in grams.
- `domain/dispense.ts`: deduct `expendTime x gramsPerUnit`; same for the COGS ledger.
- **Migration:** existing recipes hold board units. Convert once with `grams = qty x gramsPerUnit` after the constants are measured, and re-baseline `remaining` and capacity per machine.
- Measure the constant per powder: dispense a known number of units into a scale on a reference machine.

## 4. Different powder in the same jar on different machines

### Current state (verified)

- Not possible today. Materials belong to a **machine model** (`DEVICETYPE#<id>` / `MATERIAL#<id>`), and a material is both the jar (`position`) and the powder (name, capacity, rate). Every machine of the model gets one `STOCK#<materialId>` row for every material, with the same name, capacity and warning level.
- Recipes and inventory items reference `materialId`; an inventory item fills a material, and a material belongs to at most one active item. So the powder cannot differ per machine without breaking cost tracking.
- Workarounds are poor: a second material at the same position would be sent to every machine's canister table, and one model per powder layout would split the fleet.

### Proposal (phase 1, brand swap)

Split the two meanings:

- **Jar** (stays the material, per model): position, `rawType`, jar litres.
- **Powder in this jar on this machine** (new, per machine): powder name, linked inventory item, `gramsPerUnit`, capacity in grams. Defaults to the model's material values, so nothing changes until someone overrides it.

The recipe keeps referencing the jar. When a machine's product list is built, the conversion uses that machine's powder constant, and stock and COGS use that machine's powder item. The machine's stock screen shows the powder name for that jar.

Phase 2 (flavour swap): recipes reference a *powder* and each machine maps jars to powders, with a guard that a drink can only be listed on machines holding its powders.

### Frontend tasks

- [x] Stock tab: **powder in this jar** selector per row (admin with `stock.powder.edit`), a confirmation before changing, and "Own powder for this machine" under the name. Shown only when the stock rows carry `powder`, so an older backend looks unchanged.
- [x] **Powders** page under Menu: list, add and edit powders (name, type, grams per unit with the weigh-a-test helper, full-jar weight, optional stock-item link, active).
- [x] Schema, API calls and permissions (`stock.powder.edit`, `powders.view`, `powders.edit`).
- [x] Tests: `adminMachinePowders.test.tsx`.
- [ ] Machines list or detail: show when a machine overrides the model default (needs a machine-level flag from the backend, not in the contract yet).
- [ ] Phase 2, recipe editor warning when a drink's machines hold different powders in a jar it uses (needs recipes to point at a powder, and a per-drink machine list).

### Backend needs

Specified in [machine-powder-backend-requirements.md](machine-powder-backend-requirements.md). In short:

- New per-machine slot override (`STOCK#` row gains `powderId`, `gramsPerUnit`, `capacity`, item link), an admin route to set it, and a rebuild of that machine's products when it changes.
- Dispense, sold-out and COGS read the machine's override first, then the model's material.
- The machine's `replenishList` view returns the override's name and capacity.
- Inventory: allow an item to fill a jar on one machine without owning the whole material.

## 5. Rename `/machines` to `/admin-machines-dashboard` and make it admin only

### Current state

- `app/machines/**` has about 32 pages plus `sign-in` and `forgot-password`. There is no `middleware.ts`; access is decided in the browser by `useMachineGuard` and per-page `can` permissions from `GET /me` (`machines/viewer.tsx`, `MachinesShell.tsx`). The backend also refuses by role, so API access is already safe.
- **All four roles use these pages today.** Franchise renders its Overview and Your record inside `MachinesShell` and uses Machines, Statistics, Orders, Stock, Remote control and the rest. Gym's dashboard links to the console (`gym/portalCards.tsx:68`). Operators sign in at `/machines/sign-in` and work there. Backend permissions already match `docs/machine-access-matrix.md` for each role.
- References to change: `MachinesShell.tsx` nav and `homeFor`, `viewer.tsx` (`SIGN_IN_PAGE`), `AdminShell.tsx:64`, `FranchiseDashboard.tsx:314`, `portalCards.tsx:68`, about 13 admin pages that `router.push` or link into `/machines/...`, `shopBits.tsx`, `next.config.mjs:286-287` (`/admin/machines` redirects), `public/robots.txt:27`, `README.md`, docs, five test files, and the franchise guide's capture script.

### Proposal

- Move `app/machines/**` to `app/admin-machines-dashboard/**`. Add a `consoleHref(path)` helper (role-aware base path) and replace the hard-coded `/machines` strings with it.
- Admin-only: the shell on that prefix redirects or shows no access unless `role === "admin"`; add a server-side check as well if we add `middleware.ts`.
- Per D1, mount the same page components for the other roles under their own prefix with one catch-all route each (for example `app/franchise/dashboard/[[...console]]` and the gym equivalent), instead of copying 32 page files. Operators get `/operator/...`.
- Keep `/machines/*` as a redirect for a release: admin goes to the new path, others to their own dashboard.
- Update `robots.txt`, `next.config.mjs`, docs, tests and the franchise guide.

### Tasks

- [x] Rename the folder to `app/admin-machines-dashboard` and replace its 32 page files with one catch-all (`consoleRoutes.ts` holds the route table, `ConsolePage.tsx` renders it).
- [x] Role-aware base path: `consoleHref(role, path)`, `ConsoleLink`, and hrefs in the shell, tables, cards and `router.push` calls all go through it.
- [x] Catch-all route per role: `/franchise/dashboard/console`, `/gym/dashboard/console`, `/operator/console`. Same pages, same permission checks.
- [x] Admin-only: opening another role's prefix, or an old `/machines` path, sends the signed-in user to the same page under their own prefix (`ConsolePage`).
- [x] Redirects from `/machines/*` and `/admin/machines/*`; `robots.txt`; docs; the screenshot script.
- [x] Tests: `consoleRoutes.test.tsx` (paths, route matching, redirect) and updated href expectations.
- [x] Sign-in moved to `/login` (item 2).

### Backend needs

- None for the rename. Emails that link to `/machines/feedback` (`docs/stock-soon-feedback-asks.md:32`) need the new path, and the backend builds those links.
- If we later want a true server-side gate (not only the browser guard), add `middleware.ts` that reads the admin cookie.

## Backend summary

Everything the backend owes is collected for its agent in [backend-requests.md](backend-requests.md).

| Item | Backend work | Status |
| --- | --- | --- |
| 1A | Merge and deploy `app-ota-reporting` | Done on branch |
| 1B | `apps/releases`, `apps/offers`, `apps/audit`, `apk` upload, `apps.*` permissions (appended after `assets.edit`; keep the same order in the backend list) | Needed, contract in the handoff |
| 2 | Optional `POST /auth/login` returning roles | Optional |
| 3 | `gramsPerUnit`, grams in recipes, dispense and COGS in grams, migration | Needed |
| 4 | Per-machine powder override, rebuild, COGS and item link | Needed |
| 5 | New link paths in emails; optional middleware | Minor |
| 2 (follow-up) | Emails: gym dashboard mail says "reply for a reset link" but gyms now reset themselves at `/forgot-password`; `gymLoginUrl` and `franchiseLoginUrl` still build `/gym/login` and `/franchise/login` (redirected to `/login`, so harmless) | Minor |
| 6 | 30-day gym and franchise sessions, `expiresAt` on gym session | Needed |

## 6. Sign out top right, and partners stay signed in

- [x] Admin shell and admin machine console: Sign out moved from the sidebar to a top bar, top right (`ShellTopBar`)
- [x] A gym or franchise sign-in is remembered in the browser for 30 days (`partnerHint`, never exceeding the session's `expiresAt`)
- [x] Navbar shows **Dashboard** with a Sign out menu for a remembered partner, **Login** otherwise; desktop and mobile
- [x] The nav checks the session once and drops the hint if the server no longer knows it
- [x] Tests: hint expiry and corruption, navbar states, sign-in remembering only gym and franchise
- [ ] Backend: sessions of 30 days, `expiresAt` on gym session ([requirements](partner-session-backend-requirements.md))

## 7. One admin dashboard at `/admin`

The admin's business pages and the machine console are one app with one menu.

- Addresses: `/admin` is the overview, `/admin/partners`, `/admin/inbox`, `/admin/leads` and `/admin/documents` stay as they were, and the machine pages moved under `/admin` too: `/admin/machines`, `/admin/goods`, `/admin/orders`, a machine at `/admin/<sn>`. `/admin/machines/<sn>` also works.
- Old addresses redirect: `/admin-machines-dashboard/*` and `/machines/*` go to the same page under `/admin`.
- One menu, with a **Business** group on top (Overview, Partners, Inbox, Enquiries, Documents) above Fleet, Sales, Inventory, Menu and On screen. `app/admin/layout.tsx` is the console host, `app/admin/[...slug]` is the console catch-all for the admin, and the business pages register with the host through `AdminShell`.
- The old admin sidebar is gone. Its session panel moved into the account menu ("Session ends ..." in IST); the "Back to admin" link is gone because there is nothing to go back to.
- The other roles are unchanged: `/partner/dashboard/console`, `/franchise/dashboard/console`, `/operator/console`.
