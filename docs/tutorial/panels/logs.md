# Machine logs

## Reviewed purpose and behaviour

"Machine logs". Admin `/admin/logs`; append `/logs` to the other console bases in [roles](../roles.md). Gate: `logs.equipment.view` or `logs.operations.view`. Source `client/src/pages/admin/AdminMachineLogs.tsx`.

Tabs `tab-equipment` "Equipment Log" (`logs.equipment.view`) and `tab-operations` "Operations Log" (`logs.operations.view`). `?tab=` selects; `?sn=` scopes to one machine (removable `chip-sn`). Switching keeps other parameters (`:58-64`).

- **Equipment**: filters in URL `machine`, `status`, `from`, `to`, `code` (`:150-154`); `chip-code`; clicking `fault-chip-<code>` filters by that code. Table `equipment-table`, `row-equipment`; `equipment-error` with retry (`:176`).
- **Operations**: URL `opMachine`, `type`, `opFrom`, `opTo` (`:283-286`); `filter-type` Replenishment / Cleaning / Repair; `operations-help`; `operations-table`, `row-operation`; `operations-error` with retry (`:313`).

Both use Load more (`button-load-more`). Serials link to [machine detail](machine-detail.md) only with `machines.list.view`.

API: `fetchEquipmentLog`, `fetchOperationsLog`.

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `logs`; admin /admin/logs, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): What the machines reported. Times are IST.. Page source: `client/src/pages/admin/AdminMachineLogs.tsx`. Permission: ["logs.equipment.view", "logs.operations.view"]. Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| MachinesHeader | Machine logs | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:69` |
| button | not explicit | {`tab-${id}`} | onClick={() => go({ tab: id })} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:74` |
| RemovableChip | {`Machine ID ${sn}`} | chip-sn | onRemove={() => go({ sn: null })} | sn | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:90` |
| ProblemPanel | not explicit | equipment-error | onRetry={list.retry} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:176` |
| FilterBar | not explicit | none | onSearch={() => { setMachineQ(machine.trim()); setStatusQ(status); setFromQ(from); setToQ(to); setRun((n) => n + 1); }}; onReset={() => { setMachine(""); setStatus(""); setFrom(""); setTo(""); setMachineQ(""); setStatusQ(""); setFromQ(""); setToQ(""); setCode(""); setRun((n) => n + 1); }} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:177` |
| TextFilter | Machine | filter-machine | onChange={setMachine} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:198` |
| SelectFilter | Status | filter-status | onChange={setStatus} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:199` |
| DateTimeFilter | From | filter-from | onChange={setFrom} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:211` |
| DateTimeFilter | To | filter-to | onChange={setTo} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:212` |
| RemovableChip | {`Fault ${code}`} | chip-code | onRemove={() => setCode("")} | code | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:218` |
| DataTable | not explicit | equipment-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:226` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:227` |
| Col | Machine Number | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:228` |
| Col | Machine Name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:229` |
| Col | Machine ID | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:230` |
| Col | Status | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:231` |
| Col | Faults | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:232` |
| Col | Time | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:233` |
| tr | not explicit | row-equipment | none | list.rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:240` |
| button | {`Show only ${fault.code}`} | {`fault-chip-${fault.code}`} | onClick={() => setCode(fault.code)} | row.faults.length === 0 (false branch); list.rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:257` |
| LoadMore | not explicit | none | onClick={list.more} | list.cursor | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:277` |
| Notice | What operators did on the machine, as the machine reported it. Entries sent while the machine was offline are lost. The machine keeps its own copy for 30 days. | operations-help | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:308` |
| ProblemPanel | not explicit | operations-error | onRetry={list.retry} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:313` |
| FilterBar | not explicit | none | onSearch={() => { setMachineQ(machine.trim()); setTypeQ(type); setFromQ(from); setToQ(to); setRun((n) => n + 1); }}; onReset={() => { setMachine(""); setType(""); setFrom(""); setTo(""); setMachineQ(""); setTypeQ(""); setFromQ(""); setToQ(""); setRun((n) => n + 1); }} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:314` |
| TextFilter | Machine | filter-machine | onChange={setMachine} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:334` |
| SelectFilter | Type | filter-type | onChange={setType} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:335` |
| DateTimeFilter | From | filter-from | onChange={setFrom} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:343` |
| DateTimeFilter | To | filter-to | onChange={setTo} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:344` |
| DataTable | not explicit | operations-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:348` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:349` |
| Col | Machine Number | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:350` |
| Col | Machine Name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:351` |
| Col | Machine ID | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:352` |
| Col | Time | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:353` |
| Col | Type | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:354` |
| Col | Content | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:355` |
| Col | Network (broadcast) | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:356` |
| tr | not explicit | row-operation | none | list.rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:363` |
| span | {`Received ${formatIstStamp(row.receivedAt)}`} | none | none | list.rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:370` |
| LoadMore | not explicit | none | onClick={list.more} | list.cursor | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:380` |
| span | not explicit | {testId} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:397` |
| button | {`Clear ${label}`} | none | onClick={onRemove} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineLogs.tsx:399` |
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

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| router.replace | `${pathname}?${params.toString()}` | `client/src/pages/admin/AdminMachineLogs.tsx:64` |
| ConsoleLink | {`/${encodeURIComponent(sn)}`} | `client/src/pages/admin/AdminMachineLogs.tsx:387` |
| router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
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
| consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): none resolved; inspect expressions above.

### Permission and role checks

| Expression | Evidence |
| --- | --- |
| tabs = TABS.filter((t) => session.can.has(t.needs)) | `client/src/pages/admin/AdminMachineLogs.tsx:54` |
| session.can.has(t.needs) | `client/src/pages/admin/AdminMachineLogs.tsx:54` |
| useCan() | `client/src/pages/admin/AdminMachineLogs.tsx:171` |
| useCan() | `client/src/pages/admin/AdminMachineLogs.tsx:302` |

### Read dependencies

- `client/src/pages/admin/AdminMachineLogs.tsx`
- `client/src/pages/admin/AdminShell.tsx`
- `client/src/pages/admin/adminFormat.ts`
- `client/src/pages/admin/machines/consoleHost.ts`
- `client/src/pages/admin/machines/viewer.tsx`
- `client/src/pages/admin/useAdminGuard.ts`
- `client/src/pages/admin/machines/consolePaths.ts`
- `client/src/pages/admin/machines/MachinesShell.tsx`
- `client/src/pages/admin/machines/ConsoleLink.tsx`
- `client/src/pages/admin/ShellTopBar.tsx`
- `client/src/pages/admin/machines/newFeedbackCount.ts`
- `client/src/pages/admin/pageState.ts`
- `client/src/pages/admin/AdminUi.tsx`
- `client/src/pages/admin/machines/MachinesUi.tsx`
<!-- /dashboard-workflow-audit:generated -->
