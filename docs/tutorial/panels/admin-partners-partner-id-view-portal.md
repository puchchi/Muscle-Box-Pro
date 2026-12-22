# /admin/partners/:partnerId/view/portal

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: `/admin/partners/:partnerId/view/portal`.

Purpose (source header): inferred from route title "/admin/partners/:partnerId/view/portal"; review component body. Page source: `client/src/pages/admin/partners/ViewAsPages.tsx`. Permission: route wrapper and component guard; see evidence. Roles: admin (view-as wrappers require separate review).

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| p | This partner has no portal to show. | view-as-no-portal | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:279` |
| div | not explicit | portal-redirecting | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:286` |
| PortalChrome | not explicit | none | onSignOut={viewAs ? undefined : handleSignOut} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:301` |
| PortalChrome | not explicit | none | onSignOut={viewAs ? undefined : handleSignOut} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:309` |
| PortalError | not explicit | none | onRetry={() => refetch()} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:310` |
| PortalChrome | not explicit | none | onSignOut={viewAs ? undefined : handleSignOut} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:316` |
| h1 | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:373` |
| p | so far. Provisional, settles by the th of next month. | period-note | none | sales.available | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:380` |
| PayoutAccountPrompt | not explicit | none | onAdd={() => { setTab("account"); setAddingPayoutAccount(true); }} | needsPayoutAccount | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:397` |
| Tabs | not explicit | none | onValueChange={setTab} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:405` |
| TabsList | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:407` |
| TabsTrigger | Figures | tab-figures | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:408` |
| TabsTrigger | Your account | tab-account | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:415` |
| TabsContent | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:426` |
| AdvertisingCard | not explicit | none | none | adRevenue.available (true branch) | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:443` |
| UnavailableCard | Advertising share | card-advertising | none | adRevenue.available (false branch) | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:445` |
| ElectricityCard | not explicit | none | none | electricity.available (true branch) | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:456` |
| UnavailableCard | Electricity reimbursement | card-electricity | none | electricity.available (false branch) | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:458` |
| TabsContent | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:480` |
| PayoutAccountCard | not explicit | none | onFormOpenChange={setAddingPayoutAccount} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:484` |
| MachineCard | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:488` |
| StatementsCard | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:489` |
| DepositCard | not explicit | none | none | snapshot.deposit.status === "paid" | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:490` |
| p | not explicit | as-of | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:517` |
| CupsCard | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:578` |
| RevenueCard | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:579` |
| ProfitCard | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:580` |
| PayoutCard | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:581` |
| UnavailableCard | Cups sold | card-cups | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:603` |
| UnavailableCard | Revenue collected | card-revenue | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:604` |
| UnavailableCard | Net profit | card-profit | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:611` |
| UnavailableCard | Your payout | card-payout | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:618` |
| SignOutButton | not explicit | none | onClick={onSignOut} | onSignOut | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:682` |
| span | not explicit | machine-status | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:696` |
| div | not explicit | portal-loading | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:740` |
| div | not explicit | portal-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:803` |
| Button | not explicit | button-retry-snapshot | onClick={onRetry} | disabled={isRetrying} | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:816` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:850` |
| h2 | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:869` |
| MetricCard | {label} | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:954` |
| div | not explicit | {`${testId}-unavailable`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:955` |
| MetricCard | Cups sold | card-cups | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:979` |
| Row | Lifetime | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:982` |
| div | {`Progress to a ${terms.gymSharePctAfterMilestone}% share of net profit`} | milestone-bar | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:986` |
| p | not explicit | milestone-note | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1000` |
| MetricCard | Revenue collected | card-revenue | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1037` |
| Row | Lifetime | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1040` |
| Row | Average per cup | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1041` |
| MetricCard | Net profit | card-profit | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1058` |
| Row | Direct costs | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1063` |
| Row | Your share | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1064` |
| p | Your milestone fell inside this month: % on the first cups, % on the rest, an effective %. | split-note | none | shake.split | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1067` |
| MetricCard | Your payout | card-payout | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1089` |
| Row | Share of shake profit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1092` |
| Row | Share of advertising | none | none | advertisingReported | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1094` |
| p | Shake profit only. Your advertising share is settled with your statement. | payout-excludes-advertising | none | !advertisingReported | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1102` |
| Row | {`Settled ${monthName(lastSettled.period)}`} | none | none | lastSettled (true branch); !statements.available (false branch) | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1116` |
| MetricCard | Electricity reimbursement | card-electricity | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1144` |
| Row | {`Completed blocks of ${count(terms.electricityCupsPerBlock)}`} | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1150` |
| p | more cups takes it to . | electricity-next | none | electricity.nextIncreaseAtCups > 0 | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1163` |
| MetricCard | Advertising share | card-advertising | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1200` |
| Row | Screen revenue | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1203` |
| Row | Your share | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1204` |
| Card | Your machine | card-machine | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1218` |
| Row | Status | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1221` |
| Row | Serial | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1222` |
| Row | Installed | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1223` |
| Row | Last serviced | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1227` |
| Card | Statements & agreement | card-statements | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1255` |
| p | not explicit | statements-unavailable | none | !statements.available (true branch) | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1257` |
| div | not explicit | {`statement-${statement.period}`} | none | statements.data.length === 0 (false branch); !statements.available (false branch) | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1267` |
| div | not explicit | agreement-summary | none | agreement | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1302` |
| Row | Agreement | none | none | agreement | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1304` |
| Row | Signed | none | none | agreement | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1305` |
| Card | Security deposit | card-deposit | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1322` |
| Row | Receipt | none | none | receipt | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1331` |
| Row | Paid by | none | none | receipt | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1332` |
| Row | Paid on | none | none | receipt | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1333` |
| div | not explicit | deposit-banner | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1354` |
| a | Pay the deposit | link-deposit-payment | none | snapshot.deposit.paymentUrl | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1370` |
| div | not explicit | payout-account-prompt | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1395` |
| Button | Add bank account | button-prompt-add-payout-account | onClick={onAdd} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/GymDashboard.tsx:1405` |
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
| Card | Bank account | card-payout-account | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:104` |
| div | not explicit | payout-account-loading | none | account.isPending (true branch) | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:106` |
| div | not explicit | payout-account-error | none | account.isError (true branch); account.isPending (false branch) | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:111` |
| Button | Try again | button-retry-payout-account | onClick={() => account.refetch()} | account.isError (true branch); account.isPending (false branch) | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:115` |
| AccountOnFile | not explicit | none | onChange={() => onFormOpenChange(true)}; onRemove={() => setConfirmingRemoval(true)} | onFile (true branch); account.isError (false branch); account.isPending (false branch) | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:126` |
| div | not explicit | payout-account-empty | none | onFile (false branch); account.isError (false branch); account.isPending (false branch) | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:132` |
| Button | Add bank account | button-add-payout-account | onClick={() => onFormOpenChange(true)} | onFile (false branch); account.isError (false branch); account.isPending (false branch) | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:136` |
| Dialog | not explicit | none | onOpenChange={onFormOpenChange} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:149` |
| PayoutAccountForm | not explicit | none | onCancel={() => onFormOpenChange(false)}; onSaved={async () => { onFormOpenChange(false); await queryClient.invalidateQueries({ queryKey: GYM_PAYOUT_ACCOUNT_QUERY_KEY }); }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:159` |
| AlertDialog | not explicit | none | onOpenChange={(open) => { setConfirmingRemoval(open); if (!open) removal.reset(); }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:170` |
| FormAlert | not explicit | payout-removal-error | none | removal.isError | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:186` |
| AlertDialogAction | not explicit | button-confirm-remove-payout-account | onClick={(event) => { event.preventDefault(); removal.mutate(); }} | disabled={removal.isPending} | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:195` |
| div | not explicit | payout-account-summary | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:230` |
| Row | Account holder | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:235` |
| Row | Account | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:236` |
| Row | IFSC | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:237` |
| Row | Type | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:238` |
| Button | Change | button-change-payout-account | onClick={onChange} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:244` |
| Button | Remove | button-remove-payout-account | onClick={onRemove} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:253` |
| Form | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:340` |
| form | not explicit | none | onSubmit={form.handleSubmit((values) => save.mutate(values))} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:341` |
| FormAlert | not explicit | payout-form-error | none | save.isError && !hasFieldErrors | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:353` |
| Input | not explicit | input-account-holder | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:363` |
| Input | not explicit | input-account-number | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:388` |
| Input | not explicit | input-confirm-account-number | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:413` |
| Input | not explicit | input-ifsc | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:435` |
| fieldset | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:458` |
| input | not explicit | {`radio-account-type-${option}`} | onChange={() => field.onChange(option)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:473` |
| Button | Cancel | button-cancel-payout-account | onClick={onCancel} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:504` |
| Button | not explicit | button-save-payout-account | none | disabled={save.isPending} | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:513` |
| p | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/PayoutAccountCard.tsx:530` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/portalCards.tsx:31` |
| h2 | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/portalCards.tsx:39` |
| Link | not explicit | link-machine-console | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/gym/portalCards.tsx:68` |
| div | not explicit | view-as-banner | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/ViewAsFrame.tsx:30` |
| Link | Exit | view-as-exit | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/ViewAsFrame.tsx:38` |
| ErrorPanel | not explicit | view-as-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/ViewAsFrame.tsx:89` |
| Link | Back to the partner | view-as-back | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/ViewAsFrame.tsx:90` |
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
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| payoutAccountErrorMessage | wrapper; trace body | wrapper; trace body | `client/src/pages/gym/PayoutAccountCard.tsx:186` (dependency candidate) | `client/src/lib/gymPayoutAccountApi.ts:78` |
| fetchViewer | GET | /me | `client/src/pages/admin/partners/ViewAsFrame.tsx:67` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| fetchPartner | GET | /admin/partners/${seg(partnerId)} | `client/src/pages/admin/partners/ViewAsFrame.tsx:61` (dependency candidate) | `client/src/lib/partnersApi.ts:45` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| router.replace | "/login" | `client/src/pages/gym/GymDashboard.tsx:221` |
| router.replace | "/login" | `client/src/pages/gym/GymDashboard.tsx:235` |
| router.replace | "/login" | `client/src/pages/gym/GymDashboard.tsx:263` |
| router.replace | consoleHref("partner") | `client/src/pages/gym/GymDashboard.tsx:269` |
| consoleHref | "partner" | `client/src/pages/gym/GymDashboard.tsx:269` |
| Link | / | `client/src/pages/gym/GymDashboard.tsx:661` |
| a | {statement.documentUrl} | `client/src/pages/gym/GymDashboard.tsx:1285` |
| a | {snapshot.deposit.paymentUrl} | `client/src/pages/gym/GymDashboard.tsx:1370` |
| Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
| Link | {consoleHref("partner")} | `client/src/pages/gym/portalCards.tsx:68` |
| consoleHref | "partner" | `client/src/pages/gym/portalCards.tsx:69` |
| router.replace | `${consoleHref(viewerRole, path \|\| "/")}${window.location.search}` | `client/src/pages/admin/machines/ConsolePage.tsx:78` |
| consoleHref | viewerRole, path \|\| "/" | `client/src/pages/admin/machines/ConsolePage.tsx:78` |
| Link | {`/admin/partners/${encodeURIComponent(partner.partnerId)}`} | `client/src/pages/admin/partners/ViewAsFrame.tsx:38` |
| Link | {`/admin/partners/${encodeURIComponent(partnerId)}`} | `client/src/pages/admin/partners/ViewAsFrame.tsx:90` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): none resolved; inspect expressions above.

### Permission and role checks

| Expression | Evidence |
| --- | --- |

### Read dependencies

- `client/src/pages/admin/partners/ViewAsPages.tsx`
- `client/src/pages/gym/GymDashboard.tsx`
- `client/src/pages/admin/ShellTopBar.tsx`
- `client/src/pages/admin/machines/consolePaths.ts`
- `client/src/pages/admin/machines/viewer.tsx`
- `client/src/pages/admin/useAdminGuard.ts`
- `client/src/pages/gym/PayoutAccountCard.tsx`
- `client/src/pages/gym/portalCards.tsx`
- `client/src/pages/gym/istDates.ts`
- `client/src/pages/admin/AdminShell.tsx`
- `client/src/pages/admin/adminFormat.ts`
- `client/src/pages/admin/machines/consoleHost.ts`
- `client/src/pages/admin/machines/ConsolePage.tsx`
- `client/src/pages/admin/partners/ViewAsFrame.tsx`
- `client/src/pages/admin/AdminUi.tsx`
<!-- /dashboard-workflow-audit:generated -->
