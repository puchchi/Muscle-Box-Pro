# /admin/franchises

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: `/admin/franchises`.

Purpose (source header): inferred from route title "/admin/franchises"; review component body. Page source: `client/src/pages/admin/AdminFranchises.tsx`. Permission: route wrapper and component guard; see evidence. Roles: admin (view-as wrappers require separate review).

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| h1 | Franchises | admin-franchises-heading | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchises.tsx:165` |
| Link | Invite a franchise | link-invite-franchise | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchises.tsx:184` |
| ErrorPanel | not explicit | admin-franchises-error | none | problem | root JSX | `client/src/pages/admin/AdminFranchises.tsx:193` |
| Chip | All franchises | view-all | onClick={() => switchTo("all")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchises.tsx:205` |
| Chip | Review queue | view-review | onClick={() => switchTo("review")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchises.tsx:212` |
| Chip | Enquiries | view-applications | onClick={() => switchTo("applications")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchises.tsx:221` |
| AdminFranchiseApplications | not explicit | none | onLoaded={setApplicationCount} | view === "applications" (true branch) | root JSX | `client/src/pages/admin/AdminFranchises.tsx:231` |
| Notice | Everything at KYC submitted or under review, oldest first. This is the one read on this page that is complete rather than a page: it comes from an index holding only franchises waiting on us, and it does not page. | admin-franchises-queue-note | none | view === "review" (true branch) | root JSX | `client/src/pages/admin/AdminFranchises.tsx:245` |
| StatCard | With us | stat-waiting | none | rows.length > 0; view === "review" (false branch) | root JSX | `client/src/pages/admin/AdminFranchises.tsx:255` |
| StatCard | Signed | stat-committed | none | rows.length > 0; view === "review" (false branch) | root JSX | `client/src/pages/admin/AdminFranchises.tsx:262` |
| StatCard | Active | stat-active | none | rows.length > 0; view === "review" (false branch) | root JSX | `client/src/pages/admin/AdminFranchises.tsx:268` |
| StatCard | Held or declined | stat-attention | none | rows.length > 0; view === "review" (false branch) | root JSX | `client/src/pages/admin/AdminFranchises.tsx:275` |
| Chip | Everything | chip-all | onClick={() => setGroup("all")} | rows.length > 0; view === "review" (false branch) | root JSX | `client/src/pages/admin/AdminFranchises.tsx:284` |
| Chip | {entry.label} | {`chip-${entry.id}`} | onClick={() => setGroup(group === entry.id ? "all" : entry.id)} | rows.length > 0; view === "review" (false branch) | root JSX | `client/src/pages/admin/AdminFranchises.tsx:294` |
| Input | Filter loaded franchises by name or email | input-filter | onChange={(event) => setFilter(event.target.value)} | rows.length > 0; view === "review" (false branch) | root JSX | `client/src/pages/admin/AdminFranchises.tsx:311` |
| p | not explicit | admin-franchises-empty | none | !isLoading && rows.length === 0 && !problem | root JSX | `client/src/pages/admin/AdminFranchises.tsx:331` |
| table | not explicit | none | none | visible.length > 0 | root JSX | `client/src/pages/admin/AdminFranchises.tsx:340` |
| Th | Franchise | none | onSort={toggleSort} | visible.length > 0 | root JSX | `client/src/pages/admin/AdminFranchises.tsx:343` |
| Th | Status | none | onSort={toggleSort} | visible.length > 0 | root JSX | `client/src/pages/admin/AdminFranchises.tsx:346` |
| Th | Invited | none | onSort={toggleSort} | visible.length > 0 | root JSX | `client/src/pages/admin/AdminFranchises.tsx:354` |
| Th | Last change | none | onSort={toggleSort} | visible.length > 0 | root JSX | `client/src/pages/admin/AdminFranchises.tsx:363` |
| tr | not explicit | {`row-franchise-${row.franchiseId}`} | none | visible.length > 0 | root JSX | `client/src/pages/admin/AdminFranchises.tsx:372` |
| Link | not explicit | {`link-franchise-${row.franchiseId}`} | none | visible.length > 0 | root JSX | `client/src/pages/admin/AdminFranchises.tsx:381` |
| Pill | not explicit | {`status-${row.franchiseId}`} | none | visible.length > 0 | root JSX | `client/src/pages/admin/AdminFranchises.tsx:395` |
| td | not explicit | {`network-${row.franchiseId}`} | none | visible.length > 0 | root JSX | `client/src/pages/admin/AdminFranchises.tsx:409` |
| span | quiet | {`quiet-${row.franchiseId}`} | none | quiet !== null && quiet >= 5; visible.length > 0 | root JSX | `client/src/pages/admin/AdminFranchises.tsx:433` |
| p | Nothing in the loaded matches . | admin-franchises-no-match | none | narrowed && visible.length === 0 && rows.length > 0 | root JSX | `client/src/pages/admin/AdminFranchises.tsx:450` |
| Button | not explicit | button-load-more | onClick={handleLoadMore} | cursor; disabled={isLoadingMore} | root JSX | `client/src/pages/admin/AdminFranchises.tsx:464` |
| div | not explicit | franchise-applications | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:128` |
| Chip | Every enquiry | app-status-all | onClick={() => switchTo("all")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:130` |
| Chip | {FRANCHISE_TRIAGE_LABEL[option]} | {`app-status-${option}`} | onClick={() => switchTo(option)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:137` |
| Button | Refresh | button-refresh-applications | onClick={() => void load(status)} | disabled={isLoading} | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:145` |
| ErrorPanel | not explicit | applications-error | none | problem | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:160` |
| SuccessPanel | not explicit | applications-saved | none | saved | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:171` |
| Notice | This list has outgrown the slab the route reads, so the oldest enquiries are no longer in it. rows were scanned. Filter by status to see more of one kind, and treat the totals here as a floor rather than a count. | applications-capped | none | page && page.capped | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:177` |
| StatCard | New | stat-applications-new | none | rows.length > 0 | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:187` |
| StatCard | Loaded | stat-applications-loaded | none | rows.length > 0 | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:194` |
| StatCard | Converted | stat-applications-converted | none | rows.length > 0 | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:200` |
| Notice | Reviewing and rejecting are notes to ourselves. Neither sends an email and neither is served to the applicant, so a rejected enquiry has not been declined in writing. | applications-privacy-note | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:210` |
| p | Loading enquiries… | applications-loading | none | isLoading && rows.length === 0 | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:217` |
| p | not explicit | applications-empty | none | !isLoading && rows.length === 0 && !problem | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:223` |
| table | not explicit | none | none | rows.length > 0 | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:232` |
| ApplicationRows | not explicit | none | onToggle={() => setExpanded((prev) => (prev === row.applicationId ? null : row.applicationId)) }; onTriaged={(message) => { setSaved(message); setExpanded(null); void load(status); }} | rows.length > 0 | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:270` |
| tr | not explicit | {`row-application-${row.applicationId}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:307` |
| button | not explicit | {`toggle-application-${row.applicationId}`} | onClick={onToggle} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:312` |
| Pill | not explicit | {`app-status-${row.applicationId}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:346` |
| Link | Its franchise | {`link-converted-${row.applicationId}`} | none | terminal && row.triage?.franchiseId (true branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:362` |
| Link | Invite | {`link-convert-${row.applicationId}`} | none | !terminal; terminal && row.triage?.franchiseId (false branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:377` |
| Detail | Wants | none | none | isOpen | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:396` |
| Detail | Mobile | none | none | isOpen | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:398` |
| Detail | Company | none | none | isOpen | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:399` |
| Detail | Background, as written | none | none | isOpen | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:400` |
| Detail | Application id | none | none | isOpen | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:404` |
| Detail | Decided by | none | none | row.triage; isOpen | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:407` |
| blockquote | not explicit | {`triage-note-${row.applicationId}`} | none | terminal && row.triage && row.triage.note.trim() !== ""; isOpen | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:420` |
| p | A franchise was created from this enquiry, so its status cannot change. The franchise record is where everything after this lives. | {`triage-closed-${row.applicationId}`} | none | terminal (true branch); isOpen | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:428` |
| TriageForm | not explicit | none | onTriaged={onTriaged} | terminal (false branch); isOpen | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:433` |
| Form | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:502` |
| form | not explicit | none | onSubmit={form.handleSubmit(onSubmit)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:503` |
| ErrorPanel | not explicit | {`triage-error-${row.applicationId}`} | none | serverError | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:505` |
| fieldset | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:508` |
| input | not explicit | {`triage-${option}-${row.applicationId}`} | onChange={() => form.setValue("status", option, { shouldValidate: true })} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:522` |
| AreaField | Note | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:536` |
| Button | not explicit | {`button-triage-${row.applicationId}`} | none | disabled={isSubmitting} | dependency candidate | `client/src/pages/admin/AdminFranchiseApplications.tsx:554` |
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
| Input | not explicit | {`input-${name}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:58` |
| Input | not explicit | {`input-${name}`} | onBlur={field.onBlur}; onChange={(event) => { const raw = event.target.value; field.onChange(raw === "" ? undefined : event.target.valueAsNumber); }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:109` |
| Textarea | not explicit | {`input-${name}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:151` |
| Input | not explicit | {`input-${name}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:191` |
| select | not explicit | {`input-${name}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:230` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| fetchAdminFranchiseList | GET | wrapper; trace body | `client/src/pages/admin/AdminFranchises.tsx:75` | `client/src/lib/adminFranchiseApi.ts:84` |
| fetchFranchiseApplications | GET | wrapper; trace body | `client/src/pages/admin/AdminFranchiseApplications.tsx:89` (dependency candidate) | `client/src/lib/adminFranchiseApi.ts:137` |
| triageFranchiseApplication | PATCH | wrapper; trace body | `client/src/pages/admin/AdminFranchiseApplications.tsx:480` (dependency candidate) | `client/src/lib/adminFranchiseApi.ts:168` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| Link | /admin/franchises/new | `client/src/pages/admin/AdminFranchises.tsx:184` |
| Link | {`/admin/franchises/${row.franchiseId}`} | `client/src/pages/admin/AdminFranchises.tsx:381` |
| Link | {`/admin/franchises/${row.triage.franchiseId}`} | `client/src/pages/admin/AdminFranchiseApplications.tsx:362` |
| Link | {inviteHrefForApplication(row)} | `client/src/pages/admin/AdminFranchiseApplications.tsx:377` |
| router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
| router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |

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
- `client/src/pages/admin/adminFranchiseFormat.ts`
- `client/src/pages/admin/franchiseInviteLink.ts`
- `client/src/pages/admin/useAdminGuard.ts`
- `client/src/pages/admin/AdminShell.tsx`
- `client/src/pages/admin/machines/consoleHost.ts`
- `client/src/pages/admin/machines/viewer.tsx`
- `client/src/pages/admin/machines/consolePaths.ts`
<!-- /dashboard-workflow-audit:generated -->
