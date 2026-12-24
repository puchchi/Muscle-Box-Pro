# Voice prompts

## Reviewed behavior

Route: admin `/admin/voices`; other consoles append `/voices`. Gate `voiceDefaults.view`; upload, replace, remove and save need `voiceDefaults.edit` (`AdminMachineVoices.tsx:47`, `:123`). Leaving with unsaved changes asks "You have unsaved changes. Discard them?" (`:50`).

Evidence paths are relative to `client/src/pages/admin/`.

| Widget/action | Test ID | Behavior/condition | Evidence |
| --- | --- | --- | --- |
| Default prompts card | `card-voice-defaults`, `voice-slots`, `voice-1` to `voice-5` | Moments: 1 customer touches an ad to close it; 2 making starts; 3 drink ready; 4 making failed; 5 cup left in holder | `AdminMachineVoices.tsx:119`; `machines/VoiceSlots.tsx:61` |
| Upload / Replace | `voice-<p>-upload`, `voice-<p>-file`, `voice-<p>-empty`, `voice-<p>-error`, `voice-<p>-source` | Button reads Upload, Replace or "Uploading…"; MP3/AAC/WAV up to 1 MB | `machines/VoiceSlots.tsx:112` |
| Remove | `voice-<p>-remove` | No confirm; takes effect only on Save | `machines/VoiceSlots.tsx:120` |
| Save default prompts | `button-save-voices` | Saves all positions with expected version; success in `voices-notice` with the app start note | `AdminMachineVoices.tsx:106`, `:126` |
| Errors | `voices-error`, `button-reload-voices` | Reload appears on stale data; Try again when the first load fails | `AdminMachineVoices.tsx:96` |
| Machines with their own prompts | `card-voice-overrides`, `voice-overrides-table`, `override-<sn>` | Lists overriding machines | `AdminMachineVoices.tsx:140` |
| Open / Edit machine | `open-override-<sn>`, `edit-override-<sn>` | Machine link needs `machines.list.view`; "Edit" opens `/<sn>?tab=voices` and needs `machines.list.view` and `machineVoices.view` | `AdminMachineVoices.tsx:158`, `:173` |

API: `GET /voices`, `PUT /voices` (`client/src/lib/adminMachineApi.ts:372`), plus uploads.

