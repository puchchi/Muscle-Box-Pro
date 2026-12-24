# /admin/franchises

## Reviewed franchises list

`client/src/pages/admin/AdminFranchises.tsx`. URL: `view` (`all`, `review`, `applications`), `q`, `group`, `sort=key:asc|desc`,
`pages`, `application`. Changing view clears the others (`:14`); returning
from a record restores the list.

| Widget | Test ID | Behavior/condition |
| --- | --- | --- |
| Heading / invite | `admin-franchises-heading`, `link-invite-franchise` | "Invite a franchise" (`:215`) |
| Views | `view-all`, `view-review`, `view-applications` | "All franchises", "Review queue", "Enquiries" (`:255`) |
| Counts | `stat-waiting` "With us", `stat-committed` "Signed", `stat-active`, `stat-attention` "Held or declined" | All view with rows only (`:296`) |
| Group chips / search | `chip-all` "Everything", `chip-<groupId>`, `input-filter` | All view only; "Filter by name or email" searches loaded rows only (`:353`) |
| Review note | `admin-franchises-queue-note` | Review queue has no paging, counts, chips or search (`:281`) |
| Table | `row-franchise-<id>`, `link-franchise-<id>`, `status-<id>`, `network-<id>`, `quiet-<id>` | Franchise, Status, Contact, Network, Invited, Last change; name, status, invited, last change sort; quiet after 5 days (`:411`) |
| Paging / states | `button-load-more`, `admin-franchises-empty`, `admin-franchises-no-match`, `admin-franchises-error` | `:486` |

The Enquiries view is the panel described in [Enquiries](admin-leads.md), with the
same search, triage and Invite controls.

APIs: admin franchise list (`queue=review` or cursor) and application functions in
`adminFranchiseApi.ts`, base `/admin/franchises`, `/admin/franchise-applications`.
Related: [Invite franchise](admin-franchises-new.md), [Franchise detail](admin-franchises-franchise-id.md).

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: `/admin/franchises`.

