# Redeem code

## Reviewed behavior

Route: admin `/admin/redeem-codes/:code`; other consoles append `/redeem-codes/:code`. Gate `redeemCodes.view`; editing needs `redeemCodes.edit`, and all-machines codes are admin only (`AdminMachineRedeemCodeDetail.tsx:54`). Leaving with form changes asks "You have unsaved changes. Discard them?" (`machines/CodeForm.tsx:55`).

Evidence paths are relative to `client/src/pages/admin/`.

| Widget/action | Test ID | Behavior/condition | Evidence |
| --- | --- | --- | --- |
| Status, Disable/Enable, Delete | `code-status`, `button-disable-code`, `button-delete-code`, dialog `delete-code` | Hidden for website codes and non-editors. Disable asks first (dialog `disable-code`), Enable does not; Delete only if never used | `AdminMachineRedeemCodeDetail.tsx:151`, `:227` |
| Messages | `code-error` (retry if not loaded), `code-refs-error` (retry), `code-notice`, `code-admin-only` | | `AdminMachineRedeemCodeDetail.tsx:171` |
| Website code | `card-shop-code`, `shop-code-source`, `shop-code-order` | Read-only; order link needs `shopOrders.view` | `AdminMachineRedeemCodeDetail.tsx:235` |
| Read-only summary | `card-code-summary` | For non-editors and admin-only codes | `AdminMachineRedeemCodeDetail.tsx:262` |
| Usage (`#usage`) | `card-code-usage`, `code-uses-table`, `use-<orderId>`, `code-uses-error` (retry) | Machine link needs `machines.list.view`, order link `orders.view`; status Used or "Given back" | `AdminMachineRedeemCodeDetail.tsx:275` |
| Theme, uses, window | `card-code-details`, `#code-theme`, `#code-uses`, `code-valid-from-date/time`, `code-valid-to-date/time` | India time; empty time means no limit | `machines/CodeForm.tsx:98` |
| Drinks | `card-code-goods`, `code-goods-<goodsId>`, `error-goodsIds` | Note counts chosen drinks | `machines/CodeForm.tsx:138` |
| Where it works | `card-code-machines`, `code-scope-all`, `code-scope-chosen`, `code-scope-picker` | "All machines" is admin only | `machines/CodeForm.tsx:146` |
| Errors | `code-form-error`, `button-reload-code` | "Some fields need fixing."; reload after stale write | `machines/CodeForm.tsx:87` |
| Save | `button-save-code`, `code-value` | Code text cannot be changed | `machines/CodeForm.tsx:152` |

API: `GET /redeem-codes/:code`, `GET /redeem-codes/:code/uses`, `PATCH /redeem-codes/:code` with `expectedVersion`, `PUT /redeem-codes/:code/disabled`, `DELETE /redeem-codes/:code` (`client/src/lib/adminMachineApi.ts:420-433`).

