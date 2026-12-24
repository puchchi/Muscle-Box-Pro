# Workflow findings

Source-only audit, revision `f91444e4290f3a7125aa59076e0a6fdcb5d6cb5e`.
Frontend fixes are committed; see the status table in [fixes.md](fixes.md). Line numbers refer to the code before the fixes. Consequences are **inferred** from read code, not live
observations. Impact ranks workflow disruption, not security severity.
Backend enforcement, deployed filters and live role grants were not tested.

## Ranked quick fixes

| Rank / ID | Impact | Problem and affected users | Code evidence | Suggested fix | Confidence |
| --- | --- | --- | --- | --- | --- |
| 1 / F1 | High | Ads page admits `ads.view`, but Add/Delete and ad/schedule saves lack `ads.edit` gates. Any admitted read-only partner/franchise/operator sees write affordances; inferred rejection/confusion. This is a UX mismatch, not a proven authorization bypass. | `shared/admin/viewerSchema.ts:86`; `client/src/pages/admin/machines/MachinesShell.tsx:119`; `client/src/pages/admin/AdminMachineAds.tsx:100`, `:178`, `:192`; `client/src/pages/admin/AdminMachineAdDetail.tsx:100`, `:302` | Keep details readable, gate mutations by `ads.edit`, change Edit wording for view-only users, and explain view-as read-only mode. Keep server authorization. | High |
| 2 / F2 | High | Partner material-set filtering happens after a server page is fetched, while the total subtracts only exclusions on that page. If the server returns mixed sets, inferred short/empty pages and inconsistent counts; users may miss available drinks. | `client/src/pages/admin/AdminMachineGoods.tsx:60`, `:107`, `:115`, `:121`; `client/src/lib/adminMachineApi.ts:213` | Filter the full result before slicing as a frontend correctness fallback, or request server-side set filtering with accurate total. Check whether deployed backend already scopes these rows before calling it an observed defect. | High for code path; conditional runtime impact |
| 3 / F3 | Medium | Reports switching replaces the entire query with only `report`. Owner scope remains in memory initially but disappears on reload/copied URL. Machine/drink/ad/date/period filters also do not hydrate from URL. Admin entering from owner-specific workflows can lose context. | `client/src/pages/admin/AdminMachineStatistics.tsx:131`, `:147`, `:197`, `:199`; `client/src/pages/admin/AdminMachineOrders.tsx:79` | Preserve existing parameters and serialize/hydrate all applied report filters. Distinguish draft from applied filter state. Do not imply scope changes immediately when only the URL was changed. | High |
| 4 / F4 | Medium | Reports display machine/drink/ad IDs without detail links. Orders display machine/drink/redeem fields without inspection links. Inferred sidebar round trips, re-entered context and avoidable transcription errors for every role with both view permissions. | `client/src/pages/admin/AdminMachineStatistics.tsx:372`, `:411`, `:461`; `client/src/pages/admin/AdminMachineOrders.tsx:230`, `:242`; `client/src/pages/admin/AdminMachineOrderDetail.tsx:84`, `:103`, `:106` | Add role-aware, permission-gated inspect links and contextual Reports/Orders links. Preserve filters. Keep deleted historical entities as text; do not require edit permission merely to inspect. | High |
| 5 / F5 | Medium | Order ingredient enrichment silently stops if the machine lookup fails and ignores material lookup errors; the table falls back to IDs. An admitted `orders.view` user cannot tell missing metadata from a denied/network-failed dependent read. | `client/src/pages/admin/AdminMachineOrderDetail.tsx:49`, `:58`, `:60`, `:164` | Preserve the order while showing an explicit secondary metadata error, fallback-ID explanation and retry. Do not block the whole detail behind unrelated material edit permissions. | High |
| 6 / F6 | Medium | Owner filter choices replace any failed lookup with empty lists, making failed reads look like no owners. Admin filtering Reports/Orders cannot distinguish permission/network/schema error from empty data. | `client/src/pages/admin/machines/ownerBits.tsx:75`, `:84`; `client/src/lib/adminOwnershipApi.ts:132` | Return choices with loading/error state and a visible retry; preserve selected missing owner IDs. | High |

## Changes requiring backend work or a contract decision

| ID | Problem / affected roles | Evidence | Suggested work | Status |
| --- | --- | --- | --- | --- |
| B1 | Efficient complete partner-set pagination (F2) | `client/src/lib/adminMachineApi.ts:213`; `AdminMachineGoods.tsx:107` | Confirm `/goods` set scope/filter, filter before pagination, return matching total. Coordinate frontend query shape and backend role/machine scope. | Backend behavior not established |
| B2 | Machine-order page has refund state but no initiating/reconciliation command; website-order page does | `client/src/pages/admin/AdminMachineOrderDetail.tsx:175`; `client/src/lib/adminMachineApi.ts:242`; `client/src/lib/shopAdminApi.ts:39` | Product decision first. If needed, define machine-order reconciliation/refund endpoints, state machine, audit trail and narrow grants. Do not copy website refund behavior without a contract. | Workflow gap, not necessarily a defect |
| B3 | Role capabilities and feature deployment cannot be guaranteed by front-end schema | `shared/admin/viewerSchema.ts:130`; `client/src/pages/admin/machines/viewer.tsx:50`; `client/src/lib/adminOpsApi.ts:21` | Obtain approved real `/me` grants and deployment status before recording non-admin tutorials. Backend must enforce each write and machine scope. | Evidence blocker |

