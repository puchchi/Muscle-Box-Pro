# Admin console fixes: backend requirements

Status: ready for the backend, 2026-12-23. From the console UX audit
([tutorial/fixes.md](tutorial/fixes.md)). The frontend permission, error and confirmation fixes
are built and do not wait on this.

BE-3 to BE-7 answered on sandbox and are connected in the console, checked 2026-12-24. Lead
paging and search (BE-5) could not be checked there.

Backend reply on BE-1 and BE-2, 2026-12-24:

| Item | State |
|---|---|
| BE-1 permission on every write | Done in mbp-backend `a35f7ea`; `infra/test/route-gates.test.ts` enforces it. Offer reject accepts either permission. |
| BE-1 ownership check | Existing code limits non-admins to their own machines. No test sweeps every route. |
| BE-1 money routes safe to repeat | Open. Shop refund, reissue and balance refund are admin-only; repeated requests not audited. |
| BE-2 grant table | Done: mbp-backend `docs/admin-console-grants.md`. Same permission names as the console. |
| BE-2 production status | Open. Which features are in production is not recorded. |

The backend code was not read for this document. Each item states what the console does today
and what it needs. If something already works, reply with the handler and test that show it.

## 0. Rules for every item

- All changes are additive. The deployed console must keep working before and after.
- Use the existing auth, session scoping, error envelope and `expectedVersion` conventions of
  each service.
- A non-admin only reads or writes their own machines, sets and records. Enforce this on the
  server.
- View-as sessions (`X-View-As-Partner`) stay read-only: `403 view_as_read_only`.
- Do not put names, emails or phone numbers in URLs or logs. Searches on them use `POST`.
- Paths below are relative to the API target named beside them (see `apiClient.ts`).

## 1. Summary

| ID | Work | API target | Priority |
|---|---|---|---|
| BE-1 | Enforce a permission on every write | all | P0, before release |
| BE-2 | Report real grants per role | machineAdmin | P0, before release |
| BE-3 | Filter drinks by ingredient set before paging | machineAdmin | P1 |
| BE-4 | Search shop customers | shopAdmin | P2 |
| BE-5 | Page and search leads and enquiries | onboarding, franchiseAdmin | P2 |
| BE-6 | Ad names in the sync response | machineOps | P3 |
| BE-7 | List recent remote commands | machineIot | P3 |

## BE-1. Enforce a permission on every write (P0)

The console now hides write controls from users without the grant. That is not authorization.
Every route below must return `403` without the grant, and must also check ownership.

"Proposed" means the console has no gate to copy, so confirm the rule.

### machineAdmin

| Route | Permission |
|---|---|
| `POST /machines` | `machines.add.edit` |
| `DELETE /machines/unregistered/{sn}` | `machines.add.edit` (proposed; the console does not gate this) |
| `PATCH /machines/{sn}` | `settings.<field>.edit` for each field changed; reject the whole request if any is missing |
| `PUT /machines/{sn}/pin` | `pins.operator.edit` |
| `PUT /machines/{sn}/factory-pin` | `pins.factory.edit` |
| `PUT /machines/factory-pin` | `machines.factoryPinBulk.edit`, and every `sn` in scope |
| `POST /machines/{sn}/goods` | `machineGoods.add.edit` |
| `PATCH /machines/{sn}/goods` | `machineGoods.listing.edit`, `.price.edit`, `.sort.edit` by field changed |
| `POST /machines/{sn}/stock/restock` | `stock.restock.edit` |
| `POST`, `PATCH /models/{modelId}/materials[/{materialId}]` | `materials.edit`; creating is admin only |
| `POST`, `PATCH`, `DELETE` material sets | `materialSets.edit` |
| `PATCH /material-sets/{setId}/materials/{materialId}` | `materials.edit`; non-admin only on their own set |
| `POST`, `PATCH`, `DELETE /goods`, `PUT /goods/{id}/listing` | `goodsLibrary.edit` |
| `POST`, `PATCH`, `DELETE /ads`, `PUT /ads/{id}/schedules` | `ads.edit` |
| `PUT /voices` | `voiceDefaults.edit` |
| `PUT /machines/{sn}/voices` | `machineVoices.edit` |
| `PUT /qr` | `qr.edit` |
| `POST`, `PATCH`, `PUT .../paused`, `DELETE /promotions` | `discounts.edit` or `newProducts.edit`, by `kind` (proposed) |
| `POST`, `PATCH`, `PUT .../disabled`, `DELETE /redeem-codes` | `redeemCodes.edit` |
| `PATCH /feedback/{id}` | `feedback.edit` |
| `POST /uploads`, `POST /uploads/{id}/complete` | the edit permission for the upload's purpose (proposed) |
| `POST`, `PATCH`, `DELETE /apps/releases` | `apps.edit` |
| `POST /apps/offers` | `apps.edit` |
| `POST /apps/offers/{id}/approve` | `apps.approve.edit` |
| `POST /apps/offers/{id}/reject` | `apps.approve.edit` or `apps.edit`. **Change:** the console now offers Reject to approvers, so accept either |
| `POST /apps/offers/{id}/stop` | `apps.edit` |
| `PUT /machines/{sn}/home-warehouse` | `inventory.edit` |
| Inventory `items`, `warehouses`, `receipts`, `write-offs`, `counts` | `inventory.edit` |
| `POST`, `PATCH /assets` | `assets.edit` |
| Operator create, update, password, disable | `operators.edit` |

