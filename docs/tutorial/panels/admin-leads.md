# /admin/leads

## Reviewed enquiries page

`client/src/pages/admin/AdminLeads.tsx`, heading "Enquiries". The franchise tab renders `client/src/pages/admin/AdminFranchiseApplications.tsx`. URL: `tab`
(`demo` default, `office`, `campaign`, `investor`, `franchise`) and `q`; defaults are
removed from the address (`:20`). Tabs `tab-leads-<kind>` show loaded
counts: Corporate enquiries (first), Demo requests, Campaign enquiries, Investor
enquiries, Franchise enquiries.

| Widget | Test ID | Behavior/condition |
| --- | --- | --- |
| Heading / count / refresh | `admin-leads-heading`, `admin-leads-count`, `button-refresh-leads` | `:217` |
| Search | `input-filter-leads` | "Filter by name, email, place or reference"; shown once rows exist; 2+ characters search the server, not only loaded rows (`:308`) |
| States | `admin-leads-no-match`, `admin-leads-empty`, `admin-leads-capped`, `admin-leads-error` | `:280` |
| Rows | `row-lead-<id>`, `lead-email-<id>`, `lead-message-<id>`, `lead-status-<id>` | "Show more"/"Show less" for messages over 160 characters (`:350`) |
| Next action | `lead-next-<id>` | Demo: "Invite" (gym invite). Corporate: "Add partner". Franchise: "Invite" or "Its franchise" (`:605`) |
| Note | `admin-leads-note` | `:494` |

A shared Load more control fetches older pages.

Franchise enquiries tab:

- Status chips `app-status-all` "Every enquiry" and `app-status-<status>`;
  `button-refresh-applications`; search `applications-find` "Find by name, email,
  phone or company" (server search from 2 characters) with
  `applications-find-count` (`:307`).
- Counts `stat-applications-new`, `stat-applications-loaded`,
  `stat-applications-converted`; Load more respects the status chip.
- `toggle-application-<id>` expands `row-application-<id>`; `?application=<id>` opens
  one directly, or shows `application-not-listed` (`:293`).
- Triage: `triage-reviewed-<id>` or `triage-rejected-<id>`, a note (required to
  reject), then `button-triage-<id>` "Mark reviewed" / "Mark rejected";
  `triage-closed-<id>` once closed (`:655`).
- `link-convert-<id>` "Invite" opens the prefilled franchise invite;
  `link-converted-<id>` opens the existing franchise.

Invite links carry details in the query: gym (`email`, `tradeName`, `phone`, `name`,
`location`, `message`, `partnerId`), franchise (`application`, `email`, `phone`,
`tier`, `applicant`, `company`, `partnerId`), office partner (`type=office`,
`source=office-demo`, `name`, `email`, `phone`). Avoid real personal data on screen.

APIs: `GET /admin/leads/:kind`, `POST /admin/leads/:kind/search`,
`GET /admin/office-enquiries`, `POST /admin/office-enquiries/search` (limit 100);
franchise application list, search and triage (`adminFranchiseApi.ts`).
Related: [Invite gym](admin-gyms-new.md), [Invite franchise](admin-franchises-new.md),
[Add partner](admin-partners-new.md).

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: `/admin/leads`.