Related: [Machine detail](machine-detail.md).

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `voices`; admin /admin/voices, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): One audio file for each moment of a sale. MP3, AAC or WAV, up to 1 MB each.. Page source: `client/src/pages/admin/AdminMachineVoices.tsx`. Permission: "voiceDefaults.view". Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| MachinesHeader | Voice prompts | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineVoices.tsx:92` |
| ProblemPanel | not explicit | voices-error | onRetry={data ? undefined : () => void load()} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineVoices.tsx:97` |
| Button | Reload | button-reload-voices | onClick={() => void load()} | stale | root JSX | `client/src/pages/admin/AdminMachineVoices.tsx:100` |
| SuccessPanel | not explicit | voices-notice | none | notice | root JSX | `client/src/pages/admin/AdminMachineVoices.tsx:107` |
| Card | Default prompts | card-voice-defaults | none | (data \|\| !problem) | root JSX | `client/src/pages/admin/AdminMachineVoices.tsx:113` |
| VoiceSlots | not explicit | none | onChange={setFiles}; onUploading={setUploading} | files (true branch); (data \|\| !problem) | root JSX | `client/src/pages/admin/AdminMachineVoices.tsx:124` |
| Button | not explicit | button-save-voices | onClick={() => void save()} | canEdit; files (true branch); (data \|\| !problem); disabled={saving \|\| uploading} | root JSX | `client/src/pages/admin/AdminMachineVoices.tsx:127` |
| Card | Machines with their own prompts | card-voice-overrides | none | (data \|\| !problem) | root JSX | `client/src/pages/admin/AdminMachineVoices.tsx:138` |
| DataTable | not explicit | voice-overrides-table | none | (data \|\| !problem) | root JSX | `client/src/pages/admin/AdminMachineVoices.tsx:144` |
| Head | not explicit | none | none | (data \|\| !problem) | root JSX | `client/src/pages/admin/AdminMachineVoices.tsx:145` |
| Col | Machine | none | none | (data \|\| !problem) | root JSX | `client/src/pages/admin/AdminMachineVoices.tsx:146` |
| Col | Name | none | none | (data \|\| !problem) | root JSX | `client/src/pages/admin/AdminMachineVoices.tsx:147` |
| Col | Own prompts | none | none | (data \|\| !problem) | root JSX | `client/src/pages/admin/AdminMachineVoices.tsx:148` |
| Col | Operate | none | none | (data \|\| !problem) | root JSX | `client/src/pages/admin/AdminMachineVoices.tsx:149` |
| tr | not explicit | {`override-${o.sn}`} | none | !data \|\| data.overrides.length === 0 (false branch); (data \|\| !problem) | root JSX | `client/src/pages/admin/AdminMachineVoices.tsx:156` |
| ConsoleLink | not explicit | {`open-override-${o.sn}`} | none | canOpenMachines (true branch); !data \|\| data.overrides.length === 0 (false branch); (data \|\| !problem) | root JSX | `client/src/pages/admin/AdminMachineVoices.tsx:159` |
| ConsoleLink | Edit | {`edit-override-${o.sn}`} | none | canOpenOverride; !data \|\| data.overrides.length === 0 (false branch); (data \|\| !problem) | root JSX | `client/src/pages/admin/AdminMachineVoices.tsx:172` |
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
| input | not explicit | {`${testId}-input`} | onChange={(event) => { const file = event.target.files?.[0]; event.target.value = ""; if (file) onFile(file); }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/mediaBits.tsx:172` |
| Button | not explicit | {testId} | onClick={() => input.current?.click()} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/mediaBits.tsx:184` |
| ol | not explicit | voice-slots | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/VoiceSlots.tsx:61` |
| li | not explicit | {`voice-${p}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/VoiceSlots.tsx:68` |
| span | not explicit | {`voice-${p}-file`} | none | playing (true branch) | dependency candidate | `client/src/pages/admin/machines/VoiceSlots.tsx:83` |
| Pill | not explicit | {`voice-${p}-source`} | none | inherited; playing (true branch) | dependency candidate | `client/src/pages/admin/machines/VoiceSlots.tsx:88` |
| p | not explicit | {`voice-${p}-empty`} | none | playing (false branch) | dependency candidate | `client/src/pages/admin/machines/VoiceSlots.tsx:96` |
| p | not explicit | {`voice-${p}-error`} | none | error | dependency candidate | `client/src/pages/admin/machines/VoiceSlots.tsx:101` |
| FileButton | {uploading === p ? "Uploading…" : own ? "Replace" : inherited ? "Use own file" : "Upload"} | {`voice-${p}-upload`} | onFile={(file) => void pick(p, file)} | !readOnly; disabled={uploading !== null} | dependency candidate | `client/src/pages/admin/machines/VoiceSlots.tsx:108` |
| button | not explicit | {`voice-${p}-remove`} | onClick={() => onChange({ ...files, [p]: null })} | !readOnly && own | dependency candidate | `client/src/pages/admin/machines/VoiceSlots.tsx:116` |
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
| fetchVoices | GET | /voices | `client/src/pages/admin/AdminMachineVoices.tsx:55` | `client/src/lib/adminMachineApi.ts:372` |
| setVoiceDefaults | PUT | /voices | `client/src/pages/admin/AdminMachineVoices.tsx:75` | `client/src/lib/adminMachineApi.ts:374` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |
| contentTypeOf | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/mediaBits.tsx:94` (dependency candidate) | `client/src/lib/adminMachineApi.ts:323` |
| uploadMachineFile | POST, PUT, POST | /uploads; /uploads/${seg(started.data.uploadId)}/complete | `client/src/pages/admin/machines/VoiceSlots.tsx:49` (dependency candidate) | `client/src/lib/adminMachineApi.ts:328` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| ConsoleLink | {`/${encodeURIComponent(o.sn)}`} | `client/src/pages/admin/AdminMachineVoices.tsx:159` |
| ConsoleLink | {`/${encodeURIComponent(o.sn)}?tab=voices`} | `client/src/pages/admin/AdminMachineVoices.tsx:172` |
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

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): none resolved; inspect expressions above.

### Permission and role checks

| Expression | Evidence |
| --- | --- |
| canEdit = session.can.has("voiceDefaults.edit") | `client/src/pages/admin/AdminMachineVoices.tsx:47` |
| session.can.has("voiceDefaults.edit") | `client/src/pages/admin/AdminMachineVoices.tsx:47` |
| canOpenMachines = session.can.has("machines.list.view") | `client/src/pages/admin/AdminMachineVoices.tsx:48` |
| session.can.has("machines.list.view") | `client/src/pages/admin/AdminMachineVoices.tsx:48` |
| canOpenOverride = canOpenMachines && session.can.has("machineVoices.view") | `client/src/pages/admin/AdminMachineVoices.tsx:49` |
| session.can.has("machineVoices.view") | `client/src/pages/admin/AdminMachineVoices.tsx:49` |

### Read dependencies

- `client/src/pages/admin/AdminMachineVoices.tsx`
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
- `client/src/pages/admin/pageState.ts`
- `client/src/pages/admin/machines/mediaBits.tsx`
- `client/src/pages/admin/machines/VoiceSlots.tsx`
- `client/src/pages/admin/machines/MachinesUi.tsx`
<!-- /dashboard-workflow-audit:generated -->
