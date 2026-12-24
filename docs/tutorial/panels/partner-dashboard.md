# /partner/dashboard

## Reviewed partner portal

The route renders `client/src/pages/gym/GymDashboard.tsx`, despite its historical component name. Gym/onboarding
partner types get the Figures and Your account tabs; non-onboarding types redirect to
the machine console (`portal-redirecting`, `:286`). Signed-out or
ended sessions go to `/login`, except under view-as, which shows `view-as-no-portal`.

| Widget | Test ID / selector | Purpose and visibility |
| --- | --- | --- |
| Loading / failure | `portal-loading`, `portal-error`, `button-retry-snapshot` | "Loading your figures" (`:741`) |
| Heading | `period-note`, `machine-status`, `as-of` | Gym name; "Machine data synced" or "Updated" (`:382`) |
| Figures / Your account | `tab-figures`, `tab-account` | Local tabs, not routes or URL state (`:411`) |
| Deposit banner | `deposit-banner`, `link-deposit-payment` | "Pay the deposit" until paid (`:1357`) |
| Machine console | `link-machine-console` | Not before installation (`:71`) |
| Payout prompt | `payout-account-prompt`, `button-prompt-add-payout-account` | No account yet; switches tab and opens the form; hidden read-only (`:1398`) |
| Figure cards | `card-cups`, `card-revenue`, `card-profit`, `card-payout`, `card-advertising`, `card-electricity` | Unfed values show `<id>-unavailable`, never a false zero (`:604`) |
| Card notes | `milestone-bar`, `milestone-note`, `split-note`, `payout-excludes-advertising`, `electricity-next` | `:1001` |
| Account tab | `card-payout-account`, `card-machine`, `card-statements`, `card-deposit` | Deposit card only when paid (`:1256`) |
| Statements | `statement-<period>` "Download PDF", `statements-unavailable`, `agreement-summary` | `:1271` |

Payout add, change and remove (with its confirmation dialog) work as described in
[Account](account.md). The portal header offers portal switch, account chip and sign
out, all absent under view-as (`:24`).

APIs: `GET /partner/session`, `GET /partner/portal`, `GET/PUT/DELETE
/gym/payout-account`. Figures are contractual payout/profit records, not a substitute
for machine Reports.
Related: [Machines](machines.md), [Reports](reports.md), [Account](account.md),
[Admin partner detail](admin-partners-partner-id.md) (admin only).

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: `/partner/dashboard`.

