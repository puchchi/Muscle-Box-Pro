# Machine order

## Reviewed purpose and routes

One machine order: payment, progress and materials used. Admin `/admin/orders/<id>`; other consoles `<base>/orders/<id>`. Gate `orders.view`. Source `client/src/pages/admin/AdminMachineOrderDetail.tsx`. Read only; there is no refund button.

Breadcrumb "Machine orders" goes to plain `/orders` (list filters are not restored; `:92`). States `order-loading`, `order-error` (retry, `:100-101`).

| Block | Test ID | Contents |
| --- | --- | --- |
| Order card | `card-order` | `order-status`, `order-review`, `order-franchise`, `order-gym` (label "Gym") |
| Links | `order-machine-link`, `order-drink-link`, `order-code-link` | Need `machines.list.view`, `goodsLibrary.view`, `redeemCodes.view`; otherwise text (`:112-152`) |
| Payment | `card-payment` | QR payments only; `payment-refund` "Not available yet", "No refund started", "None needed" or a refund pill (`:183-237`) |
| Timeline | `card-timeline` | Order events |
| Materials | `card-materials` | `order-materials` or `materials-empty`; failure to load names shows `order-names-error` with retry (`:201`) |

API: `fetchOrder`, `fetchMachine`, `fetchMaterials`. Back to [Machine orders](machine-orders.md); see also [Machine detail](machine-detail.md), [Redeem codes](redeem-codes.md).

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `orders/:orderId`; admin /admin/orders/:orderId, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): { <span className="flex flex-wrap items-center gap-2"> <ConsoleLink href="/orders" className="text-primary hover:underline"> Machine orders </ConsoleLink> <span aria-hidden>/</span> <span className="font-mono text-xs">{orderId}</span> </span> }. Page source: `client/src/pages/admin/AdminMachineOrderDetail.tsx`. Permission: "orders.view". Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| MachinesHeader | Order | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:88` |
| ProblemPanel | not explicit | order-error | onRetry={() => setAttempt((n) => n + 1)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:100` |
| p | Loading… | order-loading | none | !order && !problem | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:101` |
| Card | Order | card-order | none | order | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:104` |
| Fields | not explicit | none | none | order | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:105` |
| Field | Order number | none | none | order | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:106` |
| Field | Machine number | none | none | order | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:107` |
| Field | Machine name | none | none | order | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:108` |
| Field | Machine ID | none | none | order | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:109` |
| GatedLink | not explicit | order-machine-link | none | order | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:112` |
| dd | not explicit | order-gym | none | order | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:120` |
| dd | not explicit | order-franchise | none | order | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:126` |
| Field | Drink name | none | none | order | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:134` |
| GatedLink | not explicit | order-drink-link | none | order.goodsName && order.goodsId (true branch); order | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:138` |
| Field | Amount | none | none | order | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:146` |
| Field | Payment method | none | none | order | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:147` |
| Field | Redeem code | none | none | order.redeemCode; order | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:149` |
| GatedLink | not explicit | order-code-link | none | order.redeemCode; order | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:152` |
| dd | not explicit | order-status | none | order | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:161` |
| dd | not explicit | order-review | none | order.madeAfterRefund; order | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:170` |
| Field | Dispensed | none | none | order | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:176` |
| Field | Failure reason | none | none | order | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:177` |
| Field | Order time | none | none | order | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:178` |
| PaymentCard | not explicit | none | none | order.payMethod === "qr"; order | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:183` |
| Card | Timeline | card-timeline | none | order | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:185` |
| Card | Ingredients used | card-materials | none | order | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:196` |
| Empty | The machine hasn't reported what it used. | materials-empty | none | order.materials.length === 0 (true branch); order | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:198` |
| ProblemPanel | not explicit | order-names-error | onRetry={() => setNamesAttempt((n) => n + 1)} | order.materials.length === 0 (false branch); order | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:201` |
| DataTable | not explicit | order-materials | none | order.materials.length === 0 (false branch); order | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:206` |
| Head | not explicit | none | none | order.materials.length === 0 (false branch); order | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:207` |
| Col | Material | none | none | order.materials.length === 0 (false branch); order | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:208` |
| Col | Amount | none | none | order.materials.length === 0 (false branch); order | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:209` |
| Col | Time | none | none | order.materials.length === 0 (false branch); order | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:210` |
| Col | Strength offset | none | none | order.materials.length === 0 (false branch); order | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:211` |
| Card | Payment | card-payment | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:237` |
| Fields | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:238` |
| dd | not explicit | payment-refund | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:241` |
| Field | Refund reason | none | none | payment?.refundReason | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:245` |
| Field | Paid at | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:246` |
| Field | Payment reference | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:247` |
| Field | Razorpay reference | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOrderDetail.tsx:248` |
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
| Pill | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:20` |
| SelectFilter | Franchise | filter-franchise | onChange={onFranchise} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:113` |
| SelectFilter | Partner | filter-partner | onChange={onPartner} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:120` |
| p | Couldn&apos;t load franchises and partners. | owner-choices-error | none | choices?.error | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:128` |
| button | Try again | owner-choices-retry | onClick={choices.retry} | choices?.error | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:130` |
| ConsoleLink | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/entityLinks.tsx:24` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| fetchMachine | GET | /machines/${seg(sn)} | `client/src/pages/admin/AdminMachineOrderDetail.tsx:73` | `client/src/lib/adminMachineApi.ts:147` |
| fetchMaterials | GET | /models/${seg(modelId)}/materials | `client/src/pages/admin/AdminMachineOrderDetail.tsx:75` | `client/src/lib/adminMachineApi.ts:186` |
| fetchOrder | GET | /orders/${seg(orderId)} | `client/src/pages/admin/AdminMachineOrderDetail.tsx:57` | `client/src/lib/adminMachineApi.ts:283` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |
| fetchOwnerChoices | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/ownerBits.tsx:75` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:133` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| ConsoleLink | /orders | `client/src/pages/admin/AdminMachineOrderDetail.tsx:92` |
| GatedLink | {machinePath(order.sn)} | `client/src/pages/admin/AdminMachineOrderDetail.tsx:112` |
| GatedLink | {`/goods/${encodeURIComponent(order.goodsId)}`} | `client/src/pages/admin/AdminMachineOrderDetail.tsx:138` |
| GatedLink | {`/redeem-codes/${encodeURIComponent(order.redeemCode)}`} | `client/src/pages/admin/AdminMachineOrderDetail.tsx:152` |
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

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): [drinks](drinks.md), [drink-edit](drink-edit.md), [machine-orders](machine-orders.md), [redeem-codes](redeem-codes.md), [redeem-code](redeem-code.md).

### Permission and role checks

| Expression | Evidence |
| --- | --- |

### Read dependencies

- `client/src/pages/admin/AdminMachineOrderDetail.tsx`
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
- `client/src/pages/admin/AdminUi.tsx`
- `client/src/pages/admin/machines/MachinesUi.tsx`
- `client/src/pages/admin/pageState.ts`
- `client/src/pages/admin/machines/orderLabels.ts`
- `client/src/pages/admin/machines/ownerBits.tsx`
- `client/src/pages/admin/machines/ownerRules.ts`
- `client/src/pages/admin/machines/entityLinks.tsx`
<!-- /dashboard-workflow-audit:generated -->
