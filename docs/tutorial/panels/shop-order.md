# Website order

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `shop-orders/:orderId`; admin /admin/shop-orders/:orderId, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): { <span className="flex flex-wrap items-center gap-2"> <ConsoleLink href="/shop-orders" className="text-primary hover:underline"> Website orders </ConsoleLink> <span aria-hidden>/</span> <span className="font-mono text-xs">{orderId}</span> </span> }. Page source: `client/src/pages/admin/AdminShopOrderDetail.tsx`. Permission: "shopOrders.view". Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| MachinesHeader | Website order | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:67` |
| ProblemPanel | not explicit | shop-order-error | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:80` |
| SuccessPanel | not explicit | shop-order-done | none | done | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:83` |
| OrderCard | not explicit | none | none | order | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:88` |
| ActionsCard | not explicit | none | onOpen={setDialog} | session.can.has("shopOrders.refund.edit"); order | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:90` |
| RefundCard | not explicit | none | none | order | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:91` |
| EarlierCodesCard | not explicit | none | none | order | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:92` |
| ReasonDialog | Refund this order? | dialog-shop-refund | onClose={() => setDialog(null)}; onConfirm={(reason) => void act(() => refundShopOrder(order.shopOrderId, reason), "The code is off and the refund is queued. It is paid within a few minutes.")} | order | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:99` |
| ConfirmDialog | Try the refund again? | dialog-retry-refund | onClose={() => setDialog(null)}; onConfirm={() => void act(() => retryShopRefund(order.shopOrderId), "The refund is back in the queue.")} | order | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:110` |
| ReasonDialog | Finish the reissue? | dialog-finish-reissue | onClose={() => setDialog(null)}; onConfirm={(reason) => { const target = order.pendingReissue!; void act(() => reissueShopOrder(order.shopOrderId, { sn: target.sn, goodsId: target.goodsId, reason }), "The new code is made and the old one is off."); }} | order.pendingReissue; order | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:121` |
| ReissueDialog | not explicit | none | onClose={() => setDialog(null)}; onConfirm={(target) => void act(() => reissueShopOrder(order.shopOrderId, target), "The new code is made and the old one is off.")} | order | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:135` |
| dd | not explicit | {testId} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:152` |
| Card | Order | card-shop-order | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:165` |
| Fields | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:166` |
| Field | Order ID | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:167` |
| Row | Status | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:168` |
| ShopStatusPill | not explicit | shop-order-status | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:169` |
| Row | Machine | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:171` |
| Field | Drink | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:177` |
| Field | Paid | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:178` |
| Row | Code | shop-order-code | none | seesCustomers | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:180` |
| Field | Code used | shop-order-used | none | order.code | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:190` |
| Row | Customer | none | none | seesCustomers | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:192` |
| Field | Guest email | shop-order-guest-email | none | order.guestEmail | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:196` |
| Field | Razorpay payment | none | none | seesCustomers | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:197` |
| Field | Ordered | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:198` |
| Field | Paid at | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:199` |
| Field | Code made | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:200` |
| Field | Failed | none | none | order.failedAt | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:201` |
| Card | Actions | card-shop-actions | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:212` |
| WarningPanel | A reissue started and didn&apos;t finish. Finish it before anything else. A refund can&apos;t be made until it is done. | shop-pending-reissue | none | order.pendingReissue | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:215` |
| Empty | not explicit | shop-no-actions | none | !refundable && !reissuable && !retryable (true branch) | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:221` |
| Button | Refund | button-shop-refund | onClick={() => onOpen("refund")} | refundable; !refundable && !reissuable && !retryable (false branch) | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:225` |
| Button | Finish reissue | button-shop-finish-reissue | onClick={() => onOpen("finish")} | order.pendingReissue (true branch); reissuable; !refundable && !reissuable && !retryable (false branch) | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:231` |
| Button | Reissue for another drink | button-shop-reissue | onClick={() => onOpen("reissue")} | order.pendingReissue (false branch); reissuable; !refundable && !reissuable && !retryable (false branch) | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:235` |
| Button | Try the refund again | button-shop-retry-refund | onClick={() => onOpen("retry")} | retryable; !refundable && !reissuable && !retryable (false branch) | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:240` |
| Card | Refund | card-shop-refund | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:263` |
| Fields | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:264` |
| Field | Asked for by | none | none | full | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:265` |
| Field | Asked for at | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:266` |
| Field | Reason | none | none | full | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:267` |
| Field | Tried again | none | none | order.refundRetries > 0 | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:268` |
| Field | Razorpay refund | none | none | full | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:269` |
| Card | Earlier codes | card-shop-earlier-codes | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:278` |
| MachineDialog | Reissue for another drink | dialog-shop-reissue | onClose={onClose} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:341` |
| Button | Cancel | none | onClick={onClose} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:350` |
| Button | not explicit | dialog-shop-reissue-confirm | onClick={() => onConfirm({ sn, goodsId, reason: trimmed })} | disabled={busy \|\| !goodsId \|\| trimmed.length === 0} | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:353` |
| select | not explicit | select-reissue-machine | onChange={(event) => setSn(event.target.value)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:368` |
| fieldset | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:385` |
| p | No drink on this machine costs or less right now. Try another machine. | reissue-no-drinks | none | menu.kind === "ready" && menu.drinks.length === 0 | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:390` |
| div | not explicit | reissue-drinks | none | menu.kind === "ready" && menu.drinks.length > 0 | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:395` |
| input | not explicit | {`reissue-drink-${d.goodsId}`} | onChange={() => setGoodsId(d.goodsId)} | menu.kind === "ready" && menu.drinks.length > 0 | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:404` |
| ReasonField | not explicit | input-shop-reissue-reason | onChange={setReason} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminShopOrderDetail.tsx:422` |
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
| div | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:182` |
| input | All machines | {`${testId}-all`} | onChange={() => onChange({ allMachines: true, sns })} | admin | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:187` |
| input | Chosen machines | {`${testId}-chosen`} | onChange={() => onChange({ allMachines: false, sns })} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:199` |
| MachinePicker | not explicit | {`${testId}-picker`} | onChange={(next) => onChange({ allMachines: false, sns: next })} | !allMachines | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:210` |
| FieldError | not explicit | {`error-${testId}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:211` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:234` |
| Input | Find a good | none | onChange={(event) => setQuery(event.target.value)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:236` |
| input | not explicit | {`${testId}-${g.goodsId}`} | onChange={() => toggle(g.goodsId)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/scopeBits.tsx:249` |
| p | not explicit | {`error-${htmlFor}`} | none | error | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:31` |
| Input | {ariaLabel} | {`input-${id}`} | onChange={(event) => onChange(event.target.value)}; onPaste={onPaste} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:67` |
| select | not explicit | {`input-${id}`} | onChange={(event) => onChange(event.target.value)} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:101` |
| button | {label} | {testId} | onClick={onClick} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:143` |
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

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| fetchAllMachines | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/AdminShopOrderDetail.tsx:318` | `client/src/lib/adminMachineApi.ts:133` |
| fetchShopOrder | GET | /orders/${seg(id)} | `client/src/pages/admin/AdminShopOrderDetail.tsx:43` | `client/src/lib/shopAdminApi.ts:36` |
| refundShopOrder | POST | /orders/${seg(id)}/refund | `client/src/pages/admin/AdminShopOrderDetail.tsx:107` | `client/src/lib/shopAdminApi.ts:38` |
| reissueShopOrder | POST | /orders/${seg(id)}/reissue | `client/src/pages/admin/AdminShopOrderDetail.tsx:130` | `client/src/lib/shopAdminApi.ts:45` |
| retryShopRefund | POST | /orders/${seg(id)}/retry-refund | `client/src/pages/admin/AdminShopOrderDetail.tsx:117` | `client/src/lib/shopAdminApi.ts:41` |
| shopAdminConfigured | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/AdminShopOrderDetail.tsx:34` | `client/src/lib/shopAdminApi.ts:15` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |
| fetchShopCustomer | GET | /customers/${seg(id)}${queryString({ ledgerCursor })} | `client/src/pages/admin/machines/useShopCustomers.ts:14` (dependency candidate) | `client/src/lib/shopAdminApi.ts:50` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| ConsoleLink | /shop-orders | `client/src/pages/admin/AdminShopOrderDetail.tsx:71` |
| ConsoleLink | {`/${encodeURIComponent(order.sn)}`} | `client/src/pages/admin/AdminShopOrderDetail.tsx:172` |
| ConsoleLink | {`/redeem-codes/${encodeURIComponent(order.code)}`} | `client/src/pages/admin/AdminShopOrderDetail.tsx:182` |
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
| ConsoleLink | {customerHref(customerId)} | `client/src/pages/admin/machines/shopBits.tsx:48` |
| ConsoleLink | {customerHref(customerId)} | `client/src/pages/admin/machines/shopBits.tsx:78` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): [machine-orders](machine-orders.md), [machine-order](machine-order.md), [redeem-codes](redeem-codes.md), [redeem-code](redeem-code.md), [shop-orders](shop-orders.md).

### Permission and role checks

| Expression | Evidence |
| --- | --- |
| session.can.has("shopOrders.refund.edit") | `client/src/pages/admin/AdminShopOrderDetail.tsx:90` |
| useCan() | `client/src/pages/admin/AdminShopOrderDetail.tsx:162` |
| useCan() | `client/src/pages/admin/AdminShopOrderDetail.tsx:260` |
| useCan() | `client/src/pages/admin/AdminShopOrderDetail.tsx:337` |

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
- `client/src/pages/admin/machines/WarningPanel.tsx`
- `client/src/pages/admin/machines/ReasonDialog.tsx`
- `client/src/pages/admin/machines/shopOrderRules.ts`
- `client/src/pages/admin/machines/shopBits.tsx`
- `client/src/pages/admin/machines/useShopCustomers.ts`
<!-- /dashboard-workflow-audit:generated -->
