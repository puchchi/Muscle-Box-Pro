# Machine files

## Reviewed purpose and behaviour

Files a machine has uploaded. Admin `/admin/<sn>/files`; append `/<sn>/files` to the other console bases in [roles](../roles.md). Gate: `files.logs.view` or `files.backups.view` (`client/src/pages/admin/AdminMachineFiles.tsx:78`). A back link returns to [machine detail](machine-detail.md).

| Tab | Test ID | Gate | Table |
| --- | --- | --- | --- |
| Log files | `tab-logs` | `files.logs.view` | `log-files-table` |
| Crash reports | `tab-crashes` | `files.logs.view` | `crash-files-table` |
| Event files | `tab-events` | `files.logs.view` | `event-files-table` |
| Order files | `tab-orders` | `files.logs.view` | `order-files-table` |
| Config backups | `tab-backups` | `files.backups.view` | `backups-table` |

The tab is in `?tab=` (`:37-43`). Page size is 20; the page number is not in the URL.

Actions: Download (shows "Preparing…"), View (`button-view-<name or id>`), "Compare with previous" (`button-compare-<id>`), "Download JSON". Dialogs: `crash-dialog` (`crash-text`, `crash-truncated`); `events-dialog` / `orders-dialog` (`<kind>-text`, `<kind>-truncated`, `<kind>-dialog-error`); `backup-dialog` (`backup-view`, `backup-compare`, `backup-changes`, `backup-no-previous`, `backup-no-changes`). Each tab has `<kind>-intro`; with `remote.uploadLog.edit` and IoT configured it links to `?tab=remote` on the machine to request files.

Errors: `files-error` has retry; per-tab `*-error` offers retry only for load failures (`:163-164`), and the empty table then reads "Couldn't load. Try again above."

