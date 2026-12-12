# Partners, features, view-as and material sets: backend requirements

Written 2026-12-07 for the backend agent. Frontend plan and the reasoning behind each choice:
[partners-plan.md](partners-plan.md). Where this file and `powder-grams-backend-requirements.md` or
`machine-powder-backend-requirements.md` disagree, **this file wins**: the per-machine **powder** design in
the second one is dropped (nothing of it was built), and the `gramsPerUnit` and recipe `grams` parts of the
first one stay, extended below.

Conventions as everywhere: admin writes carry `expectedVersion` and answer `409 stale_write`; a missing or
out-of-scope item answers `404`; field problems answer `422` with `fieldErrors`. Names on the wire are a
contract: add, never rename.

## 0. Vocabulary and scope

- **Partner**: an account that has machines. `partnerType` is `gym | wellness_center | office | mall |
  franchise`. The first four are **hosts**.
- Do not use `entityType`. It already means the gym's legal form in onboarding.
- A partner is the gym or franchise record, generalised. **Nothing is live**, so existing gym and franchise
  rows may be wiped and keys renamed with no alias, no compatibility shim and no data migration for
  partners (decided 2026-12-07). Material, goods and stock data are catalog and are not wiped.
- The wire role `gym` becomes **`partner`** for every host type, with `partnerType` beside it, and the cookie
  `mbp_gym` becomes `mbp_partner`. Franchise keeps its own role and cookie. See A8 for everything this touches.
- Routes below say which service. Onboarding owns partner records and ownership; machine owns material sets,
  goods, stock and `/me`.

## Track A: Partners

### A1. Partner record (onboarding service)

```
Partner {
  partnerId,                       // replaces gymId everywhere a gym is identified (A3); franchises keep their id
  partnerType,
  name, email, phone,
  status: "draft" | "invited" | "active" | "disabled" | ...existing onboarding states,
  franchiseId: string | null,      // a host may sit under a franchise, as a gym does today
  features: FeatureKey[],          // hosts only; [] by default; always [] for franchise
  materialSetId: string | null,    // null = the global set
  machines: { sn, since }[],
  hasOnboarding: boolean,          // true for gym and franchise: terms, deposit, machine value, agreement
  version, createdAt, createdBy, updatedAt, updatedBy
}
```

- **Gym and franchise keep their onboarding exactly as built**: terms, security deposit, machine model and
  value, agreement and e-sign for a gym; agreement, KYC, territory and payment for a franchise. Nothing of it
  is removed or simplified. `hasOnboarding` is true for these two and false for wellness center, office and
  mall, which have no terms, deposit, machine value or agreement.
- `hasOnboarding` also decides whether the portal (figures, record) and view-as portal exist. The portal
  routes answer `404 no_portal` for a partner without it. Settlement, statements and offboarding jobs skip
  partners without it instead of failing.
- `features` never contains an onboarding key. Admins cannot toggle onboarding or the portal through
  `PUT features`.

**Contact person (open).** `name` is the business: it is what the partner's dashboard shows. The person gets their own
optional `contactName` (1 to 120 characters), accepted by `POST /admin/partners` and `PATCH /admin/partners/{id}`, returned on
`GET /admin/partners/{id}` and on `GET /partner/session`, so the partner's own Account page can show it beside the email, phone and
onboarding details. Never used as `name` and never shown in the console top bar.

### A2. Routes (onboarding service, admin session)

| Route | Body and answer |
| --- | --- |
| `GET /admin/partners` | Query `type`, `q` (name, email, phone), `status`, `cursor`, `pageSize`. Rows: `{partnerId, partnerType, name, email, phone, status, machineCount, features, materialSet: {setId, name} \| null, franchise: {franchiseId, name} \| null, hasOnboarding, createdAt}`. Gyms and franchises appear alongside the new types. |
| `POST /admin/partners` | `{partnerType, name, email, phone, sendInvite?: boolean (default true), franchiseId?: string \| null}` returns `{partner, inviteSent}`. Hosts: status `invited`, invite sent. Gym and franchise: status `draft`, no invite, `sendInvite` ignored (see rule 5). |
| `GET /admin/partners/{partnerId}` | `{partner}`, where `partner` also carries `invite: {state, sentAt, expiresAt} \| null`, `ownershipVersion`, `updatedAt` and `updatedBy`. Every write below answers the same `{partner}` shape. |
| `PATCH /admin/partners/{partnerId}` | `{name?, email?, phone?, franchiseId?, expectedVersion}` returns `{partner}`. |
| `PUT /admin/partners/{partnerId}/features` | `{features: FeatureKey[], expectedVersion}` returns `{partner}`. Unknown or onboarding key: `422`. Franchise: `409 not_supported`. |
| `PUT /admin/partners/{partnerId}/material-set` | `{setId: string \| null, expectedVersion}` returns `{partner, machinesUpdated, goodsUnlisted}`. See B5. |
| `GET /admin/partners/{partnerId}/machines` | `{items: {sn, name, model, status, since}[]}`. |
| `POST /admin/partners/{partnerId}/invite` | Sends the set-password email again. |
| `PUT /admin/partners/{partnerId}/disabled` | `{disabled: boolean, reason?}`. Disabled partners get `401` on every request, as an offboarded gym does. |
| `GET /admin/partner-features` | The feature catalog (A5). |

