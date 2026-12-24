# Drinks

## Reviewed behavior

Route: admin `/admin/goods`; other consoles append `/goods`. The reusable drink library. Gate `goodsLibrary.view`; New, Edit and the More menu need `goodsLibrary.edit` (`AdminMachineGoods.tsx:61`). URL holds `name`, `model`, `listed`, `status`, `set`, `page`; page size is not held (`:69-77`).

Evidence paths are relative to `client/src/pages/admin/`.

| Widget/action | Test ID | Behavior/condition | Evidence |
| --- | --- | --- | --- |
| New drink | `button-new-good` | Opens [New drink](drink-new.md) | `AdminMachineGoods.tsx:222` |
| Filters | `filter-name`, `filter-model`, `filter-set`, `filter-listed`, `filter-status`, `button-search`, `button-reset` | Status: All / On sale / Coming soon. Ingredient set is hidden for partners and when there is only one option | `AdminMachineGoods.tsx:271` |
| Table | `goods-table`, `row-good-<goodsId>`, `gallery-count-<goodsId>`, `coming-soon-<goodsId>`, `set-<goodsId>`, `listed-count-<goodsId>`, `rating-<goodsId>` | Sort, Drink, Price, Model, Ingredient set (if any), Listed on, Rating, Updated. The drink name always links to [Drink edit](drink-edit.md), also for view-only users | `AdminMachineGoods.tsx:312` |
| Edit / More | `edit-<goodsId>`, `more-<goodsId>` | `goodsLibrary.edit` only | `AdminMachineGoods.tsx:386`, `:496` |
| List on / Unlist from all machines | `list-all-<goodsId>`, `unlist-all-<goodsId>`, `goods-confirm` | A dry run counts machines, then a confirm; Unlist is disabled when on none | `AdminMachineGoods.tsx:502`, `:431` |
| Delete | `delete-<goodsId>`, `goods-confirm` | Refused with an error while listed ("Unlist it first."); otherwise "Delete <name>?" | `AdminMachineGoods.tsx:517`, `:431` |
| Errors, notices | `goods-error`, `goods-lookup-error`, `goods-notice` | Both errors have retry | `AdminMachineGoods.tsx:232` |
| Paging | `pager-*` | Server paging | `AdminMachineGoods.tsx` |

API: `GET /goods` (ingredient set filtered by the server), `PUT /goods/:id/listing` `{listed, dryRun}`, `DELETE /goods/:id` (`client/src/lib/adminMachineApi.ts`). If the backend does not report `filteredBySet` (older backend), the page loads all drinks and filters locally (see [F2](../findings.md)). Library price differs from a machine's price override.

