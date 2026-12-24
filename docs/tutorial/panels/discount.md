# Discounts

## Reviewed behavior

Route: admin `/admin/discounts/:promoId`; other consoles append `/discounts/:promoId`. Gate `discounts.view`; changes need `discounts.edit`, and an all-machines promotion is admin only (`AdminMachinePromotionDetail.tsx:43`). Leaving with form changes asks "You have unsaved changes. Discard them?". No Orders or Report links.

Evidence paths are relative to `client/src/pages/admin/`.

| Widget/action | Test ID | Behavior/condition | Evidence |
| --- | --- | --- | --- |
| Status, pause, delete | `promotion-status`, `button-pause-promotion`, `button-delete-promotion`, dialog `delete-promotion` | Pause asks first (dialog `pause-promotion`), Resume does not; delete returns to the list with a notice | `AdminMachinePromotionDetail.tsx:112`, `:200` |
| Messages | `promotion-error` (retry if not loaded), `promotion-refs-error` (retry), `promotion-notice`, `promotion-overlap` | Overlap is a warning | `AdminMachinePromotionDetail.tsx:149` |
| Read-only | `card-promotion-summary`, `promotion-admin-only` | Shown when not editable; admin-only note explains all-machines scope | `AdminMachinePromotionDetail.tsx:161`, `:209` |
| Details | `card-promotion-details`, `#promotion-name`, `promotion-start-date/time`, `promotion-end-date/time`, `promotion-end-plus-<months>` | Name up to 40 characters; start and end required (India time) | `machines/PromotionForm.tsx:96` |
| Machines | `card-promotion-machines`, `promotion-scope-all`, `promotion-scope-chosen`, `promotion-scope-picker`, `error-promotion-scope` | "All machines" is admin only | `machines/PromotionForm.tsx:115` |
| Drinks | `card-promotion-goods`, `promotion-item-<i>`, `#item-good-<i>` and `input-item-price-<i>` ("Discount price (₹)"), `remove-item-<i>`, `button-add-item` ("Add good"), `error-items` | Up to 100 drinks | `machines/PromotionForm.tsx:127` |
| Errors | `promotion-form-error`, `button-reload-promotion` | "Some fields need fixing."; reload after a stale write | `machines/PromotionForm.tsx:89` |
| Save changes | `button-save-promotion` | An ended promotion can run again by setting a new end time | `machines/PromotionForm.tsx:199` |

API: `GET/PATCH/DELETE /promotions/:id`, `PUT /promotions/:id/paused` (`client/src/lib/adminMachineApi.ts:404-415`).

