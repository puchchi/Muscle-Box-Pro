# /admin/gyms/:gymId

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: `/admin/gyms/:gymId`.

Purpose (source header): inferred from route title "/admin/gyms/:gymId"; review component body. Page source: `client/src/pages/admin/AdminGymDetail.tsx`. Permission: route wrapper and component guard; see evidence. Roles: admin (view-as wrappers require separate review).

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| Link | All gyms | link-back-to-gyms | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:94` |
| p | Loading… | gym-loading | none | isLoading | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:104` |
| ErrorPanel | not explicit | gym-error | none | problem | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:110` |
| GymView | not explicit | none | onChanged={load} | gym | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:118` |
| h1 | not explicit | gym-heading | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:142` |
| Pill | not explicit | gym-status | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:148` |
| span | not explicit | gym-id | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:155` |
| a | The onboarding sections below describe a relationship that is ending or over. | gym-ended | none | gym.offboarding | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:166` |
| a | not explicit | {`jump-${section.id}`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:183` |
| Card | Progress | card-progress | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:194` |
| Card | Onboarding link | card-invite | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:206` |
| Fields | not explicit | none | none | gym.invite (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:208` |
| Field | Token | none | none | gym.invite (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:209` |
| Field | Type | none | none | gym.invite (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:210` |
| Field | Invited by | none | none | gym.invite (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:211` |
| Field | Issued by | none | none | gym.invite (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:212` |
| Field | Created | none | none | gym.invite (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:213` |
| Field | Expires | none | none | gym.invite (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:214` |
| Field | Revoked | none | none | gym.invite.revokedAt; gym.invite (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:221` |
| Field | Reason | none | none | gym.invite.revokedReason; gym.invite (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:223` |
| Field | Superseded by | none | none | gym.invite.supersededByTokenId; gym.invite (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:225` |
| Empty | No live link. Either none was issued or it was voided. Resending mints a new one. | invite-none | none | gym.invite (false branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:229` |
| InviteActions | not explicit | none | onResend={(body) => resendGymInvite(gym.gymId, body)}; onVoid={() => voidGymInvite(gym.gymId)}; onChanged={onChanged} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:233` |
| Card | Details | card-details | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:244` |
| Fields | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:254` |
| Field | Legal entity | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:255` |
| Field | Entity type | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:256` |
| Field | Trade name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:257` |
| Field | GSTIN | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:258` |
| Field | FSSAI licence | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:259` |
| Field | Registered address | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:260` |
| Field | Installation address | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:261` |
| Field | Signatory | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:262` |
| Field | Designation | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:263` |
| Field | Notices email | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:265` |
| Field | Notices phone | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:266` |
| GymFranchiseCard | not explicit | none | onChanged={onChanged} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:270` |
| AdminTermsEditor | not explicit | none | onSaved={onChanged} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:272` |
| Card | Signature | card-signature | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:274` |
| Fields | not explicit | none | none | gym.signature (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:276` |
| Field | Signed | none | none | gym.signature (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:277` |
| Field | Signatory | none | none | gym.signature (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:278` |
| Field | Designation | none | none | gym.signature (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:279` |
| Field | Agreement version | none | none | gym.signature (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:280` |
| Field | Content hash | none | none | gym.signature (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:287` |
| Field | Consents | none | none | gym.signature (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:288` |
| Field | IP | none | none | gym.signature (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:295` |
| Field | User agent | none | none | gym.signature (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:296` |
| Empty | Not signed. | signature-none | none | gym.signature (false branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:299` |
| table | not explicit | table-agreements | none | gym.agreements.length > 0 | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:307` |
| Card | Deposit | card-deposit | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:331` |
| Fields | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:337` |
| Field | Status | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:338` |
| div | not explicit | deposit-waiver | none | gym.depositWaiver | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:342` |
| table | not explicit | table-deposits | none | gym.deposits.length > 0 (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:361` |
| Empty | No deposit records. | deposits-none | none | gym.deposits.length > 0 (false branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:388` |
| AdminMachineEditor | not explicit | none | onSaved={onChanged} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:392` |
| GymActivationCard | not explicit | none | onChanged={onChanged} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:394` |
| AdminOffboardingSection | not explicit | none | onSaved={onChanged} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:398` |
| ol | not explicit | gym-timeline | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:423` |
| li | not explicit | {`timeline-${key}`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:427` |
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
| Card | Partner dashboard | card-dashboard | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminGymDashboard.tsx:58` |
| Unavailable | Cups sold | mirror-cups | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminGymDashboard.tsx:66` |
| Unavailable | Revenue collected | mirror-revenue | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminGymDashboard.tsx:67` |
| Unavailable | Net profit | mirror-profit | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminGymDashboard.tsx:68` |
| Unavailable | Their payout | mirror-payout | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminGymDashboard.tsx:69` |
| Unavailable | Advertising share | mirror-advertising | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminGymDashboard.tsx:70` |
| Unavailable | Electricity reimbursement | mirror-electricity | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminGymDashboard.tsx:71` |
| Unavailable | Monthly statements | mirror-statements | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminGymDashboard.tsx:72` |
| Metric | Machine | mirror-machine | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminGymDashboard.tsx:74` |
| Metric | Security deposit | mirror-deposit | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminGymDashboard.tsx:96` |
| Metric | Agreement | mirror-agreement | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminGymDashboard.tsx:108` |
| Notice | There is no ingestion from the machines and no settlement job yet, so there are no figures to show here either. Nothing on this screen can fill these cards in. | mirror-notice | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminGymDashboard.tsx:125` |
| Card | Terms | card-terms | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:51` |
| Button | Edit | button-edit-terms | onClick={() => { setSaved(null); setEditing(true); }} | editing (false branch); locked (false branch) | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:69` |
| TermsForm | not explicit | none | onCancel={() => setEditing(false)}; onSaved={(message) => { setSaved(message); setEditing(false); onSaved(); }} | editing (true branch) | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:86` |
| SuccessPanel | not explicit | terms-saved | none | saved; editing (false branch) | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:99` |
| Fields | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:112` |
| Field | Security deposit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:113` |
| Field | Term | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:114` |
| Field | Gym share, before milestone | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:115` |
| Field | Gym share, after milestone | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:119` |
| Field | Milestone, cups | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:120` |
| Field | Milestone, net profit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:122` |
| Field | Advertising, gym share | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:123` |
| Field | Electricity | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:124` |
| Field | Electricity review | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:128` |
| Field | Settlement | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:129` |
| Field | Early termination charge | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:136` |
| Form | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:201` |
| form | not explicit | none | onSubmit={form.handleSubmit(onSubmit)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:202` |
| ErrorPanel | not explicit | terms-error | none | problem | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:203` |
| NumberField | Security deposit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:206` |
| NumberField | Term (months) | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:207` |
| NumberField | Gym share before milestone (%) | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:208` |
| NumberField | Gym share after milestone (%) | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:213` |
| NumberField | Milestone (cups) | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:218` |
| NumberField | Milestone (net profit) | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:219` |
| NumberField | Advertising, gym share (%) | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:226` |
| NumberField | Electricity charge, per block | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:231` |
| NumberField | Electricity block size (cups) | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:237` |
| NumberField | Electricity review window (months) | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:242` |
| NumberField | Settlement (days after month end) | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:247` |
| Radio | Standard: nil, on 30 days' notice | radio-early-termination-zero | onChange={() => earlyCharge.choose("zero")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:266` |
| Radio | A different amount | radio-early-termination-amount | onChange={() => earlyCharge.choose("amount")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:272` |
| NumberField | Amount | none | none | earlyCharge.value === "amount" | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:280` |
| Radio | Not agreed yet | radio-early-termination-unagreed | onChange={() => earlyCharge.choose("unagreed")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:289` |
| Button | not explicit | button-save-terms | none | disabled={isSaving} | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:299` |
| Button | Cancel | button-cancel-terms | onClick={onCancel} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:307` |
| input | not explicit | {testId} | onChange={onChange} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:381` |
| Input | not explicit | {`input-${name}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:58` |
| Input | not explicit | {`input-${name}`} | onBlur={field.onBlur}; onChange={(event) => { const raw = event.target.value; field.onChange(raw === "" ? undefined : event.target.valueAsNumber); }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:109` |
| Textarea | not explicit | {`input-${name}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:151` |
| Input | not explicit | {`input-${name}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:191` |
| select | not explicit | {`input-${name}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:230` |
| Card | Machine | card-machine | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:67` |
| Button | not explicit | button-edit-machine | onClick={() => { setSaved(null); setEditing(true); }} | editing \|\| !hasUnit (false branch) | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:80` |
| MachineForm | not explicit | none | onCancel={() => setEditing(false)}; onSaved={(message) => { setSaved(message); setEditing(false); onSaved(); }} | editing (true branch) | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:97` |
| SuccessPanel | not explicit | machine-saved | none | saved; editing (false branch) | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:111` |
| Fields | not explicit | none | none | hasUnit (true branch); editing (false branch) | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:115` |
| Field | Device no. | none | none | hasUnit (true branch); editing (false branch) | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:116` |
| Field | Model | none | none | hasUnit (true branch); editing (false branch) | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:121` |
| Field | Serial | none | none | hasUnit (true branch); editing (false branch) | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:122` |
| Field | Value | none | none | hasUnit (true branch); editing (false branch) | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:123` |
| Field | Accessories | none | none | hasUnit (true branch); editing (false branch) | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:124` |
| Field | Status | none | none | unit; hasUnit (true branch); editing (false branch) | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:125` |
| Field | Installed | none | none | hasUnit (true branch); editing (false branch) | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:127` |
| Empty | No machine at this gym. Place one from a machine&apos;s Owner tab in the machine console. | machine-none | none | hasUnit (false branch); editing (false branch) | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:130` |
| table | not explicit | table-machines | none | gym.machines.length > 0 | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:142` |
| Form | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:243` |
| form | not explicit | none | onSubmit={form.handleSubmit(onSubmit)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:244` |
| ErrorPanel | not explicit | machine-error | none | problem | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:245` |
| div | not explicit | machine-replace-warning | none | willReplace | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:248` |
| TextField | Device number | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:261` |
| SelectField | Status | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:269` |
| TextField | Model | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:275` |
| TextField | Serial number | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:276` |
| NumberField | Value | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:283` |
| DateField | Installation date | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:284` |
| AreaField | Accessories | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:292` |
| Button | not explicit | button-save-machine | none | disabled={isSaving} | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:301` |
| Button | Cancel | button-cancel-machine | onClick={onCancel} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:309` |
| Card | Franchise and machine | card-gym-franchise | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:37` |
| Button | {offboarded ? "An offboarded gym can't join a franchise." : undefined} | button-open-gym-franchise | onClick={() => { setDone(null); setOpen(true); }} | disabled={offboarded} | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:43` |
| SuccessPanel | not explicit | gym-franchise-saved | none | done | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:61` |
| Row | Franchise | gym-franchise | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:65` |
| Row | Machine | gym-live-machine | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:72` |
| Row | Sales | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:81` |
| ConsoleLink | Machine orders | gym-orders-link | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:83` |
| ConsoleLink | Reports | gym-stats-link | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:86` |
| GymFranchiseDialog | not explicit | none | onClose={() => setOpen(false)}; onSaved={saved}; onStale={() => { setOpen(false); onChanged(); }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:96` |
| MachineDialog | Change franchise | dialog-gym-franchise | onClose={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:181` |
| form | not explicit | gym-franchise-form | onSubmit={submit} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:188` |
| ProblemPanel | not explicit | gym-franchise-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:189` |
| Button | Reload | button-gym-franchise-reload | onClick={onStale} | stale | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:191` |
| FormRow | Franchise | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:195` |
| NativeSelect | not explicit | none | onChange={setChoice} | disabled={!franchises} | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:196` |
| WarningPanel | not explicit | gym-franchise-machine-note | none | !unchanged && gym.liveDeviceNo | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:199` |
| WarningPanel | not explicit | gym-franchise-allocation-note | none | allocation | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:205` |
| Button | Cancel | none | onClick={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:207` |
| Button | not explicit | button-save-gym-franchise | none | disabled={saving \|\| unchanged} | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:210` |
| dd | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:223` |
| p | not explicit | {`error-${htmlFor}`} | none | error | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:31` |
| Input | {ariaLabel} | {`input-${id}`} | onChange={(event) => onChange(event.target.value)}; onPaste={onPaste} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:67` |
| select | not explicit | {`input-${id}`} | onChange={(event) => onChange(event.target.value)} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:101` |
| button | {label} | {testId} | onClick={onClick} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:143` |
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
| p | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/WarningPanel.tsx:3` |
| NoticeForm | not explicit | none | onCancel={() => setOpen(null)}; onSaved={done} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:104` |
| TerminateForm | not explicit | none | onCancel={() => setOpen(null)}; onSaved={done} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:105` |
| RecoveredForm | not explicit | none | onCancel={() => setOpen(null)}; onSaved={done} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:106` |
| SettlementForm | not explicit | none | onCancel={() => setOpen(null)}; onSaved={done} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:107` |
| Card | Offboarding | card-offboarding | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:111` |
| Pill | not explicit | offboarding-state | none | record | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:123` |
| SuccessPanel | not explicit | offboarding-saved | none | saved | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:131` |
| Empty | not explicit | offboarding-none | none | !record | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:138` |
| Actions | not explicit | none | onOpen={setOpen} | open (false branch) | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:148` |
| p | Settled. This is the end of the ladder, and of the relationship. | offboarding-complete | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:175` |
| Button | not explicit | {`button-open-${rung}`} | onClick={() => onOpen(rung)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:196` |
| Fields | not explicit | none | none | record.notice | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:224` |
| Field | Notice received | none | none | record.notice | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:225` |
| Field | Notice effective | none | none | record.notice | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:226` |
| Field | Arrived by | none | none | record.notice | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:231` |
| Field | Recorded by | none | none | record.notice | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:232` |
| Fields | not explicit | none | none | record.terminatedAt | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:237` |
| Field | Terminated | none | none | record.terminatedAt | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:238` |
| Field | Cause | none | none | record.terminatedAt | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:243` |
| Field | Reason | none | none | record.terminatedAt | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:247` |
| Field | Cut the notice short | none | none | record.earlyAgainstNotice !== null; record.terminatedAt | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:250` |
| Field | Gym logins | none | none | record.loginsDisabled !== null; record.terminatedAt | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:257` |
| Fields | not explicit | none | none | record.machineRecoveredAt | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:266` |
| Field | Machine recovered | none | none | record.machineRecoveredAt | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:267` |
| Field | Unit collected | none | none | record.machineRecoveredAt | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:272` |
| Field | Condition | none | none | record.machineRecoveredAt | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:273` |
| table | not explicit | table-deductions | none | settlement.deductions.length > 0 | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:292` |
| Fields | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:309` |
| Field | Deposit held | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:310` |
| Field | Deducted | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:311` |
| Field | Payable to the gym | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:320` |
| Field | Shortfall owed to us | none | none | settlement.shortfallPaise > 0 | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:322` |
| Field | Due | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:328` |
| Field | Recorded by | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:329` |
| Field | Recorded | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:330` |
| p | not explicit | settlement-not-paid | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:333` |
| form | not explicit | none | onSubmit={onSubmit} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:367` |
| ErrorPanel | not explicit | {`${testId}-error`} | none | problem | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:368` |
| Button | not explicit | {`button-save-${testId}`} | none | disabled={isSaving} | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:374` |
| Button | Cancel | {`button-cancel-${testId}`} | onClick={onCancel} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:382` |
| Form | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:435` |
| FormFrame | not explicit | notice | onSubmit={form.handleSubmit(onSubmit)}; onCancel={onCancel} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:436` |
| DateField | Received on | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:446` |
| TextField | Arrived by | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:453` |
| Form | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:511` |
| FormFrame | not explicit | terminate | onSubmit={form.handleSubmit(onSubmit)}; onCancel={onCancel} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:512` |
| SelectField | Cause | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:521` |
| AreaField | {needsReason ? "Reason (required)" : "Reason (optional)"} | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:528` |
| Form | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:595` |
| FormFrame | not explicit | recovered | onSubmit={form.handleSubmit(onSubmit)}; onCancel={onCancel} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:596` |
| TextField | Unit collected | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:606` |
| DateField | Recovered on | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:613` |
| AreaField | Condition | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:621` |
| Form | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:705` |
| FormFrame | not explicit | settlement | onSubmit={form.handleSubmit(onSubmit)}; onCancel={onCancel} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:706` |
| p | No deductions. That is the ordinary settlement: the whole deposit goes back. | deductions-none | none | lines.fields.length === 0 (true branch) | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:730` |
| div | not explicit | {`deduction-${index}`} | none | lines.fields.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:736` |
| SelectField | Kind | none | none | lines.fields.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:742` |
| NumberField | Amount | none | none | lines.fields.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:748` |
| Button | {`Remove deduction ${index + 1}`} | {`button-remove-deduction-${index}`} | onClick={() => lines.remove(index)} | lines.fields.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:754` |
| AreaField | What this is | none | none | lines.fields.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:767` |
| Button | Add a deduction | button-add-deduction | onClick={() => lines.append(blankDeduction())} | disabled={lines.fields.length >= 20} | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:782` |
| p | Deducting across . | deductions-total | none | deducting > 0 | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:795` |
| Card | Activation | card-activation | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymActivationCard.tsx:44` |
| SuccessPanel | not explicit | activation-done | none | done | dependency candidate | `client/src/pages/admin/GymActivationCard.tsx:47` |
| Fields | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymActivationCard.tsx:50` |
| Field | Activated | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymActivationCard.tsx:51` |
| Field | By | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymActivationCard.tsx:52` |
| Card | Activation | card-activation | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymActivationCard.tsx:59` |
| ErrorPanel | not explicit | activation-error | none | problem | dependency candidate | `client/src/pages/admin/GymActivationCard.tsx:61` |
| ul | not explicit | activation-checks | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymActivationCard.tsx:63` |
| li | not explicit | {`activation-check-${check.key}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymActivationCard.tsx:65` |
| Textarea | not explicit | input-waiver-reason | onChange={(event) => setWaiverReason(event.target.value)} | needsWaiver | dependency candidate | `client/src/pages/admin/GymActivationCard.tsx:82` |
| input | not explicit | checkbox-notify-gym | onChange={(event) => setNotifyGym(event.target.checked)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymActivationCard.tsx:96` |
| p | not explicit | activation-blocked | none | !plan.ready | dependency candidate | `client/src/pages/admin/GymActivationCard.tsx:110` |
| WarningPanel | not explicit | confirm-activate | none | confirming (true branch) | dependency candidate | `client/src/pages/admin/GymActivationCard.tsx:116` |
| Button | not explicit | button-confirm-activate | onClick={activate} | confirming (true branch); disabled={busy} | dependency candidate | `client/src/pages/admin/GymActivationCard.tsx:123` |
| Button | Cancel | button-cancel-activate | onClick={() => setConfirming(false)} | confirming (true branch) | dependency candidate | `client/src/pages/admin/GymActivationCard.tsx:126` |
| Button | Activate gym | button-activate-gym | onClick={() => { setProblem(null); setConfirming(true); }} | confirming (false branch); disabled={!plan.ready} | dependency candidate | `client/src/pages/admin/GymActivationCard.tsx:132` |
| ErrorPanel | not explicit | invite-action-error | none | problem | dependency candidate | `client/src/pages/admin/InviteActions.tsx:107` |
| IssuedLink | not explicit | none | onDismiss={() => setIssued(null)} | issued | dependency candidate | `client/src/pages/admin/InviteActions.tsx:115` |
| SuccessPanel | not explicit | invite-voided | none | voided.wasLive (true branch); voided | dependency candidate | `client/src/pages/admin/InviteActions.tsx:121` |
| p | not explicit | invite-voided | none | voided.wasLive (false branch); voided | dependency candidate | `client/src/pages/admin/InviteActions.tsx:123` |
| Confirm | not explicit | resend | onConfirm={resend}; onCancel={reset} | pending === "resend" (true branch) | dependency candidate | `client/src/pages/admin/InviteActions.tsx:132` |
| Input | not explicit | input-invited-by-name | onChange={(event) => setInvitedByName(event.target.value)} | pending === "resend" (true branch) | dependency candidate | `client/src/pages/admin/InviteActions.tsx:150` |
| input | not explicit | checkbox-send-invite | onChange={(event) => setSendEmail(event.target.checked)} | pending === "resend" (true branch) | dependency candidate | `client/src/pages/admin/InviteActions.tsx:165` |
| Confirm | not explicit | void | onConfirm={revoke}; onCancel={reset} | pending === "void" (true branch); pending === "resend" (false branch) | dependency candidate | `client/src/pages/admin/InviteActions.tsx:182` |
| Button | Send a new link | button-resend-invite | onClick={() => { setVoided(null); setPending("resend"); }} | pending === "void" (false branch); pending === "resend" (false branch) | dependency candidate | `client/src/pages/admin/InviteActions.tsx:194` |
| Button | Revoke it | button-void-invite | onClick={() => setPending("void")} | pending === "void" (false branch); pending === "resend" (false branch) | dependency candidate | `client/src/pages/admin/InviteActions.tsx:207` |
| div | not explicit | invite-resent | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/InviteActions.tsx:256` |
| p | not explicit | invite-email-failed | none | !issued.emailed | dependency candidate | `client/src/pages/admin/InviteActions.tsx:266` |
| Input | not explicit | input-onboarding-url | onFocus={(event) => event.currentTarget.select()} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/InviteActions.tsx:276` |
| Button | not explicit | button-copy-onboarding-url | onClick={copy} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/InviteActions.tsx:283` |
| Button | I have it | button-dismiss-invite-url | onClick={onDismiss} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/InviteActions.tsx:304` |
| div | not explicit | {`confirm-${testId}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/InviteActions.tsx:340` |
| Button | not explicit | {`button-confirm-${testId}`} | onClick={onConfirm} | disabled={busy} | dependency candidate | `client/src/pages/admin/InviteActions.tsx:350` |
| Button | Cancel | {`button-cancel-${testId}`} | onClick={onCancel} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/InviteActions.tsx:359` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| fetchAdminGymView | GET | /admin/gyms/${encodeURIComponent(gymId)} | `client/src/pages/admin/AdminGymDetail.tsx:70` | `client/src/lib/adminApi.ts:103` |
| resendGymInvite | POST | /admin/gyms/${encodeURIComponent(gymId)}/invite | `client/src/pages/admin/AdminGymDetail.tsx:238` | `client/src/lib/adminApi.ts:223` |
| voidGymInvite | DELETE | /admin/gyms/${encodeURIComponent(gymId)}/invite | `client/src/pages/admin/AdminGymDetail.tsx:239` | `client/src/lib/adminApi.ts:245` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| patchGymTerms | PATCH | /admin/gyms/${encodeURIComponent(gymId)}/terms | `client/src/pages/admin/AdminTermsEditor.tsx:180` (dependency candidate) | `client/src/lib/adminApi.ts:162` |
| putGymMachine | PUT | /admin/gyms/${encodeURIComponent(gymId)}/machine | `client/src/pages/admin/AdminMachineEditor.tsx:223` (dependency candidate) | `client/src/lib/adminApi.ts:190` |
| fetchActiveFranchises | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/GymFranchiseCard.tsx:137` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:113` |
| fetchFranchiseNetwork | GET | /admin/franchises/${seg(franchiseId)}/network | `client/src/pages/admin/GymFranchiseCard.tsx:151` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:47` |
| setGymFranchise | PUT | /admin/gyms/${seg(gymId)}/franchise | `client/src/pages/admin/GymFranchiseCard.tsx:163` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:44` |
| fetchOwnerChoices | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/ownerBits.tsx:72` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:133` |
| recordMachineRecovered | POST | /admin/gyms/${encodeURIComponent(gymId)}/offboarding/machine-recovered | `client/src/pages/admin/AdminOffboardingSection.tsx:578` (dependency candidate) | `client/src/lib/adminApi.ts:297` |
| recordOffboardingNotice | POST | /admin/gyms/${encodeURIComponent(gymId)}/offboarding/notice | `client/src/pages/admin/AdminOffboardingSection.tsx:417` (dependency candidate) | `client/src/lib/adminApi.ts:275` |
| recordOffboardingSettlement | POST | /admin/gyms/${encodeURIComponent(gymId)}/offboarding/settlement | `client/src/pages/admin/AdminOffboardingSection.tsx:681` (dependency candidate) | `client/src/lib/adminApi.ts:322` |
| terminateGym | POST | /admin/gyms/${encodeURIComponent(gymId)}/offboarding/terminate | `client/src/pages/admin/AdminOffboardingSection.tsx:494` (dependency candidate) | `client/src/lib/adminApi.ts:286` |
| activateGym | POST | /admin/gyms/${encodeURIComponent(gymId)}/activate | `client/src/pages/admin/GymActivationCard.tsx:30` (dependency candidate) | `client/src/lib/adminApi.ts:204` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| Link | /admin/gyms | `client/src/pages/admin/AdminGymDetail.tsx:94` |
| a | #offboarding | `client/src/pages/admin/AdminGymDetail.tsx:166` |
| a | {`#${section.id}`} | `client/src/pages/admin/AdminGymDetail.tsx:183` |
| router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
| router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| ConsoleLink | {`${machinePath}?tab=owner`} | `client/src/pages/admin/GymFranchiseCard.tsx:74` |
| ConsoleLink | {`/orders?partnerId=${encodeURIComponent(gym.gymId)}`} | `client/src/pages/admin/GymFranchiseCard.tsx:83` |
| ConsoleLink | {`/statistics?partnerId=${encodeURIComponent(gym.gymId)}`} | `client/src/pages/admin/GymFranchiseCard.tsx:86` |
| consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |
| Link | {`/admin/partners/${encodeURIComponent(partnerId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:49` |
| Link | {`/admin/franchises/${encodeURIComponent(franchiseId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:58` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): [admin-gyms](admin-gyms.md), [admin](admin.md).

### Permission and role checks

| Expression | Evidence |
| --- | --- |

### Read dependencies

- `client/src/pages/admin/AdminGymDetail.tsx`
- `client/src/pages/admin/useAdminGuard.ts`
- `client/src/pages/admin/AdminShell.tsx`
- `client/src/pages/admin/adminFormat.ts`
- `client/src/pages/admin/machines/consoleHost.ts`
- `client/src/pages/admin/machines/viewer.tsx`
- `client/src/pages/admin/machines/consolePaths.ts`
- `client/src/pages/admin/AdminUi.tsx`
- `client/src/pages/admin/AdminGymDashboard.tsx`
- `client/src/pages/admin/AdminTermsEditor.tsx`
- `client/src/pages/admin/adminFields.tsx`
- `client/src/pages/admin/AdminMachineEditor.tsx`
- `client/src/pages/admin/machines/ownerRules.ts`
- `client/src/pages/admin/GymFranchiseCard.tsx`
- `client/src/pages/admin/machines/ConsoleLink.tsx`
- `client/src/pages/admin/machines/formBits.tsx`
- `client/src/pages/admin/machines/MachinesUi.tsx`
- `client/src/pages/admin/machines/ownerBits.tsx`
- `client/src/pages/admin/machines/WarningPanel.tsx`
- `client/src/pages/admin/AdminOffboardingSection.tsx`
- `client/src/pages/admin/GymActivationCard.tsx`
- `client/src/pages/admin/activationRules.ts`
- `client/src/pages/admin/InviteActions.tsx`
<!-- /dashboard-workflow-audit:generated -->
