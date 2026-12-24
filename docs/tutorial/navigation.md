# Navigation graph

## Role-aware graph

Resolve console links through `ConsoleLink` and `consoleHref`, not by adding
`/machines` to every admin path. Admin list is `/admin/machines`; details are
`/admin/:sn`, orders `/admin/orders`, Reports `/admin/statistics`.
Other roles append the same suffix to their console base
(`client/src/pages/admin/machines/consolePaths.ts:23`;
`client/src/pages/admin/machines/ConsoleLink.tsx:14`).
Wrong-prefix routes redirect to the actual role
(`machines/ConsolePage.tsx:82`).

The appendix lists all extracted link/router expressions. It deliberately
retains parameter/query/anchor expressions so unknown dynamic targets are not
reported as broken links. The reviewed graph below resolves the main paths.
Each edge costs one activation; tabs/anchors are graph nodes but not page changes.

| From | To | Condition | Evidence |
| --- | --- | --- | --- |
| Console sidebar | Every Fleet/Sales/Inventory/Menu/On screen page in appendix | Matching `/me` grant; shop/ops configuration where marked | `machines/MachinesShell.tsx:75`, `:147` |
| Admin Business sidebar | Overview, Partners, Inbox, Enquiries, Documents | Admin role; omitted during view-as | `machines/MachinesShell.tsx:53`, `:147` |
| Franchise sidebar | Overview, Your record | Franchise role; omitted during view-as | `machines/MachinesShell.tsx:64` |
| Partner console account menu | Account | Partner and not view-as | `machines/MachinesShell.tsx:400` |
| Machines | Machine detail (row), Add machine, Unregistered machines, Machine orders metric | Individual permissions/visible actions; filters kept in URL | `AdminMachines.tsx:232`, `:307`, `:582`, `:746` |
| Machines, non-admin with one machine | Inline workspace tabs, no detail route change | Exactly one visible machine | `AdminMachines.tsx:231`; `machines/MachineWorkspace.tsx:82` |
| Machine detail | Settings/Owner/Drinks/Stock/Voices/PINs/Remote/Timeline/Device tabs | Tab-specific grants/config; `?tab=` replaced in place; unsaved edits ask first | `AdminMachineDetail.tsx` |
| Machine detail | Machine logs filtered by SN; Files | Corresponding log/file view grants | `AdminMachineDetail.tsx:165`, `:174` |
| Machine detail header | Orders and Reports (Order totals) filtered by machine | `orders.view` / `stats.view` | `AdminMachineDetail.tsx:160`; `machines/ActivityLinks.tsx` |
| Drink edit header | Orders filtered by drink name; Sales report for the drink | `orders.view` / `stats.view` | `AdminMachineGoodEdit.tsx:58` |
| Ad detail header | Ads report for the ad | `stats.view` | `AdminMachineAdDetail.tsx:89` |
| Machine Drinks | Drink edit; Feedback through rating | `goodsLibrary.edit` for the name link; rating visibility | `machines/MachineGoodsTab.tsx:349`; `machines/RatingLink.tsx` |
| Drinks | New drink, Drink edit; return from create to Drinks | Library edit for create; filters and page kept in URL | `AdminMachineGoods.tsx:73`, `:222`; `AdminMachineGoodNew.tsx:38` |
| Machine orders | Order detail; machine, drink, redeem code; admin partner/franchise detail | Orders view; each link needs its own view grant, else text; owner links admin-only | `AdminMachineOrders.tsx:260`, `:272`, `:283`; `machines/entityLinks.tsx:9` |
| Machine order detail | Machine orders; machine, drink, redeem code; admin owner details | Per-target view grant; the Machine orders crumb drops list filters (browser Back keeps them, **inferred**) | `AdminMachineOrderDetail.tsx:92`, `:112`, `:138`, `:152` |
| Reports | Order totals / Sales / Ads / Games tabs | Stats grant; Games admin/partner + ops; tab and filters kept in URL | `AdminMachineStatistics.tsx:150`, `:203`, `:290` |
| Reports rows | Machine, drink or ad detail | Target view grant and existing record | `AdminMachineStatistics.tsx:407`, `:447`, `:507` |
| Ads | Ad detail / Where shown anchor; Add dialog auto-routes to detail | `ads.view`; Add/Delete need `ads.edit` | `AdminMachineAds.tsx:110`, `:195`, `:248` |
| Ad detail | Ads; schedule controls | `ads.view`; read-only without `ads.edit` | `AdminMachineAdDetail.tsx:115` |
| Ads Live panel | Machine detail | DataSync grant and ops config | `machines/AdsLivePanel.tsx:66` |
| Redeem code, website order/customer, drink costs, assets | Related machine, order, code or website order | Per-target view grant, else text | `machines/entityLinks.tsx:9`; `AdminMachineRedeemCodeDetail.tsx:242`; `AdminShopOrderDetail.tsx:183` |
| Inventory Stock/Items/Warehouses/History | Each other | Inventory view | `machines/inventoryBits.tsx:7`, `:16` |
| Discounts / New badges | Kind-specific New / Detail pages | Kind-specific view/edit checks | `AdminMachinePromotions.tsx:133`, `:197` |
| Redeem codes | New code / Code detail / usage anchor / website order | Relevant code and website permissions | `AdminMachineRedeemCodes.tsx:125`, `:185`, `:220`, `:286` |
| Partners | Add partner / Partner detail; franchise applications (`link-franchise-enquiries`) | Admin session | `AdminPartners.tsx:92`; inventories |
| Business overview | Gym list, gym detail, invite gym | Admin; Gyms is not a sidebar item | `AdminHome.tsx:158`, `:207`, `:279` |
| Franchise detail | Its application under Enquiries | Admin | `AdminFranchiseDetail.tsx:519` |
| Enquiries | Invite / Add partner / Its franchise | Admin; depends on enquiry kind and state | `AdminLeads.tsx:588`, `:605`, `:632` |
| Partner detail | Profile/Machines/other type-specific tabs; view-as console/portal | Admin; tab depends on partner type; unsaved edits ask first | `AdminPartnerDetail.tsx:49`, `:101` |
| Partner Machines | Assign dialog / Machine detail / removal confirmation | Partner status; gym one-machine cap | `partners/PartnerMachinesTab.tsx:66`, `:105`, `:129` |
| Partner portal | Figures / Your account / machine console | Onboarding type; machine installed for link | `client/src/pages/gym/GymDashboard.tsx:394`, `:411` |
| Partner portal prompt | Your account plus open payout form | Missing account, settled lookup, not view-as | `client/src/pages/gym/GymDashboard.tsx:360`, `:396` |
| Franchise overview | Reports / Machines; Your record via sidebar | Active/feed availability | `client/src/pages/franchise/FranchiseDashboard.tsx:323`, `:370` |
| Legacy franchise sales page | Franchise overview redirect | Always | `app/franchise/dashboard/sales/page.tsx:4` |

Paths abbreviated above are under `client/src/pages/admin/`.
Do not assume the sidebar widget ID equals route ID: Reports is
`machines-tab-statistics`, Drink costs is `machines-tab-costs`, and Website
orders is `machines-tab-shopOrders`.

```mermaid
flowchart LR
  S["Role-filtered sidebar"] --> M["Machines"]
  S --> G["Drinks"]
  S --> O["Machine orders"]
  S --> R["Reports"]
  S --> A["Ads"]
  S --> I["Inventory"]
  S --> P["Admin: Partners"]
  M --> D["Machine detail and tabs"]
  D --> F["Files / logs"]
  G --> N["New / edit drink"]
  O --> OD["Order detail"]
  A --> AD["Ad detail / Where shown"]
  A --> L["Live panel"]
  L --> D
  I --> II["Items / Warehouses / History"]
  P --> PD["Partner detail"]
  PD --> D
  PD --> V["Read-only view-as"]
  R --> RT["Report tabs"]
  RT --> D
  RT --> N
  RT --> AD
  D --> O
  D --> R
  N --> O
  N --> R
  AD --> R
  OD --> D
  OD --> N
```

## Distance from sidebar

Source-derived shortest known paths, **inferred**, conditional on role grants,
existing records and configured services. Sidebar selection counts one.
Dialog opening/typing does not add a page; it can add workflow activations.

| Destination family | Known distance | Example path / evidence |
| --- | --- | --- |
| Sidebar-listed panels | 1 | Explicit GROUPS/PORTAL_GROUPS entries (`MachinesShell.tsx:53`, `:75`) |
| Machine detail / machine new / unregistered | 2 | Machines -> action/row (`AdminMachines.tsx:197`, `:543`, `:780`) |
| Machine tabs / files | 3 | Machines -> machine -> tab/files (`AdminMachineDetail.tsx:160`, `:187`) |
| Drink/ad/order/redeem/promotion new or detail | 2 | Corresponding sidebar list -> link (edges above) |
| Report tabs | 2 | Reports -> tab (`AdminMachineStatistics.tsx:253`) |
| Inventory Items/Warehouses/History | 2 | Stock -> InventoryTabs (`machines/inventoryBits.tsx:7`) |
| Admin partner detail/new | 2 | Partners -> detail/new |
| Partner detail tabs / view-as links | 3 | Partners -> detail -> tab/view-as (`AdminPartnerDetail.tsx`) |
| Gym list / franchise applications (not sidebar items) | 2 | Overview -> all gyms; Partners -> franchise enquiries (`AdminHome.tsx:207`; `AdminPartners.tsx:92`) |
| Franchise record | 1 | Dedicated sidebar entry |
| Partner console Account | Not a sidebar edge; 2 from an idle console via account menu | Account menu -> Account (`MachinesShell.tsx:400`) |
| Partner Figures/Your account | Portal tab model, not sidebar distances | `GymDashboard.tsx:405` |

