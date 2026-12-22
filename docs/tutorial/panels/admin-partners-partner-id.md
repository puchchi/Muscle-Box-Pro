# /admin/partners/:partnerId

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: `/admin/partners/:partnerId`.

Purpose (source header): inferred from route title "/admin/partners/:partnerId"; review component body. Page source: `client/src/pages/admin/AdminPartnerDetail.tsx`. Permission: route wrapper and component guard; see evidence. Roles: admin (view-as wrappers require separate review).

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| Link | Back to partners | link-back | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:77` |
| h1 | not explicit | admin-partner-heading | none | partner (true branch) | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:83` |
| PartnerTypePill | not explicit | partner-type | none | partner (true branch) | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:86` |
| PartnerStatusPill | not explicit | partner-status | none | partner (true branch) | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:87` |
| Button | {viewAsBlock(partner)!} | view-as-unavailable | none | viewAsBlock(partner) (true branch); partner (true branch); disabled=true | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:90` |
| Link | View as | link-view-as-console | none | viewAsBlock(partner) (false branch); partner (true branch) | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:96` |
| Link | Portal | link-view-as-portal | none | partner.partnerType === "gym" && !viewAsBlock(partner); partner (true branch) | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:104` |
| h1 | not explicit | none | none | partner (false branch) | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:112` |
| ErrorPanel | not explicit | admin-partner-error | none | problem | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:116` |
| Tabs | not explicit | none | onValueChange={open} | partner | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:119` |
| TabsList | not explicit | partner-tabs | none | partner | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:120` |
| TabsTrigger | not explicit | {`tab-${t.id}`} | none | partner | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:122` |
| TabsContent | not explicit | none | none | partner | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:127` |
| PartnerProfileTab | not explicit | none | onSaved={setPartner}; onReload={() => void load()} | partner | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:128` |
| TabsContent | not explicit | none | none | partner | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:130` |
| PartnerMachinesTab | not explicit | none | onChanged={() => void load()} | partner | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:131` |
| TabsContent | not explicit | none | none | partner | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:133` |
| PartnerFeaturesTab | not explicit | none | onChanged={setPartner} | partner | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:134` |
| TabsContent | not explicit | none | none | partner | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:136` |
| PartnerMaterialSetTab | not explicit | none | onChanged={setPartner} | partner | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:137` |
| TabsContent | not explicit | none | none | partner | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:139` |
| PartnerOnboardingTab | not explicit | none | none | partner | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:140` |
| TabsContent | not explicit | none | none | partner | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:142` |
| PartnerLoginTab | not explicit | none | onChanged={setPartner} | partner | root JSX | `client/src/pages/admin/AdminPartnerDetail.tsx:143` |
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
| Pill | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/partnerUi.tsx:16` |
| Pill | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/partnerUi.tsx:24` |
| form | not explicit | partner-profile-form | onSubmit={save} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerProfileTab.tsx:59` |
| ErrorPanel | not explicit | partner-profile-error | none | problem | dependency candidate | `client/src/pages/admin/partners/PartnerProfileTab.tsx:60` |
| Button | Reload | button-reload-partner | onClick={onReload} | stale | dependency candidate | `client/src/pages/admin/partners/PartnerProfileTab.tsx:62` |
| SuccessPanel | Saved. | partner-profile-saved | none | saved | dependency candidate | `client/src/pages/admin/partners/PartnerProfileTab.tsx:66` |
| Card | Contact | card-partner-profile | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerProfileTab.tsx:67` |
| FormRow | {partnerNameLabel(partner.partnerType)} | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerProfileTab.tsx:69` |
| TextInput | not explicit | none | onChange={set("name")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerProfileTab.tsx:70` |
| FormRow | Email | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerProfileTab.tsx:72` |
| TextInput | not explicit | none | onChange={set("email")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerProfileTab.tsx:73` |
| p | not explicit | email-change-note | none | changes.email !== undefined | dependency candidate | `client/src/pages/admin/partners/PartnerProfileTab.tsx:76` |
| FormRow | Phone | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerProfileTab.tsx:80` |
| TextInput | not explicit | none | onChange={set("phone")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerProfileTab.tsx:81` |
| Button | not explicit | button-save-partner | none | disabled={saving \|\| keys.length === 0} | dependency candidate | `client/src/pages/admin/partners/PartnerProfileTab.tsx:86` |
| p | not explicit | {`error-${htmlFor}`} | none | error | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:31` |
| Input | {ariaLabel} | {`input-${id}`} | onChange={(event) => onChange(event.target.value)}; onPaste={onPaste} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:67` |
| select | not explicit | {`input-${id}`} | onChange={(event) => onChange(event.target.value)} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:101` |
| button | {label} | {testId} | onClick={onClick} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:143` |
| ErrorPanel | not explicit | partner-features-error | none | problem | dependency candidate | `client/src/pages/admin/partners/PartnerFeaturesTab.tsx:59` |
| SuccessPanel | not explicit | partner-features-notice | none | notice | dependency candidate | `client/src/pages/admin/partners/PartnerFeaturesTab.tsx:60` |
| Card | Features | card-partner-features | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerFeaturesTab.tsx:61` |
| ul | not explicit | partner-features-list | none | catalog === null (false branch) | dependency candidate | `client/src/pages/admin/partners/PartnerFeaturesTab.tsx:69` |
| li | not explicit | {`feature-${feature.key}`} | none | catalog === null (false branch) | dependency candidate | `client/src/pages/admin/partners/PartnerFeaturesTab.tsx:71` |
| Switch | {feature.label} | {`switch-${feature.key}`} | onCheckedChange={(on) => toggle(feature.key, on)} | catalog === null (false branch) | dependency candidate | `client/src/pages/admin/partners/PartnerFeaturesTab.tsx:73` |
| details | not explicit | none | none | feature.grants.length > 0; catalog === null (false branch) | dependency candidate | `client/src/pages/admin/partners/PartnerFeaturesTab.tsx:78` |
| summary | What it unlocks ( ) | {`grants-${feature.key}`} | none | feature.grants.length > 0; catalog === null (false branch) | dependency candidate | `client/src/pages/admin/partners/PartnerFeaturesTab.tsx:79` |
| Button | not explicit | button-save-features | onClick={save} | disabled={saving \|\| unchanged \|\| catalog === null} | dependency candidate | `client/src/pages/admin/partners/PartnerFeaturesTab.tsx:96` |
| ErrorPanel | not explicit | partner-login-error | none | problem | dependency candidate | `client/src/pages/admin/partners/PartnerLoginTab.tsx:49` |
| SuccessPanel | not explicit | partner-login-notice | none | notice | dependency candidate | `client/src/pages/admin/partners/PartnerLoginTab.tsx:50` |
| Card | Sign-in | card-partner-login | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerLoginTab.tsx:51` |
| Fields | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerLoginTab.tsx:52` |
| Field | Email | login-email | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerLoginTab.tsx:53` |
| PartnerStatusPill | not explicit | login-status | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerLoginTab.tsx:57` |
| Field | Invite | login-invite | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerLoginTab.tsx:60` |
| Field | Sent | none | none | partner.invite?.sentAt | dependency candidate | `client/src/pages/admin/partners/PartnerLoginTab.tsx:61` |
| Field | Link expires | none | none | partner.invite?.expiresAt | dependency candidate | `client/src/pages/admin/partners/PartnerLoginTab.tsx:62` |
| p | The invite for a goes out from the Onboarding tab, with its terms. | login-onboarding-note | none | own (true branch) | dependency candidate | `client/src/pages/admin/partners/PartnerLoginTab.tsx:66` |
| Button | not explicit | button-resend-invite | onClick={resend} | own (false branch); disabled={busy \|\| !canResendInvite(partner)} | dependency candidate | `client/src/pages/admin/partners/PartnerLoginTab.tsx:70` |
| Button | not explicit | button-toggle-disabled | onClick={() => (disabled ? void toggle() : setConfirm(true))} | disabled={busy} | dependency candidate | `client/src/pages/admin/partners/PartnerLoginTab.tsx:74` |
| ConfirmDialog | {`Disable ${partner.name}?`} | disable-partner-confirm | onConfirm={() => void toggle()}; onClose={() => setConfirm(false)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerLoginTab.tsx:87` |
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
| ErrorPanel | not explicit | partner-machines-error | none | problem | dependency candidate | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:64` |
| SuccessPanel | not explicit | partner-machines-notice | none | notice | dependency candidate | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:65` |
| Card | Machines | card-partner-machines | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:66` |
| Button | Assign a machine | button-assign | onClick={() => setAssigning(true)} | disabled={full \|\| partner.status === "disabled"} | dependency candidate | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:71` |
| p | No machine yet. Assign one from MBP stock. | partner-machines-empty | none | machines && machines.length === 0 (true branch); machines === null && !problem (false branch) | dependency candidate | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:80` |
| table | not explicit | partner-machines-table | none | machines && machines.length === 0 (false branch); machines === null && !problem (false branch) | dependency candidate | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:84` |
| tr | not explicit | {`row-machine-${m.sn}`} | none | machines && machines.length === 0 (false branch); machines === null && !problem (false branch) | dependency candidate | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:95` |
| Link | not explicit | {`open-machine-${m.sn}`} | none | machines && machines.length === 0 (false branch); machines === null && !problem (false branch) | dependency candidate | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:97` |
| button | Remove | {`remove-machine-${m.sn}`} | onClick={() => setRemoving(m)} | machines && machines.length === 0 (false branch); machines === null && !problem (false branch) | dependency candidate | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:105` |
| AssignMachineDialog | not explicit | none | onClose={() => setAssigning(false)}; onAssigned={async (sn, unlisted) => { setAssigning(false); setNotice(`${sn} assigned.${unlisted > 0 ? ` ${unlisted} recipe${unlisted === 1 ? " was" : "s were"} unlisted because they use another ingredient set.` : ""}`); await load(); onChanged(); }} | assigning | dependency candidate | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:117` |
| ConfirmDialog | {`Take ${removing?.sn ?? "this machine"} off ${partner.name}?`} | remove-machine-confirm | onConfirm={() => void remove()}; onClose={() => setRemoving(null)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:128` |
| MachineDialog | {`Assign a machine to ${partner.name}`} | assign-machine-dialog | onClose={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/AssignMachineDialog.tsx:79` |
| form | not explicit | none | onSubmit={submit} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/AssignMachineDialog.tsx:87` |
| ProblemPanel | not explicit | assign-machine-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/AssignMachineDialog.tsx:88` |
| FormRow | Find a machine | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/AssignMachineDialog.tsx:89` |
| TextInput | not explicit | none | onChange={setQuery} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/AssignMachineDialog.tsx:90` |
| ul | not explicit | assign-machine-list | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/AssignMachineDialog.tsx:92` |
| li | No machine in MBP stock matches. | assign-machine-empty | none | rows.length === 0 (true branch); rows === null (false branch) | dependency candidate | `client/src/pages/admin/partners/AssignMachineDialog.tsx:96` |
| input | not explicit | {`pick-machine-${row.sn}`} | onChange={() => pick(row)} | rows.length === 0 (false branch); rows === null (false branch) | dependency candidate | `client/src/pages/admin/partners/AssignMachineDialog.tsx:103` |
| Button | Cancel | none | onClick={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/AssignMachineDialog.tsx:117` |
| Button | not explicit | button-assign-machine | none | disabled={!picked \|\| saving} | dependency candidate | `client/src/pages/admin/partners/AssignMachineDialog.tsx:120` |
| MachineDialog | Move machine | dialog-move-machine | onClose={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:133` |
| form | not explicit | move-machine-form | onSubmit={submit} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:141` |
| ProblemPanel | not explicit | move-machine-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:142` |
| Button | Reload | button-move-reload | onClick={onStale} | stale | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:144` |
| fieldset | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:149` |
| input | not explicit | {`move-to-${option.value}`} | onChange={() => { setDestination(option.value); setErrors({}); }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:159` |
| FormRow | Franchise | none | none | destination === "franchise" | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:181` |
| NativeSelect | not explicit | none | onChange={setFranchiseId} | destination === "franchise"; disabled={!franchises} | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:182` |
| FormRow | Partner | none | none | destination === "partner" | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:197` |
| NativeSelect | not explicit | none | onChange={(partnerId) => set({ partnerId })} | destination === "partner"; disabled={!partners} | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:198` |
| WarningPanel | not explicit | move-franchise-note | none | franchiseNote; destination === "partner" | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:209` |
| WarningPanel | will no longer have this machine. | move-stock-note | none | destination === "stock" && owner.ownerState === "placed" | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:215` |
| WarningPanel | not explicit | move-allocation-note | none | allocation | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:219` |
| p | The machine is already there. | move-unchanged | none | unchanged | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:220` |
| Button | Cancel | none | onClick={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:223` |
| Button | not explicit | button-move-machine | none | disabled={saving \|\| unchanged} | dependency candidate | `client/src/pages/admin/machines/MoveMachineDialog.tsx:226` |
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
| Card | Ingredient set | card-partner-set | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:68` |
| p | Ingredient sets are not available yet. Every machine uses the global set. | partner-set-unsupported | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:69` |
| ErrorPanel | not explicit | partner-set-error | none | problem | dependency candidate | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:78` |
| SuccessPanel | not explicit | partner-set-notice | none | notice | dependency candidate | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:79` |
| Card | Ingredient set | card-partner-set | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:80` |
| FormRow | Model | none | none | models.length > 1 | dependency candidate | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:83` |
| NativeSelect | not explicit | none | onChange={setModelId} | models.length > 1 | dependency candidate | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:84` |
| FormRow | Set | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:87` |
| NativeSelect | not explicit | none | onChange={setChoice} | disabled={sets === null} | dependency candidate | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:88` |
| Link | Ingredients | link-materials | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:98` |
| Button | Save | button-save-set | onClick={() => setConfirm(true)} | disabled={unchanged \|\| busy \|\| sets === null} | dependency candidate | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:103` |
| ConfirmDialog | {`Use ${chosenName} for ${partner.name}?`} | partner-set-confirm | onConfirm={() => void save()}; onClose={() => setConfirm(false)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:108` |
| Card | Onboarding | card-partner-onboarding | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerOnboardingTab.tsx:27` |
| p | is saved as a draft. The form opens with the name, email and phone you entered. Sending it invites them to sign in and continue. | onboarding-draft-note | none | draft (true branch) | dependency candidate | `client/src/pages/admin/partners/PartnerOnboardingTab.tsx:33` |
| p | The terms, deposit, agreement and offboarding for are on its onboarding record. | onboarding-record-note | none | draft (false branch) | dependency candidate | `client/src/pages/admin/partners/PartnerOnboardingTab.tsx:37` |
| Button | not explicit | button-onboarding | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/partners/PartnerOnboardingTab.tsx:41` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| fetchPartner | GET | /admin/partners/${seg(partnerId)} | `client/src/pages/admin/AdminPartnerDetail.tsx:51` | `client/src/lib/partnersApi.ts:45` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| updatePartner | PATCH | /admin/partners/${seg(partnerId)} | `client/src/pages/admin/partners/PartnerProfileTab.tsx:44` (dependency candidate) | `client/src/lib/partnersApi.ts:49` |
| fetchPartnerFeatureCatalog | GET | /admin/partner-features | `client/src/pages/admin/partners/PartnerFeaturesTab.tsx:24` (dependency candidate) | `client/src/lib/partnersApi.ts:65` |
| setPartnerFeatures | PUT | /admin/partners/${seg(partnerId)}/features | `client/src/pages/admin/partners/PartnerFeaturesTab.tsx:49` (dependency candidate) | `client/src/lib/partnersApi.ts:57` |
| resendPartnerInvite | POST | /admin/partners/${seg(partnerId)}/invite | `client/src/pages/admin/partners/PartnerLoginTab.tsx:27` (dependency candidate) | `client/src/lib/partnersApi.ts:52` |
| setPartnerDisabled | PUT | /admin/partners/${seg(partnerId)}/disabled | `client/src/pages/admin/partners/PartnerLoginTab.tsx:38` (dependency candidate) | `client/src/lib/partnersApi.ts:54` |
| fetchMachineOwner | GET | /admin/machines/${seg(sn)}/owner | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:43` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:40` |
| moveMachine | PUT | /admin/machines/${seg(sn)}/owner | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:49` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:42` |
| fetchPartnerMachines | GET | /admin/partners/${seg(partnerId)}/machines | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:27` (dependency candidate) | `client/src/lib/partnersApi.ts:63` |
| fetchMachines | GET | /machines${queryString({ ...filters, page, pageSize })} | `client/src/pages/admin/partners/AssignMachineDialog.tsx:39` (dependency candidate) | `client/src/lib/adminMachineApi.ts:130` |
| moveMachine | PUT | /admin/machines/${seg(sn)}/owner | `client/src/pages/admin/partners/AssignMachineDialog.tsx:65` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:42` |
| fetchActiveFranchises | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/MoveMachineDialog.tsx:66` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:113` |
| fetchFranchiseNetwork | GET | /admin/franchises/${seg(franchiseId)}/network | `client/src/pages/admin/machines/MoveMachineDialog.tsx:85` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:47` |
| fetchPlacementTargets | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/MoveMachineDialog.tsx:70` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:124` |
| moveMachine | PUT | /admin/machines/${seg(sn)}/owner | `client/src/pages/admin/machines/MoveMachineDialog.tsx:118` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:42` |
| fetchMaterialSets | GET | /models/${seg(modelId)}/material-sets | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:203` |
| fetchModels | GET | /models | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:32` (dependency candidate) | `client/src/lib/adminMachineApi.ts:184` |
| setPartnerMaterialSet | PUT | /admin/partners/${seg(partnerId)}/material-set | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:54` (dependency candidate) | `client/src/lib/partnersApi.ts:60` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| router.replace | `/admin/partners/${encodeURIComponent(partnerId)}?tab=${next}`, { scroll: false } | `client/src/pages/admin/AdminPartnerDetail.tsx:70` |
| Link | /admin/partners | `client/src/pages/admin/AdminPartnerDetail.tsx:77` |
| Link | {`/admin/partners/${encodeURIComponent(partner.partnerId)}/view/console`} | `client/src/pages/admin/AdminPartnerDetail.tsx:96` |
| Link | {`/admin/partners/${encodeURIComponent(partner.partnerId)}/view/portal`} | `client/src/pages/admin/AdminPartnerDetail.tsx:104` |
| router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
| router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| Link | {consoleHref("admin", `/${encodeURIComponent(m.sn)}`)} | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:97` |
| consoleHref | "admin", `/${encodeURIComponent(m.sn)}` | `client/src/pages/admin/partners/PartnerMachinesTab.tsx:97` |
| Link | {consoleHref("admin", "/materials")} | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:98` |
| consoleHref | "admin", "/materials" | `client/src/pages/admin/partners/PartnerMaterialSetTab.tsx:98` |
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
