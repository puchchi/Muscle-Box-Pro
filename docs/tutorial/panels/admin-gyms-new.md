# /admin/gyms/new

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: `/admin/gyms/new`.

Purpose (source header): inferred from route title "/admin/gyms/new"; review component body. Page source: `client/src/pages/admin/AdminInviteGym.tsx`. Permission: route wrapper and component guard; see evidence. Roles: admin (view-as wrappers require separate review).

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| Link | All gyms | link-back-to-gyms | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:83` |
| InviteForm | not explicit | none | onCreated={setResult} | result (false branch) | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:92` |
| div | not explicit | invite-created | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:113` |
| h1 | Gym created | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:114` |
| code | not explicit | invite-url | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:127` |
| Button | not explicit | button-copy-invite-url | onClick={handleCopy} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:133` |
| Row | Expires | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:155` |
| Link | View this gym | link-view-gym | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:160` |
| h1 | Invite a gym | invite-heading | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:275` |
| Form | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:285` |
| form | not explicit | none | onSubmit={form.handleSubmit(onSubmit)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:286` |
| div | not explicit | invite-error | none | serverError | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:288` |
| div | not explicit | deferred-fields-note | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:297` |
| Section | Gym | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:308` |
| TextField | Trade name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:310` |
| Section | Contact for notices | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:319` |
| TextField | Notices email | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:320` |
| TextField | Notices phone | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:321` |
| Section | Commercial terms | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:324` |
| NumberField | Security deposit (₹) | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:328` |
| NumberField | Term (months) | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:329` |
| NumberField | Gym share before milestone (%) | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:330` |
| NumberField | Gym share after milestone (%) | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:331` |
| NumberField | Milestone (cups) | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:332` |
| NumberField | Milestone (net profit, ₹) | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:333` |
| NumberField | Advertising, gym share (%) | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:334` |
| NumberField | Electricity charge (₹ per block) | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:335` |
| NumberField | Electricity block size (cups) | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:336` |
| NumberField | Electricity review window (months) | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:337` |
| NumberField | Settlement (days after month end) | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:338` |
| RadioOption | Standard: nil, on 30 days' notice | radio-early-termination-zero | onChange={() => earlyChargeChoice.choose("zero")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:352` |
| RadioOption | A different amount | radio-early-termination-amount | onChange={() => earlyChargeChoice.choose("amount")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:359` |
| NumberField | Amount (₹) | none | none | earlyChargeChoice.value === "amount" | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:368` |
| RadioOption | Not agreed yet | radio-early-termination-unagreed | onChange={() => earlyChargeChoice.choose("unagreed")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:371` |
| Section | Machine | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:382` |
| TextField | Model | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:386` |
| NumberField | Value (₹) | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:387` |
| Section | Invite | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:390` |
| TextField | Invited by | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:391` |
| Button | not explicit | button-create-gym | none | disabled={isSubmitting} | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:400` |
| Button | Cancel | button-cancel-invite | onClick={() => router.push("/admin/gyms")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:408` |
| div | not explicit | gym-invite-source | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:427` |
| dd | not explicit | source-written-by | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:437` |
| dd | not explicit | source-location | none | source.location | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:444` |
| p | “ ” | source-message | none | source.message | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:451` |
| fieldset | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:513` |
| Input | not explicit | {`input-${name}`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:542` |
| Textarea | not explicit | {`input-${name}`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:568` |
| Input | not explicit | {`input-${name}`} | onBlur={field.onBlur}; onChange={(event) => { const raw = event.target.value; field.onChange(raw === "" ? undefined : event.target.valueAsNumber); }} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:599` |
| input | not explicit | {testId} | onChange={onChange} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:637` |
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
| createGym | POST | /admin/gyms | `client/src/pages/admin/AdminInviteGym.tsx:254` | `client/src/lib/adminApi.ts:133` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| Link | /admin/gyms | `client/src/pages/admin/AdminInviteGym.tsx:83` |
| Link | {`/admin/gyms/${result.gymId}`} | `client/src/pages/admin/AdminInviteGym.tsx:160` |
| Link | /admin/gyms | `client/src/pages/admin/AdminInviteGym.tsx:165` |
| router.push | "/admin/gyms" | `client/src/pages/admin/AdminInviteGym.tsx:412` |
| router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
| router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): [admin-gyms-gym-id](admin-gyms-gym-id.md), [admin-gyms](admin-gyms.md), [admin](admin.md).

### Permission and role checks

| Expression | Evidence |
| --- | --- |

### Read dependencies

- `client/src/pages/admin/AdminInviteGym.tsx`
- `client/src/pages/admin/AdminUi.tsx`
- `client/src/pages/admin/gymInviteLink.ts`
- `client/src/pages/admin/useAdminGuard.ts`
- `client/src/pages/admin/AdminShell.tsx`
- `client/src/pages/admin/adminFormat.ts`
- `client/src/pages/admin/machines/consoleHost.ts`
- `client/src/pages/admin/machines/viewer.tsx`
- `client/src/pages/admin/machines/consolePaths.ts`
<!-- /dashboard-workflow-audit:generated -->