**More than three:** no source-established routed page in the reviewed paths
requires more than three activations from a visible sidebar. This does not
claim a complete role-specific BFS of unresolved callback/parameter edges.
Multi-panel tasks require many more activations (see workflows).
Blocked pages are not assigned a finite distance.

## Orphans, dead ends and alternative ways

| Type | Page/task | Result and evidence |
| --- | --- | --- |
| Intentional non-sidebar destination | Console Account | Linked from partner account menu; admin/franchise/operator get NoAccess. Not an orphan (`MachinesShell.tsx:400`; `AdminAccount.tsx:23`) |
| Intentional legacy alias | Franchise sales | Redirects to overview; not a separate panel/orphan (`app/franchise/dashboard/sales/page.tsx:4`) |
| Context loss | Machine order -> Machine orders crumb | Crumb goes to unfiltered `/orders` (`AdminMachineOrderDetail.tsx:92`) |
| Missing shortcut | Single-machine non-admin workspace | No Orders/Report header links; use the sidebar (`machines/MachineWorkspace.tsx`) |
| Picker round trip | Machine Add drinks | No New drink link inside picker; must leave to library and return (`machines/MachineGoodsTab.tsx:504`) |
| Alternative way | Change ownership/placement | Partner Machines assignment/removal and machine Owner editor use `moveMachine` (`partners/PartnerMachinesTab.tsx:45`; `adminOwnershipApi.ts:42`) |
| Alternative way | Edit drink | Library, machine Drinks tab, order and Sales report links (`machines/MachineGoodsTab.tsx:349`; `AdminMachineOrderDetail.tsx:138`; `AdminMachineStatistics.tsx:447`) |
| Alternative way | Payout account | Partner Your account and console Account share PayoutAccountCard (`GymDashboard.tsx:481`; `AdminAccount.tsx:38`) |
| Alternative way | Ad Where shown | Name/Edit (View without `ads.edit`) opens detail; Where shown opens same detail anchored; create auto-routes there (`AdminMachineAds.tsx:190`, `:195`, `:248`) |
| Alternative way | Reach Reports | Sidebar, franchise sales metric, and filtered Report links on machine, drink and ad pages; filters survive reload and Back (`machines/ActivityLinks.tsx`; `AdminMachineStatistics.tsx:203`) |

No definite orphan or missing route was established by the read source.
Unresolved dynamic expressions in the appendix remain explicitly unresolved;
an extractor miss is not a dead link. Global list-all and chosen-machine
listing act on different scopes and must not be presented as identical tasks.

<!-- dashboard-workflow-audit:generated -->
## Sidebar edges

| Sidebar destination | Suffix/href | Gate | Evidence |
| --- | --- | --- | --- |
| Overview | /admin | role-specific portal group | `client/src/pages/admin/machines/MachinesShell.tsx:57` |
| Partners | /admin/partners | role-specific portal group | `client/src/pages/admin/machines/MachinesShell.tsx:58` |
| Inbox | /admin/inbox | role-specific portal group | `client/src/pages/admin/machines/MachinesShell.tsx:59` |
| Enquiries | /admin/leads | role-specific portal group | `client/src/pages/admin/machines/MachinesShell.tsx:60` |
| Documents | /admin/documents | role-specific portal group | `client/src/pages/admin/machines/MachinesShell.tsx:61` |
| Overview | /franchise/dashboard | role-specific portal group | `client/src/pages/admin/machines/MachinesShell.tsx:67` |
| Your record | /franchise/dashboard/record | role-specific portal group | `client/src/pages/admin/machines/MachinesShell.tsx:68` |
| Machines | / | "machines.list.view" | `client/src/pages/admin/machines/MachinesShell.tsx:79` |
| Reports | /statistics | "stats.view" | `client/src/pages/admin/machines/MachinesShell.tsx:80` |
| Machine logs | /logs | ["logs.equipment.view", "logs.operations.view"] | `client/src/pages/admin/machines/MachinesShell.tsx:81` |
| Alerts | /alerts | "alerts.view"; machineOps configured | `client/src/pages/admin/machines/MachinesShell.tsx:82` |
| Live on machines | /sync | "dataSync.view"; machineOps configured | `client/src/pages/admin/machines/MachinesShell.tsx:83` |
| Machine settings | /device-settings | "deviceSettings.view"; machineOps configured | `client/src/pages/admin/machines/MachinesShell.tsx:84` |
| Operators | /operators | "operators.view" | `client/src/pages/admin/machines/MachinesShell.tsx:85` |
| App updates | /apps | "apps.view" | `client/src/pages/admin/machines/MachinesShell.tsx:86` |
| Machine orders | /orders | "orders.view" | `client/src/pages/admin/machines/MachinesShell.tsx:92` |
| Website orders | /shop-orders | "shopOrders.view"; shopAdmin configured | `client/src/pages/admin/machines/MachinesShell.tsx:93` |
| Website customers | /customers | "customers.view"; shopAdmin configured | `client/src/pages/admin/machines/MachinesShell.tsx:94` |
| Redeem codes | /redeem-codes | "redeemCodes.view" | `client/src/pages/admin/machines/MachinesShell.tsx:95` |
| Customer feedback | /feedback | "feedback.view" | `client/src/pages/admin/machines/MachinesShell.tsx:96` |
| Stock | /inventory | "inventory.view" | `client/src/pages/admin/machines/MachinesShell.tsx:102` |
| Drink costs | /inventory/costs | "inventory.view" | `client/src/pages/admin/machines/MachinesShell.tsx:103` |
| Machine assets | /assets | "assets.view" | `client/src/pages/admin/machines/MachinesShell.tsx:104` |
| Drinks | /goods | "goodsLibrary.view" | `client/src/pages/admin/machines/MachinesShell.tsx:110` |
| Ingredients | /materials | "materials.view" | `client/src/pages/admin/machines/MachinesShell.tsx:111` |
| Discounts | /discounts | "discounts.view" | `client/src/pages/admin/machines/MachinesShell.tsx:112` |
| New badges | /new-products | "newProducts.view" | `client/src/pages/admin/machines/MachinesShell.tsx:113` |
| Ads | /ads | "ads.view" | `client/src/pages/admin/machines/MachinesShell.tsx:119` |
| Voice prompts | /voices | "voiceDefaults.view" | `client/src/pages/admin/machines/MachinesShell.tsx:120` |
| QR and logo | /qr | "qr.view" | `client/src/pages/admin/machines/MachinesShell.tsx:121` |

## Panel edges

Expression edges are unresolved until read. Do not infer orphan status or shortest path from this appendix alone.

