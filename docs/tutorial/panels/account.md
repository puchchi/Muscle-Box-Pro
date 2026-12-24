# Account

## Reviewed partner account page

`client/src/pages/admin/AdminAccount.tsx`, title "Account details". Only a signed-in partner who is not being viewed
as gets the content; anyone else sees the no-access state (`:11`).
Reached from the account menu, not a sidebar tab (`:400`).

| Widget | Test ID | Behavior/condition |
| --- | --- | --- |
| Your details | `card-account-details` | Name, Type, Email, Account ID, read-only; "To change any of these, contact MuscleBoxPro." (`:29`) |
| Payout bank account | `card-payout-account` | Shared editor; see below (`:8`) |

Payout card (`client/src/pages/gym/PayoutAccountCard.tsx`):

- States: `payout-account-loading`, `payout-account-error` with
  `button-retry-payout-account`, `payout-account-empty` with
  `button-add-payout-account`, or `payout-account-summary`.
- Add or change: "Add bank account" / "Change bank account" dialog with
  `input-account-holder`, `input-account-number`, `input-confirm-account-number`,
  `input-ifsc`, `radio-account-type-<option>`; `button-save-payout-account`
  ("Save account" / "Replace account"), `button-cancel-payout-account`,
  `payout-form-error` (`:377`). Closing it or
  leaving with typed input asks first.
- `button-change-payout-account` "Change". `button-remove-payout-account` "Remove"
  opens "Remove this bank account?" with "Keep it" and
  `button-confirm-remove-payout-account` "Remove account"; failure shows
  `payout-removal-error` (`:207`).

