# /admin/leads

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: `/admin/leads`.

Purpose (source header): inferred from route title "/admin/leads"; review component body. Page source: `client/src/pages/admin/AdminLeads.tsx`. Permission: route wrapper and component guard; see evidence. Roles: admin (view-as wrappers require separate review).

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| h1 | Enquiries | admin-leads-heading | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminLeads.tsx:190` |
| p | not explicit | admin-leads-count | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminLeads.tsx:196` |
| Button | Refresh | button-refresh-leads | onClick={() => void load(kind)} | disabled={isLoading} | root JSX | `client/src/pages/admin/AdminLeads.tsx:204` |
| button | not explicit | {`tab-leads-${value}`} | onClick={() => setKind(value)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminLeads.tsx:223` |
| ErrorPanel | not explicit | admin-leads-error | none | problem | root JSX | `client/src/pages/admin/AdminLeads.tsx:247` |
| Notice | This list has outgrown the slab its route reads, so the oldest enquiries are no longer in it. Treat the count as a floor. Filtering by status under Franchises reaches further back. | admin-leads-capped | none | page?.capped === true | root JSX | `client/src/pages/admin/AdminLeads.tsx:258` |
| Input | Filter loaded enquiries | input-filter-leads | onChange={(event) => setFilter(event.target.value)} | rows.length > 0 | root JSX | `client/src/pages/admin/AdminLeads.tsx:272` |
| p | Nothing here yet. arrive from the public forms on the website. | admin-leads-empty | none | !isLoading && page !== undefined && rows.length === 0 | root JSX | `client/src/pages/admin/AdminLeads.tsx:289` |
| table | not explicit | none | none | visible.length > 0 | root JSX | `client/src/pages/admin/AdminLeads.tsx:301` |
| tr | not explicit | {`row-lead-${lead.id}`} | none | visible.length > 0 | root JSX | `client/src/pages/admin/AdminLeads.tsx:317` |
| p | not explicit | {`lead-reference-${lead.id}`} | none | lead.reference; visible.length > 0 | root JSX | `client/src/pages/admin/AdminLeads.tsx:325` |
| a | not explicit | {`lead-email-${lead.id}`} | none | visible.length > 0 | root JSX | `client/src/pages/admin/AdminLeads.tsx:352` |
| button | not explicit | {`lead-message-${lead.id}`} | onClick={() => toggleMessage(lead.id)} | message.length <= 160 (false branch); message === "" (false branch); visible.length > 0 | root JSX | `client/src/pages/admin/AdminLeads.tsx:377` |
| Pill | not explicit | {`lead-status-${lead.id}`} | none | lead.status; showsAction; visible.length > 0 | root JSX | `client/src/pages/admin/AdminLeads.tsx:410` |
| Link | not explicit | {`lead-next-${lead.id}`} | none | lead.next; showsAction; visible.length > 0 | root JSX | `client/src/pages/admin/AdminLeads.tsx:424` |
| p | Nothing in the loaded matches “ ”. | admin-leads-no-match | none | needle !== "" && visible.length === 0 && rows.length > 0 | root JSX | `client/src/pages/admin/AdminLeads.tsx:444` |
| Notice | not explicit | admin-leads-note | none | page !== undefined | root JSX | `client/src/pages/admin/AdminLeads.tsx:452` |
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

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| fetchLeads | GET | /admin/leads/${encodeURIComponent(kind)}${suffix} | `client/src/pages/admin/AdminLeads.tsx:478` | `client/src/lib/adminLeadsApi.ts:27` |
| fetchFranchiseApplications | GET | wrapper; trace body | `client/src/pages/admin/AdminLeads.tsx:487` | `client/src/lib/adminFranchiseApi.ts:137` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| a | {`mailto:${lead.email}`} | `client/src/pages/admin/AdminLeads.tsx:352` |
| Link | {lead.next.href} | `client/src/pages/admin/AdminLeads.tsx:424` |
| router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
| router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |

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
- `client/src/pages/admin/adminFranchiseFormat.ts`
- `client/src/pages/admin/franchiseInviteLink.ts`
- `client/src/pages/admin/gymInviteLink.ts`
- `client/src/pages/admin/officePartnerLink.ts`
<!-- /dashboard-workflow-audit:generated -->
