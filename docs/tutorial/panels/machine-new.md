# Add machine

## Reviewed purpose and behaviour

Register one machine. Admin `/admin/new`; append `/new` to the other console bases in [roles](../roles.md). Gate: `machines.add.edit` (`client/src/pages/admin/AdminMachineNew.tsx:47`). `?sn=` (from [Unregistered](unregistered.md)) fills and locks the serial: "From the unregistered list. Can't be changed."

States: `new-machine-loading`; `new-machine-error` with retry (`:62`). Link "Back to machines". Card `card-new-machine`, form `machine-form`.

1. Fill Machine ID (SN), Model ("Choose a model" when more than one), Machine Number, Name, Service phone, Address, Latitude, Longitude, Hot water max/min (default 85/80), Cold water max/min (default 8/5) (`machines/MachineForm.tsx:257-334`).
2. Switches: `input-enabled` "Enabled" (on by default), `input-qrPay` "QR payment", `input-freeVend` "Free vend". Turning Free vend on opens `confirm-free-vend` "Turn on free vend for X?" with "Turn on".
3. Press `button-save-machine` "Add machine". Success opens `/<sn>?tab=settings` ([detail](machine-detail.md)). Cancel returns to the console root.

Validation (`machines/MachineForm.tsx:104-176`): SN 4–64 characters of the allowed pattern; number required, up to 16 letters/digits/hyphens; name required, up to 40; phone up to 20 digits/spaces; address up to 200; latitude and longitude both or neither; hot water 40–98, cold 1–25, min below max. Server errors: `machine-form-error`. `confirm-turn-off` appears only when editing, not when adding.

Leaving with typed input asks "You have unsaved changes. Discard them?", including Cancel.

