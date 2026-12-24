# Machine orders

## Reviewed purpose and routes

Read machine drink orders newest first, open one and export filtered records. Admin `/admin/orders`; other consoles append `/orders`. Gate `orders.view`. Evidence: `client/src/pages/admin/AdminMachineOrders.tsx`. No create/edit/delete/refund control.

| Widget | Test ID | Action/visibility | Line |
| --- | --- | --- | --- |
| Export CSV | `button-export-orders` | All filtered pages up to a cap; disabled while exporting or when the settled list is empty | `:175` |
| Error / cap note | `orders-error`, `orders-export-note` | Retry offered only for page loads | `:182` |
| Filters | `filter-order`, `filter-machine`, `filter-goods`, `filter-pay`, `filter-status`, `filter-review`, `filter-franchise`, `filter-partner`, `filter-from`, `filter-to` (`-date`/`-time`) | Draft until Search; owner selects admin-only; To time defaults 23:59 | `:196-232` |
| Search / Reset | `machine-filters`, `button-search`, `button-reset` | Apply / clear | `machines/MachinesUi.tsx` |
| Table | `orders-table`, `row-order-<id>` | Time, Order, Machine, Owner, Drink, Amount, Payment, Status | `:236-252` |
| Links | — | Order number opens [detail](machine-order.md); machine (`machines.list.view`), drink (`goodsLibrary.view`), redeem code (`redeemCodes.view`) are plain text without permission; owner links admin-only | `:255-283` |
| Indicators | `status-<id>`, `review-<id>`, `undispensed-<id>` | Hints and failure detail | |
| Load more | `button-load-more` | Next cursor page | `:308` |

All filters are read from and written to the URL: `order`, `machine`, `drink`, `pay`, `status`, `review=true`, `from`, `to`, `franchiseId`, `partnerId` (`:65-115`).