Related: [New drink](drink-new.md), [Drink edit](drink-edit.md), [Machine detail](machine-detail.md), [Ingredients](materials.md), [Reports](reports.md).

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `goods`; admin /admin/goods, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): Every drink and its recipe, before it is put on machines.. Page source: `client/src/pages/admin/AdminMachineGoods.tsx`. Permission: "goodsLibrary.view". Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| MachinesHeader | Drinks | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:223` |
| Button | not explicit | button-new-good | none | canEdit | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:228` |
| ProblemPanel | not explicit | goods-error | onRetry={() => void load()} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:238` |
| ProblemPanel | not explicit | goods-lookup-error | onRetry={() => void loadLookups()} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:239` |
| SuccessPanel | not explicit | goods-notice | none | notice | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:246` |
| FilterBar | not explicit | none | onSearch={() => { clearRows(); setNameQuery(name.trim()); setModelQuery(modelId); setListedQuery(listed); setStatusQuery(status); setSetQuery(setPick); setPage(1); setSearchCount((n) => n + 1); }}; onReset={() => { setName(""); setModelId(""); setListed(""); setStatus(""); setSetPick(""); clearRows(); setNameQuery(""); setModelQuery(""); setListedQuery(""); setStatusQuery(""); setSetQuery(""); setPage(1); setSearchCount((n) => n + 1); }} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:250` |
| TextFilter | Name | filter-name | onChange={setName} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:277` |
| SelectFilter | Model | filter-model | onChange={setModelId} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:278` |
| SelectFilter | Ingredient set | filter-set | onChange={setSetPick} | showSetFilter && setOptions.length > 1 | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:286` |
| SelectFilter | Listed anywhere | filter-listed | onChange={setListed} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:294` |
| SelectFilter | Status | filter-status | onChange={setStatus} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:305` |
| DataTable | not explicit | goods-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:318` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:319` |
| Col | Sort | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:320` |
| Col | Drink | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:321` |
| Col | Price | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:322` |
| Col | Model | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:323` |
| Col | Ingredient set | none | none | showSet | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:324` |
| Col | Listed on | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:325` |
| Col | Rating | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:326` |
| Col | Updated | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:327` |
| Col | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:328` |
| tr | not explicit | {`row-good-${good.goodsId}`} | none | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:340` |
| span | {`${good.media.length} more pictures and videos`} | {`gallery-count-${good.goodsId}`} | none | good.media.length > 0; rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:347` |
| ComingSoonPill | not explicit | {`coming-soon-${good.goodsId}`} | none | good.comingSoon; rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:362` |
| span | not explicit | {`set-${good.goodsId}`} | none | showSet; rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:372` |
| span | not explicit | {`listed-count-${good.goodsId}`} | none | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:376` |
| RatingLink | not explicit | {`rating-${good.goodsId}`} | none | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:380` |
| ConsoleLink | Edit | {`edit-${good.goodsId}`} | none | canEdit; rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:389` |
| RowMenu | not explicit | none | onList={() => askListing(good, true)}; onUnlist={() => askListing(good, false)}; onDelete={() => { setNotice(null); if (good.machinesListed > 0) setProblem({ message: listedMessage(good), issues: [] }); else setPending({ kind: "delete", good }); }} | canEdit; rows.length === 0 (false branch); disabled={busy} | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:396` |
| Pager | not explicit | none | onPage={(next) => { clearRows(); setPage(next); }}; onPageSize={(size) => { setPageSize(size); setPage(1); }} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:417` |
| ConfirmDialog | not explicit | goods-confirm | onClose={() => setPending(null)}; onConfirm={confirm} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:431` |
| DropdownMenuTrigger | {`More actions for ${good.name}`} | {`more-${good.goodsId}`} | none | disabled={disabled} | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:498` |
| DropdownMenuItem | List on all machines | {`list-all-${good.goodsId}`} | onSelect={onList} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:508` |
| DropdownMenuItem | Unlist from all machines | {`unlist-all-${good.goodsId}`} | onSelect={onUnlist} | disabled={good.machinesListed === 0} | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:511` |
| DropdownMenuItem | Delete | {`delete-${good.goodsId}`} | onSelect={onDelete} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:520` |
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
| div | not explicit | field-coming-soon | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ComingSoonField.tsx:6` |
| Switch | not explicit | switch-coming-soon | onCheckedChange={onChange} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ComingSoonField.tsx:11` |
| Pill | Coming soon | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ComingSoonField.tsx:21` |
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
| span | — | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/RatingLink.tsx:7` |
| ConsoleLink | {`Rated ${avg} out of 5 from ${rating.count} ${rating.count === 1 ? "review" : "reviews"}. Open reviews.`} | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/RatingLink.tsx:15` |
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

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| deleteGood | DELETE | /goods/${seg(goodsId)} | `client/src/pages/admin/AdminMachineGoods.tsx:208` | `client/src/lib/adminMachineApi.ts:234` |
| fetchAllGoods | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/AdminMachineGoods.tsx:104` | `client/src/lib/adminMachineApi.ts:387` |
| fetchGoods | GET | /goods${queryString({ ...filters, page, pageSize })} | `client/src/pages/admin/AdminMachineGoods.tsx:133` | `client/src/lib/adminMachineApi.ts:221` |
| fetchModels | GET | /models | `client/src/pages/admin/AdminMachineGoods.tsx:104` | `client/src/lib/adminMachineApi.ts:184` |
| setGoodListing | PUT | /goods/${seg(goodsId)}/listing | `client/src/pages/admin/AdminMachineGoods.tsx:178` | `client/src/lib/adminMachineApi.ts:239` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| ConsoleLink | /goods/new | `client/src/pages/admin/AdminMachineGoods.tsx:229` |
| ConsoleLink | {editHref} | `client/src/pages/admin/AdminMachineGoods.tsx:359` |
| ConsoleLink | {editHref} | `client/src/pages/admin/AdminMachineGoods.tsx:389` |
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
| ConsoleLink | {`/feedback?${query}`} | `client/src/pages/admin/machines/RatingLink.tsx:15` |
| ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): [machine-new](machine-new.md), [drink-new](drink-new.md), [drink-edit](drink-edit.md).

