# /admin/partners

## Reviewed partners list

`client/src/pages/admin/AdminPartners.tsx`. URL `type` and `q` hold the filter; search runs on the server after
250ms (`:15`). Returning from a detail page restores the filter.

| Widget | Test ID | Behavior/condition |
| --- | --- | --- |
| Heading | `admin-partners-heading` | "Partners", "N loaded, newest first." (`:85`) |
| Franchise link | `link-franchise-enquiries` | "Franchise enquiries and applications"; opens `/admin/franchises` on **All franchises**, so then press "Enquiries" (`:92`) |
| Add | `link-add-partner` | "Add partner", keeps the chosen type (`:98`) |
| Type chips | `chip-all`, `chip-<type>` | gym, wellness_center, office, mall, franchise (`:113`) |
| Search | `input-filter` | "Search name, email or phone" (`:126`) |
| Table | `partners-table`, `row-partner-<id>`, `link-partner-<id>`, `status-<id>`, `features-<id>` | Partner, Type, Status, Contact, Machines, Features, Ingredient set, Added (`:139`) |
| Paging / states | `button-load-more`, `admin-partners-empty`, `admin-partners-error` | "No partner matches." or "No partners yet. Add the first one."; error has retry (`:132`) |

API: `GET /admin/partners?type&q&status&cursor`.
Related: [Add partner](admin-partners-new.md), [Partner detail](admin-partners-partner-id.md),
[Franchises](admin-franchises.md).

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: `/admin/partners`.

Purpose (source header): inferred from route title "/admin/partners"; review component body. Page source: `client/src/pages/admin/AdminPartners.tsx`. Permission: route wrapper and component guard; see evidence. Roles: admin (view-as wrappers require separate review).

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| h1 | Partners | admin-partners-heading | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminPartners.tsx:85` |
| Link | Franchise enquiries and applications | link-franchise-enquiries | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminPartners.tsx:92` |
| Link | Add partner | link-add-partner | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminPartners.tsx:98` |
| ErrorPanel | not explicit | admin-partners-error | onRetry={retry} | problem | root JSX | `client/src/pages/admin/AdminPartners.tsx:107` |
| Chip | All | chip-all | onClick={() => setType("all")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminPartners.tsx:113` |
| Chip | {PARTNER_TYPE_LABEL[value]} | {`chip-${value}`} | onClick={() => setType(type === value ? "all" : value)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminPartners.tsx:115` |
| Input | Search partners | input-filter | onChange={(event) => setFilter(event.target.value)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminPartners.tsx:120` |
| p | not explicit | admin-partners-empty | none | !loading && rows.length === 0 && !problem | root JSX | `client/src/pages/admin/AdminPartners.tsx:132` |
| table | not explicit | partners-table | none | rows.length > 0 | root JSX | `client/src/pages/admin/AdminPartners.tsx:139` |
| tr | not explicit | {`row-partner-${row.partnerId}`} | none | rows.length > 0 | root JSX | `client/src/pages/admin/AdminPartners.tsx:154` |
| Link | not explicit | {`link-partner-${row.partnerId}`} | none | rows.length > 0 | root JSX | `client/src/pages/admin/AdminPartners.tsx:156` |
| PartnerStatusPill | not explicit | {`status-${row.partnerId}`} | none | rows.length > 0 | root JSX | `client/src/pages/admin/AdminPartners.tsx:169` |
| td | not explicit | {`features-${row.partnerId}`} | none | rows.length > 0 | root JSX | `client/src/pages/admin/AdminPartners.tsx:176` |
| Button | not explicit | button-load-more | onClick={loadMore} | cursor; disabled={loadingMore} | root JSX | `client/src/pages/admin/AdminPartners.tsx:190` |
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
| Pill | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/partnerUi.tsx:16` |
| Pill | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/partnerUi.tsx:24` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| fetchPartners | GET | /admin/partners${query({ type: filters.type, q: filters.q?.trim(), status: filters.status, cursor: filters.cursor, pageSize: filters.pageSize })} | `client/src/pages/admin/AdminPartners.tsx:35` | `client/src/lib/partnersApi.ts:42` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| Link | /admin/franchises | `client/src/pages/admin/AdminPartners.tsx:92` |
| Link | {`/admin/partners/new${type === "all" ? "" : `?type=${type}`}`} | `client/src/pages/admin/AdminPartners.tsx:98` |
| Link | {`/admin/partners/${encodeURIComponent(row.partnerId)}`} | `client/src/pages/admin/AdminPartners.tsx:156` |
| router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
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
- `client/src/pages/admin/pageState.ts`
- `client/src/pages/admin/partners/partnerUi.tsx`
<!-- /dashboard-workflow-audit:generated -->
