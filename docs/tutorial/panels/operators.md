# Operators

## Reviewed purpose and behaviour

Operator logins for machines. Admin `/admin/operators`; append `/operators` to the other console bases in [roles](../roles.md). Page gate `operators.view`; add/edit/password/on-off need `operators.edit` (`client/src/pages/admin/AdminMachineOperators.tsx:57`).

Table `operators-table`: Operator, Franchise (admin), Machines, Status, Last sign-in, Actions; `row-operator-<id>`, `operator-status-<id>` "Active" / "Turned off".

| Action | Test ID | Behaviour |
| --- | --- | --- |
| Add operator | `button-add-operator` | Opens `operator-dialog` (`:122`) |
| Edit / Password | `edit-operator-<id>`, `password-operator-<id>` | Dialogs |
| Turn on | `enable-operator-<id>` | Immediate, no confirm |
| Turn off | `disable-operator-<id>` | `operator-disable-dialog`: optional reason (200), `button-confirm-disable` |

**Add/edit**: Name; "Works for" (admin adding; default "MBP"; changing it clears machines; `operator-franchise-error` has "Try again"); Operator ID (suggested until you type; 3–32 lowercase letters, digits, underscore); Password with `button-make-password` "Make one"; Email; Mobile; `operator-machines` picker (`operator-dialog-machines-error` has retry); `button-save-operator` "Add operator" / "Save". Closing with Esc, outside click or X after edits asks to discard; the footer Cancel does not (`machines/MachinesUi.tsx:515`).

**Password**: `operator-password-dialog`, `button-save-password` "Change password". **Credentials** are shown once in `operator-credentials` (`credentials-id`, `credentials-password`, `button-copy-credentials` "Copy details", `button-credentials-done` "Done").

Errors: `operators-error`, `operators-machines-error` with retry (`:130-131`). Notice: `operators-notice`.