Rules:

1. **Validation.** `name` 2 to 200 characters; `email` valid and lowercased; `phone` the same pattern as the
   gym form's `noticesPhone` (`PHONE_RE`).
2. **Email uniqueness** is per login table, as today: two partners cannot share an email, but a partner may
   share one with an admin or a franchise (the sign-in chooser already handles it). Duplicate answers `409
   email_taken` with a sentence that does not say which role holds it.
3. **Email change** (PATCH): rewrite the login identity, end every session of the old email, and if the
   partner is not yet `active` send a fresh invite to the new address. If active, send the new address a
   set-password link and a notice to the old one. Same `409` rule.
4. **Create** makes the login in state `invited` and sends the invite unless `sendInvite` is false (then the
   admin can read the link from `GET /admin/partners/{id}` or resend later). The invite email says it is
   from MBP and names the partner type ("your office"), using the same email chrome as the gym invite.
5. **Gym and franchise through this route** are step one of their onboarding. The route creates the record
   from name, email and phone in status `draft` and sends nothing. The existing onboarding routes then
   continue on the same id: set terms and machine value, send the onboarding invite, verify payment, activate,
   exactly as they do now. The one-shot creates (`POST /admin/gyms`, the franchise create) take an optional `partnerId` in the body: with it they continue that draft (same id, name, email and phone kept, terms and invite added) instead of creating a record, and answer `409` if the partner is not a draft of that type. The invite goes
   out only when that flow sends it, with the terms in it.
6. The full one-shot creates (`POST /admin/gyms` with details, terms and machine; the franchise create) stay
   and now create a partner of that type, so an admin can use either path. The machine side renames `gymId` to
   `partnerId` (A3); the gym agreement and onboarding bodies keep `gymId` and take the same id.

### A3. Machines on a partner (ownership)

Today a gym holds one machine. A host partner holds many.

- The machine's `owner` becomes `{franchiseId, partnerId, partnerType}`. **`gymId` is removed**, not aliased,
  from `owner`, the owner history, order stamps, the machine list filter, `matchesOwner` and the viewer
  (`GET /me` returns `partnerId` where it returned `gymId`). The frontend renames in the same release.
- `ownerStateOf`: any `partnerId` means `placed`. Orders are stamped with `{partnerId, franchiseId}`, so past
  sales stay with who earned them.
- **Machine count.** A gym keeps its one machine, with the placement fields the onboarding already collects
  (`model`, `serialNumber`, `valueInr`, `accessories`, `installationDate`), required as today. A second
  machine on a gym answers `409 machine_limit`. Wellness center, office and mall hold many, and the
  placement fields are optional for them.
- `PUT /admin/machines/{sn}/owner` gains `{to: "partner", partnerId, expectedVersion}` for every partner type;
  `to: "gym"` is dropped in favour of it. `to: "franchise"` and `to: "stock"` are unchanged.
- Moving to stock is the unassign. Same route, `to: "stock"`.
- Moving a machine re-runs B5 for it (its set may change) and answers `{..., goodsUnlisted}`.
- The machine list filter is `?partnerId=` (replacing `?gymId=`) next to `?franchiseId=`.
- The machine list `owner` block gains `partnerType` and the partner's name, looked up at read time (ids
  only are stored, per `admin/lib/ownerNames.ts`).

### A4. `/me` and permissions (machine service)

`GET /me` for a partner adds:

```json
{ "role": "partner", "partnerType": "office", "partnerId": "…", "partnerName": "Acme HQ",
  "features": ["goods", "discounts"], "can": ["…"], "viewAs": null }
```

