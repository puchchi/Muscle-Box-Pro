# Machines

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `(machine list)`; admin /admin/machines, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): Online means the machine checked in within the last 3 minutes.. Page source: `client/src/pages/admin/AdminMachines.tsx`. Permission: "machines.list.view". Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| Button | not explicit | button-add-machine | none | can("machines.add.edit") (true branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:196` |
| MachinesHeader | {solo ? "Your machine" : "Machines"} | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachines.tsx:217` |
| Button | Set factory PIN | button-bulk-factory-pin | onClick={() => setBulkOpen(true)} | !fleetEmpty && can("machines.factoryPinBulk.edit") | root JSX | `client/src/pages/admin/AdminMachines.tsx:223` |
| FactoryPinBulkDialog | not explicit | none | onClose={() => setBulkOpen(false)}; onDone={() => void load()} | can("machines.factoryPinBulk.edit") | root JSX | `client/src/pages/admin/AdminMachines.tsx:240` |
| ProblemPanel | not explicit | machines-error | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachines.tsx:243` |
| HealthTile | All machines | none | onPick={pickHealth} | fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:253` |
| HealthTile | Online | none | onPick={pickHealth} | fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:254` |
| HealthTile | Offline | none | onPick={pickHealth} | fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:255` |
| HealthTile | Faulty | none | onPick={pickHealth} | fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:256` |
| HealthTile | Low stock | none | onPick={pickHealth} | fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:257` |
| HealthTile | Restart pending | none | onPick={pickHealth} | fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:258` |
| ConsoleLink | not explicit | tile-today | none | showSales; fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:268` |
| span | not explicit | tile-orders-today | none | showSales; fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:275` |
| span | not explicit | tile-sales-today | none | showSales; fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:281` |
| AppStrip | not explicit | none | onVersion={(code) => { setAppVersion((current) => (current === code ? "" : code)); setPage(1); }}; onGs={() => { setGsEnabled((on) => !on); setPage(1); }}; onFailed={() => { setUpdateState((current) => (current === "failed" ? "" : "failed")); setPage(1); }} | showApp; fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:291` |
| div | not explicit | machine-filters | none | fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:312` |
| Input | Search machines | filter-search | onChange={(event) => setText(event.target.value)} | fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:315` |
| select | Search in | filter-search-field | onChange={(event) => setField(event.target.value as SearchField)} | fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:324` |
| select | Model | filter-model | onChange={(event) => { setModelId(event.target.value); setPage(1); }} | models.length > 1; fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:339` |
| select | Owner | filter-owner | onChange={(event) => { setOwnerState(event.target.value as OwnerState \| ""); setPage(1); }} | can("owner.view"); fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:358` |
| select | Free vend | filter-free-vend | onChange={(event) => { setFreeVend(event.target.value as PayFilter); setPage(1); }} | can("settings.freeVend.view"); fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:377` |
| input | No factory PIN | filter-no-factory-pin | onChange={(event) => { setNoFactoryPin(event.target.checked); setPage(1); }} | can("pins.factory.view"); fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:394` |
| select | App version | filter-app-version | onChange={(event) => { setAppVersion(event.target.value === "" ? "" : Number(event.target.value)); setPage(1); }} | showApp; fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:409` |
| select | Update state | filter-update-state | onChange={(event) => { setUpdateState(event.target.value as UpdateState \| ""); setPage(1); }} | showApp; fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:426` |
| input | Not on the latest | filter-not-latest | onChange={(event) => { setNotLatest(event.target.checked); setPage(1); }} | showApp; fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:444` |
| input | GS enabled | filter-gs-enabled | onChange={(event) => { setGsEnabled(event.target.checked); setPage(1); }} | showApp; fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:457` |
| Button | Clear filters | button-reset | onClick={clearFilters} | filtered; fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:472` |
| DataTable | not explicit | machines-table | none | fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:485` |
| Head | not explicit | none | none | fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:486` |
| Col | Machine | none | none | fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:487` |
| Col | Status | none | none | fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:488` |
| Col | Stock | none | none | fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:489` |
| Col | Owner | none | none | can("owner.view"); fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:490` |
| Col | Last seen | none | none | fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:491` |
| Col | Model | none | none | models.length > 1; fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:492` |
| Col | App | none | none | showApp; fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:493` |
| Col | GS | none | none | showApp; fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:494` |
| Col | not explicit | none | none | fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:495` |
| td | No machines match these filters. | no-data | none | loading \|\| !filtered (false branch); rows.length === 0 (true branch); fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:505` |
| button | Clear filters | none | onClick={clearFilters} | loading \|\| !filtered (false branch); rows.length === 0 (true branch); fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:507` |
| Pager | not explicit | none | onPage={setPage}; onPageSize={(size) => { setPageSize(size); setPage(1); }} | total > 0; fleetEmpty (false branch); solo && rows[0] (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:520` |
| Button | not explicit | link-unregistered | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachines.tsx:543` |
| span | not explicit | unregistered-count | none | count (true branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:547` |
| section | App versions | app-strip | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachines.tsx:578` |
| button | · | {`app-version-${v.versionCode}`} | onClick={() => onVersion(v.versionCode)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachines.tsx:581` |
| button | GS enabled on | flag-gs | onClick={onGs} | flags.gs > 0 | root JSX | `client/src/pages/admin/AdminMachines.tsx:593` |
| button | Update failed on | flag-update-failed | onClick={onFailed} | flags.failed > 0 | root JSX | `client/src/pages/admin/AdminMachines.tsx:604` |
| div | Loading machines | machines-skeleton | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachines.tsx:621` |
| section | Your machine | machine-hero | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachines.tsx:663` |
| h2 | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachines.tsx:666` |
| div | not explicit | hero-fault | none | fault | root JSX | `client/src/pages/admin/AdminMachines.tsx:677` |
| Fact | Last seen | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachines.tsx:686` |
| span | {formatIstStamp(row.lastSeenAt)} | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachines.tsx:687` |
| Fact | Stock | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachines.tsx:691` |
| span | not explicit | hero-stock | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachines.tsx:692` |
| Fact | Orders today | none | none | showSales | root JSX | `client/src/pages/admin/AdminMachines.tsx:699` |
| span | not explicit | hero-orders | none | showSales | root JSX | `client/src/pages/admin/AdminMachines.tsx:700` |
| Fact | Sales today | none | none | showSales | root JSX | `client/src/pages/admin/AdminMachines.tsx:702` |
| span | not explicit | hero-sales | none | showSales | root JSX | `client/src/pages/admin/AdminMachines.tsx:703` |
| div | not explicit | machines-empty | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachines.tsx:719` |
| h2 | No machines yet | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachines.tsx:726` |
| button | not explicit | {`tile-${id}`} | onClick={() => onPick(id)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachines.tsx:762` |
| tr | not explicit | {`row-machine-${row.sn}`} | onClick={() => router.push(toConsole(href))} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachines.tsx:782` |
| ConsoleLink | not explicit | none | onClick={(event) => event.stopPropagation()} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachines.tsx:788` |
| span | Low | {`stock-${row.sn}`} | none | row.stockStatus === "lack" (true branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:804` |
| span | {row.stockRemark} | none | none | row.stockRemark; row.stockStatus === "lack" (true branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:808` |
| span | OK | {`stock-${row.sn}`} | none | row.stockStatus === "lack" (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:814` |
| span | not explicit | {`owner-${row.sn}`} | onClick={(event) => event.stopPropagation()} | showOwner | root JSX | `client/src/pages/admin/AdminMachines.tsx:821` |
| span | {formatIstStamp(row.lastSeenAt)} | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachines.tsx:827` |
| span | — | {`app-${row.sn}`} | none | row.appVersionCode == null (true branch); showApp | root JSX | `client/src/pages/admin/AdminMachines.tsx:833` |
| span | {row.appBuild ?? undefined} | {`app-${row.sn}`} | none | row.appVersionCode == null (false branch); showApp | root JSX | `client/src/pages/admin/AdminMachines.tsx:837` |
| span | not explicit | {`app-name-${row.sn}`} | none | appNames.get(row.appVersionCode); row.appVersionCode == null (false branch); showApp | root JSX | `client/src/pages/admin/AdminMachines.tsx:841` |
| Pill | Enabled | {`gs-${row.sn}`} | none | row.gsEnabled; showApp | root JSX | `client/src/pages/admin/AdminMachines.tsx:852` |
| Pill | Disabled | {`disabled-${row.sn}`} | none | !row.enabled | root JSX | `client/src/pages/admin/AdminMachines.tsx:876` |
| Pill | not explicit | {`network-${row.sn}`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachines.tsx:880` |
| Pill | Faulty | {`fault-${row.sn}`} | none | row.runStatus === 2 (true branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:887` |
| Pill | Error | {`fault-${row.sn}`} | none | row.faultStatus === "exception"; row.runStatus === 2 (false branch) | root JSX | `client/src/pages/admin/AdminMachines.tsx:892` |
| Pill | Restart pending | {`restart-${row.sn}`} | none | row.restartPending | root JSX | `client/src/pages/admin/AdminMachines.tsx:898` |
| Pill | Free vend | {`free-vend-${row.sn}`} | none | row.freeVend | root JSX | `client/src/pages/admin/AdminMachines.tsx:903` |
| Pill | No factory PIN | {`no-factory-pin-${row.sn}`} | none | can("pins.factory.view") && !row.hasFactoryPin | root JSX | `client/src/pages/admin/AdminMachines.tsx:908` |
| span | {reason} | none | none | reason | root JSX | `client/src/pages/admin/AdminMachines.tsx:914` |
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
| div | not explicit | machine-workspace | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineWorkspace.tsx:57` |
| button | not explicit | {`workspace-tab-${entry.id}`} | onClick={() => setPicked(entry.id)} | tabs.length > 1 | dependency candidate | `client/src/pages/admin/machines/MachineWorkspace.tsx:61` |
| ProblemPanel | not explicit | workspace-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineWorkspace.tsx:77` |
| MachineStockTab | not explicit | none | none | tab.id === "stock" | dependency candidate | `client/src/pages/admin/machines/MachineWorkspace.tsx:79` |
| MachineGoodsTab | not explicit | none | none | tab.id === "goods" | dependency candidate | `client/src/pages/admin/machines/MachineWorkspace.tsx:80` |
| MachineVoicesTab | not explicit | none | onSaved={() => void reload()} | tab.id === "voices" | dependency candidate | `client/src/pages/admin/machines/MachineWorkspace.tsx:81` |
| MachineSettingsTab | not explicit | none | onReload={reload}; onSaved={keepMqtt} | machine && tab.id === "settings" | dependency candidate | `client/src/pages/admin/machines/MachineWorkspace.tsx:82` |
| MachineOwnerTab | not explicit | none | onChanged={() => void reload()} | machine && tab.id === "owner" | dependency candidate | `client/src/pages/admin/machines/MachineWorkspace.tsx:83` |
| MachinePinTab | not explicit | none | onChanged={() => void reload()} | machine && tab.id === "pin" | dependency candidate | `client/src/pages/admin/machines/MachineWorkspace.tsx:84` |
| MachineRemoteTab | not explicit | none | onReload={reload} | machine && tab.id === "remote" | dependency candidate | `client/src/pages/admin/machines/MachineWorkspace.tsx:85` |
| MachineTimelineTab | not explicit | none | none | tab.id === "timeline" | dependency candidate | `client/src/pages/admin/machines/MachineWorkspace.tsx:86` |
| MachineDeviceSettingsTab | not explicit | none | none | tab.id === "device" | dependency candidate | `client/src/pages/admin/machines/MachineWorkspace.tsx:87` |
| MachinesHeader | {machine ? `${machine.deviceExtNo \|\| machine.sn} · ${machine.name}` : "Machine"} | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminMachineDetail.tsx:111` |
| Pill | not explicit | machine-network | none | machine | dependency candidate | `client/src/pages/admin/AdminMachineDetail.tsx:122` |
| Pill | Disabled | machine-disabled | none | machine.enabled === false; machine | dependency candidate | `client/src/pages/admin/AdminMachineDetail.tsx:129` |
| Pill | MQTT: unknown certificate | machine-mqtt-warning | none | machine.mqtt?.state === "not_issued_to_this_tablet"; machine | dependency candidate | `client/src/pages/admin/AdminMachineDetail.tsx:134` |
| Pill | Restart pending | machine-restart | none | machine.restartPending; machine | dependency candidate | `client/src/pages/admin/AdminMachineDetail.tsx:139` |
| ConsoleLink | Machine logs | link-machine-logs | none | showLogs; (showLogs \|\| showFiles) | dependency candidate | `client/src/pages/admin/AdminMachineDetail.tsx:151` |
| ConsoleLink | Files | link-machine-files | none | showFiles; (showLogs \|\| showFiles) | dependency candidate | `client/src/pages/admin/AdminMachineDetail.tsx:160` |
| ProblemPanel | not explicit | machine-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminMachineDetail.tsx:173` |
| button | not explicit | {`tab-${entry.id}`} | onClick={() => router.replace(`${pathname}?tab=${entry.id}`)} | machine | dependency candidate | `client/src/pages/admin/AdminMachineDetail.tsx:182` |
| MachineSettingsTab | not explicit | none | onReload={reload}; onSaved={keepMqtt} | tab === "settings"; machine | dependency candidate | `client/src/pages/admin/AdminMachineDetail.tsx:201` |
| MachineOwnerTab | not explicit | none | onChanged={() => void reload()} | tab === "owner"; machine | dependency candidate | `client/src/pages/admin/AdminMachineDetail.tsx:202` |
| MachineGoodsTab | not explicit | none | none | tab === "goods"; machine | dependency candidate | `client/src/pages/admin/AdminMachineDetail.tsx:203` |
| MachineStockTab | not explicit | none | none | tab === "stock"; machine | dependency candidate | `client/src/pages/admin/AdminMachineDetail.tsx:204` |
| MachineVoicesTab | not explicit | none | onSaved={() => void reload()} | tab === "voices"; machine | dependency candidate | `client/src/pages/admin/AdminMachineDetail.tsx:205` |
| MachinePinTab | not explicit | none | onChanged={() => void reload()} | tab === "pin"; machine | dependency candidate | `client/src/pages/admin/AdminMachineDetail.tsx:206` |
| MachineRemoteTab | not explicit | none | onReload={reload} | tab === "remote"; machine | dependency candidate | `client/src/pages/admin/AdminMachineDetail.tsx:207` |
| MachineTimelineTab | not explicit | none | none | tab === "timeline"; machine | dependency candidate | `client/src/pages/admin/AdminMachineDetail.tsx:208` |
| MachineDeviceSettingsTab | not explicit | none | none | tab === "device"; machine | dependency candidate | `client/src/pages/admin/AdminMachineDetail.tsx:209` |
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
| SuccessPanel | Saved. | machine-saved | none | saved | dependency candidate | `client/src/pages/admin/machines/MachineSettingsTab.tsx:65` |
| Button | Reload | button-reload-machine | onClick={reload} | stale | dependency candidate | `client/src/pages/admin/machines/MachineSettingsTab.tsx:67` |
| MachineForm | not explicit | none | onSubmit={async (input) => { setSaved(false); const result = await updateMachine(machine.sn, input as Partial<MachineEditInput>, machine.version); if (result.ok) { onSaved(result.data.machine); setSaved(true); setStale(false); } else { setStale(result.error.code === "stale_write"); } return result; }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineSettingsTab.tsx:78` |
| Card | Machine facts | card-machine-facts | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineSettingsTab.tsx:101` |
| Fields | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineSettingsTab.tsx:102` |
| Field | Model | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineSettingsTab.tsx:103` |
| Field | Protocol | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineSettingsTab.tsx:104` |
| Field | Hardware version | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineSettingsTab.tsx:105` |
| Field | First seen | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineSettingsTab.tsx:106` |
| Field | Last seen | fact-last-seen | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineSettingsTab.tsx:107` |
| Field | Last app start | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineSettingsTab.tsx:108` |
| Field | Added | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineSettingsTab.tsx:109` |
| Field | Last edited | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineSettingsTab.tsx:110` |
| form | not explicit | machine-form | onSubmit={submit} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:238` |
| ProblemPanel | not explicit | machine-form-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:239` |
| Section | Settings | card-machine-settings | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:240` |
| FormRow | Machine ID (SN) | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:242` |
| TextInput | not explicit | none | onChange={set("sn")} | disabled={!adding \|\| Boolean(fixedSn)} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:248` |
| FormRow | Model | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:250` |
| NativeSelect | not explicit | none | onChange={set("modelId")} | disabled={!adding} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:256` |
| FormRow | Machine Number | none | none | shown("machineNumber") | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:265` |
| TextInput | not explicit | none | onChange={set("deviceExtNo")} | shown("machineNumber"); disabled={locked("machineNumber")} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:266` |
| FormRow | Name | none | none | shown("name") | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:270` |
| TextInput | not explicit | none | onChange={set("name")} | shown("name"); disabled={locked("name")} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:271` |
| FormRow | Service phone | none | none | shown("servicePhone") | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:275` |
| TextInput | not explicit | none | onChange={set("servicePhone")} | shown("servicePhone"); disabled={locked("servicePhone")} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:276` |
| FormRow | Address | none | none | shown("location") | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:287` |
| TextInput | not explicit | none | onChange={set("address")} | shown("location"); disabled={locked("location")} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:288` |
| FormRow | Latitude | none | none | shown("location") | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:290` |
| TextInput | not explicit | none | onChange={set("latitude")} | shown("location"); disabled={locked("location")} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:291` |
| FormRow | Longitude | none | none | shown("location") | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:293` |
| TextInput | not explicit | none | onChange={set("longitude")} | shown("location"); disabled={locked("location")} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:294` |
| FormRow | Hot water max (°C) | none | none | shown("hotWater") | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:300` |
| TextInput | not explicit | none | onChange={set("hotMax")} | shown("hotWater"); disabled={locked("hotWater")} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:301` |
| FormRow | Hot water min (°C) | none | none | shown("hotWater") | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:303` |
| TextInput | not explicit | none | onChange={set("hotMin")} | shown("hotWater"); disabled={locked("hotWater")} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:304` |
| FormRow | Cold water max (°C) | none | none | shown("coldWater") | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:310` |
| TextInput | not explicit | none | onChange={set("coldMax")} | shown("coldWater"); disabled={locked("coldWater")} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:311` |
| FormRow | Cold water min (°C) | none | none | shown("coldWater") | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:313` |
| TextInput | not explicit | none | onChange={set("coldMin")} | shown("coldWater"); disabled={locked("coldWater")} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:314` |
| Section | Status and payment | card-machine-payment | none | (shown("enabled") \|\| shown("qrPay") \|\| shown("freeVend")) | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:322` |
| div | not explicit | pay-settings | none | (shown("enabled") \|\| shown("qrPay") \|\| shown("freeVend")) | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:323` |
| SwitchRow | Enabled | input-enabled | onChange={(checked) => setValues((v) => ({ ...v, enabled: checked }))} | shown("enabled"); (shown("enabled") \|\| shown("qrPay") \|\| shown("freeVend")); disabled={locked("enabled")} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:328` |
| SwitchRow | QR payment | input-qrPay | onChange={(checked) => setValues((v) => ({ ...v, qrPay: checked }))} | shown("qrPay"); (shown("enabled") \|\| shown("qrPay") \|\| shown("freeVend")); disabled={locked("qrPay")} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:338` |
| SwitchRow | Free vend | input-freeVend | onChange={(checked) => { if (checked) setConfirmFreeVend(true); else { setValues((v) => ({ ...v, freeVend: false })); setFreeVendConfirmed(false); } }} | shown("freeVend"); (shown("enabled") \|\| shown("qrPay") \|\| shown("freeVend")); disabled={locked("freeVend")} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:348` |
| span | Last changed | free-vend-changed | none | machine?.freeVendChangedAt; shown("freeVend"); (shown("enabled") \|\| shown("qrPay") \|\| shown("freeVend")) | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:363` |
| span | Skip payment is on at the machine (backup of ) | skip-payment-note | none | skipPaymentBackupAt; shown("freeVend"); (shown("enabled") \|\| shown("qrPay") \|\| shown("freeVend")) | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:369` |
| ConfirmDialog | {`Turn on free vend for ${values.name.trim() \|\| machine?.name \|\| "this machine"}?`} | confirm-free-vend | onConfirm={() => { setValues((v) => ({ ...v, freeVend: true })); setFreeVendConfirmed(true); setConfirmFreeVend(false); }}; onClose={() => setConfirmFreeVend(false)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:379` |
| Button | not explicit | button-save-machine | none | canSave; disabled={saving} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:395` |
| Button | Cancel | none | onClick={onCancel} | onCancel; canSave | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:399` |
| Card | {title} | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:412` |
| Switch | not explicit | {testId} | onCheckedChange={onChange} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:442` |
| p | not explicit | {`error-${htmlFor}`} | none | error | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:31` |
| Input | {ariaLabel} | {`input-${id}`} | onChange={(event) => onChange(event.target.value)}; onPaste={onPaste} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:67` |
| select | not explicit | {`input-${id}`} | onChange={(event) => onChange(event.target.value)} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:101` |
| button | {label} | {testId} | onClick={onClick} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:143` |
| dd | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/AppPanel.tsx:21` |
| Card | App | card-machine-app | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/AppPanel.tsx:34` |
| Fields | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/AppPanel.tsx:35` |
| Field | Version | app-version | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/AppPanel.tsx:36` |
| p | This machine still runs an older app or the vendor app, which don&apos;t report a version. | app-not-reported | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/AppPanel.tsx:38` |
| Card | App | card-machine-app | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/AppPanel.tsx:50` |
| Fields | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/AppPanel.tsx:51` |
| Field | App name | app-name | none | machine.appVersionCode != null && apps.get(machine.appVersionCode) | dependency candidate | `client/src/pages/admin/machines/AppPanel.tsx:53` |
| Field | Version | app-version | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/AppPanel.tsx:55` |
| Field | Build | app-build | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/AppPanel.tsx:56` |
| Field | Reported | app-reported | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/AppPanel.tsx:57` |
| Row | Update | app-update | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/AppPanel.tsx:62` |
| Pill | not explicit | app-update-state | none | state (true branch) | dependency candidate | `client/src/pages/admin/machines/AppPanel.tsx:65` |
| span | as of | app-update-stale | none | stale && machine.appReportedAt; state (true branch) | dependency candidate | `client/src/pages/admin/machines/AppPanel.tsx:72` |
| span | not explicit | app-update-error | none | machine.updateState === "failed" && machine.updateError; state (true branch) | dependency candidate | `client/src/pages/admin/machines/AppPanel.tsx:77` |
| Field | Offered version | app-offered | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/AppPanel.tsx:86` |
| div | not explicit | app-gs | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/AppPanel.tsx:92` |
| Pill | GS enabled | app-gs-enabled | none | machine.gsEnabled | dependency candidate | `client/src/pages/admin/machines/AppPanel.tsx:96` |
| table | not explicit | none | none | gsApps.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/AppPanel.tsx:104` |
| tr | not explicit | {`gs-${packageName}`} | none | gsApps.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/AppPanel.tsx:107` |
| PinCard | Operator PIN | none | onChanged={onChanged} | can("pins.operator.view") | dependency candidate | `client/src/pages/admin/machines/MachinePinTab.tsx:42` |
| PinCard | Factory PIN | none | onChanged={onChanged} | can("pins.factory.view") | dependency candidate | `client/src/pages/admin/machines/MachinePinTab.tsx:57` |
| Card | {`Change ${title.toLowerCase()}`} | {`card-${id}`} | none | canChange | dependency candidate | `client/src/pages/admin/machines/MachinePinTab.tsx:107` |
| form | not explicit | {`${id}-form`} | onSubmit={submit} | canChange | dependency candidate | `client/src/pages/admin/machines/MachinePinTab.tsx:108` |
| ProblemPanel | not explicit | {`${id}-error`} | none | canChange | dependency candidate | `client/src/pages/admin/machines/MachinePinTab.tsx:109` |
| SuccessPanel | not explicit | {`${id}-saved`} | none | done; canChange | dependency candidate | `client/src/pages/admin/machines/MachinePinTab.tsx:110` |
| FormRow | New PIN | none | none | canChange | dependency candidate | `client/src/pages/admin/machines/MachinePinTab.tsx:111` |
| TextInput | not explicit | none | onChange={setPin} | canChange | dependency candidate | `client/src/pages/admin/machines/MachinePinTab.tsx:112` |
| FormRow | Confirm PIN | none | none | canChange | dependency candidate | `client/src/pages/admin/machines/MachinePinTab.tsx:114` |
| TextInput | not explicit | none | onChange={setConfirmPin} | canChange | dependency candidate | `client/src/pages/admin/machines/MachinePinTab.tsx:115` |
| Button | not explicit | {`button-save-${id}`} | none | canChange; disabled={saving} | dependency candidate | `client/src/pages/admin/machines/MachinePinTab.tsx:118` |
| Card | {`Current ${title.toLowerCase()}`} | {`card-${id}-state`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinePinTab.tsx:125` |
| Fields | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinePinTab.tsx:126` |
| Field | PIN set | {`${id}-has`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinePinTab.tsx:127` |
| Field | Last changed | {`${id}-changed`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinePinTab.tsx:128` |
| ProblemPanel | not explicit | machine-goods-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:146` |
| SuccessPanel | not explicit | machine-goods-saved | none | notice | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:149` |
| FilterBar | not explicit | none | onSearch={() => setFilters({ name: name.trim() \|\| undefined, listed: (listed \|\| undefined) as "yes" \| "no" \| undefined })}; onReset={() => { setName(""); setListed(""); setFilters({}); }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:153` |
| TextFilter | Drink name | filter-goods-name | onChange={setName} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:161` |
| SelectFilter | Listed | filter-listed | onChange={setListed} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:162` |
| Button | Add drinks | button-add-goods | onClick={() => setPicking(true)} | canAdd; (canAdd \|\| canList \|\| canPrice \|\| canSort) | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:178` |
| Button | List | button-batch-list | onClick={() => save([...selected].map((goodsId) => ({ goodsId, listed: true })), "Listed.")} | canList; (canAdd \|\| canList \|\| canPrice \|\| canSort); disabled={selected.size === 0 \|\| busy} | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:185` |
| Button | Unlist | button-batch-unlist | onClick={() => save([...selected].map((goodsId) => ({ goodsId, listed: false })), "Unlisted.")} | canList; (canAdd \|\| canList \|\| canPrice \|\| canSort); disabled={selected.size === 0 \|\| busy} | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:196` |
| Button | Discard | none | onClick={() => { setDrafts({}); setRowErrors({}); }} | changed.length > 0; (canPrice \|\| canSort); (canAdd \|\| canList \|\| canPrice \|\| canSort) | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:213` |
| Button | not explicit | button-save-goods | onClick={saveEdits} | (canPrice \|\| canSort); (canAdd \|\| canList \|\| canPrice \|\| canSort); disabled={changed.length === 0 \|\| busy} | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:226` |
| DataTable | not explicit | machine-goods-table | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:241` |
| Head | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:242` |
| Col | not explicit | none | none | canList | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:244` |
| Checkbox | Select all | select-all-goods | onCheckedChange={(checked) => setSelected(checked ? new Set(rows.map((r) => r.goodsId)) : new Set())} | canList | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:245` |
| Col | Sort | none | none | showSort | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:253` |
| Col | Picture | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:254` |
| Col | Drink number | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:255` |
| Col | Drink name | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:256` |
| Col | Specification | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:257` |
| Col | Library price | none | none | showPrice | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:260` |
| Col | Machine price | none | none | showPrice | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:261` |
| Col | Shown price | none | none | showPrice | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:262` |
| Col | Listed | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:265` |
| Col | Sold out | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:266` |
| Col | Rating | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:267` |
| tr | not explicit | {`row-good-${good.goodsId}`} | none | rows.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:277` |
| Checkbox | {`Select ${good.name}`} | {`select-good-${good.goodsId}`} | onCheckedChange={(checked) => setSelected((s) => { const next = new Set(s); if (checked) next.add(good.goodsId); else next.delete(good.goodsId); return next; }) } | canList; rows.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:280` |
| CellInput | {`Sort for ${good.name}`} | {`sort-${good.goodsId}`} | onChange={edit(good, "sort")} | canSort (true branch); showSort; rows.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:298` |
| ConsoleLink | not explicit | {`good-link-${good.goodsId}`} | none | canOpen (true branch); rows.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:317` |
| CellInput | {`Machine price for ${good.name}`} | {`price-${good.goodsId}`} | onChange={edit(good, "price")} | canPrice (true branch); showPrice; rows.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:337` |
| Switch | {`Listed: ${good.name}`} | {`listed-${good.goodsId}`} | onCheckedChange={(checked) => save([{ goodsId: good.goodsId, listed: checked }], checked ? "Listed." : "Unlisted.") } | canList (true branch); rows.length === 0 (false branch); disabled={busy} | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:357` |
| span | not explicit | {`listed-${good.goodsId}`} | none | canList (false branch); rows.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:367` |
| span | Coming soon | {`soldout-${good.goodsId}`} | none | good.comingSoon (true branch); rows.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:374` |
| span | not explicit | {`soldout-${good.goodsId}`} | none | good.comingSoon (false branch); rows.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:378` |
| RatingLink | not explicit | {`rating-${good.goodsId}`} | none | rows.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:384` |
| GoodsPicker | not explicit | none | onClose={() => setPicking(false)}; onAdded={async (count) => { setPicking(false); setNotice(`${count} added and listed. ${REFRESH_NOTE}`); await load(); }} | canAdd | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:399` |
| Input | {label} | {testId} | onChange={(event) => onChange(event.target.value)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:445` |
| MachineDialog | Add drinks | goods-picker | onClose={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:502` |
| Button | Cancel | none | onClick={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:511` |
| Button | not explicit | button-add-picked | onClick={add} | disabled={picked.size === 0 \|\| adding} | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:514` |
| ProblemPanel | not explicit | goods-picker-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:526` |
| p | recipe not shown because a different ingredient set from this machine&apos;s. | goods-picker-hidden | none | hidden > 0 | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:528` |
| DataTable | not explicit | goods-picker-table | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:532` |
| Head | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:533` |
| Col | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:534` |
| Col | Picture | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:535` |
| Col | Drink number | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:536` |
| Col | Drink name | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:537` |
| Col | Specification | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:538` |
| Col | Price | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:539` |
| tr | not explicit | {`pick-row-${good.goodsId}`} | none | !goods \|\| goods.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:546` |
| Checkbox | {`Pick ${good.name}`} | {`pick-${good.goodsId}`} | onCheckedChange={(checked) => setPicked((s) => { const next = new Set(s); if (checked) next.add(good.goodsId); else next.delete(good.goodsId); return next; }) } | !goods \|\| goods.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/MachineGoodsTab.tsx:548` |
| span | — | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/RatingLink.tsx:7` |
| ConsoleLink | {`Rated ${avg} out of 5 from ${rating.count} ${rating.count === 1 ? "review" : "reviews"}. Open reviews.`} | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/RatingLink.tsx:15` |
| ProblemPanel | not explicit | stock-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineStockTab.tsx:123` |
| SuccessPanel | not explicit | stock-saved | none | notice | dependency candidate | `client/src/pages/admin/machines/MachineStockTab.tsx:126` |
| Button | not explicit | {`button-fill-${share * 100}`} | onClick={() => fill(share)} | canRestock && showCapacity; (canHistory \|\| (canRestock && showCapacity)); disabled={slots.length === 0} | dependency candidate | `client/src/pages/admin/machines/MachineStockTab.tsx:135` |
| button | History | link-restock-history | onClick={() => setHistory(true)} | canHistory; (canHistory \|\| (canRestock && showCapacity)) | dependency candidate | `client/src/pages/admin/machines/MachineStockTab.tsx:151` |
| DataTable | not explicit | stock-table | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineStockTab.tsx:163` |
| Head | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineStockTab.tsx:164` |
| Col | Position | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineStockTab.tsx:165` |
| Col | Material | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineStockTab.tsx:166` |
| Col | Capacity | none | none | showCapacity | dependency candidate | `client/src/pages/admin/machines/MachineStockTab.tsx:167` |
| Col | Warning | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineStockTab.tsx:168` |
| Col | Current | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineStockTab.tsx:169` |
| Col | not explicit | none | none | canRestock | dependency candidate | `client/src/pages/admin/machines/MachineStockTab.tsx:171` |
| button | Clear | button-clear | onClick={() => { setAdds({}); setErrors({}); }} | canRestock | dependency candidate | `client/src/pages/admin/machines/MachineStockTab.tsx:174` |
| tr | not explicit | {`row-slot-${slot.slotId}`} | none | slots.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/MachineStockTab.tsx:200` |
| span | not explicit | {`current-${slot.slotId}`} | none | slots.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/MachineStockTab.tsx:212` |
| Input | {`Add to ${slot.name}`} | {`add-${slot.slotId}`} | onChange={(event) => setAdds((a) => ({ ...a, [slot.slotId]: event.target.value }))} | canRestock; slots.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/MachineStockTab.tsx:233` |
| span | New level: | {`new-level-${slot.slotId}`} | none | preview !== null; errors[slot.slotId] (false branch); canRestock; slots.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/MachineStockTab.tsx:248` |
| Button | not explicit | button-submit-stock | onClick={submit} | canRestock; disabled={saving} | dependency candidate | `client/src/pages/admin/machines/MachineStockTab.tsx:270` |
| Button | Cancel | button-cancel-stock | onClick={() => { setAdds({}); setErrors({}); setProblem(null); }} | canRestock | dependency candidate | `client/src/pages/admin/machines/MachineStockTab.tsx:273` |
| RestockHistory | not explicit | none | onClose={() => setHistory(false)} | canHistory | dependency candidate | `client/src/pages/admin/machines/MachineStockTab.tsx:290` |
| MachineDialog | Restock history | restock-history | onClose={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineStockTab.tsx:322` |
| ProblemPanel | not explicit | restock-history-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineStockTab.tsx:323` |
| DataTable | not explicit | restock-history-table | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineStockTab.tsx:324` |
| Head | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineStockTab.tsx:325` |
| Col | Time | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineStockTab.tsx:326` |
| Col | By | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineStockTab.tsx:327` |
| Col | Changes | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineStockTab.tsx:328` |
| LoadMore | not explicit | none | onClick={() => page(cursor)} | cursor | dependency candidate | `client/src/pages/admin/machines/MachineStockTab.tsx:356` |
| ProblemPanel | not explicit | machine-voices-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineVoicesTab.tsx:65` |
| Button | Reload | button-reload-machine-voices | onClick={() => void load()} | stale | dependency candidate | `client/src/pages/admin/machines/MachineVoicesTab.tsx:67` |
| SuccessPanel | not explicit | machine-voices-notice | none | notice | dependency candidate | `client/src/pages/admin/machines/MachineVoicesTab.tsx:71` |
| Card | Voice prompts on this machine | card-machine-voices | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineVoicesTab.tsx:73` |
| VoiceSlots | not explicit | none | onChange={setFiles}; onUploading={setUploading} | data && files (true branch) | dependency candidate | `client/src/pages/admin/machines/MachineVoicesTab.tsx:84` |
| Button | not explicit | button-save-machine-voices | onClick={() => void save()} | data && files (true branch); disabled={saving \|\| uploading} | dependency candidate | `client/src/pages/admin/machines/MachineVoicesTab.tsx:93` |
| input | not explicit | {`${testId}-input`} | onChange={(event) => { const file = event.target.files?.[0]; event.target.value = ""; if (file) onFile(file); }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/mediaBits.tsx:172` |
| Button | not explicit | {testId} | onClick={() => input.current?.click()} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/mediaBits.tsx:184` |
| ol | not explicit | voice-slots | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/VoiceSlots.tsx:59` |
| li | not explicit | {`voice-${p}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/VoiceSlots.tsx:66` |
| span | not explicit | {`voice-${p}-file`} | none | playing (true branch) | dependency candidate | `client/src/pages/admin/machines/VoiceSlots.tsx:81` |
| Pill | not explicit | {`voice-${p}-source`} | none | inherited; playing (true branch) | dependency candidate | `client/src/pages/admin/machines/VoiceSlots.tsx:86` |
| p | not explicit | {`voice-${p}-empty`} | none | playing (false branch) | dependency candidate | `client/src/pages/admin/machines/VoiceSlots.tsx:94` |
| p | not explicit | {`voice-${p}-error`} | none | error | dependency candidate | `client/src/pages/admin/machines/VoiceSlots.tsx:99` |
| FileButton | {uploading === p ? "Uploading…" : own ? "Replace" : inherited ? "Use own file" : "Upload"} | {`voice-${p}-upload`} | onFile={(file) => void pick(p, file)} | disabled={uploading !== null} | dependency candidate | `client/src/pages/admin/machines/VoiceSlots.tsx:106` |
| button | not explicit | {`voice-${p}-remove`} | onClick={() => onChange({ ...files, [p]: null })} | own | dependency candidate | `client/src/pages/admin/machines/VoiceSlots.tsx:114` |
| ManageOwner | not explicit | none | onChanged={onChanged} | useCan()("owner.move.edit") (true branch) | dependency candidate | `client/src/pages/admin/machines/MachineOwnerTab.tsx:18` |
| Card | Current owner | card-owner | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineOwnerTab.tsx:24` |
| Row | Status | none | none | machine.ownerState | dependency candidate | `client/src/pages/admin/machines/MachineOwnerTab.tsx:27` |
| OwnerPill | not explicit | owner-state | none | machine.ownerState | dependency candidate | `client/src/pages/admin/machines/MachineOwnerTab.tsx:28` |
| Row | Partner | owner-partner | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineOwnerTab.tsx:31` |
| Row | Franchise | owner-franchise | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineOwnerTab.tsx:34` |
| Row | Since | owner-since | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineOwnerTab.tsx:37` |
| ProblemPanel | not explicit | owner-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineOwnerTab.tsx:76` |
| SuccessPanel | not explicit | owner-moved | none | moved | dependency candidate | `client/src/pages/admin/machines/MachineOwnerTab.tsx:77` |
| WarningPanel | This machine is at but has no ownership record yet, so it can't be moved. It can be moved once the ownership migration has run. | owner-unmigrated | none | data && !data.migrated | dependency candidate | `client/src/pages/admin/machines/MachineOwnerTab.tsx:79` |
| Card | Current owner | card-owner | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineOwnerTab.tsx:86` |
| Button | Move machine | button-open-move | onClick={() => { setMoved(null); setMoving(true); }} | disabled={!data \|\| !data.migrated} | dependency candidate | `client/src/pages/admin/machines/MachineOwnerTab.tsx:91` |
| Row | Status | none | none | owner (true branch) | dependency candidate | `client/src/pages/admin/machines/MachineOwnerTab.tsx:107` |
| OwnerPill | not explicit | owner-state | none | owner (true branch) | dependency candidate | `client/src/pages/admin/machines/MachineOwnerTab.tsx:108` |
| Row | Partner | owner-partner | none | owner (true branch) | dependency candidate | `client/src/pages/admin/machines/MachineOwnerTab.tsx:110` |
| Row | Franchise | owner-franchise | none | owner (true branch) | dependency candidate | `client/src/pages/admin/machines/MachineOwnerTab.tsx:113` |
| Row | Since | owner-since | none | owner (true branch) | dependency candidate | `client/src/pages/admin/machines/MachineOwnerTab.tsx:122` |
| Empty | not explicit | owner-loading | none | owner (false branch) | dependency candidate | `client/src/pages/admin/machines/MachineOwnerTab.tsx:127` |
| Card | History | card-owner-history | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineOwnerTab.tsx:131` |
| Empty | This machine hasn't been moved yet. | owner-history-empty | none | data && data.history.length === 0 (true branch) | dependency candidate | `client/src/pages/admin/machines/MachineOwnerTab.tsx:133` |
| table | not explicit | table-owner-history | none | data && data.history.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/MachineOwnerTab.tsx:136` |
| Head | not explicit | none | none | data && data.history.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/MachineOwnerTab.tsx:137` |
| Col | When | none | none | data && data.history.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/MachineOwnerTab.tsx:138` |
| Col | From | none | none | data && data.history.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/MachineOwnerTab.tsx:139` |
| Col | not explicit | none | none | data && data.history.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/MachineOwnerTab.tsx:140` |
| Col | To | none | none | data && data.history.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/MachineOwnerTab.tsx:143` |
| Col | Why | none | none | data && data.history.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/MachineOwnerTab.tsx:144` |
| tr | not explicit | {`owner-history-${row.version}`} | none | data && data.history.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/MachineOwnerTab.tsx:148` |
| MoveMachineDialog | not explicit | none | onClose={() => setMoving(false)}; onMoved={done}; onStale={() => { setMoving(false); void load(); onChanged(); }} | owner | dependency candidate | `client/src/pages/admin/machines/MachineOwnerTab.tsx:173` |
| dd | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineOwnerTab.tsx:195` |
| p | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/WarningPanel.tsx:3` |
| MachineDialog | Move machine | dialog-move-machine | onClose={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:133` |
| form | not explicit | move-machine-form | onSubmit={submit} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:141` |
| ProblemPanel | not explicit | move-machine-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:142` |
| Button | Reload | button-move-reload | onClick={onStale} | stale | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:144` |
| fieldset | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:149` |
| input | not explicit | {`move-to-${option.value}`} | onChange={() => { setDestination(option.value); setErrors({}); }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:159` |
| FormRow | Franchise | none | none | destination === "franchise" | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:181` |
| NativeSelect | not explicit | none | onChange={setFranchiseId} | destination === "franchise"; disabled={!franchises} | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:182` |
| FormRow | Partner | none | none | destination === "partner" | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:197` |
| NativeSelect | not explicit | none | onChange={(partnerId) => set({ partnerId })} | destination === "partner"; disabled={!partners} | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:198` |
| WarningPanel | not explicit | move-franchise-note | none | franchiseNote; destination === "partner" | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:209` |
| WarningPanel | will no longer have this machine. | move-stock-note | none | destination === "stock" && owner.ownerState === "placed" | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:215` |
| WarningPanel | not explicit | move-allocation-note | none | allocation | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:219` |
| p | The machine is already there. | move-unchanged | none | unchanged | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:220` |
| Button | Cancel | none | onClick={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:223` |
| Button | not explicit | button-move-machine | none | disabled={saving \|\| unchanged} | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:226` |
| FormRow | Model | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PlacementFields.tsx:19` |
| TextInput | not explicit | none | onChange={(model) => set({ model })} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PlacementFields.tsx:20` |
| FormRow | Serial number | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PlacementFields.tsx:22` |
| TextInput | not explicit | none | onChange={(serialNumber) => set({ serialNumber })} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PlacementFields.tsx:23` |
| FormRow | Value (₹) | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PlacementFields.tsx:25` |
| TextInput | not explicit | none | onChange={(valueInr) => set({ valueInr })} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PlacementFields.tsx:26` |
| FormRow | Installation date | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PlacementFields.tsx:28` |
| TextInput | not explicit | none | onChange={(installationDate) => set({ installationDate })} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PlacementFields.tsx:29` |
| FormRow | Accessories | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PlacementFields.tsx:32` |
| TextInput | not explicit | none | onChange={(accessories) => set({ accessories })} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PlacementFields.tsx:33` |
| Pill | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:20` |
| SelectFilter | Franchise | filter-franchise | onChange={onFranchise} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:102` |
| SelectFilter | Partner | filter-partner | onChange={onPartner} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:109` |
| Notice | This machine's details don't say whether MQTT is connected. The backend here is older than remote control. | remote-no-mqtt | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineRemoteTab.tsx:32` |
| MqttCard | not explicit | none | onReload={onReload} | can("remote.mqtt.edit") (true branch) | dependency candidate | `client/src/pages/admin/machines/MachineRemoteTab.tsx:36` |
| Notice | Live status appears here once the machine is connected over MQTT. | remote-needs-mqtt | none | mqtt.state === "connected" (false branch) | dependency candidate | `client/src/pages/admin/machines/MachineRemoteTab.tsx:41` |
| Card | MQTT | card-mqtt | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineRemoteTab.tsx:50` |
| Pill | not explicit | mqtt-state | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineRemoteTab.tsx:50` |
| p | Live status needs the machine connected over MQTT. Ask the MBP team to connect it. | mqtt-ask-team | none | mqtt.state !== "connected" | dependency candidate | `client/src/pages/admin/machines/MachineRemoteTab.tsx:52` |
| Card | MQTT | card-mqtt | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineRemoteTab.tsx:124` |
| Pill | not explicit | mqtt-state | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineRemoteTab.tsx:124` |
| p | This machine is online over MQTT, but not with a certificate we issued. Press Connect MQTT and type the new code into the tablet. That turns the other certificate off. | mqtt-unknown-cert | none | mqtt.state === "not_issued_to_this_tablet" | dependency candidate | `client/src/pages/admin/machines/MachineRemoteTab.tsx:126` |
| Fields | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineRemoteTab.tsx:131` |
| Field | Certificate | mqtt-certificate | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineRemoteTab.tsx:132` |
| Field | Code made by | none | none | cert | dependency candidate | `client/src/pages/admin/machines/MachineRemoteTab.tsx:133` |
| Field | Tablet's address | none | none | cert | dependency candidate | `client/src/pages/admin/machines/MachineRemoteTab.tsx:134` |
| Field | Fingerprint | none | none | cert | dependency candidate | `client/src/pages/admin/machines/MachineRemoteTab.tsx:135` |
| div | not explicit | mqtt-code | none | pending && fresh | dependency candidate | `client/src/pages/admin/machines/MachineRemoteTab.tsx:140` |
| p | not explicit | mqtt-code-value | none | pending && fresh | dependency candidate | `client/src/pages/admin/machines/MachineRemoteTab.tsx:142` |
| p | Expires in | mqtt-code-countdown | none | pending && fresh | dependency candidate | `client/src/pages/admin/machines/MachineRemoteTab.tsx:149` |
| p | A code made by is open for more. It can't be shown again. Press Connect MQTT for a new one. | mqtt-code-open | none | pending && !fresh && mqtt.pendingCode | dependency candidate | `client/src/pages/admin/machines/MachineRemoteTab.tsx:155` |
| SuccessPanel | not explicit | mqtt-done | none | done | dependency candidate | `client/src/pages/admin/machines/MachineRemoteTab.tsx:161` |
| ProblemPanel | not explicit | mqtt-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineRemoteTab.tsx:162` |
| Button | not explicit | button-mqtt-connect | onClick={() => void connect()} | disabled={busy} | dependency candidate | `client/src/pages/admin/machines/MachineRemoteTab.tsx:164` |
| Button | Disconnect MQTT | button-mqtt-revoke | onClick={() => setConfirmRevoke(true)} | canRevoke; disabled={busy} | dependency candidate | `client/src/pages/admin/machines/MachineRemoteTab.tsx:168` |
| ConfirmDialog | Disconnect MQTT? | dialog-mqtt-revoke | onConfirm={() => void revoke()}; onClose={() => setConfirmRevoke(false)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineRemoteTab.tsx:183` |
| Card | Commands | card-remote-commands | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/RemoteCommands.tsx:135` |
| div | not explicit | remote-command | none | current | dependency candidate | `client/src/pages/admin/machines/RemoteCommands.tsx:142` |
| p | Another command is still running on this machine. Wait for it to finish, or cancel it while it is waiting. | remote-command-busy | none | wasBusy; current | dependency candidate | `client/src/pages/admin/machines/RemoteCommands.tsx:144` |
| Pill | not explicit | remote-command-state | none | current | dependency candidate | `client/src/pages/admin/machines/RemoteCommands.tsx:150` |
| p | not explicit | remote-command-outcome | none | current | dependency candidate | `client/src/pages/admin/machines/RemoteCommands.tsx:157` |
| Button | Cancel | button-command-cancel | onClick={() => void cancel()} | current.state === "sent"; current; disabled={sending} | dependency candidate | `client/src/pages/admin/machines/RemoteCommands.tsx:161` |
| ProblemPanel | not explicit | remote-command-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/RemoteCommands.tsx:175` |
| select | not explicit | input-clean-times | onChange={(e) => setTimes(e.target.value)} | group.id === "cleaning" | dependency candidate | `client/src/pages/admin/machines/RemoteCommands.tsx:185` |
| input | Also clean the grounds | input-clean-grounds | onChange={(e) => setGrounds(e.target.checked)} | group.id === "cleaning" | dependency candidate | `client/src/pages/admin/machines/RemoteCommands.tsx:199` |
| select | not explicit | input-sync-what | onChange={(e) => setSyncWhat(e.target.value)} | group.id === "sync" | dependency candidate | `client/src/pages/admin/machines/RemoteCommands.tsx:208` |
| select | not explicit | input-media-what | onChange={(e) => setMediaWhat(e.target.value)} | group.id === "sync" | dependency candidate | `client/src/pages/admin/machines/RemoteCommands.tsx:218` |
| TextInput | not explicit | none | onChange={setLogDays} | group.id === "logs" | dependency candidate | `client/src/pages/admin/machines/RemoteCommands.tsx:235` |
| fieldset | not explicit | none | none | group.id === "logs" | dependency candidate | `client/src/pages/admin/machines/RemoteCommands.tsx:237` |
| input | not explicit | {`input-log-kind-${id}`} | onChange={(e) => setLogKinds((kinds) => (e.target.checked ? [...kinds, id] : kinds.filter((k) => k !== id)))} | group.id === "logs" | dependency candidate | `client/src/pages/admin/machines/RemoteCommands.tsx:241` |
| TextInput | not explicit | none | onChange={setLogDate} | group.id === "logs" | dependency candidate | `client/src/pages/admin/machines/RemoteCommands.tsx:257` |
| Button | not explicit | {`button-command-${spec.name}`} | onClick={() => press(spec)} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/RemoteCommands.tsx:263` |
| ConfirmDialog | {confirm?.confirm?.title ?? ""} | dialog-command | onConfirm={() => confirm && void send(confirm)}; onClose={() => setConfirm(null)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/RemoteCommands.tsx:282` |
| Card | Live status | card-remote-live | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/RemoteLive.tsx:102` |
| Pill | Live | live-countdown | none | open | dependency candidate | `client/src/pages/admin/machines/RemoteLive.tsx:108` |
| ProblemPanel | not explicit | live-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/RemoteLive.tsx:115` |
| p | The live view ended. | live-ended | none | ended && !open | dependency candidate | `client/src/pages/admin/machines/RemoteLive.tsx:117` |
| Button | Keep watching for 10 more minutes | button-live-extend | onClick={() => void start(MAX_SECONDS)} | open (true branch); disabled={busy} | dependency candidate | `client/src/pages/admin/machines/RemoteLive.tsx:123` |
| Button | Stop watching | button-live-stop | onClick={() => void stop()} | open (true branch); disabled={busy} | dependency candidate | `client/src/pages/admin/machines/RemoteLive.tsx:126` |
| select | not explicit | input-live-length | onChange={(e) => setLength(e.target.value)} | open (false branch) | dependency candidate | `client/src/pages/admin/machines/RemoteLive.tsx:135` |
| Button | not explicit | button-live-open | onClick={() => void start(Number(length))} | open (false branch); disabled={busy} | dependency candidate | `client/src/pages/admin/machines/RemoteLive.tsx:148` |
| div | not explicit | live-status | none | status (true branch) | dependency candidate | `client/src/pages/admin/machines/RemoteLive.tsx:157` |
| p | not explicit | live-age | none | status (true branch) | dependency candidate | `client/src/pages/admin/machines/RemoteLive.tsx:158` |
| Fields | not explicit | none | none | status (true branch) | dependency candidate | `client/src/pages/admin/machines/RemoteLive.tsx:163` |
| dd | not explicit | live-faults | none | status (true branch) | dependency candidate | `client/src/pages/admin/machines/RemoteLive.tsx:166` |
| Field | {row.label} | none | none | status (true branch) | dependency candidate | `client/src/pages/admin/machines/RemoteLive.tsx:177` |
| p | Waiting for the first report… | live-waiting | none | open; status (false branch) | dependency candidate | `client/src/pages/admin/machines/RemoteLive.tsx:183` |
| div | not explicit | machine-timeline | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineTimelineTab.tsx:38` |
| Button | Refresh | none | onClick={() => void page(null)} | disabled={loading} | dependency candidate | `client/src/pages/admin/machines/MachineTimelineTab.tsx:41` |
| ProblemPanel | not explicit | timeline-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineTimelineTab.tsx:45` |
| DataTable | not explicit | timeline-table | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineTimelineTab.tsx:46` |
| Head | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineTimelineTab.tsx:47` |
| Col | Time | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineTimelineTab.tsx:48` |
| Col | Level | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineTimelineTab.tsx:49` |
| Col | Event | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineTimelineTab.tsx:50` |
| Col | Details | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineTimelineTab.tsx:51` |
| tr | not explicit | {`row-timeline-${index}`} | none | rows.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/MachineTimelineTab.tsx:61` |
| LoadMore | not explicit | none | onClick={() => page(cursor)} | cursor | dependency candidate | `client/src/pages/admin/machines/MachineTimelineTab.tsx:88` |
| Button | not explicit | button-fetch-settings | onClick={() => void ask()} | canFetch; disabled={asking} | dependency candidate | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:71` |
| div | not explicit | machine-device-settings | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:78` |
| ProblemPanel | not explicit | device-settings-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:82` |
| WarningPanel | Asked the machine for its settings. It answers when it is idle and online. Press Refresh in a minute. | device-settings-asked | none | asked | dependency candidate | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:84` |
| div | not explicit | device-settings-empty | none | !loading && data && !snapshot | dependency candidate | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:90` |
| p | Taken . App . | device-settings-taken | none | snapshot && data | dependency candidate | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:100` |
| Pill | Settings changed since this snapshot | device-settings-changed | none | data.changedSinceSnapshot === true; snapshot && data | dependency candidate | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:104` |
| Button | Refresh | none | onClick={() => void load()} | snapshot && data; disabled={loading} | dependency candidate | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:109` |
| Card | {groupLabel(id)} | {`settings-group-${id}`} | none | snapshot && data | dependency candidate | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:115` |
| Card | Device | settings-device | none | deviceRows(snapshot.device).length > 0; snapshot && data | dependency candidate | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:137` |
| VendorServiceCard | not explicit | none | none | snapshot && data | dependency candidate | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:149` |
| Card | Installed apps | settings-packages | none | snapshot.packages.length > 0; snapshot && data | dependency candidate | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:152` |
| DataTable | not explicit | packages-table | none | snapshot.packages.length > 0; snapshot && data | dependency candidate | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:153` |
| Head | not explicit | none | none | snapshot.packages.length > 0; snapshot && data | dependency candidate | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:154` |
| Col | Package | none | none | snapshot.packages.length > 0; snapshot && data | dependency candidate | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:155` |
| Col | Version code | none | none | snapshot.packages.length > 0; snapshot && data | dependency candidate | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:156` |
| Col | Enabled | none | none | snapshot.packages.length > 0; snapshot && data | dependency candidate | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:157` |
| Card | Log files on the machine | settings-logfiles | none | snapshot.logFiles.length > 0; snapshot && data | dependency candidate | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:173` |
| Card | Compare snapshots | settings-compare | none | snapshot && data | dependency candidate | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:185` |
| select | not explicit | {`select-snapshot-${label.toLowerCase()}`} | onChange={(e) => set(e.target.value)} | snapshot && data | dependency candidate | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:196` |
| Button | Compare | button-compare-chosen | onClick={() => void compare({ from: Number(from), to: Number(to) })} | snapshot && data; disabled={!from \|\| !to} | dependency candidate | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:211` |
| Button | Latest against previous | button-compare-latest | onClick={() => void compare()} | snapshot && data | dependency candidate | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:214` |
| ProblemPanel | not explicit | settings-diff-error | none | snapshot && data | dependency candidate | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:218` |
| div | not explicit | settings-diff | none | diff; snapshot && data | dependency candidate | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:220` |
| p | No settings differ between these two snapshots. | settings-diff-none | none | diff.changes.length === 0 (true branch); diff; snapshot && data | dependency candidate | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:225` |
| DataTable | not explicit | settings-diff-table | none | diff.changes.length === 0 (false branch); diff; snapshot && data | dependency candidate | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:229` |
| Head | not explicit | none | none | diff.changes.length === 0 (false branch); diff; snapshot && data | dependency candidate | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:230` |
| Col | Setting | none | none | diff.changes.length === 0 (false branch); diff; snapshot && data | dependency candidate | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:231` |
| Col | Before | none | none | diff.changes.length === 0 (false branch); diff; snapshot && data | dependency candidate | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:232` |
| Col | After | none | none | diff.changes.length === 0 (false branch); diff; snapshot && data | dependency candidate | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:233` |
| button | Copy | probe-rom | onClick={() => { void navigator.clipboard?.writeText(rom).then(() => setCopied(true)); }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/VendorServiceCard.tsx:13` |
| Card | ROM vendor service | settings-vendor | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/VendorServiceCard.tsx:35` |
| Pill | not explicit | probe-status | none | probe.stubFound === null (false branch) | dependency candidate | `client/src/pages/admin/machines/VendorServiceCard.tsx:41` |
| dd | not explicit | probe-interface | none | probe.interfaceFound !== null | dependency candidate | `client/src/pages/admin/machines/VendorServiceCard.tsx:52` |
| dd | on the ROM | probe-count | none | probe.methodCount !== null | dependency candidate | `client/src/pages/admin/machines/VendorServiceCard.tsx:60` |
| DataTable | not explicit | probe-methods | none | probe.methods.length > 0 | dependency candidate | `client/src/pages/admin/machines/VendorServiceCard.tsx:76` |
| caption | not explicit | probe-caption | none | probe.methods.length > 0 | dependency candidate | `client/src/pages/admin/machines/VendorServiceCard.tsx:77` |
| Head | not explicit | none | none | probe.methods.length > 0 | dependency candidate | `client/src/pages/admin/machines/VendorServiceCard.tsx:80` |
| Col | Name | none | none | probe.methods.length > 0 | dependency candidate | `client/src/pages/admin/machines/VendorServiceCard.tsx:81` |
| Col | Signature | none | none | probe.methods.length > 0 | dependency candidate | `client/src/pages/admin/machines/VendorServiceCard.tsx:82` |
| Col | Code | none | none | probe.methods.length > 0 | dependency candidate | `client/src/pages/admin/machines/VendorServiceCard.tsx:83` |
| details | not explicit | probe-raw | none | hasExtra | dependency candidate | `client/src/pages/admin/machines/VendorServiceCard.tsx:98` |
| ul | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/syncBits.tsx:15` |
| li | {hint ?? undefined} | {`${testId}-${name}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/syncBits.tsx:20` |
| ProblemPanel | not explicit | sync-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/syncBits.tsx:55` |
| section | Is it live on the machine | machine-sync | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/syncBits.tsx:58` |
| h2 | Live on the machine | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/syncBits.tsx:60` |
| button | Refresh | button-sync-refresh | onClick={() => void load()} | disabled={loading} | dependency candidate | `client/src/pages/admin/machines/syncBits.tsx:64` |
| SyncChips | not explicit | machine-sync-chips | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/syncBits.tsx:68` |
| MachineDialog | Set factory PIN | dialog-factory-pin-bulk | onClose={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/FactoryPinBulkDialog.tsx:64` |
| form | not explicit | factory-pin-bulk-form | onSubmit={submit} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/FactoryPinBulkDialog.tsx:71` |
| ProblemPanel | not explicit | factory-pin-bulk-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/FactoryPinBulkDialog.tsx:72` |
| SuccessPanel | Factory PIN set on machine . It works straight away. | factory-pin-bulk-saved | none | updated !== null | dependency candidate | `client/src/pages/admin/machines/FactoryPinBulkDialog.tsx:74` |
| button | Choose all without one ( ) | button-choose-without-pin | onClick={() => setSns(withoutPin)} | withoutPin.length > 0 | dependency candidate | `client/src/pages/admin/machines/FactoryPinBulkDialog.tsx:82` |
| MachinePicker | not explicit | factory-pin-bulk-machines | onChange={setSns} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/FactoryPinBulkDialog.tsx:92` |
| FieldError | not explicit | error-factory-pin-bulk-sns | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/FactoryPinBulkDialog.tsx:93` |
| FormRow | New PIN | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/FactoryPinBulkDialog.tsx:95` |
| TextInput | not explicit | none | onChange={setPin} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/FactoryPinBulkDialog.tsx:96` |
| FormRow | Confirm PIN | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/FactoryPinBulkDialog.tsx:98` |
| TextInput | not explicit | none | onChange={setConfirmPin} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/FactoryPinBulkDialog.tsx:99` |
| Button | Close | none | onClick={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/FactoryPinBulkDialog.tsx:102` |
| Button | not explicit | button-save-factory-pin-bulk | none | disabled={saving} | dependency candidate | `client/src/pages/admin/machines/FactoryPinBulkDialog.tsx:105` |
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
| fetchMachines | GET | /machines${queryString({ ...filters, page, pageSize })} | `client/src/pages/admin/AdminMachines.tsx:140` | `client/src/lib/adminMachineApi.ts:130` |
| fetchMachineSummary | GET | /summary | `client/src/pages/admin/AdminMachines.tsx:121` | `client/src/lib/adminMachineApi.ts:128` |
| fetchModels | GET | /models | `client/src/pages/admin/AdminMachines.tsx:125` | `client/src/lib/adminMachineApi.ts:184` |
| fetchUnregisteredMachines | GET | /machines/unregistered | `client/src/pages/admin/AdminMachines.tsx:540` | `client/src/lib/adminMachineApi.ts:143` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |
| fetchMachine | GET | /machines/${seg(sn)} | `client/src/pages/admin/machines/MachineWorkspace.tsx:33` (dependency candidate) | `client/src/lib/adminMachineApi.ts:147` |
| fetchModels | GET | /models | `client/src/pages/admin/machines/MachineWorkspace.tsx:46` (dependency candidate) | `client/src/lib/adminMachineApi.ts:184` |
| machineOpsConfigured | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/MachineWorkspace.tsx:78` (dependency candidate) | `client/src/lib/adminOpsApi.ts:21` |
| fetchMachine | GET | /machines/${seg(sn)} | `client/src/pages/admin/AdminMachineDetail.tsx:88` (dependency candidate) | `client/src/lib/adminMachineApi.ts:147` |
| fetchModels | GET | /models | `client/src/pages/admin/AdminMachineDetail.tsx:100` (dependency candidate) | `client/src/lib/adminMachineApi.ts:184` |
| machineIotConfigured | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/AdminMachineDetail.tsx:57` (dependency candidate) | `client/src/lib/machineIotApi.ts:15` |
| machineOpsConfigured | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/AdminMachineDetail.tsx:58` (dependency candidate) | `client/src/lib/adminOpsApi.ts:21` |
| fetchBackup | GET | /machines/${seg(sn)}/backups/${seg(backupId)} | `client/src/pages/admin/machines/MachineSettingsTab.tsx:19` (dependency candidate) | `client/src/lib/adminMachineApi.ts:281` |
| fetchBackups | GET | /machines/${seg(sn)}/backups${queryString({ page, pageSize })} | `client/src/pages/admin/machines/MachineSettingsTab.tsx:16` (dependency candidate) | `client/src/lib/adminMachineApi.ts:278` |
| updateMachine | PATCH | /machines/${seg(sn)} | `client/src/pages/admin/machines/MachineSettingsTab.tsx:88` (dependency candidate) | `client/src/lib/adminMachineApi.ts:152` |
| fetchReleases | GET | /apps/releases | `client/src/pages/admin/machines/useReleaseInfo.ts:15` (dependency candidate) | `client/src/lib/appsApi.ts:16` |
| setFactoryPin | PUT | /machines/${seg(sn)}/factory-pin | `client/src/pages/admin/machines/MachinePinTab.tsx:67` (dependency candidate) | `client/src/lib/adminMachineApi.ts:158` |
| setMachinePin | PUT | /machines/${seg(sn)}/pin | `client/src/pages/admin/machines/MachinePinTab.tsx:52` (dependency candidate) | `client/src/lib/adminMachineApi.ts:155` |
| addMachineGoods | POST | /machines/${seg(sn)}/goods | `client/src/pages/admin/machines/MachineGoodsTab.tsx:492` (dependency candidate) | `client/src/lib/adminMachineApi.ts:170` |
| fetchAvailableGoods | GET | /machines/${seg(sn)}/goods/available | `client/src/pages/admin/machines/MachineGoodsTab.tsx:482` (dependency candidate) | `client/src/lib/adminMachineApi.ts:167` |
| fetchMachineGoods | GET | /machines/${seg(sn)}/goods${queryString(filters)} | `client/src/pages/admin/machines/MachineGoodsTab.tsx:85` (dependency candidate) | `client/src/lib/adminMachineApi.ts:164` |
| updateMachineGoods | PATCH | /machines/${seg(sn)}/goods | `client/src/pages/admin/machines/MachineGoodsTab.tsx:102` (dependency candidate) | `client/src/lib/adminMachineApi.ts:173` |
| fetchRestockHistory | GET | /machines/${seg(sn)}/stock/history${queryString({ cursor })} | `client/src/pages/admin/machines/MachineStockTab.tsx:304` (dependency candidate) | `client/src/lib/adminMachineApi.ts:181` |
| fetchStock | GET | /machines/${seg(sn)}/stock | `client/src/pages/admin/machines/MachineStockTab.tsx:79` (dependency candidate) | `client/src/lib/adminMachineApi.ts:176` |
| restock | POST | /machines/${seg(sn)}/stock/restock | `client/src/pages/admin/machines/MachineStockTab.tsx:108` (dependency candidate) | `client/src/lib/adminMachineApi.ts:178` |
| fetchMachineVoices | GET | /machines/${seg(sn)}/voices | `client/src/pages/admin/machines/MachineVoicesTab.tsx:26` (dependency candidate) | `client/src/lib/adminMachineApi.ts:377` |
| setMachineVoices | PUT | /machines/${seg(sn)}/voices | `client/src/pages/admin/machines/MachineVoicesTab.tsx:45` (dependency candidate) | `client/src/lib/adminMachineApi.ts:379` |
| contentTypeOf | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/mediaBits.tsx:94` (dependency candidate) | `client/src/lib/adminMachineApi.ts:323` |
| uploadMachineFile | POST, PUT, POST | /uploads; /uploads/${seg(started.data.uploadId)}/complete | `client/src/pages/admin/machines/VoiceSlots.tsx:47` (dependency candidate) | `client/src/lib/adminMachineApi.ts:328` |
| fetchMachineOwner | GET | /admin/machines/${seg(sn)}/owner | `client/src/pages/admin/machines/MachineOwnerTab.tsx:52` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:40` |
| fetchActiveFranchises | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/MoveMachineDialog.tsx:66` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:113` |
| fetchFranchiseNetwork | GET | /admin/franchises/${seg(franchiseId)}/network | `client/src/pages/admin/machines/MoveMachineDialog.tsx:85` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:47` |
| fetchPlacementTargets | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/MoveMachineDialog.tsx:70` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:124` |
| moveMachine | PUT | /admin/machines/${seg(sn)}/owner | `client/src/pages/admin/machines/MoveMachineDialog.tsx:118` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:42` |
| fetchOwnerChoices | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/ownerBits.tsx:72` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:133` |
| enrolMqtt | POST | ${machine(sn)}/mqtt/enrol | `client/src/pages/admin/machines/MachineRemoteTab.tsx:90` (dependency candidate) | `client/src/lib/machineIotApi.ts:33` |
| revokeMqtt | POST | ${machine(sn)}/mqtt/revoke | `client/src/pages/admin/machines/MachineRemoteTab.tsx:105` (dependency candidate) | `client/src/lib/machineIotApi.ts:35` |
| cancelCommand | DELETE | ${machine(sn)}/commands/${encodeURIComponent(id)} | `client/src/pages/admin/machines/RemoteCommands.tsx:121` (dependency candidate) | `client/src/lib/machineIotApi.ts:43` |
| fetchCommand | GET | ${machine(sn)}/commands/${encodeURIComponent(id)} | `client/src/pages/admin/machines/RemoteCommands.tsx:56` (dependency candidate) | `client/src/lib/machineIotApi.ts:40` |
| sendCommand | POST | ${machine(sn)}/commands | `client/src/pages/admin/machines/RemoteCommands.tsx:96` (dependency candidate) | `client/src/lib/machineIotApi.ts:37` |
| endSession | DELETE | ${machine(sn)}/session | `client/src/pages/admin/machines/RemoteLive.tsx:60` (dependency candidate) | `client/src/lib/machineIotApi.ts:48` |
| fetchLive | GET | ${machine(sn)}/live | `client/src/pages/admin/machines/RemoteLive.tsx:35` (dependency candidate) | `client/src/lib/machineIotApi.ts:50` |
| openSession | POST | ${machine(sn)}/session | `client/src/pages/admin/machines/RemoteLive.tsx:72` (dependency candidate) | `client/src/lib/machineIotApi.ts:46` |
| fetchTimeline | GET | ${machine(sn)}/timeline${queryString({ limit: 50, cursor })} | `client/src/pages/admin/machines/MachineTimelineTab.tsx:20` (dependency candidate) | `client/src/lib/adminOpsApi.ts:66` |
| fetchSettings | GET | ${machine(sn)}/settings | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:32` (dependency candidate) | `client/src/lib/adminOpsApi.ts:69` |
| fetchSettingsDiff | GET | ${machine(sn)}/settings/diff${queryString({ from, to })} | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:62` (dependency candidate) | `client/src/lib/adminOpsApi.ts:73` |
| fetchSnapshots | GET | ${machine(sn)}/settings/snapshots | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:32` (dependency candidate) | `client/src/lib/adminOpsApi.ts:71` |
| machineIotConfigured | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:18` (dependency candidate) | `client/src/lib/machineIotApi.ts:15` |
| sendCommand | POST | ${machine(sn)}/commands | `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx:50` (dependency candidate) | `client/src/lib/machineIotApi.ts:37` |
| fetchMachineSync | GET | ${machine(sn)}/sync | `client/src/pages/admin/machines/syncBits.tsx:41` (dependency candidate) | `client/src/lib/adminOpsApi.ts:78` |
| fetchAllMachines | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/FactoryPinBulkDialog.tsx:33` (dependency candidate) | `client/src/lib/adminMachineApi.ts:133` |
| setFactoryPinBulk | PUT | /machines/factory-pin | `client/src/pages/admin/machines/FactoryPinBulkDialog.tsx:47` (dependency candidate) | `client/src/lib/adminMachineApi.ts:161` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| ConsoleLink | /new | `client/src/pages/admin/AdminMachines.tsx:197` |
| ConsoleLink | /orders | `client/src/pages/admin/AdminMachines.tsx:268` |
| ConsoleLink | /unregistered | `client/src/pages/admin/AdminMachines.tsx:544` |
| router.push | toConsole(href) | `client/src/pages/admin/AdminMachines.tsx:783` |
| ConsoleLink | {href} | `client/src/pages/admin/AdminMachines.tsx:788` |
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
| ConsoleLink | / | `client/src/pages/admin/AdminMachineDetail.tsx:115` |
| ConsoleLink | {`/logs?sn=${encodeURIComponent(sn)}`} | `client/src/pages/admin/AdminMachineDetail.tsx:151` |
| ConsoleLink | {`/${encodeURIComponent(sn)}/files`} | `client/src/pages/admin/AdminMachineDetail.tsx:160` |
| router.replace | `${pathname}?tab=${entry.id}` | `client/src/pages/admin/AdminMachineDetail.tsx:187` |
| ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| ConsoleLink | {`/goods/${encodeURIComponent(good.goodsId)}`} | `client/src/pages/admin/machines/MachineGoodsTab.tsx:317` |
| ConsoleLink | {`/feedback?${query}`} | `client/src/pages/admin/machines/RatingLink.tsx:15` |
| ConsoleLink | /voices | `client/src/pages/admin/machines/MachineVoicesTab.tsx:87` |
| Link | {`/admin/partners/${encodeURIComponent(partnerId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:49` |
| Link | {`/admin/franchises/${encodeURIComponent(franchiseId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:58` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): [machine-new](machine-new.md), [machine-orders](machine-orders.md), [machine-order](machine-order.md), [unregistered](unregistered.md).

### Permission and role checks

| Expression | Evidence |
| --- | --- |
| can = (p: Permission) => session.can.has(p) | `client/src/pages/admin/AdminMachines.tsx:94` |
| session.can.has(p) | `client/src/pages/admin/AdminMachines.tsx:94` |
| searchFields = SEARCH_FIELDS.filter((f) => !f.needs \|\| can(f.needs)) | `client/src/pages/admin/AdminMachines.tsx:95` |
| can(f.needs) | `client/src/pages/admin/AdminMachines.tsx:95` |
| addButton = can("machines.add.edit") ? ( <Button asChild className="rounded-xl" data-testid="button-add-machine"> <ConsoleLink href="/new"> <Plus className="h-4 w-4" aria-hidden /> Add machine </ConsoleLink> </Button> ) : null | `client/src/pages/admin/AdminMachines.tsx:195` |
| can("machines.add.edit") | `client/src/pages/admin/AdminMachines.tsx:195` |
| showSales = can("machines.salesToday.view") | `client/src/pages/admin/AdminMachines.tsx:203` |
| can("machines.salesToday.view") | `client/src/pages/admin/AdminMachines.tsx:203` |
| solo = session.role !== "admin" && !filtered && summary?.machines === 1 | `client/src/pages/admin/AdminMachines.tsx:204` |
| session.role !== "admin" | `client/src/pages/admin/AdminMachines.tsx:204` |
| pending = session.role !== "admin" && !filtered && !problem && (summary === null \|\| (solo && !rows[0])) | `client/src/pages/admin/AdminMachines.tsx:205` |
| session.role !== "admin" | `client/src/pages/admin/AdminMachines.tsx:205` |
| can("machines.factoryPinBulk.edit") | `client/src/pages/admin/AdminMachines.tsx:222` |
| session.role === "admin" | `client/src/pages/admin/AdminMachines.tsx:234` |
| can("machines.factoryPinBulk.edit") | `client/src/pages/admin/AdminMachines.tsx:239` |
| session.role === "admin" | `client/src/pages/admin/AdminMachines.tsx:248` |
| can("owner.view") | `client/src/pages/admin/AdminMachines.tsx:357` |
| can("settings.freeVend.view") | `client/src/pages/admin/AdminMachines.tsx:376` |
| can("pins.factory.view") | `client/src/pages/admin/AdminMachines.tsx:392` |
| can("owner.view") | `client/src/pages/admin/AdminMachines.tsx:490` |
| can("owner.view") | `client/src/pages/admin/AdminMachines.tsx:514` |
| useCan() | `client/src/pages/admin/AdminMachines.tsx:870` |
| can("pins.factory.view") | `client/src/pages/admin/AdminMachines.tsx:907` |

### Read dependencies

- `client/src/pages/admin/AdminMachines.tsx`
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
- `client/src/pages/admin/machines/MachineWorkspace.tsx`
- `client/src/pages/admin/AdminMachineDetail.tsx`
- `client/src/pages/admin/AdminUi.tsx`
- `client/src/pages/admin/machines/MachinesUi.tsx`
- `client/src/pages/admin/machines/MachineSettingsTab.tsx`
- `client/src/pages/admin/machines/MachineForm.tsx`
- `client/src/pages/admin/machines/formBits.tsx`
- `client/src/pages/admin/machines/backupRules.ts`
- `client/src/pages/admin/machines/AppPanel.tsx`
- `client/src/pages/admin/machines/appRules.ts`
- `client/src/pages/admin/machines/useReleaseInfo.ts`
- `client/src/pages/admin/machines/MachinePinTab.tsx`
- `client/src/pages/admin/machines/MachineGoodsTab.tsx`
- `client/src/pages/admin/machines/RatingLink.tsx`
- `client/src/pages/admin/machines/MachineStockTab.tsx`
- `client/src/pages/admin/machines/MachineVoicesTab.tsx`
- `client/src/pages/admin/machines/mediaBits.tsx`
- `client/src/pages/admin/machines/VoiceSlots.tsx`
- `client/src/pages/admin/machines/MachineOwnerTab.tsx`
- `client/src/pages/admin/machines/WarningPanel.tsx`
- `client/src/pages/admin/machines/MoveMachineDialog.tsx`
- `client/src/pages/admin/machines/PlacementFields.tsx`
- `client/src/pages/admin/machines/ownerRules.ts`
- `client/src/pages/admin/machines/ownerBits.tsx`
- `client/src/pages/admin/machines/MachineRemoteTab.tsx`
- `client/src/pages/admin/machines/remoteRules.ts`
- `client/src/pages/admin/machines/RemoteCommands.tsx`
- `client/src/pages/admin/machines/RemoteLive.tsx`
- `client/src/pages/admin/machines/MachineTimelineTab.tsx`
- `client/src/pages/admin/machines/alertRules.ts`
- `client/src/pages/admin/machines/MachineDeviceSettingsTab.tsx`
- `client/src/pages/admin/machines/VendorServiceCard.tsx`
- `client/src/pages/admin/machines/innohiProbe.ts`
- `client/src/pages/admin/machines/deviceSettingsRules.ts`
- `client/src/pages/admin/machines/syncBits.tsx`
- `client/src/pages/admin/machines/syncRules.ts`
- `client/src/pages/admin/machines/FactoryPinBulkDialog.tsx`
- `client/src/pages/admin/machines/scopeBits.tsx`
- `client/src/pages/admin/machines/quickEnd.ts`
<!-- /dashboard-workflow-audit:generated -->