Purpose (source header): inferred from route title "/admin/franchises"; review component body. Page source: `client/src/pages/admin/AdminFranchises.tsx`. Permission: route wrapper and component guard; see evidence. Roles: admin (view-as wrappers require separate review).

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| h1 | Franchises | admin-franchises-heading | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchises.tsx:194` |
| Link | Invite a franchise | link-invite-franchise | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchises.tsx:215` |
| ErrorPanel | not explicit | admin-franchises-error | onRetry={retry} | problem | root JSX | `client/src/pages/admin/AdminFranchises.tsx:224` |
| Chip | All franchises | view-all | onClick={() => switchTo("all")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchises.tsx:237` |
| Chip | Review queue | view-review | onClick={() => switchTo("review")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchises.tsx:244` |
| Chip | Enquiries | view-applications | onClick={() => switchTo("applications")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchises.tsx:257` |
| AdminFranchiseApplications | not explicit | none | onLoaded={setApplicationCount} | view === "applications" (true branch) | root JSX | `client/src/pages/admin/AdminFranchises.tsx:267` |
| Notice | Everything at KYC submitted or under review, oldest first. This is the one read on this page that is complete rather than a page: it comes from an index holding only franchises waiting on us, and it does not page. | admin-franchises-queue-note | none | view === "review" (true branch) | root JSX | `client/src/pages/admin/AdminFranchises.tsx:281` |
| StatCard | With us | stat-waiting | none | rows.length > 0; view === "review" (false branch) | root JSX | `client/src/pages/admin/AdminFranchises.tsx:291` |
| StatCard | Signed | stat-committed | none | rows.length > 0; view === "review" (false branch) | root JSX | `client/src/pages/admin/AdminFranchises.tsx:298` |
| StatCard | Active | stat-active | none | rows.length > 0; view === "review" (false branch) | root JSX | `client/src/pages/admin/AdminFranchises.tsx:304` |
| StatCard | Held or declined | stat-attention | none | rows.length > 0; view === "review" (false branch) | root JSX | `client/src/pages/admin/AdminFranchises.tsx:311` |
| Chip | Everything | chip-all | onClick={() => setGroup("all")} | rows.length > 0; view === "review" (false branch) | root JSX | `client/src/pages/admin/AdminFranchises.tsx:320` |
| Chip | {entry.label} | {`chip-${entry.id}`} | onClick={() => setGroup(group === entry.id ? "all" : entry.id)} | rows.length > 0; view === "review" (false branch) | root JSX | `client/src/pages/admin/AdminFranchises.tsx:330` |
| Input | Filter loaded franchises by name or email | input-filter | onChange={(event) => setFilter(event.target.value)} | rows.length > 0; view === "review" (false branch) | root JSX | `client/src/pages/admin/AdminFranchises.tsx:347` |
| p | not explicit | admin-franchises-empty | none | !isLoading && rows.length === 0 && !problem | root JSX | `client/src/pages/admin/AdminFranchises.tsx:367` |
| table | not explicit | none | none | visible.length > 0 | root JSX | `client/src/pages/admin/AdminFranchises.tsx:376` |
| Th | Franchise | none | onSort={toggleSort} | visible.length > 0 | root JSX | `client/src/pages/admin/AdminFranchises.tsx:379` |
| Th | Status | none | onSort={toggleSort} | visible.length > 0 | root JSX | `client/src/pages/admin/AdminFranchises.tsx:382` |
| Th | Invited | none | onSort={toggleSort} | visible.length > 0 | root JSX | `client/src/pages/admin/AdminFranchises.tsx:390` |
| Th | Last change | none | onSort={toggleSort} | visible.length > 0 | root JSX | `client/src/pages/admin/AdminFranchises.tsx:399` |
| tr | not explicit | {`row-franchise-${row.franchiseId}`} | none | visible.length > 0 | root JSX | `client/src/pages/admin/AdminFranchises.tsx:408` |
| Link | not explicit | {`link-franchise-${row.franchiseId}`} | none | visible.length > 0 | root JSX | `client/src/pages/admin/AdminFranchises.tsx:417` |
| Pill | not explicit | {`status-${row.franchiseId}`} | none | visible.length > 0 | root JSX | `client/src/pages/admin/AdminFranchises.tsx:431` |
| td | not explicit | {`network-${row.franchiseId}`} | none | visible.length > 0 | root JSX | `client/src/pages/admin/AdminFranchises.tsx:445` |
| span | quiet | {`quiet-${row.franchiseId}`} | none | quiet !== null && quiet >= 5; visible.length > 0 | root JSX | `client/src/pages/admin/AdminFranchises.tsx:469` |
| p | Nothing in the loaded matches . | admin-franchises-no-match | none | narrowed && visible.length === 0 && rows.length > 0 | root JSX | `client/src/pages/admin/AdminFranchises.tsx:486` |
| Button | not explicit | button-load-more | onClick={handleLoadMore} | cursor; disabled={isLoadingMore} | root JSX | `client/src/pages/admin/AdminFranchises.tsx:500` |
| div | not explicit | franchise-applications | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:190` |
| Chip | Every enquiry | app-status-all | onClick={() => confirmLeave() && switchTo("all")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:192` |
| Chip | {FRANCHISE_TRIAGE_LABEL[option]} | {`app-status-${option}`} | onClick={() => confirmLeave() && switchTo(option)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:199` |
| Button | Refresh | button-refresh-applications | onClick={() => { void load(status); search.refresh(); }} | disabled={isLoading} | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:207` |
| ErrorPanel | not explicit | applications-error | none | problem | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:225` |
| SuccessPanel | not explicit | applications-saved | none | saved | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:236` |
| Notice | This list has outgrown the slab the route reads, so the oldest enquiries are no longer in it. rows were scanned. Filter by status to see more of one kind, and treat the totals here as a floor rather than a count. | applications-capped | none | page && page.capped | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:242` |
| StatCard | New | stat-applications-new | none | rows.length > 0 | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:252` |
| StatCard | Loaded | stat-applications-loaded | none | rows.length > 0 | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:259` |
| StatCard | Converted | stat-applications-converted | none | rows.length > 0 | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:265` |
| Notice | Reviewing and rejecting are notes to ourselves. Neither sends an email and neither is served to the applicant, so a rejected enquiry has not been declined in writing. | applications-privacy-note | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:275` |
| p | Loading enquiries… | applications-loading | none | isLoading && rows.length === 0 | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:282` |
| p | not explicit | applications-empty | none | !isLoading && rows.length === 0 && !problem | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:288` |
| Notice | Application is not among the enquiries loaded here. | application-not-listed | none | expanded && !isLoading && rows.length > 0 && !rows.some((row) => row.applicationId === expanded) | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:296` |
| Input | Find an enquiry | applications-find | onChange={(event) => setFind(event.target.value)} | (rows.length > 0 \|\| find) | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:303` |
| span | not explicit | applications-find-count | none | needle; (rows.length > 0 \|\| find) | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:313` |
| table | not explicit | none | none | visible.length > 0 | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:324` |
| ApplicationRows | not explicit | none | onDirtyChange={setTriageDirty}; onToggle={() => confirmLeave() && setExpanded(expanded === row.applicationId ? "" : row.applicationId) }; onTriaged={(message) => { setSaved(message); setExpanded(""); void load(status); search.refresh(); }} | visible.length > 0 | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:362` |
| LoadMore | not explicit | none | onClick={() => (search.searched ? void search.loadMore() : void loadMore(more))} | more | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:384` |
| tr | not explicit | {`row-application-${row.applicationId}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:410` |
| button | not explicit | {`toggle-application-${row.applicationId}`} | onClick={onToggle} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:415` |
| Pill | not explicit | {`app-status-${row.applicationId}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:449` |
| Link | Its franchise | {`link-converted-${row.applicationId}`} | none | terminal && row.triage?.franchiseId (true branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:465` |
| Link | Invite | {`link-convert-${row.applicationId}`} | none | canInviteApplication(row.status); terminal && row.triage?.franchiseId (false branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:480` |
| Detail | Wants | none | none | isOpen | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:499` |
| Detail | Mobile | none | none | isOpen | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:501` |
| Detail | Company | none | none | isOpen | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:502` |
| Detail | Background, as written | none | none | isOpen | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:503` |
| Detail | Application id | none | none | isOpen | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:507` |
| Detail | Decided by | none | none | row.triage; isOpen | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:510` |
| blockquote | not explicit | {`triage-note-${row.applicationId}`} | none | terminal && row.triage && row.triage.note.trim() !== ""; isOpen | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:523` |
| p | A franchise was created from this enquiry, so its status cannot change. The franchise record is where everything after this lives. | {`triage-closed-${row.applicationId}`} | none | terminal (true branch); isOpen | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:531` |
| TriageForm | not explicit | none | onTriaged={onTriaged}; onDirtyChange={onDirtyChange} | terminal (false branch); isOpen | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:536` |
| Form | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:608` |
| form | not explicit | none | onSubmit={form.handleSubmit(onSubmit)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:609` |
| ErrorPanel | not explicit | {`triage-error-${row.applicationId}`} | none | serverError | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:611` |
| fieldset | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:614` |
| input | not explicit | {`triage-${option}-${row.applicationId}`} | onChange={() => form.setValue("status", option, { shouldDirty: true, shouldValidate: true })} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:628` |
| AreaField | Note | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:642` |
| Button | not explicit | {`button-triage-${row.applicationId}`} | none | disabled={isSubmitting} | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:660` |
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
| Input | not explicit | {`input-${name}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:58` |
| Input | not explicit | {`input-${name}`} | onBlur={field.onBlur}; onChange={(event) => { const raw = event.target.value; field.onChange(raw === "" ? undefined : event.target.valueAsNumber); }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:109` |
| Textarea | not explicit | {`input-${name}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:151` |
| Input | not explicit | {`input-${name}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:191` |
| select | not explicit | {`input-${name}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:230` |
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
| fetchAdminFranchiseList | GET | wrapper; trace body | `client/src/pages/admin/AdminFranchises.tsx:83` | `client/src/lib/adminFranchiseApi.ts:84` |
| searchFranchiseApplications | POST | wrapper; trace body | `client/src/pages/admin/AdminFranchiseApplications.tsx:145` (dependency candidate) | `client/src/lib/adminFranchiseApi.ts:151` |
| fetchFranchiseApplications | GET | wrapper; trace body | `client/src/pages/admin/AdminFranchiseApplications.tsx:103` (dependency candidate) | `client/src/lib/adminFranchiseApi.ts:136` |
| triageFranchiseApplication | PATCH | wrapper; trace body | `client/src/pages/admin/AdminFranchiseApplications.tsx:586` (dependency candidate) | `client/src/lib/adminFranchiseApi.ts:178` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| Link | /admin/franchises/new | `client/src/pages/admin/AdminFranchises.tsx:215` |
| Link | {`/admin/franchises/${row.franchiseId}`} | `client/src/pages/admin/AdminFranchises.tsx:417` |
| Link | {`/admin/franchises/${row.triage.franchiseId}`} | `client/src/pages/admin/AdminFranchiseApplications.tsx:465` |
| Link | {inviteHrefForApplication(row)} | `client/src/pages/admin/AdminFranchiseApplications.tsx:480` |
| ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): [machine-new](machine-new.md), [admin-franchises-franchise-id](admin-franchises-franchise-id.md), [admin-franchises-new](admin-franchises-new.md), [admin](admin.md).

### Permission and role checks

| Expression | Evidence |
| --- | --- |

### Read dependencies

- `client/src/pages/admin/AdminFranchises.tsx`
- `client/src/pages/admin/AdminFranchiseApplications.tsx`
- `client/src/pages/admin/AdminUi.tsx`
- `client/src/pages/admin/adminFields.tsx`
- `client/src/pages/admin/adminFormat.ts`
- `client/src/pages/admin/pageState.ts`
- `client/src/pages/admin/machines/MachinesUi.tsx`
- `client/src/pages/admin/machines/ConsoleLink.tsx`
- `client/src/pages/admin/machines/consolePaths.ts`
- `client/src/pages/admin/machines/viewer.tsx`
- `client/src/pages/admin/useAdminGuard.ts`
- `client/src/pages/admin/useServerSearch.ts`
- `client/src/pages/admin/adminFranchiseFormat.ts`
- `client/src/pages/admin/franchiseInviteLink.ts`
- `client/src/pages/admin/machines/useReportDirty.ts`
- `client/src/pages/admin/AdminShell.tsx`
- `client/src/pages/admin/machines/consoleHost.ts`
<!-- /dashboard-workflow-audit:generated -->