- `can` is **role base plus the permissions of every enabled feature** (A5). One table drives both the route
  checks and `can`, as `permissions.ts` does today, so they cannot drift.
- A feature's permissions are **scoped**: they apply to the partner's own machines and own rows only (A6).
  The same permission name means fleet-wide for an admin and scoped for a partner.
- The machine service reads `features` and `materialSetId` from the partner record on each request (the way
  it reads the owner's name), or onboarding writes a copy on the machine side in the same transaction as the
  change. Either is fine; a change must take effect on the partner's next request.
- New permissions, appended to the end of `PERMISSIONS` in this order (the frontend mirrors the list):

  | Permission | Meaning |
  | --- | --- |
  | `partners.view` | Partners pages, list and detail |
  | `partners.edit` | Create, edit, features, assign machines, invite |
  | `partners.viewAs.edit` | View as a partner (action, no `.view`) |
  | `materialSets.view` | See material sets |
  | `materialSets.edit` | Create, rename, delete, assign sets (admin only) |

- Remove `powders.view`, `powders.edit` and `stock.powder.edit` from the plan. They were never built here.
- Admin only for all five. Franchise, gym and operator never get them.

### A5. Feature catalog

`GET /admin/partner-features` returns `{items: {key, label, description, grants: Permission[]}[]}`. The
frontend renders the switches from it, so a new feature needs no frontend release. v1:

| key | label | grants (scoped to own machines and rows) |
| --- | --- | --- |
| `goods` | Goods | `goodsLibrary.view`, `machineGoods.add.edit`, `machineGoods.listing.edit`, `machineGoods.price.edit`, `machineGoods.sort.edit` |
| `stock` | Restock | `stock.restock.edit`, `stock.history.view` |
| `materials` | Materials | `materials.view`, `materials.edit` on the partner's own set only; never the global set |
| `discounts` | Discounts | `discounts.view`, `discounts.edit` |
| `newProducts` | New products | `newProducts.view`, `newProducts.edit` |
| `ads` | Ads | `ads.view`, `ads.edit` |
| `redeemCodes` | Redeem codes | `redeemCodes.view`, `redeemCodes.edit` |
| `remote` | Machine control | `remote.clean.edit`, `remote.door.edit`, `remote.lock.edit`, `remote.unlock.edit`, `remote.water.edit`, `remote.reload.edit`, `remote.restart.edit`, `remote.live.view`, `logs.equipment.view`, `logs.operations.view` |
| `operators` | Operators | `operators.view`, `operators.edit` for operators the partner created |
| `feedback` | Feedback | `feedback.view`, `feedback.edit` |

- All off by default. A `PUT features` replaces the whole set.
- Never grant through a feature: MQTT pairing, upload log, factory PIN, QR payment, free vend, refunds,
  customers, shop admin, inventory, apps, the global set's materials, anything on `partners.*`. The
  `settings.*` rows stay exactly as the access matrix has them for the role.
- A feature a partner type cannot use is still accepted. The role base is what limits a franchise, not the
  catalog.
- Turning a feature off removes access at once. Rows the partner created stay and become read-only to it.

### A5a. Extra grants each feature needs beyond A5 (open)

A5 lists what a feature turns on in the permission set. These are the writes and reads a partner needs that A5 does not
cover, which the dashboard is built to use once they exist. Rule for all of them: a partner creates rows it owns
(`ownerPartnerId`), edits only those, and sees MBP's rows read only. The role base and A6 apply.

| Feature | Extra the partner must be able to do | Rules |
| --- | --- | --- |
| `goods` | **Create and edit its own goods** (name, number, price, image, recipe, details, served, sort) and enable or disable them. Add `goodsLibrary.edit` to the feature's grants, scoped to owned rows. | The recipe may use only materials of the partner's own material set (B5). The goods number is allocated by the server so partners never collide. `POST uploads` (and `…/complete`) must accept `kind: "goods"` and `kind: "goodsMedia"` from a partner with the `goods` feature: it answers `403 fieldErrors.kind: "You can't upload this."` today, which blocks the main picture and the extra pictures and videos. The file belongs to that partner's goods only. Library list and get return MBP goods, plus the partner's own, never another partner's. A partner's goods can be listed only on its own machines. `PUT /goods/{id}/listing` (the bulk list and unlist the Goods library row menu calls, with `dryRun`) answers `403` to a partner today, so listing a good on its machines is blocked: allow it for a partner with the `goods` feature, acting on its own machines only (the dry run counts only those), for its own goods and for MBP goods whose set matches its machines. A cap per partner (default 100) answers `409 limit_reached`. |
| `materials` | **Change its own set's materials**: name, capacity, warning level, stock-item link and calibration tests (`materials.edit`), and read the set (`materials.view`, `materialSets.view`) for its own set only. | Position, jar number, type and unit stay locked, as on any non-global set. No access to the Global set or to other sets, no set create, rename, delete or assignment. `GET /models/{id}/material-sets` and the set's materials answer only the partner's set. |
| `ads` | **Create, schedule, edit and delete its own ads** and upload their media (`ads.view`, `ads.edit`), and read their plays and clicks (`stats.view` ads report, own ads only). | A6 applies: targets are its own machines only, "all machines" is refused, no MBP revenue reporting. The upload route accepts a partner for its own ads, with the same size and type limits as admin. MBP's ads that run on its machines show read only. A cap per partner (default 20). |
| `discounts` | **Create and edit its own discount rules** for its own machines. | A6 applies. Rules never reach another partner's machines. |
| `newProducts` | **Create and edit its own new-product promotions**, including the "coming soon" flag, on its own machines. | A6 applies. |
| `redeemCodes` | **Create, list and void its own redeem codes** and see their use. | Codes are unique across the system. A partner's codes redeem only on its own machines. |
| `stock` | **Restock its own machines** and read the history (`stock.restock.edit`, `stock.history.view`), and set the low-stock note it sees. | Own machines only. Inventory, cost of drinks and machine assets stay admin only. |
| `remote` | Send **clean, door, lock, unlock, water, reload, restart** to its own machines and read live status and the two logs. | Own machines only. MQTT pairing, upload log and factory PIN are never granted (A5). |
| `operators` | **Create, edit, disable and reset the password of operators it created**, and assign them to its own machines only. Seven routes under `/partner/operators`, the same shape as `/franchise/operators` (list, create, suggested-id, get, patch, password, disabled), on the franchise admin API, answering a `partner` session. Today `/franchise/operators` refuses a partner with `401`. | An operator it created can sign in to the operator app for those machines and nothing else. A cap per partner (default 10). **Open bug:** `POST /partner/operators` answers `500` in the sandbox. `createForCaller` counts the partner's operators first (`listPartnerOperators`, a query on the `gsi4-gymlist` index), but `partnerOperatorsCreate` is wired with `OPERATOR_ACCESS`, which has no `gymIndexes`; only the list and suggested-id routes get `OPERATOR_LIST_ACCESS`. The Lambda is refused the index query. Give `partnerOperatorsCreate` `OPERATOR_LIST_ACCESS` in `franchise-admin-stack.ts` and redeploy. |
| `feedback` | Read and change the state of feedback on its own machines. | Own machines only. |
| `voices` (new) | **Edit machine voice prompts** on its own machines (`machineVoices.view`, `machineVoices.edit`), read the defaults (`voiceDefaults.view`). | Own machines only. Add `voices` to the catalog (A5). |

**Cross-cutting, for every row a partner can see:**

- Every list and get row carries `ownerPartnerId: string | null` and `editable: boolean`. The dashboard shows edit
  controls only where `editable` is true, so an MBP row never offers a button that ends in a 403.
- A refused write answers `403` with `{code: "not_yours", message: "This belongs to MBP.", fieldErrors?}`; a
  target outside the partner's machines answers `403` with `fieldErrors: {machines: "You can only choose your own machines."}`.
- `createdByEmail` and `createdAt` on every owned row, so the admin can see who made what.
- **Author names are the author's, not "MBP admin".** The Goods library "Updated" column shows "MBP admin" under a
  partner's own good. Cause: `goods.ts` create and update store only `createdBy`/`updatedBy` (the email), never
  `createdByActor`/`updatedByActor`, and `goodForViewer` calls `shownBy(viewer, dto.createdBy)` without a ref, so for a
  non-admin viewer every email falls back to `FALLBACK_ADMIN_NAME`. Store the actor ref on create and update (as
  `machineGoods.ts` already does), return it in `goodDto`, and pass it to `shownBy` for `createdBy` and `updatedBy`.
  Rows written before the fix keep showing "MBP admin" until they are next saved.
- **Names follow the dashboard.** The console renamed Goods library to Drinks, Materials to Ingredients, Material set to
  Ingredient set and New products to New badges. Change the same words in the feature catalog (`label` and `description`
  of `goods`, `materials`, `newProducts`, in `machine/.../partnerFeatures.ts` and `onboarding/.../partner.ts`) and in the
  messages "No such material set." and "Manage it from Shop orders." (now "Website orders"). Keys do not change.
- Turning a feature off keeps the rows and makes them read only to the partner (A5). The admin, as always, can edit them.
- `GET /me` returns the enabled `features` and the full `can`, so the dashboard shows only what the partner can use.
- Admin view-as (A7) shows these controls exactly as the partner sees them, all refused as writes.

### A6. Scoped edit on rows that are global today

Discounts, new-product promotions, ads, redeem codes and voice prompts are fleet-wide rows with no owner.
For a partner holding the matching feature:

- A new row gets `ownerPartnerId`. Existing rows have none and are MBP's.
- **List and get** return rows with the partner's `ownerPartnerId`, plus MBP rows that apply to one of the
  partner's machines, read only. Never another partner's rows.
- **Create and edit** are allowed only on rows the partner owns. Targets (machines) must all be the
  partner's own; otherwise `403` with `fieldErrors: {machines: "You can only choose your own machines."}`.
  "All machines" targeting is refused for a partner.
- An ad or discount owned by a partner never reaches another partner's machines, and MBP's rows never
  show the partner's edit controls.
- Ads: a partner's ads do not enter MBP's ad revenue reporting.
- Goods: a partner with `goods` adds, lists, unlists, prices and sorts library goods on its own machines
  only, exactly as a franchise does today. Library goods themselves stay admin-edited.

### A7. View as (machine and onboarding services)

Lets an admin open what a partner sees, read only.

- Request header `X-View-As-Partner: <partnerId>`, honoured only on a valid **admin** session whose `can`
  includes `partners.viewAs.edit`. On any other session it is ignored and logged, not obeyed.
- With the header, the request is resolved as that partner's viewer: same `role`, `partnerType`, `features`,
  scope, `can` and responses the partner would get, including the `/me` answer, which adds
  `viewAs: {partnerId, name, partnerType, byEmail}`. The viewer's `can` is **not** reduced: the point is to
  see exactly what they see.
- **Every non-GET is refused** with `403 {code: "view_as_read_only"}` before the handler runs, including
  commands, restock, session start, and `POST` reads that mutate. Nothing may write while viewing.
- Also honoured on onboarding's partner-facing reads: `GET /partner/session` and `GET /partner/portal` (so the
  portal figures a gym sees can be shown), for partners with `hasOnboarding`; others answer `404 no_portal`.