API: `fetchMachine`, `fetchLogFiles`, `fetchCrashFiles`, `fetchStoredFiles`, `fetchMachineFile`, `fetchBackups`, `fetchBackup`.

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `:sn/files`; admin /admin/:sn/files, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): Files the machine sent: log files, crash reports and settings backups. Times are IST.. Page source: `client/src/pages/admin/AdminMachineFiles.tsx`. Permission: "machines.list.view" AND {["files.logs.view", "files.backups.view"]}. Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| MachinesHeader | {machine ? `Files · ${machine.deviceExtNo \|\| machine.sn}` : "Files"} | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:79` |
| ProblemPanel | not explicit | files-error | onRetry={() => void loadMachine()} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:84` |
| button | not explicit | {`tab-${entry.id}`} | onClick={() => router.replace(`${pathname}?tab=${entry.id}`)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:90` |
| Pager | not explicit | none | onPage={setPage}; onPageSize={(size) => { setPageSize(size); setPage(1); }} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:148` |
| ProblemPanel | not explicit | logs-error | onRetry={retry} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:195` |
| DataTable | not explicit | log-files-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:196` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:197` |
| Col | File name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:198` |
| Col | Size | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:199` |
| Col | Uploaded | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:200` |
| Col | Operate | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:201` |
| tr | not explicit | {`row-log-${f.name}`} | none | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:208` |
| button | not explicit | none | onClick={() => void download(f.name)} | rows.length === 0 (false branch); disabled={busy === f.name} | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:213` |
| ProblemPanel | not explicit | crashes-error | onRetry={retry} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:249` |
| DataTable | not explicit | crash-files-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:250` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:251` |
| Col | File name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:252` |
| Col | App version | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:253` |
| Col | Crashed at | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:254` |
| Col | Uploaded | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:255` |
| Col | Operate | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:256` |
| tr | not explicit | {`row-crash-${f.name}`} | none | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:263` |
| button | View | {`button-view-${f.name}`} | onClick={() => void view(f.name)} | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:270` |
| button | not explicit | none | onClick={() => void download(f.name)} | rows.length === 0 (false branch); disabled={busy === f.name} | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:273` |
| MachineDialog | Crash report | crash-dialog | onClose={() => setViewing(null)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:285` |
| Button | Download | none | onClick={() => saveUrl(file.url)} | file | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:294` |
| ProblemPanel | not explicit | crash-dialog-error | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:301` |
| WarningPanel | This report is long, so only the start is shown. Download it to see all of it. | crash-truncated | none | file.truncated; file | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:307` |
| pre | not explicit | crash-text | none | file | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:310` |
| p | not explicit | {`${kind}-intro`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:356` |
| ProblemPanel | not explicit | {`${kind}-error`} | onRetry={retry} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:370` |
| DataTable | not explicit | {copy.testId} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:371` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:372` |
| Col | File name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:373` |
| Col | Size | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:374` |
| Col | Uploaded | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:375` |
| Col | Operate | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:376` |
| tr | not explicit | {`row-${kind}-${f.name}`} | none | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:383` |
| button | View | {`button-view-${f.name}`} | onClick={() => void view(f.name)} | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:389` |
| button | not explicit | none | onClick={() => void download(f.name)} | rows.length === 0 (false branch); disabled={busy === f.name} | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:392` |
| MachineDialog | {copy.title} | {`${kind}-dialog`} | onClose={() => setViewing(null)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:404` |
| Button | Download | none | onClick={() => saveUrl(file.url)} | file | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:413` |
| ProblemPanel | not explicit | {`${kind}-dialog-error`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:420` |
| WarningPanel | This file is long, so only the start is shown. Download it to see all of it. | {`${kind}-truncated`} | none | file.truncated; file | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:426` |
| div | not explicit | {`${kind}-text`} | none | file | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:429` |
| ProblemPanel | not explicit | backups-error | onRetry={retry} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:485` |
| DataTable | not explicit | backups-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:486` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:487` |
| Col | Backed up at | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:488` |
| Col | Size | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:489` |
| Col | Operate | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:490` |
| tr | not explicit | {`row-backup-${b.id}`} | none | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:497` |
| button | View | {`button-view-${b.id}`} | onClick={() => void show(b.id, "view")} | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:502` |
| button | not explicit | none | onClick={() => void downloadJson(b.id)} | rows.length === 0 (false branch); disabled={busy === b.id} | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:505` |
| button | Compare with previous | {`button-compare-${b.id}`} | onClick={() => void show(b.id, "compare")} | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:508` |
| MachineDialog | {open?.mode === "compare" ? "Changes since the previous backup" : "Machine settings"} | backup-dialog | onClose={() => setOpen(null)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:520` |
| ProblemPanel | not explicit | backup-dialog-error | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:528` |
| div | not explicit | backup-view | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:540` |
| Card | {g.title} | {`backup-group-${g.id}`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:542` |
| dt | {e.key} | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:550` |
| p | This is the first backup from this machine, so there is nothing to compare it with. | backup-no-previous | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:569` |
| div | not explicit | backup-compare | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:576` |
| p | No settings changed between these two backups. | backup-no-changes | none | changes.length === 0 (true branch) | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:579` |
| DataTable | not explicit | backup-changes | none | changes.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:583` |
| Head | not explicit | none | none | changes.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:584` |
| Col | Setting | none | none | changes.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:585` |
| Col | Before | none | none | changes.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:586` |
| Col | After | none | none | changes.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:587` |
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
| input | not explicit | {`${testId}-input`} | onChange={(event) => { const file = event.target.files?.[0]; event.target.value = ""; if (file) onFile(file); }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/mediaBits.tsx:172` |
| Button | not explicit | {testId} | onClick={() => input.current?.click()} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/mediaBits.tsx:184` |
| p | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/WarningPanel.tsx:3` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| fetchBackup | GET | /machines/${seg(sn)}/backups/${seg(backupId)} | `client/src/pages/admin/AdminMachineFiles.tsx:455` | `client/src/lib/adminMachineApi.ts:281` |
| fetchBackups | GET | /machines/${seg(sn)}/backups${queryString({ page, pageSize })} | `client/src/pages/admin/AdminMachineFiles.tsx:447` | `client/src/lib/adminMachineApi.ts:278` |
| fetchCrashFiles | GET | /machines/${seg(sn)}/files${queryString({ kind: "crashes", page, pageSize })} | `client/src/pages/admin/AdminMachineFiles.tsx:228` | `client/src/lib/adminMachineApi.ts:269` |
| fetchLogFiles | GET | /machines/${seg(sn)}/files${queryString({ kind: "logs", page, pageSize })} | `client/src/pages/admin/AdminMachineFiles.tsx:186` | `client/src/lib/adminMachineApi.ts:266` |
| fetchMachine | GET | /machines/${seg(sn)} | `client/src/pages/admin/AdminMachineFiles.tsx:66` | `client/src/lib/adminMachineApi.ts:147` |
| fetchMachineFile | GET | /machines/${seg(sn)}/files/${kind}/${seg(name)}${queryString({ text: withText ? 1 : undefined })} | `client/src/pages/admin/AdminMachineFiles.tsx:174` | `client/src/lib/adminMachineApi.ts:275` |
| fetchStoredFiles | GET | /machines/${seg(sn)}/files${queryString({ kind, page, pageSize })} | `client/src/pages/admin/AdminMachineFiles.tsx:338` | `client/src/lib/adminMachineApi.ts:272` |
| machineIotConfigured | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/AdminMachineFiles.tsx:61` | `client/src/lib/machineIotApi.ts:16` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |
| contentTypeOf | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/mediaBits.tsx:94` (dependency candidate) | `client/src/lib/adminMachineApi.ts:323` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| router.replace | `${pathname}?tab=${entry.id}` | `client/src/pages/admin/AdminMachineFiles.tsx:95` |
| ConsoleLink | {`/${encodeURIComponent(sn)}?tab=remote`} | `client/src/pages/admin/AdminMachineFiles.tsx:361` |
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
| tabs = TABS.filter((t) => session.can.has(t.needs)) | `client/src/pages/admin/AdminMachineFiles.tsx:59` |
| session.can.has(t.needs) | `client/src/pages/admin/AdminMachineFiles.tsx:59` |
| canRequest = session.can.has("remote.uploadLog.edit") && machineIotConfigured() | `client/src/pages/admin/AdminMachineFiles.tsx:61` |
| session.can.has("remote.uploadLog.edit") | `client/src/pages/admin/AdminMachineFiles.tsx:61` |

### Read dependencies

- `client/src/pages/admin/AdminMachineFiles.tsx`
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
- `client/src/pages/admin/AdminUi.tsx`
- `client/src/pages/admin/machines/MachinesUi.tsx`
- `client/src/pages/admin/pageState.ts`
- `client/src/pages/admin/machines/mediaBits.tsx`
- `client/src/pages/admin/machines/csv.ts`
- `client/src/pages/admin/machines/backupRules.ts`
- `client/src/pages/admin/machines/eventFileRules.ts`
- `client/src/pages/admin/machines/WarningPanel.tsx`
<!-- /dashboard-workflow-audit:generated -->
