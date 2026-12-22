# Stock items

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `inventory/items`; admin /admin/inventory/items, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): {INVENTORY_SUBTITLE}. Page source: `client/src/pages/admin/AdminInventoryItems.tsx`. Permission: "inventory.view". Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| MachinesHeader | Stock | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:80` |
| Button | Add item | button-add-item | onClick={() => { setNotice(null); setEditing({ item: null }); }} | canEdit | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:85` |
| ProblemPanel | not explicit | items-error | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:101` |
| SuccessPanel | not explicit | items-notice | none | notice | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:104` |
| DataTable | not explicit | items-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:108` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:109` |
| Col | Item | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:110` |
| Col | Pack | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:111` |
| Col | Fills | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:112` |
| Col | Reorder at | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:113` |
| Col | Average cost | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:114` |
| Col | Active | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:115` |
| Col | Operate | none | none | canEdit | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:116` |
| tr | not explicit | {`row-item-${item.itemId}`} | none | !items \|\| items.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:123` |
| button | Edit | {`edit-item-${item.itemId}`} | onClick={() => { setNotice(null); setEditing({ item }); }} | canEdit; !items \|\| items.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:144` |
| ItemDialog | not explicit | none | onClose={() => setEditing(null)}; onSaved={async (name) => { setEditing(null); setNotice(`${name} saved.`); await load(); }} | editing | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:167` |
| MachineDialog | {item ? `Edit ${item.name}` : "Add item"} | item-dialog | onClose={onClose} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:227` |
| Button | Cancel | none | onClick={onClose} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:234` |
| Button | not explicit | button-save-item | onClick={save} | disabled={saving} | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:237` |
| ProblemPanel | not explicit | item-error | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:243` |
| FormRow | Name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:246` |
| TextInput | not explicit | none | onChange={set("name")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:247` |
| FormRow | Kind | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:250` |
| NativeSelect | not explicit | none | onChange={(kind) => setValues((v) => ({ ...v, kind: kind as ItemValues["kind"], ...(item ? {} : { unit: DEFAULT_UNIT[kind as ItemValues["kind"]], materialIds: [] }) })) } | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:251` |
| FormRow | Kept in | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:260` |
| NativeSelect | not explicit | none | onChange={(unit) => setValues((v) => ({ ...v, unit: unit as ItemValues["unit"], materialIds: [] }))} | disabled={item !== null} | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:261` |
| FormRow | Pack | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:269` |
| TextInput | not explicit | none | onChange={set("packLabel")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:270` |
| FormRow | {`Pack size (${entryUnit(values.unit)})`} | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:272` |
| TextInput | not explicit | none | onChange={set("packSize")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:273` |
| FormRow | {`Reorder at (${entryUnit(values.unit)})`} | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:275` |
| TextInput | not explicit | none | onChange={set("reorderLevel")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:276` |
| fieldset | not explicit | item-materials | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:280` |
| input | not explicit | {`material-${m.materialId}`} | onChange={(event) => toggle(m.materialId, event.target.checked)} | fitting.length === 0 (false branch); disabled={Boolean(other) && !checked} | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:292` |
| Switch | not explicit | input-active | onCheckedChange={(active) => setValues((v) => ({ ...v, active }))} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryItems.tsx:313` |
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
| nav | Inventory | inventory-tabs | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/inventoryBits.tsx:18` |
| ConsoleLink | not explicit | {`inventory-tab-${tab.id}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/inventoryBits.tsx:22` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| fetchMaterials | GET | /models/${seg(modelId)}/materials | `client/src/pages/admin/AdminInventoryItems.tsx:46` | `client/src/lib/adminMachineApi.ts:186` |
| fetchModels | GET | /models | `client/src/pages/admin/AdminInventoryItems.tsx:42` | `client/src/lib/adminMachineApi.ts:184` |
| createItem | POST | ${base}/items | `client/src/pages/admin/AdminInventoryItems.tsx:213` | `client/src/lib/inventoryApi.ts:29` |
| fetchItems | GET | ${base}/items | `client/src/pages/admin/AdminInventoryItems.tsx:62` | `client/src/lib/inventoryApi.ts:27` |
| updateItem | PATCH | ${base}/items/${seg(itemId)} | `client/src/pages/admin/AdminInventoryItems.tsx:213` | `client/src/lib/inventoryApi.ts:31` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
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
| ConsoleLink | {tab.href} | `client/src/pages/admin/machines/inventoryBits.tsx:22` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): none resolved; inspect expressions above.

### Permission and role checks

| Expression | Evidence |
| --- | --- |
| canEdit = session.can.has("inventory.edit") | `client/src/pages/admin/AdminInventoryItems.tsx:59` |
| session.can.has("inventory.edit") | `client/src/pages/admin/AdminInventoryItems.tsx:59` |

### Read dependencies

- `client/src/pages/admin/AdminInventoryItems.tsx`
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
- `client/src/pages/admin/machines/inventoryBits.tsx`
- `client/src/pages/admin/machines/inventoryRules.ts`
<!-- /dashboard-workflow-audit:generated -->