- **Also honoured on the partner operator reads (open).** The dashboard's Operators page, viewed as a partner, calls
  `GET /partner/operators`, `GET /partner/operators/suggested-id` and `GET /partner/operators/{id}` on the franchise admin
  API with the admin's token and `X-View-As-Partner`, and gets `401` ("Please sign in again"). Cause:
  `requirePartnerCaller` (`lib/operatorAdmin.ts`) calls `requireGym`, which does not read the header; only
  `requireGymOrViewAs` does (`gymPortal`, `gymSession`). Resolve the caller through `requireGymOrViewAs` on those three reads,
  keeping the `features` includes `operators` check and the partner's `tradeName`. Every `POST`, `PATCH` and `PUT` there must
  answer `403 {code: "view_as_read_only"}` for an admin carrying the header, rather than `401`.
- Unknown or out-of-scope `partnerId`: `404`.
- **A franchise can be viewed too (open, sandbox returns 404 today).** `partnerId` of a franchise is its `franchiseId`.
  When `GYM#<id>` is absent, look for `FRANCHISE#<id>` in the franchises table. If it is there and `status` is
  `active`, answer as `{role: "franchise", franchiseId: <id>, name: tradeName, ...}` built by the same code sign-in uses
  for a franchise user, so `can` and the machine scope are the franchise's own. A franchise that is not `active`, or a
  draft (`PARTNERDRAFT#`), is a `404`. Same read-only rule, same `VIEWAS#<id>` audit row. The portal reads
  (`/franchise/...`) are not needed: the dashboard views a franchise through the machine console only.
