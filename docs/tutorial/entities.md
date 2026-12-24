# Entity map

## Lifecycle map

Panel cells link to inventories. `none in API` means no matching operation
in the read dashboard API layer, not that the backend cannot do it.
`reference` is not an editor. Entries outside the reviewed tutorial panels are
**inferred** from API definitions and extracted component bindings; inspect
their dependency candidates before tutorial narration.

| Entity | Created | Edited | Deleted | Viewed | Merely referenced | API/evidence |
| --- | --- | --- | --- | --- | --- | --- |
| Machine | [Add machine](panels/machine-new.md) | [Machine detail](panels/machine-detail.md), field-permission gated | No general machine delete in API; dismiss unregistered is distinct | [Machines](panels/machines.md), detail | Orders, Reports, Ads schedules, operators, placement, stock | `client/src/lib/adminMachineApi.ts:150`; CRUD helpers and caller appendix below |
| Machine model | None in API | None in API | None in API | Model selectors | Drink form, ingredients, machine settings | `adminMachineApi.ts:184` (`fetchModels`) |
| Drink/goods library record | [New drink](panels/drink-new.md) | [Drink edit](panels/drink-edit.md) | [Drinks](panels/drinks.md) | Drinks, edit form | Reports, machine listings, orders, promotions, redeem codes | `adminMachineApi.ts:213` (`fetchGoods`, `createGood`, `updateGood`, `deleteGood`) |
| Machine drink listing/price/sort | Machine detail, Add drinks | Machine detail; global list/unlist from Drinks | Unlist is not library deletion | Machine detail Drinks tab | Order/report drink fields | `adminMachineApi.ts:173`; `machines/MachineGoodsTab.tsx:60` |
| Ingredient/material | [Ingredients](panels/materials.md) | Ingredients | None in API | Ingredients, recipe selectors | Order consumption, calibration, inventory items | `adminMachineApi.ts:186` (`fetchMaterials`, `createMaterial`, `updateMaterial`) |
| Material set and calibrated material | Ingredients set dialog | Rename set / edit calibrated material in Ingredients | Set deletion | Ingredients / recipe set selectors | Partner material-set setting, machine compatibility | `adminMachineApi.ts:203`; `GoodEditor.tsx:140` |
| Ad media record | [Ads](panels/ads.md) dialog (`ads.edit`) | [Ad detail](panels/ad-detail.md) (`ads.edit`) | Ads confirmation | Ads/detail | Reports; live-sync entries, named from the sync response | `adminMachineApi.ts`; `adminOpsApi.ts:80`; `shared/admin/opsSchema.ts:139` |
| Ad schedule/target/time window | Ad detail Add row and Save where shown | Same whole-list editor, version checked | Remove row then save (not delete ad); emptying asks | Ad detail, Ads Where shown | Reports scheduled window | `adminMachineApi.ts`; `AdminMachineAdDetail.tsx:242` |
| Uploaded media file | Signed initiation, object PUT, completion from forms | Replace by another upload | No general standalone file delete in API | Preview/gallery | Drink, ad, voice, app records | `adminMachineApi.ts:327`; `appsApi.ts:59` |
| Ad play/click and game statistics | Machine telemetry, not dashboard form | None | None | [Reports](panels/reports.md) | Ad/machine IDs | `adminMachineApi.ts:260`; `adminOpsApi.ts:82` |
| Promotion (discount/new badge) | [Discount new](panels/discount-new.md), [New badge new](panels/new-product-new.md) | Corresponding detail; pause/resume on lists | Corresponding lists | [Discounts](panels/discounts.md), [New badges](panels/new-products.md) | Goods/machine scope | `adminMachineApi.ts:398` (shared kind-based promotion operations) |
| Redeem code | [Code new](panels/redeem-code-new.md) | [Code detail](panels/redeem-code.md), enable/disable from list | [Redeem codes](panels/redeem-codes.md) | List/detail | Machine order, website order | `adminMachineApi.ts:415` |
| Redeem use | Redemption outside admin | None | None | Code detail usage | Order links | `adminMachineApi.ts:433` (`fetchRedeemUses`) |
| Operator and machine assignment | [Operators](panels/operators.md) dialog | Same panel, password and enable/disable | Disable, not delete | Operators | Machine owner/operations | `client/src/lib/operatorsApi.ts:54`; manager role selects URL base |
| Partner | [Add partner](panels/admin-partners-new.md) | [Partner detail](panels/admin-partners-partner-id.md): profile/features/material set/login status | Disable, not delete | [Partners](panels/admin-partners.md), detail, view-as | Machine owner, orders, reports, operator scope | `client/src/lib/partnersApi.ts:42` |
| Franchise | [Franchise invite](panels/admin-franchises-new.md); partner-type creation also exists | [Franchise detail](panels/admin-franchises-franchise-id.md), terms/decisions/payment verification | Void invite, not delete active owner | Franchises, partner records, [Franchise dashboard](panels/franchise-dashboard.md) | Machine ownership, report filters | `client/src/lib/adminFranchiseApi.ts:190`; `AdminPartnerNew.tsx:54` |
| Placement/ownership/network | Assign from partner Machines tab or machine Owner tab | Both use owner move operation; gym-franchise assignment separate | Move back to stock, not delete historical owner | Partner Machines / machine Owner / franchise network | Past orders retain owner-at-order | `client/src/lib/adminOwnershipApi.ts:40`; `partners/PartnerMachinesTab.tsx:129` |
| Gym onboarding record, terms, deposit, agreement, document | Gym/partner onboarding invite and external wizard | Admin gym detail terms/activation/offboarding; payout account in portal | Void invite; offboarding is lifecycle | [Gym detail](panels/admin-gyms-gym-id.md), [Partner dashboard](panels/partner-dashboard.md), [Documents](panels/admin-documents.md) | Machine/partner/franchise | `client/src/lib/adminApi.ts:133`, `:162`, `:190`, `:275`; portal API operations below |
| Franchise application/terms/payment/agreement | External enquiry and franchise invite | Admin franchise decisions, terms/payment checks | Void franchise invite | Admin franchise detail, franchise Your record, Enquiries/Documents | Portal business record | `adminFranchiseApi.ts:137`, `:206`, `:226`, `:269`, `:321` |
| Machine order and consumption/timeline/payment state | Machine purchase, not dashboard | No edit/refund command in machine-order API | None | [Machine orders](panels/machine-orders.md), [Machine order](panels/machine-order.md), Reports | Drink, machine, owner, redeem code, ingredient | `adminMachineApi.ts:242`, `:279`; `AdminMachineOrderDetail.tsx:49` |
| Website order / refund / reissue / payout | Website purchase; reissue is a command on existing order | [Website order](panels/shop-order.md): refund/retry/reissue | None | [Website orders](panels/shop-orders.md), detail | Customer, redeem code, machine | `client/src/lib/shopAdminApi.ts:33` |
| Website customer / balance / ledger | Website sign-up/payment, not admin creation | Balance refund and payout resolution | None | [Website customers](panels/customers.md) (server search), [Customer](panels/customer.md) | Website orders | `shopAdminApi.ts`; `AdminShopCustomers.tsx:33` |
| Inventory item / warehouse / machine home | [Stock items](panels/inventory-items.md), [Warehouses](panels/inventory-warehouses.md) | Same panels; home-warehouse assignment | No delete; active state is separate | Lists, [Stock](panels/inventory.md) | Material mapping, machine restocking | `client/src/lib/inventoryApi.ts:26` |
| Stock receipt / batch / balance / movement / count / write-off | Stock dialogs: receipt/count/write-off | Commands create movements, not arbitrary historic edit | No history delete | Stock, [History](panels/inventory-history.md), expiry table | Costs, machine restock | `inventoryApi.ts:49` |
| Machine stock/restock event | Machine Stock tab, restock | Restock updates quantity | None in API | Machine Stock/history | Drink availability | `adminMachineApi.ts:178` |
| Drink cost report | Derived from inventory, not dashboard creation | None | None | [Drink costs](panels/inventory-costs.md) | Drink/material/stock totals | `inventoryApi.ts:66` |
| Machine asset | [Machine assets](panels/assets.md) | Same panel | None in API | Assets | Machine/location | `inventoryApi.ts:68` |
| Alert | Telemetry, not dashboard creation | [Alerts](panels/alerts.md): acknowledge/resolve | None | Alerts, machine Timeline | Machine | `client/src/lib/adminOpsApi.ts:42`, `:61` |
| Device settings / snapshot / diff / sync state | Machine telemetry/backups | Operational settings or remote commands, not arbitrary snapshot editing | None | [Machine settings](panels/device-settings.md), [Live on machines](panels/sync.md), machine tabs | Reports ad reporting state, live ads | `adminOpsApi.ts:69`; `machineIotApi` appendix |
| Machine log/file/backup | Device uploads, not admin creation | None | None | [Machine logs](panels/logs.md), [Files](panels/machine-files.md) | Machine timeline/settings | `adminMachineApi.ts:262` |
| Voice defaults / machine voice positions | [Voice prompts](panels/voices.md), machine Voices tab | Two intentional levels of settings | Replace/reset, no standalone entity delete | Voice selectors/previews | Machine | `adminMachineApi.ts:371` |
| QR/logo settings | [QR and logo](panels/qr.md) | Same global settings; machine QR payment setting is distinct | None in API | QR page and machine settings | Payments | `adminMachineApi.ts:383` |
| App release / update offer / approval / audit | [App updates](panels/apps.md): APK release and offer request | Rename, approve/reject/stop offer | Release deletion | Apps panel/audit | Target machines | `client/src/lib/appsApi.ts:16` |
| Feedback | Customer submission, not admin creation | [Feedback](panels/feedback.md) | None in API | Feedback list/detail | Machine/drink ratings | `adminMachineApi.ts:281` |
| Mail message / reply | Incoming mail; admin reply | Reply draft/preview, not editing received message | None | [Inbox](panels/admin-inbox.md) | Partner/enquiry | `client/src/lib/adminMailApi.ts:47`, `:82`, `:105` |
| Enquiry/lead | Public forms, not admin list creation | Triage through associated application surfaces | None in lead-read API | [Enquiries](panels/admin-leads.md), paged with server search | Add partner prefills from office enquiry | `client/src/lib/adminLeadsApi.ts`; `AdminLeads.tsx:171`; `AdminPartnerNew.tsx:32` |
| Remote command | Machine Remote tab | None | None | Current command, restored if still running, and recent commands | Machine | `client/src/lib/machineIotApi.ts:41`; `machines/RemoteCommands.tsx:54` |

