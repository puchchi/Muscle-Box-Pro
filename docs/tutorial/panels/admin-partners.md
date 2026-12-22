# /admin/partners

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: `/admin/partners`.

Purpose (source header): inferred from route title "/admin/partners"; review component body. Page source: `client/src/pages/admin/AdminPartners.tsx`. Permission: route wrapper and component guard; see evidence. Roles: admin (view-as wrappers require separate review).

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| h1 | Partners | admin-partners-heading | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminPartners.tsx:74` |
| Link | Franchise enquiries and applications | link-franchise-enquiries | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminPartners.tsx:81` |
| Link | Add partner | link-add-partner | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminPartners.tsx:87` |
| ErrorPanel | not explicit | admin-partners-error | none | problem | root JSX | `client/src/pages/admin/AdminPartners.tsx:96` |
| Chip | All | chip-all | onClick={() => setType("all")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminPartners.tsx:102` |
| Chip | {PARTNER_TYPE_LABEL[value]} | {`chip-${value}`} | onClick={() => setType(type === value ? "all" : value)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminPartners.tsx:104` |
| Input | Search partners | input-filter | onChange={(event) => setFilter(event.target.value)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminPartners.tsx:109` |
| p | not explicit | admin-partners-empty | none | !loading && rows.length === 0 && !problem | root JSX | `client/src/pages/admin/AdminPartners.tsx:121` |
| table | not explicit | partners-table | none | rows.length > 0 | root JSX | `client/src/pages/admin/AdminPartners.tsx:128` |
| tr | not explicit | {`row-partner-${row.partnerId}`} | none | rows.length > 0 | root JSX | `client/src/pages/admin/AdminPartners.tsx:143` |
| Link | not explicit | {`link-partner-${row.partnerId}`} | none | rows.length > 0 | root JSX | `client/src/pages/admin/AdminPartners.tsx:145` |
| PartnerStatusPill | not explicit | {`status-${row.partnerId}`} | none | rows.length > 0 | root JSX | `client/src/pages/admin/AdminPartners.tsx:158` |
| td | not explicit | {`features-${row.partnerId}`} | none | rows.length > 0 | root JSX | `client/src/pages/admin/AdminPartners.tsx:165` |
| Button | not explicit | button-load-more | onClick={loadMore} | cursor; disabled={loadingMore} | root JSX | `client/src/pages/admin/AdminPartners.tsx:179` |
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
| Pill | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/partnerUi.tsx:16` |
| Pill | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/partnerUi.tsx:24` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| fetchPartners | GET | /admin/partners${query({ type: filters.type, q: filters.q?.trim(), status: filters.status, cursor: filters.cursor, pageSize: filters.pageSize })} | `client/src/pages/admin/AdminPartners.tsx:36` | `client/src/lib/partnersApi.ts:42` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| Link | /admin/franchises | `client/src/pages/admin/AdminPartners.tsx:81` |
| Link | {`/admin/partners/new${type === "all" ? "" : `?type=${type}`}`} | `client/src/pages/admin/AdminPartners.tsx:87` |
| Link | {`/admin/partners/${encodeURIComponent(row.partnerId)}`} | `client/src/pages/admin/AdminPartners.tsx:145` |
| router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
| router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): [machine-new](machine-new.md), [admin-franchises-franchise-id](admin-franchises-franchise-id.md), [admin-franchises](admin-franchises.md), [admin](admin.md), [admin-partners-partner-id](admin-partners-partner-id.md), [admin-partners-partner-id-view-portal](admin-partners-partner-id-view-portal.md), [admin-partners-new](admin-partners-new.md).

### Permission and role checks

| Expression | Evidence |
| --- | --- |

### Read dependencies

- `client/src/pages/admin/AdminPartners.tsx`
- `client/src/pages/admin/useAdminGuard.ts`
- `client/src/pages/admin/AdminShell.tsx`
- `client/src/pages/admin/adminFormat.ts`
- `client/src/pages/admin/machines/consoleHost.ts`
- `client/src/pages/admin/machines/viewer.tsx`
- `client/src/pages/admin/machines/consolePaths.ts`
- `client/src/pages/admin/AdminUi.tsx`
- `client/src/pages/admin/partners/partnerUi.tsx`
<!-- /dashboard-workflow-audit:generated -->
