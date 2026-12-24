# /admin/franchises/new

## Reviewed franchise invite

`client/src/pages/admin/AdminInviteFranchise.tsx`, heading `franchise-invite-heading` "Invite a franchise". Prefill comes from
`application`, `email`, `phone`, `tier`, `applicant`, `company`, `partnerId`; a source
block shows `franchise-invite-source`, `source-applicant`, `source-company`.

| Widget | Test ID | Behavior/condition |
| --- | --- | --- |
| Back | `link-back-to-franchises` | "All franchises" (`:75`) |
| Note | `franchise-deferred-note` | `:257` |
| Tier | `tier-<id>` | Rewrites investment and machine allocation (`:279`) |
| Fields | `input-<name>`: investmentInr, machineAllocation, contactName, legalEntityName, tradeName, entityType, noticesEmail, noticesPhone, sourceApplicationId | `:327` |
| Submit / cancel | `button-create-franchise`, `button-cancel-franchise-invite` | "Create franchise and get link"; errors in `franchise-invite-error` (`:381`) |

Success `franchise-invite-created` says whether the email was sent or "did not go
out"; `franchise-invite-url`, `button-copy-franchise-invite-url`,
`link-view-franchise`, "Back to all franchises" (`:100`).
Leaving or cancelling with changes asks to discard (`:23`). Treat
the link as a credential: do not show a live one.

API: create franchise (`createFranchise`, `adminFranchiseApi.ts`).
Related: [Franchises](admin-franchises.md), [Enquiries](admin-leads.md).

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: `/admin/franchises/new`.

Purpose (source header): inferred from route title "/admin/franchises/new"; review component body. Page source: `client/src/pages/admin/AdminInviteFranchise.tsx`. Permission: route wrapper and component guard; see evidence. Roles: admin (view-as wrappers require separate review).

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| Link | All franchises | link-back-to-franchises | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:72` |
| InviteForm | not explicit | none | onCreated={setResult} | result (false branch) | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:81` |
| div | not explicit | franchise-invite-created | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:100` |
| h1 | Franchise created | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:101` |
| code | not explicit | franchise-invite-url | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:115` |
| Button | not explicit | button-copy-franchise-invite-url | onClick={handleCopy} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:121` |
| Row | Expires | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:138` |
| Row | Emailed | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:139` |
| Link | View this franchise | link-view-franchise | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:144` |
| h1 | Invite a franchise | franchise-invite-heading | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:232` |
| Form | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:242` |
| form | not explicit | none | onSubmit={form.handleSubmit(onSubmit)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:243` |
| div | not explicit | franchise-invite-error | none | serverError | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:245` |
| div | not explicit | franchise-deferred-note | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:255` |
| Section | Tier | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:266` |
| button | not explicit | {`tier-${option.id}`} | onClick={() => chooseTier(option.id)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:269` |
| Section | Commercial terms | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:298` |
| NumberField | Investment | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:302` |
| NumberField | Machines to start | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:309` |
| Section | Franchisee | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:316` |
| TextField | Contact name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:318` |
| TextField | Legal entity name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:325` |
| TextField | Trade name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:332` |
| SelectField | Entity type | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:339` |
| Section | Contact for notices | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:348` |
| TextField | Notices email | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:349` |
| TextField | Notices phone | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:355` |
| Section | Converting an application | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:358` |
| TextField | Application id | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:366` |
| Button | not explicit | button-create-franchise | none | disabled={isSubmitting} | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:377` |
| Button | Cancel | button-cancel-franchise-invite | onClick={() => confirmLeave() && router.push("/admin/franchises")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:385` |
| div | not explicit | franchise-invite-source | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:415` |
| dd | not explicit | source-applicant | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:425` |
| dd | not explicit | source-company | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:431` |
| fieldset | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:455` |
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
| Input | not explicit | {`input-${name}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:58` |
| Input | not explicit | {`input-${name}`} | onBlur={field.onBlur}; onChange={(event) => { const raw = event.target.value; field.onChange(raw === "" ? undefined : event.target.valueAsNumber); }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:109` |
| Textarea | not explicit | {`input-${name}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:151` |
| Input | not explicit | {`input-${name}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:191` |
| select | not explicit | {`input-${name}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:230` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| createFranchise | POST | wrapper; trace body | `client/src/pages/admin/AdminInviteFranchise.tsx:210` | `client/src/lib/adminFranchiseApi.ts:200` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| Link | /admin/franchises | `client/src/pages/admin/AdminInviteFranchise.tsx:72` |
| Link | {`/admin/franchises/${result.franchiseId}`} | `client/src/pages/admin/AdminInviteFranchise.tsx:144` |
| Link | /admin/franchises | `client/src/pages/admin/AdminInviteFranchise.tsx:152` |
| router.push | "/admin/franchises" | `client/src/pages/admin/AdminInviteFranchise.tsx:389` |
| router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): [admin-franchises-franchise-id](admin-franchises-franchise-id.md), [admin-franchises](admin-franchises.md), [admin](admin.md).

### Permission and role checks

| Expression | Evidence |
| --- | --- |

### Read dependencies

- `client/src/pages/admin/AdminInviteFranchise.tsx`
- `client/src/pages/admin/AdminUi.tsx`
- `client/src/pages/admin/franchiseInviteLink.ts`
- `client/src/pages/admin/useAdminGuard.ts`
- `client/src/pages/admin/pageState.ts`
- `client/src/pages/admin/AdminShell.tsx`
- `client/src/pages/admin/adminFormat.ts`
- `client/src/pages/admin/machines/consoleHost.ts`
- `client/src/pages/admin/machines/viewer.tsx`
- `client/src/pages/admin/machines/consolePaths.ts`
- `client/src/pages/admin/adminFields.tsx`
<!-- /dashboard-workflow-audit:generated -->
