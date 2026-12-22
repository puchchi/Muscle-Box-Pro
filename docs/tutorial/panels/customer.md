# Customer

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `customers/:customerId`; admin /admin/customers/:customerId, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): { <span className="flex flex-wrap items-center gap-2"> <ConsoleLink href="/customers" className="text-primary hover:underline"> Website customers </ConsoleLink> <span aria-hidden>/</span> <span className="font-mono text-xs">{customerId}</span> </span> }. Page source: `client/src/pages/admin/AdminShopCustomerDetail.tsx`. Permission: "customers.view". Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| MachinesHeader | Customer | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:114` |
| ProblemPanel | not explicit | customer-error | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:127` |
| SuccessPanel | not explicit | customer-done | none | notice.tone === "done" (true branch); notice | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:130` |
| WarningPanel | not explicit | customer-warn | none | notice.tone === "done" (false branch); notice | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:130` |
| Card | Profile | card-customer | none | detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:135` |
| Fields | not explicit | none | none | detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:136` |
| Field | Customer ID | none | none | detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:137` |
| Field | Email | customer-email | none | detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:138` |
| Field | Name | none | none | detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:139` |
| Field | Joined | none | none | detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:140` |
| Field | Account deleted | none | none | c.deletedAt; detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:141` |
| Card | Stamp card | card-customer-stamps | none | detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:167` |
| Fields | not explicit | none | none | detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:168` |
| Field | Stamps | customer-stamps | none | detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:169` |
| Field | Note | none | none | c.stamps < 0; detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:170` |
| Field | Drinks bought | none | none | detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:171` |
| Field | Free drinks earned | none | none | detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:172` |
| Card | Website orders | card-customer-orders | none | detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:193` |
| Empty | No orders yet. | customer-no-orders | none | detail.orders.length === 0 (true branch); detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:203` |
| DataTable | not explicit | customer-orders | none | detail.orders.length === 0 (false branch); detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:205` |
| Head | not explicit | none | none | detail.orders.length === 0 (false branch); detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:206` |
| Col | Time | none | none | detail.orders.length === 0 (false branch); detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:207` |
| Col | Order | none | none | detail.orders.length === 0 (false branch); detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:208` |
| Col | Drink | none | none | detail.orders.length === 0 (false branch); detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:209` |
| Col | Paid | none | none | detail.orders.length === 0 (false branch); detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:210` |
| Col | Status | none | none | detail.orders.length === 0 (false branch); detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:211` |
| CustomerBalance | not explicit | none | onMoreLedger={() => void moreLedger()}; onRefund={() => setDialog({ kind: "refund" })}; onResolve={(payout) => { setOutcome(null); setDialog({ kind: "resolve", payout }); }} | detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:236` |
| ReasonDialog | Refund the balance? | dialog-refund-balance | onClose={() => setDialog(null)}; onConfirm={(reason) => void refund(reason)} | detail && c | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:255` |
| ReasonDialog | What does Razorpay show? | dialog-resolve-payout | onClose={() => setDialog(null)}; onConfirm={(reason) => outcome && void resolve(dialog.payout, outcome, reason)} | dialog?.kind === "resolve" | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:269` |
| fieldset | not explicit | none | none | dialog?.kind === "resolve" | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:281` |
| input | not explicit | {`resolve-${value}`} | onChange={() => setOutcome(value)} | dialog?.kind === "resolve" | root JSX | `client/src/pages/admin/AdminShopCustomerDetail.tsx:290` |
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
| ConsoleLink | not explicit | link-back | none | back | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| h1 | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:40` |
| ErrorPanel | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:96` |
| form | not explicit | machine-filters | onSubmit={(event) => { event.preventDefault(); onSearch(); }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:114` |
| Button | Search | button-search | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:124` |
| Button | Reset | button-reset | onClick={onReset} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:127` |
| Input | not explicit | {testId} | onChange={(event) => onChange(event.target.value)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:164` |
| Input | {`${label} date`} | {`${testId}-date`} | onChange={(event) => onChange(event.target.value ? `${event.target.value}T${time \|\| defaultTime}` : "")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:194` |
| Input | {`${label} time`} | {`${testId}-time`} | onChange={(event) => onChange(`${date}T${event.target.value \|\| defaultTime}`)} | disabled={!date} | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:202` |
| select | not explicit | {testId} | onChange={(event) => onChange(event.target.value)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:232` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:260` |
| table | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:261` |
| td | not explicit | no-data | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:313` |
| div | not explicit | pager | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:345` |
| span | Total | pager-total | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:346` |
| select | Rows per page | pager-size | onChange={(event) => onPageSize(Number(event.target.value))} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:347` |
| PageButton | Previous page | pager-prev | onClick={() => onPage(page - 1)} | disabled={page <= 1} | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:361` |
| PageButton | {`Page ${n}`} | {`pager-page-${n}`} | onClick={() => onPage(n)} | n === null (false branch) | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:370` |
| PageButton | Next page | pager-next | onClick={() => onPage(page + 1)} | disabled={page >= pages} | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:375` |
| Input | Go to | pager-goto | onChange={(event) => setGoTo(event.target.value)}; onKeyDown={(event) => { if (event.key === "Enter") jump(); }}; onBlur={() => goTo && jump()} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:381` |
| button | {label} | {testId} | onClick={onClick} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:425` |
| Button | not explicit | button-load-more | onClick={onClick} | disabled={loading} | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:444` |
| img | not explicit | none | onError={() => setBroken(true)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:472` |
| Dialog | not explicit | none | onOpenChange={(next) => !next && onClose()} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:511` |
| DialogContent | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:513` |
| MachineDialog | {title} | {testId} | onClose={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:550` |
| Button | Cancel | none | onClick={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:558` |
| Button | not explicit | {`${testId}-confirm`} | onClick={onConfirm} | disabled={busy} | dependency candidate | `client/src/pages/admin/machines/MachinesUi.tsx:561` |
| Pill | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:20` |
| SelectFilter | Franchise | filter-franchise | onChange={onFranchise} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:102` |
| SelectFilter | Partner | filter-partner | onChange={onPartner} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:109` |
| Card | Balance | card-customer-balance | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:68` |
| Button | Refund balance | button-refund-balance | onClick={onRefund} | balancePaise > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:73` |
| Fields | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:79` |
| Field | Balance now | customer-balance | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:80` |
| Field | Topped up | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:81` |
| Field | Refunded to the customer | none | none | paidBack > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:82` |
| Section | History | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:85` |
| Empty | No money in or out yet. | customer-no-ledger | none | ledger.length === 0 (true branch) | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:87` |
| DataTable | not explicit | customer-ledger | none | ledger.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:90` |
| Head | not explicit | none | none | ledger.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:91` |
| Col | Time | none | none | ledger.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:92` |
| Col | What | none | none | ledger.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:93` |
| Col | For | none | none | ledger.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:94` |
| Col | Amount | none | none | ledger.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:95` |
| Col | Balance after | none | none | ledger.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:96` |
| LoadMore | not explicit | none | onClick={onMoreLedger} | ledgerCursor; ledger.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:120` |
| Section | Top-ups | none | none | topUps.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:126` |
| DataTable | not explicit | customer-top-ups | none | topUps.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:127` |
| Head | not explicit | none | none | topUps.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:128` |
| Col | Time | none | none | topUps.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:129` |
| Col | Top-up | none | none | topUps.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:130` |
| Col | Amount | none | none | topUps.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:131` |
| Col | Refunded | none | none | topUps.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:132` |
| Col | Status | none | none | topUps.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:133` |
| Col | Refundable until | none | none | topUps.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:134` |
| Section | Refunds to the customer | none | none | payouts.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:158` |
| DataTable | not explicit | customer-payouts | none | payouts.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:159` |
| Head | not explicit | none | none | payouts.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:160` |
| Col | Time | none | none | payouts.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:161` |
| Col | Amount | none | none | payouts.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:162` |
| Col | Status | none | none | payouts.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:163` |
| Col | Asked by | none | none | payouts.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:164` |
| Col | Reason | none | none | payouts.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:165` |
| tr | not explicit | {`payout-${p.payoutId}`} | none | payouts.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:169` |
| Button | Record what Razorpay shows | {`button-resolve-${p.payoutId}`} | onClick={() => onResolve(p)} | p.status === "unknown"; payouts.length > 0 | dependency candidate | `client/src/pages/admin/machines/CustomerBalance.tsx:176` |
| WarningPanel | The shop admin API isn&apos;t set up for this build. Set NEXT_PUBLIC_MBP_SHOP_ADMIN_API_URL and restart the site. | shop-admin-off | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:11` |
| Pill | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:20` |
| ConsoleLink | {label === customerId ? customerId : `${label}\n${customerId}`} | {`customer-email-${customerId}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:48` |
| button | Show only this customer's orders | {`customer-only-${customerId}`} | onClick={onOnly} | onOnly | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:57` |
| ListFilter | not explicit | none | none | onOnly | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:65` |
| ConsoleLink | not explicit | {`customer-email-${customerId}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:78` |
| CopyText | Copy email | none | none | email | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:81` |
| button | {copied ? "Copied" : label} | copy-customer-email | onClick={() => void navigator.clipboard?.writeText(text).then(() => setCopied(true), () => undefined)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:96` |
| p | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/WarningPanel.tsx:3` |
| Textarea | Reason | {testId} | onChange={(event) => onChange(event.target.value)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ReasonDialog.tsx:14` |
| MachineDialog | {title} | {testId} | onClose={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ReasonDialog.tsx:57` |
| Button | Cancel | none | onClick={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ReasonDialog.tsx:65` |
| Button | not explicit | {`${testId}-confirm`} | onClick={() => onConfirm(trimmed)} | disabled={busy \|\| !ready \|\| trimmed.length === 0} | dependency candidate | `client/src/pages/admin/machines/ReasonDialog.tsx:68` |
| ReasonField | not explicit | {`${testId}-reason`} | onChange={setReason} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ReasonDialog.tsx:82` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| fetchShopCustomer | GET | /customers/${seg(id)}${queryString({ ledgerCursor })} | `client/src/pages/admin/AdminShopCustomerDetail.tsx:52` | `client/src/lib/shopAdminApi.ts:50` |
| refundCustomerBalance | POST | /customers/${seg(customerId)}/balance/refund | `client/src/pages/admin/AdminShopCustomerDetail.tsx:59` | `client/src/lib/shopAdminApi.ts:53` |
| resolveShopPayout | POST | /payouts/${seg(payoutId)}/resolve | `client/src/pages/admin/AdminShopCustomerDetail.tsx:74` | `client/src/lib/shopAdminApi.ts:58` |
| shopAdminConfigured | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/AdminShopCustomerDetail.tsx:42` | `client/src/lib/shopAdminApi.ts:15` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |
| fetchOwnerChoices | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/ownerBits.tsx:72` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:133` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| ConsoleLink | /customers | `client/src/pages/admin/AdminShopCustomerDetail.tsx:118` |
| ConsoleLink | {`/${encodeURIComponent(c.joinedSn)}`} | `client/src/pages/admin/AdminShopCustomerDetail.tsx:146` |
| ConsoleLink | {`/redeem-codes/${encodeURIComponent(r.code)}`} | `client/src/pages/admin/AdminShopCustomerDetail.tsx:179` |
| ConsoleLink | {`/shop-orders?customerId=${encodeURIComponent(c.customerId)}`} | `client/src/pages/admin/AdminShopCustomerDetail.tsx:197` |
| ConsoleLink | {shopOrderHref(o.shopOrderId)} | `client/src/pages/admin/AdminShopCustomerDetail.tsx:218` |
| consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| Link | {`/admin/partners/${encodeURIComponent(partnerId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:49` |
| Link | {`/admin/franchises/${encodeURIComponent(franchiseId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:58` |
| ConsoleLink | {shopOrderHref(e.shopOrderId)} | `client/src/pages/admin/machines/CustomerBalance.tsx:105` |
| ConsoleLink | {customerHref(customerId)} | `client/src/pages/admin/machines/shopBits.tsx:48` |
| ConsoleLink | {customerHref(customerId)} | `client/src/pages/admin/machines/shopBits.tsx:78` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): [customers](customers.md), [machine-orders](machine-orders.md), [machine-order](machine-order.md), [redeem-codes](redeem-codes.md), [redeem-code](redeem-code.md), [shop-orders](shop-orders.md), [shop-order](shop-order.md).

### Permission and role checks

| Expression | Evidence |
| --- | --- |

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
- `client/src/pages/admin/machines/ownerBits.tsx`
- `client/src/pages/admin/machines/ownerRules.ts`
- `client/src/pages/admin/machines/CustomerBalance.tsx`
- `client/src/pages/admin/machines/shopBits.tsx`
- `client/src/pages/admin/machines/WarningPanel.tsx`
- `client/src/pages/admin/machines/shopOrderRules.ts`
- `client/src/pages/admin/machines/ReasonDialog.tsx`
<!-- /dashboard-workflow-audit:generated -->