Related: [Redeem codes](redeem-codes.md), [Website order](shop-order.md), [Machine order](machine-order.md).

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `redeem-codes/:code`; admin /admin/redeem-codes/:code, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): { <span className="flex flex-wrap items-center gap-2"> <ConsoleLink href="/redeem-codes" className="text-primary hover:underline"> Redeem codes </ConsoleLink> {code && ( <> <span aria-hidden>·</span> <span className="font-mono text-xs">{code.serialNo}</span> {status && ( <Pill className={status.className} testId="code-status"> {status.text} </Pill> )} <span aria-hidden>·</span> <span className="tabular-nums"> {code.usedCount} of {code.usesAllowed} used </span> </> )} </span> }. Page source: `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx`. Permission: "redeemCodes.view". Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| MachinesHeader | {code ? code.code : "Redeem code"} | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:124` |
| Pill | not explicit | code-status | none | status; code | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:136` |
| Button | not explicit | button-disable-code | onClick={() => (code.disabled ? void toggleDisabled() : setConfirmingDisable(true))} | code && !shop && canEdit; disabled={busy} | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:153` |
| Button | Delete | button-delete-code | onClick={() => setConfirming(true)} | code.canDelete; code && !shop && canEdit; disabled={busy} | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:157` |
| ProblemPanel | not explicit | code-error | onRetry={code ? undefined : () => void load()} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:173` |
| ProblemPanel | not explicit | code-refs-error | onRetry={retryRefs} | canEdit && !shop | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:174` |
| SuccessPanel | not explicit | code-notice | none | notice | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:177` |
| ShopCodeCard | not explicit | none | none | code && shop (true branch) | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:183` |
| UsageCard | not explicit | none | onRetry={() => void loadUses()} | code && shop (true branch) | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:184` |
| p | not explicit | code-admin-only | none | mayEdit && adminOnlyScope(session.role, code); code && !canEdit (true branch); code && shop (false branch) | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:189` |
| CodeSummaryCard | not explicit | none | none | code && !canEdit (true branch); code && shop (false branch) | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:193` |
| UsageCard | not explicit | none | onRetry={() => void loadUses()} | code && !canEdit (true branch); code && shop (false branch) | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:194` |
| CodeForm | not explicit | none | onSubmit={(_, input) => { setNotice(null); return updateRedeemCode(code.code, input, code.version); }}; onSaved={(saved) => { setNotice(codeSavedNotice(saved, "Saved.")); setCode(saved); }}; onReload={() => void load()} | code && goods (true branch); code && !canEdit (false branch); code && shop (false branch) | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:198` |
| UsageCard | not explicit | none | onRetry={() => void loadUses()} | code && goods (true branch); code && !canEdit (false branch); code && shop (false branch) | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:214` |
| ConfirmDialog | {code ? `Disable ${code.code}?` : "Disable code"} | disable-code | onConfirm={() => void toggleDisabled()}; onClose={() => setConfirmingDisable(false)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:220` |
| ConfirmDialog | {code ? `Delete ${code.code}?` : "Delete code"} | delete-code | onConfirm={() => void confirmDelete()}; onClose={() => setConfirming(false)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:231` |
| Card | From the website shop | card-shop-code | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:248` |
| Fields | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:249` |
| Field | Source | shop-code-source | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:250` |
| Field | Shop order | shop-code-order | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:251` |
| Field | Drinks | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:265` |
| Field | Machines | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:266` |
| Field | Valid | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:267` |
| Card | Code | card-code-summary | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:275` |
| Fields | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:276` |
| Field | Theme | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:277` |
| Field | Drinks | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:278` |
| Field | Machines | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:279` |
| Field | Valid | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:280` |
| Card | Usage | card-code-usage | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:288` |
| ProblemPanel | not explicit | code-uses-error | onRetry={onRetry} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:290` |
| DataTable | not explicit | code-uses-table | none | !(problem && uses === null) | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:292` |
| Head | not explicit | none | none | !(problem && uses === null) | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:293` |
| Col | When | none | none | !(problem && uses === null) | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:294` |
| Col | Machine | none | none | !(problem && uses === null) | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:295` |
| Col | Good | none | none | !(problem && uses === null) | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:296` |
| Col | Order | none | none | !(problem && uses === null) | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:297` |
| Col | Result | none | none | !(problem && uses === null) | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:298` |
| tr | not explicit | {`use-${u.orderId}`} | none | !uses \|\| uses.length === 0 (false branch); !(problem && uses === null) | root JSX | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:305` |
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
| ProblemPanel | not explicit | code-form-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/CodeForm.tsx:81` |
| Button | Reload | button-reload-code | onClick={onReload} | stale && onReload | dependency candidate | `client/src/pages/admin/machines/CodeForm.tsx:83` |
| Card | Code | card-code-details | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/CodeForm.tsx:88` |
| FormRow | Code | none | none | isNew (true branch) | dependency candidate | `client/src/pages/admin/machines/CodeForm.tsx:91` |
| TextInput | not explicit | none | onChange={(c) => set("code", c.toUpperCase())} | isNew (true branch) | dependency candidate | `client/src/pages/admin/machines/CodeForm.tsx:94` |
| Button | Generate | button-generate-code | onClick={() => set("code", generateCode())} | isNew (true branch) | dependency candidate | `client/src/pages/admin/machines/CodeForm.tsx:96` |
| p | not explicit | code-value | none | isNew (false branch) | dependency candidate | `client/src/pages/admin/machines/CodeForm.tsx:105` |
| FormRow | Theme | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/CodeForm.tsx:110` |
| TextInput | not explicit | none | onChange={(theme) => set("theme", theme)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/CodeForm.tsx:111` |
| FormRow | Uses allowed | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/CodeForm.tsx:116` |
| TextInput | not explicit | none | onChange={(u) => set("usesAllowed", u)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/CodeForm.tsx:122` |
| TimeField | Valid from | code-valid-from | onChange={(t) => set("validFrom", t)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/CodeForm.tsx:125` |
| TimeField | Valid to | code-valid-to | onChange={(t) => set("validTo", t)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/CodeForm.tsx:126` |
| Card | Drinks | card-code-goods | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/CodeForm.tsx:130` |
| GoodsPicker | not explicit | code-goods | onChange={(ids) => set("goodsIds", ids)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/CodeForm.tsx:132` |
| FieldError | not explicit | error-goodsIds | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/CodeForm.tsx:133` |
| Card | Where it works | card-code-machines | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/CodeForm.tsx:137` |
| MachineScopeField | not explicit | code-scope | onChange={(scope) => setValues((v) => ({ ...v, ...scope }))} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/CodeForm.tsx:139` |
| Button | not explicit | button-save-code | onClick={() => void save()} | disabled={saving} | dependency candidate | `client/src/pages/admin/machines/CodeForm.tsx:152` |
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
| ConsoleLink | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/entityLinks.tsx:24` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| deleteRedeemCode | DELETE | /redeem-codes/${seg(code)} | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:108` | `client/src/lib/adminMachineApi.ts:431` |
| fetchRedeemCode | GET | /redeem-codes/${seg(code)} | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:58` | `client/src/lib/adminMachineApi.ts:420` |
| fetchRedeemUses | GET | /redeem-codes/${seg(code)}/uses | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:58` | `client/src/lib/adminMachineApi.ts:433` |
| setRedeemCodeDisabled | PUT | /redeem-codes/${seg(code)}/disabled | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:93` | `client/src/lib/adminMachineApi.ts:428` |
| updateRedeemCode | PATCH | /redeem-codes/${seg(code)} | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:206` | `client/src/lib/adminMachineApi.ts:425` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |
| fetchAllGoods | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/usePromotionRefs.ts:15` (dependency candidate) | `client/src/lib/adminMachineApi.ts:387` |
| fetchAllMachines | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/usePromotionRefs.ts:15` (dependency candidate) | `client/src/lib/adminMachineApi.ts:133` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| router.push | consoleHref(session.role, "/redeem-codes") | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:116` |
| consoleHref | session.role, "/redeem-codes" | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:116` |
| ConsoleLink | /redeem-codes | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:128` |
| GatedLink | {`/shop-orders/${encodeURIComponent(code.shopOrderId)}`} | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:255` |
| GatedLink | {machinePath(u.sn)} | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:308` |
| GatedLink | {`/orders/${encodeURIComponent(u.orderId)}`} | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:315` |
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

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): [machine-orders](machine-orders.md), [machine-order](machine-order.md), [redeem-codes](redeem-codes.md), [shop-orders](shop-orders.md), [shop-order](shop-order.md).

### Permission and role checks

| Expression | Evidence |
| --- | --- |
| mayEdit = session.can.has("redeemCodes.edit") | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:43` |
| session.can.has("redeemCodes.edit") | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:43` |
| canEdit = mayEdit && !(code !== null && adminOnlyScope(session.role, code)) | `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx:55` |

### Read dependencies

- `client/src/pages/admin/AdminMachineRedeemCodeDetail.tsx`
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
- `client/src/pages/admin/machines/CodeForm.tsx`
- `client/src/pages/admin/machines/MachinesUi.tsx`
- `client/src/pages/admin/pageState.ts`
- `client/src/pages/admin/machines/codeRules.ts`
- `client/src/pages/admin/machines/adRules.ts`
- `client/src/pages/admin/machines/flash.ts`
- `client/src/pages/admin/machines/usePromotionRefs.ts`
- `client/src/pages/admin/machines/entityLinks.tsx`
<!-- /dashboard-workflow-audit:generated -->
