# /admin/gyms/new

## Reviewed gym invite

`client/src/pages/admin/AdminInviteGym.tsx`. Demo-request prefill (`email`, `tradeName`, `phone`, `name`, `location`,
`message`, `partnerId`) shows `gym-invite-source` "From a demo request" with
`source-written-by`, `source-location`, `source-message`; `partnerId` is submitted.

| Widget | Test ID | Behavior/condition |
| --- | --- | --- |
| Back / heading / note | `link-back-to-gyms`, `invite-heading`, `deferred-fields-note` | `:282` |
| Details | `input-details.tradeName`, `input-details.noticesEmail`, `input-details.noticesPhone` | `:317` |
| Terms | `input-terms.<key>`: securityDepositInr, termMonths, gymSharePctBeforeMilestone, gymSharePctAfterMilestone, milestoneCups, milestoneNetProfitInr, advertisingGymSharePct, electricityInrPerBlock, electricityCupsPerBlock, electricityReviewWindowMonths, settlementDaysAfterMonthEnd, earlyTerminationChargeInr | `:207` |
| Early termination | `radio-early-termination-zero`, `-amount`, `-unagreed` | `:362` |
| Machine / inviter | `input-machine.model`, `input-machine.valueInr`, `input-invitedByName` | `:391` |
| Submit / cancel | `button-create-gym`, `button-cancel-invite` | "Create gym and get link"; `invite-error` (`:409`) |

Success `invite-created` "Gym created": the link is **not emailed**. Use `invite-url`,
`button-copy-invite-url`, `link-view-gym`. Leaving with changes asks to discard
(`:19`). Treat the link as a credential.

API: `POST /admin/gyms`.
Related: [Gyms](admin-gyms.md), [Gym detail](admin-gyms-gym-id.md), [Enquiries](admin-leads.md).

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: `/admin/gyms/new`.

Purpose (source header): inferred from route title "/admin/gyms/new"; review component body. Page source: `client/src/pages/admin/AdminInviteGym.tsx`. Permission: route wrapper and component guard; see evidence. Roles: admin (view-as wrappers require separate review).

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| Link | All gyms | link-back-to-gyms | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:84` |
| InviteForm | not explicit | none | onCreated={setResult} | result (false branch) | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:93` |
| div | not explicit | invite-created | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:114` |
| h1 | Gym created | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:115` |
| code | not explicit | invite-url | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:131` |
| Button | not explicit | button-copy-invite-url | onClick={handleCopy} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:137` |
| Row | Expires | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:159` |
| Link | View this gym | link-view-gym | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:164` |
| h1 | Invite a gym | invite-heading | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:280` |
| Form | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:290` |
| form | not explicit | none | onSubmit={form.handleSubmit(onSubmit)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:291` |
| div | not explicit | invite-error | none | serverError | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:293` |
| div | not explicit | deferred-fields-note | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:302` |
| Section | Gym | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:313` |
| TextField | Trade name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:315` |
| Section | Contact for notices | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:324` |
| TextField | Notices email | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:325` |
| TextField | Notices phone | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:326` |
| Section | Commercial terms | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:329` |
| NumberField | Security deposit (₹) | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:333` |
| NumberField | Term (months) | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:334` |
| NumberField | Gym share before milestone (%) | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:335` |
| NumberField | Gym share after milestone (%) | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:336` |
| NumberField | Milestone (cups) | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:337` |
| NumberField | Milestone (net profit, ₹) | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:338` |
| NumberField | Advertising, gym share (%) | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:339` |
| NumberField | Electricity reimbursement (₹ per block) | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:340` |
| NumberField | Electricity block size (cups) | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:341` |
| NumberField | Electricity review window (months) | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:342` |
| NumberField | Settlement (days after month end) | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:343` |
| RadioOption | Standard: nil, on 30 days' notice | radio-early-termination-zero | onChange={() => earlyChargeChoice.choose("zero")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:357` |
| RadioOption | A different amount | radio-early-termination-amount | onChange={() => earlyChargeChoice.choose("amount")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:364` |
| NumberField | Amount (₹) | none | none | earlyChargeChoice.value === "amount" | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:373` |
| RadioOption | Not agreed yet | radio-early-termination-unagreed | onChange={() => earlyChargeChoice.choose("unagreed")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:376` |
| Section | Machine | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:387` |
| TextField | Model | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:391` |
| NumberField | Value (₹) | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:392` |
| Section | Invite | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:395` |
| TextField | Invited by | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:396` |
| Button | not explicit | button-create-gym | none | disabled={isSubmitting} | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:405` |
| Button | Cancel | button-cancel-invite | onClick={() => confirmLeave() && router.push("/admin/gyms")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:413` |
| div | not explicit | gym-invite-source | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:432` |
| dd | not explicit | source-written-by | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:442` |
| dd | not explicit | source-location | none | source.location | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:449` |
| p | “ ” | source-message | none | source.message | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:456` |
| fieldset | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:518` |
| Input | not explicit | {`input-${name}`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:547` |
| Textarea | not explicit | {`input-${name}`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:573` |
| Input | not explicit | {`input-${name}`} | onBlur={field.onBlur}; onChange={(event) => { const raw = event.target.value; field.onChange(raw === "" ? undefined : event.target.valueAsNumber); }} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:604` |
| input | not explicit | {testId} | onChange={onChange} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteGym.tsx:642` |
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
| createGym | POST | /admin/gyms | `client/src/pages/admin/AdminInviteGym.tsx:259` | `client/src/lib/adminApi.ts:133` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| Link | /admin/gyms | `client/src/pages/admin/AdminInviteGym.tsx:84` |
| Link | {`/admin/gyms/${result.gymId}`} | `client/src/pages/admin/AdminInviteGym.tsx:120` |
| Link | {`/admin/gyms/${result.gymId}`} | `client/src/pages/admin/AdminInviteGym.tsx:164` |
| Link | /admin/gyms | `client/src/pages/admin/AdminInviteGym.tsx:169` |
| router.push | "/admin/gyms" | `client/src/pages/admin/AdminInviteGym.tsx:417` |
| router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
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
- `client/src/pages/admin/pageState.ts`
- `client/src/pages/admin/AdminShell.tsx`
- `client/src/pages/admin/adminFormat.ts`
- `client/src/pages/admin/machines/consoleHost.ts`
- `client/src/pages/admin/machines/viewer.tsx`
- `client/src/pages/admin/machines/consolePaths.ts`
<!-- /dashboard-workflow-audit:generated -->
