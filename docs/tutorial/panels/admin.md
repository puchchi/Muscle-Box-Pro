# /admin

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: `/admin`.

Purpose (source header): inferred from route title "/admin"; review component body. Page source: `client/src/pages/admin/AdminHome.tsx`. Permission: route wrapper and component guard; see evidence. Roles: admin (view-as wrappers require separate review).

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| h1 | Overview | admin-home-heading | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:132` |
| p | not explicit | admin-home-scope | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:138` |
| Link | Invite a gym | link-invite-gym | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:147` |
| ErrorPanel | not explicit | admin-home-error | none | problem | root JSX | `client/src/pages/admin/AdminHome.tsx:156` |
| Tile | Active | stat-active | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:166` |
| Tile | Signed, not live | stat-committed | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:167` |
| Tile | In onboarding | stat-onboarding | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:168` |
| Tile | Invited in the last 7 days | stat-invited-week | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:174` |
| Card | Recent activity | card-recent | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:185` |
| Link | All gyms | link-all-gyms | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:190` |
| p | not explicit | recent-none | none | recent.length === 0 (true branch) | root JSX | `client/src/pages/admin/AdminHome.tsx:201` |
| table | not explicit | none | none | recent.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminHome.tsx:206` |
| Head | not explicit | none | none | recent.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminHome.tsx:207` |
| Col | Gym | none | none | recent.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminHome.tsx:208` |
| Col | Stage | none | none | recent.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminHome.tsx:209` |
| Col | Last change | none | none | recent.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminHome.tsx:210` |
| tbody | not explicit | list-recent | none | recent.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminHome.tsx:212` |
| GymRow | not explicit | {`recent-gym-${row.gymId}`} | none | recent.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminHome.tsx:214` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:252` |
| tr | not explicit | {testId} | onClick={() => router.push(href)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:265` |
| Link | not explicit | none | onClick={(e) => e.stopPropagation()} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:267` |
| Card | Trading | card-trading | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:294` |
| Missing | Cups sold | trading-cups | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:296` |
| Missing | Advertising revenue | trading-advertising | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:297` |
| Missing | Electricity | trading-electricity | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:298` |
| Missing | Settled statements | trading-statements | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:299` |
| p | These four are blanks rather than zeros, and a figure in any of them would be invented. | trading-notice | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:301` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:317` |
| span | not explicit | {`${testId}-unavailable`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:319` |
| Card | Onboarding funnel | card-funnel | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:335` |
| p | Nothing to count yet. | funnel-none | none | summary.counted === 0 (true branch); isLoading (false branch) | root JSX | `client/src/pages/admin/AdminHome.tsx:347` |
| ol | not explicit | funnel | none | summary.counted === 0 (false branch); isLoading (false branch) | root JSX | `client/src/pages/admin/AdminHome.tsx:351` |
| li | not explicit | {`funnel-${row.status}`} | none | summary.counted === 0 (false branch); isLoading (false branch) | root JSX | `client/src/pages/admin/AdminHome.tsx:353` |
| Card | Needs a nudge | card-stalled | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:402` |
| p | not explicit | stalled-none | none | gyms.length === 0 (true branch); isLoading (false branch) | root JSX | `client/src/pages/admin/AdminHome.tsx:411` |
| table | not explicit | none | none | gyms.length === 0 (false branch); isLoading (false branch) | root JSX | `client/src/pages/admin/AdminHome.tsx:418` |
| Head | not explicit | none | none | gyms.length === 0 (false branch); isLoading (false branch) | root JSX | `client/src/pages/admin/AdminHome.tsx:419` |
| Col | Gym | none | none | gyms.length === 0 (false branch); isLoading (false branch) | root JSX | `client/src/pages/admin/AdminHome.tsx:420` |
| Col | Stage | none | none | gyms.length === 0 (false branch); isLoading (false branch) | root JSX | `client/src/pages/admin/AdminHome.tsx:421` |
| Col | Quiet for | none | none | gyms.length === 0 (false branch); isLoading (false branch) | root JSX | `client/src/pages/admin/AdminHome.tsx:422` |
| tbody | not explicit | list-stalled | none | gyms.length === 0 (false branch); isLoading (false branch) | root JSX | `client/src/pages/admin/AdminHome.tsx:424` |
| GymRow | not explicit | {`stalled-gym-${row.gymId}`} | none | gyms.length === 0 (false branch); isLoading (false branch) | root JSX | `client/src/pages/admin/AdminHome.tsx:426` |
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
| fetchAdminGymList | GET | /admin/gyms${suffix} | `client/src/pages/admin/AdminHome.tsx:87` | `client/src/lib/adminApi.ts:73` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| Link | /admin/gyms/new | `client/src/pages/admin/AdminHome.tsx:147` |
| Link | /admin/gyms | `client/src/pages/admin/AdminHome.tsx:190` |
| router.push | href | `client/src/pages/admin/AdminHome.tsx:265` |
| Link | {href} | `client/src/pages/admin/AdminHome.tsx:267` |
| router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
| router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): [machine-new](machine-new.md), [admin-gyms-gym-id](admin-gyms-gym-id.md), [admin-gyms-new](admin-gyms-new.md), [admin-gyms](admin-gyms.md).

### Permission and role checks

| Expression | Evidence |
| --- | --- |

### Read dependencies

- `client/src/pages/admin/AdminHome.tsx`
- `client/src/pages/admin/useAdminGuard.ts`
- `client/src/pages/admin/AdminShell.tsx`
- `client/src/pages/admin/adminFormat.ts`
- `client/src/pages/admin/machines/consoleHost.ts`
- `client/src/pages/admin/machines/viewer.tsx`
- `client/src/pages/admin/machines/consolePaths.ts`
- `client/src/pages/admin/AdminUi.tsx`
- `client/src/pages/admin/machines/MachinesUi.tsx`
- `client/src/pages/admin/machines/ConsoleLink.tsx`
- `client/src/pages/admin/adminFunnel.ts`
<!-- /dashboard-workflow-audit:generated -->