### Permission and role checks

| Expression | Evidence |
| --- | --- |
| canEdit = session.can.has("goodsLibrary.edit") | `client/src/pages/admin/AdminMachineGoods.tsx:62` |
| session.can.has("goodsLibrary.edit") | `client/src/pages/admin/AdminMachineGoods.tsx:62` |
| scopeSet = session.role === "partner" ? session.materialSetId : undefined | `client/src/pages/admin/AdminMachineGoods.tsx:63` |
| session.role === "partner" | `client/src/pages/admin/AdminMachineGoods.tsx:63` |
| showSetFilter = session.role !== "partner" | `client/src/pages/admin/AdminMachineGoods.tsx:64` |
| session.role !== "partner" | `client/src/pages/admin/AdminMachineGoods.tsx:64` |
| load = useCallback(async () => { const current = latest(); setLoading(true); const { setId, ...server } = filters; const narrowedBySet = Boolean(setId) \|\| scopeSet !== undefined; let result: Awaited<ReturnType<typeof fetchGoods>> \| Awaited<ReturnType<typeof fetchAllGoods>> = await fetchGoods(filters, page, pageSize); // A backend that can't filter by set would give short pages and a wrong total, so load everything instead. if (narrowedBySet && result.ok && !result.data.filteredBySet) result = await fetchAllGoods(server); if (!current()) return; setLoading(false); if (!result.ok) { setProblem(problemOf(result)); return; } setProblem(null); const listPage = Array.isArray(result.data) ? null : result.data; const items = listPage ? listPage.items : (result.data as Good[]); if (listPage?.filteredBySet) { setRows(items); setTotal(listPage.total); return; } const inSet = setId ? items.filter((g) => (recipeSetOf(g)?.setId ?? GLOBAL_SET) === setId) : items; const wanted = filters.comingSoon; const byStatus = wanted ? inSet.filter((g) => g.comingSoon === (wanted === "yes")) : inSet; const mine = scopeSet === undefined ? byStatus : byStatus.filter((g) => (recipeSetOf(g)?.setId ?? null) === scopeSet); if (listPage) { setRows(mine); setTotal(listPage.total - (byStatus.length - mine.length)); } else { setRows(mine.slice((page - 1) * pageSize, page * pageSize)); setTotal(mine.length); } }, [filters, page, pageSize, scopeSet, searchCount, latest]) | `client/src/pages/admin/AdminMachineGoods.tsx:128` |

### Read dependencies

- `client/src/pages/admin/AdminMachineGoods.tsx`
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
- `client/src/pages/admin/machines/flash.ts`
- `client/src/pages/admin/machines/ComingSoonField.tsx`
- `client/src/pages/admin/AdminUi.tsx`
- `client/src/pages/admin/machines/RatingLink.tsx`
- `client/src/pages/admin/machines/calibration.ts`
- `client/src/pages/admin/machines/MachinesUi.tsx`
- `client/src/pages/admin/pageState.ts`
<!-- /dashboard-workflow-audit:generated -->
