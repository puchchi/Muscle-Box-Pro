# Machine assets

## Reviewed purpose and behaviour

"Machine assets": purchase and placement record per physical machine. Admin `/admin/assets`; append `/assets` to the other console bases in [roles](../roles.md). Gate `assets.view`; changes need `assets.edit`. Source `client/src/pages/admin/AdminMachineAssets.tsx`.

`button-add-asset` "Add machine". Stats `stat-owned`, `stat-invested`, `stat-deployed`, `stat-idle`. Table `assets-table`: Serial, Model, Machine, Where, Bought, Invested, Operate; `row-asset-<id>`, `asset-machine-<id>` (link with `machines.list.view`), `edit-asset-<id>`.

`asset-dialog`: Serial number, Model (default GS805), Supplier, Invoice number, Bought on, Price, GST paid, Landing costs, Where it is, Warehouse or Machine SN, Note; `button-save-asset`; `asset-error`. On a save conflict `button-reload-record` "Load the current record (discards your changes)". Esc, outside click, X and Cancel all ask before discarding edits.

`assets-error` and `assets-warehouses-error` have retry; `assets-notice`. A server without inventory shows "This server doesn't keep inventory yet…".

API: `fetchAssets`, `fetchWarehouses`, `createAsset`, `updateAsset` (with version).

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `assets`; admin /admin/assets, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): Every machine we have bought: what it cost and where it is. This is capital, not the cost of a drink.. Page source: `client/src/pages/admin/AdminMachineAssets.tsx`. Permission: "assets.view". Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| MachinesHeader | Machine assets | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:69` |
| Button | Add machine | button-add-asset | onClick={() => { setNotice(null); setEditing({ asset: null }); }} | canEdit | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:74` |
| ProblemPanel | not explicit | assets-error | onRetry={() => void load()} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:89` |
| ProblemPanel | not explicit | assets-warehouses-error | onRetry={() => void load()} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:90` |
| SuccessPanel | not explicit | assets-notice | none | notice | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:93` |
| StatCard | Machines owned | stat-owned | none | assets | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:99` |
| StatCard | Invested | stat-invested | none | assets | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:100` |
| StatCard | At gyms | stat-deployed | none | assets | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:106` |
| StatCard | Not earning | stat-idle | none | assets | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:107` |
| DataTable | not explicit | assets-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:117` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:118` |
| Col | Serial | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:119` |
| Col | Model | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:120` |
| Col | Machine | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:121` |
| Col | Where | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:122` |
| Col | Bought | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:123` |
| Col | Invested | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:124` |
| Col | Operate | none | none | canEdit | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:125` |
| tr | not explicit | {`row-asset-${a.assetId}`} | none | !assets \|\| assets.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:132` |
| GatedLink | not explicit | {`asset-machine-${a.assetId}`} | none | a.sn (true branch); !assets \|\| assets.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:137` |
| button | Edit | {`edit-asset-${a.assetId}`} | onClick={() => { setNotice(null); setEditing({ asset: a }); }} | canEdit; !assets \|\| assets.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:152` |
| AssetDialog | not explicit | none | onConflict={() => void load()}; onReopen={async (assetId) => { const fresh = (await load())?.find((a) => a.assetId === assetId); if (fresh) setEditing({ asset: fresh }); }}; onClose={() => setEditing(null)}; onSaved={async (serial) => { setEditing(null); setNotice(`Machine ${serial} saved.`); await load(); }} | editing | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:175` |
| MachineDialog | {asset ? `Edit ${asset.serialNo}` : "Add machine"} | asset-dialog | onClose={onClose} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:254` |
| Button | not explicit | button-save-asset | onClick={save} | disabled={saving} | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:264` |
| ProblemPanel | not explicit | asset-error | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:270` |
| Button | Load the current record (discards your changes) | button-reload-record | onClick={() => onReopen(asset.assetId)} | conflict && asset | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:272` |
| FormRow | Serial number | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:277` |
| TextInput | not explicit | none | onChange={set("serialNo")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:278` |
| FormRow | Model | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:280` |
| TextInput | not explicit | none | onChange={set("model")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:281` |
| FormRow | Supplier | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:283` |
| TextInput | not explicit | none | onChange={set("supplier")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:284` |
| FormRow | Invoice number | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:286` |
| TextInput | not explicit | none | onChange={set("invoiceNo")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:287` |
| FormRow | Bought on | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:289` |
| TextInput | not explicit | none | onChange={set("purchasedOn")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:290` |
| FormRow | Price | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:292` |
| TextInput | not explicit | none | onChange={set("cost")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:293` |
| FormRow | GST paid | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:295` |
| TextInput | not explicit | none | onChange={set("gst")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:296` |
| FormRow | Landing costs | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:298` |
| TextInput | not explicit | none | onChange={set("landed")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:299` |
| FormRow | Where it is | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:301` |
| NativeSelect | not explicit | none | onChange={(status) => setValues((v) => ({ ...v, status: status as AssetStatus }))} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:302` |
| FormRow | Warehouse | none | none | values.status === "in_warehouse" (true branch) | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:310` |
| NativeSelect | not explicit | none | onChange={set("warehouseId")} | values.status === "in_warehouse" (true branch) | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:311` |
| FormRow | Machine SN | none | none | values.status === "in_warehouse" (false branch) | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:319` |
| TextInput | not explicit | none | onChange={set("sn")} | values.status === "in_warehouse" (false branch) | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:320` |
| FormRow | Note | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:324` |
| TextInput | not explicit | none | onChange={set("note")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineAssets.tsx:325` |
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
| p | not explicit | {`error-${htmlFor}`} | none | error | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:31` |
| Input | {ariaLabel} | {`input-${id}`} | onChange={(event) => onChange(event.target.value)}; onPaste={onPaste} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:67` |
| select | not explicit | {`input-${id}`} | onChange={(event) => onChange(event.target.value)} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:101` |
| button | {label} | {testId} | onClick={onClick} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:143` |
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
| nav | Inventory | inventory-tabs | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/inventoryBits.tsx:18` |
| ConsoleLink | not explicit | {`inventory-tab-${tab.id}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/inventoryBits.tsx:22` |
| ConsoleLink | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/entityLinks.tsx:24` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| createAsset | POST | /assets | `client/src/pages/admin/AdminMachineAssets.tsx:239` | `client/src/lib/inventoryApi.ts:64` |
| fetchAssets | GET | /assets | `client/src/pages/admin/AdminMachineAssets.tsx:46` | `client/src/lib/inventoryApi.ts:62` |
| fetchWarehouses | GET | ${base}/warehouses | `client/src/pages/admin/AdminMachineAssets.tsx:46` | `client/src/lib/inventoryApi.ts:34` |
| updateAsset | PATCH | /assets/${seg(assetId)} | `client/src/pages/admin/AdminMachineAssets.tsx:239` | `client/src/lib/inventoryApi.ts:66` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| GatedLink | {machinePath(a.sn)} | `client/src/pages/admin/AdminMachineAssets.tsx:137` |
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
| ConsoleLink | {tab.href} | `client/src/pages/admin/machines/inventoryBits.tsx:22` |
| ConsoleLink | {href} | `client/src/pages/admin/machines/entityLinks.tsx:24` |
| GatedLink | {machinePath(sn)} | `client/src/pages/admin/machines/entityLinks.tsx:38` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): none resolved; inspect expressions above.