| From | Kind | To expression | Evidence |
| --- | --- | --- | --- |
| machines | ConsoleLink | /new | `client/src/pages/admin/AdminMachines.tsx:232` |
| machines | ConsoleLink | /orders | `client/src/pages/admin/AdminMachines.tsx:306` |
| machines | ConsoleLink | /unregistered | `client/src/pages/admin/AdminMachines.tsx:582` |
| machines | router.push | toConsole(href) | `client/src/pages/admin/AdminMachines.tsx:821` |
| machines | ConsoleLink | {href} | `client/src/pages/admin/AdminMachines.tsx:826` |
| machines | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| machines | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| machines | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| machines | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| machines | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| machines | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| machines | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| machines | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| machines | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| machines | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| machines | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| machines | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| machines | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| machines | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| machines | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| machines | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| machines | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| machines | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| machines | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| machines | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| machines | ConsoleLink | / | `client/src/pages/admin/AdminMachineDetail.tsx:126` |
| machines | ConsoleLink | {`/logs?sn=${encodeURIComponent(sn)}`} | `client/src/pages/admin/AdminMachineDetail.tsx:162` |
| machines | ConsoleLink | {`/${encodeURIComponent(sn)}/files`} | `client/src/pages/admin/AdminMachineDetail.tsx:171` |
| machines | router.replace | `${pathname}?tab=${entry.id}` | `client/src/pages/admin/AdminMachineDetail.tsx:204` |
| machines | GatedLink | {`/orders?${new URLSearchParams(orders)}`} | `client/src/pages/admin/machines/ActivityLinks.tsx:16` |
| machines | GatedLink | {`/statistics?${new URLSearchParams(report)}`} | `client/src/pages/admin/machines/ActivityLinks.tsx:21` |
| machines | ConsoleLink | {href} | `client/src/pages/admin/machines/entityLinks.tsx:24` |
| machines | GatedLink | {machinePath(sn)} | `client/src/pages/admin/machines/entityLinks.tsx:38` |
| machines | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| machines | ConsoleLink | {`/goods/${encodeURIComponent(good.goodsId)}`} | `client/src/pages/admin/machines/MachineGoodsTab.tsx:346` |
| machines | ConsoleLink | {`/feedback?${query}`} | `client/src/pages/admin/machines/RatingLink.tsx:15` |
| machines | ConsoleLink | /voices | `client/src/pages/admin/machines/MachineVoicesTab.tsx:100` |
| machines | Link | {`/admin/partners/${encodeURIComponent(partnerId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:49` |
| machines | Link | {`/admin/franchises/${encodeURIComponent(franchiseId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:58` |
| machine-new | ConsoleLink | / | `client/src/pages/admin/AdminMachineNew.tsx:57` |
| machine-new | router.push | consoleHref(session.role) | `client/src/pages/admin/AdminMachineNew.tsx:81` |
| machine-new | consoleHref | session.role | `client/src/pages/admin/AdminMachineNew.tsx:81` |
| machine-new | router.push | consoleHref(session.role, `/${encodeURIComponent(result.data.machine.sn)}?tab=settings`) | `client/src/pages/admin/AdminMachineNew.tsx:85` |
| machine-new | consoleHref | session.role, `/${encodeURIComponent(result.data.machine.sn)}?tab=settings` | `client/src/pages/admin/AdminMachineNew.tsx:86` |
| machine-new | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| machine-new | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| machine-new | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| machine-new | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| machine-new | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| machine-new | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| machine-new | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| machine-new | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| machine-new | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| machine-new | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| machine-new | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| machine-new | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| machine-new | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| machine-new | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| machine-new | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| machine-new | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| machine-new | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| machine-new | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| machine-new | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| machine-new | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| machine-new | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| account | Link | {consoleHref("partner")} | `client/src/pages/gym/portalCards.tsx:68` |
| account | consoleHref | "partner" | `client/src/pages/gym/portalCards.tsx:69` |
| account | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| account | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| account | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| account | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| account | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| account | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| account | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| account | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| account | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| account | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| account | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| account | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| account | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| account | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| account | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| account | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| account | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| account | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| account | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| account | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| account | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| alerts | ConsoleLink | {`/${encodeURIComponent(alert.sn)}`} | `client/src/pages/admin/AdminMachineAlerts.tsx:166` |
| alerts | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| alerts | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| alerts | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| alerts | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| alerts | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| alerts | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| alerts | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| alerts | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| alerts | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| alerts | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| alerts | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| alerts | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| alerts | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| alerts | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| alerts | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| alerts | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| alerts | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| alerts | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| alerts | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| alerts | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| alerts | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| apps | ConsoleLink | {`/${encodeURIComponent(row.sn)}`} | `client/src/pages/admin/AdminMachineApps.tsx:534` |
| apps | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| apps | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| apps | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| apps | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| apps | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| apps | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| apps | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| apps | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| apps | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| apps | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| apps | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| apps | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| apps | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| apps | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| apps | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| apps | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| apps | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| apps | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| apps | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| apps | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| apps | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| apps | ConsoleLink | {href} | `client/src/pages/admin/machines/entityLinks.tsx:24` |
| apps | GatedLink | {machinePath(sn)} | `client/src/pages/admin/machines/entityLinks.tsx:38` |
| ads | ConsoleLink | {`/ads/${encodeURIComponent(ad.adId)}`} | `client/src/pages/admin/AdminMachineAds.tsx:177` |
| ads | ConsoleLink | {`/ads/${encodeURIComponent(ad.adId)}`} | `client/src/pages/admin/AdminMachineAds.tsx:193` |
| ads | ConsoleLink | {`/ads/${encodeURIComponent(ad.adId)}#where-shown`} | `client/src/pages/admin/AdminMachineAds.tsx:200` |
| ads | router.push | consoleHref(session.role, `/ads/${encodeURIComponent(ad.adId)}#where-shown`) | `client/src/pages/admin/AdminMachineAds.tsx:256` |
| ads | consoleHref | session.role, `/ads/${encodeURIComponent(ad.adId)}#where-shown` | `client/src/pages/admin/AdminMachineAds.tsx:256` |
| ads | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| ads | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| ads | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| ads | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| ads | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| ads | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| ads | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| ads | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| ads | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| ads | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| ads | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| ads | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| ads | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| ads | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| ads | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| ads | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| ads | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| ads | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| ads | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| ads | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| ads | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| ads | ConsoleLink | {`/${encodeURIComponent(m.sn)}`} | `client/src/pages/admin/machines/AdsLivePanel.tsx:66` |
| ad-detail | ConsoleLink | {listHref} | `client/src/pages/admin/AdminMachineAdDetail.tsx:93` |
| ad-detail | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| ad-detail | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| ad-detail | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| ad-detail | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| ad-detail | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| ad-detail | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| ad-detail | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| ad-detail | GatedLink | {`/orders?${new URLSearchParams(orders)}`} | `client/src/pages/admin/machines/ActivityLinks.tsx:16` |
| ad-detail | GatedLink | {`/statistics?${new URLSearchParams(report)}`} | `client/src/pages/admin/machines/ActivityLinks.tsx:21` |
| ad-detail | ConsoleLink | {href} | `client/src/pages/admin/machines/entityLinks.tsx:24` |
| ad-detail | GatedLink | {machinePath(sn)} | `client/src/pages/admin/machines/entityLinks.tsx:38` |
| ad-detail | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| ad-detail | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| ad-detail | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| ad-detail | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| ad-detail | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| ad-detail | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| ad-detail | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| ad-detail | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| ad-detail | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| ad-detail | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| ad-detail | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| ad-detail | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| ad-detail | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| ad-detail | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| assets | GatedLink | {machinePath(a.sn)} | `client/src/pages/admin/AdminMachineAssets.tsx:137` |
| assets | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| assets | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| assets | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| assets | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| assets | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| assets | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| assets | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| assets | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| assets | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| assets | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| assets | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| assets | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| assets | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| assets | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| assets | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| assets | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| assets | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| assets | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| assets | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| assets | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| assets | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| assets | ConsoleLink | {tab.href} | `client/src/pages/admin/machines/inventoryBits.tsx:22` |
| assets | ConsoleLink | {href} | `client/src/pages/admin/machines/entityLinks.tsx:24` |
| assets | GatedLink | {machinePath(sn)} | `client/src/pages/admin/machines/entityLinks.tsx:38` |
| customers | ConsoleLink | {customerHref(c.customerId)} | `client/src/pages/admin/AdminShopCustomers.tsx:109` |
| customers | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| customers | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| customers | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| customers | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| customers | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| customers | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| customers | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| customers | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| customers | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| customers | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| customers | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| customers | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| customers | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| customers | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| customers | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| customers | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| customers | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| customers | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| customers | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| customers | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| customers | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| customers | ConsoleLink | {customerHref(customerId)} | `client/src/pages/admin/machines/shopBits.tsx:48` |
| customers | ConsoleLink | {customerHref(customerId)} | `client/src/pages/admin/machines/shopBits.tsx:78` |
| customer | ConsoleLink | /customers | `client/src/pages/admin/AdminShopCustomerDetail.tsx:133` |
| customer | ConsoleLink | {`/${encodeURIComponent(c.joinedSn)}`} | `client/src/pages/admin/AdminShopCustomerDetail.tsx:164` |
| customer | GatedLink | {`/redeem-codes/${encodeURIComponent(r.code)}`} | `client/src/pages/admin/AdminShopCustomerDetail.tsx:197` |
| customer | ConsoleLink | {`/shop-orders?customerId=${encodeURIComponent(c.customerId)}`} | `client/src/pages/admin/AdminShopCustomerDetail.tsx:215` |
| customer | ConsoleLink | {shopOrderHref(o.shopOrderId)} | `client/src/pages/admin/AdminShopCustomerDetail.tsx:236` |
| customer | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| customer | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| customer | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| customer | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| customer | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| customer | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| customer | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| customer | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| customer | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| customer | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| customer | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| customer | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| customer | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| customer | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| customer | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| customer | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| customer | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| customer | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| customer | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| customer | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| customer | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| customer | Link | {`/admin/partners/${encodeURIComponent(partnerId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:49` |
| customer | Link | {`/admin/franchises/${encodeURIComponent(franchiseId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:58` |
| customer | ConsoleLink | {shopOrderHref(e.shopOrderId)} | `client/src/pages/admin/machines/CustomerBalance.tsx:107` |
| customer | ConsoleLink | {customerHref(customerId)} | `client/src/pages/admin/machines/shopBits.tsx:48` |
| customer | ConsoleLink | {customerHref(customerId)} | `client/src/pages/admin/machines/shopBits.tsx:78` |
| customer | ConsoleLink | {href} | `client/src/pages/admin/machines/entityLinks.tsx:24` |
| customer | GatedLink | {machinePath(sn)} | `client/src/pages/admin/machines/entityLinks.tsx:38` |
| device-settings | ConsoleLink | {`/${encodeURIComponent(item.sn)}?tab=device`} | `client/src/pages/admin/AdminDeviceSettings.tsx:108` |
| device-settings | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| device-settings | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| device-settings | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| device-settings | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| device-settings | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| device-settings | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| device-settings | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| device-settings | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| device-settings | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| device-settings | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| device-settings | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| device-settings | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| device-settings | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| device-settings | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| device-settings | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| device-settings | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| device-settings | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| device-settings | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| device-settings | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| device-settings | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| device-settings | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| discounts | ConsoleLink | {`${copy.href}/new`} | `client/src/pages/admin/AdminMachinePromotions.tsx:149` |
| discounts | ConsoleLink | {href} | `client/src/pages/admin/AdminMachinePromotions.tsx:213` |
| discounts | ConsoleLink | {href} | `client/src/pages/admin/AdminMachinePromotions.tsx:236` |
| discounts | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| discounts | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| discounts | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| discounts | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| discounts | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| discounts | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| discounts | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| discounts | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| discounts | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| discounts | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| discounts | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| discounts | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| discounts | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| discounts | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| discounts | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| discounts | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| discounts | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| discounts | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| discounts | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| discounts | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| discounts | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| discount-new | ConsoleLink | {copy.href} | `client/src/pages/admin/AdminMachinePromotionNew.tsx:34` |
| discount-new | router.push | consoleHref(session.role, `${copy.href}/${encodeURIComponent(saved.promotion.promoId)}`) | `client/src/pages/admin/AdminMachinePromotionNew.tsx:50` |
| discount-new | consoleHref | session.role, `${copy.href}/${encodeURIComponent(saved.promotion.promoId)}` | `client/src/pages/admin/AdminMachinePromotionNew.tsx:50` |
| discount-new | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| discount-new | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| discount-new | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| discount-new | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| discount-new | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| discount-new | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| discount-new | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| discount-new | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| discount-new | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| discount-new | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| discount-new | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| discount-new | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| discount-new | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| discount-new | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| discount-new | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| discount-new | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| discount-new | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| discount-new | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| discount-new | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| discount-new | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| discount-new | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| discount | router.push | consoleHref(session.role, copy.href) | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:95` |
| discount | consoleHref | session.role, copy.href | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:95` |
| discount | ConsoleLink | {copy.href} | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:106` |
| discount | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| discount | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| discount | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| discount | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| discount | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| discount | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| discount | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| discount | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| discount | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| discount | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| discount | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| discount | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| discount | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| discount | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| discount | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| discount | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| discount | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| discount | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| discount | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| discount | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| discount | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| discount | ConsoleLink | {href} | `client/src/pages/admin/machines/entityLinks.tsx:24` |
| discount | GatedLink | {machinePath(sn)} | `client/src/pages/admin/machines/entityLinks.tsx:38` |
| feedback | ConsoleLink | {`/${encodeURIComponent(item.sn)}`} | `client/src/pages/admin/AdminMachineFeedback.tsx:220` |
| feedback | ConsoleLink | {`/orders/${encodeURIComponent(item.orderId)}`} | `client/src/pages/admin/AdminMachineFeedback.tsx:319` |
| feedback | a | {`mailto:${current.email}`} | `client/src/pages/admin/AdminMachineFeedback.tsx:443` |
| feedback | a | {`tel:${current.phone.replace(/[^\d+]/g, "")}`} | `client/src/pages/admin/AdminMachineFeedback.tsx:452` |
| feedback | GatedLink | {`/orders/${encodeURIComponent(current.orderId)}`} | `client/src/pages/admin/AdminMachineFeedback.tsx:463` |
| feedback | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| feedback | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| feedback | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| feedback | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| feedback | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| feedback | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| feedback | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| feedback | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| feedback | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| feedback | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| feedback | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| feedback | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| feedback | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| feedback | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| feedback | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| feedback | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| feedback | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| feedback | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| feedback | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| feedback | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| feedback | ConsoleLink | {href} | `client/src/pages/admin/machines/entityLinks.tsx:24` |
| feedback | GatedLink | {machinePath(sn)} | `client/src/pages/admin/machines/entityLinks.tsx:38` |
| feedback | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| drinks | ConsoleLink | /goods/new | `client/src/pages/admin/AdminMachineGoods.tsx:229` |
| drinks | ConsoleLink | {editHref} | `client/src/pages/admin/AdminMachineGoods.tsx:359` |
| drinks | ConsoleLink | {editHref} | `client/src/pages/admin/AdminMachineGoods.tsx:389` |
| drinks | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| drinks | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| drinks | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| drinks | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| drinks | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| drinks | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| drinks | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| drinks | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| drinks | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| drinks | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| drinks | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| drinks | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| drinks | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| drinks | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| drinks | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| drinks | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| drinks | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| drinks | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| drinks | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| drinks | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| drinks | ConsoleLink | {`/feedback?${query}`} | `client/src/pages/admin/machines/RatingLink.tsx:15` |
| drinks | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| drink-new | ConsoleLink | /goods | `client/src/pages/admin/AdminMachineGoodNew.tsx:43` |
| drink-new | router.push | consoleHref(session.role, "/goods") | `client/src/pages/admin/AdminMachineGoodNew.tsx:57` |
| drink-new | consoleHref | session.role, "/goods" | `client/src/pages/admin/AdminMachineGoodNew.tsx:57` |
| drink-new | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| drink-new | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| drink-new | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| drink-new | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| drink-new | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| drink-new | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| drink-new | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| drink-new | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| drink-new | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| drink-new | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| drink-new | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| drink-new | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| drink-new | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| drink-new | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| drink-new | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| drink-new | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| drink-new | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| drink-new | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| drink-new | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| drink-new | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| drink-new | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| drink-edit | ConsoleLink | /goods | `client/src/pages/admin/AdminMachineGoodEdit.tsx:61` |
| drink-edit | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| drink-edit | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| drink-edit | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| drink-edit | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| drink-edit | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| drink-edit | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| drink-edit | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| drink-edit | GatedLink | {`/orders?${new URLSearchParams(orders)}`} | `client/src/pages/admin/machines/ActivityLinks.tsx:16` |
| drink-edit | GatedLink | {`/statistics?${new URLSearchParams(report)}`} | `client/src/pages/admin/machines/ActivityLinks.tsx:21` |
| drink-edit | ConsoleLink | {href} | `client/src/pages/admin/machines/entityLinks.tsx:24` |
| drink-edit | GatedLink | {machinePath(sn)} | `client/src/pages/admin/machines/entityLinks.tsx:38` |
| drink-edit | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| drink-edit | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| drink-edit | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| drink-edit | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| drink-edit | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| drink-edit | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| drink-edit | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| drink-edit | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| drink-edit | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| drink-edit | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| drink-edit | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| drink-edit | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| drink-edit | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| drink-edit | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| inventory | ConsoleLink | /inventory/warehouses | `client/src/pages/admin/AdminInventoryStock.tsx:118` |
| inventory | ConsoleLink | /inventory/items | `client/src/pages/admin/AdminInventoryStock.tsx:119` |
| inventory | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| inventory | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| inventory | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| inventory | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| inventory | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| inventory | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| inventory | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| inventory | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| inventory | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| inventory | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| inventory | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| inventory | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| inventory | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| inventory | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| inventory | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| inventory | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| inventory | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| inventory | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| inventory | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| inventory | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| inventory | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| inventory | ConsoleLink | {tab.href} | `client/src/pages/admin/machines/inventoryBits.tsx:22` |
| inventory-costs | GatedLink | {machinePath(row.sn)} | `client/src/pages/admin/AdminInventoryCosts.tsx:157` |
| inventory-costs | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| inventory-costs | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| inventory-costs | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| inventory-costs | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| inventory-costs | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| inventory-costs | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| inventory-costs | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| inventory-costs | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| inventory-costs | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| inventory-costs | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| inventory-costs | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| inventory-costs | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| inventory-costs | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| inventory-costs | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| inventory-costs | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| inventory-costs | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| inventory-costs | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| inventory-costs | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| inventory-costs | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| inventory-costs | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| inventory-costs | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| inventory-costs | ConsoleLink | {tab.href} | `client/src/pages/admin/machines/inventoryBits.tsx:22` |
| inventory-costs | ConsoleLink | {href} | `client/src/pages/admin/machines/entityLinks.tsx:24` |
| inventory-costs | GatedLink | {machinePath(sn)} | `client/src/pages/admin/machines/entityLinks.tsx:38` |
| inventory-history | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| inventory-history | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| inventory-history | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| inventory-history | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| inventory-history | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| inventory-history | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| inventory-history | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| inventory-history | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| inventory-history | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| inventory-history | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| inventory-history | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| inventory-history | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| inventory-history | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| inventory-history | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| inventory-history | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| inventory-history | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| inventory-history | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| inventory-history | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| inventory-history | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| inventory-history | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| inventory-history | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| inventory-history | ConsoleLink | {tab.href} | `client/src/pages/admin/machines/inventoryBits.tsx:22` |
| inventory-items | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| inventory-items | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| inventory-items | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| inventory-items | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| inventory-items | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| inventory-items | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| inventory-items | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| inventory-items | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| inventory-items | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| inventory-items | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| inventory-items | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| inventory-items | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| inventory-items | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| inventory-items | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| inventory-items | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| inventory-items | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| inventory-items | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| inventory-items | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| inventory-items | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| inventory-items | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| inventory-items | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| inventory-items | ConsoleLink | {tab.href} | `client/src/pages/admin/machines/inventoryBits.tsx:22` |
| inventory-warehouses | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| inventory-warehouses | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| inventory-warehouses | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| inventory-warehouses | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| inventory-warehouses | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| inventory-warehouses | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| inventory-warehouses | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| inventory-warehouses | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| inventory-warehouses | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| inventory-warehouses | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| inventory-warehouses | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| inventory-warehouses | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| inventory-warehouses | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| inventory-warehouses | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| inventory-warehouses | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| inventory-warehouses | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| inventory-warehouses | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| inventory-warehouses | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| inventory-warehouses | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| inventory-warehouses | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| inventory-warehouses | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| inventory-warehouses | ConsoleLink | {tab.href} | `client/src/pages/admin/machines/inventoryBits.tsx:22` |
| logs | router.replace | `${pathname}?${params.toString()}` | `client/src/pages/admin/AdminMachineLogs.tsx:64` |
| logs | ConsoleLink | {`/${encodeURIComponent(sn)}`} | `client/src/pages/admin/AdminMachineLogs.tsx:387` |
| logs | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| logs | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| logs | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| logs | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| logs | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| logs | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| logs | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| logs | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| logs | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| logs | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| logs | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| logs | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| logs | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| logs | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| logs | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| logs | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| logs | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| logs | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| logs | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| logs | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| logs | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| materials | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| materials | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| materials | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| materials | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| materials | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| materials | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| materials | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| materials | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| materials | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| materials | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| materials | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| materials | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| materials | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| materials | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| materials | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| materials | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| materials | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| materials | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| materials | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| materials | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| materials | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| new-products | ConsoleLink | {`${copy.href}/new`} | `client/src/pages/admin/AdminMachinePromotions.tsx:149` |
| new-products | ConsoleLink | {href} | `client/src/pages/admin/AdminMachinePromotions.tsx:213` |
| new-products | ConsoleLink | {href} | `client/src/pages/admin/AdminMachinePromotions.tsx:236` |
| new-products | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| new-products | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| new-products | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| new-products | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| new-products | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| new-products | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| new-products | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| new-products | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| new-products | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| new-products | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| new-products | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| new-products | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| new-products | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| new-products | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| new-products | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| new-products | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| new-products | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| new-products | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| new-products | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| new-products | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| new-products | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| new-product-new | ConsoleLink | {copy.href} | `client/src/pages/admin/AdminMachinePromotionNew.tsx:34` |
| new-product-new | router.push | consoleHref(session.role, `${copy.href}/${encodeURIComponent(saved.promotion.promoId)}`) | `client/src/pages/admin/AdminMachinePromotionNew.tsx:50` |
| new-product-new | consoleHref | session.role, `${copy.href}/${encodeURIComponent(saved.promotion.promoId)}` | `client/src/pages/admin/AdminMachinePromotionNew.tsx:50` |
| new-product-new | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| new-product-new | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| new-product-new | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| new-product-new | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| new-product-new | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| new-product-new | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| new-product-new | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| new-product-new | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| new-product-new | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| new-product-new | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| new-product-new | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| new-product-new | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| new-product-new | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| new-product-new | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| new-product-new | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| new-product-new | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| new-product-new | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| new-product-new | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| new-product-new | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| new-product-new | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| new-product-new | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| new-product | router.push | consoleHref(session.role, copy.href) | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:95` |
| new-product | consoleHref | session.role, copy.href | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:95` |
| new-product | ConsoleLink | {copy.href} | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:106` |
| new-product | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| new-product | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| new-product | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| new-product | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| new-product | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| new-product | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| new-product | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| new-product | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| new-product | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| new-product | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| new-product | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| new-product | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| new-product | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| new-product | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| new-product | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| new-product | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| new-product | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| new-product | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| new-product | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| new-product | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| new-product | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| new-product | ConsoleLink | {href} | `client/src/pages/admin/machines/entityLinks.tsx:24` |
| new-product | GatedLink | {machinePath(sn)} | `client/src/pages/admin/machines/entityLinks.tsx:38` |
| operators | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| operators | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| operators | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| operators | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| operators | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| operators | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| operators | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| operators | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| operators | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| operators | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| operators | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| operators | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| operators | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| operators | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| operators | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| operators | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| operators | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| operators | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| operators | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| operators | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| operators | Link | {`/admin/partners/${encodeURIComponent(partnerId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:49` |
| operators | Link | {`/admin/franchises/${encodeURIComponent(franchiseId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:58` |
| operators | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| machine-orders | ConsoleLink | {`/orders/${encodeURIComponent(order.orderId)}`} | `client/src/pages/admin/AdminMachineOrders.tsx:257` |
| machine-orders | GatedLink | {machinePath(order.sn)} | `client/src/pages/admin/AdminMachineOrders.tsx:262` |
| machine-orders | GatedLink | {`/goods/${encodeURIComponent(order.goodsId)}`} | `client/src/pages/admin/AdminMachineOrders.tsx:274` |
| machine-orders | GatedLink | {`/redeem-codes/${encodeURIComponent(order.redeemCode)}`} | `client/src/pages/admin/AdminMachineOrders.tsx:285` |
| machine-orders | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| machine-orders | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| machine-orders | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| machine-orders | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| machine-orders | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| machine-orders | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| machine-orders | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| machine-orders | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| machine-orders | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| machine-orders | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| machine-orders | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| machine-orders | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| machine-orders | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| machine-orders | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| machine-orders | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| machine-orders | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| machine-orders | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| machine-orders | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| machine-orders | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| machine-orders | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| machine-orders | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| machine-orders | Link | {`/admin/partners/${encodeURIComponent(partnerId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:49` |
| machine-orders | Link | {`/admin/franchises/${encodeURIComponent(franchiseId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:58` |
| machine-orders | ConsoleLink | {href} | `client/src/pages/admin/machines/entityLinks.tsx:24` |
| machine-orders | GatedLink | {machinePath(sn)} | `client/src/pages/admin/machines/entityLinks.tsx:38` |
| machine-order | ConsoleLink | {listHref} | `client/src/pages/admin/AdminMachineOrderDetail.tsx:94` |
| machine-order | GatedLink | {machinePath(order.sn)} | `client/src/pages/admin/AdminMachineOrderDetail.tsx:114` |
| machine-order | GatedLink | {`/goods/${encodeURIComponent(order.goodsId)}`} | `client/src/pages/admin/AdminMachineOrderDetail.tsx:140` |
| machine-order | GatedLink | {`/redeem-codes/${encodeURIComponent(order.redeemCode)}`} | `client/src/pages/admin/AdminMachineOrderDetail.tsx:154` |
| machine-order | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| machine-order | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| machine-order | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| machine-order | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| machine-order | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| machine-order | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| machine-order | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| machine-order | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| machine-order | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| machine-order | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| machine-order | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| machine-order | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| machine-order | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| machine-order | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| machine-order | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| machine-order | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| machine-order | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| machine-order | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| machine-order | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| machine-order | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| machine-order | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| machine-order | Link | {`/admin/partners/${encodeURIComponent(partnerId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:49` |
| machine-order | Link | {`/admin/franchises/${encodeURIComponent(franchiseId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:58` |
| machine-order | ConsoleLink | {href} | `client/src/pages/admin/machines/entityLinks.tsx:24` |
| machine-order | GatedLink | {machinePath(sn)} | `client/src/pages/admin/machines/entityLinks.tsx:38` |
| qr | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| qr | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| qr | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| qr | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| qr | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| qr | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| qr | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| qr | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| qr | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| qr | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| qr | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| qr | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| qr | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| qr | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| qr | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| qr | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| qr | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| qr | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| qr | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| qr | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| qr | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| redeem-codes | ConsoleLink | /redeem-codes/new | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:142` |
| redeem-codes | ConsoleLink | {href} | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:202` |
| redeem-codes | ConsoleLink | {href} | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:234` |
| redeem-codes | ConsoleLink | {`${href}#usage`} | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:237` |
| redeem-codes | ConsoleLink | {shopOrderHref(order)} | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:321` |
| redeem-codes | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| redeem-codes | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| redeem-codes | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| redeem-codes | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| redeem-codes | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| redeem-codes | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| redeem-codes | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| redeem-codes | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| redeem-codes | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| redeem-codes | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| redeem-codes | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| redeem-codes | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| redeem-codes | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| redeem-codes | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| redeem-codes | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| redeem-codes | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| redeem-codes | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| redeem-codes | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| redeem-codes | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| redeem-codes | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| redeem-codes | ConsoleLink | {customerHref(customerId)} | `client/src/pages/admin/machines/shopBits.tsx:48` |
| redeem-codes | ConsoleLink | {customerHref(customerId)} | `client/src/pages/admin/machines/shopBits.tsx:78` |
| redeem-codes | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| redeem-code-new | ConsoleLink | /redeem-codes | `client/src/pages/admin/AdminMachineRedeemCodeNew.tsx:32` |
| redeem-code-new | router.push | consoleHref(session.role, `/redeem-codes/${encodeURIComponent(saved.code)}`) | `client/src/pages/admin/AdminMachineRedeemCodeNew.tsx:47` |
| redeem-code-new | consoleHref | session.role, `/redeem-codes/${encodeURIComponent(saved.code)}` | `client/src/pages/admin/AdminMachineRedeemCodeNew.tsx:47` |
| redeem-code-new | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| redeem-code-new | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| redeem-code-new | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| redeem-code-new | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| redeem-code-new | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| redeem-code-new | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| redeem-code-new | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| redeem-code-new | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| redeem-code-new | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| redeem-code-new | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| redeem-code-new | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| redeem-code-new | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| redeem-code-new | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| redeem-code-new | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| redeem-code-new | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| redeem-code-new | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| redeem-code-new | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| redeem-code-new | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| redeem-code-new | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| redeem-code-new | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| redeem-code-new | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| redeem-code | router.push | consoleHref(session.role, "/redeem-codes") | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:116` |
| redeem-code | consoleHref | session.role, "/redeem-codes" | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:116` |
| redeem-code | ConsoleLink | /redeem-codes | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:128` |
| redeem-code | GatedLink | {`/shop-orders/${encodeURIComponent(code.shopOrderId)}`} | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:255` |
| redeem-code | GatedLink | {machinePath(u.sn)} | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:308` |
| redeem-code | GatedLink | {`/orders/${encodeURIComponent(u.orderId)}`} | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:315` |
| redeem-code | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| redeem-code | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| redeem-code | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| redeem-code | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| redeem-code | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| redeem-code | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| redeem-code | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| redeem-code | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| redeem-code | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| redeem-code | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| redeem-code | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| redeem-code | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| redeem-code | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| redeem-code | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| redeem-code | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| redeem-code | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| redeem-code | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| redeem-code | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| redeem-code | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| redeem-code | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| redeem-code | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| redeem-code | ConsoleLink | {href} | `client/src/pages/admin/machines/entityLinks.tsx:24` |
| redeem-code | GatedLink | {machinePath(sn)} | `client/src/pages/admin/machines/entityLinks.tsx:38` |
| shop-orders | ConsoleLink | {shopOrderHref(order.shopOrderId)} | `client/src/pages/admin/AdminShopOrders.tsx:192` |
| shop-orders | GatedLink | {`/redeem-codes/${encodeURIComponent(free.code)}`} | `client/src/pages/admin/AdminShopOrders.tsx:246` |
| shop-orders | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| shop-orders | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| shop-orders | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| shop-orders | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| shop-orders | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| shop-orders | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| shop-orders | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| shop-orders | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| shop-orders | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| shop-orders | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| shop-orders | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| shop-orders | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| shop-orders | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| shop-orders | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| shop-orders | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| shop-orders | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| shop-orders | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| shop-orders | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| shop-orders | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| shop-orders | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| shop-orders | ConsoleLink | {href} | `client/src/pages/admin/machines/entityLinks.tsx:24` |
| shop-orders | GatedLink | {machinePath(sn)} | `client/src/pages/admin/machines/entityLinks.tsx:38` |
| shop-orders | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| shop-orders | ConsoleLink | {customerHref(customerId)} | `client/src/pages/admin/machines/shopBits.tsx:48` |
| shop-orders | ConsoleLink | {customerHref(customerId)} | `client/src/pages/admin/machines/shopBits.tsx:78` |
| shop-order | ConsoleLink | /shop-orders | `client/src/pages/admin/AdminShopOrderDetail.tsx:78` |
| shop-order | GatedLink | {machinePath(order.sn)} | `client/src/pages/admin/AdminShopOrderDetail.tsx:183` |
| shop-order | GatedLink | {`/redeem-codes/${encodeURIComponent(order.code)}`} | `client/src/pages/admin/AdminShopOrderDetail.tsx:193` |
| shop-order | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| shop-order | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| shop-order | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| shop-order | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| shop-order | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| shop-order | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| shop-order | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| shop-order | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| shop-order | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| shop-order | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| shop-order | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| shop-order | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| shop-order | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| shop-order | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| shop-order | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| shop-order | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| shop-order | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| shop-order | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| shop-order | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| shop-order | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| shop-order | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| shop-order | ConsoleLink | {customerHref(customerId)} | `client/src/pages/admin/machines/shopBits.tsx:48` |
| shop-order | ConsoleLink | {customerHref(customerId)} | `client/src/pages/admin/machines/shopBits.tsx:78` |
| shop-order | ConsoleLink | {href} | `client/src/pages/admin/machines/entityLinks.tsx:24` |
| shop-order | GatedLink | {machinePath(sn)} | `client/src/pages/admin/machines/entityLinks.tsx:38` |
| reports | GatedLink | {machinePath(r.sn)} | `client/src/pages/admin/AdminMachineStatistics.tsx:407` |
| reports | GatedLink | {`/goods/${encodeURIComponent(r.goodsId)}`} | `client/src/pages/admin/AdminMachineStatistics.tsx:447` |
| reports | GatedLink | {machinePath(r.sn)} | `client/src/pages/admin/AdminMachineStatistics.tsx:453` |
| reports | GatedLink | {`/ads/${encodeURIComponent(r.adId)}`} | `client/src/pages/admin/AdminMachineStatistics.tsx:507` |
| reports | GatedLink | {machinePath(r.sn)} | `client/src/pages/admin/AdminMachineStatistics.tsx:516` |
| reports | GatedLink | {machinePath(r.sn)} | `client/src/pages/admin/AdminMachineStatistics.tsx:604` |
| reports | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| reports | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| reports | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| reports | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| reports | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| reports | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| reports | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| reports | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| reports | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| reports | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| reports | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| reports | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| reports | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| reports | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| reports | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| reports | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| reports | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| reports | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| reports | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| reports | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| reports | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| reports | Link | {`/admin/partners/${encodeURIComponent(partnerId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:49` |
| reports | Link | {`/admin/franchises/${encodeURIComponent(franchiseId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:58` |
| reports | ConsoleLink | {href} | `client/src/pages/admin/machines/entityLinks.tsx:24` |
| reports | GatedLink | {machinePath(sn)} | `client/src/pages/admin/machines/entityLinks.tsx:38` |
| sync | ConsoleLink | {`/${encodeURIComponent(m.sn)}`} | `client/src/pages/admin/AdminMachineSync.tsx:101` |
| sync | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| sync | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| sync | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| sync | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| sync | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| sync | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| sync | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| sync | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| sync | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| sync | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| sync | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| sync | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| sync | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| sync | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| sync | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| sync | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| sync | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| sync | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| sync | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| sync | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| sync | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| voices | ConsoleLink | {`/${encodeURIComponent(o.sn)}`} | `client/src/pages/admin/AdminMachineVoices.tsx:159` |
| voices | ConsoleLink | {`/${encodeURIComponent(o.sn)}?tab=voices`} | `client/src/pages/admin/AdminMachineVoices.tsx:172` |
| voices | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| voices | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| voices | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| voices | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| voices | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| voices | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| voices | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| voices | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| voices | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| voices | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| voices | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| voices | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| voices | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| voices | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| voices | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| voices | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| voices | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| voices | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| voices | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| voices | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| voices | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| unregistered | ConsoleLink | {`/new?sn=${encodeURIComponent(m.sn)}`} | `client/src/pages/admin/AdminMachinesUnregistered.tsx:128` |
| unregistered | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| unregistered | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| unregistered | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| unregistered | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| unregistered | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| unregistered | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| unregistered | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| unregistered | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| unregistered | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| unregistered | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| unregistered | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| unregistered | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| unregistered | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| unregistered | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| unregistered | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| unregistered | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| unregistered | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| unregistered | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| unregistered | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| unregistered | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| unregistered | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| machine-detail | ConsoleLink | / | `client/src/pages/admin/AdminMachineDetail.tsx:126` |
| machine-detail | ConsoleLink | {`/logs?sn=${encodeURIComponent(sn)}`} | `client/src/pages/admin/AdminMachineDetail.tsx:162` |
| machine-detail | ConsoleLink | {`/${encodeURIComponent(sn)}/files`} | `client/src/pages/admin/AdminMachineDetail.tsx:171` |
| machine-detail | router.replace | `${pathname}?tab=${entry.id}` | `client/src/pages/admin/AdminMachineDetail.tsx:204` |
| machine-detail | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| machine-detail | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| machine-detail | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| machine-detail | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| machine-detail | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| machine-detail | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| machine-detail | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| machine-detail | GatedLink | {`/orders?${new URLSearchParams(orders)}`} | `client/src/pages/admin/machines/ActivityLinks.tsx:16` |
| machine-detail | GatedLink | {`/statistics?${new URLSearchParams(report)}`} | `client/src/pages/admin/machines/ActivityLinks.tsx:21` |
| machine-detail | ConsoleLink | {href} | `client/src/pages/admin/machines/entityLinks.tsx:24` |
| machine-detail | GatedLink | {machinePath(sn)} | `client/src/pages/admin/machines/entityLinks.tsx:38` |
| machine-detail | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| machine-detail | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| machine-detail | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| machine-detail | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| machine-detail | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| machine-detail | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| machine-detail | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| machine-detail | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| machine-detail | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| machine-detail | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| machine-detail | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| machine-detail | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| machine-detail | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| machine-detail | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| machine-detail | ConsoleLink | {`/goods/${encodeURIComponent(good.goodsId)}`} | `client/src/pages/admin/machines/MachineGoodsTab.tsx:346` |
| machine-detail | ConsoleLink | {`/feedback?${query}`} | `client/src/pages/admin/machines/RatingLink.tsx:15` |
| machine-detail | ConsoleLink | /voices | `client/src/pages/admin/machines/MachineVoicesTab.tsx:100` |
| machine-detail | Link | {`/admin/partners/${encodeURIComponent(partnerId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:49` |
| machine-detail | Link | {`/admin/franchises/${encodeURIComponent(franchiseId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:58` |
| machine-files | router.replace | `${pathname}?tab=${entry.id}` | `client/src/pages/admin/AdminMachineFiles.tsx:96` |
| machine-files | ConsoleLink | {`/${encodeURIComponent(sn)}?tab=remote`} | `client/src/pages/admin/AdminMachineFiles.tsx:364` |
| machine-files | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| machine-files | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| machine-files | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| machine-files | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| machine-files | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| machine-files | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| machine-files | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| machine-files | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| machine-files | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| machine-files | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| machine-files | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| machine-files | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| machine-files | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| machine-files | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| machine-files | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| machine-files | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| machine-files | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| machine-files | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| machine-files | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| machine-files | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| machine-files | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| admin-documents | a | {docUrl(doc)} | `client/src/pages/admin/AdminDocuments.tsx:54` |
| admin-documents | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| admin-documents | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| admin-documents | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| admin-documents | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| admin-documents | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| admin-documents | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| admin-documents | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| admin-documents | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| admin-franchises-franchise-id | Link | {listHref} | `client/src/pages/admin/AdminFranchiseDetail.tsx:88` |
| admin-franchises-franchise-id | Link | {`/admin/partners/${encodeURIComponent(franchise.franchiseId)}`} | `client/src/pages/admin/AdminFranchiseDetail.tsx:163` |
| admin-franchises-franchise-id | a | {`#${owed.section}`} | `client/src/pages/admin/AdminFranchiseDetail.tsx:185` |
| admin-franchises-franchise-id | a | {`#${section.id}`} | `client/src/pages/admin/AdminFranchiseDetail.tsx:205` |
| admin-franchises-franchise-id | Link | {`/admin/franchises?view=applications&application=${encodeURIComponent(franchise.sourceApplicationId)}`} | `client/src/pages/admin/AdminFranchiseDetail.tsx:518` |
| admin-franchises-franchise-id | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| admin-franchises-franchise-id | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| admin-franchises-franchise-id | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| admin-franchises-franchise-id | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| admin-franchises-franchise-id | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| admin-franchises-franchise-id | ConsoleLink | {`/orders?${query}`} | `client/src/pages/admin/FranchiseNetworkCard.tsx:43` |
| admin-franchises-franchise-id | ConsoleLink | {`/statistics?${query}`} | `client/src/pages/admin/FranchiseNetworkCard.tsx:46` |
| admin-franchises-franchise-id | ConsoleLink | {`/${encodeURIComponent(sn)}?tab=owner`} | `client/src/pages/admin/FranchiseNetworkCard.tsx:130` |
| admin-franchises-franchise-id | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| admin-franchises-franchise-id | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| admin-franchises-franchise-id | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| admin-franchises-franchise-id | Link | {`/admin/partners/${encodeURIComponent(partnerId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:49` |
| admin-franchises-franchise-id | Link | {`/admin/franchises/${encodeURIComponent(franchiseId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:58` |
| admin-franchises-new | Link | /admin/franchises | `client/src/pages/admin/AdminInviteFranchise.tsx:72` |
| admin-franchises-new | Link | {`/admin/franchises/${result.franchiseId}`} | `client/src/pages/admin/AdminInviteFranchise.tsx:144` |
| admin-franchises-new | Link | /admin/franchises | `client/src/pages/admin/AdminInviteFranchise.tsx:152` |
| admin-franchises-new | router.push | "/admin/franchises" | `client/src/pages/admin/AdminInviteFranchise.tsx:389` |
| admin-franchises-new | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| admin-franchises-new | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| admin-franchises-new | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| admin-franchises-new | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| admin-franchises-new | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| admin-franchises | Link | /admin/franchises/new | `client/src/pages/admin/AdminFranchises.tsx:215` |
| admin-franchises | Link | {`/admin/franchises/${row.franchiseId}`} | `client/src/pages/admin/AdminFranchises.tsx:417` |
| admin-franchises | Link | {`/admin/franchises/${row.triage.franchiseId}`} | `client/src/pages/admin/AdminFranchiseApplications.tsx:465` |
| admin-franchises | Link | {inviteHrefForApplication(row)} | `client/src/pages/admin/AdminFranchiseApplications.tsx:480` |
| admin-franchises | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| admin-franchises | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| admin-franchises | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| admin-franchises | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| admin-franchises | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| admin-franchises | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| admin-franchises | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| admin-franchises | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| admin-gyms-gym-id | Link | {listHref} | `client/src/pages/admin/AdminGymDetail.tsx:97` |
| admin-gyms-gym-id | Link | {`/admin/partners/${encodeURIComponent(gym.gymId)}`} | `client/src/pages/admin/AdminGymDetail.tsx:162` |
| admin-gyms-gym-id | a | #offboarding | `client/src/pages/admin/AdminGymDetail.tsx:184` |
| admin-gyms-gym-id | a | {`#${section.id}`} | `client/src/pages/admin/AdminGymDetail.tsx:201` |
| admin-gyms-gym-id | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| admin-gyms-gym-id | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| admin-gyms-gym-id | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| admin-gyms-gym-id | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| admin-gyms-gym-id | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| admin-gyms-gym-id | ConsoleLink | {`${machinePath}?tab=owner`} | `client/src/pages/admin/GymFranchiseCard.tsx:74` |
| admin-gyms-gym-id | ConsoleLink | {`/orders?partnerId=${encodeURIComponent(gym.gymId)}`} | `client/src/pages/admin/GymFranchiseCard.tsx:83` |
| admin-gyms-gym-id | ConsoleLink | {`/statistics?partnerId=${encodeURIComponent(gym.gymId)}`} | `client/src/pages/admin/GymFranchiseCard.tsx:86` |
| admin-gyms-gym-id | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| admin-gyms-gym-id | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| admin-gyms-gym-id | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| admin-gyms-gym-id | Link | {`/admin/partners/${encodeURIComponent(partnerId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:49` |
| admin-gyms-gym-id | Link | {`/admin/franchises/${encodeURIComponent(franchiseId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:58` |
| admin-gyms-new | Link | /admin/gyms | `client/src/pages/admin/AdminInviteGym.tsx:84` |
| admin-gyms-new | Link | {`/admin/gyms/${result.gymId}`} | `client/src/pages/admin/AdminInviteGym.tsx:120` |
| admin-gyms-new | Link | {`/admin/gyms/${result.gymId}`} | `client/src/pages/admin/AdminInviteGym.tsx:164` |
| admin-gyms-new | Link | /admin/gyms | `client/src/pages/admin/AdminInviteGym.tsx:169` |
| admin-gyms-new | router.push | "/admin/gyms" | `client/src/pages/admin/AdminInviteGym.tsx:417` |
| admin-gyms-new | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| admin-gyms-new | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| admin-gyms-new | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| admin-gyms-new | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| admin-gyms-new | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| admin-gyms | Link | /admin/gyms/new | `client/src/pages/admin/AdminGyms.tsx:164` |
| admin-gyms | Link | {`/admin/gyms/${row.gymId}`} | `client/src/pages/admin/AdminGyms.tsx:261` |
| admin-gyms | Link | {`/admin/gyms/${row.gymId}`} | `client/src/pages/admin/AdminGyms.tsx:341` |
| admin-gyms | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| admin-gyms | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| admin-gyms | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| admin-gyms | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| admin-gyms | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| admin-inbox | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| admin-inbox | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| admin-inbox | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| admin-inbox | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| admin-inbox | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| admin-leads | a | {`mailto:${lead.email}`} | `client/src/pages/admin/AdminLeads.tsx:385` |
| admin-leads | Link | {lead.next.href} | `client/src/pages/admin/AdminLeads.tsx:457` |
| admin-leads | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| admin-leads | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| admin-leads | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| admin-leads | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| admin-leads | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| admin-leads | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| admin-leads | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| admin-leads | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| admin-login | router.replace | nextPage() | `client/src/pages/admin/AdminLogin.tsx:67` |
| admin-login | router.push | nextPage() | `client/src/pages/admin/AdminLogin.tsx:86` |
| admin-login | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| admin | Link | /admin/gyms/new | `client/src/pages/admin/AdminHome.tsx:158` |
| admin | Link | /admin/gyms | `client/src/pages/admin/AdminHome.tsx:204` |
| admin | router.push | href | `client/src/pages/admin/AdminHome.tsx:281` |
| admin | Link | {href} | `client/src/pages/admin/AdminHome.tsx:283` |
| admin | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| admin | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| admin | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| admin | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| admin | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| admin | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| admin | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| admin | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| admin-partners-partner-id | router.replace | `/admin/partners/${encodeURIComponent(partnerId)}?tab=${next}`, { scroll: false } | `client/src/pages/admin/AdminPartnerDetail.tsx:75` |
| admin-partners-partner-id | Link | /admin/partners | `client/src/pages/admin/AdminPartnerDetail.tsx:82` |
| admin-partners-partner-id | Link | {`/admin/partners/${encodeURIComponent(partner.partnerId)}/view/console`} | `client/src/pages/admin/AdminPartnerDetail.tsx:101` |
| admin-partners-partner-id | Link | {`/admin/partners/${encodeURIComponent(partner.partnerId)}/view/portal`} | `client/src/pages/admin/AdminPartnerDetail.tsx:109` |
| admin-partners-partner-id | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| admin-partners-partner-id | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| admin-partners-partner-id | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| admin-partners-partner-id | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| admin-partners-partner-id | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| admin-partners-partner-id | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| admin-partners-partner-id | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| admin-partners-partner-id | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| admin-partners-partner-id | Link | {consoleHref("admin", `/${encodeURIComponent(m.sn)}`)} | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:99` |
| admin-partners-partner-id | consoleHref | "admin", `/${encodeURIComponent(m.sn)}` | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:99` |
| admin-partners-partner-id | Link | {consoleHref("admin", "/materials")} | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:132` |
| admin-partners-partner-id | consoleHref | "admin", "/materials" | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:132` |
| admin-partners-partner-id | Link | {href} | `client/src/pages/admin/partners/PartnerOnboardingTab.tsx:42` |
| admin-partners-partner-id-view-portal | router.replace | "/login" | `client/src/pages/gym/GymDashboard.tsx:221` |
| admin-partners-partner-id-view-portal | router.replace | "/login" | `client/src/pages/gym/GymDashboard.tsx:235` |
| admin-partners-partner-id-view-portal | router.replace | "/login" | `client/src/pages/gym/GymDashboard.tsx:263` |
| admin-partners-partner-id-view-portal | router.replace | consoleHref("partner") | `client/src/pages/gym/GymDashboard.tsx:269` |
| admin-partners-partner-id-view-portal | consoleHref | "partner" | `client/src/pages/gym/GymDashboard.tsx:269` |
| admin-partners-partner-id-view-portal | Link | / | `client/src/pages/gym/GymDashboard.tsx:662` |
| admin-partners-partner-id-view-portal | a | {statement.documentUrl} | `client/src/pages/gym/GymDashboard.tsx:1286` |
| admin-partners-partner-id-view-portal | a | {snapshot.deposit.paymentUrl} | `client/src/pages/gym/GymDashboard.tsx:1371` |
| admin-partners-partner-id-view-portal | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| admin-partners-partner-id-view-portal | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| admin-partners-partner-id-view-portal | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| admin-partners-partner-id-view-portal | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| admin-partners-partner-id-view-portal | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| admin-partners-partner-id-view-portal | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| admin-partners-partner-id-view-portal | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| admin-partners-partner-id-view-portal | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| admin-partners-partner-id-view-portal | Link | {consoleHref("partner")} | `client/src/pages/gym/portalCards.tsx:68` |
| admin-partners-partner-id-view-portal | consoleHref | "partner" | `client/src/pages/gym/portalCards.tsx:69` |
| admin-partners-partner-id-view-portal | router.replace | `${consoleHref(viewerRole, path \|\| "/")}${window.location.search}` | `client/src/pages/admin/machines/ConsolePage.tsx:78` |
| admin-partners-partner-id-view-portal | consoleHref | viewerRole, path \|\| "/" | `client/src/pages/admin/machines/ConsolePage.tsx:78` |
| admin-partners-partner-id-view-portal | Link | {`/admin/partners/${encodeURIComponent(partner.partnerId)}`} | `client/src/pages/admin/partners/ViewAsFrame.tsx:38` |
| admin-partners-partner-id-view-portal | Link | {`/admin/partners/${encodeURIComponent(partnerId)}`} | `client/src/pages/admin/partners/ViewAsFrame.tsx:90` |
| admin-partners-new | router.push | `/admin/partners/${id}${!inviteNow ? "?tab=onboarding" : unsent ? "?tab=login&invite=failed" : ""}` | `client/src/pages/admin/AdminPartnerNew.tsx:68` |
| admin-partners-new | Link | /admin/partners | `client/src/pages/admin/AdminPartnerNew.tsx:75` |
| admin-partners-new | Link | /admin/partners | `client/src/pages/admin/AdminPartnerNew.tsx:144` |
| admin-partners-new | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| admin-partners-new | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| admin-partners-new | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| admin-partners-new | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| admin-partners-new | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| admin-partners | Link | /admin/franchises?view=applications | `client/src/pages/admin/AdminPartners.tsx:92` |
| admin-partners | Link | {`/admin/partners/new${type === "all" ? "" : `?type=${type}`}`} | `client/src/pages/admin/AdminPartners.tsx:98` |
| admin-partners | Link | {`/admin/partners/${encodeURIComponent(row.partnerId)}`} | `client/src/pages/admin/AdminPartners.tsx:156` |
| admin-partners | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| admin-partners | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| admin-partners | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| admin-partners | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| admin-partners | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| franchise-dashboard | router.replace | "/login" | `client/src/pages/franchise/FranchiseDashboard.tsx:252` |
| franchise-dashboard | router.replace | "/login" | `client/src/pages/franchise/FranchiseDashboard.tsx:259` |
| franchise-dashboard | MetricCard | {consoleHref("franchise", "/statistics")} | `client/src/pages/franchise/FranchiseDashboard.tsx:340` |
| franchise-dashboard | consoleHref | "franchise", "/statistics" | `client/src/pages/franchise/FranchiseDashboard.tsx:344` |
| franchise-dashboard | MetricCard | {consoleHref("franchise")} | `client/src/pages/franchise/FranchiseDashboard.tsx:391` |
| franchise-dashboard | consoleHref | "franchise" | `client/src/pages/franchise/FranchiseDashboard.tsx:391` |
| franchise-dashboard | Link | {href} | `client/src/pages/franchise/FranchiseDashboard.tsx:731` |
| franchise-dashboard | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| franchise-dashboard | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| franchise-dashboard | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| franchise-dashboard | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| franchise-dashboard | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| franchise-dashboard | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| franchise-dashboard | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| franchise-dashboard | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| franchise-dashboard | Link | {consoleHref("partner")} | `client/src/pages/gym/portalCards.tsx:68` |
| franchise-dashboard | consoleHref | "partner" | `client/src/pages/gym/portalCards.tsx:69` |
| franchise-dashboard | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| franchise-dashboard | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| franchise-dashboard | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| franchise-dashboard | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| franchise-dashboard | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| franchise-dashboard | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| franchise-dashboard | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| franchise-dashboard | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| franchise-dashboard | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| franchise-dashboard | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| franchise-dashboard | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| franchise-dashboard | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| franchise-dashboard | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| franchise-dashboard-record | router.replace | "/login" | `client/src/pages/franchise/FranchiseDashboard.tsx:252` |
| franchise-dashboard-record | router.replace | "/login" | `client/src/pages/franchise/FranchiseDashboard.tsx:259` |
| franchise-dashboard-record | MetricCard | {consoleHref("franchise", "/statistics")} | `client/src/pages/franchise/FranchiseDashboard.tsx:340` |
| franchise-dashboard-record | consoleHref | "franchise", "/statistics" | `client/src/pages/franchise/FranchiseDashboard.tsx:344` |
| franchise-dashboard-record | MetricCard | {consoleHref("franchise")} | `client/src/pages/franchise/FranchiseDashboard.tsx:391` |
| franchise-dashboard-record | consoleHref | "franchise" | `client/src/pages/franchise/FranchiseDashboard.tsx:391` |
| franchise-dashboard-record | Link | {href} | `client/src/pages/franchise/FranchiseDashboard.tsx:731` |
| franchise-dashboard-record | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| franchise-dashboard-record | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| franchise-dashboard-record | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| franchise-dashboard-record | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| franchise-dashboard-record | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| franchise-dashboard-record | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| franchise-dashboard-record | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| franchise-dashboard-record | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| franchise-dashboard-record | Link | {consoleHref("partner")} | `client/src/pages/gym/portalCards.tsx:68` |
| franchise-dashboard-record | consoleHref | "partner" | `client/src/pages/gym/portalCards.tsx:69` |
| franchise-dashboard-record | consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| franchise-dashboard-record | consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| franchise-dashboard-record | ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| franchise-dashboard-record | Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| franchise-dashboard-record | Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| franchise-dashboard-record | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| franchise-dashboard-record | a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| franchise-dashboard-record | Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| franchise-dashboard-record | consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| franchise-dashboard-record | Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| franchise-dashboard-record | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| franchise-dashboard-record | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| franchise-dashboard-record | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| partner-dashboard | router.replace | "/login" | `client/src/pages/gym/GymDashboard.tsx:221` |
| partner-dashboard | router.replace | "/login" | `client/src/pages/gym/GymDashboard.tsx:235` |
| partner-dashboard | router.replace | "/login" | `client/src/pages/gym/GymDashboard.tsx:263` |
| partner-dashboard | router.replace | consoleHref("partner") | `client/src/pages/gym/GymDashboard.tsx:269` |
| partner-dashboard | consoleHref | "partner" | `client/src/pages/gym/GymDashboard.tsx:269` |
| partner-dashboard | Link | / | `client/src/pages/gym/GymDashboard.tsx:662` |
| partner-dashboard | a | {statement.documentUrl} | `client/src/pages/gym/GymDashboard.tsx:1286` |
| partner-dashboard | a | {snapshot.deposit.paymentUrl} | `client/src/pages/gym/GymDashboard.tsx:1371` |
| partner-dashboard | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| partner-dashboard | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| partner-dashboard | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| partner-dashboard | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| partner-dashboard | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| partner-dashboard | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| partner-dashboard | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| partner-dashboard | router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| partner-dashboard | Link | {consoleHref("partner")} | `client/src/pages/gym/portalCards.tsx:68` |
| partner-dashboard | consoleHref | "partner" | `client/src/pages/gym/portalCards.tsx:69` |
<!-- /dashboard-workflow-audit:generated -->