API: `fetchModels` (`inferred` from the Model list), `createMachine`.

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `new`; admin /admin/new, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): { <> Register a machine before it first calls in.{" "} <ConsoleLink href="/" className="text-primary hover:underline" > Back to machines </ConsoleLink> </> }. Page source: `client/src/pages/admin/AdminMachineNew.tsx`. Permission: "machines.list.view" AND "machines.add.edit". Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| MachinesHeader | Add machine | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineNew.tsx:52` |
| ProblemPanel | not explicit | new-machine-error | onRetry={() => void loadModels()} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineNew.tsx:66` |
| p | Loading… | new-machine-loading | none | !models && !problem | root JSX | `client/src/pages/admin/AdminMachineNew.tsx:68` |
| Card | Machine | card-new-machine | none | models | root JSX | `client/src/pages/admin/AdminMachineNew.tsx:73` |
| MachineForm | not explicit | none | onDirtyChange={setDirty}; onCancel={() => confirmLeave() && router.push(consoleHref(session.role))}; onSubmit={async (input) => { const result = await createMachine(input as MachineCreateInput); if (result.ok) router.push( consoleHref(session.role, `/${encodeURIComponent(result.data.machine.sn)}?tab=settings`), ); return result; }} | models | root JSX | `client/src/pages/admin/AdminMachineNew.tsx:75` |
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
| form | not explicit | machine-form | onSubmit={submit} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:257` |
| ProblemPanel | not explicit | machine-form-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:258` |
| Section | Settings | card-machine-settings | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:259` |
| FormRow | Machine ID (SN) | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:261` |
| TextInput | not explicit | none | onChange={set("sn")} | disabled={!adding \|\| Boolean(fixedSn)} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:267` |
| FormRow | Model | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:269` |
| NativeSelect | not explicit | none | onChange={set("modelId")} | disabled={!adding} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:275` |
| FormRow | Machine Number | none | none | shown("machineNumber") | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:284` |
| TextInput | not explicit | none | onChange={set("deviceExtNo")} | shown("machineNumber"); disabled={locked("machineNumber")} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:285` |
| FormRow | Name | none | none | shown("name") | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:289` |
| TextInput | not explicit | none | onChange={set("name")} | shown("name"); disabled={locked("name")} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:290` |
| FormRow | Service phone | none | none | shown("servicePhone") | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:294` |
| TextInput | not explicit | none | onChange={set("servicePhone")} | shown("servicePhone"); disabled={locked("servicePhone")} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:295` |
| FormRow | Address | none | none | shown("location") | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:306` |
| TextInput | not explicit | none | onChange={set("address")} | shown("location"); disabled={locked("location")} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:307` |
| FormRow | Latitude | none | none | shown("location") | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:309` |
| TextInput | not explicit | none | onChange={set("latitude")} | shown("location"); disabled={locked("location")} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:310` |
| FormRow | Longitude | none | none | shown("location") | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:312` |
| TextInput | not explicit | none | onChange={set("longitude")} | shown("location"); disabled={locked("location")} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:313` |
| FormRow | Hot water max (°C) | none | none | shown("hotWater") | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:319` |
| TextInput | not explicit | none | onChange={set("hotMax")} | shown("hotWater"); disabled={locked("hotWater")} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:320` |
| FormRow | Hot water min (°C) | none | none | shown("hotWater") | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:322` |
| TextInput | not explicit | none | onChange={set("hotMin")} | shown("hotWater"); disabled={locked("hotWater")} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:323` |
| FormRow | Cold water max (°C) | none | none | shown("coldWater") | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:329` |
| TextInput | not explicit | none | onChange={set("coldMax")} | shown("coldWater"); disabled={locked("coldWater")} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:330` |
| FormRow | Cold water min (°C) | none | none | shown("coldWater") | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:332` |
| TextInput | not explicit | none | onChange={set("coldMin")} | shown("coldWater"); disabled={locked("coldWater")} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:333` |
| Section | Status and payment | card-machine-payment | none | (shown("enabled") \|\| shown("qrPay") \|\| shown("freeVend")) | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:341` |
| div | not explicit | pay-settings | none | (shown("enabled") \|\| shown("qrPay") \|\| shown("freeVend")) | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:342` |
| SwitchRow | Enabled | input-enabled | onChange={(checked) => setValues((v) => ({ ...v, enabled: checked }))} | shown("enabled"); (shown("enabled") \|\| shown("qrPay") \|\| shown("freeVend")); disabled={locked("enabled")} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:347` |
| SwitchRow | QR payment | input-qrPay | onChange={(checked) => setValues((v) => ({ ...v, qrPay: checked }))} | shown("qrPay"); (shown("enabled") \|\| shown("qrPay") \|\| shown("freeVend")); disabled={locked("qrPay")} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:357` |
| SwitchRow | Free vend | input-freeVend | onChange={(checked) => { if (checked) setConfirmFreeVend(true); else { setValues((v) => ({ ...v, freeVend: false })); setFreeVendConfirmed(false); } }} | shown("freeVend"); (shown("enabled") \|\| shown("qrPay") \|\| shown("freeVend")); disabled={locked("freeVend")} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:367` |
| span | Last changed | free-vend-changed | none | machine?.freeVendChangedAt; shown("freeVend"); (shown("enabled") \|\| shown("qrPay") \|\| shown("freeVend")) | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:382` |
| span | Skip payment is on at the machine (backup of ) | skip-payment-note | none | skipPaymentBackupAt; shown("freeVend"); (shown("enabled") \|\| shown("qrPay") \|\| shown("freeVend")) | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:388` |
| ConfirmDialog | {`Turn on free vend for ${values.name.trim() \|\| machine?.name \|\| "this machine"}?`} | confirm-free-vend | onConfirm={() => { setValues((v) => ({ ...v, freeVend: true })); setFreeVendConfirmed(true); setConfirmFreeVend(false); }}; onClose={() => setConfirmFreeVend(false)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:398` |
| ConfirmDialog | {`Save these changes to ${values.name.trim() \|\| machine?.name \|\| "this machine"}?`} | confirm-turn-off | onConfirm={() => { setTurningOff([]); void save(); }}; onClose={() => setTurningOff([])} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:412` |
| Button | not explicit | button-save-machine | none | canSave; disabled={saving} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:428` |
| Button | Cancel | none | onClick={onCancel} | onCancel; canSave | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:432` |
| Card | {title} | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:445` |
| Switch | not explicit | {testId} | onCheckedChange={onChange} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/MachineForm.tsx:475` |
| p | not explicit | {`error-${htmlFor}`} | none | error | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:31` |
| Input | {ariaLabel} | {`input-${id}`} | onChange={(event) => onChange(event.target.value)}; onPaste={onPaste} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:67` |
| select | not explicit | {`input-${id}`} | onChange={(event) => onChange(event.target.value)} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:101` |
| button | {label} | {testId} | onClick={onClick} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:143` |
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
| createMachine | POST | /machines | `client/src/pages/admin/AdminMachineNew.tsx:83` | `client/src/lib/adminMachineApi.ts:149` |
| fetchModels | GET | /models | `client/src/pages/admin/AdminMachineNew.tsx:41` | `client/src/lib/adminMachineApi.ts:184` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| ConsoleLink | / | `client/src/pages/admin/AdminMachineNew.tsx:57` |
| router.push | consoleHref(session.role) | `client/src/pages/admin/AdminMachineNew.tsx:81` |
| consoleHref | session.role | `client/src/pages/admin/AdminMachineNew.tsx:81` |
| router.push | consoleHref(session.role, `/${encodeURIComponent(result.data.machine.sn)}?tab=settings`) | `client/src/pages/admin/AdminMachineNew.tsx:85` |
| consoleHref | session.role, `/${encodeURIComponent(result.data.machine.sn)}?tab=settings` | `client/src/pages/admin/AdminMachineNew.tsx:86` |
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

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): none resolved; inspect expressions above.

### Permission and role checks

| Expression | Evidence |
| --- | --- |

### Read dependencies

- `client/src/pages/admin/AdminMachineNew.tsx`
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
- `client/src/pages/admin/machines/MachineForm.tsx`
- `client/src/pages/admin/machines/formBits.tsx`
- `client/src/pages/admin/machines/MachinesUi.tsx`
- `client/src/pages/admin/pageState.ts`
- `client/src/pages/admin/machines/useReportDirty.ts`
<!-- /dashboard-workflow-audit:generated -->
