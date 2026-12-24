# Customer feedback

## Reviewed behavior

Route: admin `/admin/feedback`; other consoles append `/feedback`. Title "Customer feedback". Gate `feedback.view`; editing needs `feedback.edit` (`AdminMachineFeedback.tsx:343`). URL holds `type`, `sn`, `state`; the default state is New (`all` for All), and a link carrying `type` or `sn` shows all states (`:77-79`).

Evidence paths are relative to `client/src/pages/admin/`.

| Widget/action | Test ID | Behavior/condition | Evidence |
| --- | --- | --- | --- |
| Type chips | `chip-type-all`, `chip-type-query`, `chip-type-review`, `chip-type-complaint` | | `AdminMachineFeedback.tsx:156` |
| Filters | `filter-state`, `filter-sn` ("Machine (SN)"), `button-search`, `button-reset` | Reset returns to New | `AdminMachineFeedback.tsx:189` |
| Table | `feedback-table`, `row-feedback-<id>`, `type-<id>`, `what-<id>`, `open-<id>`, `state-<id>`, `button-load-more` | Click a row to open it | `AdminMachineFeedback.tsx:194` |
| Links | `machine-<id>`, `contact-email-<id>`, `contact-phone-<id>`, `order-<id>` | Machine link needs `machines.list.view`; a linked order is a link only with `orders.view`; unlinked shows "Not found" | `AdminMachineFeedback.tsx:223`, `:320` |
| Dialog | `feedback-dialog`, `feedback-email`, `feedback-phone`, `feedback-order`, `feedback-message`, `feedback-updated`, `feedback-load-error` (retry) | Loads the item on open | `AdminMachineFeedback.tsx:400` |
| Save | `#feedback-state`, `input-feedback-note`, `button-save-feedback`, `feedback-save-error` | Enabled once loaded and changed. Closing with unsaved changes asks to discard | `AdminMachineFeedback.tsx:374`, `:412` |
| Error | `feedback-error` | With retry | `AdminMachineFeedback.tsx:148` |

API: `GET /feedback`, `GET /feedback/:id`, `PATCH /feedback/:id` (`client/src/lib/adminMachineApi.ts:285-290`).