- Audit: write one `VIEWAS#<partnerId>` row per admin per hour of use, `{adminEmail, partnerId, firstAt,
  lastAt, requests}`. Show nothing in the partner's own history.
- CORS: allow the header.

### A8. Rename the `gym` role to `partner` (all services)

Nothing is live, so rename outright with no alias and no dual-cookie period. The frontend ships the same
rename in the same release.

| From | To |
| --- | --- |
| Role value `gym` (`/me`, `POST /login`, the sign-in chooser, session responses, actor `kind`, `by` records) | `partner` |
| Cookie `mbp_gym` | `mbp_partner` (same flags as today, own secret, no `Domain`) |
| `GET /gym/session`, `GET /gym/portal`, partner-facing reads | `GET /partner/session`, `GET /partner/portal` |
| `GET /partner/session` and login portal entries: `gymId` | `partnerId`, plus `partnerType` |
| `POST /login` portal entry `type: "gym"` and `gymDisplayName` | `type: "partner"`, `partnerDisplayName`, plus `partnerType` |
| `POST /gym/account` as used by the set-password page | `POST /partner/account` (same body). The onboarding wizard keeps `POST /gym/account` |
| `permissions.ts` matrix column `gym` | `partner` (cell values unchanged) |
| `ROLES` / `ACTOR_KINDS`, the session guard's allowed-roles lists, shop-admin and machine-iot guards | `partner` |
| Set-password and forgot-password email links for hosts | `https://www.muscleboxpro.com/partner/set-password` |
| Session priority when a browser holds several | admin, franchise, operator, partner |

