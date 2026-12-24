# Reports

## Reviewed purpose and routes

Totals of completed orders, drinks made, ad plays/clicks and game interactions by day/month/year (IST). Admin `/admin/statistics`; other consoles append `/statistics` ([roles](../roles.md)). Gate `stats.view`. Games also needs operations configured and admin or partner role (`AdminMachineStatistics.tsx:70-71`).

## Reviewed widgets

Source `client/src/pages/admin/AdminMachineStatistics.tsx`. Read only.

| Widget | Test ID | Behaviour |
| --- | --- | --- |
| Report tabs | `tab-orders` "Order totals", `tab-sales` "Sales", `tab-ads` "Ads", `tab-games` "Games" | Switch report immediately using applied filters |
| Group by | `period-day`, `period-month`, `period-year` | Resets the date range and applies (`:227-232`) |
| Quick ranges | `range-7`, `range-30`, `range-90` | Day grouping only; applies immediately |
| Machine | `filter-machine` | "Machine serial"; games "Serial, number or name" |
| Payment / Drink / Ad / Game | `filter-pay` (orders, sales), `filter-goods` (sales), `filter-ad`, `filter-game` | Per report |
| Owners | `filter-franchise`, `filter-partner` | Admin only; `owner-choices-error` with `owner-choices-retry` "Try again" |
| Dates | `filter-from`, `filter-to` | Validated on Search |
| Search / Reset | `machine-filters`, `button-search`, `button-reset` | Apply / clear |
| Export CSV | `button-export-stats` | Disabled with title "Nothing to export yet" (`:271`) |
| Error | `stats-error` | With retry (`:368`) |
| Totals | `total-orders`, `total-amount`, `total-drinks`, `total-plays`, `total-clicks`, `total-shown`, `total-touched`, `total-hidden`, `total-avg` | Per report |
| Tables | `stats-table`, `ads-machines` (`ads-machine-<sn>`), `games-by-game` (`game-total-<g>`), `games-by-hour` | Notes `ads-note`, `ads-not-reporting`, `games-note` |

URL: `report`, `period`, `machine`, `pay`, `drink`, `ad`, `game`, `franchiseId`, `partnerId`, `from`, `to`; defaults are omitted and an invalid range is reset (`:162-216`).

## Data and navigation

