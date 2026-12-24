# Ad

## Reviewed behavior

Route: admin `/admin/ads/:adId`; other consoles append `/ads/:adId`. Gate `ads.view`; editing needs `ads.edit` (`AdminMachineAdDetail.tsx:48`). Two separate save areas: ad details (`card-ad`) and Where shown (`card-where-shown`, anchor `#where-shown`). Leaving the page with unsaved changes in either asks "You have unsaved changes. Discard them?" (`:49`); reloading one card asks the same if the other is changed (`:75`).

Evidence paths are relative to `client/src/pages/admin/`.

| Widget/action | Test ID | Behavior/condition | Evidence |
| --- | --- | --- | --- |
| Report link | `link-report` | Plays report filtered to this ad; needs `stats.view` | `AdminMachineAdDetail.tsx:89` |
| Load errors, notice | `ad-error`, `ad-machines-error`, `ad-notice` | `ad-error` has retry when nothing loaded; machines error has retry | `AdminMachineAdDetail.tsx:107` |
| Read-only view | `ad-readonly`, `card-ad`, `card-where-shown` | Without `ads.edit`: "You can view ads but not change them." Rows show Showing now/Upcoming/Ended and machine links; or "Not shown on any machine." | `AdminMachineAdDetail.tsx:162` |
| Edit ad | `ad-form`, `button-save-ad` ("Save ad") | Same fields as [Ads](ads.md) | `AdminMachineAdDetail.tsx:119` |
| Rows | `schedule-row-<i>`, `remove-row-<i>`, `no-schedules` | Removing is local until saved | `AdminMachineAdDetail.tsx:282` |
| Scope | `all-machines-<i>`, `chosen-machines-<i>`, `picker-<i>` | "All machines" is admin only | `AdminMachineAdDetail.tsx:321` |
| Start/End and order | `start-<i>-date`, `start-<i>-time`, `end-<i>-date`, `end-<i>-time`, `end-<i>-plus-<months>`, `sort-<i>` | India time; lower play order goes first | `AdminMachineAdDetail.tsx:345` |
| Add row | `button-add-row` | Capped at `MAX_SCHEDULE_ROWS` | `AdminMachineAdDetail.tsx:372` |
| Save where shown | `button-save-schedules`, `schedules-status` | Validates ("Some rows need fixing.") and saves the whole list; status appears beside the button | `AdminMachineAdDetail.tsx:380` |
| Stop showing | `empty-schedules`, `empty-schedules-confirm` | Saving zero rows when the ad had rows asks "Stop showing this ad?"; confirm "Stop showing" | `AdminMachineAdDetail.tsx:399` |
| Errors, stale data | `schedules-error`, `button-reload-schedules` | Reload appears after someone else changed the ad | `AdminMachineAdDetail.tsx:269` |

API: `GET /ads/:adId`, paged `GET /machines`, `PATCH /ads/:adId`, `PUT /ads/:adId/schedules` with `expectedVersion` (`client/src/lib/adminMachineApi.ts:360`). A saved schedule does not prove a machine has loaded or played the ad.