- **Stays gym-named** because it is gym-specific: the agreement and onboarding routes, the deposit, the
  payout account and offboarding (`/gym/onboarding`, `/gym/deposit-return`, `/admin/gyms/...`). They take the
  same `partnerId`.
- `GET/PUT/DELETE /gym/payout-account` must work for a session of **any** `partnerType`, not only a gym with
  onboarding: the console's Account page (every partner type) reads and writes it.
- `franchise` and `operator` roles and cookies are unchanged.
- `partnerType` rides beside the role everywhere it is returned, so the dashboard words things by type
  ("your office") and never by role.

## Track B: Material sets and calibration (machine service)

### B1. Calibration replaces consume rate

On a material (global or in a set):

```
calibration: {
  tests: { units: number, grams: number }[],   // 3 to 5 rows, each above 0, each at most 100000
  gramsPerUnit: number,                         // derived, read only
  spreadPct: number,                            // derived
  calibratedAt, calibratedBy
} | null
```

- `gramsPerUnit = round(sum(grams) / sum(units), 4)`. The client sends **only `tests`**; it never sends the
  constant. The response carries the derived `gramsPerUnit`. Reject fewer than 3 or more than 5 tests with
  `422 fieldErrors.calibration`.
- `spreadPct = (max(ratio) - min(ratio)) / mean(ratio) * 100` where `ratio = grams / units` per test. Not a
  validation; the frontend warns above 10.
- Worked example, which the tests on both sides share: tests `(20, 8)`, `(20, 8.4)`, `(20, 8.2)` give
  `gramsPerUnit = 0.41`. A recipe line of 40 g gives `qty = max(1, round(40 / 0.41)) = 98`. It is division,
  not multiplication: the machine delivered less than it was told to, so it must be told more.
- A material's top-level `gramsPerUnit` (already specified) is the derived value, kept for the machine views
  and the dispense maths. Setting `gramsPerUnit` directly stays accepted for a material with no
  `calibration` (older client), and is cleared when `calibration` is saved. Prefer the tests.
- **`expendRate`**: stop requiring it on `POST` and `PATCH` (default `0`), keep storing and echoing it, and keep
  it in the vendor-format machine views (`listTypeAllMaterial`, `replenishList`). The frontend stops sending
  it. Do not remove the field.
- Changing a calibration does what a `gramsPerUnit` change does in the grams doc: recompute `qty` on every
  recipe line of the affected set that carries `grams`, bump those goods' versions, rebuild the products of
  every machine that lists them (`catalogSync.rebuildMachineProducts`), and return how many changed.
- Dispense, sold-out and cost use the calibration in force for the machine's set (B4). Store the constant and
  `setId` on the order (`materialExpendList[].gramsPerUnit`, `setId`).

### B2. Set model

```
MaterialSet { setId, modelId, name, isGlobal, version, createdAt, createdBy, updatedAt, updatedBy }
SetMaterial {                       // one per jar of the model, per set
  setId, materialId,                // materialId is the model's jar, unchanged
  name, capacity, warnCapacity, itemId | null, enabled,
  calibration | null, gramsPerUnit | null
}
```

