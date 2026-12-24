# /admin/gyms/:gymId

## Reviewed gym record

`client/src/pages/admin/AdminGymDetail.tsx`. `link-back-to-gyms` "All gyms" returns to the remembered list. Header
`gym-heading`, `gym-status`, `gym-id`, `link-partner-settings`, `gym-ended`,
`gym-timeline`; states `gym-loading`, `gym-error`, `gym-stale`. Jump links `jump-<id>`:
progress, invite, details, franchise, terms, signature, deposit, machine, activation,
dashboard, offboarding (`:205`). Read-only records: `invite-none`,
`signature-none`, `table-agreements`, `deposit-waiver`, `table-deposits`,
`deposits-none`.

**Invite** (`:202`): `button-resend-invite` "Send a new link"
opens `confirm-resend` (`input-invited-by-name`, `checkbox-send-invite` on by default,
`button-confirm-resend` "Send it"/"Mint it", or Cancel);
`button-void-invite` "Revoke it" opens `confirm-void` / `button-confirm-void`. Results:
`invite-resent`, `invite-email-failed`, `input-onboarding-url`,
`button-copy-onboarding-url`, `button-dismiss-invite-url` "I have it", `invite-voided`,
`invite-action-error`.

**Franchise and machine** (`card-gym-franchise`, `:53`):
`gym-franchise`, `gym-live-machine`; `button-open-gym-franchise` "Change franchise"
(disabled when offboarded) opens `dialog-gym-franchise`. Choose `#gym-franchise-select`
(active franchises, or "None. Make the gym MBP-direct."), press
`button-save-gym-franchise` "Save". Notes `gym-franchise-machine-note`,
`gym-franchise-allocation-note`/`-unchecked`; `button-retry-franchises`,
`button-gym-franchise-reload`, `gym-franchise-saved`/`-error`. Links `gym-orders-link`,
`gym-stats-link` (`?partnerId=`); machine link opens `?tab=owner`.

**Terms** (`:77`): `button-edit-terms` "Edit" (locked once
signed), `button-save-terms` "Save terms", `button-cancel-terms`, `terms-error`/`-saved`.
Leaving with typed input asks "You have unsaved changes. Discard them?", including Cancel.

**Machine** (`card-machine`, `:88`): `button-edit-machine` shows
"Edit or replace" or, for a pending unit, "Assign a unit". With no unit on file there
is no button; `machine-none` says to place one from the machine's Owner tab. Fields
`input-<name>`: Device number, Status, Model, Serial number, Value, Installation date,
Accessories. `machine-replace-warning`; `button-save-machine` "Save machine" /
"Replace unit" (no extra confirm), `button-cancel-machine`,
`machine-error`/`-saved`, `table-machines`.
Leaving with typed input asks "You have unsaved changes. Discard them?", including Cancel.

**Activation** (`card-activation`, `:139`): `activation-checks`
(`activation-check-signed`, `-machine`, `-deposit`); `input-waiver-reason` (10–500
characters, only when unpaid); `checkbox-notify-gym`; `activation-blocked`.
`button-activate-gym` "Activate gym" needs signature, an installed unit with date, and
payment or waiver; then `confirm-activate`, `button-confirm-activate` or
`button-cancel-activate`; `activation-done`/`-error`.

**Dashboard mirror** (`card-dashboard`, `:62`): `mirror-cups`,
`-revenue`, `-profit`, `-payout`, `-advertising`, `-electricity`, `-statements`,
`-machine`, `-deposit`, `-agreement`, `mirror-notice`. Unfed figures stay blank.

