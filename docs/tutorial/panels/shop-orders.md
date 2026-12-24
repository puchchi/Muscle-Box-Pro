# Website orders

## Reviewed behavior

Route: admin `/admin/shop-orders`; other consoles append `/shop-orders`. Gate `shopOrders.view`; without `customers.view` the Customer ID filter and the Code and Customer columns are hidden (`AdminShopOrders.tsx:59`). URL holds `month` (omitted for the current month), `status`, `sn`, `customerId` (`:81`). A not-configured notice replaces data when the shop API is not set up.

Evidence paths are relative to `client/src/pages/admin/`.

| Widget/action | Test ID | Behavior/condition | Evidence |
| --- | --- | --- | --- |
| Filters | `filter-shop-month`, `filter-shop-status`, `filter-shop-sn`, `filter-shop-customer`, `button-search`, `button-reset` | Last 24 months; Reset returns to the current month | `AdminShopOrders.tsx:143` |
| Customer banner | `shop-orders-customer`, `button-all-customers` | With a customer filter, shows orders from every month and their free codes; "Show everyone" clears it | `AdminShopOrders.tsx:150` |
| Table | `shop-orders-table`, `row-shop-order-<id>`, `shop-status-<id>`, `button-load-more` | Cursor paging | `AdminShopOrders.tsx:160` |
| Free code rows | `row-free-code-<customerId>-<n>`, `free-status-<customerId>-<n>` | The code links to the redeem code page only with `redeemCodes.view`; otherwise plain text | `AdminShopOrders.tsx:234`, `:245` |
| Errors | `shop-orders-error`, `shop-orders-customers-error` | Both can retry | `AdminShopOrders.tsx:133` |

API: `GET /orders` and `GET /customers/:id` on the shop admin API (`client/src/lib/shopAdminApi.ts:33`, `:53`).