`fetchOrderStats`, `fetchSalesStats`, `fetchAdStats` (`GET /stats/orders|sales|ads`) and `fetchGameStats` (`GET /games`). Row links, each needing its permission: machine ([detail](machine-detail.md), `machines.list.view`), `stats-drink-<id>` ([Drinks](drinks.md), `goodsLibrary.view`), `stats-ad-<id>` ([Ads](ads.md), `ads.view`; "Deleted ad" has no record).

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `statistics`; admin /admin/statistics, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): Completed orders, drinks sold, ad plays and game plays, added up by day, month or year. Dates are IST.. Page source: `client/src/pages/admin/AdminMachineStatistics.tsx`. Permission: "stats.view". Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| MachinesHeader | Reports | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:260` |
| span | {!shown \|\| shown.data.rows.length === 0 ? "Nothing to export yet" : undefined} | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:264` |
| Button | Export CSV | button-export-stats | onClick={exportCsv} | disabled={!shown \|\| shown.data.rows.length === 0} | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:265` |
| button | not explicit | {`tab-${entry.id}`} | onClick={() => setReport(entry.id)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:285` |
| button | not explicit | {`period-${p}`} | onClick={() => switchPeriod(p)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:303` |
| FilterBar | not explicit | none | onSearch={() => apply(period, draft)}; onReset={() => { const next = blank(period); setDraft(next); apply(period, next); }} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:319` |
| TextFilter | Machine | filter-machine | onChange={set("machine")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:327` |
| SelectFilter | Payment Method | filter-pay | onChange={set("payMethod")} | (report === "orders" \|\| report === "sales") | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:335` |
| OwnerSelectFilters | not explicit | none | onFranchise={set("franchiseId")}; onPartner={set("partnerId")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:343` |
| TextFilter | Drink | filter-goods | onChange={set("goodsName")} | report === "sales" | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:350` |
| TextFilter | Program | filter-ad | onChange={set("ad")} | report === "ads" | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:351` |
| TextFilter | Game | filter-game | onChange={set("game")} | report === "games" | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:352` |
| TextFilter | From | filter-from | onChange={set("from")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:354` |
| TextFilter | To | filter-to | onChange={set("to")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:355` |
| Button | Last days | {`range-${days}`} | onClick={() => quickRange(days)} | period === "day" | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:359` |
| ProblemPanel | not explicit | stats-error | onRetry={() => setAttempt((n) => n + 1)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:368` |
| StatCard | Completed orders | total-orders | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:388` |
| StatCard | Amount | total-amount | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:389` |
| DataTable | not explicit | stats-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:391` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:392` |
| Col | Period | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:393` |
| Col | Machine | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:394` |
| Col | Machine Name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:395` |
| Col | Completed orders | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:396` |
| Col | Amount | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:397` |
| StatCard | Drinks made | total-drinks | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:427` |
| StatCard | Amount | total-amount | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:428` |
| DataTable | not explicit | stats-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:430` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:431` |
| Col | Period | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:432` |
| Col | Drink | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:433` |
| Col | Machine | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:434` |
| Col | Machine Name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:435` |
| Col | Drinks made | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:436` |
| Col | Amount | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:437` |
| GatedLink | not explicit | {`stats-drink-${r.goodsId}`} | none | !stats \|\| stats.rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:447` |
| p | Machines send plays and clicks only when ad statistics is turned on in their settings. A machine with it off shows as Not reporting. | ads-note | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:474` |
| WarningPanel | Not reporting: . Ad statistics is off in their latest settings backup. | ads-not-reporting | none | off.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:479` |
| StatCard | Plays | total-plays | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:485` |
| StatCard | Clicks | total-clicks | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:486` |
| DataTable | not explicit | stats-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:488` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:489` |
| Col | Period | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:490` |
| Col | Ad | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:491` |
| Col | Machine | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:492` |
| Col | Machine Name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:493` |
| Col | Plays | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:494` |
| Col | Clicks | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:495` |
| Col | Scheduled | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:496` |
| GatedLink | not explicit | {`stats-ad-${r.adId}`} | none | r.adName (true branch); !stats \|\| stats.rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:507` |
| h2 | Ad statistics by machine | none | none | stats && stats.machines.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:533` |
| DataTable | not explicit | ads-machines | none | stats && stats.machines.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:534` |
| Head | not explicit | none | none | stats && stats.machines.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:535` |
| Col | Machine | none | none | stats && stats.machines.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:536` |
| Col | Machine Name | none | none | stats && stats.machines.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:537` |
| Col | Ad statistics | none | none | stats && stats.machines.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:538` |
| Col | Settings backed up | none | none | stats && stats.machines.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:539` |
| tr | not explicit | {`ads-machine-${m.sn}`} | none | stats && stats.machines.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:543` |
| p | Plays of the games a machine shows while a drink is being made. A machine&apos;s first report only starts the counting, so its earlier plays are not here. Figures lag by about a minute. | games-note | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:575` |
| StatCard | Shown | total-shown | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:579` |
| StatCard | Touched | total-touched | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:580` |
| StatCard | Hidden | total-hidden | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:581` |
| StatCard | Average open | total-avg | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:582` |
| DataTable | not explicit | stats-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:584` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:585` |
| Col | Period | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:586` |
| Col | Game | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:587` |
| Col | Machine | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:588` |
| Col | Machine Name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:589` |
| Col | Shown | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:590` |
| Col | Touched | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:591` |
| Col | Hidden | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:592` |
| Col | Avg open | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:593` |
| tr | not explicit | {`game-row-${r.period}-${r.sn}-${r.game}`} | none | !stats \|\| stats.rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:600` |
| h2 | By game, all machines | none | none | stats && byGame.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:625` |
| DataTable | not explicit | games-by-game | none | stats && byGame.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:626` |
| Head | not explicit | none | none | stats && byGame.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:627` |
| Col | Game | none | none | stats && byGame.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:628` |
| Col | Shown | none | none | stats && byGame.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:629` |
| Col | Touch rate | none | none | stats && byGame.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:630` |
| Col | Hide rate | none | none | stats && byGame.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:631` |
| Col | Avg open | none | none | stats && byGame.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:632` |
| tr | not explicit | {`game-total-${g.game}`} | none | stats && byGame.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:636` |
| h2 | When games are played | none | none | stats && stats.byHour.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:651` |
| DataTable | not explicit | games-by-hour | none | stats && stats.byHour.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:653` |
| Head | not explicit | none | none | stats && stats.byHour.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:654` |
| Col | Hour | none | none | stats && stats.byHour.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:655` |
| Col | Game | none | none | stats && stats.byHour.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:656` |
| Col | Shown | none | none | stats && stats.byHour.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:657` |
| Col | Touched | none | none | stats && stats.byHour.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:658` |
| Col | Hidden | none | none | stats && stats.byHour.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:659` |
| tr | not explicit | {`game-hour-${h.hour}-${h.game}`} | none | stats && stats.byHour.length > 0 | root JSX | `client/src/pages/admin/AdminMachineStatistics.tsx:663` |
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
| p | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/WarningPanel.tsx:3` |
| Pill | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:20` |
| SelectFilter | Franchise | filter-franchise | onChange={onFranchise} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:113` |
| SelectFilter | Partner | filter-partner | onChange={onPartner} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:120` |
| p | Couldn&apos;t load franchises and partners. | owner-choices-error | none | choices?.error | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:128` |
| button | Try again | owner-choices-retry | onClick={choices.retry} | choices?.error | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:130` |
| ConsoleLink | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/entityLinks.tsx:24` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| fetchAdStats | GET | /stats/ads${queryString(filters)} | `client/src/pages/admin/AdminMachineStatistics.tsx:137` | `client/src/lib/adminMachineApi.ts:264` |
| fetchOrderStats | GET | /stats/orders${queryString(filters)} | `client/src/pages/admin/AdminMachineStatistics.tsx:126` | `client/src/lib/adminMachineApi.ts:260` |
| fetchSalesStats | GET | /stats/sales${queryString(filters)} | `client/src/pages/admin/AdminMachineStatistics.tsx:130` | `client/src/lib/adminMachineApi.ts:262` |
| fetchGameStats | GET | /games${queryString({ period: filters.period, from: filters.from, to: filters.to, machine: filters.machine, game: filters.game, partnerId: filters.partnerId, franchiseId: filters.franchiseId, })} | `client/src/pages/admin/AdminMachineStatistics.tsx:134` | `client/src/lib/adminOpsApi.ts:82` |
| machineOpsConfigured | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/AdminMachineStatistics.tsx:71` | `client/src/lib/adminOpsApi.ts:21` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |
| fetchOwnerChoices | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/ownerBits.tsx:75` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:133` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| GatedLink | {machinePath(r.sn)} | `client/src/pages/admin/AdminMachineStatistics.tsx:407` |
| GatedLink | {`/goods/${encodeURIComponent(r.goodsId)}`} | `client/src/pages/admin/AdminMachineStatistics.tsx:447` |
| GatedLink | {machinePath(r.sn)} | `client/src/pages/admin/AdminMachineStatistics.tsx:453` |
| GatedLink | {`/ads/${encodeURIComponent(r.adId)}`} | `client/src/pages/admin/AdminMachineStatistics.tsx:507` |
| GatedLink | {machinePath(r.sn)} | `client/src/pages/admin/AdminMachineStatistics.tsx:516` |
| GatedLink | {machinePath(r.sn)} | `client/src/pages/admin/AdminMachineStatistics.tsx:604` |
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
| Link | {`/admin/partners/${encodeURIComponent(partnerId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:49` |
| Link | {`/admin/franchises/${encodeURIComponent(franchiseId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:58` |
| ConsoleLink | {href} | `client/src/pages/admin/machines/entityLinks.tsx:24` |
| GatedLink | {machinePath(sn)} | `client/src/pages/admin/machines/entityLinks.tsx:38` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): [ads](ads.md), [ad-detail](ad-detail.md), [drinks](drinks.md), [drink-edit](drink-edit.md).

### Permission and role checks

| Expression | Evidence |
| --- | --- |
| availableReports = (session: MachineViewer) => REPORTS.filter((r) => r.id !== "games" \|\| (machineOpsConfigured() && (session.role === "admin" \|\| session.role === "partner"))) | `client/src/pages/admin/AdminMachineStatistics.tsx:70` |
| session.role === "admin" | `client/src/pages/admin/AdminMachineStatistics.tsx:71` |
| session.role === "partner" | `client/src/pages/admin/AdminMachineStatistics.tsx:71` |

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
- `client/src/pages/admin/pageState.ts`
- `client/src/pages/admin/machines/orderLabels.ts`
- `client/src/pages/admin/machines/csv.ts`
- `client/src/pages/admin/machines/statsRules.ts`
- `client/src/pages/admin/machines/WarningPanel.tsx`
- `client/src/pages/admin/machines/ownerBits.tsx`
- `client/src/pages/admin/machines/ownerRules.ts`
- `client/src/pages/admin/machines/entityLinks.tsx`
- `client/src/pages/admin/machines/urlParams.ts`
<!-- /dashboard-workflow-audit:generated -->