- The model's existing materials **are** the global set. Create a `MaterialSet` row `{isGlobal: true,
  setId: "global"}` per model on migration and change no existing material data. `/models/{id}/materials` keeps working
  and reads and writes the global set.
- A set holds one `SetMaterial` per jar of the model. Position, `no`, `rawType` and `unit` are hardware and
  **always come from the global material**; a set cannot change them. A non-global set creates its rows by
  copying the global ones at creation, and from then on they are independent.
- A set has no owner. It can exist with no partner (a partner points at a set, not the other way round).
- Names are unique per model, case-insensitive. `global` is reserved.
- Adding a jar to a model later adds a row to every set, copied from global.

### B3. Set routes (machine service, admin)

| Route | Body and answer |
| --- | --- |
| `GET /models/{modelId}/material-sets` | `{items: {setId, name, isGlobal, partners: {partnerId, name}[], machines: number, goods: number, uncalibrated: number, version}[]}` |
| `POST /models/{modelId}/material-sets` | `{name, copyFromSetId?: string (default "global")}` returns `{set}`. |
| `PATCH /material-sets/{setId}` | `{name, expectedVersion}` returns `{set}`. Not the global set. |
| `DELETE /material-sets/{setId}` | `409 set_in_use` with `{partners, goods}` while a partner uses it or a recipe points at it. Not the global set. |
| `GET /material-sets/{setId}/materials` | `{items: SetMaterial & {position, no, rawType, unit, sameAsGlobal: {name, capacity, warnCapacity, calibration}}[]}`. |
| `PATCH /material-sets/{setId}/materials/{materialId}` | `{name?, capacity?, warnCapacity?, itemId?, enabled?, calibration?: {tests} \| null, expectedVersion}` returns `{material, machinesUpdated, recipesUpdated}`. `calibration: null` clears it. |

- Saving a set material updates every machine whose partner uses the set (its `STOCK#` row name, capacity,
  warning level and item link; `remaining` clamped to the new capacity) and rebuilds those machines'
  products. For the global set that is every machine whose partner has no set.
- An inventory item fills **a set material**, not the jar: "a material belongs to at most one active item"
  becomes "a set material belongs to at most one active item". The inventory ledger and cost of drinks read
  the item of the machine's effective set material.
- Permissions: `materialSets.view` and `materialSets.edit` for the routes above (admin only). A partner with
  the `materials` feature may `GET` and `PATCH` **its own set's materials** through the same routes, and may
  never touch the global set or another set (`404`). It may not create, rename, delete or assign sets.
  `GET /models/{modelId}/material-sets` for such a partner returns the global set (read only for it) and its own
  set, never another partner's. The dashboard shows Edit only on the partner's own set.

### B4. Effective set of a machine

`effectiveSet(machine) = machine.owner.partner.materialSetId ?? global`. Computed on read, never stored on the
machine. A machine in MBP stock, or held by a franchise unplaced, uses global.

Every place that reads a material for a machine uses it:

- the machine's stock view and `replenishList`, and `listTypeAllMaterial` for the machine app (vendor format
  unchanged; only names, capacities and warning levels come from the set). **Do not send `gramsPerUnit` to the
  machine app.**
- the product rebuild (`formulaList[].qty = round(grams / gramsPerUnit)`, at least 1)
- dispense deduction (`expendTime x gramsPerUnit`), the sold-out check and the cost ledger
- the inventory item used for cost

### B5. Recipes and sets

- A good gains `materialSetId: string | null` (null is global) and returns `materialSet: {setId, name,
  isGlobal}`. A new good defaults to global. `PATCH goods/{goodsId}` accepts `materialSetId`.
- Recipe lines are unchanged: `materialId` is the jar, plus `grams` and `qty` from the grams doc. `qty` is
  derived with the **recipe's** set's constants, not the machine's.
- Changing a good's set recomputes every powder line's `qty` from its `grams` with the new set. If a powder
  line's material has no calibration in the target set, refuse with `422 uncalibrated` and
  `{materials: [{materialId, name}]}`. A line with no `grams` (water, ice, an unconverted powder) is untouched.
- **The listing rule.** A good with set S may be listed only on a machine whose effective set is S.
  - `POST machines/{sn}/goods` with a non-matching good: `409 set_mismatch` with the two set names.
  - `GET machines/{sn}/goods/available` returns only matching goods.
  - A machine's products view is built from matching goods only.
  - `GET /goods` for a partner session returns only goods whose set equals the partner's effective set (plus its
    own goods, A5a), with `total` counting only those. `GET /me` for a partner returns `materialSetId`
    (`null` = global); the dashboard also hides mismatches it receives, so a missing filter shows as a short page.
