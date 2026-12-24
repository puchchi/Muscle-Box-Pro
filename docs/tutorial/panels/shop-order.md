# Website order

## Reviewed behavior

Route: admin `/admin/shop-orders/:orderId`; other consoles append `/shop-orders/:orderId`. Gate `shopOrders.view`; the Actions card needs `shopOrders.refund.edit`.

Evidence paths are relative to `client/src/pages/admin/`.

| Widget/action | Test ID | Behavior/condition | Evidence |
| --- | --- | --- | --- |
| Load | `shop-order-error` (retry), `shop-order-loading`, `shop-order-done` | | `AdminShopOrderDetail.tsx:87` |
| Order card | `card-shop-order`, `shop-order-status`, `shop-order-code`, `shop-order-used`, `shop-order-guest-email`, `shop-order-customer-retry` | Machine link gated; code link needs `redeemCodes.view`; Razorpay payment shown with `customers.view` | `AdminShopOrderDetail.tsx:176` |
| Actions | `card-shop-actions`, `button-shop-refund`, `button-shop-reissue` ("Reissue for another drink"), `button-shop-finish-reissue`, `button-shop-retry-refund`, `shop-pending-reissue`, `shop-no-actions` | Buttons depend on order state; otherwise a reason is shown (used, refunding, refunded, unpaid, code being made) | `AdminShopOrderDetail.tsx:228`, `:266` |
| Refund | `dialog-shop-refund`, `dialog-shop-refund-reason`, `dialog-shop-refund-confirm` | Reason required; "Refund"; cannot be undone | `AdminShopOrderDetail.tsx:118` |
| Retry refund | `dialog-retry-refund`, `dialog-retry-refund-confirm` | "Try again" | `AdminShopOrderDetail.tsx:128` |
| Finish reissue | `dialog-finish-reissue`, `-reason`, `-confirm` | Reason required; "Finish reissue" | `AdminShopOrderDetail.tsx:142` |
| Reissue | `dialog-shop-reissue`, `select-reissue-machine`, `reissue-drinks`, `reissue-drink-<goodsId>`, `reissue-no-drinks`, `reissue-machines-error` (retry), `input-shop-reissue-reason`, `dialog-shop-reissue-confirm` | Only drinks at the order price or less; confirm needs drink and reason. X/Escape with a typed reason asks to discard | `AdminShopOrderDetail.tsx:368-448` |
| History | `card-shop-refund`, `card-shop-earlier-codes` | | `AdminShopOrderDetail.tsx:279` |

API: `GET /orders/:id`, `POST /orders/:id/refund`, `/retry-refund`, `/reissue` on the shop admin API (`client/src/lib/shopAdminApi.ts:36-46`).