Related: [Discounts](discounts.md), [Drinks](drinks.md).

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `discounts/:promoId`; admin /admin/discounts/:promoId, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): { <span className="flex flex-wrap items-center gap-2"> <ConsoleLink href={copy.href} className="text-primary hover:underline"> {copy.title} </ConsoleLink> {promotion && ( <> <span aria-hidden>·</span> <span className="font-mono text-xs">{promotion.no}</span> {status && ( <Pill className={status.className} testId="promotion-status"> {status.text} </Pill> )} <span aria-hidden>·</span> <span> Saved {formatIstStamp(promotion.updatedAt)} {promotion.updatedBy ? ` by ${promotion.updatedBy}` : ""} </span> </> )} </span> }. Page source: `client/src/pages/admin/AdminMachinePromotionDetail.tsx`. Permission: read page guard. Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| MachinesHeader | {promotion ? promotion.name : copy.title} | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:102` |
| Pill | not explicit | promotion-status | none | status; promotion | root JSX | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:114` |
| Button | not explicit | button-pause-promotion | onClick={() => (promotion.paused ? void togglePaused() : setConfirmingPause(true))} | promotion.status !== "ended"; promotion && canEdit; disabled={busy} | root JSX | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:132` |
| Button | Delete | button-delete-promotion | onClick={() => setConfirming(true)} | promotion && canEdit; disabled={busy} | root JSX | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:136` |
| ProblemPanel | not explicit | promotion-error | onRetry={promotion ? undefined : () => void load()} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:151` |
| ProblemPanel | not explicit | promotion-refs-error | onRetry={retryRefs} | canEdit | root JSX | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:152` |
| SuccessPanel | not explicit | promotion-notice | none | notice; (notice \|\| warning) | root JSX | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:155` |
| WarningPanel | not explicit | promotion-overlap | none | warning; (notice \|\| warning) | root JSX | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:156` |
| p | not explicit | promotion-admin-only | none | mayEdit && adminOnly; promotion && !canEdit (true branch) | root JSX | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:163` |
| PromotionForm | not explicit | none | onSubmit={(input) => { setNotice(null); setWarning(null); return updatePromotion(promotion.promoId, input, promotion.version); }}; onSaved={(saved) => { setNotice(savedNotice(saved.promotion, "Saved.", promotion.status === "active")); setWarning(overlapWarning(saved.overlaps)); setPromotion(saved.promotion); }}; onReload={() => void load()} | promotion && goods (true branch); promotion && !canEdit (false branch) | root JSX | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:170` |
| ConfirmDialog | {promotion ? `Pause ${promotion.name}?` : `Pause ${copy.one}`} | pause-promotion | onConfirm={() => void togglePaused()}; onClose={() => setConfirmingPause(false)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:193` |
| ConfirmDialog | {promotion ? `Delete ${promotion.name}?` : `Delete ${copy.one}`} | delete-promotion | onConfirm={() => void confirmDelete()}; onClose={() => setConfirming(false)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:203` |
| Card | Details | card-promotion-summary | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:221` |
| Fields | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:222` |
| Field | Starts | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:223` |
| Field | Ends | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:224` |
| Field | Drinks | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:225` |
| Field | Machines | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:226` |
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
| ProblemPanel | not explicit | promotion-form-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PromotionForm.tsx:89` |
| Button | Reload | button-reload-promotion | onClick={onReload} | stale && onReload | dependency candidate | `client/src/pages/admin/machines/PromotionForm.tsx:91` |
| Card | Details | card-promotion-details | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PromotionForm.tsx:96` |
| FormRow | Name | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PromotionForm.tsx:98` |
| TextInput | not explicit | none | onChange={(name) => set("name", name)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PromotionForm.tsx:99` |
| TimeField | Start | promotion-start | onChange={(start) => set("start", start)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PromotionForm.tsx:101` |
| EndField | not explicit | promotion-end | onChange={(end) => set("end", end)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PromotionForm.tsx:102` |
| Card | Where it applies | card-promotion-machines | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PromotionForm.tsx:106` |
| MachineScopeField | not explicit | promotion-scope | onChange={(scope) => setValues((v) => ({ ...v, ...scope }))} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PromotionForm.tsx:108` |
| Card | Drinks | card-promotion-goods | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PromotionForm.tsx:120` |
| FieldError | not explicit | error-items | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PromotionForm.tsx:130` |
| li | not explicit | {`promotion-item-${i}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PromotionForm.tsx:135` |
| NativeSelect | not explicit | none | onChange={(goodsId) => updateItem(row.key, { goodsId })} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PromotionForm.tsx:146` |
| FieldError | not explicit | {`error-items.${i}.goodsId`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PromotionForm.tsx:150` |
| Input | not explicit | {`input-item-price-${i}`} | onChange={(event) => updateItem(row.key, { price: event.target.value })} | kind === "discount" | dependency candidate | `client/src/pages/admin/machines/PromotionForm.tsx:157` |
| FieldError | not explicit | {`error-items.${i}.priceInr`} | none | kind === "discount" | dependency candidate | `client/src/pages/admin/machines/PromotionForm.tsx:165` |
| button | {`Remove ${good?.name ?? "this good"}`} | {`remove-item-${i}`} | onClick={() => setValues((v) => ({ ...v, items: v.items.filter((r) => r.key !== row.key) }))} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PromotionForm.tsx:168` |
| Button | Add good | button-add-item | onClick={() => setValues((v) => ({ ...v, items: [...v.items, blankItem()] }))} | disabled={values.items.length >= MAX_PROMOTION_ITEMS} | dependency candidate | `client/src/pages/admin/machines/PromotionForm.tsx:182` |
| Button | not explicit | button-save-promotion | onClick={() => void save()} | disabled={saving} | dependency candidate | `client/src/pages/admin/machines/PromotionForm.tsx:199` |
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
| p | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/WarningPanel.tsx:3` |
| ConsoleLink | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/entityLinks.tsx:24` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| deletePromotion | DELETE | /promotions/${seg(promoId)} | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:87` | `client/src/lib/adminMachineApi.ts:415` |
| fetchPromotion | GET | /promotions/${seg(promoId)} | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:47` | `client/src/lib/adminMachineApi.ts:404` |
| setPromotionPaused | PUT | /promotions/${seg(promoId)}/paused | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:71` | `client/src/lib/adminMachineApi.ts:412` |
| updatePromotion | PATCH | /promotions/${seg(promoId)} | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:180` | `client/src/lib/adminMachineApi.ts:409` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |
| fetchAllGoods | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/usePromotionRefs.ts:15` (dependency candidate) | `client/src/lib/adminMachineApi.ts:387` |
| fetchAllMachines | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/usePromotionRefs.ts:15` (dependency candidate) | `client/src/lib/adminMachineApi.ts:133` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| router.push | consoleHref(session.role, copy.href) | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:95` |
| consoleHref | session.role, copy.href | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:95` |
| ConsoleLink | {copy.href} | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:106` |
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
| ConsoleLink | {href} | `client/src/pages/admin/machines/entityLinks.tsx:24` |
| GatedLink | {machinePath(sn)} | `client/src/pages/admin/machines/entityLinks.tsx:38` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): [new-product](new-product.md).

### Permission and role checks

| Expression | Evidence |
| --- | --- |
| mayEdit = session.can.has(kind === "discount" ? "discounts.edit" : "newProducts.edit") | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:32` |
| session.can.has(kind === "discount" ? "discounts.edit" : "newProducts.edit") | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:32` |
| adminOnly = promotion !== null && adminOnlyScope(session.role, promotion) | `client/src/pages/admin/AdminMachinePromotionDetail.tsx:43` |

### Read dependencies

- `client/src/pages/admin/AdminMachinePromotionDetail.tsx`
- `client/src/pages/admin/machines/ConsoleLink.tsx`
- `client/src/pages/admin/machines/consolePaths.ts`
- `client/src/pages/admin/machines/viewer.tsx`
- `client/src/pages/admin/useAdminGuard.ts`
- `client/src/pages/admin/AdminShell.tsx`
- `client/src/pages/admin/adminFormat.ts`
- `client/src/pages/admin/machines/consoleHost.ts`
- `client/src/pages/admin/machines/scopeBits.tsx`
- `client/src/pages/admin/machines/formBits.tsx`
- `client/src/pages/admin/machines/quickEnd.ts`
- `client/src/pages/admin/machines/MachinesShell.tsx`
- `client/src/pages/admin/ShellTopBar.tsx`
- `client/src/pages/admin/machines/newFeedbackCount.ts`
- `client/src/pages/admin/AdminUi.tsx`
- `client/src/pages/admin/machines/PromotionForm.tsx`
- `client/src/pages/admin/machines/MachinesUi.tsx`
- `client/src/pages/admin/pageState.ts`
- `client/src/pages/admin/machines/promotionRules.ts`
- `client/src/pages/admin/machines/adRules.ts`
- `client/src/pages/admin/machines/WarningPanel.tsx`
- `client/src/pages/admin/machines/flash.ts`
- `client/src/pages/admin/machines/usePromotionRefs.ts`
- `client/src/pages/admin/machines/entityLinks.tsx`
<!-- /dashboard-workflow-audit:generated -->