API: `GET`, `PUT`, `DELETE /gym/payout-account`. Use synthetic bank details in videos.
Related: [Partner portal](partner-dashboard.md).

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `account`; admin /admin/account, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): Who we have on file, and where your payout is sent.. Page source: `client/src/pages/admin/AdminAccount.tsx`. Permission: read page guard. Roles: partner only, not view-as; other roles see NoAccess.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| MachinesHeader | Account details | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminAccount.tsx:26` |
| Card | Your details | card-account-details | none | own (true branch) | root JSX | `client/src/pages/admin/AdminAccount.tsx:29` |
| Row | Name | none | none | own (true branch) | root JSX | `client/src/pages/admin/AdminAccount.tsx:31` |
| Row | Type | none | none | own (true branch) | root JSX | `client/src/pages/admin/AdminAccount.tsx:32` |
| Row | Email | none | none | session.email; own (true branch) | root JSX | `client/src/pages/admin/AdminAccount.tsx:33` |
| Row | Account ID | none | none | session.partnerId; own (true branch) | root JSX | `client/src/pages/admin/AdminAccount.tsx:34` |
| PayoutAccountCard | not explicit | none | onFormOpenChange={setAdding} | own (true branch) | root JSX | `client/src/pages/admin/AdminAccount.tsx:38` |
| Card | Bank account | card-payout-account | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:113` |
| div | not explicit | payout-account-loading | none | account.isPending (true branch) | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:115` |
| div | not explicit | payout-account-error | none | account.isError (true branch); account.isPending (false branch) | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:120` |
| Button | Try again | button-retry-payout-account | onClick={() => account.refetch()} | account.isError (true branch); account.isPending (false branch) | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:124` |
| AccountOnFile | not explicit | none | onChange={() => onFormOpenChange(true)}; onRemove={() => setConfirmingRemoval(true)} | onFile (true branch); account.isError (false branch); account.isPending (false branch) | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:135` |
| div | not explicit | payout-account-empty | none | onFile (false branch); account.isError (false branch); account.isPending (false branch) | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:142` |
| Button | Add bank account | button-add-payout-account | onClick={() => onFormOpenChange(true)} | !readOnly; onFile (false branch); account.isError (false branch); account.isPending (false branch) | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:147` |
| Dialog | not explicit | none | onOpenChange={(open) => (open ? onFormOpenChange(true) : closeForm())} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:161` |
| PayoutAccountForm | not explicit | none | onCancel={closeForm}; onDirtyChange={setDirty}; onSaved={async () => { onFormOpenChange(false); await queryClient.invalidateQueries({ queryKey: GYM_PAYOUT_ACCOUNT_QUERY_KEY }); }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:171` |
| AlertDialog | not explicit | none | onOpenChange={(open) => { setConfirmingRemoval(open); if (!open) removal.reset(); }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:183` |
| FormAlert | not explicit | payout-removal-error | none | removal.isError | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:199` |
| AlertDialogAction | not explicit | button-confirm-remove-payout-account | onClick={(event) => { event.preventDefault(); removal.mutate(); }} | disabled={removal.isPending} | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:208` |
| div | not explicit | payout-account-summary | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:245` |
| Row | Account holder | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:250` |
| Row | Account | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:251` |
| Row | IFSC | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:252` |
| Row | Type | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:253` |
| Button | Change | button-change-payout-account | onClick={onChange} | !readOnly | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:260` |
| Button | Remove | button-remove-payout-account | onClick={onRemove} | !readOnly | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:269` |
| Form | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:361` |
| form | not explicit | none | onSubmit={form.handleSubmit((values) => save.mutate(values))} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:362` |
| FormAlert | not explicit | payout-form-error | none | save.isError && !hasFieldErrors | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:374` |
| Input | not explicit | input-account-holder | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:384` |
| Input | not explicit | input-account-number | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:409` |
| Input | not explicit | input-confirm-account-number | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:434` |
| Input | not explicit | input-ifsc | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:456` |
| fieldset | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:479` |
| input | not explicit | {`radio-account-type-${option}`} | onChange={() => field.onChange(option)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:494` |
| Button | Cancel | button-cancel-payout-account | onClick={onCancel} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:525` |
| Button | not explicit | button-save-payout-account | none | disabled={save.isPending} | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:534` |
| p | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:551` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/portalCards.tsx:31` |
| h2 | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/portalCards.tsx:39` |
| Link | not explicit | link-machine-console | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/portalCards.tsx:68` |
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
| payoutAccountErrorMessage | wrapper; trace body | wrapper; trace body | `client/src/pages/gym/PayoutAccountCard.tsx:199` (dependency candidate) | `client/src/lib/gymPayoutAccountApi.ts:78` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| Link | {consoleHref("partner")} | `client/src/pages/gym/portalCards.tsx:68` |
| consoleHref | "partner" | `client/src/pages/gym/portalCards.tsx:69` |
| consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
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
| ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): none resolved; inspect expressions above.

### Permission and role checks

| Expression | Evidence |
| --- | --- |
| own = session.role === "partner" && !currentViewAs() | `client/src/pages/admin/AdminAccount.tsx:23` |
| session.role === "partner" | `client/src/pages/admin/AdminAccount.tsx:23` |

### Read dependencies

- `client/src/pages/admin/AdminAccount.tsx`
- `client/src/pages/gym/PayoutAccountCard.tsx`
- `client/src/pages/gym/portalCards.tsx`
- `client/src/pages/admin/machines/consolePaths.ts`
- `client/src/pages/gym/istDates.ts`
- `client/src/pages/admin/pageState.ts`
- `client/src/pages/admin/machines/useReportDirty.ts`
- `client/src/pages/admin/AdminShell.tsx`
- `client/src/pages/admin/adminFormat.ts`
- `client/src/pages/admin/machines/consoleHost.ts`
- `client/src/pages/admin/machines/viewer.tsx`
- `client/src/pages/admin/useAdminGuard.ts`
- `client/src/pages/admin/machines/MachinesShell.tsx`
- `client/src/pages/admin/machines/ConsoleLink.tsx`
- `client/src/pages/admin/ShellTopBar.tsx`
- `client/src/pages/admin/machines/newFeedbackCount.ts`
- `client/src/pages/admin/machines/MachinesUi.tsx`
- `client/src/pages/admin/AdminUi.tsx`
<!-- /dashboard-workflow-audit:generated -->