### machineIot

| Route | Permission |
|---|---|
| `POST /machines/{sn}/mqtt/enrol`, `/revoke` | `remote.mqtt.edit` |
| `POST`, `DELETE /machines/{sn}/commands[/{id}]` | by command name, as in `client/src/pages/admin/machines/remoteRules.ts` |
| `POST`, `DELETE /machines/{sn}/session` | `remote.live.view` (proposed) |

### machineOps and shopAdmin

| Route | Permission |
|---|---|
| `POST /machines/{sn}/alerts/{key}/acknowledge`, `/resolve` | `alerts.edit` |
| `POST /orders/{id}/refund`, `/retry-refund`, `/reissue` | `shopOrders.refund.edit` |
| `POST /customers/{id}/balance/refund` | `customers.refund.edit` |
| `POST /payouts/{id}/resolve` | `customers.refund.edit` |

Money routes must also be safe to repeat: a second identical request must not pay twice.

**Done when:** each route has a test for a viewer without the grant (`403`) and one for a
machine or record outside the viewer's scope.

## BE-2. Report real grants per role (P0)

`GET /me` supplies `can`, `role`, `partnerType` and `materialSetId`. Admin gets everything in
the console. Grants for partner, franchise and operator are unknown to the frontend.

**Deliver:** a table of the permissions each role and partner type gets, and which features in
BE-1 are deployed to production. It is needed to test that nobody lost a control they should
have. No API change is expected.

## BE-3. Filter drinks by ingredient set before paging (P1)

Today `GET /goods` pages drinks before the console applies the set filter. For a partner, or
when a set is chosen, the console now loads **every page** (50 at a time) and filters in the
browser.

`GET /goods?page&pageSize&name&modelId&listed&comingSoon&setId`

- `setId=<id>` returns drinks whose recipe uses that set.
- `setId=global` returns drinks on the global set or with no set.
- A partner session is always limited to its own `materialSetId`, whatever `setId` says. A
  partner with no set gets only drinks with no set.
- `comingSoon=yes|no` is applied on the server too.
- `total` counts after all filters and scoping.
- Add `filteredBySet: true` to the response, so the console knows it can stop loading all pages.

## BE-4. Search shop customers (P2)

Today the console can only search customers it has already loaded.

`POST /customers/search` with `{ "query": "asha", "cursor": null }`

Response: the same shape as `GET /customers`: `{ "customers": [...], "nextCursor": null }`.

- Case-insensitive match from the start of name or email, across all customers in scope.
- Reject a query under 2 characters with `400`.
- Permission: `customers.view`.

## BE-5. Page and search leads and enquiries (P2)

Today the console searches only the first page: leads use the server default limit, and office
and franchise enquiries stop at the limit.

| List (GET today) | Target |
|---|---|
| `/admin/leads/{kind}` | onboarding |
| `/admin/office-enquiries?limit=100` | onboarding |
| `/admin/franchise-applications?limit&status` | franchiseAdmin |

For each:

- Accept `cursor` and return `nextCursor` (null on the last page). Keep all current fields.
- Add `POST <same path>/search` with `{ "query", "limit", "cursor", "status"? }`, returning the
  same shape as the list. Match name, email, phone and company across all records.
- `capped` on franchise applications stays, and is false when `nextCursor` can reach the rest.

## BE-6. Ad names in the sync response (P3)

The live ads panel gets ad ids from `lists.ads.playing` and `.missing`, but names only from the
page of ads on screen, so other ads show as raw ids.

Add to `GET /sync` and `GET /machines/{sn}/sync`:

```json
{ "adNames": { "<adId>": "Summer offer" } }
```

Include every id that appears in the response. Omit deleted ads.

## BE-7. List recent remote commands (P3)

The console can read a command only by id, so leaving the tab loses a running command.

`GET /machines/{sn}/commands?limit=10` returns `{ "commands": [Command] }`, newest first, using
the existing command shape. Permission: the same as reading a single command.

## 2. Decided: do not build

| Ref | Decision |
|---|---|
| B2 | Refund or reconciliation for machine orders is not needed now. |
| C6 | Stock receipts and write-offs stay as they are. No reversal. |
| M28 | The console confirms before resolving an alert. No reopen. |

## 3. Reply with

1. For BE-1: routes that were already enforced, routes you changed, and rules you disagree with.
2. The BE-2 grant table.
3. Final response shapes for BE-3 to BE-7, and which environments have them.
