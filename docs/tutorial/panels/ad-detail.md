# Ad

## Reviewed behavior

Route: admin `/admin/ads/:adId`; other consoles append `/ads/:adId`.
Page gate is `ads.view`, not an edit permission. Two independent save surfaces:
Ad details (`card-ad`, shared `ad-form`) and Where shown
(`card-where-shown`, DOM anchor `#where-shown`). Evidence:
`client/src/pages/admin/AdminMachineAdDetail.tsx:69`, `:100`, `:190`.
The ad form is inventoried in [Ads](ads.md).

| Widget/action | Test ID | Behavior/condition | Evidence |
| --- | --- | --- | --- |
| Parent Ads link | none | Back to Ads | `AdminMachineAdDetail.tsx:74` |
| Detail errors/notices | `ad-error`, `ad-notice` | Load/update outcomes | `:90` |
| Schedule row fieldset | `schedule-row-${i}` | One machine can occur in only one row; IST dates | `:217`; `machines/adRules.ts` |
| Empty schedule message | `no-schedules` | No machine target yet | `:206` |
| Remove row | `remove-row-${i}` | Local removal until save | `:221` |
| All machines / Chosen machines | `all-machines-${i}`, `chosen-machines-${i}` | All machines is admin-only; chosen machines for others | `:234` |
| Machine picker | `picker-${i}` | Filter and checkboxes; owner visibility uses `owner.view` | `:266`; `machines/scopeBits.tsx:114` |
| Start / End | `start-${i}-date`, `start-${i}-time`, `end-${i}-date`, `end-${i}-time` | Date/time fields; End has quick month buttons `end-${i}-plus-${months}` | `:272`; `machines/scopeBits.tsx:21`, `:82` |
| Play order | `sort-${i}` | Lower order plays first | `:275` |
| Add row | `button-add-row` | Capped by `MAX_SCHEDULE_ROWS` | `:285` |
| Save where shown | `button-save-schedules` | Validates then saves whole schedule list with expectedVersion | `:160`, `:302` |
| Error / reload | `schedules-error`, `button-reload-schedules` | Field errors, stale-write recovery | `:195` |