API: `fetchOrders(filters, cursor)` (`GET /orders`); `fetchAllOrders` pages the same API; CSV is built in the browser. Related: [Reports](reports.md), [Machine detail](machine-detail.md), [Drinks](drinks.md), [Website orders](shop-orders.md) (a different API).

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `orders`; admin /admin/orders, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): Every drink ordered on a machine, newest first. Times are IST.. Page source: `client/src/pages/admin/AdminMachineOrders.tsx`. Permission: "orders.view". Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| MachinesHeader | Machine orders | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:167` |
| Button | not explicit | button-export-orders | onClick={() => void exportCsv()} | disabled={exporting \|\| (rows.length === 0 && !loading)} | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:171` |
| ProblemPanel | not explicit | orders-error | onRetry={retryFrom ? () => void page(retryFrom.from) : undefined} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:184` |
| WarningPanel | not explicit | orders-export-note | none | exportNote | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:187` |
| FilterBar | not explicit | none | onSearch={() => setFilters(toFilters(draft))}; onReset={() => { setDraft(EMPTY); setFilters({}); }} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:191` |
| TextFilter | Order number | filter-order | onChange={set("orderId")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:198` |
| TextFilter | Machine | filter-machine | onChange={set("machine")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:199` |
| TextFilter | Drink name | filter-goods | onChange={set("goodsName")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:200` |
| SelectFilter | Payment method | filter-pay | onChange={set("payMethod")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:201` |
| SelectFilter | Order status | filter-status | onChange={set("status")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:208` |
| SelectFilter | Review | filter-review | onChange={set("review")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:215` |
| OwnerSelectFilters | not explicit | none | onFranchise={set("franchiseId")}; onPartner={set("partnerId")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:225` |
| DateTimeFilter | From | filter-from | onChange={set("from")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:233` |
| DateTimeFilter | To | filter-to | onChange={set("to")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:234` |
| DataTable | not explicit | orders-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:238` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:239` |
| Col | Time | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:240` |
| Col | Order | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:241` |
| Col | Machine | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:242` |
| Col | Owner | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:243` |
| Col | Drink | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:244` |
| Col | Amount | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:245` |
| Col | Payment | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:246` |
| Col | Status | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:247` |
| tr | not explicit | {`row-order-${order.orderId}`} | none | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:254` |
| span | {order.status === "unknown" ? UNKNOWN_HINT : order.status === "cancelled" ? CANCELLED_HINT : undefined} | none | none | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:291` |
| Pill | not explicit | {`status-${order.orderId}`} | none | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:292` |
| span | {NEEDS_REVIEW_HINT} | none | none | order.madeAfterRefund; rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:297` |
| Pill | not explicit | {`review-${order.orderId}`} | none | order.madeAfterRefund; rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:298` |
| LoadMore | not explicit | none | onClick={() => page(cursor)} | cursor | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:310` |
| span | {order.failReason} | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:318` |
| span | Dispense not confirmed | {`undispensed-${order.orderId}`} | none | order.dispensed (false branch) | root JSX | `client/src/pages/admin/AdminMachineOrders.tsx:327` |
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
| ConsoleLink | not explicit | link-back | none | back | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| h1 | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:41` |
| ErrorPanel | not explicit | {testId} | onRetry={onRetry} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:97` |
| form | not explicit | machine-filters | onSubmit={(event) => { event.preventDefault(); onSearch(); }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:115` |
| Button | Search | button-search | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:125` |
| Button | Reset | button-reset | onClick={onReset} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:128` |
| Input | not explicit | {testId} | onChange={(event) => onChange(event.target.value)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:165` |
| Input | {`${label} date`} | {`${testId}-date`} | onChange={(event) => onChange(event.target.value ? `${event.target.value}T${time \|\| defaultTime}` : "")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:195` |
| Input | {`${label} time`} | {`${testId}-time`} | onChange={(event) => onChange(`${date}T${event.target.value \|\| defaultTime}`)} | disabled={!date} | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:203` |
| select | not explicit | {testId} | onChange={(event) => onChange(event.target.value)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:233` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:261` |
| table | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:262` |
| td | not explicit | no-data | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:314` |
| div | not explicit | pager | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:346` |
| span | Total | pager-total | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:347` |
| select | Rows per page | pager-size | onChange={(event) => onPageSize(Number(event.target.value))} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:348` |
| PageButton | Previous page | pager-prev | onClick={() => onPage(page - 1)} | disabled={page <= 1} | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:362` |
| PageButton | {`Page ${n}`} | {`pager-page-${n}`} | onClick={() => onPage(n)} | n === null (false branch) | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:371` |
| PageButton | Next page | pager-next | onClick={() => onPage(page + 1)} | disabled={page >= pages} | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:376` |
| Input | Go to | pager-goto | onChange={(event) => setGoTo(event.target.value)}; onKeyDown={(event) => { if (event.key === "Enter") jump(); }}; onBlur={() => goTo && jump()} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:382` |
| button | {label} | {testId} | onClick={onClick} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:426` |
| Button | not explicit | button-load-more | onClick={onClick} | disabled={loading} | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:445` |
| img | not explicit | none | onError={() => setBroken(true)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:473` |
| Button | not explicit | none | onClick={useContext(DialogDismiss)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:496` |
| Dialog | not explicit | none | onOpenChange={(next) => !next && dismiss()} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:528` |
| DialogContent | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:530` |
| MachineDialog | {title} | {testId} | onClose={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:569` |
| Button | Cancel | none | onClick={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:577` |
| Button | not explicit | {`${testId}-confirm`} | onClick={onConfirm} | disabled={busy} | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:580` |
| section | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:39` |
| h2 | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:53` |
| dd | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:112` |
| p | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:142` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:169` |
| ul | not explicit | {issuesTestId} | none | issues.length > 0 | dependency candidate | `client/src/pages/admin/AdminUi.tsx:178` |
| button | Try again | {`${testId}-retry`} | onClick={onRetry} | onRetry | dependency candidate | `client/src/pages/admin/AdminUi.tsx:187` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:204` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:238` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:264` |
| Metric | {label} | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:322` |
| div | not explicit | {`${testId}-unavailable`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:323` |
| p | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:337` |
| button | not explicit | {testId} | onClick={onClick} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:372` |
| button | not explicit | {`sort-${sortKey}`} | onClick={() => onSort(sortKey)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:432` |
| span | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:474` |
| p | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/WarningPanel.tsx:3` |
| Pill | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:20` |
| SelectFilter | Franchise | filter-franchise | onChange={onFranchise} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:113` |
| SelectFilter | Partner | filter-partner | onChange={onPartner} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:120` |
| p | Couldn&apos;t load franchises and partners. | owner-choices-error | none | choices?.error | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:128` |
| button | Try again | owner-choices-retry | onClick={choices.retry} | choices?.error | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:130` |
| ConsoleLink | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/entityLinks.tsx:24` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| fetchAllOrders | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/AdminMachineOrders.tsx:122` | `client/src/lib/adminMachineApi.ts:248` |
| fetchOrders | GET | /orders${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/AdminMachineOrders.tsx:144` | `client/src/lib/adminMachineApi.ts:245` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |
| fetchOwnerChoices | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/ownerBits.tsx:75` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:133` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| ConsoleLink | {`/orders/${encodeURIComponent(order.orderId)}`} | `client/src/pages/admin/AdminMachineOrders.tsx:257` |
| GatedLink | {machinePath(order.sn)} | `client/src/pages/admin/AdminMachineOrders.tsx:262` |
| GatedLink | {`/goods/${encodeURIComponent(order.goodsId)}`} | `client/src/pages/admin/AdminMachineOrders.tsx:274` |
| GatedLink | {`/redeem-codes/${encodeURIComponent(order.redeemCode)}`} | `client/src/pages/admin/AdminMachineOrders.tsx:285` |
| consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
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
| ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| Link | {`/admin/partners/${encodeURIComponent(partnerId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:49` |
| Link | {`/admin/franchises/${encodeURIComponent(franchiseId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:58` |
| ConsoleLink | {href} | `client/src/pages/admin/machines/entityLinks.tsx:24` |
| GatedLink | {machinePath(sn)} | `client/src/pages/admin/machines/entityLinks.tsx:38` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): [drinks](drinks.md), [drink-edit](drink-edit.md), [machine-order](machine-order.md), [redeem-codes](redeem-codes.md), [redeem-code](redeem-code.md).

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
- `client/src/pages/admin/pageState.ts`
- `client/src/pages/admin/machines/orderLabels.ts`
- `client/src/pages/admin/machines/csv.ts`
- `client/src/pages/admin/machines/statsRules.ts`
- `client/src/pages/admin/machines/WarningPanel.tsx`
- `client/src/pages/admin/machines/ownerBits.tsx`
- `client/src/pages/admin/machines/ownerRules.ts`
- `client/src/pages/admin/machines/entityLinks.tsx`
- `client/src/pages/admin/machines/urlParams.ts`
<!-- /dashboard-workflow-audit:generated -->
