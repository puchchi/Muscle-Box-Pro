# Customer

## Reviewed behavior

Route: admin `/admin/customers/:customerId`; other consoles append `/customers/:customerId`. Gate `customers.view`; balance refunds and payout recording need `customers.refund.edit` (`AdminShopCustomerDetail.tsx:52`).

Evidence paths are relative to `client/src/pages/admin/`.

| Widget/action | Test ID | Behavior/condition | Evidence |
| --- | --- | --- | --- |
| Load | `customer-error` (retry), `customer-loading`, `customer-done`, `customer-warn` | | `AdminShopCustomerDetail.tsx:142` |
| Profile | `card-customer`, `customer-email` | ID, email, name, joined date, joined at machine/gym/franchise | `AdminShopCustomerDetail.tsx:153` |
| Stamp card | `card-customer-stamps`, `customer-stamps` | Free drink code links need `redeemCodes.view` | `AdminShopCustomerDetail.tsx:185` |
| Website orders | `card-customer-orders`, `customer-orders`, `customer-no-orders` | "Search all orders" opens `/shop-orders?customerId=<id>` | `AdminShopCustomerDetail.tsx:213` |
| Balance | `card-customer-balance`, `customer-balance`, `customer-ledger`, `customer-no-ledger`, `button-load-more`, `customer-top-ups`, `customer-payouts` | History, top-ups, refunds to customer | `machines/CustomerBalance.tsx:52` |
| Refund balance | `button-refund-balance`, `dialog-refund-balance`, `-reason`, `-confirm` | Only with permission and balance above zero; reason required; cannot be undone | `AdminShopCustomerDetail.tsx:284` |
| Record Razorpay outcome | `button-resolve-<payoutId>`, `dialog-resolve-payout`, `resolve-refunded`, `resolve-not_refunded`, `-reason`, `-confirm` | For payouts with unknown status; outcome and reason required; "Record" | `AdminShopCustomerDetail.tsx:298`; `machines/CustomerBalance.tsx` |

API: `GET /customers/:id?ledgerCursor`, `POST /customers/:id/balance/refund`, `POST /payouts/:id/resolve` on the shop admin API (`client/src/lib/shopAdminApi.ts:53-62`).

