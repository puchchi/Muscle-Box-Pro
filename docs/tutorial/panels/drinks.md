# Drinks

## Reviewed purpose and behavior

Reusable drink library before assignment to machines. Admin `/admin/goods`,
same suffix for the other role consoles. Requires `goodsLibrary.view`.
New/edit/delete/global listing controls require `goodsLibrary.edit`.
Evidence: `client/src/pages/admin/AdminMachineGoods.tsx:60`, `:176`, `:306`.

| Widget | Test ID | Behavior |
| --- | --- | --- |
| New drink link | `button-new-good` | Opens [New drink](drink-new.md) |
| Name / Model / Ingredient set / Listed anywhere / Status filters | `filter-name`, `filter-model`, `filter-set`, `filter-listed`, `filter-status` | Search applies; Reset clears; ingredient-set selector hidden for partners |
| Table | `goods-table`, `row-good-${goodsId}` | Sort, drink/preview, price, model, optional ingredient set, listed count, rating, updated/by, actions |
| Edit/name link | Rendered only with canEdit; row action IDs in appendix | Opens [Drink edit](drink-edit.md); view-only name is plain text |
| More menu: List/Unlist all machines, Delete | `list-all-${goodsId}` and related patterns | Listing dry-run then confirmation; not chosen-machine assignment |
| Paging | Shared `pager-*` | Server paging normally; set selection reads all then slices |
| Error/success | `goods-error`, `goods-notice` | Main load and write outcomes |

`fetchGoods`, `fetchAllGoods`, `fetchModels`, `setGoodListing`, `deleteGood`
call machineAdmin APIs (`client/src/lib/adminMachineApi.ts:213`).
Partner material-set scoping filters a fetched page locally; see [F2](../findings.md).
Global library price differs from machine price override.