Paths without a prefix in the evidence column are under
`client/src/pages/admin/` for components and `client/src/lib/` for APIs.
Use the exact definition/caller links in the appendix for full paths.

## Gaps and deliberate overlaps

| Gap/overlap | Affected surface | Evidence | Interpretation |
| --- | --- | --- | --- |
| Some inspection links are conditional | Report rows; order machine/drink/redeem fields | `machines/entityLinks.tsx:9`; `AdminMachineStatistics.tsx:447`; `AdminMachineOrderDetail.tsx:138` | Plain text without the target's view grant; deleted ads stay text |
| Create unavailable inside picker | Machine Add drinks | `machines/MachineGoodsTab.tsx:504` | Library-only selection; incompatible-set drinks are explained, but no create/fix-set link |
| Two price editors | Drink library price and machine price | `machines/GoodEditor.tsx`; `machines/MachineGoodsTab.tsx` | Intentional default versus override; empty override falls back to library. Not duplicate editing of identical data |
| Two ownership entry points | Partner Machines and machine Owner | `partners/PartnerMachinesTab.tsx:129`; `adminOwnershipApi.ts:42` | Same ownership operation; teach one entry point and document the alternative |
| Two payout-account entry points | Partner portal Your account and console Account | `gym/GymDashboard.tsx:481`; `AdminAccount.tsx:38` | Same shared PayoutAccountCard; intentional alternative |
| Ingredient names are an enrichment | Order Ingredients used | `AdminMachineOrderDetail.tsx:202` | A failed name read is stated, with retry, while IDs show |
| Machine and website refunds are asymmetric | Machine-order detail versus website-order detail | `AdminMachineOrderDetail.tsx:175`; `shopAdminApi.ts:39` | Do not imply the machine page can initiate a refund |

## Backend work versus frontend work

The read API exposes no admin creation of telemetry, historical machine orders,
report rows or customer records. Do not invent those controls for a tutorial.
Contextual links and write-control gating are now in the frontend. The drink
library's material-set filter is sent to the server
(`client/src/lib/adminMachineApi.ts:222`), with a client-side fallback when the
response does not confirm it (`AdminMachineGoods.tsx:129`); live backend support
was not exercised. Adding new machine-order refund/reconciliation commands still
requires a backend contract and authorization rules.

<!-- dashboard-workflow-audit:generated -->
## Complete extracted API-operation appendix

This lists exported dashboard API helpers, including wrappers and utilities. Methods and endpoints are literal source expressions, not evidence of deployed services. Panel uses include dependency candidates; CRUD semantics require review.

