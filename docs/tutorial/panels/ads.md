# Ads

## Reviewed behavior

Route: admin `/admin/ads`; other consoles append `/ads`. Manage reusable fullscreen media ads, then open one to choose machines and time windows. Gate `ads.view`. Add and Delete need `ads.edit` (`AdminMachineAds.tsx:60`, `:110`, `:207`). The name filter and page are held in the URL (`name`, `page`), and the ad page links back to them.

Evidence paths are relative to `client/src/pages/admin/`.

| Widget/action | Test ID | Behavior/condition | Evidence |
| --- | --- | --- | --- |
| Read-only note | `ads-readonly` | Without `ads.edit`: "You can view ads but not change them." | `AdminMachineAds.tsx:121` |
| Add ad | `button-add-ad` | `ads.edit` only; opens the Add ad dialog | `AdminMachineAds.tsx:110` |
| Name or number filter | `filter-ad-name`, `button-search`, `button-reset` | Search applies the trimmed name and returns to page 1 | `AdminMachineAds.tsx:146` |
| Table | `ads-table`, `row-ad-<adId>`, `where-<adId>` | Preview, Name, Type, Size, Where shown, Updated, Operate | `AdminMachineAds.tsx:149` |
| Open ad | `edit-ad-<adId>` | Says "Edit" with `ads.edit`, otherwise "View" | `AdminMachineAds.tsx:188` |
| Where shown | `where-shown-<adId>` | Opens the detail page at `#where-shown` | `AdminMachineAds.tsx:195` |
| Delete | `delete-ad-<adId>`; dialog `delete-ad`, confirm `delete-ad-confirm` | `ads.edit` only. The message says whether the ad is set to show on machines, with a note about when the app picks changes up | `AdminMachineAds.tsx:207`, `:269` |
| Add dialog | `add-ad-dialog`, `ad-form` | Submit "Add and choose where it shows" opens the new ad at `#where-shown`. Closing with X, Escape or outside click while changed asks "You have unsaved changes. Discard them?", as does the form's Cancel button | `AdminMachineAds.tsx:240`; `machines/AdForm.tsx:184` |
| File | `button-ad-file` ("Upload file"/"Replace file"/"Uploading…"), `ad-file-name`, `error-ad-file` | JPG/PNG up to 5 MB (shows 10 s, cropped to 1080×1920) or MP4 H.264 up to 100 MB | `machines/AdForm.tsx:147` |
| Name, description | `#ad-name`, `input-ad-description` | Name required | `machines/AdForm.tsx:156` |
| Save, stale reload | `button-save-ad`, `button-reload-ad` | Errors show in `ad-form-error` | `machines/AdForm.tsx:133` |
| Live panel | `ads-live`, `button-ads-live-refresh`, `ads-live-<sn>`, `ads-live-state-<sn>`, `ads-live-waiting-<sn>`, `ads-live-missing-<sn>`, `ads-live-playing-<sn>` | Needs `dataSync.view` and machine operations configured. Partners load automatically; others press "Check machines", then "Refresh". Ad names come from the current list page plus names returned by sync. A quietly refused request hides the panel | `machines/AdsLivePanel.tsx:12`, `:44` |
| Messages, paging | `ads-error` (with retry), `ads-notice`, `ads-live-error`, `pager-*` | Request outcomes and server paging | `AdminMachineAds.tsx:119` |

API: `GET /ads`, `POST /ads`, `DELETE /ads/:adId` (`client/src/lib/adminMachineApi.ts:358`), plus signed uploads.

