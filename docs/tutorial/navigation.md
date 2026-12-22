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
| Machines | Machine detail, Add machine, Unregistered machines, Machine orders metric | Individual permissions/visible actions | `AdminMachines.tsx:197`, `:268`, `:543`, `:780` |
| Machine detail | Settings/Owner/Drinks/Stock/Voices/PINs/Remote/Timeline/Device tabs | Tab-specific grants/config | `AdminMachineDetail.tsx:40`, `:54`, `:187` |
| Machine detail | Machine logs filtered by SN; Files | Corresponding log/file view grants | `AdminMachineDetail.tsx:151`, `:160` |
| Machine Drinks | Drink edit; Feedback through rating | Drink editing/rating visibility | `machines/MachineGoodsTab.tsx:315`; `machines/RatingLink.tsx` |
| Drinks | New drink, Drink edit; return from create to Drinks | Library edit grant | `AdminMachineGoods.tsx:185`, `:306`; `AdminMachineGoodNew.tsx:49` |
| Machine orders | Machine order detail; admin partner/franchise detail | Orders view; owner links admin-only | `AdminMachineOrders.tsx:225`; `machines/ownerBits.tsx:45` |
| Machine order detail | Machine orders; admin owner details | Order view; owner links admin-only | `AdminMachineOrderDetail.tsx:69`, `:90` |
| Reports | Order totals / Sales / Ads / Games tabs | Stats grant; Games admin/partner + ops | `AdminMachineStatistics.tsx:64`, `:253` |
| Ads | Ad detail / Where shown anchor; Add dialog auto-routes to detail | Ads view; writes are not UI-gated by edit | `AdminMachineAds.tsx:161`, `:185`, `:227` |
| Ad detail | Ads; schedule controls | Ads view | `AdminMachineAdDetail.tsx:74`, `:190` |
| Ads Live panel | Machine detail | DataSync grant and ops config | `machines/AdsLivePanel.tsx:65` |
| Inventory Stock/Items/Warehouses/History | Each other | Inventory view | `machines/inventoryBits.tsx:7`, `:16` |
| Discounts / New badges | Kind-specific New / Detail pages | Kind-specific view/edit checks | `AdminMachinePromotions.tsx:133`, `:197` |
| Redeem codes | New code / Code detail / usage anchor / website order | Relevant code and website permissions | `AdminMachineRedeemCodes.tsx:125`, `:185`, `:220`, `:286` |
| Partners | Add partner / Partner detail | Admin session | `AdminPartnerNew.tsx:70`; inventories |
| Partner detail | Profile/Machines/other type-specific tabs; view-as console/portal | Admin; tab depends on partner type | `AdminPartnerDetail.tsx:25`, `:70`, `:96` |
| Partner Machines | Assign dialog / Machine detail / removal confirmation | Partner status; gym one-machine cap | `partners/PartnerMachinesTab.tsx:66`, `:105`, `:129` |
| Partner portal | Figures / Your account / machine console | Onboarding type; machine installed for link | `client/src/pages/gym/GymDashboard.tsx:396`, `:405` |
| Partner portal prompt | Your account plus open payout form | Missing account, settled successful lookup | `client/src/pages/gym/GymDashboard.tsx:399` |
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
  R --> RT["Report tabs; no entity drill-down"]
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
| Partner detail tabs / view-as links | 3 | Partners -> detail -> tab/view-as (`AdminPartnerDetail.tsx:96`, `:122`) |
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
| Potential context dead end | Reports rows | No machine/drink/ad inspect link; sidebar remains usable. A task dead end, not an inescapable page (`AdminMachineStatistics.tsx:372`, `:411`, `:461`) |
| Potential context dead end | Machine order | Parent list link exists, but machine/drink/redeem fields do not drill down (`AdminMachineOrderDetail.tsx:69`, `:84`) |
| Picker round trip | Machine Add drinks | No New drink link inside picker; must leave to library and return (`MachineGoodsTab.tsx:505`) |
| Alternative way | Change ownership/placement | Partner Machines assignment/removal and machine Owner editor use `moveMachine` (`partners/PartnerMachinesTab.tsx:45`; `adminOwnershipApi.ts:42`) |
| Alternative way | Edit drink | Library edit and machine Drinks tab link (`AdminMachineGoods.tsx:306`; `MachineGoodsTab.tsx:315`) |
| Alternative way | Payout account | Partner Your account and console Account share PayoutAccountCard (`GymDashboard.tsx:481`; `AdminAccount.tsx:38`) |
| Alternative way | Ad Where shown | Name/Edit opens detail; Where shown opens same detail anchored; create auto-routes there (`AdminMachineAds.tsx:161`, `:185`, `:227`) |
| Alternative way | Reach Reports | Sidebar, franchise sales metric; owner-filtered queries from business surfaces | Query preservation gap in [F3](findings.md) |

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
| machines | ConsoleLink | /new | `client/src/pages/admin/AdminMachines.tsx:197` |
| machines | ConsoleLink | /orders | `client/src/pages/admin/AdminMachines.tsx:268` |
| machines | ConsoleLink | /unregistered | `client/src/pages/admin/AdminMachines.tsx:544` |
| machines | router.push | toConsole(href) | `client/src/pages/admin/AdminMachines.tsx:783` |
| machines | ConsoleLink | {href} | `client/src/pages/admin/AdminMachines.tsx:788` |
| machines | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| machines | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| machines | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| machines | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| machines | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| machines | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| machines | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| machines | ConsoleLink | / | `client/src/pages/admin/AdminMachineDetail.tsx:115` |
| machines | ConsoleLink | {`/logs?sn=${encodeURIComponent(sn)}`} | `client/src/pages/admin/AdminMachineDetail.tsx:151` |
| machines | ConsoleLink | {`/${encodeURIComponent(sn)}/files`} | `client/src/pages/admin/AdminMachineDetail.tsx:160` |
| machines | router.replace | `${pathname}?tab=${entry.id}` | `client/src/pages/admin/AdminMachineDetail.tsx:187` |
| machines | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| machines | ConsoleLink | {`/goods/${encodeURIComponent(good.goodsId)}`} | `client/src/pages/admin/machines/MachineGoodsTab.tsx:317` |
| machines | ConsoleLink | {`/feedback?${query}`} | `client/src/pages/admin/machines/RatingLink.tsx:15` |
| machines | ConsoleLink | /voices | `client/src/pages/admin/machines/MachineVoicesTab.tsx:87` |
| machines | Link | {`/admin/partners/${encodeURIComponent(partnerId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:49` |
| machines | Link | {`/admin/franchises/${encodeURIComponent(franchiseId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:58` |
| machine-new | ConsoleLink | / | `client/src/pages/admin/AdminMachineNew.tsx:49` |
| machine-new | router.push | consoleHref(session.role) | `client/src/pages/admin/AdminMachineNew.tsx:67` |
| machine-new | consoleHref | session.role | `client/src/pages/admin/AdminMachineNew.tsx:67` |
| machine-new | router.push | consoleHref(session.role, `/${encodeURIComponent(result.data.machine.sn)}?tab=settings`) | `client/src/pages/admin/AdminMachineNew.tsx:71` |
| machine-new | consoleHref | session.role, `/${encodeURIComponent(result.data.machine.sn)}?tab=settings` | `client/src/pages/admin/AdminMachineNew.tsx:72` |
| machine-new | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| machine-new | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| machine-new | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| machine-new | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| machine-new | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| machine-new | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| machine-new | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| machine-new | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| account | Link | {consoleHref("partner")} | `client/src/pages/gym/portalCards.tsx:68` |
| account | consoleHref | "partner" | `client/src/pages/gym/portalCards.tsx:69` |
| account | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| account | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| account | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| account | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| account | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| account | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| alerts | ConsoleLink | {`/${encodeURIComponent(alert.sn)}`} | `client/src/pages/admin/AdminMachineAlerts.tsx:138` |
| alerts | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| alerts | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| alerts | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| alerts | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| alerts | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| apps | ConsoleLink | {`/${encodeURIComponent(row.sn)}`} | `client/src/pages/admin/AdminMachineApps.tsx:515` |
| apps | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| apps | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| apps | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| apps | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| apps | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| ads | ConsoleLink | {`/ads/${encodeURIComponent(ad.adId)}`} | `client/src/pages/admin/AdminMachineAds.tsx:160` |
| ads | ConsoleLink | {`/ads/${encodeURIComponent(ad.adId)}`} | `client/src/pages/admin/AdminMachineAds.tsx:176` |
| ads | ConsoleLink | {`/ads/${encodeURIComponent(ad.adId)}#where-shown`} | `client/src/pages/admin/AdminMachineAds.tsx:183` |
| ads | router.push | consoleHref(session.role, `/ads/${encodeURIComponent(ad.adId)}#where-shown`) | `client/src/pages/admin/AdminMachineAds.tsx:226` |
| ads | consoleHref | session.role, `/ads/${encodeURIComponent(ad.adId)}#where-shown` | `client/src/pages/admin/AdminMachineAds.tsx:226` |
| ads | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| ads | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| ads | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| ads | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| ads | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| ads | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| ads | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| ads | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| ads | ConsoleLink | {`/${encodeURIComponent(m.sn)}`} | `client/src/pages/admin/machines/AdsLivePanel.tsx:62` |
| ad-detail | ConsoleLink | /ads | `client/src/pages/admin/AdminMachineAdDetail.tsx:74` |
| ad-detail | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| ad-detail | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| ad-detail | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| ad-detail | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| ad-detail | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| ad-detail | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| ad-detail | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| ad-detail | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| assets | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| assets | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| assets | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| assets | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| assets | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| assets | ConsoleLink | {tab.href} | `client/src/pages/admin/machines/inventoryBits.tsx:22` |
| customers | ConsoleLink | {customerHref(c.customerId)} | `client/src/pages/admin/AdminShopCustomers.tsx:98` |
| customers | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| customers | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| customers | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| customers | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| customers | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| customers | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| customers | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| customers | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| customers | ConsoleLink | {customerHref(customerId)} | `client/src/pages/admin/machines/shopBits.tsx:48` |
| customers | ConsoleLink | {customerHref(customerId)} | `client/src/pages/admin/machines/shopBits.tsx:78` |
| customer | ConsoleLink | /customers | `client/src/pages/admin/AdminShopCustomerDetail.tsx:118` |
| customer | ConsoleLink | {`/${encodeURIComponent(c.joinedSn)}`} | `client/src/pages/admin/AdminShopCustomerDetail.tsx:146` |
| customer | ConsoleLink | {`/redeem-codes/${encodeURIComponent(r.code)}`} | `client/src/pages/admin/AdminShopCustomerDetail.tsx:179` |
| customer | ConsoleLink | {`/shop-orders?customerId=${encodeURIComponent(c.customerId)}`} | `client/src/pages/admin/AdminShopCustomerDetail.tsx:197` |
| customer | ConsoleLink | {shopOrderHref(o.shopOrderId)} | `client/src/pages/admin/AdminShopCustomerDetail.tsx:218` |
| customer | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| customer | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| customer | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| customer | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| customer | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| customer | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| customer | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| customer | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| customer | Link | {`/admin/partners/${encodeURIComponent(partnerId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:49` |
| customer | Link | {`/admin/franchises/${encodeURIComponent(franchiseId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:58` |
| customer | ConsoleLink | {shopOrderHref(e.shopOrderId)} | `client/src/pages/admin/machines/CustomerBalance.tsx:105` |
| customer | ConsoleLink | {customerHref(customerId)} | `client/src/pages/admin/machines/shopBits.tsx:48` |
| customer | ConsoleLink | {customerHref(customerId)} | `client/src/pages/admin/machines/shopBits.tsx:78` |
| device-settings | ConsoleLink | {`/${encodeURIComponent(item.sn)}?tab=device`} | `client/src/pages/admin/AdminDeviceSettings.tsx:87` |
| device-settings | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| device-settings | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| device-settings | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| device-settings | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| device-settings | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| discounts | ConsoleLink | {`${copy.href}/new`} | `client/src/pages/admin/AdminMachinePromotions.tsx:133` |
| discounts | ConsoleLink | {href} | `client/src/pages/admin/AdminMachinePromotions.tsx:197` |
| discounts | ConsoleLink | {href} | `client/src/pages/admin/AdminMachinePromotions.tsx:220` |
| discounts | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| discounts | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| discounts | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| discounts | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| discounts | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| discounts | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| discounts | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| discounts | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| discount-new | ConsoleLink | {copy.href} | `client/src/pages/admin/AdminMachinePromotionNew.tsx:36` |
| discount-new | router.push | consoleHref(session.role, `${copy.href}/${encodeURIComponent(saved.promotion.promoId)}`) | `client/src/pages/admin/AdminMachinePromotionNew.tsx:52` |
| discount-new | consoleHref | session.role, `${copy.href}/${encodeURIComponent(saved.promotion.promoId)}` | `client/src/pages/admin/AdminMachinePromotionNew.tsx:52` |
| discount-new | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| discount-new | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| discount-new | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| discount-new | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| discount-new | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| discount-new | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| discount-new | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| discount-new | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| discount | router.push | consoleHref(session.role, copy.href) | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:90` |
| discount | consoleHref | session.role, copy.href | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:90` |
| discount | ConsoleLink | {copy.href} | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:101` |
| discount | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| discount | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| discount | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| discount | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| discount | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| discount | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| discount | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| discount | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| feedback | ConsoleLink | {`/orders/${encodeURIComponent(item.orderId)}`} | `client/src/pages/admin/AdminMachineFeedback.tsx:281` |
| feedback | a | {`mailto:${current.email}`} | `client/src/pages/admin/AdminMachineFeedback.tsx:391` |
| feedback | a | {`tel:${current.phone.replace(/[^\d+]/g, "")}`} | `client/src/pages/admin/AdminMachineFeedback.tsx:400` |
| feedback | ConsoleLink | {`/orders/${encodeURIComponent(current.orderId)}`} | `client/src/pages/admin/AdminMachineFeedback.tsx:410` |
| feedback | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| feedback | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| feedback | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| feedback | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| feedback | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| feedback | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| feedback | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| feedback | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| drinks | ConsoleLink | /goods/new | `client/src/pages/admin/AdminMachineGoods.tsx:187` |
| drinks | ConsoleLink | {editHref} | `client/src/pages/admin/AdminMachineGoods.tsx:307` |
| drinks | ConsoleLink | {editHref} | `client/src/pages/admin/AdminMachineGoods.tsx:340` |
| drinks | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| drinks | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| drinks | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| drinks | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| drinks | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| drinks | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| drinks | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| drinks | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| drink-new | ConsoleLink | /goods | `client/src/pages/admin/AdminMachineGoodNew.tsx:39` |
| drink-new | router.push | consoleHref(session.role, "/goods") | `client/src/pages/admin/AdminMachineGoodNew.tsx:51` |
| drink-new | consoleHref | session.role, "/goods" | `client/src/pages/admin/AdminMachineGoodNew.tsx:51` |
| drink-new | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| drink-new | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| drink-new | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| drink-new | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| drink-new | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| drink-new | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| drink-new | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| drink-new | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| drink-edit | ConsoleLink | /goods | `client/src/pages/admin/AdminMachineGoodEdit.tsx:48` |
| drink-edit | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| drink-edit | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| drink-edit | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| drink-edit | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| drink-edit | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| drink-edit | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| drink-edit | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| drink-edit | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| inventory | ConsoleLink | /inventory/warehouses | `client/src/pages/admin/AdminInventoryStock.tsx:118` |
| inventory | ConsoleLink | /inventory/items | `client/src/pages/admin/AdminInventoryStock.tsx:119` |
| inventory | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| inventory | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| inventory | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| inventory | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| inventory | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| inventory | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| inventory | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| inventory | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| inventory | ConsoleLink | {tab.href} | `client/src/pages/admin/machines/inventoryBits.tsx:22` |
| inventory-costs | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| inventory-costs | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| inventory-costs | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| inventory-costs | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| inventory-costs | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| inventory-costs | ConsoleLink | {tab.href} | `client/src/pages/admin/machines/inventoryBits.tsx:22` |
| inventory-history | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| inventory-history | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| inventory-history | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| inventory-history | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| inventory-history | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| inventory-history | ConsoleLink | {tab.href} | `client/src/pages/admin/machines/inventoryBits.tsx:22` |
| inventory-items | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| inventory-items | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| inventory-items | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| inventory-items | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| inventory-items | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| inventory-items | ConsoleLink | {tab.href} | `client/src/pages/admin/machines/inventoryBits.tsx:22` |
| inventory-warehouses | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| inventory-warehouses | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| inventory-warehouses | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| inventory-warehouses | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| inventory-warehouses | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| inventory-warehouses | ConsoleLink | {tab.href} | `client/src/pages/admin/machines/inventoryBits.tsx:22` |
| logs | router.replace | `${pathname}?${params.toString()}` | `client/src/pages/admin/AdminMachineLogs.tsx:55` |
| logs | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| logs | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| logs | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| logs | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| logs | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| materials | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| materials | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| materials | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| materials | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| materials | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| new-products | ConsoleLink | {`${copy.href}/new`} | `client/src/pages/admin/AdminMachinePromotions.tsx:133` |
| new-products | ConsoleLink | {href} | `client/src/pages/admin/AdminMachinePromotions.tsx:197` |
| new-products | ConsoleLink | {href} | `client/src/pages/admin/AdminMachinePromotions.tsx:220` |
| new-products | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| new-products | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| new-products | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| new-products | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| new-products | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| new-products | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| new-products | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| new-products | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| new-product-new | ConsoleLink | {copy.href} | `client/src/pages/admin/AdminMachinePromotionNew.tsx:36` |
| new-product-new | router.push | consoleHref(session.role, `${copy.href}/${encodeURIComponent(saved.promotion.promoId)}`) | `client/src/pages/admin/AdminMachinePromotionNew.tsx:52` |
| new-product-new | consoleHref | session.role, `${copy.href}/${encodeURIComponent(saved.promotion.promoId)}` | `client/src/pages/admin/AdminMachinePromotionNew.tsx:52` |
| new-product-new | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| new-product-new | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| new-product-new | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| new-product-new | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| new-product-new | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| new-product-new | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| new-product-new | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| new-product-new | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| new-product | router.push | consoleHref(session.role, copy.href) | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:90` |
| new-product | consoleHref | session.role, copy.href | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:90` |
| new-product | ConsoleLink | {copy.href} | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:101` |
| new-product | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| new-product | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| new-product | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| new-product | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| new-product | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| new-product | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| new-product | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| new-product | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| operators | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| operators | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| operators | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| operators | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| operators | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| machine-orders | ConsoleLink | {`/orders/${encodeURIComponent(order.orderId)}`} | `client/src/pages/admin/AdminMachineOrders.tsx:222` |
| machine-orders | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| machine-orders | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| machine-orders | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| machine-orders | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| machine-orders | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| machine-orders | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| machine-orders | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| machine-orders | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| machine-orders | Link | {`/admin/partners/${encodeURIComponent(partnerId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:49` |
| machine-orders | Link | {`/admin/franchises/${encodeURIComponent(franchiseId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:58` |
| machine-order | ConsoleLink | /orders | `client/src/pages/admin/AdminMachineOrderDetail.tsx:70` |
| machine-order | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| machine-order | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| machine-order | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| machine-order | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| machine-order | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| machine-order | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| machine-order | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| machine-order | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| machine-order | Link | {`/admin/partners/${encodeURIComponent(partnerId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:49` |
| machine-order | Link | {`/admin/franchises/${encodeURIComponent(franchiseId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:58` |
| qr | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| qr | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| qr | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| qr | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| qr | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| redeem-codes | ConsoleLink | /redeem-codes/new | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:125` |
| redeem-codes | ConsoleLink | {href} | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:185` |
| redeem-codes | ConsoleLink | {href} | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:217` |
| redeem-codes | ConsoleLink | {`${href}#usage`} | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:220` |
| redeem-codes | ConsoleLink | {shopOrderHref(order)} | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:286` |
| redeem-codes | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| redeem-codes | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| redeem-codes | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| redeem-codes | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| redeem-codes | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| redeem-codes | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| redeem-codes | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| redeem-codes | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| redeem-code-new | ConsoleLink | /redeem-codes | `client/src/pages/admin/AdminMachineRedeemCodeNew.tsx:34` |
| redeem-code-new | router.push | consoleHref(session.role, `/redeem-codes/${encodeURIComponent(saved.code)}`) | `client/src/pages/admin/AdminMachineRedeemCodeNew.tsx:49` |
| redeem-code-new | consoleHref | session.role, `/redeem-codes/${encodeURIComponent(saved.code)}` | `client/src/pages/admin/AdminMachineRedeemCodeNew.tsx:49` |
| redeem-code-new | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| redeem-code-new | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| redeem-code-new | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| redeem-code-new | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| redeem-code-new | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| redeem-code-new | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| redeem-code-new | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| redeem-code-new | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| redeem-code | router.push | consoleHref(session.role, "/redeem-codes") | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:103` |
| redeem-code | consoleHref | session.role, "/redeem-codes" | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:103` |
| redeem-code | ConsoleLink | /redeem-codes | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:115` |
| redeem-code | ConsoleLink | {`/orders/${encodeURIComponent(u.orderId)}`} | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:267` |
| redeem-code | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| redeem-code | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| redeem-code | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| redeem-code | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| redeem-code | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| redeem-code | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| redeem-code | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| redeem-code | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| shop-orders | ConsoleLink | {shopOrderHref(order.shopOrderId)} | `client/src/pages/admin/AdminShopOrders.tsx:170` |
| shop-orders | ConsoleLink | {`/redeem-codes/${encodeURIComponent(free.code)}`} | `client/src/pages/admin/AdminShopOrders.tsx:224` |
| shop-orders | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| shop-orders | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| shop-orders | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| shop-orders | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| shop-orders | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| shop-orders | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| shop-orders | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| shop-orders | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| shop-orders | ConsoleLink | {customerHref(customerId)} | `client/src/pages/admin/machines/shopBits.tsx:48` |
| shop-orders | ConsoleLink | {customerHref(customerId)} | `client/src/pages/admin/machines/shopBits.tsx:78` |
| shop-order | ConsoleLink | /shop-orders | `client/src/pages/admin/AdminShopOrderDetail.tsx:71` |
| shop-order | ConsoleLink | {`/${encodeURIComponent(order.sn)}`} | `client/src/pages/admin/AdminShopOrderDetail.tsx:172` |
| shop-order | ConsoleLink | {`/redeem-codes/${encodeURIComponent(order.code)}`} | `client/src/pages/admin/AdminShopOrderDetail.tsx:182` |
| shop-order | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| shop-order | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| shop-order | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| shop-order | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| shop-order | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| shop-order | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| shop-order | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| shop-order | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| shop-order | ConsoleLink | {customerHref(customerId)} | `client/src/pages/admin/machines/shopBits.tsx:48` |
| shop-order | ConsoleLink | {customerHref(customerId)} | `client/src/pages/admin/machines/shopBits.tsx:78` |
| reports | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| reports | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| reports | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| reports | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| reports | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| reports | Link | {`/admin/partners/${encodeURIComponent(partnerId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:49` |
| reports | Link | {`/admin/franchises/${encodeURIComponent(franchiseId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:58` |
| sync | ConsoleLink | {`/${encodeURIComponent(m.sn)}`} | `client/src/pages/admin/AdminMachineSync.tsx:89` |
| sync | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| sync | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| sync | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| sync | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| sync | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| voices | ConsoleLink | {`/${encodeURIComponent(o.sn)}?tab=voices`} | `client/src/pages/admin/AdminMachineVoices.tsx:156` |
| voices | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| voices | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| voices | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| voices | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| voices | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| voices | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| voices | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| voices | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| unregistered | ConsoleLink | {`/new?sn=${encodeURIComponent(m.sn)}`} | `client/src/pages/admin/AdminMachinesUnregistered.tsx:126` |
| unregistered | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| unregistered | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| unregistered | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| unregistered | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| unregistered | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| machine-detail | ConsoleLink | / | `client/src/pages/admin/AdminMachineDetail.tsx:115` |
| machine-detail | ConsoleLink | {`/logs?sn=${encodeURIComponent(sn)}`} | `client/src/pages/admin/AdminMachineDetail.tsx:151` |
| machine-detail | ConsoleLink | {`/${encodeURIComponent(sn)}/files`} | `client/src/pages/admin/AdminMachineDetail.tsx:160` |
| machine-detail | router.replace | `${pathname}?tab=${entry.id}` | `client/src/pages/admin/AdminMachineDetail.tsx:187` |
| machine-detail | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| machine-detail | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| machine-detail | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| machine-detail | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| machine-detail | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| machine-detail | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| machine-detail | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| machine-detail | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| machine-detail | ConsoleLink | {`/goods/${encodeURIComponent(good.goodsId)}`} | `client/src/pages/admin/machines/MachineGoodsTab.tsx:317` |
| machine-detail | ConsoleLink | {`/feedback?${query}`} | `client/src/pages/admin/machines/RatingLink.tsx:15` |
| machine-detail | ConsoleLink | /voices | `client/src/pages/admin/machines/MachineVoicesTab.tsx:87` |
| machine-detail | Link | {`/admin/partners/${encodeURIComponent(partnerId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:49` |
| machine-detail | Link | {`/admin/franchises/${encodeURIComponent(franchiseId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:58` |
| machine-files | router.replace | `${pathname}?tab=${entry.id}` | `client/src/pages/admin/AdminMachineFiles.tsx:88` |
| machine-files | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| machine-files | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| machine-files | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| machine-files | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| machine-files | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| admin-documents | a | {docUrl(doc)} | `client/src/pages/admin/AdminDocuments.tsx:54` |
| admin-documents | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
| admin-documents | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| admin-documents | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| admin-documents | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| admin-documents | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| admin-documents | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| admin-documents | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| admin-documents | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| admin-franchises-franchise-id | Link | /admin/franchises | `client/src/pages/admin/AdminFranchiseDetail.tsx:85` |
| admin-franchises-franchise-id | a | {`#${owed.section}`} | `client/src/pages/admin/AdminFranchiseDetail.tsx:167` |
| admin-franchises-franchise-id | a | {`#${section.id}`} | `client/src/pages/admin/AdminFranchiseDetail.tsx:187` |
| admin-franchises-franchise-id | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
| admin-franchises-franchise-id | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| admin-franchises-franchise-id | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| admin-franchises-franchise-id | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| admin-franchises-franchise-id | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| admin-franchises-franchise-id | ConsoleLink | {`/orders?${query}`} | `client/src/pages/admin/FranchiseNetworkCard.tsx:41` |
| admin-franchises-franchise-id | ConsoleLink | {`/statistics?${query}`} | `client/src/pages/admin/FranchiseNetworkCard.tsx:44` |
| admin-franchises-franchise-id | ConsoleLink | {`/${encodeURIComponent(sn)}?tab=owner`} | `client/src/pages/admin/FranchiseNetworkCard.tsx:128` |
| admin-franchises-franchise-id | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| admin-franchises-franchise-id | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| admin-franchises-franchise-id | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| admin-franchises-franchise-id | Link | {`/admin/partners/${encodeURIComponent(partnerId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:49` |
| admin-franchises-franchise-id | Link | {`/admin/franchises/${encodeURIComponent(franchiseId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:58` |
| admin-franchises-new | Link | /admin/franchises | `client/src/pages/admin/AdminInviteFranchise.tsx:71` |
| admin-franchises-new | Link | {`/admin/franchises/${result.franchiseId}`} | `client/src/pages/admin/AdminInviteFranchise.tsx:143` |
| admin-franchises-new | Link | /admin/franchises | `client/src/pages/admin/AdminInviteFranchise.tsx:151` |
| admin-franchises-new | router.push | "/admin/franchises" | `client/src/pages/admin/AdminInviteFranchise.tsx:387` |
| admin-franchises-new | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
| admin-franchises-new | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| admin-franchises-new | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| admin-franchises-new | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| admin-franchises-new | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| admin-franchises | Link | /admin/franchises/new | `client/src/pages/admin/AdminFranchises.tsx:184` |
| admin-franchises | Link | {`/admin/franchises/${row.franchiseId}`} | `client/src/pages/admin/AdminFranchises.tsx:381` |
| admin-franchises | Link | {`/admin/franchises/${row.triage.franchiseId}`} | `client/src/pages/admin/AdminFranchiseApplications.tsx:362` |
| admin-franchises | Link | {inviteHrefForApplication(row)} | `client/src/pages/admin/AdminFranchiseApplications.tsx:377` |
| admin-franchises | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
| admin-franchises | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| admin-franchises | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| admin-franchises | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| admin-franchises | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| admin-gyms-gym-id | Link | /admin/gyms | `client/src/pages/admin/AdminGymDetail.tsx:94` |
| admin-gyms-gym-id | a | #offboarding | `client/src/pages/admin/AdminGymDetail.tsx:166` |
| admin-gyms-gym-id | a | {`#${section.id}`} | `client/src/pages/admin/AdminGymDetail.tsx:183` |
| admin-gyms-gym-id | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
| admin-gyms-gym-id | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| admin-gyms-gym-id | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| admin-gyms-gym-id | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| admin-gyms-gym-id | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| admin-gyms-gym-id | ConsoleLink | {`${machinePath}?tab=owner`} | `client/src/pages/admin/GymFranchiseCard.tsx:74` |
| admin-gyms-gym-id | ConsoleLink | {`/orders?partnerId=${encodeURIComponent(gym.gymId)}`} | `client/src/pages/admin/GymFranchiseCard.tsx:83` |
| admin-gyms-gym-id | ConsoleLink | {`/statistics?partnerId=${encodeURIComponent(gym.gymId)}`} | `client/src/pages/admin/GymFranchiseCard.tsx:86` |
| admin-gyms-gym-id | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| admin-gyms-gym-id | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| admin-gyms-gym-id | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| admin-gyms-gym-id | Link | {`/admin/partners/${encodeURIComponent(partnerId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:49` |
| admin-gyms-gym-id | Link | {`/admin/franchises/${encodeURIComponent(franchiseId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:58` |
| admin-gyms-new | Link | /admin/gyms | `client/src/pages/admin/AdminInviteGym.tsx:83` |
| admin-gyms-new | Link | {`/admin/gyms/${result.gymId}`} | `client/src/pages/admin/AdminInviteGym.tsx:160` |
| admin-gyms-new | Link | /admin/gyms | `client/src/pages/admin/AdminInviteGym.tsx:165` |
| admin-gyms-new | router.push | "/admin/gyms" | `client/src/pages/admin/AdminInviteGym.tsx:412` |
| admin-gyms-new | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
| admin-gyms-new | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| admin-gyms-new | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| admin-gyms-new | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| admin-gyms-new | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| admin-gyms | Link | /admin/gyms/new | `client/src/pages/admin/AdminGyms.tsx:143` |
| admin-gyms | Link | {`/admin/gyms/${row.gymId}`} | `client/src/pages/admin/AdminGyms.tsx:239` |
| admin-gyms | Link | {`/admin/gyms/${row.gymId}`} | `client/src/pages/admin/AdminGyms.tsx:319` |
| admin-gyms | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
| admin-gyms | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| admin-gyms | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| admin-gyms | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| admin-gyms | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| admin-inbox | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
| admin-inbox | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| admin-inbox | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| admin-inbox | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| admin-inbox | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| admin-leads | a | {`mailto:${lead.email}`} | `client/src/pages/admin/AdminLeads.tsx:352` |
| admin-leads | Link | {lead.next.href} | `client/src/pages/admin/AdminLeads.tsx:424` |
| admin-leads | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
| admin-leads | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| admin-leads | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| admin-leads | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| admin-leads | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| admin-login | router.replace | "/admin" | `client/src/pages/admin/AdminLogin.tsx:65` |
| admin-login | router.push | "/admin" | `client/src/pages/admin/AdminLogin.tsx:84` |
| admin-login | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
| admin | Link | /admin/gyms/new | `client/src/pages/admin/AdminHome.tsx:147` |
| admin | Link | /admin/gyms | `client/src/pages/admin/AdminHome.tsx:190` |
| admin | router.push | href | `client/src/pages/admin/AdminHome.tsx:265` |
| admin | Link | {href} | `client/src/pages/admin/AdminHome.tsx:267` |
| admin | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
| admin | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| admin | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| admin | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| admin | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| admin | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| admin | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| admin | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| admin-partners-partner-id | router.replace | `/admin/partners/${encodeURIComponent(partnerId)}?tab=${next}`, { scroll: false } | `client/src/pages/admin/AdminPartnerDetail.tsx:70` |
| admin-partners-partner-id | Link | /admin/partners | `client/src/pages/admin/AdminPartnerDetail.tsx:77` |
| admin-partners-partner-id | Link | {`/admin/partners/${encodeURIComponent(partner.partnerId)}/view/console`} | `client/src/pages/admin/AdminPartnerDetail.tsx:96` |
| admin-partners-partner-id | Link | {`/admin/partners/${encodeURIComponent(partner.partnerId)}/view/portal`} | `client/src/pages/admin/AdminPartnerDetail.tsx:104` |
| admin-partners-partner-id | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
| admin-partners-partner-id | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| admin-partners-partner-id | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| admin-partners-partner-id | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| admin-partners-partner-id | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| admin-partners-partner-id | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| admin-partners-partner-id | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| admin-partners-partner-id | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| admin-partners-partner-id | Link | {consoleHref("admin", `/${encodeURIComponent(m.sn)}`)} | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:97` |
| admin-partners-partner-id | consoleHref | "admin", `/${encodeURIComponent(m.sn)}` | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:97` |
| admin-partners-partner-id | Link | {consoleHref("admin", "/materials")} | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:98` |
| admin-partners-partner-id | consoleHref | "admin", "/materials" | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:98` |
| admin-partners-partner-id | Link | {href} | `client/src/pages/admin/partners/PartnerOnboardingTab.tsx:42` |
| admin-partners-partner-id-view-portal | router.replace | "/login" | `client/src/pages/gym/GymDashboard.tsx:221` |
| admin-partners-partner-id-view-portal | router.replace | "/login" | `client/src/pages/gym/GymDashboard.tsx:235` |
| admin-partners-partner-id-view-portal | router.replace | "/login" | `client/src/pages/gym/GymDashboard.tsx:263` |
| admin-partners-partner-id-view-portal | router.replace | consoleHref("partner") | `client/src/pages/gym/GymDashboard.tsx:269` |
| admin-partners-partner-id-view-portal | consoleHref | "partner" | `client/src/pages/gym/GymDashboard.tsx:269` |
| admin-partners-partner-id-view-portal | Link | / | `client/src/pages/gym/GymDashboard.tsx:661` |
| admin-partners-partner-id-view-portal | a | {statement.documentUrl} | `client/src/pages/gym/GymDashboard.tsx:1285` |
| admin-partners-partner-id-view-portal | a | {snapshot.deposit.paymentUrl} | `client/src/pages/gym/GymDashboard.tsx:1370` |
| admin-partners-partner-id-view-portal | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| admin-partners-partner-id-view-portal | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| admin-partners-partner-id-view-portal | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| admin-partners-partner-id-view-portal | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| admin-partners-partner-id-view-portal | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| admin-partners-partner-id-view-portal | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| admin-partners-partner-id-view-portal | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| admin-partners-partner-id-view-portal | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
| admin-partners-partner-id-view-portal | Link | {consoleHref("partner")} | `client/src/pages/gym/portalCards.tsx:68` |
| admin-partners-partner-id-view-portal | consoleHref | "partner" | `client/src/pages/gym/portalCards.tsx:69` |
| admin-partners-partner-id-view-portal | router.replace | `${consoleHref(viewerRole, path \|\| "/")}${window.location.search}` | `client/src/pages/admin/machines/ConsolePage.tsx:78` |
| admin-partners-partner-id-view-portal | consoleHref | viewerRole, path \|\| "/" | `client/src/pages/admin/machines/ConsolePage.tsx:78` |
| admin-partners-partner-id-view-portal | Link | {`/admin/partners/${encodeURIComponent(partner.partnerId)}`} | `client/src/pages/admin/partners/ViewAsFrame.tsx:38` |
| admin-partners-partner-id-view-portal | Link | {`/admin/partners/${encodeURIComponent(partnerId)}`} | `client/src/pages/admin/partners/ViewAsFrame.tsx:90` |
| admin-partners-new | router.push | `/admin/partners/${id}${inviteNow ? "" : "?tab=onboarding"}` | `client/src/pages/admin/AdminPartnerNew.tsx:62` |
| admin-partners-new | Link | /admin/partners | `client/src/pages/admin/AdminPartnerNew.tsx:69` |
| admin-partners-new | Link | /admin/partners | `client/src/pages/admin/AdminPartnerNew.tsx:138` |
| admin-partners-new | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
| admin-partners-new | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| admin-partners-new | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| admin-partners-new | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| admin-partners-new | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| admin-partners | Link | /admin/franchises | `client/src/pages/admin/AdminPartners.tsx:81` |
| admin-partners | Link | {`/admin/partners/new${type === "all" ? "" : `?type=${type}`}`} | `client/src/pages/admin/AdminPartners.tsx:87` |
| admin-partners | Link | {`/admin/partners/${encodeURIComponent(row.partnerId)}`} | `client/src/pages/admin/AdminPartners.tsx:145` |
| admin-partners | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
| admin-partners | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| admin-partners | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| admin-partners | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| admin-partners | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| franchise-dashboard | router.replace | "/login" | `client/src/pages/franchise/FranchiseDashboard.tsx:252` |
| franchise-dashboard | router.replace | "/login" | `client/src/pages/franchise/FranchiseDashboard.tsx:259` |
| franchise-dashboard | MetricCard | {consoleHref("franchise", "/statistics")} | `client/src/pages/franchise/FranchiseDashboard.tsx:319` |
| franchise-dashboard | consoleHref | "franchise", "/statistics" | `client/src/pages/franchise/FranchiseDashboard.tsx:323` |
| franchise-dashboard | MetricCard | {consoleHref("franchise")} | `client/src/pages/franchise/FranchiseDashboard.tsx:370` |
| franchise-dashboard | consoleHref | "franchise" | `client/src/pages/franchise/FranchiseDashboard.tsx:370` |
| franchise-dashboard | Link | {href} | `client/src/pages/franchise/FranchiseDashboard.tsx:696` |
| franchise-dashboard | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| franchise-dashboard | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| franchise-dashboard | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| franchise-dashboard | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| franchise-dashboard | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| franchise-dashboard | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| franchise-dashboard | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| franchise-dashboard | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| franchise-dashboard-record | MetricCard | {consoleHref("franchise", "/statistics")} | `client/src/pages/franchise/FranchiseDashboard.tsx:319` |
| franchise-dashboard-record | consoleHref | "franchise", "/statistics" | `client/src/pages/franchise/FranchiseDashboard.tsx:323` |
| franchise-dashboard-record | MetricCard | {consoleHref("franchise")} | `client/src/pages/franchise/FranchiseDashboard.tsx:370` |
| franchise-dashboard-record | consoleHref | "franchise" | `client/src/pages/franchise/FranchiseDashboard.tsx:370` |
| franchise-dashboard-record | Link | {href} | `client/src/pages/franchise/FranchiseDashboard.tsx:696` |
| franchise-dashboard-record | ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| franchise-dashboard-record | consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| franchise-dashboard-record | Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| franchise-dashboard-record | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| franchise-dashboard-record | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| franchise-dashboard-record | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| franchise-dashboard-record | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| franchise-dashboard-record | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| partner-dashboard | Link | / | `client/src/pages/gym/GymDashboard.tsx:661` |
| partner-dashboard | a | {statement.documentUrl} | `client/src/pages/gym/GymDashboard.tsx:1285` |
| partner-dashboard | a | {snapshot.deposit.paymentUrl} | `client/src/pages/gym/GymDashboard.tsx:1370` |
| partner-dashboard | Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| partner-dashboard | Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| partner-dashboard | router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| partner-dashboard | consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| partner-dashboard | router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| partner-dashboard | router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| partner-dashboard | router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| partner-dashboard | router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
| partner-dashboard | Link | {consoleHref("partner")} | `client/src/pages/gym/portalCards.tsx:68` |
| partner-dashboard | consoleHref | "partner" | `client/src/pages/gym/portalCards.tsx:69` |
<!-- /dashboard-workflow-audit:generated -->