**Offboarding** (`card-offboarding`, `:204`): needs a signature.
States `offboarding-none`, `-state`, `-complete`, `-saved`. No record yet: "Record a
notice" or "Terminate the agreement"; after notice: terminate; after termination:
"Record the machine as recovered"; then "Record the settlement". Buttons
`button-open-<rung>`, `button-save-<rung>` ("Record the notice", "Terminate", "Record
the recovery", "Record the settlement"), `button-cancel-<rung>` for notice, terminate,
recovered, settlement. Notice: Received on, Arrived by. Terminate: Cause, Reason
(required for some causes), then dialog `confirm-terminate`. Recovery: Unit collected,
Recovered on, Condition (no confirm). Settlement: deductions (Kind, Amount, What this
is; `button-add-deduction`, max 20; `button-remove-deduction-<i>`; `deductions-none`,
`-total`), then `confirm-settlement` "Record". `table-deductions`,
`settlement-not-paid` (recording does not pay).
Leaving with typed input asks "You have unsaved changes. Discard them?", including Cancel.

APIs (`adminApi.ts`): `GET /admin/gyms/:id`, terms, machine, `/activate`, invite
resend/void, `/offboarding/{notice,terminate,machine-recovered,settlement}`;
`PUT /admin/gyms/:id/franchise`. Irreversible steps must not be run on real records.
Related: [Gyms](admin-gyms.md), [Partner detail](admin-partners-partner-id.md),
[Machines](machines.md), [Partner portal](partner-dashboard.md).

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: `/admin/gyms/:gymId`.

Purpose (source header): inferred from route title "/admin/gyms/:gymId"; review component body. Page source: `client/src/pages/admin/AdminGymDetail.tsx`. Permission: route wrapper and component guard; see evidence. Roles: admin (view-as wrappers require separate review).

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| Link | All gyms | link-back-to-gyms | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:97` |
| p | Loading… | gym-loading | none | isLoading | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:107` |
| ErrorPanel | not explicit | gym-error | onRetry={() => void load()} | problem | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:114` |
| p | The refresh failed. What is shown below was loaded before and may be out of date. | gym-stale | none | gym; problem | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:122` |
| GymView | not explicit | none | onChanged={load} | gym | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:129` |
| h1 | not explicit | gym-heading | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:153` |
| Pill | not explicit | gym-status | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:159` |
| Link | Partner settings | link-partner-settings | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:162` |
| span | not explicit | gym-id | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:173` |
| a | The onboarding sections below describe a relationship that is ending or over. | gym-ended | none | gym.offboarding | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:184` |
| a | not explicit | {`jump-${section.id}`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:201` |
| Card | Progress | card-progress | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:212` |
| Card | Onboarding link | card-invite | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:224` |
| Fields | not explicit | none | none | gym.invite (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:226` |
| Field | Token | none | none | gym.invite (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:227` |
| Field | Type | none | none | gym.invite (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:228` |
| Field | Invited by | none | none | gym.invite (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:229` |
| Field | Issued by | none | none | gym.invite (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:230` |
| Field | Created | none | none | gym.invite (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:231` |
| Field | Expires | none | none | gym.invite (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:232` |
| Field | Revoked | none | none | gym.invite.revokedAt; gym.invite (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:239` |
| Field | Reason | none | none | gym.invite.revokedReason; gym.invite (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:241` |
| Field | Superseded by | none | none | gym.invite.supersededByTokenId; gym.invite (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:243` |
| Empty | No live link. Either none was issued or it was voided. Resending mints a new one. | invite-none | none | gym.invite (false branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:247` |
| InviteActions | not explicit | none | onResend={(body) => resendGymInvite(gym.gymId, body)}; onVoid={() => voidGymInvite(gym.gymId)}; onChanged={onChanged} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:251` |
| Card | Details | card-details | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:262` |
| Fields | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:272` |
| Field | Legal entity | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:273` |
| Field | Entity type | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:274` |
| Field | Trade name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:275` |
| Field | GSTIN | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:276` |
| Field | FSSAI licence | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:277` |
| Field | Registered address | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:278` |
| Field | Installation address | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:279` |
| Field | Signatory | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:280` |
| Field | Designation | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:281` |
| Field | Notices email | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:283` |
| Field | Notices phone | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:284` |
| GymFranchiseCard | not explicit | none | onChanged={onChanged} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:288` |
| AdminTermsEditor | not explicit | none | onSaved={onChanged} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:290` |
| Card | Signature | card-signature | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:292` |
| Fields | not explicit | none | none | gym.signature (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:294` |
| Field | Signed | none | none | gym.signature (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:295` |
| Field | Signatory | none | none | gym.signature (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:296` |
| Field | Designation | none | none | gym.signature (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:297` |
| Field | Agreement version | none | none | gym.signature (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:298` |
| Field | Content hash | none | none | gym.signature (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:305` |
| Field | Consents | none | none | gym.signature (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:306` |
| Field | IP | none | none | gym.signature (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:313` |
| Field | User agent | none | none | gym.signature (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:314` |
| Empty | Not signed. | signature-none | none | gym.signature (false branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:317` |
| table | not explicit | table-agreements | none | gym.agreements.length > 0 | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:325` |
| Card | Deposit | card-deposit | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:349` |
| Fields | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:355` |
| Field | Status | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:356` |
| div | not explicit | deposit-waiver | none | gym.depositWaiver | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:360` |
| table | not explicit | table-deposits | none | gym.deposits.length > 0 (true branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:379` |
| Empty | No deposit records. | deposits-none | none | gym.deposits.length > 0 (false branch) | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:406` |
| AdminMachineEditor | not explicit | none | onSaved={onChanged} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:410` |
| GymActivationCard | not explicit | none | onChanged={onChanged} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:412` |
| AdminOffboardingSection | not explicit | none | onSaved={onChanged} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:416` |
| ol | not explicit | gym-timeline | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:441` |
| li | not explicit | {`timeline-${key}`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminGymDetail.tsx:445` |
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
| Card | Terms | card-terms | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:52` |
| Button | Edit | button-edit-terms | onClick={() => { setSaved(null); setEditing(true); }} | editing (false branch); locked (false branch) | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:70` |
| TermsForm | not explicit | none | onCancel={() => setEditing(false)}; onSaved={(message) => { setSaved(message); setEditing(false); onSaved(); }} | editing (true branch) | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:87` |
| SuccessPanel | not explicit | terms-saved | none | saved; editing (false branch) | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:100` |
| Fields | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:113` |
| Field | Security deposit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:114` |
| Field | Term | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:115` |
| Field | Gym share, before milestone | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:116` |
| Field | Gym share, after milestone | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:120` |
| Field | Milestone, cups | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:121` |
| Field | Milestone, net profit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:123` |
| Field | Advertising, gym share | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:124` |
| Field | Electricity | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:125` |
| Field | Electricity review | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:129` |
| Field | Settlement | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:130` |
| Field | Early termination charge | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:137` |
| Form | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:203` |
| form | not explicit | none | onSubmit={form.handleSubmit(onSubmit)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:204` |
| ErrorPanel | not explicit | terms-error | none | problem | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:205` |
| NumberField | Security deposit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:208` |
| NumberField | Term (months) | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:209` |
| NumberField | Gym share before milestone (%) | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:210` |
| NumberField | Gym share after milestone (%) | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:215` |
| NumberField | Milestone (cups) | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:220` |
| NumberField | Milestone (net profit) | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:221` |
| NumberField | Advertising, gym share (%) | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:228` |
| NumberField | Electricity reimbursement, per block | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:233` |
| NumberField | Electricity block size (cups) | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:239` |
| NumberField | Electricity review window (months) | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:244` |
| NumberField | Settlement (days after month end) | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:249` |
| Radio | Standard: nil, on 30 days' notice | radio-early-termination-zero | onChange={() => earlyCharge.choose("zero")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:268` |
| Radio | A different amount | radio-early-termination-amount | onChange={() => earlyCharge.choose("amount")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:274` |
| NumberField | Amount | none | none | earlyCharge.value === "amount" | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:282` |
| Radio | Not agreed yet | radio-early-termination-unagreed | onChange={() => earlyCharge.choose("unagreed")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:291` |
| Button | not explicit | button-save-terms | none | disabled={isSaving} | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:301` |
| Button | Cancel | button-cancel-terms | onClick={() => confirmLeave() && onCancel()} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:309` |
| input | not explicit | {testId} | onChange={onChange} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminTermsEditor.tsx:384` |
| Input | not explicit | {`input-${name}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:58` |
| Input | not explicit | {`input-${name}`} | onBlur={field.onBlur}; onChange={(event) => { const raw = event.target.value; field.onChange(raw === "" ? undefined : event.target.valueAsNumber); }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:109` |
| Textarea | not explicit | {`input-${name}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:151` |
| Input | not explicit | {`input-${name}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:191` |
| select | not explicit | {`input-${name}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:230` |
| Card | Machine | card-machine | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:68` |
| Button | not explicit | button-edit-machine | onClick={() => { setSaved(null); setEditing(true); }} | editing \|\| !hasUnit (false branch) | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:81` |
| MachineForm | not explicit | none | onCancel={() => setEditing(false)}; onSaved={(message) => { setSaved(message); setEditing(false); onSaved(); }} | editing (true branch) | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:98` |
| SuccessPanel | not explicit | machine-saved | none | saved; editing (false branch) | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:112` |
| Fields | not explicit | none | none | hasUnit (true branch); editing (false branch) | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:116` |
| Field | Device no. | none | none | hasUnit (true branch); editing (false branch) | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:117` |
| Field | Model | none | none | hasUnit (true branch); editing (false branch) | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:122` |
| Field | Serial | none | none | hasUnit (true branch); editing (false branch) | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:123` |
| Field | Value | none | none | hasUnit (true branch); editing (false branch) | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:124` |
| Field | Accessories | none | none | hasUnit (true branch); editing (false branch) | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:125` |
| Field | Status | none | none | unit; hasUnit (true branch); editing (false branch) | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:126` |
| Field | Installed | none | none | hasUnit (true branch); editing (false branch) | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:128` |
| Empty | No machine at this gym. Place one from a machine&apos;s Owner tab in the machine console. | machine-none | none | hasUnit (false branch); editing (false branch) | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:131` |
| table | not explicit | table-machines | none | gym.machines.length > 0 | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:143` |
| Form | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:245` |
| form | not explicit | none | onSubmit={form.handleSubmit(onSubmit)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:246` |
| ErrorPanel | not explicit | machine-error | none | problem | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:247` |
| div | not explicit | machine-replace-warning | none | willReplace | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:250` |
| TextField | Device number | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:263` |
| SelectField | Status | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:271` |
| TextField | Model | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:277` |
| TextField | Serial number | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:278` |
| NumberField | Value | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:285` |
| DateField | Installation date | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:286` |
| AreaField | Accessories | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:294` |
| Button | not explicit | button-save-machine | none | disabled={isSaving} | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:303` |
| Button | Cancel | button-cancel-machine | onClick={() => confirmLeave() && onCancel()} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminMachineEditor.tsx:311` |
| Card | Franchise and machine | card-gym-franchise | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:37` |
| Button | {offboarded ? "An offboarded gym can't join a franchise." : undefined} | button-open-gym-franchise | onClick={() => { setDone(null); setOpen(true); }} | disabled={offboarded} | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:43` |
| SuccessPanel | not explicit | gym-franchise-saved | none | done | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:61` |
| Row | Franchise | gym-franchise | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:65` |
| Row | Machine | gym-live-machine | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:72` |
| Row | Sales | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:81` |
| ConsoleLink | Machine orders | gym-orders-link | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:83` |
| ConsoleLink | Reports | gym-stats-link | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:86` |
| GymFranchiseDialog | not explicit | none | onClose={() => setOpen(false)}; onSaved={saved}; onStale={() => { setOpen(false); onChanged(); }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:96` |
| MachineDialog | Change franchise | dialog-gym-franchise | onClose={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:189` |
| form | not explicit | gym-franchise-form | onSubmit={submit} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:196` |
| ProblemPanel | not explicit | gym-franchise-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:197` |
| Button | Reload | button-gym-franchise-reload | onClick={onStale} | stale | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:199` |
| FormRow | Franchise | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:203` |
| NativeSelect | not explicit | none | onChange={setChoice} | disabled={!franchises} | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:204` |
| Button | Try again | button-retry-franchises | onClick={() => setAttempt((n) => n + 1)} | listFailed && !franchises | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:207` |
| WarningPanel | not explicit | gym-franchise-machine-note | none | !unchanged && gym.liveDeviceNo | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:212` |
| WarningPanel | not explicit | gym-franchise-allocation-note | none | allocation | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:218` |
| WarningPanel | Could not check the franchise&apos;s machine allocation. | gym-franchise-allocation-unchecked | none | allocationFailed | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:220` |
| Button | Cancel | none | onClick={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:223` |
| Button | not explicit | button-save-gym-franchise | none | disabled={saving \|\| unchanged} | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:226` |
| dd | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/GymFranchiseCard.tsx:239` |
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
| Pill | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:20` |
| SelectFilter | Franchise | filter-franchise | onChange={onFranchise} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:113` |
| SelectFilter | Partner | filter-partner | onChange={onPartner} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:120` |
| p | Couldn&apos;t load franchises and partners. | owner-choices-error | none | choices?.error | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:128` |
| button | Try again | owner-choices-retry | onClick={choices.retry} | choices?.error | dependency candidate | `client/src/pages/admin/machines/ownerBits.tsx:130` |
| p | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/WarningPanel.tsx:3` |
| NoticeForm | not explicit | none | onCancel={() => setOpen(null)}; onSaved={done} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:105` |
| TerminateForm | not explicit | none | onCancel={() => setOpen(null)}; onSaved={done} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:106` |
| RecoveredForm | not explicit | none | onCancel={() => setOpen(null)}; onSaved={done} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:107` |
| SettlementForm | not explicit | none | onCancel={() => setOpen(null)}; onSaved={done} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:108` |
| Card | Offboarding | card-offboarding | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:112` |
| Pill | not explicit | offboarding-state | none | record | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:124` |
| SuccessPanel | not explicit | offboarding-saved | none | saved | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:132` |
| Empty | not explicit | offboarding-none | none | !record | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:139` |
| Actions | not explicit | none | onOpen={setOpen} | open (false branch) | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:149` |
| p | Settled. This is the end of the ladder, and of the relationship. | offboarding-complete | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:176` |
| Button | not explicit | {`button-open-${rung}`} | onClick={() => onOpen(rung)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:197` |
| Fields | not explicit | none | none | record.notice | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:225` |
| Field | Notice received | none | none | record.notice | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:226` |
| Field | Notice effective | none | none | record.notice | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:227` |
| Field | Arrived by | none | none | record.notice | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:232` |
| Field | Recorded by | none | none | record.notice | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:233` |
| Fields | not explicit | none | none | record.terminatedAt | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:238` |
| Field | Terminated | none | none | record.terminatedAt | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:239` |
| Field | Cause | none | none | record.terminatedAt | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:244` |
| Field | Reason | none | none | record.terminatedAt | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:248` |
| Field | Cut the notice short | none | none | record.earlyAgainstNotice !== null; record.terminatedAt | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:251` |
| Field | Gym logins | none | none | record.loginsDisabled !== null; record.terminatedAt | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:258` |
| Fields | not explicit | none | none | record.machineRecoveredAt | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:267` |
| Field | Machine recovered | none | none | record.machineRecoveredAt | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:268` |
| Field | Unit collected | none | none | record.machineRecoveredAt | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:273` |
| Field | Condition | none | none | record.machineRecoveredAt | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:274` |
| table | not explicit | table-deductions | none | settlement.deductions.length > 0 | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:293` |
| Fields | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:310` |
| Field | Deposit held | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:311` |
| Field | Deducted | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:312` |
| Field | Payable to the gym | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:321` |
| Field | Shortfall owed to us | none | none | settlement.shortfallPaise > 0 | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:323` |
| Field | Due | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:329` |
| Field | Recorded by | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:330` |
| Field | Recorded | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:331` |
| p | not explicit | settlement-not-paid | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:334` |
| form | not explicit | none | onSubmit={onSubmit} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:371` |
| ErrorPanel | not explicit | {`${testId}-error`} | none | problem | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:372` |
| Button | not explicit | {`button-save-${testId}`} | none | disabled={isSaving} | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:378` |
| Button | Cancel | {`button-cancel-${testId}`} | onClick={() => confirmLeave() && onCancel()} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:386` |
| Form | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:439` |
| FormFrame | not explicit | notice | onSubmit={form.handleSubmit(onSubmit)}; onCancel={onCancel} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:440` |
| DateField | Received on | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:451` |
| TextField | Arrived by | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:458` |
| Form | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:517` |
| FormFrame | not explicit | terminate | onSubmit={form.handleSubmit(setPending)}; onCancel={onCancel} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:518` |
| SelectField | Cause | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:528` |
| AreaField | {needsReason ? "Reason (required)" : "Reason (optional)"} | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:535` |
| ConfirmDialog | {`Terminate ${gym.details.tradeName \|\| gym.details.legalEntityName \|\| gym.slug}?`} | confirm-terminate | onConfirm={() => { if (pending) void onSubmit(pending); setPending(null); }}; onClose={() => setPending(null)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:549` |
| Form | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:615` |
| FormFrame | not explicit | recovered | onSubmit={form.handleSubmit(onSubmit)}; onCancel={onCancel} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:616` |
| TextField | Unit collected | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:627` |
| DateField | Recovered on | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:634` |
| AreaField | Condition | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:642` |
| Form | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:727` |
| FormFrame | not explicit | settlement | onSubmit={form.handleSubmit(setPending)}; onCancel={onCancel} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:728` |
| p | No deductions. That is the ordinary settlement: the whole deposit goes back. | deductions-none | none | lines.fields.length === 0 (true branch) | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:753` |
| div | not explicit | {`deduction-${index}`} | none | lines.fields.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:759` |
| SelectField | Kind | none | none | lines.fields.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:765` |
| NumberField | Amount | none | none | lines.fields.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:771` |
| Button | {`Remove deduction ${index + 1}`} | {`button-remove-deduction-${index}`} | onClick={() => lines.remove(index)} | lines.fields.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:777` |
| AreaField | What this is | none | none | lines.fields.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:790` |
| Button | Add a deduction | button-add-deduction | onClick={() => lines.append(blankDeduction())} | disabled={lines.fields.length >= 20} | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:805` |
| p | Deducting across . | deductions-total | none | deducting > 0 | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:818` |
| ConfirmDialog | {`Record the settlement for ${gym.details.tradeName \|\| gym.details.legalEntityName \|\| gym.slug}?`} | confirm-settlement | onConfirm={() => { if (pending) void onSubmit(pending); setPending(null); }}; onClose={() => setPending(null)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminOffboardingSection.tsx:825` |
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
| fetchAdminGymView | GET | /admin/gyms/${encodeURIComponent(gymId)} | `client/src/pages/admin/AdminGymDetail.tsx:71` | `client/src/lib/adminApi.ts:103` |
| resendGymInvite | POST | /admin/gyms/${encodeURIComponent(gymId)}/invite | `client/src/pages/admin/AdminGymDetail.tsx:256` | `client/src/lib/adminApi.ts:223` |
| voidGymInvite | DELETE | /admin/gyms/${encodeURIComponent(gymId)}/invite | `client/src/pages/admin/AdminGymDetail.tsx:257` | `client/src/lib/adminApi.ts:245` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| patchGymTerms | PATCH | /admin/gyms/${encodeURIComponent(gymId)}/terms | `client/src/pages/admin/AdminTermsEditor.tsx:182` (dependency candidate) | `client/src/lib/adminApi.ts:162` |
| putGymMachine | PUT | /admin/gyms/${encodeURIComponent(gymId)}/machine | `client/src/pages/admin/AdminMachineEditor.tsx:225` (dependency candidate) | `client/src/lib/adminApi.ts:190` |
| fetchActiveFranchises | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/GymFranchiseCard.tsx:141` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:113` |
| fetchFranchiseNetwork | GET | /admin/franchises/${seg(franchiseId)}/network | `client/src/pages/admin/GymFranchiseCard.tsx:157` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:47` |
| setGymFranchise | PUT | /admin/gyms/${seg(gymId)}/franchise | `client/src/pages/admin/GymFranchiseCard.tsx:171` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:44` |
| fetchOwnerChoices | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/ownerBits.tsx:75` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:133` |
| recordMachineRecovered | POST | /admin/gyms/${encodeURIComponent(gymId)}/offboarding/machine-recovered | `client/src/pages/admin/AdminOffboardingSection.tsx:598` (dependency candidate) | `client/src/lib/adminApi.ts:297` |
| recordOffboardingNotice | POST | /admin/gyms/${encodeURIComponent(gymId)}/offboarding/notice | `client/src/pages/admin/AdminOffboardingSection.tsx:421` (dependency candidate) | `client/src/lib/adminApi.ts:275` |
| recordOffboardingSettlement | POST | /admin/gyms/${encodeURIComponent(gymId)}/offboarding/settlement | `client/src/pages/admin/AdminOffboardingSection.tsx:703` (dependency candidate) | `client/src/lib/adminApi.ts:322` |
| terminateGym | POST | /admin/gyms/${encodeURIComponent(gymId)}/offboarding/terminate | `client/src/pages/admin/AdminOffboardingSection.tsx:500` (dependency candidate) | `client/src/lib/adminApi.ts:286` |
| activateGym | POST | /admin/gyms/${encodeURIComponent(gymId)}/activate | `client/src/pages/admin/GymActivationCard.tsx:30` (dependency candidate) | `client/src/lib/adminApi.ts:204` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| Link | {listHref} | `client/src/pages/admin/AdminGymDetail.tsx:97` |
| Link | {`/admin/partners/${encodeURIComponent(gym.gymId)}`} | `client/src/pages/admin/AdminGymDetail.tsx:162` |
| a | #offboarding | `client/src/pages/admin/AdminGymDetail.tsx:184` |
| a | {`#${section.id}`} | `client/src/pages/admin/AdminGymDetail.tsx:201` |
| router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| ConsoleLink | {`${machinePath}?tab=owner`} | `client/src/pages/admin/GymFranchiseCard.tsx:74` |
| ConsoleLink | {`/orders?partnerId=${encodeURIComponent(gym.gymId)}`} | `client/src/pages/admin/GymFranchiseCard.tsx:83` |
| ConsoleLink | {`/statistics?partnerId=${encodeURIComponent(gym.gymId)}`} | `client/src/pages/admin/GymFranchiseCard.tsx:86` |
| consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| Link | {`/admin/partners/${encodeURIComponent(partnerId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:49` |
| Link | {`/admin/franchises/${encodeURIComponent(franchiseId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:58` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): [admin](admin.md), [admin-partners-partner-id](admin-partners-partner-id.md), [admin-partners-partner-id-view-portal](admin-partners-partner-id-view-portal.md), [admin-partners](admin-partners.md).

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
- `client/src/pages/admin/pageState.ts`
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