Related: [Ad detail](ad-detail.md) (has the plays report link), [Reports](reports.md), [Machine detail](machine-detail.md), [Live on machines](sync.md).

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `ads`; admin /admin/ads, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): Full-screen ads a machine plays after 3 minutes idle on the menu. They play only if the machine's own Play ads switch is on.. Page source: `client/src/pages/admin/AdminMachineAds.tsx`. Permission: "ads.view". Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| MachinesHeader | Ads | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAds.tsx:106` |
| Button | Add ad | button-add-ad | onClick={() => { setNotice(null); setAdding(true); }} | canEdit | root JSX | `client/src/pages/admin/AdminMachineAds.tsx:111` |
| ProblemPanel | not explicit | ads-error | onRetry={() => void load()} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAds.tsx:127` |
| p | You can view ads but not change them. | ads-readonly | none | !canEdit | root JSX | `client/src/pages/admin/AdminMachineAds.tsx:129` |
| SuccessPanel | not explicit | ads-notice | none | notice | root JSX | `client/src/pages/admin/AdminMachineAds.tsx:135` |
| FilterBar | not explicit | none | onSearch={() => { setPage(1); setName(draftName.trim()); }}; onReset={() => { setDraftName(""); setName(""); setPage(1); }} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAds.tsx:143` |
| TextFilter | Name or number | filter-ad-name | onChange={setDraftName} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAds.tsx:154` |
| DataTable | not explicit | ads-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAds.tsx:157` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAds.tsx:158` |
| Col | Preview | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAds.tsx:159` |
| Col | Name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAds.tsx:160` |
| Col | Type | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAds.tsx:161` |
| Col | Size | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAds.tsx:162` |
| Col | Where shown | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAds.tsx:163` |
| Col | Updated | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAds.tsx:164` |
| Col | Operate | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAds.tsx:165` |
| tr | not explicit | {`row-ad-${ad.adId}`} | none | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineAds.tsx:172` |
| span | not explicit | {`where-${ad.adId}`} | none | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineAds.tsx:186` |
| ConsoleLink | not explicit | {`edit-ad-${ad.adId}`} | none | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineAds.tsx:193` |
| ConsoleLink | Where shown | {`where-shown-${ad.adId}`} | none | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineAds.tsx:200` |
| button | Delete | {`delete-ad-${ad.adId}`} | onClick={() => { setNotice(null); setDeleting(ad); }} | canEdit; rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineAds.tsx:208` |
| Pager | not explicit | none | onPage={setPage}; onPageSize={(size) => { setPageSize(size); setPage(1); }} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAds.tsx:227` |
| MachineDialog | Add ad | add-ad-dialog | onClose={() => { setAdding(false); setAddDirty(false); }} | adding | root JSX | `client/src/pages/admin/AdminMachineAds.tsx:239` |
| AdForm | not explicit | none | onSubmit={createAd}; onDirtyChange={setAddDirty}; onSaved={(ad) => router.push(consoleHref(session.role, `/ads/${encodeURIComponent(ad.adId)}#where-shown`))} | adding | root JSX | `client/src/pages/admin/AdminMachineAds.tsx:250` |
| ConfirmDialog | {deleting ? `Delete ${deleting.name}?` : "Delete ad"} | delete-ad | onConfirm={() => void confirmDelete()}; onClose={() => setDeleting(null)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAds.tsx:261` |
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
| section | Are the ads live on the machines | ads-live | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/AdsLivePanel.tsx:44` |
| h2 | Live on the machines | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/AdsLivePanel.tsx:47` |
| Button | not explicit | button-ads-live-refresh | onClick={() => void load()} | disabled={loading} | dependency candidate | `client/src/pages/admin/machines/AdsLivePanel.tsx:50` |
| ProblemPanel | not explicit | ads-live-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/AdsLivePanel.tsx:55` |
| li | not explicit | {`ads-live-${m.sn}`} | none | machines && machines.length > 0 | dependency candidate | `client/src/pages/admin/machines/AdsLivePanel.tsx:64` |
| Pill | not explicit | {`ads-live-state-${m.sn}`} | none | machines && machines.length > 0 | dependency candidate | `client/src/pages/admin/machines/AdsLivePanel.tsx:69` |
| p | The machine still has the older version of the ads. | {`ads-live-waiting-${m.sn}`} | none | !offline && ads?.status === "waiting"; machines && machines.length > 0 | dependency candidate | `client/src/pages/admin/machines/AdsLivePanel.tsx:76` |
| p | Not on screen yet, the file has not downloaded: | {`ads-live-missing-${m.sn}`} | none | !offline && ads && ads.missing.length > 0; machines && machines.length > 0 | dependency candidate | `client/src/pages/admin/machines/AdsLivePanel.tsx:81` |
| p | Showing now: | {`ads-live-playing-${m.sn}`} | none | !offline && ads && ads.playing.length > 0; machines && machines.length > 0 | dependency candidate | `client/src/pages/admin/machines/AdsLivePanel.tsx:86` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| createAd | POST | /ads | `client/src/pages/admin/AdminMachineAds.tsx:250` | `client/src/lib/adminMachineApi.ts:362` |
| deleteAd | DELETE | /ads/${seg(adId)} | `client/src/pages/admin/AdminMachineAds.tsx:90` | `client/src/lib/adminMachineApi.ts:367` |
| fetchAds | GET | /ads${queryString({ name, page, pageSize })} | `client/src/pages/admin/AdminMachineAds.tsx:66` | `client/src/lib/adminMachineApi.ts:357` |
| machineOpsConfigured | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/AdminMachineAds.tsx:139` | `client/src/lib/adminOpsApi.ts:21` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |
| contentTypeOf | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/AdForm.tsx:85` (dependency candidate) | `client/src/lib/adminMachineApi.ts:323` |
| uploadMachineFile | POST, PUT, POST | /uploads; /uploads/${seg(started.data.uploadId)}/complete | `client/src/pages/admin/machines/AdForm.tsx:101` (dependency candidate) | `client/src/lib/adminMachineApi.ts:328` |
| contentTypeOf | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/mediaBits.tsx:94` (dependency candidate) | `client/src/lib/adminMachineApi.ts:323` |
| fetchFleetSync | GET | /sync${queryString({ machine: machineText })} | `client/src/pages/admin/machines/AdsLivePanel.tsx:23` (dependency candidate) | `client/src/lib/adminOpsApi.ts:80` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| ConsoleLink | {`/ads/${encodeURIComponent(ad.adId)}`} | `client/src/pages/admin/AdminMachineAds.tsx:177` |
| ConsoleLink | {`/ads/${encodeURIComponent(ad.adId)}`} | `client/src/pages/admin/AdminMachineAds.tsx:193` |
| ConsoleLink | {`/ads/${encodeURIComponent(ad.adId)}#where-shown`} | `client/src/pages/admin/AdminMachineAds.tsx:200` |
| router.push | consoleHref(session.role, `/ads/${encodeURIComponent(ad.adId)}#where-shown`) | `client/src/pages/admin/AdminMachineAds.tsx:256` |
| consoleHref | session.role, `/ads/${encodeURIComponent(ad.adId)}#where-shown` | `client/src/pages/admin/AdminMachineAds.tsx:256` |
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
| ConsoleLink | {`/${encodeURIComponent(m.sn)}`} | `client/src/pages/admin/machines/AdsLivePanel.tsx:66` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): [ad-detail](ad-detail.md).

