# /admin

## Reviewed admin overview

`client/src/pages/admin/AdminHome.tsx` is the admin "Overview", first item of the sidebar "Business" group
(Overview, Partners, Inbox, Enquiries, Documents; `:55`).
Admin session only: without one the guard sends you to `/admin/login?next=<path>`
(`client/src/pages/admin/useAdminGuard.ts`), after a loading skeleton. The sidebar notes when the session ends (IST)
(`:33`).

| Widget | Test ID | Behavior/condition |
| --- | --- | --- |
| Heading / scope | `admin-home-heading`, `admin-home-scope` | `:143` |
| Invite shortcut | `link-invite-gym` | Opens gym invite (`:158`) |
| Load error | `admin-home-error` | Has a retry (`:170`) |
| Tiles | `stat-active`, `stat-committed` ("Signed, not live"), `stat-onboarding`, `stat-invited-week` | Computed from gym list (`:181`) |
| Quiet gyms | `card-stalled`, `stalled-gym-<id>`, `stalled-none` | Quiet for 3 days or more (`:421`) |
| Funnel | `card-funnel`, `funnel-<status>`, `funnel-none` | `:358` |
| Recent | `card-recent`, `recent-gym-<id>`, `recent-none`, `link-all-gyms` | `:202` |
| Trading | `card-trading`, `trading-cups`, `trading-advertising`, `trading-electricity`, `trading-statements`, `trading-notice` | Permanent blanks with a notice; do not narrate figures (`:310`) |

API: `GET /admin/gyms` in pages of 200, at most 5 pages (`:8`).
Related: [Gyms](admin-gyms.md), [Invite gym](admin-gyms-new.md), [Partners](admin-partners.md).

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: `/admin`.

