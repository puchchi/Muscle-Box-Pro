# /admin/partners/new

## Reviewed add-partner form

`client/src/pages/admin/AdminPartnerNew.tsx`, heading `admin-partner-new-heading` "Add a partner". `?type=` preselects the
type (default office). `source=office-demo` also prefills name, email and phone and
turns the invite off by default (`:32`).

| Widget | Test ID | Behavior/condition |
| --- | --- | --- |
| Back | `link-back` | `:70` |
| Type | `type-<type>` radios | `:100` |
| Name, email, phone | Child IDs in appendix | Form `partner-form` (`:79`) |
| Invite | `input-send-invite` or `onboarding-note` | "Send the sign-in invite now" for non-onboarding types; gym/franchise show the note (`:121`) |
| Submit / Cancel | `button-create-partner` | "Add partner" (`:135`) |
| Error | `partner-form-error` | `:80` |

After saving, the new partner opens; onboarding types open `?tab=onboarding`; a failed
invite opens `?tab=login&invite=failed` (`:63`). Leaving with typed input asks "You have unsaved changes. Discard them?".

API: `POST /admin/partners`.
Related: [Partners](admin-partners.md), [Partner detail](admin-partners-partner-id.md).

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: `/admin/partners/new`.

Purpose (source header): inferred from route title "/admin/partners/new"; review component body. Page source: `client/src/pages/admin/AdminPartnerNew.tsx`. Permission: route wrapper and component guard; see evidence. Roles: admin (view-as wrappers require separate review).

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| Link | Back to partners | link-back | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminPartnerNew.tsx:75` |
| h1 | Add a partner | admin-partner-new-heading | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminPartnerNew.tsx:79` |
| form | not explicit | partner-form | onSubmit={submit} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminPartnerNew.tsx:84` |
| ErrorPanel | not explicit | partner-form-error | none | problem | root JSX | `client/src/pages/admin/AdminPartnerNew.tsx:85` |
| Card | Who | card-partner-who | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminPartnerNew.tsx:86` |
| fieldset | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminPartnerNew.tsx:88` |
| input | not explicit | {`type-${value}`} | onChange={() => setType(value)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminPartnerNew.tsx:98` |
| FormRow | {partnerNameLabel(type)} | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminPartnerNew.tsx:115` |
| TextInput | not explicit | none | onChange={set("name")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminPartnerNew.tsx:116` |
| FormRow | Email | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminPartnerNew.tsx:118` |
| TextInput | not explicit | none | onChange={set("email")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminPartnerNew.tsx:119` |
| FormRow | Phone | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminPartnerNew.tsx:121` |
| TextInput | not explicit | none | onChange={set("phone")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminPartnerNew.tsx:122` |
| Switch | not explicit | input-send-invite | onCheckedChange={setSendInvite} | inviteNow (true branch) | root JSX | `client/src/pages/admin/AdminPartnerNew.tsx:126` |
| p | A goes through onboarding: terms, machine and agreement. It is saved as a draft and the invite goes out from the Onboarding tab. | onboarding-note | none | inviteNow (false branch) | root JSX | `client/src/pages/admin/AdminPartnerNew.tsx:133` |
| Button | not explicit | button-create-partner | none | disabled={saving} | root JSX | `client/src/pages/admin/AdminPartnerNew.tsx:140` |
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
| p | not explicit | {`error-${htmlFor}`} | none | error | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:31` |
| Input | {ariaLabel} | {`input-${id}`} | onChange={(event) => onChange(event.target.value)}; onPaste={onPaste} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:67` |
| select | not explicit | {`input-${id}`} | onChange={(event) => onChange(event.target.value)} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:101` |
| button | {label} | {testId} | onClick={onClick} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:143` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| createPartner | POST | /admin/partners | `client/src/pages/admin/AdminPartnerNew.tsx:59` | `client/src/lib/partnersApi.ts:47` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| router.push | `/admin/partners/${id}${!inviteNow ? "?tab=onboarding" : unsent ? "?tab=login&invite=failed" : ""}` | `client/src/pages/admin/AdminPartnerNew.tsx:68` |
| Link | /admin/partners | `client/src/pages/admin/AdminPartnerNew.tsx:75` |
| Link | /admin/partners | `client/src/pages/admin/AdminPartnerNew.tsx:144` |
| router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): [admin](admin.md), [admin-partners-partner-id](admin-partners-partner-id.md), [admin-partners-partner-id-view-portal](admin-partners-partner-id-view-portal.md), [admin-partners](admin-partners.md).

### Permission and role checks

| Expression | Evidence |
| --- | --- |

### Read dependencies

- `client/src/pages/admin/AdminPartnerNew.tsx`
- `client/src/pages/admin/useAdminGuard.ts`
- `client/src/pages/admin/AdminShell.tsx`
- `client/src/pages/admin/adminFormat.ts`
- `client/src/pages/admin/machines/consoleHost.ts`
- `client/src/pages/admin/machines/viewer.tsx`
- `client/src/pages/admin/machines/consolePaths.ts`
- `client/src/pages/admin/AdminUi.tsx`
- `client/src/pages/admin/machines/formBits.tsx`
- `client/src/pages/admin/pageState.ts`
<!-- /dashboard-workflow-audit:generated -->