Purpose (source header): inferred from route title "/admin/leads"; review component body. Page source: `client/src/pages/admin/AdminLeads.tsx`. Permission: route wrapper and component guard; see evidence. Roles: admin (view-as wrappers require separate review).

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| h1 | Enquiries | admin-leads-heading | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminLeads.tsx:215` |
| p | not explicit | admin-leads-count | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminLeads.tsx:221` |
| Button | Refresh | button-refresh-leads | onClick={() => { void load(kind); search.refresh(); }} | disabled={isLoading} | root JSX | `client/src/pages/admin/AdminLeads.tsx:231` |
| button | not explicit | {`tab-leads-${value}`} | onClick={() => setKind(value)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminLeads.tsx:253` |
| ErrorPanel | not explicit | admin-leads-error | none | problem | root JSX | `client/src/pages/admin/AdminLeads.tsx:277` |
| Notice | This list has outgrown the slab its route reads, so the oldest enquiries are no longer in it. Treat the count as a floor. Filtering by status under Franchises reaches further back. | admin-leads-capped | none | page?.capped === true | root JSX | `client/src/pages/admin/AdminLeads.tsx:288` |
| Input | Filter loaded enquiries | input-filter-leads | onChange={(event) => setFilter(event.target.value)} | rows.length > 0 | root JSX | `client/src/pages/admin/AdminLeads.tsx:302` |
| p | Nothing here yet. arrive from the public forms on the website. | admin-leads-empty | none | !isLoading && page !== undefined && rows.length === 0 | root JSX | `client/src/pages/admin/AdminLeads.tsx:322` |
| table | not explicit | none | none | visible.length > 0 | root JSX | `client/src/pages/admin/AdminLeads.tsx:334` |
| tr | not explicit | {`row-lead-${lead.id}`} | none | visible.length > 0 | root JSX | `client/src/pages/admin/AdminLeads.tsx:350` |
| p | not explicit | {`lead-reference-${lead.id}`} | none | lead.reference; visible.length > 0 | root JSX | `client/src/pages/admin/AdminLeads.tsx:358` |
| a | not explicit | {`lead-email-${lead.id}`} | none | visible.length > 0 | root JSX | `client/src/pages/admin/AdminLeads.tsx:385` |
| button | not explicit | {`lead-message-${lead.id}`} | onClick={() => toggleMessage(lead.id)} | message.length <= 160 (false branch); message === "" (false branch); visible.length > 0 | root JSX | `client/src/pages/admin/AdminLeads.tsx:410` |
| Pill | not explicit | {`lead-status-${lead.id}`} | none | lead.status; showsAction; visible.length > 0 | root JSX | `client/src/pages/admin/AdminLeads.tsx:443` |
| Link | not explicit | {`lead-next-${lead.id}`} | none | lead.next; showsAction; visible.length > 0 | root JSX | `client/src/pages/admin/AdminLeads.tsx:457` |
| p | “ ”. | admin-leads-no-match | none | needle !== "" && visible.length === 0 && rows.length > 0 | root JSX | `client/src/pages/admin/AdminLeads.tsx:477` |
| LoadMore | not explicit | none | onClick={() => (search.searched ? void search.loadMore() : void loadMore(kind, more))} | more | root JSX | `client/src/pages/admin/AdminLeads.tsx:486` |
| Notice | not explicit | admin-leads-note | none | page !== undefined | root JSX | `client/src/pages/admin/AdminLeads.tsx:494` |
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

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| fetchLeads | GET | /admin/leads/${encodeURIComponent(kind)}${suffix} | `client/src/pages/admin/AdminLeads.tsx:529` | `client/src/lib/adminLeadsApi.ts:27` |
| searchLeads | POST | /admin/leads/${encodeURIComponent(kind)}/search | `client/src/pages/admin/AdminLeads.tsx:564` | `client/src/lib/adminLeadsApi.ts:33` |
| fetchFranchiseApplications | GET | wrapper; trace body | `client/src/pages/admin/AdminLeads.tsx:538` | `client/src/lib/adminFranchiseApi.ts:136` |
| searchFranchiseApplications | POST | wrapper; trace body | `client/src/pages/admin/AdminLeads.tsx:568` | `client/src/lib/adminFranchiseApi.ts:151` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| a | {`mailto:${lead.email}`} | `client/src/pages/admin/AdminLeads.tsx:385` |
| Link | {lead.next.href} | `client/src/pages/admin/AdminLeads.tsx:457` |
| router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): none resolved; inspect expressions above.

### Permission and role checks

| Expression | Evidence |
| --- | --- |

### Read dependencies

- `client/src/pages/admin/AdminLeads.tsx`
- `client/src/pages/admin/useAdminGuard.ts`
- `client/src/pages/admin/AdminShell.tsx`
- `client/src/pages/admin/adminFormat.ts`
- `client/src/pages/admin/machines/consoleHost.ts`
- `client/src/pages/admin/machines/viewer.tsx`
- `client/src/pages/admin/machines/consolePaths.ts`
- `client/src/pages/admin/AdminUi.tsx`
- `client/src/pages/admin/pageState.ts`
- `client/src/pages/admin/adminFranchiseFormat.ts`
- `client/src/pages/admin/franchiseInviteLink.ts`
- `client/src/pages/admin/gymInviteLink.ts`
- `client/src/pages/admin/machines/MachinesUi.tsx`
- `client/src/pages/admin/machines/ConsoleLink.tsx`
- `client/src/pages/admin/useServerSearch.ts`
- `client/src/pages/admin/officePartnerLink.ts`
<!-- /dashboard-workflow-audit:generated -->
