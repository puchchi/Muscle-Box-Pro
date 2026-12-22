# Machine orders

## Reviewed purpose and routes

Read every machine drink order newest first, distinguish made/dispensed/refunded
states, open an order and export filtered records. Admin `/admin/orders`;
other consoles append `/orders`. `orders.view` gates the page.
Evidence: `client/src/pages/admin/AdminMachineOrders.tsx:132`.
No create/edit/delete/refund control exists on this list.

| Widget | Test ID | Action/visibility | Evidence in AdminMachineOrders.tsx |
| --- | --- | --- | --- |
| Export CSV | `button-export-orders` | Fetches all filtered pages up to `ORDERS_EXPORT_MAX`; disabled during export or settled empty list | `:92`, `:137` |
| Error / export truncation note | `orders-error`, `orders-export-note` | Failed request / newest-order cap with narrowing advice | `:149` |
| Order number / Machine / Drink text filters | `filter-order`, `filter-machine`, `filter-goods` | Draft only until Search | `:163` |
| Payment / status / review selects | `filter-pay`, `filter-status`, `filter-review` | Review means made-after-refund | `:166` |
| Franchise / Partner selects | `filter-franchise`, `filter-partner` | Admin-only shared lookup; initializes from URL | `:79`, `:190`; `machines/ownerBits.tsx:104` |
| From / To date-time | `filter-from`, `filter-to` | To defaults time to 23:59 | `:198` |
| Search / Reset | `machine-filters`, `button-search`, `button-reset` | Applies draft; Reset removes owner filters too | `:156`; `machines/MachinesUi.tsx:96` |
| Orders table | `orders-table`, `row-order-${order.orderId}` | Time, order, machine, owner, drink, amount, payment, status | `:203` |
| Order number link | none | Opens order detail | `:225` |
| Owner links | none | Admin-only links; other roles see names | `:240`; `machines/ownerBits.tsx:45` |
| Status/review/dispense indicators | `status-${order.orderId}`, `review-${order.orderId}`, `undispensed-${order.orderId}` | Hints for unknown/cancelled/made-after-refund; failure detail | `:252`, `:263`, `:272` |
| Load more | `button-load-more` | Appends next cursor page, not numbered pagination | `:271`; `machines/MachinesUi.tsx:441` |
| Empty/loading | `no-data` | No rows or Loading | `:216`; `machines/MachinesUi.tsx:314` |

Calls: `fetchOrders(filters,cursor)` -> `GET /orders`; `fetchAllOrders`
uses that same API with limit 100 and caps the CSV locally
(`client/src/lib/adminMachineApi.ts:242`). Owner metadata is a separate
franchiseAdmin read. CSV is saved locally.