### Permission and role checks

| Expression | Evidence |
| --- | --- |
| canEdit = session.can.has("ads.edit") | `client/src/pages/admin/AdminMachineAds.tsx:62` |
| session.can.has("ads.edit") | `client/src/pages/admin/AdminMachineAds.tsx:62` |
| session.can.has("dataSync.view") | `client/src/pages/admin/AdminMachineAds.tsx:139` |
| session.role === "partner" | `client/src/pages/admin/AdminMachineAds.tsx:140` |

### Read dependencies

- `client/src/pages/admin/AdminMachineAds.tsx`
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
- `client/src/pages/admin/pageState.ts`
- `client/src/pages/admin/machines/urlParams.ts`
- `client/src/pages/admin/AdminUi.tsx`
- `client/src/pages/admin/machines/AdForm.tsx`
- `client/src/pages/admin/machines/formBits.tsx`
- `client/src/pages/admin/machines/mediaBits.tsx`
- `client/src/pages/admin/machines/ImageCropDialog.tsx`
- `client/src/pages/admin/machines/MachinesUi.tsx`
- `client/src/pages/admin/machines/adRules.ts`
- `client/src/pages/admin/machines/AdsLivePanel.tsx`
- `client/src/pages/admin/machines/syncRules.ts`
<!-- /dashboard-workflow-audit:generated -->
