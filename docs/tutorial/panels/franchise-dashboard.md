# /franchise/dashboard

## Reviewed franchise overview

`client/src/pages/franchise/FranchiseDashboard.tsx` renders inside MachinesShell.
Sidebar Overview and Your record are separate routes, not tabs. A franchise
session reads its portal and tries `/me` for console grants; if that cannot
produce a franchise viewer, the portal-only viewer has no console permissions
(`:281`, `:286`).

| Widget | Test ID | Behavior/condition |
| --- | --- | --- |
| Header/status/update | Child IDs in appendix | Onboarding status and record freshness |
| Sales panel | `sales-panel`, `metric-sales-month`, `metric-sales-today`, `metric-best-seller` | Active with available sales; month metric links Reports (`:311`, `:446`) |
| Machines metric | `metric-machines` | Fleet data links Machines; without fleet shows contractual allocation without link (`:357`) |
| Daily sales chart | Child IDs in appendix | Active with sales feed (`:449`) |
| Investment / confirmed payments | `metric-investment`, `metric-confirmed` | When active sales not available or pre-live, show actual agreement/payment records (`:454`) |
| Payments / terms / not-live banner | Child IDs in appendix | Onboarding/payment context (`:444`, `:483`) |
| Coming soon disclosure | Child IDs in appendix | Active, unavailable trading sections; no false zero (`:491`) |
| Your record | Sidebar route | Territory, agreement, documents and operations; same root component in record mode (`:378`) |
| Error/loading/sign out | Child IDs in appendix | Preserve shell and retries |

APIs: franchise session/portal, machine `fetchViewer`, `fetchMachineSummary`,
`fetchSalesStats`; exact call bindings below. Related:
[Franchise record](franchise-dashboard-record.md), [Machines](machines.md),
[Reports](reports.md). The legacy `/franchise/dashboard/sales` redirects here.

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: `/franchise/dashboard`.