## Contextual gaps and alternatives

- Machine Add drinks can select only existing compatible library drinks; no
  create-drink or repair-set link inside the picker
  (`client/src/pages/admin/machines/MachineGoodsTab.tsx:505`).
- Library price and machine price are intentional default/override layers,
  not duplicate editors of one value
  (`client/src/pages/admin/machines/MachineGoodsTab.tsx:395`).
- Ownership can be changed from partner Machines or machine Owner; both entry
  points should keep terminology and expectedVersion behavior consistent
  (`client/src/pages/admin/partners/PartnerMachinesTab.tsx:45`;
  `client/src/lib/adminOwnershipApi.ts:42`).

## Still open

Found while refreshing the panel docs after the fixes. Read from source, not reproduced.
The ranked tables above are kept as the record of the first audit.

| ID | Impact | Problem | Where to look | Suggested fix |
| --- | --- | --- | --- | --- |
| O5 | Medium | Trading figures on the admin Overview and the gym dashboard mirror are always blank. Expected today: `/gym/portal` answers sales, ad revenue, electricity and statements with `not_implemented`, and there is no admin totals route (`AdminHome.tsx`, `docs/admin-panel-todo.md`). | `panels/admin.md`, `panels/admin-gyms-gym-id.md` | Backend work: per-gym sales figures, then a totals route. |
| O6 | Low | Promotion Pause and Resume and redeem code Disable have no confirmation, and nor does a single drink's Listed toggle. | `AdminMachinePromotionDetail.tsx`, `AdminMachineRedeemCodeDetail.tsx` | Confirm, or leave as quick reversible switches. |
| O7 | Low | The voice override Edit link and the order links on website free codes and feedback are not permission-gated. | `panels/voices.md`, `panels/feedback.md` | Gate on the target's view permission. |
| O8 | Low | No Retry when QR, machine voices, the voices list or the bulk PIN machine list fail to load. The empty Device settings tab says press Refresh but has no button. | `MachineDeviceSettingsTab.tsx` | Add the buttons. |
| O9 | Low | The warehouse dialog cannot reload after a save conflict. | `panels/inventory-warehouses.md` | Add "Load the current record". |
| O10 | Low | Ads name filter and page, and machine files pagination, are not held in the URL. The order detail back link drops list filters. | `panels/ads.md`, `panels/machine-files.md`, `panels/machine-order.md` | Use the shared URL state and list-address helpers. |
| O11 | Low | "Franchise enquiries and applications" opens All franchises, not the enquiries view. | `AdminPartners.tsx` | Link to the enquiries view. |
| O12 | Low | Gym terms say "Electricity charge"; the portal calls it a reimbursement. | `panels/admin-gyms-new.md`, `panels/partner-dashboard.md` | Use one term. |
| O13 | Low | Creating a drink shows no success message. | `panels/drink-new.md` | Show the usual saved notice. |

## Deferred

| ID | Status | Item |
| --- | --- | --- |
| O1 | Later TODO (franchise is not a current focus) | Add a confirm dialog before franchise decisions and instalment verification. |
| O4 | Backlog | Make franchise documents openable. Probably needs a document link from the backend (inferred). |

## To verify later

The owner will check these on sandbox.

| Check | Why it was not verified on 2026-12-24 |
| --- | --- |
| Search and paging for demo, campaign and investor leads | Server returned 503 "leads database is not configured". |
| Ad names in the live ads panel | All sandbox machines were offline. |
| A still-running remote command shown after returning | No command was running. |
| Drink images | Blocked by the content security policy's image hosts. |
| Unsaved-changes prompt on the partner bank account form | Partner-only; the browser session was admin. |

## Top five now

The backend answered BE-1 and BE-2 on 2026-12-24
([contract](../admin-console-backend-requirements.md)), so B3 is no longer open.

1. O5: trading figures stay blank until the backend provides them.
2. O6: some pause, disable and unlist actions have no confirmation.
3. O7: a few links are not permission-gated.
4. O8: several failed loads have no Retry.
5. O9: the warehouse dialog cannot reload after a save conflict.

## Tutorial preparation

Use [the two workflows](workflows/) as source-derived scripts, not measured
recordings. Confirm actual role grants, safe IDs, service readiness, visible
controls and outcome data before capture. Do not narrate missing feeds as zero,
assume a scheduled ad is live, or imply the machine-order page can refund.
