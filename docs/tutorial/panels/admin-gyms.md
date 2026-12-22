# /admin/gyms

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: `/admin/gyms`.

Purpose (source header): inferred from route title "/admin/gyms"; review component body. Page source: `client/src/pages/admin/AdminGyms.tsx`. Permission: route wrapper and component guard; see evidence. Roles: admin (view-as wrappers require separate review).

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| h1 | Gyms | admin-gyms-heading | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGyms.tsx:128` |
| Link | Invite a gym | link-invite-gym | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGyms.tsx:143` |
| ErrorPanel | not explicit | admin-gyms-error | none | problem | root JSX | `client/src/pages/admin/AdminGyms.tsx:152` |
| Chip | All | chip-all | onClick={() => setStatus("all")} | rows.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:167` |
| Chip | {STATUS_LABEL[value]} | {`chip-${value}`} | onClick={() => setStatus(status === value ? "all" : value)} | rows.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:179` |
| Input | Filter loaded gyms by name or email | input-filter | onChange={(event) => setFilter(event.target.value)} | rows.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:195` |
| p | These filter the gyms loaded so far. The API has no search of its own, so load more to widen them. | filter-scope | none | cursor !== null; rows.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:209` |
| p | No gyms yet. Inviting one is the first step of onboarding. | admin-gyms-empty | none | !isLoading && rows.length === 0 && !problem | root JSX | `client/src/pages/admin/AdminGyms.tsx:218` |
| ul | not explicit | list-gyms-cards | none | visible.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:234` |
| Link | not explicit | {`card-gym-${row.gymId}`} | none | visible.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:239` |
| p | not explicit | {`franchise-${row.gymId}`} | none | row.franchiseId; visible.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:254` |
| table | not explicit | none | none | visible.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:282` |
| Th | Gym | none | onSort={toggleSort} | visible.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:288` |
| Th | Status | none | onSort={toggleSort} | visible.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:291` |
| Th | Invited | none | onSort={toggleSort} | visible.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:298` |
| Th | Last change | none | onSort={toggleSort} | visible.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:301` |
| tr | not explicit | {`row-gym-${row.gymId}`} | none | visible.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:310` |
| Link | not explicit | {`link-gym-${row.gymId}`} | none | visible.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:319` |
| p | not explicit | {`franchise-${row.gymId}`} | none | row.franchiseId; visible.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:337` |
| Pill | not explicit | {`status-${row.gymId}`} | none | visible.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:343` |
| span | quiet | {`quiet-${row.gymId}`} | none | quiet !== null && quiet >= 3; visible.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:365` |
| p | Nothing in the loaded matches . | admin-gyms-no-match | none | narrowed && visible.length === 0 && rows.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:382` |
| Button | not explicit | button-load-more | onClick={handleLoadMore} | cursor; disabled={isLoadingMore} | root JSX | `client/src/pages/admin/AdminGyms.tsx:392` |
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
| fetchAdminGymList | GET | /admin/gyms${suffix} | `client/src/pages/admin/AdminGyms.tsx:59` | `client/src/lib/adminApi.ts:73` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| Link | /admin/gyms/new | `client/src/pages/admin/AdminGyms.tsx:143` |
| Link | {`/admin/gyms/${row.gymId}`} | `client/src/pages/admin/AdminGyms.tsx:239` |
| Link | {`/admin/gyms/${row.gymId}`} | `client/src/pages/admin/AdminGyms.tsx:319` |
| router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
| router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): [machine-new](machine-new.md), [admin-gyms-gym-id](admin-gyms-gym-id.md), [admin-gyms-new](admin-gyms-new.md), [admin](admin.md).

### Permission and role checks

| Expression | Evidence |
| --- | --- |

### Read dependencies

- `client/src/pages/admin/AdminGyms.tsx`
- `client/src/pages/admin/useAdminGuard.ts`
- `client/src/pages/admin/AdminShell.tsx`
- `client/src/pages/admin/adminFormat.ts`
- `client/src/pages/admin/machines/consoleHost.ts`
- `client/src/pages/admin/machines/viewer.tsx`
- `client/src/pages/admin/machines/consolePaths.ts`
- `client/src/pages/admin/AdminUi.tsx`
- `client/src/pages/admin/adminFunnel.ts`
<!-- /dashboard-workflow-audit:generated -->