Purpose (source header): inferred from route title "/partner/dashboard"; review component body. Page source: `client/src/pages/gym/GymDashboard.tsx`. Permission: route wrapper and component guard; see evidence. Roles: partner.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| p | This partner has no portal to show. | view-as-no-portal | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:279` |
| div | not explicit | portal-redirecting | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:286` |
| PortalChrome | not explicit | none | onSignOut={viewAs ? undefined : handleSignOut} | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:301` |
| PortalChrome | not explicit | none | onSignOut={viewAs ? undefined : handleSignOut} | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:309` |
| PortalError | not explicit | none | onRetry={() => refetch()} | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:310` |
| PortalChrome | not explicit | none | onSignOut={viewAs ? undefined : handleSignOut} | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:316` |
| h1 | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:373` |
| p | so far. Provisional, settles by the th of next month. | period-note | none | sales.available | root JSX | `client/src/pages/gym/GymDashboard.tsx:380` |
| PayoutAccountPrompt | not explicit | none | onAdd={() => { setTab("account"); setAddingPayoutAccount(true); }} | needsPayoutAccount && !readOnly | root JSX | `client/src/pages/gym/GymDashboard.tsx:397` |
| Tabs | not explicit | none | onValueChange={setTab} | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:405` |
| TabsList | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:407` |
| TabsTrigger | Figures | tab-figures | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:408` |
| TabsTrigger | Your account | tab-account | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:415` |
| TabsContent | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:426` |
| AdvertisingCard | not explicit | none | none | adRevenue.available (true branch) | root JSX | `client/src/pages/gym/GymDashboard.tsx:443` |
| UnavailableCard | Advertising share | card-advertising | none | adRevenue.available (false branch) | root JSX | `client/src/pages/gym/GymDashboard.tsx:445` |
| ElectricityCard | not explicit | none | none | electricity.available (true branch) | root JSX | `client/src/pages/gym/GymDashboard.tsx:456` |
| UnavailableCard | Electricity reimbursement | card-electricity | none | electricity.available (false branch) | root JSX | `client/src/pages/gym/GymDashboard.tsx:458` |
| TabsContent | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:480` |
| PayoutAccountCard | not explicit | none | onFormOpenChange={setAddingPayoutAccount} | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:484` |
| MachineCard | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:489` |
| StatementsCard | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:490` |
| DepositCard | not explicit | none | none | snapshot.deposit.status === "paid" | root JSX | `client/src/pages/gym/GymDashboard.tsx:491` |
| p | not explicit | as-of | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:518` |
| CupsCard | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:579` |
| RevenueCard | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:580` |
| ProfitCard | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:581` |
| PayoutCard | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:582` |
| UnavailableCard | Cups sold | card-cups | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:604` |
| UnavailableCard | Revenue collected | card-revenue | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:605` |
| UnavailableCard | Net profit | card-profit | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:612` |
| UnavailableCard | Your payout | card-payout | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:619` |
| SignOutButton | not explicit | none | onClick={onSignOut} | onSignOut | root JSX | `client/src/pages/gym/GymDashboard.tsx:683` |
| span | not explicit | machine-status | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:697` |
| div | not explicit | portal-loading | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:741` |
| div | not explicit | portal-error | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:804` |
| Button | not explicit | button-retry-snapshot | onClick={onRetry} | disabled={isRetrying} | root JSX | `client/src/pages/gym/GymDashboard.tsx:817` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:851` |
| h2 | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:870` |
| MetricCard | {label} | {testId} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:955` |
| div | not explicit | {`${testId}-unavailable`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:956` |
| MetricCard | Cups sold | card-cups | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:980` |
| Row | Lifetime | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:983` |
| div | {`Progress to a ${terms.gymSharePctAfterMilestone}% share of net profit`} | milestone-bar | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:987` |
| p | not explicit | milestone-note | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:1001` |
| MetricCard | Revenue collected | card-revenue | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:1038` |
| Row | Lifetime | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:1041` |
| Row | Average per cup | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:1042` |
| MetricCard | Net profit | card-profit | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:1059` |
| Row | Direct costs | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:1064` |
| Row | Your share | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:1065` |
| p | Your milestone fell inside this month: % on the first cups, % on the rest, an effective %. | split-note | none | shake.split | root JSX | `client/src/pages/gym/GymDashboard.tsx:1068` |
| MetricCard | Your payout | card-payout | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:1090` |
| Row | Share of shake profit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:1093` |
| Row | Share of advertising | none | none | advertisingReported | root JSX | `client/src/pages/gym/GymDashboard.tsx:1095` |
| p | Shake profit only. Your advertising share is settled with your statement. | payout-excludes-advertising | none | !advertisingReported | root JSX | `client/src/pages/gym/GymDashboard.tsx:1103` |
| Row | {`Settled ${monthName(lastSettled.period)}`} | none | none | lastSettled (true branch); !statements.available (false branch) | root JSX | `client/src/pages/gym/GymDashboard.tsx:1117` |
| MetricCard | Electricity reimbursement | card-electricity | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:1145` |
| Row | {`Completed blocks of ${count(terms.electricityCupsPerBlock)}`} | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:1151` |
| p | more cups takes it to . | electricity-next | none | electricity.nextIncreaseAtCups > 0 | root JSX | `client/src/pages/gym/GymDashboard.tsx:1164` |
| MetricCard | Advertising share | card-advertising | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:1201` |
| Row | Screen revenue | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:1204` |
| Row | Your share | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:1205` |
| Card | Your machine | card-machine | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:1219` |
| Row | Status | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:1222` |
| Row | Serial | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:1223` |
| Row | Installed | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:1224` |
| Row | Last serviced | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:1228` |
| Card | Statements & agreement | card-statements | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:1256` |
| p | not explicit | statements-unavailable | none | !statements.available (true branch) | root JSX | `client/src/pages/gym/GymDashboard.tsx:1258` |
| div | not explicit | {`statement-${statement.period}`} | none | statements.data.length === 0 (false branch); !statements.available (false branch) | root JSX | `client/src/pages/gym/GymDashboard.tsx:1268` |
| div | not explicit | agreement-summary | none | agreement | root JSX | `client/src/pages/gym/GymDashboard.tsx:1303` |
| Row | Agreement | none | none | agreement | root JSX | `client/src/pages/gym/GymDashboard.tsx:1305` |
| Row | Signed | none | none | agreement | root JSX | `client/src/pages/gym/GymDashboard.tsx:1306` |
| Card | Security deposit | card-deposit | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:1323` |
| Row | Receipt | none | none | receipt | root JSX | `client/src/pages/gym/GymDashboard.tsx:1332` |
| Row | Paid by | none | none | receipt | root JSX | `client/src/pages/gym/GymDashboard.tsx:1333` |
| Row | Paid on | none | none | receipt | root JSX | `client/src/pages/gym/GymDashboard.tsx:1334` |
| div | not explicit | deposit-banner | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:1355` |
| a | Pay the deposit | link-deposit-payment | none | snapshot.deposit.paymentUrl | root JSX | `client/src/pages/gym/GymDashboard.tsx:1371` |
| div | not explicit | payout-account-prompt | none | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:1396` |
| Button | Add bank account | button-prompt-add-payout-account | onClick={onAdd} | no inline condition; inspect component guard | root JSX | `client/src/pages/gym/GymDashboard.tsx:1406` |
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

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| payoutAccountErrorMessage | wrapper; trace body | wrapper; trace body | `client/src/pages/gym/PayoutAccountCard.tsx:199` (dependency candidate) | `client/src/lib/gymPayoutAccountApi.ts:78` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| router.replace | "/login" | `client/src/pages/gym/GymDashboard.tsx:221` |
| router.replace | "/login" | `client/src/pages/gym/GymDashboard.tsx:235` |
| router.replace | "/login" | `client/src/pages/gym/GymDashboard.tsx:263` |
| router.replace | consoleHref("partner") | `client/src/pages/gym/GymDashboard.tsx:269` |
| consoleHref | "partner" | `client/src/pages/gym/GymDashboard.tsx:269` |
| Link | / | `client/src/pages/gym/GymDashboard.tsx:662` |
| a | {statement.documentUrl} | `client/src/pages/gym/GymDashboard.tsx:1286` |
| a | {snapshot.deposit.paymentUrl} | `client/src/pages/gym/GymDashboard.tsx:1371` |
| Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| Link | {consoleHref("partner")} | `client/src/pages/gym/portalCards.tsx:68` |
| consoleHref | "partner" | `client/src/pages/gym/portalCards.tsx:69` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): none resolved; inspect expressions above.

### Permission and role checks

| Expression | Evidence |
| --- | --- |

### Read dependencies

- `client/src/pages/gym/GymDashboard.tsx`
- `client/src/pages/admin/ShellTopBar.tsx`
- `client/src/pages/admin/machines/consolePaths.ts`
- `client/src/pages/admin/machines/viewer.tsx`
- `client/src/pages/admin/useAdminGuard.ts`
- `client/src/pages/gym/PayoutAccountCard.tsx`
- `client/src/pages/gym/portalCards.tsx`
- `client/src/pages/gym/istDates.ts`
- `client/src/pages/admin/pageState.ts`
- `client/src/pages/admin/machines/useReportDirty.ts`
<!-- /dashboard-workflow-audit:generated -->
