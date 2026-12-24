# /admin/partners/:partnerId

## Reviewed partner detail

`client/src/pages/admin/AdminPartnerDetail.tsx`. `?tab=` is `profile`, `machines`, `features` (not franchise),
`material-set` ("Ingredient set"), `onboarding` (gym/franchise) or `login`.
Header: `admin-partner-heading`, `partner-type`, `partner-status`, `link-back`
"Back to partners". `link-view-as-console` "View as X" and, for gyms,
`link-view-as-portal` "Portal"; drafts and franchises show disabled
`view-as-unavailable` with the reason as its title (`:95`).
Switching tab or leaving with unsaved Profile, Features or Ingredient set changes asks
"You have unsaved changes. Discard them?" (`:15`).
Load errors: `admin-partner-error`.

| Tab | Controls | Behavior/condition |
| --- | --- | --- |
| Profile | `partner-profile-form`, `button-save-partner` "Save", `button-reload-partner`, `partner-profile-saved`, `partner-profile-error` | Save disabled with no changes; `email-change-note`: "Changing the email signs them out. A link to set a password goes to the new address." (`:93`) |
| Machines | `card-partner-machines`, `button-assign`, `partner-machines-table`, `row-machine-<sn>`, `open-machine-<sn>`, `remove-machine-<sn>` | "Remove" confirms in `remove-machine-confirm` "Move to MBP stock". Assign disabled while loading, when a gym already has one machine, or the partner is disabled (`:73`) |
| Features | `partner-features-list`, `feature-<key>`, `switch-<key>`, `grants-<key>` "What it unlocks (N)", `button-save-features` | "Saved. It applies on their next request." (`partner-features-notice`; errors `partner-features-error`) (`:114`) |
| Ingredient set | `card-partner-set`, `#partner-set`, `link-materials`, `button-save-set` | "Save" confirms `partner-set-confirm` "Use X for Y?" then "Change set"; Model select only if more than one; `partner-set-unsupported`, `partner-set-load-error`, `partner-set-notice` (`:150`) |
| Onboarding | `card-partner-onboarding`, `onboarding-draft-note` or `onboarding-record-note`, `button-onboarding` | "Start onboarding" (prefilled invite) or "Open the onboarding record" (`:41`) |
| Login | `login-email`, `login-status`, `login-invite`, `button-resend-invite`, `button-toggle-disabled` | Gym/franchise show `login-onboarding-note` and no invite button. Invite is "Send the invite"/"Send the invite again", disabled if active or disabled. "Disable sign-in" confirms `disable-partner-confirm`; "Turn sign-in back on" does not. `partner-login-notice`/`-error` (`:97`) |

Assign dialog `assign-machine-dialog` "Assign a machine to X" (`:94`):
search "Find a machine" by serial, pick `pick-machine-<sn>` in `assign-machine-list`
(first 20; `assign-machine-more`, `assign-machine-empty`,
`assign-machine-search-error` with `button-retry-search`), complete placement fields
for gym/franchise, press `button-assign-machine` "Assign machine" or Cancel
(`assign-machine-error` on failure).

APIs: `GET/PATCH /admin/partners/:id` (PATCH sends `expectedVersion`),
`POST /admin/partners/:id/invite`, `PUT .../disabled`, `.../features`,
`.../material-set`, `GET .../machines`, `GET /admin/partner-features`,
`GET/PUT /admin/machines/:sn/owner`.
Related: [Partners](admin-partners.md), [Portal view](admin-partners-partner-id-view-portal.md),
[Gyms](admin-gyms.md), [Machines](machines.md).

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: `/admin/partners/:partnerId`.