Related: [Machine detail](machine-detail.md), [Ingredients](materials.md),
[Reports](reports.md), [New drink](drink-new.md), [Drink edit](drink-edit.md).

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `goods`; admin /admin/goods, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): Every drink and its recipe, before it is put on machines.. Page source: `client/src/pages/admin/AdminMachineGoods.tsx`. Permission: "goodsLibrary.view". Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| MachinesHeader | Drinks | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:181` |
| Button | not explicit | button-new-good | none | canEdit | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:186` |
| ProblemPanel | not explicit | goods-error | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:196` |
| SuccessPanel | not explicit | goods-notice | none | notice | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:199` |
| FilterBar | not explicit | none | onSearch={() => { setFilters({ name: name.trim() \|\| undefined, modelId: modelId \|\| undefined, listed: (listed \|\| undefined) as Filters["listed"], comingSoon: (status \|\| undefined) as Filters["comingSoon"], setId: setPick \|\| undefined, }); setPage(1); }}; onReset={() => { setName(""); setModelId(""); setListed(""); setStatus(""); setSetPick(""); setFilters({}); setPage(1); }} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:203` |
| TextFilter | Name | filter-name | onChange={setName} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:224` |
| SelectFilter | Model | filter-model | onChange={setModelId} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:225` |
| SelectFilter | Ingredient set | filter-set | onChange={setSetPick} | showSetFilter && setOptions.length > 1 | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:233` |
| SelectFilter | Listed anywhere | filter-listed | onChange={setListed} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:241` |
| SelectFilter | Status | filter-status | onChange={setStatus} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:252` |
| DataTable | not explicit | goods-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:265` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:266` |
| Col | Sort | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:267` |
| Col | Drink | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:268` |
| Col | Price | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:269` |
| Col | Model | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:270` |
| Col | Ingredient set | none | none | showSet | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:271` |
| Col | Listed on | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:272` |
| Col | Rating | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:273` |
| Col | Updated | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:274` |
| Col | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:275` |
| tr | not explicit | {`row-good-${good.goodsId}`} | none | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:287` |
| span | {`${good.media.length} more pictures and videos`} | {`gallery-count-${good.goodsId}`} | none | good.media.length > 0; rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:294` |
| ComingSoonPill | not explicit | {`coming-soon-${good.goodsId}`} | none | good.comingSoon; rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:313` |
| span | not explicit | {`set-${good.goodsId}`} | none | showSet; rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:323` |
| span | not explicit | {`listed-count-${good.goodsId}`} | none | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:327` |
| RatingLink | not explicit | {`rating-${good.goodsId}`} | none | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:331` |
| ConsoleLink | Edit | {`edit-${good.goodsId}`} | none | canEdit; rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:340` |
| RowMenu | not explicit | none | onList={() => askListing(good, true)}; onUnlist={() => askListing(good, false)}; onDelete={() => { setNotice(null); if (good.machinesListed > 0) setProblem({ message: listedMessage(good), issues: [] }); else setPending({ kind: "delete", good }); }} | canEdit; rows.length === 0 (false branch); disabled={busy} | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:347` |
| Pager | not explicit | none | onPage={setPage}; onPageSize={(size) => { setPageSize(size); setPage(1); }} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:368` |
| ConfirmDialog | not explicit | goods-confirm | onClose={() => setPending(null)}; onConfirm={confirm} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:379` |
| DropdownMenuTrigger | {`More actions for ${good.name}`} | {`more-${good.goodsId}`} | none | disabled={disabled} | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:446` |
| DropdownMenuItem | List on all machines | {`list-all-${good.goodsId}`} | onSelect={onList} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:456` |
| DropdownMenuItem | Unlist from all machines | {`unlist-all-${good.goodsId}`} | onSelect={onUnlist} | disabled={good.machinesListed === 0} | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:459` |
| DropdownMenuItem | Delete | {`delete-${good.goodsId}`} | onSelect={onDelete} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoods.tsx:468` |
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
| span | — | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/RatingLink.tsx:7` |
| ConsoleLink | {`Rated ${avg} out of 5 from ${rating.count} ${rating.count === 1 ? "review" : "reviews"}. Open reviews.`} | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/RatingLink.tsx:15` |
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

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| deleteGood | DELETE | /goods/${seg(goodsId)} | `client/src/pages/admin/AdminMachineGoods.tsx:166` | `client/src/lib/adminMachineApi.ts:234` |
| fetchAllGoods | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/AdminMachineGoods.tsx:90` | `client/src/lib/adminMachineApi.ts:387` |
| fetchGoods | GET | /goods${queryString({ ...filters, page, pageSize })} | `client/src/pages/admin/AdminMachineGoods.tsx:107` | `client/src/lib/adminMachineApi.ts:221` |
| fetchModels | GET | /models | `client/src/pages/admin/AdminMachineGoods.tsx:83` | `client/src/lib/adminMachineApi.ts:184` |
| setGoodListing | PUT | /goods/${seg(goodsId)}/listing | `client/src/pages/admin/AdminMachineGoods.tsx:136` | `client/src/lib/adminMachineApi.ts:239` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| ConsoleLink | /goods/new | `client/src/pages/admin/AdminMachineGoods.tsx:187` |
| ConsoleLink | {editHref} | `client/src/pages/admin/AdminMachineGoods.tsx:307` |
| ConsoleLink | {editHref} | `client/src/pages/admin/AdminMachineGoods.tsx:340` |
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
| ConsoleLink | {`/feedback?${query}`} | `client/src/pages/admin/machines/RatingLink.tsx:15` |
| ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): [machine-new](machine-new.md), [drink-new](drink-new.md), [drink-edit](drink-edit.md).

### Permission and role checks

| Expression | Evidence |
| --- | --- |
| canEdit = session.can.has("goodsLibrary.edit") | `client/src/pages/admin/AdminMachineGoods.tsx:60` |
| session.can.has("goodsLibrary.edit") | `client/src/pages/admin/AdminMachineGoods.tsx:60` |
| scopeSet = session.role === "partner" ? session.materialSetId : undefined | `client/src/pages/admin/AdminMachineGoods.tsx:61` |
| session.role === "partner" | `client/src/pages/admin/AdminMachineGoods.tsx:61` |
| showSetFilter = session.role !== "partner" | `client/src/pages/admin/AdminMachineGoods.tsx:62` |
| session.role !== "partner" | `client/src/pages/admin/AdminMachineGoods.tsx:62` |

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
- `client/src/pages/admin/machines/ComingSoonField.tsx`
- `client/src/pages/admin/AdminUi.tsx`
- `client/src/pages/admin/machines/RatingLink.tsx`
- `client/src/pages/admin/machines/calibration.ts`
- `client/src/pages/admin/machines/MachinesUi.tsx`
<!-- /dashboard-workflow-audit:generated -->
