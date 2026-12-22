# Reports

## Reviewed purpose and routes

Aggregate completed orders, drinks made, ad plays/clicks and game interactions
by day/month/year, using IST dates. Admin `/admin/statistics`; append
`/statistics` to the other three console bases in [roles](../roles.md).
Page permission: `stats.view`. Games additionally requires ops configuration
and admin/partner role (`AdminMachineStatistics.tsx:64`).

## Reviewed widgets

All evidence below is in `client/src/pages/admin/AdminMachineStatistics.tsx`
unless a full path is given. There is no create/edit dialog on this page.

| Widget | Test ID / selector | Behavior and visibility | Evidence |
| --- | --- | --- | --- |
| Report tabs | `tab-orders`, `tab-sales`, `tab-ads`, `tab-games` | Switch data source; Games restricted as above | `:58`, `:253` |
| Group by buttons | `period-${p}` | Change aggregation and reset date range | `:270`, `:183` |
| Machine filter | `filter-machine` | Serial for order/sales/ads; serial/number/name for games | `:294` |
| Payment method select | `filter-pay` | Order totals and Sales only | `:300` |
| Franchise / Partner selects | `filter-franchise`, `filter-partner` | Admin only; shared owner lookup | `client/src/pages/admin/machines/ownerBits.tsx:104` |
| Drink / Program / Game filters | `filter-goods`, `filter-ad`, `filter-game` | Sales / Ads / Games respectively | `:311` |
| From / To date inputs | `filter-from`, `filter-to` | Validated before applying | `:315`, `:174` |
| Quick ranges | `range-7`, `range-30`, `range-90` | Day grouping only; applies immediately | `:192`, `:319` |
| Search / Reset form | `machine-filters`, `button-search`, `button-reset` | Applies draft; Reset clears owner/machine context | `:285`; `client/src/pages/admin/machines/MachinesUi.tsx:96` |
| Export CSV | `button-export-stats` | Disabled without nonempty current report; local CSV conversion, not another API call | `:203`, `:235` |
| Error panel | `stats-error` | Dates/network/schema failures | `:329` |
| Order totals cards | `total-orders`, `total-amount` | Completed orders and INR amount | `:349` |
| Sales cards | `total-drinks`, `total-amount` | Drinks made and INR amount | `:388` |
| Ads cards / notes | `total-plays`, `total-clicks`, `ads-note`, `ads-not-reporting` | Reporting-off machines distinguished from zero plays | `:423` |
| Games cards / note | `total-shown`, `total-touched`, `total-hidden`, `total-avg`, `games-note` | Percentages, average duration, first-report and lag caveat | `:527` |
| Main report tables | `stats-table` | Order: period, machine, name, completed orders, amount. Sales adds drink and drinks made. Ads: period, program, machine/name, plays/clicks, scheduled window. Games: period, game, machine/name, shown/touched/hidden/average | `:352`, `:391`, `:443`, `:540` |
| Ads machine reporting table | `ads-machines`, `ads-machine-${m.sn}` | Reporting state and settings backup time | `:479` |
| Games grouped/hour tables | `games-by-game`, `games-by-hour` | Game totals and hourly analysis; see source appendix for exact columns | `:571` |
| Empty/loading table row | `no-data` | Report-specific empty copy; shared component switches to Loading | `client/src/pages/admin/machines/MachinesUi.tsx:314` |

## Data and navigation

`fetchOrderStats`, `fetchSalesStats`, `fetchAdStats` call
`GET /stats/orders`, `/stats/sales`, `/stats/ads` on machineAdmin
(`client/src/lib/adminMachineApi.ts:256`). `fetchGameStats` calls
`GET /games` on machineOps (`client/src/lib/adminOpsApi.ts:82`).
Admin owner choices use franchiseAdmin APIs.