Related: [Website order](shop-order.md), [Customer](customer.md), [Redeem code](redeem-code.md).

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `shop-orders`; admin /admin/shop-orders, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): Drinks bought on the website, newest first. Times are IST.. Page source: `client/src/pages/admin/AdminShopOrders.tsx`. Permission: "shopOrders.view". Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| MachinesHeader | Website orders | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrders.tsx:129` |
| ProblemPanel | not explicit | shop-orders-error | onRetry={() => void page(null)} | !configured (false branch) | root JSX | `client/src/pages/admin/AdminShopOrders.tsx:134` |
| ProblemPanel | not explicit | shop-orders-customers-error | onRetry={retryLookups} | !configured (false branch) | root JSX | `client/src/pages/admin/AdminShopOrders.tsx:135` |
| FilterBar | not explicit | none | onSearch={() => apply(draft)}; onReset={() => apply(empty)} | !configured (false branch) | root JSX | `client/src/pages/admin/AdminShopOrders.tsx:140` |
| SelectFilter | Month | filter-shop-month | onChange={set("month")} | !configured (false branch) | root JSX | `client/src/pages/admin/AdminShopOrders.tsx:144` |
| SelectFilter | Status | filter-shop-status | onChange={set("status")} | !configured (false branch) | root JSX | `client/src/pages/admin/AdminShopOrders.tsx:145` |
| TextFilter | Machine ID | filter-shop-sn | onChange={set("sn")} | !configured (false branch) | root JSX | `client/src/pages/admin/AdminShopOrders.tsx:146` |
| TextFilter | Customer ID | filter-shop-customer | onChange={set("customerId")} | seesCustomers; !configured (false branch) | root JSX | `client/src/pages/admin/AdminShopOrders.tsx:147` |
| div | not explicit | shop-orders-customer | none | filters.customerId; !configured (false branch) | root JSX | `client/src/pages/admin/AdminShopOrders.tsx:151` |
| Button | Show everyone | button-all-customers | onClick={() => onlyCustomer(null)} | filters.customerId; !configured (false branch) | root JSX | `client/src/pages/admin/AdminShopOrders.tsx:155` |
| DataTable | not explicit | shop-orders-table | none | !configured (false branch) | root JSX | `client/src/pages/admin/AdminShopOrders.tsx:161` |
| Head | not explicit | none | none | !configured (false branch) | root JSX | `client/src/pages/admin/AdminShopOrders.tsx:162` |
| Col | Time | none | none | !configured (false branch) | root JSX | `client/src/pages/admin/AdminShopOrders.tsx:163` |
| Col | Order | none | none | !configured (false branch) | root JSX | `client/src/pages/admin/AdminShopOrders.tsx:164` |
| Col | Machine | none | none | !configured (false branch) | root JSX | `client/src/pages/admin/AdminShopOrders.tsx:165` |
| Col | Drink | none | none | !configured (false branch) | root JSX | `client/src/pages/admin/AdminShopOrders.tsx:166` |
| Col | Paid | none | none | !configured (false branch) | root JSX | `client/src/pages/admin/AdminShopOrders.tsx:167` |
| Col | Code | none | none | seesCustomers; !configured (false branch) | root JSX | `client/src/pages/admin/AdminShopOrders.tsx:168` |
| Col | Customer | none | none | seesCustomers; !configured (false branch) | root JSX | `client/src/pages/admin/AdminShopOrders.tsx:169` |
| Col | Status | none | none | !configured (false branch) | root JSX | `client/src/pages/admin/AdminShopOrders.tsx:170` |
| FreeRow | not explicit | none | onOnly={filters.customerId ? undefined : () => onlyCustomer(row.customerId)} | list.length === 0 (false branch); !configured (false branch) | root JSX | `client/src/pages/admin/AdminShopOrders.tsx:179` |
| tr | not explicit | {`row-shop-order-${order.shopOrderId}`} | none | list.length === 0 (false branch); !configured (false branch) | root JSX | `client/src/pages/admin/AdminShopOrders.tsx:189` |
| CustomerCell | not explicit | none | onOnly={order.customerId && !filters.customerId ? () => onlyCustomer(order.customerId) : undefined} | seesCustomers; list.length === 0 (false branch); !configured (false branch) | root JSX | `client/src/pages/admin/AdminShopOrders.tsx:210` |
| ShopStatusPill | not explicit | {`shop-status-${order.shopOrderId}`} | none | list.length === 0 (false branch); !configured (false branch) | root JSX | `client/src/pages/admin/AdminShopOrders.tsx:218` |
| LoadMore | not explicit | none | onClick={() => page(cursor)} | cursor; !configured (false branch) | root JSX | `client/src/pages/admin/AdminShopOrders.tsx:226` |
| tr | not explicit | {`row-free-code-${free.customerId}-${free.n}`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrders.tsx:235` |
| CustomerCell | not explicit | none | onOnly={onOnly} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrders.tsx:254` |
| Pill | not explicit | {`free-status-${free.customerId}-${free.n}`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrders.tsx:257` |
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
| ConsoleLink | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/entityLinks.tsx:24` |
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
| p | not explicit | {`error-${htmlFor}`} | none | error | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:31` |
| Input | {ariaLabel} | {`input-${id}`} | onChange={(event) => onChange(event.target.value)}; onPaste={onPaste} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:67` |
| select | not explicit | {`input-${id}`} | onChange={(event) => onChange(event.target.value)} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:101` |
| button | {label} | {testId} | onClick={onClick} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:143` |
| WarningPanel | The shop admin API isn&apos;t set up for this build. Set NEXT_PUBLIC_MBP_SHOP_ADMIN_API_URL and restart the site. | shop-admin-off | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:11` |
| Pill | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:20` |
| ConsoleLink | {label === customerId ? customerId : `${label}\n${customerId}`} | {`customer-email-${customerId}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:48` |
| button | Show only this customer's orders | {`customer-only-${customerId}`} | onClick={onOnly} | onOnly | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:57` |
| ListFilter | not explicit | none | none | onOnly | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:65` |
| ConsoleLink | not explicit | {`customer-email-${customerId}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:78` |
| CopyText | Copy email | none | none | email | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:81` |
| button | {copied ? "Copied" : label} | copy-customer-email | onClick={() => void navigator.clipboard?.writeText(text).then(() => setCopied(true), () => undefined)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:96` |
| p | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/WarningPanel.tsx:3` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| fetchShopOrders | GET | /orders${queryString({ ...filters, cursor })} | `client/src/pages/admin/AdminShopOrders.tsx:99` | `client/src/lib/shopAdminApi.ts:33` |
| shopAdminConfigured | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/AdminShopOrders.tsx:76` | `client/src/lib/shopAdminApi.ts:15` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |
| fetchShopCustomer | GET | /customers/${seg(id)}${queryString({ ledgerCursor })} | `client/src/pages/admin/machines/useShopCustomers.ts:15` (dependency candidate) | `client/src/lib/shopAdminApi.ts:53` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| ConsoleLink | {shopOrderHref(order.shopOrderId)} | `client/src/pages/admin/AdminShopOrders.tsx:192` |
| GatedLink | {`/redeem-codes/${encodeURIComponent(free.code)}`} | `client/src/pages/admin/AdminShopOrders.tsx:246` |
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
| ConsoleLink | {href} | `client/src/pages/admin/machines/entityLinks.tsx:24` |
| GatedLink | {machinePath(sn)} | `client/src/pages/admin/machines/entityLinks.tsx:38` |
| ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| ConsoleLink | {customerHref(customerId)} | `client/src/pages/admin/machines/shopBits.tsx:48` |
| ConsoleLink | {customerHref(customerId)} | `client/src/pages/admin/machines/shopBits.tsx:78` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): [redeem-codes](redeem-codes.md), [redeem-code](redeem-code.md).

### Permission and role checks

| Expression | Evidence |
| --- | --- |
| seesCustomers = session.can.has("customers.view") | `client/src/pages/admin/AdminShopOrders.tsx:60` |
| session.can.has("customers.view") | `client/src/pages/admin/AdminShopOrders.tsx:60` |

### Read dependencies

- `client/src/pages/admin/AdminShopOrders.tsx`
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
- `client/src/pages/admin/machines/entityLinks.tsx`
- `client/src/pages/admin/machines/MachinesUi.tsx`
- `client/src/pages/admin/AdminUi.tsx`
- `client/src/pages/admin/pageState.ts`
- `client/src/pages/admin/machines/statsRules.ts`
- `client/src/pages/admin/machines/csv.ts`
- `client/src/pages/admin/machines/orderLabels.ts`
- `client/src/pages/admin/machines/inventoryRules.ts`
- `client/src/pages/admin/machines/formBits.tsx`
- `client/src/pages/admin/machines/shopOrderRules.ts`
- `client/src/pages/admin/machines/shopBits.tsx`
- `client/src/pages/admin/machines/WarningPanel.tsx`
- `client/src/pages/admin/machines/useShopCustomers.ts`
- `client/src/pages/admin/machines/urlParams.ts`
<!-- /dashboard-workflow-audit:generated -->
