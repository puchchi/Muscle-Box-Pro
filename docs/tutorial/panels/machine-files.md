# Machine files

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `:sn/files`; admin /admin/:sn/files, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): Files the machine sent: log files, crash reports and settings backups. Times are IST.. Page source: `client/src/pages/admin/AdminMachineFiles.tsx`. Permission: "machines.list.view" AND {["files.logs.view", "files.backups.view"]}. Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| MachinesHeader | {machine ? `Files · ${machine.deviceExtNo \|\| machine.sn}` : "Files"} | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:72` |
| ProblemPanel | not explicit | files-error | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:77` |
| button | not explicit | {`tab-${entry.id}`} | onClick={() => router.replace(`${pathname}?tab=${entry.id}`)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:83` |
| Pager | not explicit | none | onPage={setPage}; onPageSize={(size) => { setPageSize(size); setPage(1); }} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:137` |
| ProblemPanel | not explicit | logs-error | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:176` |
| DataTable | not explicit | log-files-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:177` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:178` |
| Col | File name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:179` |
| Col | Size | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:180` |
| Col | Uploaded | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:181` |
| Col | Operate | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:182` |
| tr | not explicit | {`row-log-${f.name}`} | none | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:189` |
| button | not explicit | none | onClick={() => void download(f.name)} | rows.length === 0 (false branch); disabled={busy === f.name} | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:194` |
| ProblemPanel | not explicit | crashes-error | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:230` |
| DataTable | not explicit | crash-files-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:231` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:232` |
| Col | File name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:233` |
| Col | App version | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:234` |
| Col | Crashed at | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:235` |
| Col | Uploaded | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:236` |
| Col | Operate | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:237` |
| tr | not explicit | {`row-crash-${f.name}`} | none | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:244` |
| button | View | {`button-view-${f.name}`} | onClick={() => void view(f.name)} | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:251` |
| button | not explicit | none | onClick={() => void download(f.name)} | rows.length === 0 (false branch); disabled={busy === f.name} | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:254` |
| MachineDialog | Crash report | crash-dialog | onClose={() => setViewing(null)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:266` |
| Button | Download | none | onClick={() => saveUrl(file.url)} | file | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:275` |
| ProblemPanel | not explicit | crash-dialog-error | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:282` |
| WarningPanel | This report is long, so only the start is shown. Download it to see all of it. | crash-truncated | none | file.truncated; file | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:288` |
| pre | not explicit | crash-text | none | file | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:291` |
| ProblemPanel | not explicit | {`${kind}-error`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:338` |
| DataTable | not explicit | {copy.testId} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:339` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:340` |
| Col | File name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:341` |
| Col | Size | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:342` |
| Col | Uploaded | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:343` |
| Col | Operate | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:344` |
| tr | not explicit | {`row-${kind}-${f.name}`} | none | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:351` |
| button | View | {`button-view-${f.name}`} | onClick={() => void view(f.name)} | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:357` |
| button | not explicit | none | onClick={() => void download(f.name)} | rows.length === 0 (false branch); disabled={busy === f.name} | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:360` |
| MachineDialog | {copy.title} | {`${kind}-dialog`} | onClose={() => setViewing(null)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:372` |
| Button | Download | none | onClick={() => saveUrl(file.url)} | file | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:381` |
| ProblemPanel | not explicit | {`${kind}-dialog-error`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:388` |
| WarningPanel | This file is long, so only the start is shown. Download it to see all of it. | {`${kind}-truncated`} | none | file.truncated; file | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:394` |
| div | not explicit | {`${kind}-text`} | none | file | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:397` |
| ProblemPanel | not explicit | backups-error | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:453` |
| DataTable | not explicit | backups-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:454` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:455` |
| Col | Backed up at | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:456` |
| Col | Size | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:457` |
| Col | Operate | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:458` |
| tr | not explicit | {`row-backup-${b.id}`} | none | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:465` |
| button | View | {`button-view-${b.id}`} | onClick={() => void show(b.id, "view")} | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:470` |
| button | not explicit | none | onClick={() => void downloadJson(b.id)} | rows.length === 0 (false branch); disabled={busy === b.id} | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:473` |
| button | Compare with previous | {`button-compare-${b.id}`} | onClick={() => void show(b.id, "compare")} | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:476` |
| MachineDialog | {open?.mode === "compare" ? "Changes since the previous backup" : "Machine settings"} | backup-dialog | onClose={() => setOpen(null)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:488` |
| ProblemPanel | not explicit | backup-dialog-error | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:496` |
| div | not explicit | backup-view | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:508` |
| Card | {g.title} | {`backup-group-${g.id}`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:510` |
| dt | {e.key} | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:518` |
| p | This is the first backup from this machine, so there is nothing to compare it with. | backup-no-previous | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:537` |
| div | not explicit | backup-compare | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:544` |
| p | No settings changed between these two backups. | backup-no-changes | none | changes.length === 0 (true branch) | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:547` |
| DataTable | not explicit | backup-changes | none | changes.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:551` |
| Head | not explicit | none | none | changes.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:552` |
| Col | Setting | none | none | changes.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:553` |
| Col | Before | none | none | changes.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:554` |
| Col | After | none | none | changes.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineFiles.tsx:555` |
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
| input | not explicit | {`${testId}-input`} | onChange={(event) => { const file = event.target.files?.[0]; event.target.value = ""; if (file) onFile(file); }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/mediaBits.tsx:172` |
| Button | not explicit | {testId} | onClick={() => input.current?.click()} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/mediaBits.tsx:184` |
| p | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/WarningPanel.tsx:3` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| fetchBackup | GET | /machines/${seg(sn)}/backups/${seg(backupId)} | `client/src/pages/admin/AdminMachineFiles.tsx:423` | `client/src/lib/adminMachineApi.ts:281` |
| fetchBackups | GET | /machines/${seg(sn)}/backups${queryString({ page, pageSize })} | `client/src/pages/admin/AdminMachineFiles.tsx:415` | `client/src/lib/adminMachineApi.ts:278` |
| fetchCrashFiles | GET | /machines/${seg(sn)}/files${queryString({ kind: "crashes", page, pageSize })} | `client/src/pages/admin/AdminMachineFiles.tsx:209` | `client/src/lib/adminMachineApi.ts:269` |
| fetchLogFiles | GET | /machines/${seg(sn)}/files${queryString({ kind: "logs", page, pageSize })} | `client/src/pages/admin/AdminMachineFiles.tsx:167` | `client/src/lib/adminMachineApi.ts:266` |
| fetchMachine | GET | /machines/${seg(sn)} | `client/src/pages/admin/AdminMachineFiles.tsx:64` | `client/src/lib/adminMachineApi.ts:147` |
| fetchMachineFile | GET | /machines/${seg(sn)}/files/${kind}/${seg(name)}${queryString({ text: withText ? 1 : undefined })} | `client/src/pages/admin/AdminMachineFiles.tsx:155` | `client/src/lib/adminMachineApi.ts:275` |
| fetchStoredFiles | GET | /machines/${seg(sn)}/files${queryString({ kind, page, pageSize })} | `client/src/pages/admin/AdminMachineFiles.tsx:319` | `client/src/lib/adminMachineApi.ts:272` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |
| contentTypeOf | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/mediaBits.tsx:94` (dependency candidate) | `client/src/lib/adminMachineApi.ts:323` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| router.replace | `${pathname}?tab=${entry.id}` | `client/src/pages/admin/AdminMachineFiles.tsx:88` |
| router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): none resolved; inspect expressions above.

### Permission and role checks

| Expression | Evidence |
| --- | --- |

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
- `client/src/pages/admin/machines/mediaBits.tsx`
- `client/src/pages/admin/machines/csv.ts`
- `client/src/pages/admin/machines/backupRules.ts`
- `client/src/pages/admin/machines/eventFileRules.ts`
- `client/src/pages/admin/machines/WarningPanel.tsx`
<!-- /dashboard-workflow-audit:generated -->