Purpose (source header): inferred from route title "/admin/partners/:partnerId"; review component body. Page source: `client/src/pages/admin/AdminPartnerDetail.tsx`. Permission: route wrapper and component guard; see evidence. Roles: admin (view-as wrappers require separate review).

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| Link | Back to partners | link-back | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:82` |
| h1 | not explicit | admin-partner-heading | none | partner (true branch) | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:88` |
| PartnerTypePill | not explicit | partner-type | none | partner (true branch) | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:91` |
| PartnerStatusPill | not explicit | partner-status | none | partner (true branch) | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:92` |
| Button | {viewAsBlock(partner)!} | view-as-unavailable | none | viewAsBlock(partner) (true branch); partner (true branch); disabled=true | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:95` |
| Link | View as | link-view-as-console | none | viewAsBlock(partner) (false branch); partner (true branch) | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:101` |
| Link | Portal | link-view-as-portal | none | partner.partnerType === "gym" && !viewAsBlock(partner); partner (true branch) | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:109` |
| h1 | not explicit | none | none | partner (false branch) | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:117` |
| ErrorPanel | not explicit | admin-partner-error | none | problem | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:121` |
| Tabs | not explicit | none | onValueChange={open} | partner | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:124` |
| TabsList | not explicit | partner-tabs | none | partner | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:125` |
| TabsTrigger | not explicit | {`tab-${t.id}`} | none | partner | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:127` |
| TabsContent | not explicit | none | none | partner | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:132` |
| PartnerProfileTab | not explicit | none | onSaved={setPartner}; onReload={() => void load()}; onDirtyChange={setDirty} | partner | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:133` |
| TabsContent | not explicit | none | none | partner | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:135` |
| PartnerMachinesTab | not explicit | none | onChanged={() => void load()} | partner | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:136` |
| TabsContent | not explicit | none | none | partner | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:138` |
| PartnerFeaturesTab | not explicit | none | onChanged={setPartner}; onDirtyChange={setDirty} | partner | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:139` |
| TabsContent | not explicit | none | none | partner | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:141` |
| PartnerMaterialSetTab | not explicit | none | onChanged={setPartner}; onDirtyChange={setDirty} | partner | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:142` |
| TabsContent | not explicit | none | none | partner | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:144` |
| PartnerOnboardingTab | not explicit | none | none | partner | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:145` |
| TabsContent | not explicit | none | none | partner | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:147` |
| PartnerLoginTab | not explicit | none | onChanged={setPartner} | partner | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:148` |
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
| Pill | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/partnerUi.tsx:16` |
| Pill | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/partnerUi.tsx:24` |
| form | not explicit | partner-profile-form | onSubmit={save} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerProfileTab.tsx:76` |
| ErrorPanel | not explicit | partner-profile-error | none | problem | dependency candidate | `client/src/pages/admin/partners/PartnerProfileTab.tsx:77` |
| Button | Reload | button-reload-partner | onClick={onReload} | stale | dependency candidate | `client/src/pages/admin/partners/PartnerProfileTab.tsx:79` |
| SuccessPanel | Saved. | partner-profile-saved | none | saved | dependency candidate | `client/src/pages/admin/partners/PartnerProfileTab.tsx:83` |
| Card | Contact | card-partner-profile | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerProfileTab.tsx:84` |
| FormRow | {partnerNameLabel(partner.partnerType)} | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerProfileTab.tsx:86` |
| TextInput | not explicit | none | onChange={set("name")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerProfileTab.tsx:87` |
| FormRow | Email | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerProfileTab.tsx:89` |
| TextInput | not explicit | none | onChange={set("email")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerProfileTab.tsx:90` |
| p | not explicit | email-change-note | none | changes.email !== undefined | dependency candidate | `client/src/pages/admin/partners/PartnerProfileTab.tsx:93` |
| FormRow | Phone | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerProfileTab.tsx:97` |
| TextInput | not explicit | none | onChange={set("phone")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerProfileTab.tsx:98` |
| Button | not explicit | button-save-partner | none | disabled={saving \|\| keys.length === 0} | dependency candidate | `client/src/pages/admin/partners/PartnerProfileTab.tsx:103` |
| p | not explicit | {`error-${htmlFor}`} | none | error | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:31` |
| Input | {ariaLabel} | {`input-${id}`} | onChange={(event) => onChange(event.target.value)}; onPaste={onPaste} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:67` |
| select | not explicit | {`input-${id}`} | onChange={(event) => onChange(event.target.value)} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:101` |
| button | {label} | {testId} | onClick={onClick} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:143` |
| ErrorPanel | not explicit | partner-features-error | onRetry={catalog === null ? load : undefined} | problem | dependency candidate | `client/src/pages/admin/partners/PartnerFeaturesTab.tsx:77` |
| SuccessPanel | not explicit | partner-features-notice | none | notice | dependency candidate | `client/src/pages/admin/partners/PartnerFeaturesTab.tsx:78` |
| Card | Features | card-partner-features | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerFeaturesTab.tsx:79` |
| ul | not explicit | partner-features-list | none | catalog === null (false branch) | dependency candidate | `client/src/pages/admin/partners/PartnerFeaturesTab.tsx:87` |
| li | not explicit | {`feature-${feature.key}`} | none | catalog === null (false branch) | dependency candidate | `client/src/pages/admin/partners/PartnerFeaturesTab.tsx:89` |
| Switch | {feature.label} | {`switch-${feature.key}`} | onCheckedChange={(on) => toggle(feature.key, on)} | catalog === null (false branch) | dependency candidate | `client/src/pages/admin/partners/PartnerFeaturesTab.tsx:91` |
| details | not explicit | none | none | feature.grants.length > 0; catalog === null (false branch) | dependency candidate | `client/src/pages/admin/partners/PartnerFeaturesTab.tsx:96` |
| summary | What it unlocks ( ) | {`grants-${feature.key}`} | none | feature.grants.length > 0; catalog === null (false branch) | dependency candidate | `client/src/pages/admin/partners/PartnerFeaturesTab.tsx:97` |
| Button | not explicit | button-save-features | onClick={save} | disabled={saving \|\| unchanged \|\| catalog === null} | dependency candidate | `client/src/pages/admin/partners/PartnerFeaturesTab.tsx:114` |
| ErrorPanel | not explicit | partner-login-error | none | problem | dependency candidate | `client/src/pages/admin/partners/PartnerLoginTab.tsx:65` |
| SuccessPanel | not explicit | partner-login-notice | none | notice | dependency candidate | `client/src/pages/admin/partners/PartnerLoginTab.tsx:66` |
| Card | Sign-in | card-partner-login | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerLoginTab.tsx:67` |
| Fields | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerLoginTab.tsx:68` |
| Field | Email | login-email | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerLoginTab.tsx:69` |
| PartnerStatusPill | not explicit | login-status | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerLoginTab.tsx:73` |
| Field | Invite | login-invite | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerLoginTab.tsx:76` |
| Field | Sent | none | none | partner.invite?.sentAt | dependency candidate | `client/src/pages/admin/partners/PartnerLoginTab.tsx:77` |
| Field | Link expires | none | none | partner.invite?.expiresAt | dependency candidate | `client/src/pages/admin/partners/PartnerLoginTab.tsx:78` |
| p | The invite for a goes out from the Onboarding tab, with its terms. | login-onboarding-note | none | own (true branch) | dependency candidate | `client/src/pages/admin/partners/PartnerLoginTab.tsx:82` |
| Button | not explicit | button-resend-invite | onClick={resend} | own (false branch); disabled={busy \|\| !canResendInvite(partner)} | dependency candidate | `client/src/pages/admin/partners/PartnerLoginTab.tsx:86` |
| Button | not explicit | button-toggle-disabled | onClick={() => (disabled ? void toggle() : setConfirm(true))} | disabled={busy} | dependency candidate | `client/src/pages/admin/partners/PartnerLoginTab.tsx:90` |
| ConfirmDialog | {`Disable ${partner.name}?`} | disable-partner-confirm | onConfirm={() => void toggle()}; onClose={() => setConfirm(false)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerLoginTab.tsx:103` |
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
| ErrorPanel | not explicit | partner-machines-error | onRetry={loadFailed ? () => void load() : undefined} | problem | dependency candidate | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:66` |
| SuccessPanel | not explicit | partner-machines-notice | none | notice | dependency candidate | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:67` |
| Card | Machines | card-partner-machines | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:68` |
| Button | Assign a machine | button-assign | onClick={() => setAssigning(true)} | disabled={machines === null \|\| full \|\| partner.status === "disabled"} | dependency candidate | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:73` |
| p | No machine yet. Assign one from MBP stock. | partner-machines-empty | none | machines.length === 0 (true branch); machines === null (false branch) | dependency candidate | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:82` |
| table | not explicit | partner-machines-table | none | machines.length === 0 (false branch); machines === null (false branch) | dependency candidate | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:86` |
| tr | not explicit | {`row-machine-${m.sn}`} | none | machines.length === 0 (false branch); machines === null (false branch) | dependency candidate | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:97` |
| Link | not explicit | {`open-machine-${m.sn}`} | none | machines.length === 0 (false branch); machines === null (false branch) | dependency candidate | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:99` |
| button | Remove | {`remove-machine-${m.sn}`} | onClick={() => setRemoving(m)} | machines.length === 0 (false branch); machines === null (false branch) | dependency candidate | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:107` |
| AssignMachineDialog | not explicit | none | onClose={() => setAssigning(false)}; onAssigned={async (sn, unlisted) => { setAssigning(false); setNotice(`${sn} assigned.${unlisted > 0 ? ` ${unlisted} recipe${unlisted === 1 ? " was" : "s were"} unlisted because they use another ingredient set.` : ""}`); await load(); onChanged(); }} | assigning | dependency candidate | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:119` |
| ConfirmDialog | {`Take ${removing?.sn ?? "this machine"} off ${partner.name}?`} | remove-machine-confirm | onConfirm={() => void remove()}; onClose={() => setRemoving(null)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:130` |
| MachineDialog | {`Assign a machine to ${partner.name}`} | assign-machine-dialog | onClose={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/AssignMachineDialog.tsx:88` |
| form | not explicit | none | onSubmit={submit} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/AssignMachineDialog.tsx:96` |
| ProblemPanel | not explicit | assign-machine-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/AssignMachineDialog.tsx:97` |
| FormRow | Find a machine | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/AssignMachineDialog.tsx:98` |
| TextInput | not explicit | none | onChange={setQuery} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/AssignMachineDialog.tsx:99` |
| ul | not explicit | assign-machine-list | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/AssignMachineDialog.tsx:101` |
| li | not explicit | assign-machine-search-error | none | searchProblem (true branch) | dependency candidate | `client/src/pages/admin/partners/AssignMachineDialog.tsx:103` |
| Button | Try again | button-retry-search | onClick={() => setAttempt((n) => n + 1)} | searchProblem (true branch) | dependency candidate | `client/src/pages/admin/partners/AssignMachineDialog.tsx:105` |
| li | No machine in MBP stock matches. | assign-machine-empty | none | rows.length === 0 (true branch); rows === null (false branch); searchProblem (false branch) | dependency candidate | `client/src/pages/admin/partners/AssignMachineDialog.tsx:112` |
| input | not explicit | {`pick-machine-${row.sn}`} | onChange={() => pick(row)} | rows.length === 0 (false branch); rows === null (false branch); searchProblem (false branch) | dependency candidate | `client/src/pages/admin/partners/AssignMachineDialog.tsx:119` |
| p | Showing the first of . Search by serial number to find the others. | assign-machine-more | none | rows !== null && total > rows.length | dependency candidate | `client/src/pages/admin/partners/AssignMachineDialog.tsx:132` |
| Button | Cancel | none | onClick={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/AssignMachineDialog.tsx:138` |
| Button | not explicit | button-assign-machine | none | disabled={!picked \|\| saving} | dependency candidate | `client/src/pages/admin/partners/AssignMachineDialog.tsx:141` |
| MachineDialog | Move machine | dialog-move-machine | onClose={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:144` |
| form | not explicit | move-machine-form | onSubmit={submit} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:152` |
| ProblemPanel | not explicit | move-machine-error | onRetry={ franchisesFailed \|\| partnersFailed ? () => { setProblem(null); setListsAttempt((n) => n + 1); } : undefined } | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:153` |
| Button | Reload | button-move-reload | onClick={onStale} | stale | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:166` |
| fieldset | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:171` |
| input | not explicit | {`move-to-${option.value}`} | onChange={() => { setDestination(option.value); setErrors({}); }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:181` |
| FormRow | Franchise | none | none | destination === "franchise" | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:203` |
| NativeSelect | not explicit | none | onChange={setFranchiseId} | destination === "franchise"; disabled={!franchises} | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:204` |
| FormRow | Partner | none | none | destination === "partner" | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:219` |
| NativeSelect | not explicit | none | onChange={(partnerId) => set({ partnerId })} | destination === "partner"; disabled={!partners} | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:220` |
| WarningPanel | not explicit | move-franchise-note | none | franchiseNote; destination === "partner" | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:231` |
| WarningPanel | will no longer have this machine. | move-stock-note | none | destination === "stock" && owner.ownerState === "placed" | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:237` |
| WarningPanel | not explicit | move-allocation-note | none | allocation | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:241` |
| p | The machine is already there. | move-unchanged | none | unchanged | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:242` |
| Button | Cancel | none | onClick={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:245` |
| Button | not explicit | button-move-machine | none | disabled={saving \|\| unchanged} | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:248` |
| p | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/WarningPanel.tsx:3` |
| FormRow | Model | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PlacementFields.tsx:19` |
| TextInput | not explicit | none | onChange={(model) => set({ model })} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PlacementFields.tsx:20` |
| FormRow | Serial number | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PlacementFields.tsx:22` |
| TextInput | not explicit | none | onChange={(serialNumber) => set({ serialNumber })} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PlacementFields.tsx:23` |
| FormRow | Value (₹) | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PlacementFields.tsx:25` |
| TextInput | not explicit | none | onChange={(valueInr) => set({ valueInr })} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PlacementFields.tsx:26` |
| FormRow | Installation date | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PlacementFields.tsx:28` |
| TextInput | not explicit | none | onChange={(installationDate) => set({ installationDate })} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PlacementFields.tsx:29` |
| FormRow | Accessories | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PlacementFields.tsx:32` |
| TextInput | not explicit | none | onChange={(accessories) => set({ accessories })} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PlacementFields.tsx:33` |
| Card | Ingredient set | card-partner-set | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:101` |
| p | Ingredient sets are not available yet. Every machine uses the global set. | partner-set-unsupported | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:102` |
| ErrorPanel | not explicit | partner-set-load-error | onRetry={retry} | loadProblem | dependency candidate | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:111` |
| ErrorPanel | not explicit | partner-set-error | none | problem | dependency candidate | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:112` |
| SuccessPanel | not explicit | partner-set-notice | none | notice | dependency candidate | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:113` |
| Card | Ingredient set | card-partner-set | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:114` |
| FormRow | Model | none | none | models.length > 1 | dependency candidate | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:117` |
| NativeSelect | not explicit | none | onChange={setModelId} | models.length > 1 | dependency candidate | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:118` |
| FormRow | Set | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:121` |
| NativeSelect | not explicit | none | onChange={setChoice} | disabled={sets === null} | dependency candidate | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:122` |
| Link | Ingredients | link-materials | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:132` |
| Button | Save | button-save-set | onClick={() => setConfirm(true)} | disabled={unchanged \|\| busy \|\| sets === null} | dependency candidate | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:137` |
| ConfirmDialog | {`Use ${chosenName} for ${partner.name}?`} | partner-set-confirm | onConfirm={() => void save()}; onClose={() => setConfirm(false)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:142` |
| Card | Onboarding | card-partner-onboarding | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerOnboardingTab.tsx:27` |
| p | is saved as a draft. The form opens with the name, email and phone you entered. Sending it invites them to sign in and continue. | onboarding-draft-note | none | draft (true branch) | dependency candidate | `client/src/pages/admin/partners/PartnerOnboardingTab.tsx:33` |
| p | The terms, deposit, agreement and offboarding for are on its onboarding record. | onboarding-record-note | none | draft (false branch) | dependency candidate | `client/src/pages/admin/partners/PartnerOnboardingTab.tsx:37` |
| Button | not explicit | button-onboarding | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerOnboardingTab.tsx:41` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| fetchPartner | GET | /admin/partners/${seg(partnerId)} | `client/src/pages/admin/AdminPartnerDetail.tsx:54` | `client/src/lib/partnersApi.ts:45` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| updatePartner | PATCH | /admin/partners/${seg(partnerId)} | `client/src/pages/admin/partners/PartnerProfileTab.tsx:61` (dependency candidate) | `client/src/lib/partnersApi.ts:49` |
| fetchPartnerFeatureCatalog | GET | /admin/partner-features | `client/src/pages/admin/partners/PartnerFeaturesTab.tsx:33` (dependency candidate) | `client/src/lib/partnersApi.ts:65` |
| setPartnerFeatures | PUT | /admin/partners/${seg(partnerId)}/features | `client/src/pages/admin/partners/PartnerFeaturesTab.tsx:67` (dependency candidate) | `client/src/lib/partnersApi.ts:57` |
| resendPartnerInvite | POST | /admin/partners/${seg(partnerId)}/invite | `client/src/pages/admin/partners/PartnerLoginTab.tsx:39` (dependency candidate) | `client/src/lib/partnersApi.ts:52` |
| setPartnerDisabled | PUT | /admin/partners/${seg(partnerId)}/disabled | `client/src/pages/admin/partners/PartnerLoginTab.tsx:54` (dependency candidate) | `client/src/lib/partnersApi.ts:54` |
| fetchMachineOwner | GET | /admin/machines/${seg(sn)}/owner | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:45` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:40` |
| moveMachine | PUT | /admin/machines/${seg(sn)}/owner | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:51` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:42` |
| fetchPartnerMachines | GET | /admin/partners/${seg(partnerId)}/machines | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:28` (dependency candidate) | `client/src/lib/partnersApi.ts:63` |
| fetchMachines | GET | /machines${queryString({ ...filters, page, pageSize })} | `client/src/pages/admin/partners/AssignMachineDialog.tsx:46` (dependency candidate) | `client/src/lib/adminMachineApi.ts:130` |
| moveMachine | PUT | /admin/machines/${seg(sn)}/owner | `client/src/pages/admin/partners/AssignMachineDialog.tsx:74` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:42` |
| fetchActiveFranchises | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/MoveMachineDialog.tsx:75` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:113` |
| fetchFranchiseNetwork | GET | /admin/franchises/${seg(franchiseId)}/network | `client/src/pages/admin/machines/MoveMachineDialog.tsx:96` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:47` |
| fetchPlacementTargets | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/MoveMachineDialog.tsx:80` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:124` |
| moveMachine | PUT | /admin/machines/${seg(sn)}/owner | `client/src/pages/admin/machines/MoveMachineDialog.tsx:129` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:42` |
| fetchMaterialSets | GET | /models/${seg(modelId)}/material-sets | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:57` (dependency candidate) | `client/src/lib/adminMachineApi.ts:203` |
| fetchModels | GET | /models | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:45` (dependency candidate) | `client/src/lib/adminMachineApi.ts:184` |
| setPartnerMaterialSet | PUT | /admin/partners/${seg(partnerId)}/material-set | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:87` (dependency candidate) | `client/src/lib/partnersApi.ts:60` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| router.replace | `/admin/partners/${encodeURIComponent(partnerId)}?tab=${next}`, { scroll: false } | `client/src/pages/admin/AdminPartnerDetail.tsx:75` |
| Link | /admin/partners | `client/src/pages/admin/AdminPartnerDetail.tsx:82` |
| Link | {`/admin/partners/${encodeURIComponent(partner.partnerId)}/view/console`} | `client/src/pages/admin/AdminPartnerDetail.tsx:101` |
| Link | {`/admin/partners/${encodeURIComponent(partner.partnerId)}/view/portal`} | `client/src/pages/admin/AdminPartnerDetail.tsx:109` |
| router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| Link | {consoleHref("admin", `/${encodeURIComponent(m.sn)}`)} | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:99` |
| consoleHref | "admin", `/${encodeURIComponent(m.sn)}` | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:99` |
| Link | {consoleHref("admin", "/materials")} | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:132` |
| consoleHref | "admin", "/materials" | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:132` |
| Link | {href} | `client/src/pages/admin/partners/PartnerOnboardingTab.tsx:42` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): [admin](admin.md), [admin-partners-partner-id-view-portal](admin-partners-partner-id-view-portal.md), [admin-partners](admin-partners.md).

### Permission and role checks

| Expression | Evidence |
| --- | --- |

### Read dependencies

- `client/src/pages/admin/AdminPartnerDetail.tsx`
- `client/src/pages/admin/useAdminGuard.ts`
- `client/src/pages/admin/AdminShell.tsx`
- `client/src/pages/admin/adminFormat.ts`
- `client/src/pages/admin/machines/consoleHost.ts`
- `client/src/pages/admin/machines/viewer.tsx`
- `client/src/pages/admin/machines/consolePaths.ts`
- `client/src/pages/admin/AdminUi.tsx`
- `client/src/pages/admin/pageState.ts`
- `client/src/pages/admin/partners/partnerUi.tsx`
- `client/src/pages/admin/partners/PartnerProfileTab.tsx`
- `client/src/pages/admin/machines/formBits.tsx`
- `client/src/pages/admin/partners/PartnerFeaturesTab.tsx`
- `client/src/pages/admin/partners/PartnerLoginTab.tsx`
- `client/src/pages/admin/machines/MachinesUi.tsx`
- `client/src/pages/admin/machines/ConsoleLink.tsx`
- `client/src/pages/admin/partners/PartnerMachinesTab.tsx`
- `client/src/pages/admin/partners/AssignMachineDialog.tsx`
- `client/src/pages/admin/machines/MoveMachineDialog.tsx`
- `client/src/pages/admin/machines/WarningPanel.tsx`
- `client/src/pages/admin/machines/PlacementFields.tsx`
- `client/src/pages/admin/machines/ownerRules.ts`
- `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx`
- `client/src/pages/admin/partners/PartnerOnboardingTab.tsx`
- `client/src/pages/admin/franchiseInviteLink.ts`
- `client/src/pages/admin/gymInviteLink.ts`
<!-- /dashboard-workflow-audit:generated -->
