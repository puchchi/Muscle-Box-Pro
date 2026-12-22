# Stock

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `inventory`; admin /admin/inventory, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): {INVENTORY_SUBTITLE}. Page source: `client/src/pages/admin/AdminInventoryStock.tsx`. Permission: "inventory.view". Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| MachinesHeader | Stock | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:83` |
| Button | Receive stock | button-receive | onClick={() => start("receive")} | canEdit && ready | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:90` |
| Button | Count | button-count | onClick={() => start("count")} | canEdit && ready | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:94` |
| Button | Write off | button-writeoff | onClick={() => start("writeoff")} | canEdit && ready | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:98` |
| ProblemPanel | not explicit | stock-error | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:107` |
| SuccessPanel | not explicit | stock-notice | none | notice | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:110` |
| div | not explicit | stock-setup | none | data && !ready | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:115` |
| StatCard | In warehouses | stat-warehouse-value | none | data | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:127` |
| StatCard | In machines | stat-machine-value | none | data | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:128` |
| StatCard | Running low | stat-low | none | data | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:129` |
| StatCard | Expiring soon | stat-expiring | none | data | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:136` |
| DataTable | not explicit | stock-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:146` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:147` |
| Col | Item | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:148` |
| Col | In warehouses | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:149` |
| Col | In machines | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:150` |
| Col | Average cost | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:151` |
| Col | Value | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:152` |
| Col | Status | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:153` |
| tr | not explicit | {`row-stock-${item.itemId}`} | none | items.filter((i) => i.active).length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:164` |
| span | not explicit | {`state-${item.itemId}`} | none | items.filter((i) => i.active).length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:178` |
| section | not explicit | expiring | none | data && data.expiring.length > 0 | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:197` |
| h2 | Expiring within days | none | none | data && data.expiring.length > 0 | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:198` |
| DataTable | not explicit | expiring-table | none | data && data.expiring.length > 0 | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:199` |
| Head | not explicit | none | none | data && data.expiring.length > 0 | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:200` |
| Col | Item | none | none | data && data.expiring.length > 0 | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:201` |
| Col | Batch | none | none | data && data.expiring.length > 0 | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:202` |
| Col | Warehouse | none | none | data && data.expiring.length > 0 | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:203` |
| Col | Left | none | none | data && data.expiring.length > 0 | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:204` |
| Col | Expires | none | none | data && data.expiring.length > 0 | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:205` |
| tr | not explicit | {`row-batch-${batch.batchId}`} | none | data && data.expiring.length > 0 | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:211` |
| ReceiveDialog | not explicit | none | onClose={() => setOpen(null)}; onDone={done} | open === "receive" | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:225` |
| WriteOffDialog | not explicit | none | onClose={() => setOpen(null)}; onDone={done} | open === "writeoff" | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:226` |
| CountDialog | not explicit | none | onClose={() => setOpen(null)}; onDone={done} | open === "count" | root JSX | `client/src/pages/admin/AdminInventoryStock.tsx:227` |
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
| p | not explicit | {`error-${htmlFor}`} | none | error | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:31` |
| Input | {ariaLabel} | {`input-${id}`} | onChange={(event) => onChange(event.target.value)}; onPaste={onPaste} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:67` |
| select | not explicit | {`input-${id}`} | onChange={(event) => onChange(event.target.value)} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:101` |
| button | {label} | {testId} | onClick={onClick} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:143` |
| Button | Cancel | none | onClick={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:48` |
| Button | not explicit | {testId} | onClick={onSave} | disabled={saving} | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:51` |
| MachineDialog | Receive stock | receive-dialog | onClose={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:111` |
| Footer | Receive | button-save-receipt | onClose={onClose}; onSave={save} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:118` |
| ProblemPanel | not explicit | receive-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:120` |
| FormRow | Warehouse | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:122` |
| NativeSelect | not explicit | none | onChange={setWarehouseId} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:123` |
| FormRow | Received on | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:125` |
| TextInput | not explicit | none | onChange={setReceivedOn} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:126` |
| FormRow | Supplier | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:128` |
| TextInput | not explicit | none | onChange={setSupplier} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:129` |
| FormRow | Invoice number | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:131` |
| TextInput | not explicit | none | onChange={setInvoiceNo} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:132` |
| fieldset | not explicit | {`receipt-line-${index}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:142` |
| IconButton | {`Remove line ${index + 1}`} | {`remove-line-${index}`} | onClick={() => setLines((all) => all.filter((_, i) => i !== index))} | lines.length > 1 | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:146` |
| FormRow | Item | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:153` |
| NativeSelect | not explicit | none | onChange={setLine(index, "itemId")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:154` |
| FormRow | Packs | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:158` |
| TextInput | not explicit | none | onChange={setLine(index, "packs")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:159` |
| FormRow | Price per pack | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:163` |
| TextInput | not explicit | none | onChange={setLine(index, "packPrice")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:164` |
| FormRow | GST paid | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:168` |
| TextInput | not explicit | none | onChange={setLine(index, "gst")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:169` |
| FormRow | Batch code | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:173` |
| TextInput | not explicit | none | onChange={setLine(index, "batchCode")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:174` |
| FormRow | Expires on | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:178` |
| TextInput | not explicit | none | onChange={setLine(index, "expiresOn")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:179` |
| Button | Add a line | button-add-line | onClick={() => setLines((all) => [...all, emptyReceiptLine()])} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:188` |
| p | Before GST: | receipt-total | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:192` |
| MachineDialog | Write off stock | writeoff-dialog | onClose={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:238` |
| Footer | Write off | button-save-writeoff | onClose={onClose}; onSave={save} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:244` |
| ProblemPanel | not explicit | writeoff-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:246` |
| FormRow | Warehouse | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:248` |
| NativeSelect | not explicit | none | onChange={setWarehouseId} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:249` |
| FormRow | Reason | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:251` |
| NativeSelect | not explicit | none | onChange={(v) => setReason(v as WriteOffReason)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:252` |
| div | not explicit | {`writeoff-line-${index}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:263` |
| FormRow | {index === 0 ? "Item" : ""} | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:264` |
| NativeSelect | not explicit | none | onChange={(v) => setLines((all) => all.map((l, i) => (i === index ? { ...l, itemId: v } : l)))} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:265` |
| FormRow | {index === 0 ? `Amount${item ? ` (${entryUnit(item.unit)})` : ""}` : ""} | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:272` |
| TextInput | {item ? `Amount in ${entryUnit(item.unit)}` : "Amount"} | none | onChange={(v) => setLines((all) => all.map((l, i) => (i === index ? { ...l, qty: v } : l)))} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:273` |
| IconButton | {`Remove line ${index + 1}`} | {`remove-wo-${index}`} | onClick={() => setLines((all) => all.filter((_, i) => i !== index))} | lines.length > 1 | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:283` |
| Button | Add an item | none | onClick={() => setLines((all) => [...all, { itemId: "", qty: "" }])} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:291` |
| FormRow | What happened | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:295` |
| TextInput | not explicit | none | onChange={setNote} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:296` |
| MachineDialog | Count stock | count-dialog | onClose={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:339` |
| Footer | Save count | button-save-count | onClose={onClose}; onSave={save} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:346` |
| ProblemPanel | not explicit | count-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:348` |
| FormRow | Warehouse | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:349` |
| NativeSelect | not explicit | none | onChange={setWarehouseId} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:350` |
| p | not explicit | count-empty | none | errors.form | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:353` |
| li | not explicit | {`count-row-${item.itemId}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:363` |
| TextInput | {`${item.name}, counted in ${entryUnit(item.unit)}`} | none | onChange={(v) => setCounted((all) => ({ ...all, [item.itemId]: v }))} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/StockDialogs.tsx:372` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| fetchExpiringBatches | GET | ${base}/batches${queryString({ expiringWithinDays: withinDays })} | `client/src/pages/admin/AdminInventoryStock.tsx:46` | `client/src/lib/inventoryApi.ts:48` |
| fetchItems | GET | ${base}/items | `client/src/pages/admin/AdminInventoryStock.tsx:43` | `client/src/lib/inventoryApi.ts:27` |
| fetchStockBalances | GET | ${base}/stock${queryString({ warehouseId })} | `client/src/pages/admin/AdminInventoryStock.tsx:45` | `client/src/lib/inventoryApi.ts:46` |
| fetchWarehouses | GET | ${base}/warehouses | `client/src/pages/admin/AdminInventoryStock.tsx:44` | `client/src/lib/inventoryApi.ts:34` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |
| countStock | POST | ${base}/counts | `client/src/pages/admin/machines/StockDialogs.tsx:328` (dependency candidate) | `client/src/lib/inventoryApi.ts:55` |
| receiveStock | POST | ${base}/receipts | `client/src/pages/admin/machines/StockDialogs.tsx:94` (dependency candidate) | `client/src/lib/inventoryApi.ts:51` |
| writeOffStock | POST | ${base}/write-offs | `client/src/pages/admin/machines/StockDialogs.tsx:227` (dependency candidate) | `client/src/lib/inventoryApi.ts:53` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| ConsoleLink | /inventory/warehouses | `client/src/pages/admin/AdminInventoryStock.tsx:118` |
| ConsoleLink | /inventory/items | `client/src/pages/admin/AdminInventoryStock.tsx:119` |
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
| ConsoleLink | {tab.href} | `client/src/pages/admin/machines/inventoryBits.tsx:22` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): [inventory-items](inventory-items.md), [inventory-warehouses](inventory-warehouses.md).

### Permission and role checks

| Expression | Evidence |
| --- | --- |
| canEdit = session.can.has("inventory.edit") | `client/src/pages/admin/AdminInventoryStock.tsx:39` |
| session.can.has("inventory.edit") | `client/src/pages/admin/AdminInventoryStock.tsx:39` |

### Read dependencies

- `client/src/pages/admin/AdminInventoryStock.tsx`
- `client/src/pages/admin/machines/ConsoleLink.tsx`
- `client/src/pages/admin/machines/consolePaths.ts`
- `client/src/pages/admin/machines/viewer.tsx`
- `client/src/pages/admin/useAdminGuard.ts`
- `client/src/pages/admin/AdminShell.tsx`
- `client/src/pages/admin/adminFormat.ts`
- `client/src/pages/admin/machines/consoleHost.ts`
- `client/src/pages/admin/AdminUi.tsx`
- `client/src/pages/admin/machines/MachinesShell.tsx`
- `client/src/pages/admin/ShellTopBar.tsx`
- `client/src/pages/admin/machines/newFeedbackCount.ts`
- `client/src/pages/admin/machines/MachinesUi.tsx`
- `client/src/pages/admin/machines/inventoryBits.tsx`
- `client/src/pages/admin/machines/inventoryRules.ts`
- `client/src/pages/admin/machines/formBits.tsx`
- `client/src/pages/admin/machines/StockDialogs.tsx`
- `client/src/pages/admin/machines/statsRules.ts`
- `client/src/pages/admin/machines/csv.ts`
- `client/src/pages/admin/machines/orderLabels.ts`
<!-- /dashboard-workflow-audit:generated -->