Calls: `fetchAd`, `fetchAllMachines`, `updateAd`, `setAdSchedules`;
`GET /ads/:adId`, paged `GET /machines`, `PATCH /ads/:adId`,
`PUT /ads/:adId/schedules` (`client/src/lib/adminMachineApi.ts:138`, `:359`).
Successful writes surface `restartPending`; scheduled is not proof of loaded
or playing. Related: [Ads](ads.md), [Reports](reports.md), [Sync](sync.md).

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `ads/:adId`; admin /admin/ads/:adId, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): { <span className="flex flex-wrap items-center gap-2"> <ConsoleLink href="/ads" className="text-primary hover:underline"> Ads </ConsoleLink> <span aria-hidden>/</span> <span className="font-mono text-xs">{adId}</span> {ad && ( <span className="text-xs"> Last edited {formatIstStamp(ad.updatedAt)} {ad.updatedBy ? ` by ${ad.updatedBy}` : ""}. </span> )} </span> }. Page source: `client/src/pages/admin/AdminMachineAdDetail.tsx`. Permission: "ads.view". Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| MachinesHeader | {ad ? ad.name : "Ad"} | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:70` |
| ProblemPanel | not explicit | ad-error | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:89` |
| SuccessPanel | not explicit | ad-notice | none | notice | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:92` |
| Card | Ad details | card-ad | none | ad | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:98` |
| AdForm | not explicit | none | onSubmit={(input) => updateAd(ad.adId, input, ad.version)}; onReload={() => void load()}; onSaved={(saved, restartPending) => { setAd(saved); setNotice(saved.schedules.length > 0 ? appStartNotice(restartPending) : "Saved."); }} | ad | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:100` |
| ScheduleCard | not explicit | none | onReload={() => void load()}; onSaved={(saved, restartPending) => { setAd(saved); setNotice(appStartNotice(restartPending)); }} | ad | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:114` |
| Card | Where shown | card-where-shown | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:185` |
| ProblemPanel | not explicit | schedules-error | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:192` |
| Button | Reload | button-reload-schedules | onClick={onReload} | stale | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:194` |
| p | Not shown on any machine yet. Add a row to choose machines and a time window. | no-schedules | none | rows.length === 0 | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:205` |
| fieldset | not explicit | {`schedule-row-${i}`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:214` |
| button | Remove | {`remove-row-${i}`} | onClick={() => setRows((rs) => rs.filter((r) => r.key !== row.key))} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:221` |
| input | All machines | {`all-machines-${i}`} | onChange={() => update(row.key, { allMachines: true })} | isAdmin | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:238` |
| input | Chosen machines | {`chosen-machines-${i}`} | onChange={() => update(row.key, { allMachines: false })} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:250` |
| MachinePicker | not explicit | {`picker-${i}`} | onChange={(sns) => update(row.key, { sns })} | !row.allMachines | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:262` |
| FieldError | not explicit | {`error-${at}.sns`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:264` |
| TimeField | Start | {`start-${i}`} | onChange={(start) => update(row.key, { start })} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:268` |
| EndField | not explicit | {`end-${i}`} | onChange={(end) => update(row.key, { end })} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:269` |
| Input | not explicit | {`sort-${i}`} | onChange={(event) => update(row.key, { sort: event.target.value })} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:272` |
| FieldError | not explicit | {`error-${at}.sort`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:279` |
| Button | Add row | button-add-row | onClick={() => setRows((rs) => [...rs, blankRow(nextSort, isAdmin)])} | disabled={rows.length >= MAX_SCHEDULE_ROWS} | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:288` |
| Button | not explicit | button-save-schedules | onClick={() => void save()} | disabled={saving} | root JSX | `client/src/pages/admin/AdminMachineAdDetail.tsx:302` |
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
| form | not explicit | ad-form | onSubmit={submit} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/AdForm.tsx:124` |
| ProblemPanel | not explicit | ad-form-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/AdForm.tsx:125` |
| Button | Reload | button-reload-ad | onClick={onReload} | stale && onReload | dependency candidate | `client/src/pages/admin/machines/AdForm.tsx:127` |
| FileButton | {uploading ? "Uploading…" : file ? "Replace file" : "Upload file"} | button-ad-file | onFile={(picked) => void pick(picked)} | disabled={uploading} | dependency candidate | `client/src/pages/admin/machines/AdForm.tsx:134` |
| p | · | ad-file-name | none | file | dependency candidate | `client/src/pages/admin/machines/AdForm.tsx:142` |
| FormRow | Name | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/AdForm.tsx:148` |
| TextInput | not explicit | none | onChange={(name) => setValues((v) => ({ ...v, name }))} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/AdForm.tsx:149` |
| FormRow | Description | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/AdForm.tsx:151` |
| textarea | not explicit | input-ad-description | onChange={(event) => setValues((v) => ({ ...v, description: event.target.value }))} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/AdForm.tsx:152` |
| p | not explicit | error-ad-file | none | errors.file | dependency candidate | `client/src/pages/admin/machines/AdForm.tsx:168` |
| Button | Cancel | none | onClick={onCancel} | onCancel | dependency candidate | `client/src/pages/admin/machines/AdForm.tsx:177` |
| Button | not explicit | button-save-ad | none | disabled={saving \|\| uploading} | dependency candidate | `client/src/pages/admin/machines/AdForm.tsx:181` |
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
| div | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:182` |
| input | All machines | {`${testId}-all`} | onChange={() => onChange({ allMachines: true, sns })} | admin | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:187` |
| input | Chosen machines | {`${testId}-chosen`} | onChange={() => onChange({ allMachines: false, sns })} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:199` |
| MachinePicker | not explicit | {`${testId}-picker`} | onChange={(next) => onChange({ allMachines: false, sns: next })} | !allMachines | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:210` |
| FieldError | not explicit | {`error-${testId}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:211` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:234` |
| Input | Find a good | none | onChange={(event) => setQuery(event.target.value)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:236` |
| input | not explicit | {`${testId}-${g.goodsId}`} | onChange={() => toggle(g.goodsId)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:249` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| fetchAd | GET | /ads/${seg(adId)} | `client/src/pages/admin/AdminMachineAdDetail.tsx:44` | `client/src/lib/adminMachineApi.ts:360` |
| fetchAllMachines | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/AdminMachineAdDetail.tsx:56` | `client/src/lib/adminMachineApi.ts:133` |
| setAdSchedules | PUT | /ads/${seg(adId)}/schedules | `client/src/pages/admin/AdminMachineAdDetail.tsx:168` | `client/src/lib/adminMachineApi.ts:369` |
| updateAd | PATCH | /ads/${seg(adId)} | `client/src/pages/admin/AdminMachineAdDetail.tsx:104` | `client/src/lib/adminMachineApi.ts:364` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |
| contentTypeOf | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/AdForm.tsx:78` (dependency candidate) | `client/src/lib/adminMachineApi.ts:323` |
| uploadMachineFile | POST, PUT, POST | /uploads; /uploads/${seg(started.data.uploadId)}/complete | `client/src/pages/admin/machines/AdForm.tsx:94` (dependency candidate) | `client/src/lib/adminMachineApi.ts:328` |
| contentTypeOf | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/mediaBits.tsx:94` (dependency candidate) | `client/src/lib/adminMachineApi.ts:323` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| ConsoleLink | /ads | `client/src/pages/admin/AdminMachineAdDetail.tsx:74` |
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
| ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): [ads](ads.md).

### Permission and role checks

| Expression | Evidence |
| --- | --- |
| isAdmin = useViewer().role === "admin" | `client/src/pages/admin/AdminMachineAdDetail.tsx:155` |
| useViewer().role === "admin" | `client/src/pages/admin/AdminMachineAdDetail.tsx:155` |

### Read dependencies

- `client/src/pages/admin/AdminMachineAdDetail.tsx`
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
- `client/src/pages/admin/machines/AdForm.tsx`
- `client/src/pages/admin/machines/formBits.tsx`
- `client/src/pages/admin/machines/mediaBits.tsx`
- `client/src/pages/admin/machines/ImageCropDialog.tsx`
- `client/src/pages/admin/machines/MachinesUi.tsx`
- `client/src/pages/admin/machines/adRules.ts`
- `client/src/pages/admin/machines/scopeBits.tsx`
- `client/src/pages/admin/machines/quickEnd.ts`
<!-- /dashboard-workflow-audit:generated -->