Purpose (source header): inferred from route title "/admin"; review component body. Page source: `client/src/pages/admin/AdminHome.tsx`. Permission: route wrapper and component guard; see evidence. Roles: admin (view-as wrappers require separate review).

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| h1 | Overview | admin-home-heading | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:141` |
| p | not explicit | admin-home-scope | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:147` |
| Link | Invite a gym | link-invite-gym | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:158` |
| ErrorPanel | not explicit | admin-home-error | onRetry={retry} | problem | root JSX | `client/src/pages/admin/AdminHome.tsx:167` |
| Tile | Active | stat-active | none | !nothingLoaded | root JSX | `client/src/pages/admin/AdminHome.tsx:180` |
| Tile | Signed, not live | stat-committed | none | !nothingLoaded | root JSX | `client/src/pages/admin/AdminHome.tsx:181` |
| Tile | In onboarding | stat-onboarding | none | !nothingLoaded | root JSX | `client/src/pages/admin/AdminHome.tsx:182` |
| Tile | Invited in the last 7 days | stat-invited-week | none | !nothingLoaded | root JSX | `client/src/pages/admin/AdminHome.tsx:188` |
| Card | Recent activity | card-recent | none | !nothingLoaded | root JSX | `client/src/pages/admin/AdminHome.tsx:199` |
| Link | All gyms | link-all-gyms | none | !nothingLoaded | root JSX | `client/src/pages/admin/AdminHome.tsx:204` |
| p | not explicit | recent-none | none | recent.length === 0 (true branch); !nothingLoaded | root JSX | `client/src/pages/admin/AdminHome.tsx:215` |
| table | not explicit | none | none | recent.length === 0 (false branch); !nothingLoaded | root JSX | `client/src/pages/admin/AdminHome.tsx:220` |
| Head | not explicit | none | none | recent.length === 0 (false branch); !nothingLoaded | root JSX | `client/src/pages/admin/AdminHome.tsx:221` |
| Col | Gym | none | none | recent.length === 0 (false branch); !nothingLoaded | root JSX | `client/src/pages/admin/AdminHome.tsx:222` |
| Col | Stage | none | none | recent.length === 0 (false branch); !nothingLoaded | root JSX | `client/src/pages/admin/AdminHome.tsx:223` |
| Col | Last change | none | none | recent.length === 0 (false branch); !nothingLoaded | root JSX | `client/src/pages/admin/AdminHome.tsx:224` |
| tbody | not explicit | list-recent | none | recent.length === 0 (false branch); !nothingLoaded | root JSX | `client/src/pages/admin/AdminHome.tsx:226` |
| GymRow | not explicit | {`recent-gym-${row.gymId}`} | none | recent.length === 0 (false branch); !nothingLoaded | root JSX | `client/src/pages/admin/AdminHome.tsx:228` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:268` |
| tr | not explicit | {testId} | onClick={() => router.push(href)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:281` |
| Link | not explicit | none | onClick={(e) => e.stopPropagation()} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:283` |
| Card | Trading | card-trading | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:310` |
| Missing | Cups sold | trading-cups | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:312` |
| Missing | Advertising revenue | trading-advertising | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:313` |
| Missing | Electricity | trading-electricity | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:314` |
| Missing | Settled statements | trading-statements | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:315` |
| p | These four are blanks rather than zeros, and a figure in any of them would be invented. | trading-notice | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:317` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:333` |
| span | not explicit | {`${testId}-unavailable`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:335` |
| Card | Onboarding funnel | card-funnel | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:351` |
| p | Nothing to count yet. | funnel-none | none | summary.counted === 0 (true branch); isLoading (false branch) | root JSX | `client/src/pages/admin/AdminHome.tsx:363` |
| ol | not explicit | funnel | none | summary.counted === 0 (false branch); isLoading (false branch) | root JSX | `client/src/pages/admin/AdminHome.tsx:367` |
| li | not explicit | {`funnel-${row.status}`} | none | summary.counted === 0 (false branch); isLoading (false branch) | root JSX | `client/src/pages/admin/AdminHome.tsx:369` |
| Card | Needs a nudge | card-stalled | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminHome.tsx:418` |
| p | not explicit | stalled-none | none | gyms.length === 0 (true branch); isLoading (false branch) | root JSX | `client/src/pages/admin/AdminHome.tsx:427` |
| table | not explicit | none | none | gyms.length === 0 (false branch); isLoading (false branch) | root JSX | `client/src/pages/admin/AdminHome.tsx:434` |
| Head | not explicit | none | none | gyms.length === 0 (false branch); isLoading (false branch) | root JSX | `client/src/pages/admin/AdminHome.tsx:435` |
| Col | Gym | none | none | gyms.length === 0 (false branch); isLoading (false branch) | root JSX | `client/src/pages/admin/AdminHome.tsx:436` |
| Col | Stage | none | none | gyms.length === 0 (false branch); isLoading (false branch) | root JSX | `client/src/pages/admin/AdminHome.tsx:437` |
| Col | Quiet for | none | none | gyms.length === 0 (false branch); isLoading (false branch) | root JSX | `client/src/pages/admin/AdminHome.tsx:438` |
| tbody | not explicit | list-stalled | none | gyms.length === 0 (false branch); isLoading (false branch) | root JSX | `client/src/pages/admin/AdminHome.tsx:440` |
| GymRow | not explicit | {`stalled-gym-${row.gymId}`} | none | gyms.length === 0 (false branch); isLoading (false branch) | root JSX | `client/src/pages/admin/AdminHome.tsx:442` |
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
| fetchAdminGymList | GET | /admin/gyms${suffix} | `client/src/pages/admin/AdminHome.tsx:89` | `client/src/lib/adminApi.ts:73` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| Link | /admin/gyms/new | `client/src/pages/admin/AdminHome.tsx:158` |
| Link | /admin/gyms | `client/src/pages/admin/AdminHome.tsx:204` |
| router.push | href | `client/src/pages/admin/AdminHome.tsx:281` |
| Link | {href} | `client/src/pages/admin/AdminHome.tsx:283` |
| router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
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
- `client/src/pages/admin/pageState.ts`
- `client/src/pages/admin/adminFunnel.ts`
<!-- /dashboard-workflow-audit:generated -->