Related: [Ads](ads.md), [Reports](reports.md), [Live on machines](sync.md).

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `ads/:adId`; admin /admin/ads/:adId, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): { <span className="flex flex-wrap items-center gap-2"> <ConsoleLink href={listHref} className="text-primary hover:underline"> Ads </ConsoleLink> <span aria-hidden>/</span> <span className="font-mono text-xs">{adId}</span> {ad && ( <span className="text-xs"> Last edited {formatIstStamp(ad.updatedAt)} {ad.updatedBy ? ` by ${ad.updatedBy}` : ""}. </span> )} </span> }. Page source: `client/src/pages/admin/AdminMachineAdDetail.tsx`. Permission: "ads.view". Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| MachinesHeader | {ad ? ad.name : "Ad"} | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:88` |
| ProblemPanel | not explicit | ad-error | onRetry={ad ? undefined : () => void load()} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:108` |
| ProblemPanel | not explicit | ad-machines-error | onRetry={() => void loadMachines()} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:109` |
| SuccessPanel | not explicit | ad-notice | none | notice | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:112` |
| Card | Ad details | card-ad | none | ad && canEdit | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:120` |
| AdForm | not explicit | none | onSubmit={(input) => updateAd(ad.adId, input, ad.version)}; onReload={() => reload(schedulesDirty)}; onDirtyChange={setFormDirty}; onSaved={(saved, restartPending) => { setAd(saved); setNotice(saved.schedules.length > 0 ? appStartNotice(restartPending) : "Saved."); }} | ad && canEdit | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:122` |
| ScheduleCard | not explicit | none | onReload={() => reload(formDirty)}; onDirtyChange={setSchedulesDirty}; onSaved={(saved, restartPending) => { setAd(saved); setNotice(appStartNotice(restartPending)); }} | ad && canEdit | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:137` |
| div | not explicit | ad-readonly | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:163` |
| Card | Ad details | card-ad | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:165` |
| Card | Where shown | card-where-shown | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:174` |
| Card | Where shown | card-where-shown | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:263` |
| ProblemPanel | not explicit | schedules-error | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:270` |
| Button | Reload | button-reload-schedules | onClick={onReload} | stale | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:272` |
| p | Not shown on any machine yet. Add a row to choose machines and a time window. | no-schedules | none | rows.length === 0 | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:283` |
| fieldset | not explicit | {`schedule-row-${i}`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:292` |
| button | Remove | {`remove-row-${i}`} | onClick={() => setRows((rs) => rs.filter((r) => r.key !== row.key))} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:299` |
| input | All machines | {`all-machines-${i}`} | onChange={() => update(row.key, { allMachines: true })} | isAdmin | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:316` |
| input | Chosen machines | {`chosen-machines-${i}`} | onChange={() => update(row.key, { allMachines: false })} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:328` |
| MachinePicker | not explicit | {`picker-${i}`} | onChange={(sns) => update(row.key, { sns })} | !row.allMachines | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:340` |
| FieldError | not explicit | {`error-${at}.sns`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:342` |
| TimeField | Start | {`start-${i}`} | onChange={(start) => update(row.key, { start })} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:346` |
| EndField | not explicit | {`end-${i}`} | onChange={(end) => update(row.key, { end })} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:347` |
| Input | not explicit | {`sort-${i}`} | onChange={(event) => update(row.key, { sort: event.target.value })} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:350` |
| FieldError | not explicit | {`error-${at}.sort`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:357` |
| Button | Add row | button-add-row | onClick={() => setRows((rs) => [...rs, blankRow(nextSort, isAdmin)])} | disabled={rows.length >= MAX_SCHEDULE_ROWS} | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:366` |
| p | not explicit | schedules-status | none | (status \|\| problem) | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:381` |
| Button | not explicit | button-save-schedules | onClick={() => void save()} | disabled={saving} | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:385` |
| ConfirmDialog | Stop showing this ad? | empty-schedules | onConfirm={() => void save(true)}; onClose={() => setConfirmEmpty(false)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:391` |
| GatedLink | Orders | link-orders | none | showOrders | dependency candidate | `client/src/pages/admin/machines/ActivityLinks.tsx:16` |
| GatedLink | Report | link-report | none | showReport | dependency candidate | `client/src/pages/admin/machines/ActivityLinks.tsx:21` |
| ConsoleLink | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/entityLinks.tsx:24` |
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
| form | not explicit | ad-form | onSubmit={submit} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/AdForm.tsx:132` |
| ProblemPanel | not explicit | ad-form-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/AdForm.tsx:133` |
| Button | Reload | button-reload-ad | onClick={onReload} | stale && onReload | dependency candidate | `client/src/pages/admin/machines/AdForm.tsx:135` |
| FileButton | {uploading ? "Uploading…" : file ? "Replace file" : "Upload file"} | button-ad-file | onFile={(picked) => void pick(picked)} | disabled={uploading} | dependency candidate | `client/src/pages/admin/machines/AdForm.tsx:142` |
| p | · | ad-file-name | none | file | dependency candidate | `client/src/pages/admin/machines/AdForm.tsx:150` |
| FormRow | Name | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/AdForm.tsx:156` |
| TextInput | not explicit | none | onChange={(name) => setValues((v) => ({ ...v, name }))} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/AdForm.tsx:157` |
| FormRow | Description | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/AdForm.tsx:159` |
| textarea | not explicit | input-ad-description | onChange={(event) => setValues((v) => ({ ...v, description: event.target.value }))} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/AdForm.tsx:160` |
| p | not explicit | error-ad-file | none | errors.file | dependency candidate | `client/src/pages/admin/machines/AdForm.tsx:176` |
| Button | not explicit | button-save-ad | none | disabled={saving \|\| uploading} | dependency candidate | `client/src/pages/admin/machines/AdForm.tsx:185` |
| p | not explicit | {`error-${htmlFor}`} | none | error | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:31` |
| Input | {ariaLabel} | {`input-${id}`} | onChange={(event) => onChange(event.target.value)}; onPaste={onPaste} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:67` |
| select | not explicit | {`input-${id}`} | onChange={(event) => onChange(event.target.value)} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:101` |
| button | {label} | {testId} | onClick={onClick} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:143` |
| input | not explicit | {`${testId}-input`} | onChange={(event) => { const file = event.target.files?.[0]; event.target.value = ""; if (file) onFile(file); }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/mediaBits.tsx:172` |
| Button | not explicit | {testId} | onClick={() => input.current?.click()} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/mediaBits.tsx:184` |
| MachineDialog | Crop picture | crop-dialog | onClose={onCancel} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ImageCropDialog.tsx:204` |
| Button | Cancel | button-crop-cancel | onClick={onCancel} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ImageCropDialog.tsx:212` |
| Button | not explicit | button-crop-confirm | onClick={confirm} | disabled={!natural \|\| tooSmall \|\| busy \|\| failed} | dependency candidate | `client/src/pages/admin/machines/ImageCropDialog.tsx:215` |
| div | Crop area. Drag the picture, or use the arrow keys, to move it. Plus and minus zoom. | crop-area | onPointerDown={(event) => { event.currentTarget.setPointerCapture(event.pointerId); drag.current = { from: { x: event.clientX, y: event.clientY }, start: offset }; }}; onPointerMove={(event) => { const d = drag.current; if (!d \|\| !natural) return; setOffset(clampOffset({ x: d.start.x + event.clientX - d.from.x, y: d.start.y + event.clientY - d.from.y }, natural, scale, view, viewH)); }}; onPointerUp={() => (drag.current = null)}; onPointerCancel={() => (drag.current = null)}; onKeyDown={(event) => { if (event.key === "+" \|\| event.key === "=") return void (event.preventDefault(), changeZoom(zoom + 0.25)); if (event.key === "-") return void (event.preventDefault(), changeZoom(zoom - 0.25)); const step = { ArrowLeft: [KEY_STEP_PX, 0], ArrowRight: [-KEY_STEP_PX, 0], ArrowUp: [0, KEY_STEP_PX], ArrowDown: [0, -KEY_STEP_PX] }[event.key]; if (!step) return; event.preventDefault(); moveBy(step[0]!, step[1]!); }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ImageCropDialog.tsx:228` |
| img | not explicit | crop-image | onLoad={onLoad}; onError={() => setFailed(true)} | src | dependency candidate | `client/src/pages/admin/machines/ImageCropDialog.tsx:257` |
| IconButton | Zoom out | crop-zoom-out | onClick={() => changeZoom(zoom - 0.25)} | disabled={!canZoom \|\| zoom <= 1} | dependency candidate | `client/src/pages/admin/machines/ImageCropDialog.tsx:283` |
| input | Zoom | crop-zoom | onChange={(event) => changeZoom(Number(event.target.value))} | disabled={!canZoom} | dependency candidate | `client/src/pages/admin/machines/ImageCropDialog.tsx:286` |
| IconButton | Zoom in | crop-zoom-in | onClick={() => changeZoom(zoom + 0.25)} | disabled={!canZoom \|\| zoom >= maxZoom} | dependency candidate | `client/src/pages/admin/machines/ImageCropDialog.tsx:298` |
| span | not explicit | crop-output | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ImageCropDialog.tsx:304` |
| button | Reset | crop-reset | onClick={reset} | disabled={!natural} | dependency candidate | `client/src/pages/admin/machines/ImageCropDialog.tsx:309` |
| p | not explicit | crop-too-small | none | tooSmall && natural | dependency candidate | `client/src/pages/admin/machines/ImageCropDialog.tsx:326` |
| ImageCropDialog | not explicit | none | onCancel={() => done(null)}; onCropped={done} | pending (true branch) | dependency candidate | `client/src/pages/admin/machines/ImageCropDialog.tsx:349` |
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
| p | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:15` |
| Input | {`${label} date`} | {`${testId}-date`} | onChange={(event) => onChange(event.target.value ? `${event.target.value}T${time \|\| "00:00"}` : "")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:39` |
| Input | {`${label} time`} | {`${testId}-time`} | onChange={(event) => onChange(`${date}T${event.target.value \|\| "00:00"}`)} | disabled={!date} | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:47` |
| FieldError | not explicit | {`error-${testId}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:57` |
| TimeField | {label} | {testId} | onChange={onChange} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:80` |
| button | {`End ${length} ${from}`} | {`${testId}-plus-${months}`} | onClick={() => onChange(quickEnd(start, months, Date.now()))} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:83` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:126` |
| Input | Find a machine | none | onChange={(event) => setQuery(event.target.value)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:128` |
| input | not explicit | none | onChange={() => toggle(m.sn)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:141` |
| span | not explicit | {`picker-owner-${m.sn}`} | none | showOwner | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:146` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:186` |
| input | All machines | {`${testId}-all`} | onChange={() => onChange({ allMachines: true, sns })} | admin | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:191` |
| input | Chosen machines | {`${testId}-chosen`} | onChange={() => onChange({ allMachines: false, sns })} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:203` |
| MachinePicker | not explicit | {`${testId}-picker`} | onChange={(next) => onChange({ allMachines: false, sns: next })} | !allMachines | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:214` |
| FieldError | not explicit | {`error-${testId}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:215` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:238` |
| Input | Find a good | none | onChange={(event) => setQuery(event.target.value)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:240` |
| input | not explicit | {`${testId}-${g.goodsId}`} | onChange={() => toggle(g.goodsId)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:253` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| fetchAd | GET | /ads/${seg(adId)} | `client/src/pages/admin/AdminMachineAdDetail.tsx:53` | `client/src/lib/adminMachineApi.ts:360` |
| fetchAllMachines | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/AdminMachineAdDetail.tsx:64` | `client/src/lib/adminMachineApi.ts:133` |
| setAdSchedules | PUT | /ads/${seg(adId)}/schedules | `client/src/pages/admin/AdminMachineAdDetail.tsx:243` | `client/src/lib/adminMachineApi.ts:369` |
| updateAd | PATCH | /ads/${seg(adId)} | `client/src/pages/admin/AdminMachineAdDetail.tsx:126` | `client/src/lib/adminMachineApi.ts:364` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |
| contentTypeOf | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/AdForm.tsx:85` (dependency candidate) | `client/src/lib/adminMachineApi.ts:323` |
| uploadMachineFile | POST, PUT, POST | /uploads; /uploads/${seg(started.data.uploadId)}/complete | `client/src/pages/admin/machines/AdForm.tsx:101` (dependency candidate) | `client/src/lib/adminMachineApi.ts:328` |
| contentTypeOf | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/mediaBits.tsx:94` (dependency candidate) | `client/src/lib/adminMachineApi.ts:323` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| ConsoleLink | {listHref} | `client/src/pages/admin/AdminMachineAdDetail.tsx:93` |
| consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| GatedLink | {`/orders?${new URLSearchParams(orders)}`} | `client/src/pages/admin/machines/ActivityLinks.tsx:16` |
| GatedLink | {`/statistics?${new URLSearchParams(report)}`} | `client/src/pages/admin/machines/ActivityLinks.tsx:21` |
| ConsoleLink | {href} | `client/src/pages/admin/machines/entityLinks.tsx:24` |
| GatedLink | {machinePath(sn)} | `client/src/pages/admin/machines/entityLinks.tsx:38` |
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
| canEdit = session.can.has("ads.edit") | `client/src/pages/admin/AdminMachineAdDetail.tsx:48` |
| session.can.has("ads.edit") | `client/src/pages/admin/AdminMachineAdDetail.tsx:48` |
| isAdmin = useViewer().role === "admin" | `client/src/pages/admin/AdminMachineAdDetail.tsx:221` |
| useViewer().role === "admin" | `client/src/pages/admin/AdminMachineAdDetail.tsx:221` |

### Read dependencies

- `client/src/pages/admin/AdminMachineAdDetail.tsx`
- `client/src/pages/admin/machines/ConsoleLink.tsx`
- `client/src/pages/admin/machines/consolePaths.ts`
- `client/src/pages/admin/machines/viewer.tsx`
- `client/src/pages/admin/useAdminGuard.ts`
- `client/src/pages/admin/AdminShell.tsx`
- `client/src/pages/admin/adminFormat.ts`
- `client/src/pages/admin/machines/consoleHost.ts`
- `client/src/pages/admin/machines/ActivityLinks.tsx`
- `client/src/pages/admin/machines/entityLinks.tsx`
- `client/src/pages/admin/machines/MachinesShell.tsx`
- `client/src/pages/admin/ShellTopBar.tsx`
- `client/src/pages/admin/machines/newFeedbackCount.ts`
- `client/src/pages/admin/AdminUi.tsx`
- `client/src/pages/admin/machines/AdForm.tsx`
- `client/src/pages/admin/machines/formBits.tsx`
- `client/src/pages/admin/machines/mediaBits.tsx`
- `client/src/pages/admin/machines/ImageCropDialog.tsx`
- `client/src/pages/admin/machines/MachinesUi.tsx`
- `client/src/pages/admin/pageState.ts`
- `client/src/pages/admin/machines/adRules.ts`
- `client/src/pages/admin/machines/scopeBits.tsx`
- `client/src/pages/admin/machines/quickEnd.ts`
<!-- /dashboard-workflow-audit:generated -->