Related: [Machine detail](machine-detail.md), [Machine order](machine-order.md).

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `feedback`; admin /admin/feedback, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): Messages customers send from a machine's Contact us button, newest first. Times are IST.. Page source: `client/src/pages/admin/AdminMachineFeedback.tsx`. Permission: "feedback.view". Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| MachinesHeader | Customer feedback | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:145` |
| ProblemPanel | not explicit | feedback-error | onRetry={failedFrom ? () => void page(failedFrom.from) : undefined} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:149` |
| Chip | All | chip-type-all | onClick={() => setFilters((f) => ({ ...f, type: undefined }))} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:152` |
| Chip | {TYPE_LABEL[type]} | {`chip-type-${type}`} | onClick={() => setFilters((f) => ({ ...f, type }))} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:160` |
| FilterBar | not explicit | none | onSearch={() => setFilters((f) => ({ ...f, state: (stateDraft \|\| undefined) as FeedbackState \| undefined, sn: snDraft.trim() \|\| undefined, })) }; onReset={() => { setStateDraft("new"); setSnDraft(""); setFilters({ state: "new" }); }} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:171` |
| SelectFilter | State | filter-state | onChange={setStateDraft} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:185` |
| TextFilter | Machine (SN) | filter-sn | onChange={setSnDraft} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:192` |
| DataTable | not explicit | feedback-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:195` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:196` |
| Col | Received | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:197` |
| Col | Machine | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:198` |
| Col | Type | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:199` |
| Col | What | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:200` |
| Col | Message | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:201` |
| Col | Contact | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:202` |
| Col | Order | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:203` |
| Col | State | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:204` |
| tr | not explicit | {`row-feedback-${item.id}`} | onClick={() => setOpen(item)} | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:211` |
| ConsoleLink | not explicit | {`machine-${item.id}`} | onClick={(event) => event.stopPropagation()} | canOpenMachines (true branch); rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:220` |
| Pill | not explicit | {`type-${item.id}`} | none | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:234` |
| span | not explicit | {`what-${item.id}`} | none | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:239` |
| button | not explicit | {`open-${item.id}`} | onClick={(event) => { event.stopPropagation(); setOpen(item); }} | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:244` |
| Pill | not explicit | {`state-${item.id}`} | none | rows.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:263` |
| LoadMore | not explicit | none | onClick={() => page(cursor)} | cursor | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:272` |
| FeedbackDialog | not explicit | none | onClose={() => setOpen(null)}; onChanged={changed} | open | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:274` |
| Mail | Email given | {`contact-email-${item.id}`} | none | item.email | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:307` |
| Phone | Phone given | {`contact-phone-${item.id}`} | none | item.phone | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:308` |
| span | not explicit | {`order-${item.id}`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:316` |
| ConsoleLink | not explicit | {`order-${item.id}`} | onClick={(event) => event.stopPropagation()} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:319` |
| span | {ORDER_NOT_FOUND_HINT} | {`order-${item.id}`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:330` |
| MachineDialog | {`${TYPE_LABEL[current.type]} from ${current.shopName \|\| current.sn}`} | feedback-dialog | onClose={close} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:397` |
| Button | Close | none | onClick={close} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:406` |
| Button | not explicit | button-save-feedback | onClick={() => void save()} | canEdit; disabled={busy \|\| !loaded \|\| !changed} | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:410` |
| ProblemPanel | not explicit | feedback-load-error | onRetry={() => setAttempt((n) => n + 1)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:424` |
| ProblemPanel | not explicit | feedback-save-error | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:425` |
| Detail | Type | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:427` |
| Detail | Drink | none | none | current.type === "review" | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:431` |
| Detail | Reason | none | none | current.type === "complaint" | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:440` |
| Detail | Email | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:441` |
| a | not explicit | feedback-email | none | current.email (true branch) | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:443` |
| Detail | Phone | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:450` |
| a | not explicit | feedback-phone | none | current.phone (true branch) | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:452` |
| Detail | Order | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:459` |
| GatedLink | not explicit | feedback-order | none | current.orderLinked (true branch); current.orderId (true branch) | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:463` |
| span | not explicit | feedback-order | none | current.orderLinked (false branch); current.orderId (true branch) | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:468` |
| p | not explicit | feedback-message | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:481` |
| fieldset | not explicit | none | none | disabled={!canEdit \|\| !loaded} | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:489` |
| FormRow | State | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:490` |
| NativeSelect | not explicit | none | onChange={(v) => setState(v as FeedbackState)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:491` |
| FormRow | Note | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:498` |
| Textarea | not explicit | input-feedback-note | onChange={(event) => setNote(event.target.value)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:499` |
| p | Last changed IST . | feedback-updated | none | current.updatedAt | root JSX | `client/src/pages/admin/AdminMachineFeedback.tsx:512` |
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
| ConsoleLink | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/entityLinks.tsx:24` |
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

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| getFeedback | GET | /feedback/${seg(id)} | `client/src/pages/admin/AdminMachineFeedback.tsx:359` | `client/src/lib/adminMachineApi.ts:288` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/AdminMachineFeedback.tsx:114` | `client/src/lib/adminMachineApi.ts:285` |
| updateFeedback | PATCH | /feedback/${seg(id)} | `client/src/pages/admin/AdminMachineFeedback.tsx:384` | `client/src/lib/adminMachineApi.ts:290` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| ConsoleLink | {`/${encodeURIComponent(item.sn)}`} | `client/src/pages/admin/AdminMachineFeedback.tsx:220` |
| ConsoleLink | {`/orders/${encodeURIComponent(item.orderId)}`} | `client/src/pages/admin/AdminMachineFeedback.tsx:319` |
| a | {`mailto:${current.email}`} | `client/src/pages/admin/AdminMachineFeedback.tsx:443` |
| a | {`tel:${current.phone.replace(/[^\d+]/g, "")}`} | `client/src/pages/admin/AdminMachineFeedback.tsx:452` |
| GatedLink | {`/orders/${encodeURIComponent(current.orderId)}`} | `client/src/pages/admin/AdminMachineFeedback.tsx:463` |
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
| ConsoleLink | {href} | `client/src/pages/admin/machines/entityLinks.tsx:24` |
| GatedLink | {machinePath(sn)} | `client/src/pages/admin/machines/entityLinks.tsx:38` |
| ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): [machine-orders](machine-orders.md), [machine-order](machine-order.md).

### Permission and role checks

| Expression | Evidence |
| --- | --- |
| canOpenMachines = session.can.has("machines.list.view") | `client/src/pages/admin/AdminMachineFeedback.tsx:96` |
| session.can.has("machines.list.view") | `client/src/pages/admin/AdminMachineFeedback.tsx:96` |
| useCan() | `client/src/pages/admin/AdminMachineFeedback.tsx:314` |
| can("orders.view") | `client/src/pages/admin/AdminMachineFeedback.tsx:316` |
| useCan() | `client/src/pages/admin/AdminMachineFeedback.tsx:346` |

### Read dependencies

- `client/src/pages/admin/AdminMachineFeedback.tsx`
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
- `client/src/pages/admin/machines/entityLinks.tsx`
- `client/src/pages/admin/pageState.ts`
- `client/src/pages/admin/machines/formBits.tsx`
- `client/src/pages/admin/machines/MachinesUi.tsx`
- `client/src/pages/admin/machines/feedbackLabels.ts`
<!-- /dashboard-workflow-audit:generated -->