- **When the effective set of a machine changes** (a partner's `materialSetId` changes, or the machine is
  assigned, moved or unassigned):
  1. re-point the machine's stock rows to the new set (name, capacity, warning level, item); keep `remaining`
     clamped to the new capacity;
  2. write a restock-history row `{kind: "set_change", from, to, before/after per jar}` so a level that jumps
     is explained;
  3. set `listed: false` on every listed good whose set no longer matches, with `reason: "set_changed"`;
  4. rebuild the machine's products;
  5. return counts: `machinesUpdated`, `goodsUnlisted`.
  A machine with a non-matching good already listed must never serve it.
- Partners with the `goods` feature see only matching goods in the picker. A good the partner's set cannot
  build is not offered, and the response says why in a `hiddenBecauseOfSet` count.
- Global recipes keep behaving exactly as today on machines whose set is global.

### B6. Migration

1. Create the global set per model from the existing materials. No other data changes.
2. Existing goods get `materialSetId: null`. Partners need no migration (nothing is live).
3. Stop requiring `expendRate` (B1). Do not delete data.
4. Nothing of the powder design (`powderId`, per-jar override) is created. If any partial work exists on a
   branch, drop it.
5. Measure and enter calibrations for each powder per set from the dashboard once it ships; until then a set
   can exist uncalibrated, and recipes using it cannot save grams for uncalibrated powders (B5).

## Acceptance scenarios

1. **Quick create.** `POST /admin/partners {partnerType: "office", name: "Acme HQ", email, phone}` returns a
   partner with `features: []`, `hasOnboarding: false`, status `invited`, and an invite is sent. A second
   create with the same email is `409 email_taken`.
1a. **Gym onboarding is unchanged.** `POST /admin/partners {partnerType: "gym", ...}` returns status
   `draft` and sends nothing. Setting terms and machine value and sending the onboarding invite through the
   existing routes on that `partnerId` behaves exactly as `POST /admin/gyms` does today. The same holds for a
   franchise with its agreement, KYC and payment.
2. **Many machines.** Assign machines A, B, C to Acme HQ with no value or model fields: all succeed. A fourth
   on a gym answers `409 machine_limit`, while an office takes all of them.
3. **Features.** Acme HQ signs in: `can` holds no `discounts.edit`. Admin enables `discounts`: on the next
   request `can` holds it, `GET discounts` returns only Acme's rows and MBP rows that touch Acme's machines,
   and creating a discount that targets machine X (not Acme's) is `403`. Disabling the feature removes the
   access at once and leaves the rows read only.
4. **View as.** Admin sends `GET /me` with `X-View-As-Partner: acme` and gets Acme's viewer with `viewAs`.
   `GET machines` returns only Acme's. `POST machines/{sn}/stock/restock` is `403 view_as_read_only`. The same
   header on a franchise session is ignored.
5. **Calibration.** Tests `(20, 8)`, `(20, 8.4)`, `(20, 8.2)` save `gramsPerUnit: 0.41`. Two tests are `422`.
   A recipe with 40 g of that powder in that set builds `formulaList.qty = 98`. The machine app receives no
   `gramsPerUnit`.
6. **Sets.** Create set "Acme blend" with no partner: 201, 9 materials copied from global. Edit powder 3's
   name and calibration: no machine changes (nobody uses it). Assign it to Acme HQ: Acme's machines get the
   new names and capacities, history rows `set_change`, global goods are unlisted from them (`goodsUnlisted`
   counts them), and `goods/available` for an Acme machine lists only "Acme blend" goods.
7. **Recipe set.** Move a good to "Acme blend" with an uncalibrated powder: `422 uncalibrated` naming the
   powder. Calibrate it, retry: lines recompute, the good lists on Acme's machines and is refused on others
   with `409 set_mismatch`.
8. **Delete.** Deleting "Acme blend" while Acme uses it or a good points at it is `409 set_in_use`.
9. **Global unchanged.** A machine whose partner has no set behaves byte for byte as before, including its
   `replenishList` and products.

## Out of scope

Several users per partner, per-machine set override, set per model for a partner with two models, water and
ice calibration (`mlPerUnit`), settlement figures for
partners without onboarding.