Related: [Customers](customers.md), [Website orders](shop-orders.md), [Redeem code](redeem-code.md).

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `customers/:customerId`; admin /admin/customers/:customerId, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): { <span className="flex flex-wrap items-center gap-2"> <ConsoleLink href="/customers" className="text-primary hover:underline"> Website customers </ConsoleLink> <span aria-hidden>/</span> <span className="font-mono text-xs">{customerId}</span> </span> }. Page source: `client/src/pages/admin/AdminShopCustomerDetail.tsx`. Permission: "customers.view". Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| MachinesHeader | Customer | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:129` |
| ProblemPanel | not explicit | customer-error | onRetry={() => void load()} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:142` |
| div | Loading customer | customer-loading | none | configured && !detail && !problem | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:144` |
| SuccessPanel | not explicit | customer-done | none | notice.tone === "done" (true branch); notice | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:148` |
| WarningPanel | not explicit | customer-warn | none | notice.tone === "done" (false branch); notice | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:148` |
| Card | Profile | card-customer | none | detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:153` |
| Fields | not explicit | none | none | detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:154` |
| Field | Customer ID | none | none | detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:155` |
| Field | Email | customer-email | none | detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:156` |
| Field | Name | none | none | detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:157` |
| Field | Joined | none | none | detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:158` |
| Field | Account deleted | none | none | c.deletedAt; detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:159` |
| Card | Stamp card | card-customer-stamps | none | detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:185` |
| Fields | not explicit | none | none | detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:186` |
| Field | Stamps | customer-stamps | none | detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:187` |
| Field | Note | none | none | c.stamps < 0; detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:188` |
| Field | Drinks bought | none | none | detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:189` |
| Field | Free drinks earned | none | none | detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:190` |
| Card | Website orders | card-customer-orders | none | detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:211` |
| Empty | No orders yet. | customer-no-orders | none | detail.orders.length === 0 (true branch); detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:221` |
| DataTable | not explicit | customer-orders | none | detail.orders.length === 0 (false branch); detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:223` |
| Head | not explicit | none | none | detail.orders.length === 0 (false branch); detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:224` |
| Col | Time | none | none | detail.orders.length === 0 (false branch); detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:225` |
| Col | Order | none | none | detail.orders.length === 0 (false branch); detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:226` |
| Col | Drink | none | none | detail.orders.length === 0 (false branch); detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:227` |
| Col | Paid | none | none | detail.orders.length === 0 (false branch); detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:228` |
| Col | Status | none | none | detail.orders.length === 0 (false branch); detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:229` |
| CustomerBalance | not explicit | none | onMoreLedger={() => void moreLedger()}; onRefund={() => setDialog({ kind: "refund" })}; onResolve={(payout) => { setOutcome(null); setDialog({ kind: "resolve", payout }); }} | detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:254` |
| ReasonDialog | Refund the balance? | dialog-refund-balance | onClose={() => setDialog(null)}; onConfirm={(reason) => void refund(reason)} | detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:274` |
| ReasonDialog | What does Razorpay show? | dialog-resolve-payout | onClose={() => setDialog(null)}; onConfirm={(reason) => outcome && void resolve(dialog.payout, outcome, reason)} | dialog?.kind === "resolve" | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:288` |
| fieldset | not explicit | none | none | dialog?.kind === "resolve" | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:300` |
| input | not explicit | {`resolve-${value}`} | onChange={() => setOutcome(value)} | dialog?.kind === "resolve" | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:309` |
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
| Button | Cancel | none | onClick={useContext(DialogDismiss)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:496` |
| Dialog | not explicit | none | onOpenChange={(next) => !next && dismiss()} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:528` |
| DialogContent | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:530` |
| MachineDialog | {title} | {testId} | onClose={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:569` |
| Button | Cancel | none | onClick={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:577` |
| Button | not explicit | {`${testId}-confirm`} | onClick={onConfirm} | disabled={busy} | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:580` |
| Pill | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:20` |
| SelectFilter | Franchise | filter-franchise | onChange={onFranchise} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:113` |
| SelectFilter | Partner | filter-partner | onChange={onPartner} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:120` |
| p | Couldn&apos;t load franchises and partners. | owner-choices-error | none | choices?.error | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:128` |
| button | Try again | owner-choices-retry | onClick={choices.retry} | choices?.error | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:130` |
| Card | Balance | card-customer-balance | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:70` |
| Button | Refund balance | button-refund-balance | onClick={onRefund} | canRefund && balancePaise > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:75` |
| Fields | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:81` |
| Field | Balance now | customer-balance | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:82` |
| Field | Topped up | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:83` |
| Field | Refunded to the customer | none | none | paidBack > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:84` |
| Section | History | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:87` |
| Empty | No money in or out yet. | customer-no-ledger | none | ledger.length === 0 (true branch) | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:89` |
| DataTable | not explicit | customer-ledger | none | ledger.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:92` |
| Head | not explicit | none | none | ledger.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:93` |
| Col | Time | none | none | ledger.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:94` |
| Col | What | none | none | ledger.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:95` |
| Col | For | none | none | ledger.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:96` |
| Col | Amount | none | none | ledger.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:97` |
| Col | Balance after | none | none | ledger.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:98` |
| LoadMore | not explicit | none | onClick={onMoreLedger} | ledgerCursor; ledger.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:122` |
| Section | Top-ups | none | none | topUps.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:128` |
| DataTable | not explicit | customer-top-ups | none | topUps.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:129` |
| Head | not explicit | none | none | topUps.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:130` |
| Col | Time | none | none | topUps.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:131` |
| Col | Top-up | none | none | topUps.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:132` |
| Col | Amount | none | none | topUps.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:133` |
| Col | Refunded | none | none | topUps.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:134` |
| Col | Status | none | none | topUps.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:135` |
| Col | Refundable until | none | none | topUps.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:136` |
| Section | Refunds to the customer | none | none | payouts.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:160` |
| DataTable | not explicit | customer-payouts | none | payouts.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:161` |
| Head | not explicit | none | none | payouts.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:162` |
| Col | Time | none | none | payouts.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:163` |
| Col | Amount | none | none | payouts.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:164` |
| Col | Status | none | none | payouts.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:165` |
| Col | Asked by | none | none | payouts.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:166` |
| Col | Reason | none | none | payouts.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:167` |
| tr | not explicit | {`payout-${p.payoutId}`} | none | payouts.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:171` |
| Button | Record what Razorpay shows | {`button-resolve-${p.payoutId}`} | onClick={() => onResolve(p)} | canRefund && p.status === "unknown"; payouts.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:178` |
| WarningPanel | The shop admin API isn&apos;t set up for this build. Set NEXT_PUBLIC_MBP_SHOP_ADMIN_API_URL and restart the site. | shop-admin-off | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:11` |
| Pill | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:20` |
| ConsoleLink | {label === customerId ? customerId : `${label}\n${customerId}`} | {`customer-email-${customerId}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:48` |
| button | Show only this customer's orders | {`customer-only-${customerId}`} | onClick={onOnly} | onOnly | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:57` |
| ListFilter | not explicit | none | none | onOnly | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:65` |
| ConsoleLink | not explicit | {`customer-email-${customerId}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:78` |
| CopyText | Copy email | none | none | email | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:81` |
| button | {copied ? "Copied" : label} | copy-customer-email | onClick={() => void navigator.clipboard?.writeText(text).then(() => setCopied(true), () => undefined)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:96` |
| p | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/WarningPanel.tsx:3` |
| ConsoleLink | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/entityLinks.tsx:24` |
| Textarea | Reason | {testId} | onChange={(event) => onChange(event.target.value)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ReasonDialog.tsx:14` |
| MachineDialog | {title} | {testId} | onClose={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ReasonDialog.tsx:57` |
| Button | Cancel | none | onClick={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ReasonDialog.tsx:65` |
| Button | not explicit | {`${testId}-confirm`} | onClick={() => onConfirm(trimmed)} | disabled={busy \|\| !ready \|\| trimmed.length === 0} | dependency candidate | `client/src/pages/admin/machines/ReasonDialog.tsx:68` |
| ReasonField | not explicit | {`${testId}-reason`} | onChange={setReason} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ReasonDialog.tsx:82` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| fetchShopCustomer | GET | /customers/${seg(id)}${queryString({ ledgerCursor })} | `client/src/pages/admin/AdminShopCustomerDetail.tsx:56` | `client/src/lib/shopAdminApi.ts:53` |
| refundCustomerBalance | POST | /customers/${seg(customerId)}/balance/refund | `client/src/pages/admin/AdminShopCustomerDetail.tsx:68` | `client/src/lib/shopAdminApi.ts:56` |
| resolveShopPayout | POST | /payouts/${seg(payoutId)}/resolve | `client/src/pages/admin/AdminShopCustomerDetail.tsx:84` | `client/src/lib/shopAdminApi.ts:61` |
| shopAdminConfigured | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/AdminShopCustomerDetail.tsx:43` | `client/src/lib/shopAdminApi.ts:15` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |
| fetchOwnerChoices | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/ownerBits.tsx:75` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:133` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| ConsoleLink | /customers | `client/src/pages/admin/AdminShopCustomerDetail.tsx:133` |
| ConsoleLink | {`/${encodeURIComponent(c.joinedSn)}`} | `client/src/pages/admin/AdminShopCustomerDetail.tsx:164` |
| GatedLink | {`/redeem-codes/${encodeURIComponent(r.code)}`} | `client/src/pages/admin/AdminShopCustomerDetail.tsx:197` |
| ConsoleLink | {`/shop-orders?customerId=${encodeURIComponent(c.customerId)}`} | `client/src/pages/admin/AdminShopCustomerDetail.tsx:215` |
| ConsoleLink | {shopOrderHref(o.shopOrderId)} | `client/src/pages/admin/AdminShopCustomerDetail.tsx:236` |
| consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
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
| Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| Link | {`/admin/partners/${encodeURIComponent(partnerId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:49` |
| Link | {`/admin/franchises/${encodeURIComponent(franchiseId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:58` |
| ConsoleLink | {shopOrderHref(e.shopOrderId)} | `client/src/pages/admin/machines/CustomerBalance.tsx:107` |
| ConsoleLink | {customerHref(customerId)} | `client/src/pages/admin/machines/shopBits.tsx:48` |
| ConsoleLink | {customerHref(customerId)} | `client/src/pages/admin/machines/shopBits.tsx:78` |
| ConsoleLink | {href} | `client/src/pages/admin/machines/entityLinks.tsx:24` |
| GatedLink | {machinePath(sn)} | `client/src/pages/admin/machines/entityLinks.tsx:38` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): [customers](customers.md), [machine-orders](machine-orders.md), [machine-order](machine-order.md), [redeem-codes](redeem-codes.md), [redeem-code](redeem-code.md), [shop-orders](shop-orders.md), [shop-order](shop-order.md).

### Permission and role checks

| Expression | Evidence |
| --- | --- |
| canRefund = session.can.has("customers.refund.edit") | `client/src/pages/admin/AdminShopCustomerDetail.tsx:52` |
| session.can.has("customers.refund.edit") | `client/src/pages/admin/AdminShopCustomerDetail.tsx:52` |

### Read dependencies

- `client/src/pages/admin/AdminShopCustomerDetail.tsx`
- `client/src/pages/admin/machines/ConsoleLink.tsx`
- `client/src/pages/admin/machines/consolePaths.ts`
- `client/src/pages/admin/machines/viewer.tsx`
- `client/src/pages/admin/useAdminGuard.ts`
- `client/src/pages/admin/AdminShell.tsx`
- `client/src/pages/admin/adminFormat.ts`
- `client/src/pages/admin/machines/consoleHost.ts`
- `client/src/pages/admin/machines/MachinesShell.tsx`
- `client/src/pages/admin/ShellTopBar.tsx`
- `client/src/pages/admin/machines/newFeedbackCount.ts`
- `client/src/pages/admin/AdminUi.tsx`
- `client/src/pages/admin/machines/MachinesUi.tsx`
- `client/src/pages/admin/pageState.ts`
- `client/src/pages/admin/machines/ownerBits.tsx`
- `client/src/pages/admin/machines/ownerRules.ts`
- `client/src/pages/admin/machines/CustomerBalance.tsx`
- `client/src/pages/admin/machines/shopBits.tsx`
- `client/src/pages/admin/machines/WarningPanel.tsx`
- `client/src/pages/admin/machines/shopOrderRules.ts`
- `client/src/pages/admin/machines/entityLinks.tsx`
- `client/src/pages/admin/machines/ReasonDialog.tsx`
<!-- /dashboard-workflow-audit:generated -->
