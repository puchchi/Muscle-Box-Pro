# /admin/gyms

## Reviewed gyms list

`client/src/pages/admin/AdminGyms.tsx`. URL `q`, `status`, `sort=key:asc|desc`, `pages` (`:14`);
returning from a record restores the list.

| Widget | Test ID | Behavior/condition |
| --- | --- | --- |
| Heading / invite | `admin-gyms-heading`, `link-invite-gym` | "Invite a gym" (`:164`) |
| Status chips | `chip-all`, `chip-<status>` | Status chips only where the count is non-zero (`:194`) |
| Search | `input-filter`, `filter-scope` | "Filter by name or email"; loaded rows only, scope note when more pages exist (`:231`) |
| Desktop table | `row-gym-<id>`, `link-gym-<id>`, `franchise-<gymId>`, `status-<id>`, `quiet-<id>` | Gym, Status, Contact, Invited, Last change; quiet after 3 days (`:338`) |
| Mobile cards | `list-gyms-cards`, `card-gym-<id>` | `:256` |
| Paging / states | `button-load-more`, `admin-gyms-empty`, `admin-gyms-no-match`, `admin-gyms-error` | `:404` |

API: `GET /admin/gyms`.
Related: [Invite gym](admin-gyms-new.md), [Gym detail](admin-gyms-gym-id.md).

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: `/admin/gyms`.

Purpose (source header): inferred from route title "/admin/gyms"; review component body. Page source: `client/src/pages/admin/AdminGyms.tsx`. Permission: route wrapper and component guard; see evidence. Roles: admin (view-as wrappers require separate review).

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| h1 | Gyms | admin-gyms-heading | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGyms.tsx:147` |
| Link | Invite a gym | link-invite-gym | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGyms.tsx:164` |
| ErrorPanel | not explicit | admin-gyms-error | onRetry={retry} | problem | root JSX | `client/src/pages/admin/AdminGyms.tsx:173` |
| Chip | All | chip-all | onClick={() => setStatus("all")} | rows.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:189` |
| Chip | {STATUS_LABEL[value]} | {`chip-${value}`} | onClick={() => setStatus(status === value ? "all" : value)} | rows.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:201` |
| Input | Filter loaded gyms by name or email | input-filter | onChange={(event) => setFilter(event.target.value)} | rows.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:217` |
| p | These filter the gyms loaded so far. The API has no search of its own, so load more to widen them. | filter-scope | none | cursor !== null; rows.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:231` |
| p | No gyms yet. Inviting one is the first step of onboarding. | admin-gyms-empty | none | !isLoading && rows.length === 0 && !problem | root JSX | `client/src/pages/admin/AdminGyms.tsx:240` |
| ul | not explicit | list-gyms-cards | none | visible.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:256` |
| Link | not explicit | {`card-gym-${row.gymId}`} | none | visible.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:261` |
| p | not explicit | {`franchise-${row.gymId}`} | none | row.franchiseId; visible.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:276` |
| table | not explicit | none | none | visible.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:304` |
| Th | Gym | none | onSort={toggleSort} | visible.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:310` |
| Th | Status | none | onSort={toggleSort} | visible.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:313` |
| Th | Invited | none | onSort={toggleSort} | visible.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:320` |
| Th | Last change | none | onSort={toggleSort} | visible.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:323` |
| tr | not explicit | {`row-gym-${row.gymId}`} | none | visible.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:332` |
| Link | not explicit | {`link-gym-${row.gymId}`} | none | visible.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:341` |
| p | not explicit | {`franchise-${row.gymId}`} | none | row.franchiseId; visible.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:359` |
| Pill | not explicit | {`status-${row.gymId}`} | none | visible.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:365` |
| span | quiet | {`quiet-${row.gymId}`} | none | quiet !== null && quiet >= 3; visible.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:387` |
| p | Nothing in the loaded matches . | admin-gyms-no-match | none | narrowed && visible.length === 0 && rows.length > 0 | root JSX | `client/src/pages/admin/AdminGyms.tsx:404` |
| Button | not explicit | button-load-more | onClick={handleLoadMore} | cursor; disabled={isLoadingMore} | root JSX | `client/src/pages/admin/AdminGyms.tsx:414` |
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

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| fetchAdminGymList | GET | /admin/gyms${suffix} | `client/src/pages/admin/AdminGyms.tsx:63` | `client/src/lib/adminApi.ts:73` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| Link | /admin/gyms/new | `client/src/pages/admin/AdminGyms.tsx:164` |
| Link | {`/admin/gyms/${row.gymId}`} | `client/src/pages/admin/AdminGyms.tsx:261` |
| Link | {`/admin/gyms/${row.gymId}`} | `client/src/pages/admin/AdminGyms.tsx:341` |
| router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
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
- `client/src/pages/admin/pageState.ts`
- `client/src/pages/admin/adminFunnel.ts`
<!-- /dashboard-workflow-audit:generated -->
