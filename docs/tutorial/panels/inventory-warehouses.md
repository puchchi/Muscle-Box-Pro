# Warehouses

## Reviewed purpose and behaviour

Warehouses and which one supplies each machine. Admin `/admin/inventory/warehouses`; append `/inventory/warehouses` to the other console bases in [roles](../roles.md). Gate `inventory.view`; `inventory.edit` to change. Source `AdminInventoryWarehouses.tsx`. Inventory pages share `inventory-tabs`: `inventory-tab-stock`, `-items`, `-warehouses`, `-history` (`client/src/pages/admin/machines/inventoryBits.tsx:7-31`).

`button-add-warehouse` "Add warehouse"; `warehouses-table`, `row-warehouse-<id>`, `edit-warehouse-<id>`. `warehouse-dialog`: Name (2–60), Address, `input-active` (cannot be turned off while holding stock), `button-save-warehouse`; `warehouse-error`. On a stale save it offers `button-reload-record` "Load the current record", as items and assets do. Esc/outside/X asks before discarding edits.

`machine-homes` / `homes-table` (`row-home-<sn>`, `homeless-count`): choosing in `home-<sn>` saves immediately without confirmation, then shows `home-saved-<sn>` "Saved". Disabled without `inventory.edit` or an active warehouse. `warehouses-error`, `warehouses-machines-error` have retry (`:111-112`); `warehouses-notice`.

API: `fetchWarehouses`, `fetchHomes`, `fetchAllMachines`, `setHomeWarehouse`, `createWarehouse`, `updateWarehouse`.

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `inventory/warehouses`; admin /admin/inventory/warehouses, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): {INVENTORY_SUBTITLE}. Page source: `client/src/pages/admin/AdminInventoryWarehouses.tsx`. Permission: "inventory.view". Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| MachinesHeader | Stock | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:92` |
| Button | Add warehouse | button-add-warehouse | onClick={() => { setNotice(null); setEditing({ warehouse: null }); }} | canEdit | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:97` |
| ProblemPanel | not explicit | warehouses-error | onRetry={() => void load()} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:113` |
| ProblemPanel | not explicit | warehouses-machines-error | onRetry={() => void load()} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:114` |
| SuccessPanel | not explicit | warehouses-notice | none | notice | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:117` |
| DataTable | not explicit | warehouses-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:121` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:122` |
| Col | Warehouse | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:123` |
| Col | Machines it stocks | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:124` |
| Col | Active | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:125` |
| Col | Operate | none | none | canEdit | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:126` |
| tr | not explicit | {`row-warehouse-${w.warehouseId}`} | none | !warehouses \|\| warehouses.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:133` |
| button | Edit | {`edit-warehouse-${w.warehouseId}`} | onClick={() => { setNotice(null); setEditing({ warehouse: w }); }} | canEdit; !warehouses \|\| warehouses.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:142` |
| section | not explicit | machine-homes | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:161` |
| h2 | Where each machine is refilled from | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:162` |
| span | machine no home yet, so refills aren&apos;t taken from any stock. | homeless-count | none | homeless > 0 | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:166` |
| DataTable | not explicit | homes-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:173` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:174` |
| Col | Machine | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:175` |
| Col | Name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:176` |
| Col | Home warehouse | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:177` |
| tr | not explicit | {`row-home-${m.sn}`} | none | machines.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:186` |
| select | {`Home warehouse for ${m.deviceExtNo \|\| m.sn}`} | {`home-${m.sn}`} | onChange={(event) => void changeHome(m.sn, event.target.value)} | machines.length === 0 (false branch); disabled={!canEdit \|\| savingSn === m.sn \|\| active.length === 0} | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:192` |
| span | Saved | {`home-saved-${m.sn}`} | none | savedSn === m.sn; machines.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:208` |
| WarehouseDialog | not explicit | none | onReopen={async (warehouseId) => { const fresh = (await load())?.find((w) => w.warehouseId === warehouseId); if (fresh) setEditing({ warehouse: fresh }); }}; onClose={() => setEditing(null)}; onSaved={async (name) => { setEditing(null); setNotice(`${name} saved.`); await load(); }} | editing | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:222` |
| MachineDialog | {warehouse ? `Edit ${warehouse.name}` : "Add warehouse"} | warehouse-dialog | onClose={onClose} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:281` |
| Button | not explicit | button-save-warehouse | onClick={save} | disabled={saving} | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:290` |
| ProblemPanel | not explicit | warehouse-error | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:296` |
| Button | Load the current record (discards your changes) | button-reload-record | onClick={() => onReopen(warehouse.warehouseId)} | stale && warehouse | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:298` |
| FormRow | Name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:302` |
| TextInput | not explicit | none | onChange={setName} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:303` |
| FormRow | Address | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:305` |
| TextInput | not explicit | none | onChange={setAddress} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:306` |
| Switch | not explicit | input-active | onCheckedChange={setActive} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryWarehouses.tsx:309` |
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

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| fetchAllMachines | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/AdminInventoryWarehouses.tsx:50` | `client/src/lib/adminMachineApi.ts:133` |
| createWarehouse | POST | ${base}/warehouses | `client/src/pages/admin/AdminInventoryWarehouses.tsx:269` | `client/src/lib/inventoryApi.ts:36` |
| fetchHomes | GET | ${base}/homes | `client/src/pages/admin/AdminInventoryWarehouses.tsx:50` | `client/src/lib/inventoryApi.ts:41` |
| fetchWarehouses | GET | ${base}/warehouses | `client/src/pages/admin/AdminInventoryWarehouses.tsx:50` | `client/src/lib/inventoryApi.ts:34` |
| setHomeWarehouse | PUT | /machines/${seg(sn)}/home-warehouse | `client/src/pages/admin/AdminInventoryWarehouses.tsx:73` | `client/src/lib/inventoryApi.ts:43` |
| updateWarehouse | PATCH | ${base}/warehouses/${seg(warehouseId)} | `client/src/pages/admin/AdminInventoryWarehouses.tsx:269` | `client/src/lib/inventoryApi.ts:38` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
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

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): none resolved; inspect expressions above.

### Permission and role checks

| Expression | Evidence |
| --- | --- |
| canEdit = session.can.has("inventory.edit") | `client/src/pages/admin/AdminInventoryWarehouses.tsx:47` |
| session.can.has("inventory.edit") | `client/src/pages/admin/AdminInventoryWarehouses.tsx:47` |

### Read dependencies

- `client/src/pages/admin/AdminInventoryWarehouses.tsx`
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
<!-- /dashboard-workflow-audit:generated -->