API: `fetchOperators`, `fetchAllMachines`, `fetchSuggestedOperatorId`, `createOperator`, `updateOperator`, `setOperatorPassword`, `setOperatorDisabled`.

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `operators`; admin /admin/operators, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): Operators are the people who refill and test your machines. Each one only sees the machines you give them.. Page source: `client/src/pages/admin/AdminMachineOperators.tsx`. Permission: "operators.view". Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| MachinesHeader | Operators | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:117` |
| Button | Add operator | button-add-operator | onClick={() => open({ kind: "add" })} | canEdit | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:122` |
| ProblemPanel | not explicit | operators-error | onRetry={() => void load()} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:130` |
| ProblemPanel | not explicit | operators-machines-error | onRetry={() => void loadMachines()} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:131` |
| SuccessPanel | not explicit | operators-notice | none | notice | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:134` |
| CredentialsPanel | not explicit | none | onDone={() => setCredentials(null)} | credentials | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:137` |
| DataTable | not explicit | operators-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:139` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:140` |
| tr | not explicit | {`row-operator-${id}`} | none | operators.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:159` |
| MachineList | {label} | none | none | operators.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:169` |
| MachineList | {label} | none | none | operators.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:174` |
| Pill | not explicit | {`operator-status-${id}`} | none | operators.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:177` |
| span | {formatIstStamp(o.lastLoginAt)} | none | none | o.lastLoginAt (true branch); operators.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:185` |
| ActionLink | Edit | {`edit-operator-${id}`} | onClick={() => open({ kind: "edit", operator: o })} | canEdit; operators.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:190` |
| ActionLink | Change password | {`password-operator-${id}`} | onClick={() => open({ kind: "password", operator: o })} | canEdit; operators.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:193` |
| ActionLink | Turn on | {`enable-operator-${id}`} | onClick={() => void enable(o)} | o.status === "disabled" (true branch); canEdit; operators.length === 0 (false branch); disabled={busy === id} | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:197` |
| ActionLink | Turn off | {`disable-operator-${id}`} | onClick={() => { clearMessages(); setDisabling(o); }} | o.status === "disabled" (false branch); canEdit; operators.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:201` |
| OperatorDialog | not explicit | none | onRetryMachines={() => void loadMachines()}; onClose={() => setEditing(null)}; onCreated={(created, password) => { setEditing(null); setOperators((list) => [created, ...list]); setCredentials({ name: created.name, operatorId: created.operatorId, password, isNew: true }); }}; onSaved={(saved) => { setEditing(null); replace(saved); setNotice(`${saved.name} is saved.`); }} | (editing?.kind === "add" \|\| editing?.kind === "edit") | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:223` |
| PasswordDialog | not explicit | none | onClose={() => setEditing(null)}; onDone={(saved, password) => { setEditing(null); replace(saved); setCredentials({ name: saved.name, operatorId: saved.operatorId, password, isNew: false }); }} | editing?.kind === "password" | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:244` |
| DisableDialog | not explicit | none | onClose={() => setDisabling(null)}; onDone={(saved) => { setDisabling(null); replace(saved); setNotice(`${saved.name} is turned off and signed out.`); }} | disabling | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:256` |
| Col | Operator | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:275` |
| Col | Franchise | none | none | as === "admin" | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:276` |
| Col | Machines | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:277` |
| Col | Status | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:278` |
| Col | Last sign-in | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:279` |
| Col | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:280` |
| button | not explicit | {testId} | onClick={onClick} | disabled={disabled} | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:321` |
| div | not explicit | operator-credentials | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:341` |
| dd | not explicit | credentials-id | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:350` |
| dd | not explicit | credentials-password | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:354` |
| Button | not explicit | button-copy-credentials | onClick={() => { void navigator.clipboard?.writeText(text).then(() => setCopied(true)); }} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:359` |
| Button | Done | button-credentials-done | onClick={onDone} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:371` |
| FormRow | Password | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:412` |
| TextInput | not explicit | none | onChange={onChange} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:415` |
| Button | Make one | button-make-password | onClick={() => onChange(makePassword())} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:417` |
| MachineDialog | {adding ? "Add operator" : `Edit ${operator.name}`} | operator-dialog | onClose={onClose} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:550` |
| Button | not explicit | button-save-operator | onClick={() => void save()} | disabled={saving} | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:565` |
| ProblemPanel | not explicit | operator-dialog-error | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:572` |
| FormRow | Name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:574` |
| TextInput | not explicit | none | onChange={(v) => set("name", v)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:575` |
| FormRow | Works for | none | none | as === "admin" && adding | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:578` |
| FranchiseSelect | not explicit | none | onChange={(v) => setValues((current) => ({ ...current, franchiseId: v, machines: [] }))} | as === "admin" && adding | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:579` |
| FormRow | Operator ID | none | none | adding | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:588` |
| TextInput | not explicit | none | onChange={(v) => { const next = v.toLowerCase(); setIdTyped(next !== ""); set("operatorId", next); }} | adding | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:589` |
| PasswordField | not explicit | none | onChange={(v) => set("password", v)} | adding | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:603` |
| FormRow | Email (optional) | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:613` |
| TextInput | not explicit | none | onChange={(v) => set("email", v)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:614` |
| FormRow | Mobile (optional) | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:616` |
| TextInput | not explicit | none | onChange={(v) => set("phone", v)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:617` |
| ProblemPanel | not explicit | operator-dialog-machines-error | onRetry={onRetryMachines} | machinesProblem (true branch) | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:625` |
| MachinePicker | not explicit | operator-machines | onChange={(sns) => set("machines", sns)} | pickable.length === 0 (false branch); machinesProblem (false branch) | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:629` |
| FieldError | not explicit | error-operator-machines | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:631` |
| MachineDialog | {`New password for ${operator.name}`} | operator-password-dialog | onClose={onClose} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:671` |
| Button | not explicit | button-save-password | onClick={() => void save()} | disabled={busy} | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:681` |
| ProblemPanel | not explicit | operator-password-error | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:688` |
| PasswordField | not explicit | none | onChange={setPassword} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:689` |
| NativeSelect | not explicit | none | onChange={onChange} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:705` |
| p | Couldn&apos;t load franchises. | operator-franchise-error | none | choices?.error | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:712` |
| button | Try again | none | onClick={choices.retry} | choices?.error | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:714` |
| MachineDialog | {`Turn off ${operator.name}?`} | operator-disable-dialog | onClose={onClose} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:750` |
| Button | not explicit | button-confirm-disable | onClick={() => void confirm()} | disabled={busy} | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:759` |
| ProblemPanel | not explicit | operator-disable-error | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:766` |
| FormRow | Reason (optional) | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:767` |
| TextInput | not explicit | none | onChange={setReason} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineOperators.tsx:768` |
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
| span | not explicit | shell-brand-role | none | label | dependency candidate | `client/src/pages/admin/machines/MachinesShell.tsx:134` |
| div | not explicit | machines-no-access | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesShell.tsx:173` |
| Shell | not explicit | none | onSignOut={registration?.onSignOut} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesShell.tsx:226` |
| div | {group.label} | {`machines-nav-group-${i}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesShell.tsx:259` |
| Link | not explicit | {`machines-tab-${id}`} | onClick={onNavigate} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| span | not explicit | badge-new-feedback | none | id === "feedback" && newFeedback > 0 | dependency candidate | `client/src/pages/admin/machines/MachinesShell.tsx:280` |
| Link | not explicit | link-back-to-admin | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| button | Open menu | button-open-menu | onClick={() => setMenuOpen(true)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesShell.tsx:341` |
| Link | not explicit | link-site-home | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| Link | not explicit | link-site-home | none | !bare | dependency candidate | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| ShellTopBar | not explicit | none | onSignOut={handleSignOut} | !bare | dependency candidate | `client/src/pages/admin/machines/MachinesShell.tsx:393` |
| Crumb | Details | none | none | section === "account" (true branch); !bare | dependency candidate | `client/src/pages/admin/machines/MachinesShell.tsx:403` |
| Crumb | {crumbItem.label} | none | none | crumbGroup && crumbItem; section === "account" (false branch); !bare | dependency candidate | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| Sheet | not explicit | none | onOpenChange={setMenuOpen} | !bare | dependency candidate | `client/src/pages/admin/machines/MachinesShell.tsx:420` |
| p | not explicit | drawer-account | none | !bare | dependency candidate | `client/src/pages/admin/machines/MachinesShell.tsx:425` |
| NavGroups | not explicit | none | onNavigate={() => setMenuOpen(false)} | !bare | dependency candidate | `client/src/pages/admin/machines/MachinesShell.tsx:431` |
| nav | Breadcrumb | shell-crumb | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/ShellTopBar.tsx:17` |
| Link | not explicit | shell-crumb-group | none | href (true branch) | dependency candidate | `client/src/pages/admin/ShellTopBar.tsx:19` |
| span | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/ShellTopBar.tsx:56` |
| span | {name} | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/ShellTopBar.tsx:57` |
| button | Sign out | button-signout | onClick={onClick} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/ShellTopBar.tsx:68` |
| button | {`Account menu for ${name}`} | button-account-menu | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/ShellTopBar.tsx:97` |
| AccountChip | not explicit | {nameTestId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/ShellTopBar.tsx:103` |
| span | not explicit | account-note | none | note | dependency candidate | `client/src/pages/admin/ShellTopBar.tsx:113` |
| Link | Account details | menu-account | none | accountHref | dependency candidate | `client/src/pages/admin/ShellTopBar.tsx:121` |
| DropdownMenuItem | Sign out | button-signout | onSelect={onSignOut} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/ShellTopBar.tsx:127` |
| button | {`Switch to ${PORTAL_NAME[role]}`} | button-switch-portal | onClick={() => { switchPartnerPortal(role); forgetVerifiedViewer(); router.push(signedInHome(role)); }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/ShellTopBar.tsx:150` |
| AccountMenu | not explicit | none | onSignOut={onSignOut} | accountMenu && name (true branch) | dependency candidate | `client/src/pages/admin/ShellTopBar.tsx:196` |
| AccountChip | not explicit | {nameTestId} | none | name; accountMenu && name (false branch) | dependency candidate | `client/src/pages/admin/ShellTopBar.tsx:199` |
| SignOutButton | not explicit | none | onClick={onSignOut} | accountMenu && name (false branch) | dependency candidate | `client/src/pages/admin/ShellTopBar.tsx:200` |
| p | not explicit | {`error-${htmlFor}`} | none | error | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:31` |
| Input | {ariaLabel} | {`input-${id}`} | onChange={(event) => onChange(event.target.value)}; onPaste={onPaste} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:67` |
| select | not explicit | {`input-${id}`} | onChange={(event) => onChange(event.target.value)} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:101` |
| button | {label} | {testId} | onClick={onClick} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:143` |
| p | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:15` |
| Input | {`${label} date`} | {`${testId}-date`} | onChange={(event) => onChange(event.target.value ? `${event.target.value}T${time \|\| "00:00"}` : "")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:39` |
| Input | {`${label} time`} | {`${testId}-time`} | onChange={(event) => onChange(`${date}T${event.target.value \|\| "00:00"}`)} | disabled={!date} | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:47` |
| FieldError | not explicit | {`error-${testId}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:57` |
| TimeField | {label} | {testId} | onChange={onChange} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:80` |
| button | {`End ${length} ${from}`} | {`${testId}-plus-${months}`} | onClick={() => onChange(quickEnd(start, months, Date.now()))} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:83` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:126` |
| Input | Find a machine | none | onChange={(event) => setQuery(event.target.value)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:128` |
| input | not explicit | none | onChange={() => toggle(m.sn)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:141` |
| span | not explicit | {`picker-owner-${m.sn}`} | none | showOwner | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:146` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:186` |
| input | All machines | {`${testId}-all`} | onChange={() => onChange({ allMachines: true, sns })} | admin | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:191` |
| input | Chosen machines | {`${testId}-chosen`} | onChange={() => onChange({ allMachines: false, sns })} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:203` |
| MachinePicker | not explicit | {`${testId}-picker`} | onChange={(next) => onChange({ allMachines: false, sns: next })} | !allMachines | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:214` |
| FieldError | not explicit | {`error-${testId}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:215` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:238` |
| Input | Find a good | none | onChange={(event) => setQuery(event.target.value)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:240` |
| input | not explicit | {`${testId}-${g.goodsId}`} | onChange={() => toggle(g.goodsId)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:253` |
| Pill | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:20` |
| SelectFilter | Franchise | filter-franchise | onChange={onFranchise} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:113` |
| SelectFilter | Partner | filter-partner | onChange={onPartner} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:120` |
| p | Couldn&apos;t load franchises and partners. | owner-choices-error | none | choices?.error | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:128` |
| button | Try again | owner-choices-retry | onClick={choices.retry} | choices?.error | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:130` |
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
| fetchAllMachines | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/AdminMachineOperators.tsx:71` | `client/src/lib/adminMachineApi.ts:133` |
| createOperator | POST | wrapper; trace body | `client/src/pages/admin/AdminMachineOperators.tsx:521` | `client/src/lib/operatorsApi.ts:51` |
| fetchOperators | GET | wrapper; trace body | `client/src/pages/admin/AdminMachineOperators.tsx:78` | `client/src/lib/operatorsApi.ts:40` |
| fetchSuggestedOperatorId | GET | ${base(as)}/suggested-id${query} | `client/src/pages/admin/AdminMachineOperators.tsx:504` | `client/src/lib/operatorsApi.ts:45` |
| setOperatorDisabled | PUT | ${one(as, operatorId)}/disabled | `client/src/pages/admin/AdminMachineOperators.tsx:108` | `client/src/lib/operatorsApi.ts:59` |
| setOperatorPassword | PUT | ${one(as, operatorId)}/password | `client/src/pages/admin/AdminMachineOperators.tsx:660` | `client/src/lib/operatorsApi.ts:56` |
| updateOperator | PATCH | wrapper; trace body | `client/src/pages/admin/AdminMachineOperators.tsx:540` | `client/src/lib/operatorsApi.ts:53` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |
| fetchOwnerChoices | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/ownerBits.tsx:75` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:133` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| consoleHref | role | `client/src/pages/admin/machines/MachinesShell.tsx:73` |
| consoleHref | viewer.role, s.href | `client/src/pages/admin/machines/MachinesShell.tsx:156` |
| ConsoleLink | / | `client/src/pages/admin/machines/MachinesShell.tsx:176` |
| Link | {href} | `client/src/pages/admin/machines/MachinesShell.tsx:266` |
| Link | {back.href} | `client/src/pages/admin/machines/MachinesShell.tsx:299` |
| Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:351` |
| a | #main-content | `client/src/pages/admin/machines/MachinesShell.tsx:360` |
| Link | / | `client/src/pages/admin/machines/MachinesShell.tsx:370` |
| consoleHref | "partner", "/account" | `client/src/pages/admin/machines/MachinesShell.tsx:400` |
| Crumb | {crumbGroup.items[0]?.href} | `client/src/pages/admin/machines/MachinesShell.tsx:405` |
| consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| Link | {`/admin/partners/${encodeURIComponent(partnerId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:49` |
| Link | {`/admin/franchises/${encodeURIComponent(franchiseId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:58` |
| ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): none resolved; inspect expressions above.

### Permission and role checks

| Expression | Evidence |
| --- | --- |
| as: OperatorManager = session.role === "admin" ? "admin" : session.role === "partner" ? "partner" : "franchise" | `client/src/pages/admin/AdminMachineOperators.tsx:56` |
| session.role === "admin" | `client/src/pages/admin/AdminMachineOperators.tsx:56` |
| session.role === "partner" | `client/src/pages/admin/AdminMachineOperators.tsx:56` |
| canEdit = session.can.has("operators.edit") | `client/src/pages/admin/AdminMachineOperators.tsx:57` |
| session.can.has("operators.edit") | `client/src/pages/admin/AdminMachineOperators.tsx:57` |

### Read dependencies

- `client/src/pages/admin/AdminMachineOperators.tsx`
- `client/src/pages/admin/AdminShell.tsx`
- `client/src/pages/admin/adminFormat.ts`
- `client/src/pages/admin/machines/consoleHost.ts`
- `client/src/pages/admin/machines/viewer.tsx`
- `client/src/pages/admin/useAdminGuard.ts`
- `client/src/pages/admin/machines/consolePaths.ts`
- `client/src/pages/admin/AdminUi.tsx`
- `client/src/pages/admin/machines/MachinesShell.tsx`
- `client/src/pages/admin/machines/ConsoleLink.tsx`
- `client/src/pages/admin/ShellTopBar.tsx`
- `client/src/pages/admin/machines/newFeedbackCount.ts`
- `client/src/pages/admin/machines/formBits.tsx`
- `client/src/pages/admin/machines/scopeBits.tsx`
- `client/src/pages/admin/machines/quickEnd.ts`
- `client/src/pages/admin/machines/ownerBits.tsx`
- `client/src/pages/admin/machines/MachinesUi.tsx`
- `client/src/pages/admin/pageState.ts`
- `client/src/pages/admin/machines/ownerRules.ts`
<!-- /dashboard-workflow-audit:generated -->