Only owner IDs hydrate from the query string; machine/drink/time/status do not.
Machine and drink cells are text, requiring sidebar round trips to inspect them.
Related: [Machine order](machine-order.md), [Reports](reports.md),
[Machine detail](machine-detail.md), [Drinks](drinks.md),
[Website orders](shop-orders.md). Machine and website orders are different APIs.

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `orders`; admin /admin/orders, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): Every drink ordered on a machine, newest first. Times are IST.. Page source: `client/src/pages/admin/AdminMachineOrders.tsx`. Permission: "orders.view". Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| MachinesHeader | Machine orders | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:132` |
| Button | not explicit | button-export-orders | onClick={() => void exportCsv()} | disabled={exporting \|\| (rows.length === 0 && !loading)} | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:136` |
| ProblemPanel | not explicit | orders-error | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:149` |
| WarningPanel | not explicit | orders-export-note | none | exportNote | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:152` |
| FilterBar | not explicit | none | onSearch={() => setFilters(toFilters(draft))}; onReset={() => { setDraft(EMPTY); setFilters({}); }} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:156` |
| TextFilter | Order number | filter-order | onChange={set("orderId")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:163` |
| TextFilter | Machine | filter-machine | onChange={set("machine")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:164` |
| TextFilter | Drink name | filter-goods | onChange={set("goodsName")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:165` |
| SelectFilter | Payment method | filter-pay | onChange={set("payMethod")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:166` |
| SelectFilter | Order status | filter-status | onChange={set("status")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:173` |
| SelectFilter | Review | filter-review | onChange={set("review")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:180` |
| OwnerSelectFilters | not explicit | none | onFranchise={set("franchiseId")}; onPartner={set("partnerId")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:190` |
| DateTimeFilter | From | filter-from | onChange={set("from")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:198` |
| DateTimeFilter | To | filter-to | onChange={set("to")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:199` |
| DataTable | not explicit | orders-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:203` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:204` |
| Col | Time | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:205` |
| Col | Order | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:206` |
| Col | Machine | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:207` |
| Col | Owner | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:208` |
| Col | Drink | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:209` |
| Col | Amount | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:210` |
| Col | Payment | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:211` |
| Col | Status | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:212` |
| tr | not explicit | {`row-order-${order.orderId}`} | none | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:219` |
| span | {order.status === "unknown" ? UNKNOWN_HINT : order.status === "cancelled" ? CANCELLED_HINT : undefined} | none | none | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:244` |
| Pill | not explicit | {`status-${order.orderId}`} | none | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:245` |
| span | {NEEDS_REVIEW_HINT} | none | none | order.madeAfterRefund; rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:250` |
| Pill | not explicit | {`review-${order.orderId}`} | none | order.madeAfterRefund; rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:251` |
| LoadMore | not explicit | none | onClick={() => page(cursor)} | cursor | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:263` |
| span | {order.failReason} | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:271` |
| span | Dispense not confirmed | {`undispensed-${order.orderId}`} | none | order.dispensed (false branch) | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:280` |
| span | not explicit | shell-brand-role | none | label | dependency candidate | `client/src/pages/admin/machines/MachinesShell.tsx:134` |
| div | not explicit | machines-no-access | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesShell.tsx:173` |
| Shell | not explicit | none | onSignOut={registration?.onSignOut} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesShell.tsx:226` |
| div | {group.label} | {`machines-nav-group-${i}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesShell.tsx:259` |
| Link | not explicit | {`machines-tab-${id}`} | onClick={onNavigate} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| span | not explicit | badge-new-feedback | none | id === "feedback" && newFeedback > 0 | dependency candidate | `client/src/pages/admin/machines/MachinesShell.tsx:280` |
| Link | not explicit | link-back-to-admin | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| button | Open menu | button-open-menu | onClick={() => setMenuOpen(true)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesShell.tsx:341` |
| Link | not explicit | link-site-home | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| Link | not explicit | link-site-home | none | !bare | dependency candidate | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| ShellTopBar | not explicit | none | onSignOut={handleSignOut} | !bare | dependency candidate | `client/src/pages/admin/machines/MachinesShell.tsx:393` |
| Crumb | Details | none | none | section === "account" (true branch); !bare | dependency candidate | `client/src/pages/admin/machines/MachinesShell.tsx:403` |
| Crumb | {crumbItem.label} | none | none | crumbGroup && crumbItem; section === "account" (false branch); !bare | dependency candidate | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| Sheet | not explicit | none | onOpenChange={setMenuOpen} | !bare | dependency candidate | `client/src/pages/admin/machines/MachinesShell.tsx:420` |
| p | not explicit | drawer-account | none | !bare | dependency candidate | `client/src/pages/admin/machines/MachinesShell.tsx:425` |
| NavGroups | not explicit | none | onNavigate={() => setMenuOpen(false)} | !bare | dependency candidate | `client/src/pages/admin/machines/MachinesShell.tsx:431` |
| nav | Breadcrumb | shell-crumb | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/ShellTopBar.tsx:17` |
| Link | not explicit | shell-crumb-group | none | href (true branch) | dependency candidate | `client/src/pages/admin/ShellTopBar.tsx:19` |
| span | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/ShellTopBar.tsx:56` |
| span | {name} | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/ShellTopBar.tsx:57` |
| button | Sign out | button-signout | onClick={onClick} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/ShellTopBar.tsx:68` |
| button | {`Account menu for ${name}`} | button-account-menu | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/ShellTopBar.tsx:97` |
| AccountChip | not explicit | {nameTestId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/ShellTopBar.tsx:103` |
| span | not explicit | account-note | none | note | dependency candidate | `client/src/pages/admin/ShellTopBar.tsx:113` |
| Link | Account details | menu-account | none | accountHref | dependency candidate | `client/src/pages/admin/ShellTopBar.tsx:121` |
| DropdownMenuItem | Sign out | button-signout | onSelect={onSignOut} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/ShellTopBar.tsx:127` |
| button | {`Switch to ${PORTAL_NAME[role]}`} | button-switch-portal | onClick={() => { switchPartnerPortal(role); forgetVerifiedViewer(); router.push(signedInHome(role)); }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/ShellTopBar.tsx:150` |
| AccountMenu | not explicit | none | onSignOut={onSignOut} | accountMenu && name (true branch) | dependency candidate | `client/src/pages/admin/ShellTopBar.tsx:196` |
| AccountChip | not explicit | {nameTestId} | none | name; accountMenu && name (false branch) | dependency candidate | `client/src/pages/admin/ShellTopBar.tsx:199` |
| SignOutButton | not explicit | none | onClick={onSignOut} | accountMenu && name (false branch) | dependency candidate | `client/src/pages/admin/ShellTopBar.tsx:200` |
| ConsoleLink | not explicit | link-back | none | back | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| h1 | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:40` |
| ErrorPanel | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:96` |
| form | not explicit | machine-filters | onSubmit={(event) => { event.preventDefault(); onSearch(); }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:114` |
| Button | Search | button-search | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:124` |
| Button | Reset | button-reset | onClick={onReset} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:127` |
| Input | not explicit | {testId} | onChange={(event) => onChange(event.target.value)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:164` |
| Input | {`${label} date`} | {`${testId}-date`} | onChange={(event) => onChange(event.target.value ? `${event.target.value}T${time \|\| defaultTime}` : "")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:194` |
| Input | {`${label} time`} | {`${testId}-time`} | onChange={(event) => onChange(`${date}T${event.target.value \|\| defaultTime}`)} | disabled={!date} | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:202` |
| select | not explicit | {testId} | onChange={(event) => onChange(event.target.value)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:232` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:260` |
| table | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:261` |
| td | not explicit | no-data | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:313` |
| div | not explicit | pager | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:345` |
| span | Total | pager-total | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:346` |
| select | Rows per page | pager-size | onChange={(event) => onPageSize(Number(event.target.value))} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:347` |
| PageButton | Previous page | pager-prev | onClick={() => onPage(page - 1)} | disabled={page <= 1} | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:361` |
| PageButton | {`Page ${n}`} | {`pager-page-${n}`} | onClick={() => onPage(n)} | n === null (false branch) | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:370` |
| PageButton | Next page | pager-next | onClick={() => onPage(page + 1)} | disabled={page >= pages} | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:375` |
| Input | Go to | pager-goto | onChange={(event) => setGoTo(event.target.value)}; onKeyDown={(event) => { if (event.key === "Enter") jump(); }}; onBlur={() => goTo && jump()} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:381` |
| button | {label} | {testId} | onClick={onClick} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:425` |
| Button | not explicit | button-load-more | onClick={onClick} | disabled={loading} | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:444` |
| img | not explicit | none | onError={() => setBroken(true)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:472` |
| Dialog | not explicit | none | onOpenChange={(next) => !next && onClose()} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:511` |
| DialogContent | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:513` |
| MachineDialog | {title} | {testId} | onClose={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:550` |
| Button | Cancel | none | onClick={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:558` |
| Button | not explicit | {`${testId}-confirm`} | onClick={onConfirm} | disabled={busy} | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:561` |
| section | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:39` |
| h2 | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:53` |
| dd | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:112` |
| p | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:142` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:167` |
| ul | not explicit | {issuesTestId} | none | issues.length > 0 | dependency candidate | `client/src/pages/admin/AdminUi.tsx:176` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:192` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:226` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:252` |
| Metric | {label} | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:310` |
| div | not explicit | {`${testId}-unavailable`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:311` |
| p | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:325` |
| button | not explicit | {testId} | onClick={onClick} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:360` |
| button | not explicit | {`sort-${sortKey}`} | onClick={() => onSort(sortKey)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:420` |
| span | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:462` |
| p | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/WarningPanel.tsx:3` |
| Pill | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:20` |
| SelectFilter | Franchise | filter-franchise | onChange={onFranchise} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:102` |
| SelectFilter | Partner | filter-partner | onChange={onPartner} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:109` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| fetchAllOrders | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/AdminMachineOrders.tsx:96` | `client/src/lib/adminMachineApi.ts:248` |
| fetchOrders | GET | /orders${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/AdminMachineOrders.tsx:111` | `client/src/lib/adminMachineApi.ts:245` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |
| fetchOwnerChoices | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/ownerBits.tsx:72` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:133` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| ConsoleLink | {`/orders/${encodeURIComponent(order.orderId)}`} | `client/src/pages/admin/AdminMachineOrders.tsx:222` |
| consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
| consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| Link | {`/admin/partners/${encodeURIComponent(partnerId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:49` |
| Link | {`/admin/franchises/${encodeURIComponent(franchiseId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:58` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): [machine-order](machine-order.md).

### Permission and role checks

| Expression | Evidence |
| --- | --- |

### Read dependencies

- `client/src/pages/admin/AdminMachineOrders.tsx`
- `client/src/pages/admin/machines/ConsoleLink.tsx`
- `client/src/pages/admin/machines/consolePaths.ts`
- `client/src/pages/admin/machines/viewer.tsx`
- `client/src/pages/admin/useAdminGuard.ts`
- `client/src/pages/admin/AdminShell.tsx`
- `client/src/pages/admin/adminFormat.ts`
- `client/src/pages/admin/machines/consoleHost.ts`
- `client/src/pages/admin/machines/MachinesShell.tsx`
- `client/src/pages/admin/ShellTopBar.tsx`
- `client/src/pages/admin/machines/newFeedbackCount.ts`
- `client/src/pages/admin/machines/MachinesUi.tsx`
- `client/src/pages/admin/AdminUi.tsx`
- `client/src/pages/admin/machines/orderLabels.ts`
- `client/src/pages/admin/machines/csv.ts`
- `client/src/pages/admin/machines/statsRules.ts`
- `client/src/pages/admin/machines/WarningPanel.tsx`
- `client/src/pages/admin/machines/ownerBits.tsx`
- `client/src/pages/admin/machines/ownerRules.ts`
<!-- /dashboard-workflow-audit:generated -->