Purpose (source header): {subtitle}. Page source: `client/src/pages/franchise/FranchiseDashboard.tsx`. Permission: route wrapper and component guard; see evidence. Roles: franchise.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| MachinesShell | not explicit | none | onSignOut={handleSignOut} | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:267` |
| PortalError | not explicit | none | onRetry={() => refetch()} | isError \|\| !snapshot (true branch); isPending (false branch) | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:271` |
| section | not explicit | sales-panel | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:318` |
| MetricCard | Sales this month | metric-sales-month | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:319` |
| MetricCard | Sales today | metric-sales-today | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:331` |
| MetricCard | Best seller this month | metric-best-seller | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:338` |
| MetricCard | Machines allocated | metric-machines | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:357` |
| MetricCard | Your machines | metric-machines | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:370` |
| MachinesHeader | Your record | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:407` |
| TermsCard | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:412` |
| PaymentsCard | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:413` |
| AgreementCard | not explicit | none | none | agreement | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:416` |
| TerritoryCard | not explicit | none | none | territory | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:417` |
| DocumentsCard | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:420` |
| OperationsCard | not explicit | none | none | operations | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:421` |
| MachinesHeader | {snapshot.franchiseDisplayName} | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:434` |
| MetricCard | Investment agreed | metric-investment | none | active && sales (false branch) | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:455` |
| MetricCard | Confirmed by us | metric-confirmed | none | active && sales (false branch) | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:466` |
| PaymentsCard | not explicit | none | none | active && sales (false branch) | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:483` |
| TermsCard | not explicit | none | none | active && sales (false branch) | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:484` |
| div | not explicit | portal-loading | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:501` |
| div | not explicit | portal-error | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:558` |
| Button | not explicit | button-retry-snapshot | onClick={onRetry} | disabled={isRetrying} | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:572` |
| span | not explicit | franchise-status | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:588` |
| div | not explicit | franchise-not-live | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:613` |
| p | not explicit | as-of | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:635` |
| h2 | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:679` |
| Link | not explicit | {testId} | none | href (true branch) | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:696` |
| div | not explicit | {testId} | none | href (false branch) | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:700` |
| Card | Your instalments | card-payments | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:749` |
| div | not explicit | {`payment-${payment.instalment}`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:783` |
| Card | Your terms | card-terms | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:855` |
| Row | Investment | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:858` |
| Row | Capital to recover | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:859` |
| Row | Market rights | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:863` |
| Row | Protein share while recovering | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:864` |
| Row | Protein share after recovery | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:868` |
| Row | Advertising split | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:872` |
| Row | Instalments | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:876` |
| Card | Your agreement | card-agreement | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:908` |
| Row | Signed by | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:914` |
| Row | Signed on | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:915` |
| Row | How | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:916` |
| Row | In effect from | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:917` |
| Row | Valid until | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:918` |
| Row | Version | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:919` |
| span | {agreement.contentHash} | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:923` |
| Card | Your territory | card-territory | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:938` |
| Row | Granted on | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:944` |
| Card | Your operations | card-operations | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:964` |
| Row | Warehouse | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:966` |
| Row | Area | none | none | operations.warehouseAreaSqft !== null | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:975` |
| Row | Temperature controlled | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:977` |
| Row | Operations contact | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:978` |
| Row | Phone | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:982` |
| Row | Deliveries | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:983` |
| Card | Documents you sent us | card-documents | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:1001` |
| Row | {DOC_LABEL[document.docType]} | none | none | documents.length === 0 (false branch) | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:1009` |
| details | not explicit | coming-soon | none | no inline condition; inspect component guard | root JSX | `client/src/pages/franchise/FranchiseDashboard.tsx:1046` |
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
| div | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/portalCards.tsx:31` |
| h2 | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/portalCards.tsx:39` |
| Link | not explicit | link-machine-console | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/portalCards.tsx:68` |
| section | not explicit | daily-sales | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/franchise/DailySalesChart.tsx:47` |
| h2 | Sales by day | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/franchise/DailySalesChart.tsx:49` |
| p | Best day: , | daily-sales-best | none | max > 0 | dependency candidate | `client/src/pages/franchise/DailySalesChart.tsx:53` |
| div | {summary} | daily-sales-bars | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/franchise/DailySalesChart.tsx:58` |
| div | {`${dayLabel(day.date)}: ${formatInr(day.amountInr)}, ${drinksLabel(day.drinks)}`} | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/franchise/DailySalesChart.tsx:60` |
| table | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/franchise/DailySalesChart.tsx:74` |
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

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| fetchMachineSummary | GET | /summary | `client/src/pages/franchise/FranchiseDashboard.tsx:382` | `client/src/lib/adminMachineApi.ts:128` |
| fetchSalesStats | GET | /stats/sales${queryString(filters)} | `client/src/pages/franchise/FranchiseDashboard.tsx:307` | `client/src/lib/adminMachineApi.ts:262` |
| fetchViewer | GET | /me | `client/src/pages/franchise/FranchiseDashboard.tsx:282` | `client/src/lib/adminMachineApi.ts:126` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| router.replace | "/login" | `client/src/pages/franchise/FranchiseDashboard.tsx:252` |
| router.replace | "/login" | `client/src/pages/franchise/FranchiseDashboard.tsx:259` |
| MetricCard | {consoleHref("franchise", "/statistics")} | `client/src/pages/franchise/FranchiseDashboard.tsx:319` |
| consoleHref | "franchise", "/statistics" | `client/src/pages/franchise/FranchiseDashboard.tsx:323` |
| MetricCard | {consoleHref("franchise")} | `client/src/pages/franchise/FranchiseDashboard.tsx:370` |
| consoleHref | "franchise" | `client/src/pages/franchise/FranchiseDashboard.tsx:370` |
| Link | {href} | `client/src/pages/franchise/FranchiseDashboard.tsx:696` |
| ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
| Link | {consoleHref("partner")} | `client/src/pages/gym/portalCards.tsx:68` |
| consoleHref | "partner" | `client/src/pages/gym/portalCards.tsx:69` |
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

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): [reports](reports.md), [franchise-dashboard-record](franchise-dashboard-record.md).

### Permission and role checks

| Expression | Evidence |
| --- | --- |
| me.data.role === "franchise" | `client/src/pages/franchise/FranchiseDashboard.tsx:283` |

### Read dependencies

- `client/src/pages/franchise/FranchiseDashboard.tsx`
- `client/src/pages/admin/machines/statsRules.ts`
- `client/src/pages/admin/machines/csv.ts`
- `client/src/pages/admin/machines/MachinesUi.tsx`
- `client/src/pages/admin/machines/ConsoleLink.tsx`
- `client/src/pages/admin/machines/consolePaths.ts`
- `client/src/pages/admin/machines/viewer.tsx`
- `client/src/pages/admin/useAdminGuard.ts`
- `client/src/pages/admin/AdminUi.tsx`
- `client/src/pages/admin/machines/orderLabels.ts`
- `client/src/pages/gym/portalCards.tsx`
- `client/src/pages/franchise/DailySalesChart.tsx`
- `client/src/pages/admin/AdminShell.tsx`
- `client/src/pages/admin/adminFormat.ts`
- `client/src/pages/admin/machines/consoleHost.ts`
- `client/src/pages/admin/machines/MachinesShell.tsx`
- `client/src/pages/admin/ShellTopBar.tsx`
- `client/src/pages/admin/machines/newFeedbackCount.ts`
- `client/src/pages/gym/istDates.ts`
<!-- /dashboard-workflow-audit:generated -->
