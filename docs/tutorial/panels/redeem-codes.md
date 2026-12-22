# Redeem codes

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `redeem-codes`; admin /admin/redeem-codes, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): Codes customers type on the machine to get a free drink.. Page source: `client/src/pages/admin/AdminMachineRedeemCodes.tsx`. Permission: "redeemCodes.view". Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| MachinesHeader | Redeem codes | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:119` |
| ConsoleLink | Add code | button-add-code | none | canEdit | root JSX | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:125` |
| ProblemPanel | not explicit | codes-error | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:134` |
| SuccessPanel | not explicit | codes-notice | none | notice | root JSX | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:137` |
| FilterBar | not explicit | none | onSearch={() => { setPage(1); setFilters({ ...draft, q: draft.q.trim(), shopOrderId: draft.shopOrderId.trim() }); }}; onReset={() => { const cleared = { q: "", status: "", source: "", shopOrderId: "" }; setDraft(cleared); setFilters(cleared); setPage(1); }} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:141` |
| TextFilter | Code, theme or serial | filter-code-q | onChange={(q) => setDraft((d) => ({ ...d, q }))} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:153` |
| SelectFilter | Status | filter-code-status | onChange={(status) => setDraft((d) => ({ ...d, status }))} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:154` |
| SelectFilter | Source | filter-code-source | onChange={(source) => setDraft((d) => ({ ...d, source }))} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:155` |
| TextFilter | Shop order | filter-code-shop-order | onChange={(shopOrderId) => setDraft((d) => ({ ...d, shopOrderId }))} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:156` |
| DataTable | not explicit | codes-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:159` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:160` |
| Col | Serial | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:161` |
| Col | Theme | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:162` |
| Col | Code | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:163` |
| Col | Drinks | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:164` |
| Col | Uses | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:165` |
| Col | Valid | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:166` |
| Col | Status | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:167` |
| Col | Source | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:168` |
| Col | Operate | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:169` |
| tr | not explicit | {`row-code-${c.code}`} | none | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:181` |
| span | of | {`uses-${c.code}`} | none | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:198` |
| Pill | not explicit | {`status-${c.code}`} | none | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:205` |
| Pill | not explicit | {`source-${c.code}`} | none | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:210` |
| ConsoleLink | not explicit | {`edit-code-${c.code}`} | none | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:217` |
| ConsoleLink | Usage | {`usage-code-${c.code}`} | none | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:220` |
| button | not explicit | {`disable-code-${c.code}`} | onClick={() => void toggleDisabled(c)} | !shop && canEdit; rows.length === 0 (false branch); disabled={busy === c.code} | root JSX | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:224` |
| button | Delete | {`delete-code-${c.code}`} | onClick={() => { setNotice(null); setDeleting(c); }} | c.canDelete && canEdit; rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:235` |
| Pager | not explicit | none | onPage={setPage}; onPageSize={(size) => { setPageSize(size); setPage(1); }} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:255` |
| ConfirmDialog | {deleting ? `Delete ${deleting.code}?` : "Delete code"} | delete-code | onConfirm={() => void confirmDelete()}; onClose={() => setDeleting(null)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:266` |
| ConsoleLink | not explicit | {`shop-order-link-${shopOrderId}`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:286` |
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
| WarningPanel | The shop admin API isn&apos;t set up for this build. Set NEXT_PUBLIC_MBP_SHOP_ADMIN_API_URL and restart the site. | shop-admin-off | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:11` |
| Pill | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:20` |
| ConsoleLink | {label === customerId ? customerId : `${label}\n${customerId}`} | {`customer-email-${customerId}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:48` |
| button | Show only this customer's orders | {`customer-only-${customerId}`} | onClick={onOnly} | onOnly | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:57` |
| ListFilter | not explicit | none | none | onOnly | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:65` |
| ConsoleLink | not explicit | {`customer-email-${customerId}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:78` |
| CopyText | Copy email | none | none | email | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:81` |
| button | {copied ? "Copied" : label} | copy-customer-email | onClick={() => void navigator.clipboard?.writeText(text).then(() => setCopied(true), () => undefined)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:96` |
| p | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/WarningPanel.tsx:3` |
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

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| deleteRedeemCode | DELETE | /redeem-codes/${seg(code)} | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:105` | `client/src/lib/adminMachineApi.ts:431` |
| fetchRedeemCodes | GET | /redeem-codes${queryString({ ...filters, page, pageSize })} | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:63` | `client/src/lib/adminMachineApi.ts:417` |
| setRedeemCodeDisabled | PUT | /redeem-codes/${seg(code)}/disabled | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:90` | `client/src/lib/adminMachineApi.ts:428` |
| shopAdminConfigured | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:282` | `client/src/lib/shopAdminApi.ts:15` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| ConsoleLink | /redeem-codes/new | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:125` |
| ConsoleLink | {href} | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:185` |
| ConsoleLink | {href} | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:217` |
| ConsoleLink | {`${href}#usage`} | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:220` |
| ConsoleLink | {shopOrderHref(order)} | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:286` |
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
| ConsoleLink | {customerHref(customerId)} | `client/src/pages/admin/machines/shopBits.tsx:48` |
| ConsoleLink | {customerHref(customerId)} | `client/src/pages/admin/machines/shopBits.tsx:78` |
| ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): [machine-new](machine-new.md), [redeem-code-new](redeem-code-new.md), [redeem-code](redeem-code.md).

### Permission and role checks

| Expression | Evidence |
| --- | --- |
| canEdit = session.can.has("redeemCodes.edit") | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:47` |
| session.can.has("redeemCodes.edit") | `client/src/pages/admin/AdminMachineRedeemCodes.tsx:47` |

### Read dependencies

- `client/src/pages/admin/AdminMachineRedeemCodes.tsx`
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
- `client/src/pages/admin/machines/flash.ts`
- `client/src/pages/admin/machines/codeRules.ts`
- `client/src/pages/admin/machines/adRules.ts`
- `client/src/pages/admin/machines/shopBits.tsx`
- `client/src/pages/admin/machines/WarningPanel.tsx`
- `client/src/pages/admin/machines/shopOrderRules.ts`
- `client/src/pages/admin/machines/MachinesUi.tsx`
<!-- /dashboard-workflow-audit:generated -->