### Permission and role checks

| Expression | Evidence |
| --- | --- |
| canEdit = session.can.has("assets.edit") | `client/src/pages/admin/AdminMachineAssets.tsx:43` |
| session.can.has("assets.edit") | `client/src/pages/admin/AdminMachineAssets.tsx:43` |

### Read dependencies

- `client/src/pages/admin/AdminMachineAssets.tsx`
- `client/src/pages/admin/AdminShell.tsx`
- `client/src/pages/admin/adminFormat.ts`
- `client/src/pages/admin/machines/consoleHost.ts`
- `client/src/pages/admin/machines/viewer.tsx`
- `client/src/pages/admin/useAdminGuard.ts`
- `client/src/pages/admin/machines/consolePaths.ts`
- `client/src/pages/admin/AdminUi.tsx`
- `client/src/pages/admin/machines/MachinesShell.tsx`
- `client/src/pages/admin/machines/ConsoleLink.tsx`
- `client/src/pages/admin/ShellTopBar.tsx`
- `client/src/pages/admin/machines/newFeedbackCount.ts`
- `client/src/pages/admin/machines/formBits.tsx`
- `client/src/pages/admin/machines/MachinesUi.tsx`
- `client/src/pages/admin/pageState.ts`
- `client/src/pages/admin/machines/inventoryBits.tsx`
- `client/src/pages/admin/machines/entityLinks.tsx`
- `client/src/pages/admin/machines/inventoryRules.ts`
- `client/src/pages/admin/machines/statsRules.ts`
- `client/src/pages/admin/machines/csv.ts`
- `client/src/pages/admin/machines/orderLabels.ts`
<!-- /dashboard-workflow-audit:generated -->
