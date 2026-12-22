# /admin/franchises/new

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: `/admin/franchises/new`.

Purpose (source header): inferred from route title "/admin/franchises/new"; review component body. Page source: `client/src/pages/admin/AdminInviteFranchise.tsx`. Permission: route wrapper and component guard; see evidence. Roles: admin (view-as wrappers require separate review).

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| Link | All franchises | link-back-to-franchises | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:71` |
| InviteForm | not explicit | none | onCreated={setResult} | result (false branch) | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:80` |
| div | not explicit | franchise-invite-created | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:99` |
| h1 | Franchise created | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:100` |
| code | not explicit | franchise-invite-url | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:114` |
| Button | not explicit | button-copy-franchise-invite-url | onClick={handleCopy} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:120` |
| Row | Expires | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:137` |
| Row | Emailed | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:138` |
| Link | View this franchise | link-view-franchise | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:143` |
| h1 | Invite a franchise | franchise-invite-heading | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:230` |
| Form | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:240` |
| form | not explicit | none | onSubmit={form.handleSubmit(onSubmit)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:241` |
| div | not explicit | franchise-invite-error | none | serverError | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:243` |
| div | not explicit | franchise-deferred-note | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:253` |
| Section | Tier | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:264` |
| button | not explicit | {`tier-${option.id}`} | onClick={() => chooseTier(option.id)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:267` |
| Section | Commercial terms | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:296` |
| NumberField | Investment | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:300` |
| NumberField | Machines to start | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:307` |
| Section | Franchisee | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:314` |
| TextField | Contact name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:316` |
| TextField | Legal entity name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:323` |
| TextField | Trade name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:330` |
| SelectField | Entity type | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:337` |
| Section | Contact for notices | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:346` |
| TextField | Notices email | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:347` |
| TextField | Notices phone | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:353` |
| Section | Converting an application | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:356` |
| TextField | Application id | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:364` |
| Button | not explicit | button-create-franchise | none | disabled={isSubmitting} | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:375` |
| Button | Cancel | button-cancel-franchise-invite | onClick={() => router.push("/admin/franchises")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:383` |
| div | not explicit | franchise-invite-source | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:413` |
| dd | not explicit | source-applicant | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:423` |
| dd | not explicit | source-company | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:429` |
| fieldset | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInviteFranchise.tsx:453` |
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
| Input | not explicit | {`input-${name}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:58` |
| Input | not explicit | {`input-${name}`} | onBlur={field.onBlur}; onChange={(event) => { const raw = event.target.value; field.onChange(raw === "" ? undefined : event.target.valueAsNumber); }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:109` |
| Textarea | not explicit | {`input-${name}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:151` |
| Input | not explicit | {`input-${name}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:191` |
| select | not explicit | {`input-${name}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:230` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| createFranchise | POST | wrapper; trace body | `client/src/pages/admin/AdminInviteFranchise.tsx:208` | `client/src/lib/adminFranchiseApi.ts:190` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| Link | /admin/franchises | `client/src/pages/admin/AdminInviteFranchise.tsx:71` |
| Link | {`/admin/franchises/${result.franchiseId}`} | `client/src/pages/admin/AdminInviteFranchise.tsx:143` |
| Link | /admin/franchises | `client/src/pages/admin/AdminInviteFranchise.tsx:151` |
| router.push | "/admin/franchises" | `client/src/pages/admin/AdminInviteFranchise.tsx:387` |
| router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
- `client/src/pages/admin/AdminShell.tsx`
- `client/src/pages/admin/adminFormat.ts`
- `client/src/pages/admin/machines/consoleHost.ts`
- `client/src/pages/admin/machines/viewer.tsx`
- `client/src/pages/admin/machines/consolePaths.ts`
- `client/src/pages/admin/adminFields.tsx`
<!-- /dashboard-workflow-audit:generated -->