Related: [Website orders](shop-orders.md), [Customer](customer.md), [Redeem code](redeem-code.md).

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `shop-orders/:orderId`; admin /admin/shop-orders/:orderId, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): { <span className="flex flex-wrap items-center gap-2"> <ConsoleLink href="/shop-orders" className="text-primary hover:underline"> Website orders </ConsoleLink> <span aria-hidden>/</span> <span className="font-mono text-xs">{orderId}</span> </span> }. Page source: `client/src/pages/admin/AdminShopOrderDetail.tsx`. Permission: "shopOrders.view". Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| MachinesHeader | Website order | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:74` |
| ProblemPanel | not explicit | shop-order-error | onRetry={() => void load()} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:87` |
| div | Loading order | shop-order-loading | none | configured && !order && !problem | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:89` |
| SuccessPanel | not explicit | shop-order-done | none | done | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:93` |
| OrderCard | not explicit | none | none | order | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:98` |
| ActionsCard | not explicit | none | onOpen={setDialog} | session.can.has("shopOrders.refund.edit"); order | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:100` |
| RefundCard | not explicit | none | none | order | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:101` |
| EarlierCodesCard | not explicit | none | none | order | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:102` |
| ReasonDialog | Refund this order? | dialog-shop-refund | onClose={() => setDialog(null)}; onConfirm={(reason) => void act(() => refundShopOrder(order.shopOrderId, reason), "The code is off and the refund is queued. It is paid within a few minutes.")} | order | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:109` |
| ConfirmDialog | Try the refund again? | dialog-retry-refund | onClose={() => setDialog(null)}; onConfirm={() => void act(() => retryShopRefund(order.shopOrderId), "The refund is back in the queue.")} | order | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:120` |
| ReasonDialog | Finish the reissue? | dialog-finish-reissue | onClose={() => setDialog(null)}; onConfirm={(reason) => { const target = order.pendingReissue!; void act(() => reissueShopOrder(order.shopOrderId, { sn: target.sn, goodsId: target.goodsId, reason }), "The new code is made and the old one is off."); }} | order.pendingReissue; order | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:131` |
| ReissueDialog | not explicit | none | onClose={() => setDialog(null)}; onConfirm={(target) => void act(() => reissueShopOrder(order.shopOrderId, target), "The new code is made and the old one is off.")} | order | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:145` |
| dd | not explicit | {testId} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:162` |
| Card | Order | card-shop-order | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:176` |
| Fields | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:177` |
| Field | Order ID | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:178` |
| Row | Status | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:179` |
| ShopStatusPill | not explicit | shop-order-status | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:180` |
| Row | Machine | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:182` |
| Field | Drink | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:188` |
| Field | Paid | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:189` |
| Row | Code | shop-order-code | none | seesCustomers | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:191` |
| Field | Code used | shop-order-used | none | order.code | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:201` |
| Row | Customer | none | none | seesCustomers | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:203` |
| button | Couldn&apos;t load this customer. Try again | shop-order-customer-retry | onClick={shopCustomers.retry} | shopCustomers.failed; seesCustomers | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:206` |
| Field | Guest email | shop-order-guest-email | none | order.guestEmail | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:212` |
| Field | Razorpay payment | none | none | seesCustomers | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:213` |
| Field | Ordered | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:214` |
| Field | Paid at | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:215` |
| Field | Code made | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:216` |
| Field | Failed | none | none | order.failedAt | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:217` |
| Card | Actions | card-shop-actions | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:228` |
| WarningPanel | A reissue started and didn&apos;t finish. Finish it before anything else. A refund can&apos;t be made until it is done. | shop-pending-reissue | none | order.pendingReissue | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:231` |
| Empty | not explicit | shop-no-actions | none | !refundable && !reissuable && !retryable (true branch) | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:237` |
| Button | Refund | button-shop-refund | onClick={() => onOpen("refund")} | refundable; !refundable && !reissuable && !retryable (false branch) | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:241` |
| Button | Finish reissue | button-shop-finish-reissue | onClick={() => onOpen("finish")} | order.pendingReissue (true branch); reissuable; !refundable && !reissuable && !retryable (false branch) | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:247` |
| Button | Reissue for another drink | button-shop-reissue | onClick={() => onOpen("reissue")} | order.pendingReissue (false branch); reissuable; !refundable && !reissuable && !retryable (false branch) | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:251` |
| Button | Try the refund again | button-shop-retry-refund | onClick={() => onOpen("retry")} | retryable; !refundable && !reissuable && !retryable (false branch) | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:256` |
| Card | Refund | card-shop-refund | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:279` |
| Fields | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:280` |
| Field | Asked for by | none | none | full | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:281` |
| Field | Asked for at | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:282` |
| Field | Reason | none | none | full | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:283` |
| Field | Tried again | none | none | order.refundRetries > 0 | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:284` |
| Field | Razorpay refund | none | none | full | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:285` |
| Card | Earlier codes | card-shop-earlier-codes | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:294` |
| MachineDialog | Reissue for another drink | dialog-shop-reissue | onClose={onClose} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:361` |
| Button | not explicit | dialog-shop-reissue-confirm | onClick={() => onConfirm({ sn, goodsId, reason: trimmed })} | disabled={busy \|\| !goodsId \|\| trimmed.length === 0} | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:372` |
| ProblemPanel | not explicit | reissue-machines-error | onRetry={() => setMachinesError(null)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:384` |
| select | not explicit | select-reissue-machine | onChange={(event) => setSn(event.target.value)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:392` |
| fieldset | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:409` |
| p | No drink on this machine costs or less right now. Try another machine. | reissue-no-drinks | none | menu.kind === "ready" && menu.drinks.length === 0 | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:414` |
| div | not explicit | reissue-drinks | none | menu.kind === "ready" && menu.drinks.length > 0 | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:419` |
| input | not explicit | {`reissue-drink-${d.goodsId}`} | onChange={() => setGoodsId(d.goodsId)} | menu.kind === "ready" && menu.drinks.length > 0 | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:428` |
| ReasonField | not explicit | input-shop-reissue-reason | onChange={setReason} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:446` |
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
| p | not explicit | {`error-${htmlFor}`} | none | error | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:31` |
| Input | {ariaLabel} | {`input-${id}`} | onChange={(event) => onChange(event.target.value)}; onPaste={onPaste} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:67` |
| select | not explicit | {`input-${id}`} | onChange={(event) => onChange(event.target.value)} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:101` |
| button | {label} | {testId} | onClick={onClick} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:143` |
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
| p | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/WarningPanel.tsx:3` |
| Textarea | Reason | {testId} | onChange={(event) => onChange(event.target.value)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ReasonDialog.tsx:14` |
| MachineDialog | {title} | {testId} | onClose={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ReasonDialog.tsx:57` |
| Button | Cancel | none | onClick={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ReasonDialog.tsx:65` |
| Button | not explicit | {`${testId}-confirm`} | onClick={() => onConfirm(trimmed)} | disabled={busy \|\| !ready \|\| trimmed.length === 0} | dependency candidate | `client/src/pages/admin/machines/ReasonDialog.tsx:68` |
| ReasonField | not explicit | {`${testId}-reason`} | onChange={setReason} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ReasonDialog.tsx:82` |
| WarningPanel | The shop admin API isn&apos;t set up for this build. Set NEXT_PUBLIC_MBP_SHOP_ADMIN_API_URL and restart the site. | shop-admin-off | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:11` |
| Pill | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:20` |
| ConsoleLink | {label === customerId ? customerId : `${label}\n${customerId}`} | {`customer-email-${customerId}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:48` |
| button | Show only this customer's orders | {`customer-only-${customerId}`} | onClick={onOnly} | onOnly | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:57` |
| ListFilter | not explicit | none | none | onOnly | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:65` |
| ConsoleLink | not explicit | {`customer-email-${customerId}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:78` |
| CopyText | Copy email | none | none | email | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:81` |
| button | {copied ? "Copied" : label} | copy-customer-email | onClick={() => void navigator.clipboard?.writeText(text).then(() => setCopied(true), () => undefined)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/shopBits.tsx:96` |
| ConsoleLink | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/entityLinks.tsx:24` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| fetchAllMachines | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/AdminShopOrderDetail.tsx:335` | `client/src/lib/adminMachineApi.ts:133` |
| fetchShopOrder | GET | /orders/${seg(id)} | `client/src/pages/admin/AdminShopOrderDetail.tsx:45` | `client/src/lib/shopAdminApi.ts:36` |
| refundShopOrder | POST | /orders/${seg(id)}/refund | `client/src/pages/admin/AdminShopOrderDetail.tsx:117` | `client/src/lib/shopAdminApi.ts:38` |
| reissueShopOrder | POST | /orders/${seg(id)}/reissue | `client/src/pages/admin/AdminShopOrderDetail.tsx:140` | `client/src/lib/shopAdminApi.ts:45` |
| retryShopRefund | POST | /orders/${seg(id)}/retry-refund | `client/src/pages/admin/AdminShopOrderDetail.tsx:127` | `client/src/lib/shopAdminApi.ts:41` |
| shopAdminConfigured | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/AdminShopOrderDetail.tsx:35` | `client/src/lib/shopAdminApi.ts:15` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |
| fetchShopCustomer | GET | /customers/${seg(id)}${queryString({ ledgerCursor })} | `client/src/pages/admin/machines/useShopCustomers.ts:15` (dependency candidate) | `client/src/lib/shopAdminApi.ts:53` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| ConsoleLink | /shop-orders | `client/src/pages/admin/AdminShopOrderDetail.tsx:78` |
| GatedLink | {machinePath(order.sn)} | `client/src/pages/admin/AdminShopOrderDetail.tsx:183` |
| GatedLink | {`/redeem-codes/${encodeURIComponent(order.code)}`} | `client/src/pages/admin/AdminShopOrderDetail.tsx:193` |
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
| ConsoleLink | {customerHref(customerId)} | `client/src/pages/admin/machines/shopBits.tsx:48` |
| ConsoleLink | {customerHref(customerId)} | `client/src/pages/admin/machines/shopBits.tsx:78` |
| ConsoleLink | {href} | `client/src/pages/admin/machines/entityLinks.tsx:24` |
| GatedLink | {machinePath(sn)} | `client/src/pages/admin/machines/entityLinks.tsx:38` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): [machine-orders](machine-orders.md), [machine-order](machine-order.md), [redeem-codes](redeem-codes.md), [redeem-code](redeem-code.md), [shop-orders](shop-orders.md).

### Permission and role checks

| Expression | Evidence |
| --- | --- |
| session.can.has("shopOrders.refund.edit") | `client/src/pages/admin/AdminShopOrderDetail.tsx:100` |
| useCan() | `client/src/pages/admin/AdminShopOrderDetail.tsx:172` |
| useCan() | `client/src/pages/admin/AdminShopOrderDetail.tsx:276` |
| useCan() | `client/src/pages/admin/AdminShopOrderDetail.tsx:357` |

### Read dependencies

- `client/src/pages/admin/AdminShopOrderDetail.tsx`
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
- `client/src/pages/admin/machines/scopeBits.tsx`
- `client/src/pages/admin/machines/formBits.tsx`
- `client/src/pages/admin/machines/quickEnd.ts`
- `client/src/pages/admin/AdminUi.tsx`
- `client/src/pages/admin/machines/MachinesUi.tsx`
- `client/src/pages/admin/pageState.ts`
- `client/src/pages/admin/machines/WarningPanel.tsx`
- `client/src/pages/admin/machines/ReasonDialog.tsx`
- `client/src/pages/admin/machines/shopOrderRules.ts`
- `client/src/pages/admin/machines/shopBits.tsx`
- `client/src/pages/admin/machines/useShopCustomers.ts`
- `client/src/pages/admin/machines/entityLinks.tsx`
<!-- /dashboard-workflow-audit:generated -->