| API operation | Methods | Endpoint expressions | Panels using it | Evidence |
| --- | --- | --- | --- | --- |
| adminGymQueryKey | wrapper/utility | trace body | no extracted call/binding; inspect aliases | `client/src/lib/adminApi.ts:61` |
| fetchAdminGymList | GET | /admin/gyms${suffix} | [admin-gyms](panels/admin-gyms.md), [admin](panels/admin.md) | `client/src/lib/adminApi.ts:73` |
| fetchAdminGymView | GET | /admin/gyms/${encodeURIComponent(gymId)} | [admin-gyms-gym-id](panels/admin-gyms-gym-id.md) | `client/src/lib/adminApi.ts:103` |
| createGym | POST | /admin/gyms | [admin-gyms-new](panels/admin-gyms-new.md) | `client/src/lib/adminApi.ts:133` |
| patchGymTerms | PATCH | /admin/gyms/${encodeURIComponent(gymId)}/terms | [admin-gyms-gym-id](panels/admin-gyms-gym-id.md) | `client/src/lib/adminApi.ts:162` |
| putGymMachine | PUT | /admin/gyms/${encodeURIComponent(gymId)}/machine | [admin-gyms-gym-id](panels/admin-gyms-gym-id.md) | `client/src/lib/adminApi.ts:190` |
| activateGym | POST | /admin/gyms/${encodeURIComponent(gymId)}/activate | [admin-gyms-gym-id](panels/admin-gyms-gym-id.md) | `client/src/lib/adminApi.ts:204` |
| resendGymInvite | POST | /admin/gyms/${encodeURIComponent(gymId)}/invite | [admin-gyms-gym-id](panels/admin-gyms-gym-id.md) | `client/src/lib/adminApi.ts:223` |
| voidGymInvite | DELETE | /admin/gyms/${encodeURIComponent(gymId)}/invite | [admin-gyms-gym-id](panels/admin-gyms-gym-id.md) | `client/src/lib/adminApi.ts:245` |
| recordOffboardingNotice | POST | /admin/gyms/${encodeURIComponent(gymId)}/offboarding/notice | [admin-gyms-gym-id](panels/admin-gyms-gym-id.md) | `client/src/lib/adminApi.ts:275` |
| terminateGym | POST | /admin/gyms/${encodeURIComponent(gymId)}/offboarding/terminate | [admin-gyms-gym-id](panels/admin-gyms-gym-id.md) | `client/src/lib/adminApi.ts:286` |
| recordMachineRecovered | POST | /admin/gyms/${encodeURIComponent(gymId)}/offboarding/machine-recovered | [admin-gyms-gym-id](panels/admin-gyms-gym-id.md) | `client/src/lib/adminApi.ts:297` |
| recordOffboardingSettlement | POST | /admin/gyms/${encodeURIComponent(gymId)}/offboarding/settlement | [admin-gyms-gym-id](panels/admin-gyms-gym-id.md) | `client/src/lib/adminApi.ts:322` |
| adminFranchiseQueryKey | wrapper/utility | trace body | no extracted call/binding; inspect aliases | `client/src/lib/adminFranchiseApi.ts:74` |
| fetchAdminFranchiseList | GET | trace body | [admin-franchises](panels/admin-franchises.md) | `client/src/lib/adminFranchiseApi.ts:84` |
| fetchAdminFranchiseView | GET | trace body | [admin-franchises-franchise-id](panels/admin-franchises-franchise-id.md) | `client/src/lib/adminFranchiseApi.ts:108` |
| fetchFranchiseApplications | GET | trace body | [admin-franchises](panels/admin-franchises.md), [admin-leads](panels/admin-leads.md) | `client/src/lib/adminFranchiseApi.ts:136` |
| searchFranchiseApplications | POST | trace body | [admin-franchises](panels/admin-franchises.md), [admin-leads](panels/admin-leads.md) | `client/src/lib/adminFranchiseApi.ts:151` |
| triageFranchiseApplication | PATCH | trace body | [admin-franchises](panels/admin-franchises.md) | `client/src/lib/adminFranchiseApi.ts:178` |
| createFranchise | POST | trace body | [admin-franchises-new](panels/admin-franchises-new.md) | `client/src/lib/adminFranchiseApi.ts:200` |
| decideFranchise | POST | trace body | [admin-franchises-franchise-id](panels/admin-franchises-franchise-id.md) | `client/src/lib/adminFranchiseApi.ts:216` |
| verifyFranchisePayment | POST | trace body | [admin-franchises-franchise-id](panels/admin-franchises-franchise-id.md) | `client/src/lib/adminFranchiseApi.ts:236` |
| refuseFranchisePayment | POST | trace body | [admin-franchises-franchise-id](panels/admin-franchises-franchise-id.md) | `client/src/lib/adminFranchiseApi.ts:254` |
| patchFranchiseTerms | PATCH | trace body | [admin-franchises-franchise-id](panels/admin-franchises-franchise-id.md) | `client/src/lib/adminFranchiseApi.ts:279` |
| resendFranchiseInvite | POST | trace body | [admin-franchises-franchise-id](panels/admin-franchises-franchise-id.md) | `client/src/lib/adminFranchiseApi.ts:306` |
| voidFranchiseInvite | DELETE | trace body | [admin-franchises-franchise-id](panels/admin-franchises-franchise-id.md) | `client/src/lib/adminFranchiseApi.ts:331` |
| activateFranchise | POST | trace body | [admin-franchises-franchise-id](panels/admin-franchises-franchise-id.md) | `client/src/lib/adminFranchiseApi.ts:352` |
| fetchLeads | GET | /admin/leads/${encodeURIComponent(kind)}${suffix} | [admin-leads](panels/admin-leads.md) | `client/src/lib/adminLeadsApi.ts:27` |
| searchLeads | POST | /admin/leads/${encodeURIComponent(kind)}/search | [admin-leads](panels/admin-leads.md) | `client/src/lib/adminLeadsApi.ts:33` |
| queryString | wrapper/utility | trace body | no extracted call/binding; inspect aliases | `client/src/lib/adminMachineApi.ts:114` |
| fetchViewer | GET | /me | [machines](panels/machines.md), [machine-new](panels/machine-new.md), [account](panels/account.md), [alerts](panels/alerts.md), [apps](panels/apps.md), [ads](panels/ads.md), [ad-detail](panels/ad-detail.md), [assets](panels/assets.md), [customers](panels/customers.md), [customer](panels/customer.md), [device-settings](panels/device-settings.md), [discounts](panels/discounts.md), [discount-new](panels/discount-new.md), [discount](panels/discount.md), [feedback](panels/feedback.md), [drinks](panels/drinks.md), [drink-new](panels/drink-new.md), [drink-edit](panels/drink-edit.md), [inventory](panels/inventory.md), [inventory-costs](panels/inventory-costs.md), [inventory-history](panels/inventory-history.md), [inventory-items](panels/inventory-items.md), [inventory-warehouses](panels/inventory-warehouses.md), [logs](panels/logs.md), [materials](panels/materials.md), [new-products](panels/new-products.md), [new-product-new](panels/new-product-new.md), [new-product](panels/new-product.md), [operators](panels/operators.md), [machine-orders](panels/machine-orders.md), [machine-order](panels/machine-order.md), [qr](panels/qr.md), [redeem-codes](panels/redeem-codes.md), [redeem-code-new](panels/redeem-code-new.md), [redeem-code](panels/redeem-code.md), [shop-orders](panels/shop-orders.md), [shop-order](panels/shop-order.md), [reports](panels/reports.md), [sync](panels/sync.md), [voices](panels/voices.md), [unregistered](panels/unregistered.md), [machine-detail](panels/machine-detail.md), [machine-files](panels/machine-files.md), [admin-documents](panels/admin-documents.md), [admin-franchises-franchise-id](panels/admin-franchises-franchise-id.md), [admin-franchises-new](panels/admin-franchises-new.md), [admin-franchises](panels/admin-franchises.md), [admin-gyms-gym-id](panels/admin-gyms-gym-id.md), [admin-gyms-new](panels/admin-gyms-new.md), [admin-gyms](panels/admin-gyms.md), [admin-inbox](panels/admin-inbox.md), [admin-leads](panels/admin-leads.md), [admin](panels/admin.md), [admin-partners-partner-id](panels/admin-partners-partner-id.md), [admin-partners-partner-id-view-portal](panels/admin-partners-partner-id-view-portal.md), [admin-partners-new](panels/admin-partners-new.md), [admin-partners](panels/admin-partners.md), [franchise-dashboard](panels/franchise-dashboard.md), [franchise-dashboard-record](panels/franchise-dashboard-record.md), [partner-dashboard](panels/partner-dashboard.md) | `client/src/lib/adminMachineApi.ts:126` |
| fetchMachineSummary | GET | /summary | [machines](panels/machines.md), [franchise-dashboard](panels/franchise-dashboard.md), [franchise-dashboard-record](panels/franchise-dashboard-record.md) | `client/src/lib/adminMachineApi.ts:128` |
| fetchMachines | GET | /machines${queryString({ ...filters, page, pageSize })} | [machines](panels/machines.md), [admin-partners-partner-id](panels/admin-partners-partner-id.md) | `client/src/lib/adminMachineApi.ts:130` |
| fetchAllMachines | wrapper/utility | trace body | [machines](panels/machines.md), [apps](panels/apps.md), [ad-detail](panels/ad-detail.md), [discount-new](panels/discount-new.md), [discount](panels/discount.md), [inventory-warehouses](panels/inventory-warehouses.md), [new-product-new](panels/new-product-new.md), [new-product](panels/new-product.md), [operators](panels/operators.md), [redeem-code-new](panels/redeem-code-new.md), [redeem-code](panels/redeem-code.md), [shop-order](panels/shop-order.md) | `client/src/lib/adminMachineApi.ts:133` |
| fetchUnregisteredMachines | GET | /machines/unregistered | [machines](panels/machines.md), [unregistered](panels/unregistered.md) | `client/src/lib/adminMachineApi.ts:143` |
| dismissUnregisteredMachine | DELETE | /machines/unregistered/${seg(sn)} | [unregistered](panels/unregistered.md) | `client/src/lib/adminMachineApi.ts:145` |
| fetchMachine | GET | /machines/${seg(sn)} | [machines](panels/machines.md), [machine-order](panels/machine-order.md), [machine-detail](panels/machine-detail.md), [machine-files](panels/machine-files.md) | `client/src/lib/adminMachineApi.ts:147` |
| createMachine | POST | /machines | [machine-new](panels/machine-new.md) | `client/src/lib/adminMachineApi.ts:149` |
| updateMachine | PATCH | /machines/${seg(sn)} | [machines](panels/machines.md), [machine-detail](panels/machine-detail.md) | `client/src/lib/adminMachineApi.ts:152` |
| setMachinePin | PUT | /machines/${seg(sn)}/pin | [machines](panels/machines.md), [machine-detail](panels/machine-detail.md) | `client/src/lib/adminMachineApi.ts:155` |
| setFactoryPin | PUT | /machines/${seg(sn)}/factory-pin | [machines](panels/machines.md), [machine-detail](panels/machine-detail.md) | `client/src/lib/adminMachineApi.ts:158` |
| setFactoryPinBulk | PUT | /machines/factory-pin | [machines](panels/machines.md) | `client/src/lib/adminMachineApi.ts:161` |
| fetchMachineGoods | GET | /machines/${seg(sn)}/goods${queryString(filters)} | [machines](panels/machines.md), [machine-detail](panels/machine-detail.md) | `client/src/lib/adminMachineApi.ts:164` |
| fetchAvailableGoods | GET | /machines/${seg(sn)}/goods/available | [machines](panels/machines.md), [machine-detail](panels/machine-detail.md) | `client/src/lib/adminMachineApi.ts:167` |
| addMachineGoods | POST | /machines/${seg(sn)}/goods | [machines](panels/machines.md), [machine-detail](panels/machine-detail.md) | `client/src/lib/adminMachineApi.ts:170` |
| updateMachineGoods | PATCH | /machines/${seg(sn)}/goods | [machines](panels/machines.md), [machine-detail](panels/machine-detail.md) | `client/src/lib/adminMachineApi.ts:173` |
| fetchStock | GET | /machines/${seg(sn)}/stock | [machines](panels/machines.md), [machine-detail](panels/machine-detail.md) | `client/src/lib/adminMachineApi.ts:176` |
| restock | POST | /machines/${seg(sn)}/stock/restock | [machines](panels/machines.md), [machine-detail](panels/machine-detail.md) | `client/src/lib/adminMachineApi.ts:178` |
| fetchRestockHistory | GET | /machines/${seg(sn)}/stock/history${queryString({ cursor })} | [machines](panels/machines.md), [machine-detail](panels/machine-detail.md) | `client/src/lib/adminMachineApi.ts:181` |
| fetchModels | GET | /models | [machines](panels/machines.md), [machine-new](panels/machine-new.md), [drinks](panels/drinks.md), [drink-new](panels/drink-new.md), [drink-edit](panels/drink-edit.md), [inventory-items](panels/inventory-items.md), [materials](panels/materials.md), [machine-detail](panels/machine-detail.md), [admin-partners-partner-id](panels/admin-partners-partner-id.md) | `client/src/lib/adminMachineApi.ts:184` |
| fetchMaterials | GET | /models/${seg(modelId)}/materials | [drink-new](panels/drink-new.md), [drink-edit](panels/drink-edit.md), [inventory-items](panels/inventory-items.md), [materials](panels/materials.md), [machine-order](panels/machine-order.md) | `client/src/lib/adminMachineApi.ts:186` |
| createMaterial | POST | /models/${seg(modelId)}/materials | [materials](panels/materials.md) | `client/src/lib/adminMachineApi.ts:189` |
| updateMaterial | PATCH | /models/${seg(modelId)}/materials/${seg(materialId)} | [materials](panels/materials.md) | `client/src/lib/adminMachineApi.ts:192` |
| fetchMaterialSets | GET | /models/${seg(modelId)}/material-sets | [drink-new](panels/drink-new.md), [drink-edit](panels/drink-edit.md), [materials](panels/materials.md), [admin-partners-partner-id](panels/admin-partners-partner-id.md) | `client/src/lib/adminMachineApi.ts:203` |
| createMaterialSet | POST | /models/${seg(modelId)}/material-sets | [materials](panels/materials.md) | `client/src/lib/adminMachineApi.ts:205` |
| renameMaterialSet | PATCH | /material-sets/${seg(setId)} | [materials](panels/materials.md) | `client/src/lib/adminMachineApi.ts:208` |
| deleteMaterialSet | DELETE | /material-sets/${seg(setId)} | [materials](panels/materials.md) | `client/src/lib/adminMachineApi.ts:211` |
| fetchSetMaterials | GET | /material-sets/${seg(setId)}/materials | [drink-new](panels/drink-new.md), [drink-edit](panels/drink-edit.md), [materials](panels/materials.md) | `client/src/lib/adminMachineApi.ts:216` |
| updateSetMaterial | PATCH | /material-sets/${seg(setId)}/materials/${seg(materialId)} | [materials](panels/materials.md) | `client/src/lib/adminMachineApi.ts:218` |
| fetchGoods | GET | /goods${queryString({ ...filters, page, pageSize })} | [drinks](panels/drinks.md) | `client/src/lib/adminMachineApi.ts:221` |
| fetchGood | GET | /goods/${seg(goodsId)} | [drink-edit](panels/drink-edit.md) | `client/src/lib/adminMachineApi.ts:227` |
| createGood | POST | /goods | [drink-new](panels/drink-new.md) | `client/src/lib/adminMachineApi.ts:229` |
| updateGood | PATCH | /goods/${seg(goodsId)} | [drink-edit](panels/drink-edit.md) | `client/src/lib/adminMachineApi.ts:231` |
| deleteGood | DELETE | /goods/${seg(goodsId)} | [drinks](panels/drinks.md) | `client/src/lib/adminMachineApi.ts:234` |
| setGoodListing | PUT | /goods/${seg(goodsId)}/listing | [drinks](panels/drinks.md) | `client/src/lib/adminMachineApi.ts:239` |
| fetchOrders | GET | /orders${queryString({ ...filters, cursor, limit })} | [machine-orders](panels/machine-orders.md) | `client/src/lib/adminMachineApi.ts:245` |
| fetchAllOrders | wrapper/utility | trace body | [machine-orders](panels/machine-orders.md) | `client/src/lib/adminMachineApi.ts:248` |
| fetchOrderStats | GET | /stats/orders${queryString(filters)} | [reports](panels/reports.md) | `client/src/lib/adminMachineApi.ts:260` |
| fetchSalesStats | GET | /stats/sales${queryString(filters)} | [reports](panels/reports.md), [franchise-dashboard](panels/franchise-dashboard.md), [franchise-dashboard-record](panels/franchise-dashboard-record.md) | `client/src/lib/adminMachineApi.ts:262` |
| fetchAdStats | GET | /stats/ads${queryString(filters)} | [reports](panels/reports.md) | `client/src/lib/adminMachineApi.ts:264` |
| fetchLogFiles | GET | /machines/${seg(sn)}/files${queryString({ kind: "logs", page, pageSize })} | [machine-files](panels/machine-files.md) | `client/src/lib/adminMachineApi.ts:266` |
| fetchCrashFiles | GET | /machines/${seg(sn)}/files${queryString({ kind: "crashes", page, pageSize })} | [machine-files](panels/machine-files.md) | `client/src/lib/adminMachineApi.ts:269` |
| fetchStoredFiles | GET | /machines/${seg(sn)}/files${queryString({ kind, page, pageSize })} | [machine-files](panels/machine-files.md) | `client/src/lib/adminMachineApi.ts:272` |
| fetchMachineFile | GET | /machines/${seg(sn)}/files/${kind}/${seg(name)}${queryString({ text: withText ? 1 : undefined })} | [machine-files](panels/machine-files.md) | `client/src/lib/adminMachineApi.ts:275` |
| fetchBackups | GET | /machines/${seg(sn)}/backups${queryString({ page, pageSize })} | [machines](panels/machines.md), [machine-detail](panels/machine-detail.md), [machine-files](panels/machine-files.md) | `client/src/lib/adminMachineApi.ts:278` |
| fetchBackup | GET | /machines/${seg(sn)}/backups/${seg(backupId)} | [machines](panels/machines.md), [machine-detail](panels/machine-detail.md), [machine-files](panels/machine-files.md) | `client/src/lib/adminMachineApi.ts:281` |
| fetchOrder | GET | /orders/${seg(orderId)} | [machine-order](panels/machine-order.md) | `client/src/lib/adminMachineApi.ts:283` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | [machines](panels/machines.md), [machine-new](panels/machine-new.md), [account](panels/account.md), [alerts](panels/alerts.md), [apps](panels/apps.md), [ads](panels/ads.md), [ad-detail](panels/ad-detail.md), [assets](panels/assets.md), [customers](panels/customers.md), [customer](panels/customer.md), [device-settings](panels/device-settings.md), [discounts](panels/discounts.md), [discount-new](panels/discount-new.md), [discount](panels/discount.md), [feedback](panels/feedback.md), [drinks](panels/drinks.md), [drink-new](panels/drink-new.md), [drink-edit](panels/drink-edit.md), [inventory](panels/inventory.md), [inventory-costs](panels/inventory-costs.md), [inventory-history](panels/inventory-history.md), [inventory-items](panels/inventory-items.md), [inventory-warehouses](panels/inventory-warehouses.md), [logs](panels/logs.md), [materials](panels/materials.md), [new-products](panels/new-products.md), [new-product-new](panels/new-product-new.md), [new-product](panels/new-product.md), [operators](panels/operators.md), [machine-orders](panels/machine-orders.md), [machine-order](panels/machine-order.md), [qr](panels/qr.md), [redeem-codes](panels/redeem-codes.md), [redeem-code-new](panels/redeem-code-new.md), [redeem-code](panels/redeem-code.md), [shop-orders](panels/shop-orders.md), [shop-order](panels/shop-order.md), [reports](panels/reports.md), [sync](panels/sync.md), [voices](panels/voices.md), [unregistered](panels/unregistered.md), [machine-detail](panels/machine-detail.md), [machine-files](panels/machine-files.md), [franchise-dashboard](panels/franchise-dashboard.md), [franchise-dashboard-record](panels/franchise-dashboard-record.md) | `client/src/lib/adminMachineApi.ts:285` |
| getFeedback | GET | /feedback/${seg(id)} | [feedback](panels/feedback.md) | `client/src/lib/adminMachineApi.ts:288` |
| updateFeedback | PATCH | /feedback/${seg(id)} | [feedback](panels/feedback.md) | `client/src/lib/adminMachineApi.ts:290` |
| fetchEquipmentLog | GET | /logs/equipment${queryString({ ...filters, cursor, limit })} | no extracted call/binding; inspect aliases | `client/src/lib/adminMachineApi.ts:292` |
| fetchOperationsLog | GET | /logs/operations${queryString({ ...filters, cursor, limit })} | no extracted call/binding; inspect aliases | `client/src/lib/adminMachineApi.ts:295` |
| uploadGoodsPicture | wrapper/utility | trace body | [drink-new](panels/drink-new.md), [drink-edit](panels/drink-edit.md) | `client/src/lib/adminMachineApi.ts:303` |
| contentTypeOf | wrapper/utility | trace body | [machines](panels/machines.md), [ads](panels/ads.md), [ad-detail](panels/ad-detail.md), [drink-new](panels/drink-new.md), [drink-edit](panels/drink-edit.md), [qr](panels/qr.md), [voices](panels/voices.md), [machine-detail](panels/machine-detail.md), [machine-files](panels/machine-files.md) | `client/src/lib/adminMachineApi.ts:323` |
| uploadMachineFile | POST, PUT, POST | /uploads; /uploads/${seg(started.data.uploadId)}/complete | [machines](panels/machines.md), [ads](panels/ads.md), [ad-detail](panels/ad-detail.md), [drink-new](panels/drink-new.md), [drink-edit](panels/drink-edit.md), [qr](panels/qr.md), [voices](panels/voices.md), [machine-detail](panels/machine-detail.md) | `client/src/lib/adminMachineApi.ts:328` |
| fetchAds | GET | /ads${queryString({ name, page, pageSize })} | [ads](panels/ads.md) | `client/src/lib/adminMachineApi.ts:357` |
| fetchAd | GET | /ads/${seg(adId)} | [ad-detail](panels/ad-detail.md) | `client/src/lib/adminMachineApi.ts:360` |
| createAd | POST | /ads | [ads](panels/ads.md) | `client/src/lib/adminMachineApi.ts:362` |
| updateAd | PATCH | /ads/${seg(adId)} | [ad-detail](panels/ad-detail.md) | `client/src/lib/adminMachineApi.ts:364` |
| deleteAd | DELETE | /ads/${seg(adId)} | [ads](panels/ads.md) | `client/src/lib/adminMachineApi.ts:367` |
| setAdSchedules | PUT | /ads/${seg(adId)}/schedules | [ad-detail](panels/ad-detail.md) | `client/src/lib/adminMachineApi.ts:369` |
| fetchVoices | GET | /voices | [voices](panels/voices.md) | `client/src/lib/adminMachineApi.ts:372` |
| setVoiceDefaults | PUT | /voices | [voices](panels/voices.md) | `client/src/lib/adminMachineApi.ts:374` |
| fetchMachineVoices | GET | /machines/${seg(sn)}/voices | [machines](panels/machines.md), [machine-detail](panels/machine-detail.md) | `client/src/lib/adminMachineApi.ts:377` |
| setMachineVoices | PUT | /machines/${seg(sn)}/voices | [machines](panels/machines.md), [machine-detail](panels/machine-detail.md) | `client/src/lib/adminMachineApi.ts:379` |
| fetchQrSettings | GET | /qr | [qr](panels/qr.md) | `client/src/lib/adminMachineApi.ts:382` |
| setQrSettings | PUT | /qr | [qr](panels/qr.md) | `client/src/lib/adminMachineApi.ts:384` |
| fetchAllGoods | wrapper/utility | trace body | [discount-new](panels/discount-new.md), [discount](panels/discount.md), [drinks](panels/drinks.md), [new-product-new](panels/new-product-new.md), [new-product](panels/new-product.md), [redeem-code-new](panels/redeem-code-new.md), [redeem-code](panels/redeem-code.md) | `client/src/lib/adminMachineApi.ts:387` |
| fetchPromotions | GET | /promotions${queryString({ kind, name: filters.name, status: filters.status, hideEnded: filters.hideEnded ? "true" : undefined, page, pageSize })} | [discounts](panels/discounts.md), [new-products](panels/new-products.md) | `client/src/lib/adminMachineApi.ts:397` |
| fetchPromotion | GET | /promotions/${seg(promoId)} | [discount](panels/discount.md), [new-product](panels/new-product.md) | `client/src/lib/adminMachineApi.ts:404` |
| createPromotion | POST | /promotions | [discount-new](panels/discount-new.md), [new-product-new](panels/new-product-new.md) | `client/src/lib/adminMachineApi.ts:406` |
| updatePromotion | PATCH | /promotions/${seg(promoId)} | [discount](panels/discount.md), [new-product](panels/new-product.md) | `client/src/lib/adminMachineApi.ts:409` |
| setPromotionPaused | PUT | /promotions/${seg(promoId)}/paused | [discounts](panels/discounts.md), [discount](panels/discount.md), [new-products](panels/new-products.md), [new-product](panels/new-product.md) | `client/src/lib/adminMachineApi.ts:412` |
| deletePromotion | DELETE | /promotions/${seg(promoId)} | [discounts](panels/discounts.md), [discount](panels/discount.md), [new-products](panels/new-products.md), [new-product](panels/new-product.md) | `client/src/lib/adminMachineApi.ts:415` |
| fetchRedeemCodes | GET | /redeem-codes${queryString({ ...filters, page, pageSize })} | [redeem-codes](panels/redeem-codes.md) | `client/src/lib/adminMachineApi.ts:417` |
| fetchRedeemCode | GET | /redeem-codes/${seg(code)} | [redeem-code](panels/redeem-code.md) | `client/src/lib/adminMachineApi.ts:420` |
| createRedeemCode | POST | /redeem-codes | [redeem-code-new](panels/redeem-code-new.md) | `client/src/lib/adminMachineApi.ts:422` |
| updateRedeemCode | PATCH | /redeem-codes/${seg(code)} | [redeem-code](panels/redeem-code.md) | `client/src/lib/adminMachineApi.ts:425` |
| setRedeemCodeDisabled | PUT | /redeem-codes/${seg(code)}/disabled | [redeem-codes](panels/redeem-codes.md), [redeem-code](panels/redeem-code.md) | `client/src/lib/adminMachineApi.ts:428` |
| deleteRedeemCode | DELETE | /redeem-codes/${seg(code)} | [redeem-codes](panels/redeem-codes.md), [redeem-code](panels/redeem-code.md) | `client/src/lib/adminMachineApi.ts:431` |
| fetchRedeemUses | GET | /redeem-codes/${seg(code)}/uses | [redeem-code](panels/redeem-code.md) | `client/src/lib/adminMachineApi.ts:433` |
| fetchInbox | GET | /admin/mail/inbox${suffix} | [admin-inbox](panels/admin-inbox.md) | `client/src/lib/adminMailApi.ts:47` |
| fetchMailMessage | GET | /admin/mail/messages/${encodeURIComponent(String(uid))} | [admin-inbox](panels/admin-inbox.md) | `client/src/lib/adminMailApi.ts:65` |
| previewReply | POST | /admin/mail/preview | [admin-inbox](panels/admin-inbox.md) | `client/src/lib/adminMailApi.ts:82` |
| sendReply | POST | /admin/mail/reply | [admin-inbox](panels/admin-inbox.md) | `client/src/lib/adminMailApi.ts:105` |
| machineOpsConfigured | wrapper/utility | trace body | [machines](panels/machines.md), [ads](panels/ads.md), [reports](panels/reports.md), [machine-detail](panels/machine-detail.md) | `client/src/lib/adminOpsApi.ts:21` |
| fetchAlerts | GET | /alerts${queryString({ state, sn, limit: ALERTS_PAGE, cursor: next })} | [alerts](panels/alerts.md) | `client/src/lib/adminOpsApi.ts:44` |
| acknowledgeAlert | POST | ${machine(sn)}/alerts/${seg(key)}/acknowledge | no extracted call/binding; inspect aliases | `client/src/lib/adminOpsApi.ts:61` |
| resolveAlert | POST | ${machine(sn)}/alerts/${seg(key)}/resolve | no extracted call/binding; inspect aliases | `client/src/lib/adminOpsApi.ts:64` |
| fetchTimeline | GET | ${machine(sn)}/timeline${queryString({ limit: 50, cursor })} | [machines](panels/machines.md), [machine-detail](panels/machine-detail.md) | `client/src/lib/adminOpsApi.ts:66` |
| fetchSettings | GET | ${machine(sn)}/settings | [machines](panels/machines.md), [machine-detail](panels/machine-detail.md) | `client/src/lib/adminOpsApi.ts:69` |
| fetchSnapshots | GET | ${machine(sn)}/settings/snapshots | [machines](panels/machines.md), [machine-detail](panels/machine-detail.md) | `client/src/lib/adminOpsApi.ts:71` |
| fetchSettingsDiff | GET | ${machine(sn)}/settings/diff${queryString({ from, to })} | [machines](panels/machines.md), [machine-detail](panels/machine-detail.md) | `client/src/lib/adminOpsApi.ts:73` |
| fetchSettingsFleet | GET | /settings/fleet${queryString({ key, value })} | [device-settings](panels/device-settings.md) | `client/src/lib/adminOpsApi.ts:76` |
| fetchMachineSync | GET | ${machine(sn)}/sync | [machines](panels/machines.md), [sync](panels/sync.md), [machine-detail](panels/machine-detail.md) | `client/src/lib/adminOpsApi.ts:78` |
| fetchFleetSync | GET | /sync${queryString({ machine: machineText })} | [ads](panels/ads.md), [sync](panels/sync.md) | `client/src/lib/adminOpsApi.ts:80` |
| fetchGameStats | GET | /games${queryString({ period: filters.period, from: filters.from, to: filters.to, machine: filters.machine, game: filters.game, partnerId: filters.partnerId, franchiseId: filters.franchiseId, })} | [reports](panels/reports.md) | `client/src/lib/adminOpsApi.ts:82` |
| machineOwnerQueryKey | wrapper/utility | trace body | no extracted call/binding; inspect aliases | `client/src/lib/adminOwnershipApi.ts:37` |
| franchiseNetworkQueryKey | wrapper/utility | trace body | no extracted call/binding; inspect aliases | `client/src/lib/adminOwnershipApi.ts:38` |
| fetchMachineOwner | GET | /admin/machines/${seg(sn)}/owner | [machines](panels/machines.md), [machine-detail](panels/machine-detail.md), [admin-partners-partner-id](panels/admin-partners-partner-id.md) | `client/src/lib/adminOwnershipApi.ts:40` |
| moveMachine | PUT | /admin/machines/${seg(sn)}/owner | [machines](panels/machines.md), [machine-detail](panels/machine-detail.md), [admin-partners-partner-id](panels/admin-partners-partner-id.md) | `client/src/lib/adminOwnershipApi.ts:42` |
| setGymFranchise | PUT | /admin/gyms/${seg(gymId)}/franchise | [admin-gyms-gym-id](panels/admin-gyms-gym-id.md) | `client/src/lib/adminOwnershipApi.ts:44` |
| fetchFranchiseNetwork | GET | /admin/franchises/${seg(franchiseId)}/network | [machines](panels/machines.md), [machine-detail](panels/machine-detail.md), [admin-franchises-franchise-id](panels/admin-franchises-franchise-id.md), [admin-gyms-gym-id](panels/admin-gyms-gym-id.md), [admin-partners-partner-id](panels/admin-partners-partner-id.md) | `client/src/lib/adminOwnershipApi.ts:47` |
| fetchActiveFranchises | wrapper/utility | trace body | [machines](panels/machines.md), [machine-detail](panels/machine-detail.md), [admin-gyms-gym-id](panels/admin-gyms-gym-id.md), [admin-partners-partner-id](panels/admin-partners-partner-id.md) | `client/src/lib/adminOwnershipApi.ts:113` |
| fetchPlacementTargets | wrapper/utility | trace body | [machines](panels/machines.md), [machine-detail](panels/machine-detail.md), [admin-partners-partner-id](panels/admin-partners-partner-id.md) | `client/src/lib/adminOwnershipApi.ts:124` |
| fetchOwnerChoices | wrapper/utility | trace body | [machines](panels/machines.md), [customer](panels/customer.md), [operators](panels/operators.md), [machine-orders](panels/machine-orders.md), [machine-order](panels/machine-order.md), [reports](panels/reports.md), [machine-detail](panels/machine-detail.md), [admin-franchises-franchise-id](panels/admin-franchises-franchise-id.md), [admin-gyms-gym-id](panels/admin-gyms-gym-id.md) | `client/src/lib/adminOwnershipApi.ts:133` |
| fetchReleases | GET | /apps/releases | [machines](panels/machines.md), [apps](panels/apps.md), [machine-detail](panels/machine-detail.md) | `client/src/lib/appsApi.ts:16` |
| createRelease | POST | /apps/releases | [apps](panels/apps.md) | `client/src/lib/appsApi.ts:18` |
| renameRelease | PATCH | /apps/releases/${versionCode} | [apps](panels/apps.md) | `client/src/lib/appsApi.ts:20` |
| deleteRelease | DELETE | /apps/releases/${versionCode} | [apps](panels/apps.md) | `client/src/lib/appsApi.ts:23` |
| fetchOffers | GET | /apps/offers${queryString({ state })} | [apps](panels/apps.md) | `client/src/lib/appsApi.ts:26` |
| requestOffer | POST | /apps/offers | [apps](panels/apps.md) | `client/src/lib/appsApi.ts:29` |
| approveOffer | POST | /apps/offers/${seg(id)}/approve | no extracted call/binding; inspect aliases | `client/src/lib/appsApi.ts:31` |
| rejectOffer | POST | /apps/offers/${seg(id)}/reject | no extracted call/binding; inspect aliases | `client/src/lib/appsApi.ts:33` |
| stopOffer | POST | /apps/offers/${seg(id)}/stop | no extracted call/binding; inspect aliases | `client/src/lib/appsApi.ts:35` |
| fetchAudit | GET | /apps/audit${queryString({ cursor })} | [apps](panels/apps.md) | `client/src/lib/appsApi.ts:37` |
| uploadApk | POST, POST | /uploads; /uploads/${seg(started.data.uploadId)}/complete | [apps](panels/apps.md) | `client/src/lib/appsApi.ts:59` |
| fetchFranchisePortalSnapshot | GET | /franchise/portal | no extracted call/binding; inspect aliases | `client/src/lib/franchisePortalApi.ts:56` |
| payoutAccountErrorMessage | wrapper/utility | trace body | [account](panels/account.md), [admin-partners-partner-id-view-portal](panels/admin-partners-partner-id-view-portal.md), [partner-dashboard](panels/partner-dashboard.md) | `client/src/lib/gymPayoutAccountApi.ts:78` |
| fetchPayoutAccount | GET | trace body | no extracted call/binding; inspect aliases | `client/src/lib/gymPayoutAccountApi.ts:84` |
| savePayoutAccount | PUT | trace body | no extracted call/binding; inspect aliases | `client/src/lib/gymPayoutAccountApi.ts:97` |
| removePayoutAccount | DELETE | trace body | no extracted call/binding; inspect aliases | `client/src/lib/gymPayoutAccountApi.ts:119` |
| fetchGymPortalSnapshot | GET | /partner/portal | no extracted call/binding; inspect aliases | `client/src/lib/gymPortalApi.ts:60` |
| fetchItems | GET | ${base}/items | [inventory](panels/inventory.md), [inventory-history](panels/inventory-history.md), [inventory-items](panels/inventory-items.md) | `client/src/lib/inventoryApi.ts:27` |
| createItem | POST | ${base}/items | [inventory-items](panels/inventory-items.md) | `client/src/lib/inventoryApi.ts:29` |
| updateItem | PATCH | ${base}/items/${seg(itemId)} | [inventory-items](panels/inventory-items.md) | `client/src/lib/inventoryApi.ts:31` |
| fetchWarehouses | GET | ${base}/warehouses | [assets](panels/assets.md), [inventory](panels/inventory.md), [inventory-warehouses](panels/inventory-warehouses.md) | `client/src/lib/inventoryApi.ts:34` |
| createWarehouse | POST | ${base}/warehouses | [inventory-warehouses](panels/inventory-warehouses.md) | `client/src/lib/inventoryApi.ts:36` |
| updateWarehouse | PATCH | ${base}/warehouses/${seg(warehouseId)} | [inventory-warehouses](panels/inventory-warehouses.md) | `client/src/lib/inventoryApi.ts:38` |
| fetchHomes | GET | ${base}/homes | [inventory-warehouses](panels/inventory-warehouses.md) | `client/src/lib/inventoryApi.ts:41` |
| setHomeWarehouse | PUT | /machines/${seg(sn)}/home-warehouse | [inventory-warehouses](panels/inventory-warehouses.md) | `client/src/lib/inventoryApi.ts:43` |
| fetchStockBalances | GET | ${base}/stock${queryString({ warehouseId })} | [inventory](panels/inventory.md) | `client/src/lib/inventoryApi.ts:46` |
| fetchExpiringBatches | GET | ${base}/batches${queryString({ expiringWithinDays: withinDays })} | [inventory](panels/inventory.md) | `client/src/lib/inventoryApi.ts:48` |
| receiveStock | POST | ${base}/receipts | [inventory](panels/inventory.md) | `client/src/lib/inventoryApi.ts:51` |
| writeOffStock | POST | ${base}/write-offs | [inventory](panels/inventory.md) | `client/src/lib/inventoryApi.ts:53` |
| countStock | POST | ${base}/counts | [inventory](panels/inventory.md) | `client/src/lib/inventoryApi.ts:55` |
| fetchMovements | GET | ${base}/movements${queryString({ ...filters, cursor })} | [inventory-history](panels/inventory-history.md) | `client/src/lib/inventoryApi.ts:57` |
| fetchCostReport | GET | ${base}/costs${queryString({ month })} | [inventory-costs](panels/inventory-costs.md) | `client/src/lib/inventoryApi.ts:60` |
| fetchAssets | GET | /assets | [assets](panels/assets.md) | `client/src/lib/inventoryApi.ts:62` |
| createAsset | POST | /assets | [assets](panels/assets.md) | `client/src/lib/inventoryApi.ts:64` |
| updateAsset | PATCH | /assets/${seg(assetId)} | [assets](panels/assets.md) | `client/src/lib/inventoryApi.ts:66` |
| machineIotConfigured | wrapper/utility | trace body | [machines](panels/machines.md), [machine-detail](panels/machine-detail.md), [machine-files](panels/machine-files.md) | `client/src/lib/machineIotApi.ts:16` |
| enrolMqtt | POST | ${machine(sn)}/mqtt/enrol | [machines](panels/machines.md), [machine-detail](panels/machine-detail.md) | `client/src/lib/machineIotApi.ts:34` |
| revokeMqtt | POST | ${machine(sn)}/mqtt/revoke | [machines](panels/machines.md), [machine-detail](panels/machine-detail.md) | `client/src/lib/machineIotApi.ts:36` |
| sendCommand | POST | ${machine(sn)}/commands | [machines](panels/machines.md), [machine-detail](panels/machine-detail.md) | `client/src/lib/machineIotApi.ts:38` |
| fetchRecentCommands | GET | ${machine(sn)}/commands?limit=10 | [machines](panels/machines.md), [machine-detail](panels/machine-detail.md) | `client/src/lib/machineIotApi.ts:41` |
| fetchCommand | GET | ${machine(sn)}/commands/${encodeURIComponent(id)} | [machines](panels/machines.md), [machine-detail](panels/machine-detail.md) | `client/src/lib/machineIotApi.ts:43` |
| cancelCommand | DELETE | ${machine(sn)}/commands/${encodeURIComponent(id)} | [machines](panels/machines.md), [machine-detail](panels/machine-detail.md) | `client/src/lib/machineIotApi.ts:46` |
| openSession | POST | ${machine(sn)}/session | [machines](panels/machines.md), [machine-detail](panels/machine-detail.md) | `client/src/lib/machineIotApi.ts:49` |
| endSession | DELETE | ${machine(sn)}/session | [machines](panels/machines.md), [machine-detail](panels/machine-detail.md) | `client/src/lib/machineIotApi.ts:51` |
| fetchLive | GET | ${machine(sn)}/live | [machines](panels/machines.md), [machine-detail](panels/machine-detail.md) | `client/src/lib/machineIotApi.ts:53` |
| fetchOperators | GET | trace body | [operators](panels/operators.md) | `client/src/lib/operatorsApi.ts:40` |
| fetchSuggestedOperatorId | GET | ${base(as)}/suggested-id${query} | [operators](panels/operators.md) | `client/src/lib/operatorsApi.ts:45` |
| createOperator | POST | trace body | [operators](panels/operators.md) | `client/src/lib/operatorsApi.ts:51` |
| updateOperator | PATCH | trace body | [operators](panels/operators.md) | `client/src/lib/operatorsApi.ts:53` |
| setOperatorPassword | PUT | ${one(as, operatorId)}/password | [operators](panels/operators.md) | `client/src/lib/operatorsApi.ts:56` |
| setOperatorDisabled | PUT | ${one(as, operatorId)}/disabled | [operators](panels/operators.md) | `client/src/lib/operatorsApi.ts:59` |
| partnerQueryKey | wrapper/utility | trace body | no extracted call/binding; inspect aliases | `client/src/lib/partnersApi.ts:33` |
| fetchPartners | GET | /admin/partners${query({ type: filters.type, q: filters.q?.trim(), status: filters.status, cursor: filters.cursor, pageSize: filters.pageSize })} | [admin-partners](panels/admin-partners.md) | `client/src/lib/partnersApi.ts:42` |
| fetchPartner | GET | /admin/partners/${seg(partnerId)} | [admin-partners-partner-id](panels/admin-partners-partner-id.md), [admin-partners-partner-id-view-portal](panels/admin-partners-partner-id-view-portal.md) | `client/src/lib/partnersApi.ts:45` |
| createPartner | POST | /admin/partners | [admin-partners-new](panels/admin-partners-new.md) | `client/src/lib/partnersApi.ts:47` |
| updatePartner | PATCH | /admin/partners/${seg(partnerId)} | [admin-partners-partner-id](panels/admin-partners-partner-id.md) | `client/src/lib/partnersApi.ts:49` |
| resendPartnerInvite | POST | /admin/partners/${seg(partnerId)}/invite | [admin-partners-partner-id](panels/admin-partners-partner-id.md) | `client/src/lib/partnersApi.ts:52` |
| setPartnerDisabled | PUT | /admin/partners/${seg(partnerId)}/disabled | [admin-partners-partner-id](panels/admin-partners-partner-id.md) | `client/src/lib/partnersApi.ts:54` |
| setPartnerFeatures | PUT | /admin/partners/${seg(partnerId)}/features | [admin-partners-partner-id](panels/admin-partners-partner-id.md) | `client/src/lib/partnersApi.ts:57` |
| setPartnerMaterialSet | PUT | /admin/partners/${seg(partnerId)}/material-set | [admin-partners-partner-id](panels/admin-partners-partner-id.md) | `client/src/lib/partnersApi.ts:60` |
| fetchPartnerMachines | GET | /admin/partners/${seg(partnerId)}/machines | [admin-partners-partner-id](panels/admin-partners-partner-id.md) | `client/src/lib/partnersApi.ts:63` |
| fetchPartnerFeatureCatalog | GET | /admin/partner-features | [admin-partners-partner-id](panels/admin-partners-partner-id.md) | `client/src/lib/partnersApi.ts:65` |
| shopAdminConfigured | wrapper/utility | trace body | [customers](panels/customers.md), [customer](panels/customer.md), [redeem-codes](panels/redeem-codes.md), [shop-orders](panels/shop-orders.md), [shop-order](panels/shop-order.md) | `client/src/lib/shopAdminApi.ts:15` |
| fetchShopOrders | GET | /orders${queryString({ ...filters, cursor })} | [shop-orders](panels/shop-orders.md) | `client/src/lib/shopAdminApi.ts:33` |
| fetchShopOrder | GET | /orders/${seg(id)} | [shop-order](panels/shop-order.md) | `client/src/lib/shopAdminApi.ts:36` |
| refundShopOrder | POST | /orders/${seg(id)}/refund | [shop-order](panels/shop-order.md) | `client/src/lib/shopAdminApi.ts:38` |
| retryShopRefund | POST | /orders/${seg(id)}/retry-refund | [shop-order](panels/shop-order.md) | `client/src/lib/shopAdminApi.ts:41` |
| reissueShopOrder | POST | /orders/${seg(id)}/reissue | [shop-order](panels/shop-order.md) | `client/src/lib/shopAdminApi.ts:45` |
| fetchShopCustomers | GET | /customers${queryString({ cursor })} | [customers](panels/customers.md) | `client/src/lib/shopAdminApi.ts:48` |
| searchShopCustomers | POST | /customers/search | [customers](panels/customers.md) | `client/src/lib/shopAdminApi.ts:50` |
| fetchShopCustomer | GET | /customers/${seg(id)}${queryString({ ledgerCursor })} | [customer](panels/customer.md), [shop-orders](panels/shop-orders.md), [shop-order](panels/shop-order.md) | `client/src/lib/shopAdminApi.ts:53` |
| refundCustomerBalance | POST | /customers/${seg(customerId)}/balance/refund | [customer](panels/customer.md) | `client/src/lib/shopAdminApi.ts:56` |
| resolveShopPayout | POST | /payouts/${seg(payoutId)}/resolve | [customer](panels/customer.md) | `client/src/lib/shopAdminApi.ts:61` |
<!-- /dashboard-workflow-audit:generated -->