Report rows display machine/drink/ad identities but contain no contextual
detail links. [Machine orders](machine-orders.md), [Drinks](drinks.md),
[Ads](ads.md), [Machine detail](machine-detail.md) require sidebar navigation
and re-entered filters. See [findings](../findings.md).

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `statistics`; admin /admin/statistics, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): Completed orders, drinks sold, ad plays and game plays, added up by day, month or year. Dates are IST.. Page source: `client/src/pages/admin/AdminMachineStatistics.tsx`. Permission: "stats.view". Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| MachinesHeader | Reports | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:221` |
| span | {!shown \|\| shown.data.rows.length === 0 ? "Nothing to export yet" : undefined} | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:225` |
| Button | Export CSV | button-export-stats | onClick={exportCsv} | disabled={!shown \|\| shown.data.rows.length === 0} | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:226` |
| button | not explicit | {`tab-${entry.id}`} | onClick={() => switchReport(entry.id)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:246` |
| button | not explicit | {`period-${p}`} | onClick={() => switchPeriod(p)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:264` |
| FilterBar | not explicit | none | onSearch={() => apply(period, draft)}; onReset={() => { const next = blank(period); setDraft(next); apply(period, next); }} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:280` |
| TextFilter | Machine | filter-machine | onChange={set("machine")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:288` |
| SelectFilter | Payment Method | filter-pay | onChange={set("payMethod")} | (report === "orders" \|\| report === "sales") | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:296` |
| OwnerSelectFilters | not explicit | none | onFranchise={set("franchiseId")}; onPartner={set("partnerId")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:304` |
| TextFilter | Drink | filter-goods | onChange={set("goodsName")} | report === "sales" | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:311` |
| TextFilter | Program | filter-ad | onChange={set("ad")} | report === "ads" | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:312` |
| TextFilter | Game | filter-game | onChange={set("game")} | report === "games" | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:313` |
| TextFilter | From | filter-from | onChange={set("from")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:315` |
| TextFilter | To | filter-to | onChange={set("to")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:316` |
| Button | Last days | {`range-${days}`} | onClick={() => quickRange(days)} | period === "day" | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:320` |
| ProblemPanel | not explicit | stats-error | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:329` |
| StatCard | Completed orders | total-orders | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:349` |
| StatCard | Amount | total-amount | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:350` |
| DataTable | not explicit | stats-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:352` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:353` |
| Col | Period | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:354` |
| Col | Machine | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:355` |
| Col | Machine Name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:356` |
| Col | Completed orders | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:357` |
| Col | Amount | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:358` |
| StatCard | Drinks made | total-drinks | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:386` |
| StatCard | Amount | total-amount | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:387` |
| DataTable | not explicit | stats-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:389` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:390` |
| Col | Period | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:391` |
| Col | Drink | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:392` |
| Col | Machine | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:393` |
| Col | Machine Name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:394` |
| Col | Drinks made | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:395` |
| Col | Amount | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:396` |
| p | Machines send plays and clicks only when ad statistics is turned on in their settings. A machine with it off shows as Not reporting. | ads-note | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:429` |
| WarningPanel | Not reporting: . Ad statistics is off in their latest settings backup. | ads-not-reporting | none | off.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:434` |
| StatCard | Plays | total-plays | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:440` |
| StatCard | Clicks | total-clicks | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:441` |
| DataTable | not explicit | stats-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:443` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:444` |
| Col | Period | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:445` |
| Col | Ad | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:446` |
| Col | Machine | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:447` |
| Col | Machine Name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:448` |
| Col | Plays | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:449` |
| Col | Clicks | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:450` |
| Col | Scheduled | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:451` |
| h2 | Ad statistics by machine | none | none | stats && stats.machines.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:480` |
| DataTable | not explicit | ads-machines | none | stats && stats.machines.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:481` |
| Head | not explicit | none | none | stats && stats.machines.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:482` |
| Col | Machine | none | none | stats && stats.machines.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:483` |
| Col | Machine Name | none | none | stats && stats.machines.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:484` |
| Col | Ad statistics | none | none | stats && stats.machines.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:485` |
| Col | Settings backed up | none | none | stats && stats.machines.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:486` |
| tr | not explicit | {`ads-machine-${m.sn}`} | none | stats && stats.machines.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:490` |
| p | Plays of the games a machine shows while a drink is being made. A machine&apos;s first report only starts the counting, so its earlier plays are not here. Figures lag by about a minute. | games-note | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:522` |
| StatCard | Shown | total-shown | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:526` |
| StatCard | Touched | total-touched | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:527` |
| StatCard | Hidden | total-hidden | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:528` |
| StatCard | Average open | total-avg | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:529` |
| DataTable | not explicit | stats-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:531` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:532` |
| Col | Period | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:533` |
| Col | Game | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:534` |
| Col | Machine | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:535` |
| Col | Machine Name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:536` |
| Col | Shown | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:537` |
| Col | Touched | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:538` |
| Col | Hidden | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:539` |
| Col | Avg open | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:540` |
| tr | not explicit | {`game-row-${r.period}-${r.sn}-${r.game}`} | none | !stats \|\| stats.rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:547` |
| h2 | By game, all machines | none | none | stats && byGame.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:570` |
| DataTable | not explicit | games-by-game | none | stats && byGame.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:571` |
| Head | not explicit | none | none | stats && byGame.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:572` |
| Col | Game | none | none | stats && byGame.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:573` |
| Col | Shown | none | none | stats && byGame.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:574` |
| Col | Touch rate | none | none | stats && byGame.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:575` |
| Col | Hide rate | none | none | stats && byGame.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:576` |
| Col | Avg open | none | none | stats && byGame.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:577` |
| tr | not explicit | {`game-total-${g.game}`} | none | stats && byGame.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:581` |
| h2 | When games are played | none | none | stats && stats.byHour.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:596` |
| DataTable | not explicit | games-by-hour | none | stats && stats.byHour.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:598` |
| Head | not explicit | none | none | stats && stats.byHour.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:599` |
| Col | Hour | none | none | stats && stats.byHour.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:600` |
| Col | Game | none | none | stats && stats.byHour.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:601` |
| Col | Shown | none | none | stats && stats.byHour.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:602` |
| Col | Touched | none | none | stats && stats.byHour.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:603` |
| Col | Hidden | none | none | stats && stats.byHour.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:604` |
| tr | not explicit | {`game-hour-${h.hour}-${h.game}`} | none | stats && stats.byHour.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:608` |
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
| p | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/WarningPanel.tsx:3` |
| Pill | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:20` |
| SelectFilter | Franchise | filter-franchise | onChange={onFranchise} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:102` |
| SelectFilter | Partner | filter-partner | onChange={onPartner} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:109` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| fetchAdStats | GET | /stats/ads${queryString(filters)} | `client/src/pages/admin/AdminMachineStatistics.tsx:121` | `client/src/lib/adminMachineApi.ts:264` |
| fetchOrderStats | GET | /stats/orders${queryString(filters)} | `client/src/pages/admin/AdminMachineStatistics.tsx:110` | `client/src/lib/adminMachineApi.ts:260` |
| fetchSalesStats | GET | /stats/sales${queryString(filters)} | `client/src/pages/admin/AdminMachineStatistics.tsx:114` | `client/src/lib/adminMachineApi.ts:262` |
| fetchGameStats | GET | /games${queryString({ period: filters.period, from: filters.from, to: filters.to, machine: filters.machine, game: filters.game, partnerId: filters.partnerId, franchiseId: filters.franchiseId, })} | `client/src/pages/admin/AdminMachineStatistics.tsx:118` | `client/src/lib/adminOpsApi.ts:82` |
| machineOpsConfigured | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/AdminMachineStatistics.tsx:69` | `client/src/lib/adminOpsApi.ts:21` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |
| fetchOwnerChoices | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/ownerBits.tsx:72` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:133` |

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
| Link | {`/admin/partners/${encodeURIComponent(partnerId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:49` |
| Link | {`/admin/franchises/${encodeURIComponent(franchiseId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:58` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): none resolved; inspect expressions above.

### Permission and role checks

| Expression | Evidence |
| --- | --- |
| availableReports = (session: MachineViewer) => REPORTS.filter((r) => r.id !== "games" \|\| (machineOpsConfigured() && (session.role === "admin" \|\| session.role === "partner"))) | `client/src/pages/admin/AdminMachineStatistics.tsx:68` |
| session.role === "admin" | `client/src/pages/admin/AdminMachineStatistics.tsx:69` |
| session.role === "partner" | `client/src/pages/admin/AdminMachineStatistics.tsx:69` |

### Read dependencies

- `client/src/pages/admin/AdminMachineStatistics.tsx`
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
- `client/src/pages/admin/machines/orderLabels.ts`
- `client/src/pages/admin/machines/csv.ts`
- `client/src/pages/admin/machines/statsRules.ts`
- `client/src/pages/admin/machines/WarningPanel.tsx`
- `client/src/pages/admin/machines/ownerBits.tsx`
- `client/src/pages/admin/machines/ownerRules.ts`
<!-- /dashboard-workflow-audit:generated -->
