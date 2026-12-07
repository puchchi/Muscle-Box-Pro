# Partners, features, view-as and material sets: plan and frontend todo

Written 2026-12-07. Backend contract: [partners-backend-requirements.md](partners-backend-requirements.md) (hand that file to the backend agent).
Everything under "Cross-check" was read in code or docs in `Muscle-Box-Pro` and `mbp-backend`, not assumed.

## What we are building

1. **Partners.** One admin screen to add and edit every account that has machines: gym, wellness center, office, mall, franchise. Add with name, email and phone; edit later; assign machines.
2. **Features per partner.** Goods, materials, discounts, ads and the like are off by default and switched on per partner by the admin.
3. **View as.** An admin opens exactly what a partner sees, read only.
4. **Material sets.** The global set (today's 7 powders, 1 cup, 1 water) stays the default. Admin creates more, with or without a partner, and assigns them. Recipes pick a set.
5. **Calibration.** "Consume rate" goes. Three weigh tests on a powder give its calibration, and recipe grams are converted with it.

Vocabulary: the admin-facing noun is **Partner**, the type field is **`partnerType`** (`gym | wellness_center | office | mall | franchise`). Do not call it `entityType`: `shared/admin/invite.ts` already uses `entityType` for the gym's legal form (proprietorship, company), and the two would collide.

## Cross-check against what exists

| # | Finding | Consequence |
| --- | --- | --- |
| 1 | A machine's owner is `{franchiseId, gymId}` (`shared/admin/ownership.ts`, backend `domain/owner.ts`). A gym holds one machine (`AdminGymView.machine`, access matrix: "A gym sees its one machine"). | A mall or office needs several machines. Owner and the gym record must allow many. |
| 2 | Creating a gym today is an agreement flow: terms, deposit, machine model and value, e-sign (`AdminInviteGym`, 647 lines; `adminGymsCreate`). Placing a machine needs `GymPlacement` (value, model, installation date). | **Kept as is** (decided 2026-12-07). Quick create (name, email, phone) is step one for every type. Gym and franchise then continue through their existing onboarding (terms, deposit, machine value, agreement, KYC, payment). Wellness center, office and mall have none. |
| 3 | `entityType` already means legal form. | Use `partnerType`. |
| 4 | Role `gym` is baked into the cookie (`mbp_gym`), `ViewerRole`, `CONSOLE_BASE`, `ROLE_LABEL`, `BACK_LINK`, the sign-in chooser and the gym portal strings. | Renamed to `partner` outright (role, cookie `mbp_partner`, session routes, permission matrix column), with `partnerType` beside it. Strings come from `partnerType`. See D1, D9 and backend A8. |
| 5 | The gym portal (`GymDashboard`) is settlement, deposit and agreement figures. An office or mall has no revenue share. | Portal tabs show only for partners with onboarding (gym, franchise). |
| 6 | Discounts, ads, new products, voices, redeem codes and QR are fleet-wide rows with no owner. Matrix: admin only, franchise view only. | A partner with the feature needs scoped edit: rows get an owner, lists are filtered, a partner can only target its own machines. This is the largest backend change after material sets. |
| 7 | Permissions are a static role matrix (`permissions.ts`), returned as `can` by `GET /me`. | `can` becomes role base plus the permissions of the partner's features. The frontend keeps keying only on `can`. |
| 8 | Materials belong to a machine model (`DEVICETYPE#<id>/MATERIAL#<id>`). Each machine gets a `STOCK#` row copied from them. Recipes point at `materialId`. | The model's materials become the **global set**, with no data change. A set is an override layer per jar position. Recipes keep pointing at the jar. |
| 9 | Per-machine **powders** (`Powders` page, per-jar selector, `stock.powder.edit`, `powders.*`) are built in the frontend. The backend has no `powderId` or `gramsPerUnit` anywhere (checked `services/*/src`). | Material sets replace them. Nothing to migrate on the backend. Remove the frontend pieces. |
| 10 | `gramsPerUnit` and recipe `grams` are already specified ([powder-grams-backend-requirements.md](powder-grams-backend-requirements.md)) and built in the frontend, backend not built. `expendRate` is still required by the backend. | Reuse them. Calibration produces `gramsPerUnit`. Relax the `expendRate` requirement. |
| 11 | `AdminGymDashboard` is a static, card-for-card mirror of the gym portal with seven empty cards. The console has no impersonation. | Real view-as: the admin's own session plus a header, scoped and read only. |
| 12 | Operator accounts: admin and franchise create them, gym cannot (matrix). | Self-run partners need them, so `operators` is a feature. |
| 13 | The machine's `listTypeAllMaterial` and `replenishList` views are per model. | They must resolve per machine through its partner's set. Machine app unchanged. |
| 14 | The calibration example has an arithmetic slip. 8, 8.4 and 8.2 g from 20 units give 8.2 / 20 = **0.41 g per unit**. A 40 g recipe then needs **40 ÷ 0.41 = 97.56** units, not 40 × 0.041. The machine takes whole units (0.1 s of auger), so it sends **98**. | Spec uses division and rounds. Matches `MACHINE-OPERATIONS.md` §9 (4.7 g/s, 40 g needs about 86). |

## Decisions

Confirmed by Anurag on 2026-12-07: D2, D3, D4, D9. Nothing is live, so legacy gym and franchise rows can be wiped and keys renamed with no compatibility layer.

| # | Decision | Status |
| --- | --- | --- |
| D1 | Data model | Generalise the gym record into a **partner**. `gymId` becomes `partnerId` in ownership, order stamps, the machine filter and the viewer, with no alias. Role `gym` becomes `partner` and cookie `mbp_gym` becomes `mbp_partner`, with no alias (D9). The gym agreement routes keep their names and take the same id. |
| D2 | Gym and franchise onboarding | Confirmed: terms, deposit, machine value, agreement, KYC and payment stay exactly as built, as part of onboarding. Quick create is step one and leaves them in `draft`; the existing flow continues on the same id. Both the quick path and the existing one-shot create stay. |
| D3 | Feature edit rights | Confirmed: edit **scoped to the partner's own machines and rows**, not view-only. |
| D4 | Material set assignment | Confirmed: **per partner.** No per-machine override. |
| D5 | Recipe and set | Assumed: a recipe uses one set (default global) and lists only on machines whose partner uses it. Changing a partner's set unlists what no longer matches and reports it. |
| D6 | Powders page | Assumed: removed, superseded by sets. |
| D7 | Calibration | Assumed: 3 to 5 tests per powder. `gramsPerUnit` is computed by the backend from the tests; the client only previews it. |
| D8 | Portal (figures, record) | Only for partners with onboarding (gym, franchise). |
| D9 | Role, cookie and URL prefix | Confirmed 2026-12-07: `/gym/dashboard` becomes `/partner/dashboard`, the console `/partner/dashboard/console`, `/gym/set-password` becomes `/partner/set-password`. Role `gym` becomes `partner`, cookie `mbp_gym` becomes `mbp_partner`. No redirects, nothing is live. `/gym/onboarding` and `/gym/deposit-return` stay, being the gym's agreement flow. Franchise and operator are unchanged. |

## Build order and the parallel split

Two independent tracks. They meet at one point: a partner's `materialSetId`.

```mermaid
flowchart LR
  A[Track A: partners] --> A1[Create, edit, list]
  A1 --> A2[Assign machines]
  A2 --> A3[Features and viewer can]
  A3 --> A4[View as]
  B[Track B: material sets] --> B1[Calibration, drop consume rate]
  B1 --> B2[Sets and set materials]
  B2 --> B3[Recipe set and listing guard]
  A3 -.-> M[Set assigned on partner]
  B3 -.-> M
```

Backend agent takes both tracks in the order of its doc. Frontend builds against mocks for whatever the backend has not shipped (the `appsApi` approach), switching on per response shape.

## Frontend todo

Status 2026-12-07: built, with the following left as they were.

- `/admin/gyms` and `/admin/franchises` list pages still exist beside Partners. The nav shows Partners only.
- The static `AdminGymDashboard` mirror on the gym detail page is kept. View-as renders the real portal.
- View-as Portal is for gyms only. A franchise is viewed through its console only, because the franchise portal needs its own session data.
- The backend must allow the `X-View-As-Partner` request header (CORS) and answer a write sent with it with `403 view_as_read_only`.
- Set materials show "Differs from global" per powder, not per field.
- Decisions D5 to D8 are assumed, not confirmed.

### Track A: Partners

- [x] **Rename `gymId` to `partnerId`** in `shared/admin/ownership.ts`, `gyms.ts`, the machines schema and filters, the viewer, the franchise network card and their tests, in the same release as the backend. Owner moves use `{to: "partner", partnerId}`. Drop fixtures and tests that exist only to cover old data.
- [x] **Rename role, cookie and URLs** in the same release as backend A8: `ViewerRole` `gym` to `partner`, `CONSOLE_BASE`, `signedInHome`, `ROLE_LABEL` and `BACK_LINK` (labels by `partnerType`), `machineConsoleSignIn` (`findSignedInRole`, `selectPortal`, the chooser), `gymSession` and `gymPortalApi` to `partner*` against `/partner/session` and `/partner/portal`. Move `app/gym/dashboard/**` to `app/partner/dashboard/**` and `app/gym/set-password` to `app/partner/set-password`; update the layouts, every link, `robots.txt`, `next.config.mjs`, `README.md`, the franchise guide capture script and the docs. Keep `app/gym/onboarding` and `app/gym/deposit-return`. No redirects.
- [x] **Shared contract** `shared/admin/partners.ts` and `partnersSchema.ts`: `PARTNER_TYPES`, labels, `Partner`, `PartnerListRow`, `PartnerFeature` catalog entry, create and patch inputs with Zod (name, email, phone rules shared with the gym form), feature keys.
- [x] **API** `client/src/lib/partnersApi.ts`: list, get, create, patch, resend invite, disable, set features, set material set, assign and unassign machine. Mock until the backend ships.
- [x] **Nav**: "Partners" replaces Gyms and Franchises in `AdminShell` `SECTIONS`. `/admin/gyms` and `/admin/franchises` list pages redirect to `/admin/partners?type=`. Their detail pages stay, linked from the partner's Record tab.
- [x] **Partners list** `app/admin/partners/page.tsx`: type filter chips, search, status, machine count, enabled features, set. Skeleton, empty and error states per `docs/design.md`.
- [x] **Add partner** `/admin/partners/new`: type, name, email, phone, and for hosts "Send invite now" (default on). One screen, no steps. Duplicate email shows the server's sentence. For gym and franchise it creates the `draft` and lands on the detail page's **Onboarding** tab, where the existing terms, deposit, machine value and invite forms (`AdminInviteGym`, `AdminInviteFranchise` content) continue on that id. They are reused, not rewritten.
- [x] **Partner detail** `/admin/partners/[partnerId]` tabs:
  - Profile: edit name, email, phone. Email change warns that the person is signed out and re-invited.
  - Machines: assigned list, **Assign machine** picker (machines in MBP stock, search by serial), unassign (moves back to stock) with a confirm. A gym takes one machine and asks for the placement value, model and installation date as today; the other types take many and ask for nothing.
  - Features: one switch per catalog entry with its description and what it unlocks. Save as one call. Everything off by default.
  - Material set: select (Global by default), shows what changes (name, constants) and warns that goods that no longer match are unlisted.
  - Onboarding: for gym and franchise only, the existing detail content (terms, deposit, machine value, agreement, payout, offboarding). Hidden for the other types.
  - Login: invite state, resend, disable and enable.
- [x] **Strings by type.** `partnerTypeLabel` drives `ROLE_LABEL.gym`, `BACK_LINK`, the console top bar, the sign-in chooser and the portal headings: "Your gym", "Your office", "Your mall". No raw "gym" left in shared console chrome.
- [x] **Viewer**: `viewerSchema` gains optional `partnerType`, `partnerName`, `features`, `viewAs`. Add permissions `partners.view`, `partners.edit`, `partners.viewAs.edit`, `materialSets.view`, `materialSets.edit` to `PERMISSIONS` in the backend's order. Remove `powders.view`, `powders.edit`, `stock.powder.edit`.
- [x] **Console nav for partners**: items already key on `needs`, so a partner sees Goods, Materials, Discounts, Ads and so on exactly when `can` says so. Verify each page degrades for a partner (own rows only, no fleet-wide controls, no admin-only columns).
- [x] **Tests**: schemas, create form validation, features save, a partner viewer with features shows the extra nav items and a plain gym does not, strings per type.

### Track A3: View as

- [x] "View as partner" on the detail page, admin only (`partners.viewAs.edit`). Two entries: **Console** and **Portal** (only for partners with onboarding).
- [x] Route `/admin/partners/[partnerId]/view/[[...console]]` mounting the existing `ConsoleHost` with the viewer from `GET /me` sent with the header. Its own `QueryClientProvider`, so nothing mixes with the admin's cache, cleared on exit.
- [x] Header: `apiClient` takes the header from a `ViewAsProvider` (module state set on mount, cleared on unmount). No other code path sets it.
- [x] `CONSOLE_BASE` becomes context-aware (`ConsoleBaseContext`) so `consoleHref` inside view-as stays inside it. Links that leave the console are inert or open the partner's real path in the same view-as.
- [x] Persistent banner on every page: "Viewing as Gym_1. Read only." with an Exit button. Buttons stay visible, because "exactly what they see" is the point. A rejected write shows "You are viewing as Gym_1. Nothing can be changed here." instead of the raw error.
- [x] Portal view: extract the data part of `GymDashboard` from its session, sign-in redirect and sign-out, so it renders from the view-as response. Replace the static `AdminGymDashboard` mirror with it.
- [x] Tests: header is set only inside the provider and gone after exit, a 403 `view_as_read_only` becomes the banner message, links stay inside the prefix.

### Track B: Material sets and calibration

- [x] **Drop consume rate**: remove the column, field and `expendRate` from payloads on the Materials page. Backend relaxes the requirement (see its doc); until then send `expendRate: 0`. Remove from docs/design copy and tests.
- [x] **Calibration in Edit powder**: replace the single-test helper (`CalibrationTest`) with three rows, each "Units sent" and "Grams weighed", then a read-only **Calibration** line ("0.41 g per unit"). Needs 3 filled rows to enable Save of a new calibration. Warn when the tests disagree by more than 10 percent ("Test 2 is far from the others. Weigh it again."). Shows the saved tests when reopened, with who and when.
- [x] `constantFromTest` becomes `constantFromTests(tests)`: sum of grams over sum of units, rounded to 4 decimals, null when fewer than 3 valid rows. Same function the backend uses, same fixtures in both test suites.
- [x] **Sets UI** on the Materials page: a set switcher (Global first), **New set** dialog (name, copy from Global, optional partner to assign), rename, delete (refused with the server's reason when assigned or used). Each set shows its partners as chips. Creating a set never needs a partner.
- [x] Non-global sets: position, jar number, type and unit are locked (hardware), name, capacity, warning level, stock-item link and calibration are editable. A "Same as global" marker per field and a reset per powder.
- [x] **Recipe editor**: a **Material set** select at the top (default Global). Grams to units uses that set's calibration ("= 98 units on the machine"). A powder with no calibration in the chosen set blocks Save with the reason. Changing the set recomputes units and says so.
- [x] **Where the set shows**: a chip on the goods list and the recipe editor header, shown once more than one set exists. Machine Goods "Add goods" offers only goods whose set matches the machine, with a line saying why others are hidden.
- [x] **Remove**: Powders page, per-jar powder selector on the Stock tab, `powder` fields in `stockSlotSchema`, `powderSchema`, `AdminMachinePowders.tsx`, `adminMachinePowders.test.tsx`, and the Powders nav item. The Stock tab shows the set name beside the powder name only when the machine's set is not global.
- [x] **Tests**: calibration worked example (20 units giving 8, 8.4 and 8.2 g is 0.41; 40 g is 98 units), fewer than 3 rows, spread warning, create set with and without partner, recipe set change, listing filter, global behaviour unchanged against a backend with no sets (nothing new appears).

### Docs to update when done

Done: `docs/machine-access-matrix.md`, `docs/design.md`, `docs/gym-onboarding.md`, `docs/dashboard-changes-2026-12.md`.

## Open risks

- Scoped edit (Cross-check 6) touches discounts, ads, promotions, redeem codes and voices on the backend. If it slips, ship features whose rows are already per-machine first (goods, stock, remote, operators, feedback) and the global-row ones after.
- One model only is assumed for sets. A partner holding machines of two models needs a set per model. The backend refuses mixing (`set_model_mismatch`) rather than guessing.
- Changing a partner's set changes what is in its jars without anyone refilling them. The UI warns; the backend keeps `remaining` (clamped) and writes a history row so a jump is explained.
