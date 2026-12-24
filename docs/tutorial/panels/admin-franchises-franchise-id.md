# /admin/franchises/:franchiseId

## Reviewed franchise record

`client/src/pages/admin/AdminFranchiseDetail.tsx`. `link-back-to-franchises` returns to the remembered list. Header
`franchise-heading`, `franchise-status`, `franchise-id`, `link-partner-settings`
"Partner settings", `franchise-timeline`; `franchise-owed` ("Waiting on us…") links to
decision, instalments or activation. States: `franchise-loading`, `franchise-error`,
`franchise-stale`. Jump links `jump-<id>`: progress, decision, instalments,
activation, network, details, terms, kyc, operations, termsheet, link
(`:209`).

| Section | Controls | Behavior/condition |
| --- | --- | --- |
| Decision | `button-open-approve` "Approve a territory", `button-open-hold` "Put on hold", `button-open-decline` "Decline" | Review statuses only, else `decision-unavailable` (`:223`) |
| Instalments | `payment-state-<n>`, `button-open-verify-<n>` "Confirm the transfer", `button-open-refuse-<n>` "Refuse the claim" | `instalments-none`, `payment-done-<n>`, `payment-unclaimed-<n>`, `instalment-saved` (`:720`) |
| Activation | `card-franchise-activation` | Below |
| Network | `card-franchise-network` | Below |
| Terms | `button-edit-franchise-terms` "Edit" | Locked once signed (`:96`) |
| Documents / operations / term sheet | `table-documents`, `documents-none`, `operations-none`, `termsheet-none` | Documents cannot be opened (`:301`) |
| Invite link | `button-resend-invite`, `button-void-invite`, `invite-none` | Below |

Also `link-source-application`, `unmodelled-rows`, `territory-none`,
`decision-outcome`.

**Decision** (`:923`): Approve offers `button-copy-proposal` "Copy the
proposal", then Territory granted, Boundary, Excluded from the grant, Tier granted,
Internal note. Hold: What is outstanding (`outstanding-count`), Who is in touch,
Internal note. Decline: Internal note. Submit `button-save-approve|hold|decline`
("Approve", "Put on hold", "Decline"; "Recording…"), cancel `button-cancel-*`,
`decision-saved`.

**Instalments:** verify "Amount that arrived" (prefilled with expected,
`verify-difference`, `button-save-verify`); refuse "Why", `button-save-refuse`.

Decision and instalment submits have warning text only and no confirm dialog.
Cancel or leaving with typed input does ask first. Do not press them in a live recording.

**Activation** (`:123`): `franchise-activation-context`,
`checkbox-notify-franchise` (on by default), "Activate franchise" opens inline
`confirm-activate-franchise` with `button-confirm-activate-franchise` "Activate" or
`button-cancel-activate-franchise`. Allowed while unsigned.
`franchise-activation-declined`, `-done`, `-error`.

**Network** (`:43`): `franchise-orders-link` "Machine orders",
`franchise-stats-link` "Reports" (`?franchiseId=`), `table-franchise-gyms`,
`network-gym-<id>`, `franchise-unplaced`, `franchise-over-allocated`,
`franchise-network-empty`, `-loading`, `-error` with retry.

**Terms** (`:338`): Investment, Machines to start,
protein and advertising %, `radio-recovery-amount`/`-unagreed`; schedule
`button-add-schedule` "Agree a schedule", `button-add-stage` "Add a stage",
`button-remove-stage-<i>`, `stage-amount-<i>`, `button-clear-schedule` "Mark it not
agreed", `schedule-total`. `button-save-franchise-terms` "Save terms",
`button-cancel-franchise-terms`; no-op says "Nothing changed, so nothing was sent.";
`franchise-terms-error`/`-saved`; read view `table-schedule`/`schedule-none`.
Leaving with typed input asks "You have unsaved changes. Discard them?".

**Invite link** (`:202`): "Send a new link" opens
`confirm-resend` (`input-invited-by-name`, `checkbox-send-invite` on by default,
`button-confirm-resend` "Send it"/"Mint it", or Cancel). "Revoke it"
opens `confirm-void` with `button-confirm-void`. Then `invite-resent`,
`invite-email-failed`, `input-onboarding-url`, `button-copy-onboarding-url`,
`button-dismiss-invite-url` "I have it", `invite-voided`, `invite-action-error`.

APIs (`adminFranchiseApi.ts`): view, decide, verify/refuse payment, patch terms,
resend/void invite, activate; `GET /admin/franchises/:id/network`.
Related: [Franchises](admin-franchises.md), [Partner detail](admin-partners-partner-id.md),
[Franchise portal](franchise-dashboard.md).

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: `/admin/franchises/:franchiseId`.

Purpose (source header): inferred from route title "/admin/franchises/:franchiseId"; review component body. Page source: `client/src/pages/admin/AdminFranchiseDetail.tsx`. Permission: route wrapper and component guard; see evidence. Roles: admin (view-as wrappers require separate review).

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| Link | All franchises | link-back-to-franchises | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:88` |
| p | Loading… | franchise-loading | none | isLoading | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:98` |
| ErrorPanel | not explicit | franchise-error | onRetry={() => void load()} | problem | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:105` |
| p | The refresh failed. What is shown below was loaded before and may be out of date. | franchise-stale | none | franchise; problem | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:113` |
| FranchiseView | not explicit | none | onChanged={load} | franchise | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:120` |
| h1 | not explicit | franchise-heading | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:154` |
| Pill | not explicit | franchise-status | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:160` |
| Link | Partner settings | link-partner-settings | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:163` |
| span | not explicit | franchise-id | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:174` |
| a | not explicit | franchise-owed | none | owed | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:185` |
| a | not explicit | {`jump-${section.id}`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:205` |
| Card | Progress | card-progress | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:216` |
| FranchiseDecisionSection | not explicit | none | onSaved={onChanged} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:241` |
| FranchiseInstalmentsSection | not explicit | none | onSaved={onChanged} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:243` |
| FranchiseActivationCard | not explicit | none | onChanged={onChanged} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:245` |
| FranchiseNetworkCard | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:247` |
| Card | Details | card-details | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:249` |
| Fields | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:259` |
| Field | Legal entity | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:260` |
| Field | Entity type | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:261` |
| Field | Trade name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:262` |
| Field | PAN | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:263` |
| Field | GSTIN | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:264` |
| Field | CIN | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:265` |
| Field | LLPIN | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:266` |
| Field | Registered address | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:267` |
| Field | Signatory | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:268` |
| Field | Designation | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:269` |
| Field | Signatory PAN | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:270` |
| Field | Signatory Aadhaar | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:272` |
| Field | Notices email | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:281` |
| Field | Notices phone | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:282` |
| AdminFranchiseTermsEditor | not explicit | none | onSaved={onChanged} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:286` |
| Card | Documents | card-kyc | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:288` |
| Empty | Nothing uploaded yet. Step 3 is where these arrive. | documents-none | none | franchise.documents.length === 0 (true branch) | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:295` |
| table | not explicit | table-documents | none | franchise.documents.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:301` |
| Card | Operations readiness | card-operations | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:357` |
| Fields | not explicit | none | none | franchise.operations (true branch) | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:364` |
| Field | Warehouse | none | none | franchise.operations (true branch) | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:365` |
| Field | Area | none | none | franchise.operations (true branch) | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:373` |
| Field | Temperature control | none | none | franchise.operations (true branch) | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:381` |
| Field | Operations contact | none | none | franchise.operations (true branch) | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:385` |
| Field | Contact phone | none | none | franchise.operations (true branch) | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:386` |
| Field | Logistics | none | none | franchise.operations (true branch) | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:387` |
| Field | Deployment plan | none | none | franchise.operations (true branch) | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:391` |
| Field | Submitted | none | none | franchise.operations (true branch) | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:392` |
| Empty | Not submitted. Step 6 opens once they have acknowledged the terms. | operations-none | none | franchise.operations (false branch) | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:395` |
| Card | Term sheet and signature | card-termsheet | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:401` |
| Fields | not explicit | none | none | franchise.termSheet (true branch) | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:408` |
| Field | Version | none | none | franchise.termSheet (true branch) | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:409` |
| Field | Issued | none | none | franchise.termSheet (true branch) | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:410` |
| Field | First opened | none | none | franchise.termSheet (true branch) | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:415` |
| Field | Effective | none | none | franchise.termSheet (true branch) | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:419` |
| Field | Valid until | none | none | franchise.termSheet (true branch) | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:423` |
| Field | Content hash | none | none | franchise.termSheet (true branch) | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:426` |
| Field | Length | none | none | franchise.termSheet (true branch) | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:427` |
| Field | PDF hash | none | none | franchise.termSheet (true branch) | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:431` |
| Empty | No term sheet issued. One is pinned the first time they open step 7, which needs the approval on the decision card above. | termsheet-none | none | franchise.termSheet (false branch) | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:443` |
| Card | Onboarding link | card-invite | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:454` |
| Fields | not explicit | none | none | franchise.invite (true branch) | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:465` |
| Field | Token | none | none | franchise.invite (true branch) | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:466` |
| Field | Type | none | none | franchise.invite (true branch) | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:467` |
| Field | Invited by | none | none | franchise.invite (true branch) | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:468` |
| Field | Issued by | none | none | franchise.invite (true branch) | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:469` |
| Field | Created | none | none | franchise.invite (true branch) | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:470` |
| Field | Expires | none | none | franchise.invite (true branch) | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:471` |
| Field | Revoked | none | none | franchise.invite.revokedAt; franchise.invite (true branch) | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:479` |
| Field | Reason | none | none | franchise.invite.revokedReason; franchise.invite (true branch) | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:482` |
| Field | Superseded by | none | none | franchise.invite.supersededByTokenId; franchise.invite (true branch) | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:485` |
| Empty | No link on record, which is not the same as no link. A franchise created before we began storing the link's fingerprint has a working one we cannot address, so nothing can revoke it and no URL can be recovered. Sending a new link is the way to supersede it. | invite-none | none | franchise.invite (false branch) | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:489` |
| Fields | not explicit | none | none | franchise.firstOpen | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:499` |
| Field | At | none | none | franchise.firstOpen | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:502` |
| Field | From | none | none | franchise.firstOpen | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:503` |
| Field | Browser | none | none | franchise.firstOpen | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:504` |
| FranchiseInviteActions | not explicit | none | onChanged={onChanged} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:509` |
| Card | Converted from an application | card-source | none | franchise.sourceApplicationId | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:513` |
| Fields | not explicit | none | none | franchise.sourceApplicationId | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:514` |
| Field | Application | none | none | franchise.sourceApplicationId | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:515` |
| Link | Open the application | link-source-application | none | franchise.sourceApplicationId | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:518` |
| Card | Rows this page has no model for | card-unmodelled | none | franchise.unmodelledRows.length > 0 | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:530` |
| ul | not explicit | unmodelled-rows | none | franchise.unmodelledRows.length > 0 | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:535` |
| ol | not explicit | franchise-timeline | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:626` |
| li | not explicit | {`timeline-${key}`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminFranchiseDetail.tsx:630` |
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
| ApproveForm | not explicit | none | onCancel={() => setOpen(null)}; onSaved={done} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:90` |
| HoldForm | not explicit | none | onCancel={() => setOpen(null)}; onSaved={done} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:92` |
| DeclineForm | not explicit | none | onCancel={() => setOpen(null)}; onSaved={done} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:93` |
| Card | Territory and decision | card-decision | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:97` |
| Pill | not explicit | decision-outcome | none | approval | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:104` |
| SuccessPanel | not explicit | decision-saved | none | saved | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:121` |
| Fields | not explicit | none | none | territory (true branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:126` |
| Field | Tier proposed | none | none | territory (true branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:127` |
| Field | State proposed | none | none | territory.proposedDistricts.length > 0 (true branch); territory (true branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:130` |
| Field | { territory.proposedDistricts.length === 1 ? "District proposed" : "Districts proposed" } | territory-districts | none | territory.proposedDistricts.length > 0 (true branch); territory (true branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:131` |
| Field | Territory proposed | none | none | territory.proposedDistricts.length > 0 (false branch); territory (true branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:142` |
| Field | Pin codes | territory-pincodes | none | territory.proposedPincodes.length > 0; territory (true branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:145` |
| Field | Notes on the area | none | none | territory (true branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:153` |
| Field | Existing relationships | none | none | territory (true branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:158` |
| Field | Proposed | none | none | territory (true branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:159` |
| Empty | No territory proposed yet. Step 2 is where this comes from. | territory-none | none | territory (false branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:162` |
| Fields | not explicit | none | none | territory?.grantedAt | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:175` |
| Field | Tier | none | none | territory?.grantedAt | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:176` |
| Field | Territory | none | none | territory?.grantedAt | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:180` |
| Field | Boundary | none | none | territory?.grantedAt | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:181` |
| Field | Excluded | none | none | territory?.grantedAt | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:182` |
| Field | Granted | none | none | territory?.grantedAt | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:187` |
| Fields | not explicit | none | none | approval | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:196` |
| Field | Decided | none | none | approval | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:197` |
| Field | Decided by | none | none | approval | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:198` |
| Field | Approved | none | none | approval.approvedAt; approval | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:200` |
| Field | Internal note | decision-internal-note | none | approval | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:206` |
| Button | Approve a territory | button-open-approve | onClick={() => setOpen("approved")} | decidable (true branch); open (false branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:220` |
| Button | Put on hold | button-open-hold | onClick={() => setOpen("on_hold")} | decidable (true branch); open (false branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:228` |
| Button | Decline | button-open-decline | onClick={() => setOpen("declined")} | decidable (true branch); open (false branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:237` |
| p | not explicit | decision-unavailable | none | decidable (false branch); open (false branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:248` |
| Form | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:327` |
| FormFrame | not explicit | approve | onSubmit={form.handleSubmit(onSubmit)}; onCancel={onCancel} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:328` |
| Button | Copy the proposal | button-copy-proposal | onClick={copyProposal} | proposal && proposal.proposedTerritory !== "" | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:346` |
| AreaField | Territory granted | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:360` |
| AreaField | Boundary | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:367` |
| AreaField | Excluded from the grant | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:374` |
| SelectField | Tier granted | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:381` |
| AreaField | Internal note | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:388` |
| Form | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:438` |
| FormFrame | not explicit | hold | onSubmit={form.handleSubmit(onSubmit)}; onCancel={onCancel} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:439` |
| AreaField | What is outstanding | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:449` |
| p | will be listed on their screen. | outstanding-count | none | items.length > 0 | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:458` |
| TextField | Who is in touch | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:462` |
| AreaField | Internal note | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:469` |
| Form | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:518` |
| FormFrame | not explicit | decline | onSubmit={form.handleSubmit(onSubmit)}; onCancel={onCancel} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:519` |
| AreaField | Internal note | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:529` |
| Card | Instalments | card-instalments | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:570` |
| SuccessPanel | not explicit | instalment-saved | none | saved | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:578` |
| Empty | No instalment yet. The first one is created when the term sheet is signed. | instalments-none | none | franchise.payments.length === 0 (true branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:583` |
| Instalment | not explicit | none | onOpen={(action) => setOpen({ instalmentNo: payment.instalmentNo, action })}; onCancel={() => setOpen(null)}; onSaved={done} | franchise.payments.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:588` |
| Pill | not explicit | {`payment-state-${payment.instalmentNo}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:624` |
| Fields | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:632` |
| Field | Expected | {`payment-expected-${payment.instalmentNo}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:633` |
| Field | Reference | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:638` |
| Field | UTR they gave | none | none | claim (true branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:646` |
| Field | Claimed | none | none | claim (true branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:650` |
| Field | Paid on | none | none | claim (true branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:655` |
| Field | Claimed at | none | none | claim (true branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:656` |
| Field | Proof attached | none | none | claim.proofDocId; claim (true branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:659` |
| Field | Received | {`payment-received-${payment.instalmentNo}`} | none | payment.receivedPaise !== null | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:663` |
| Field | Confirmed | none | none | payment.verifiedAt | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:671` |
| Field | Refused | none | none | payment.rejectedAt | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:679` |
| Field | Reason given | {`payment-reason-${payment.instalmentNo}`} | none | payment.rejectedAt | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:680` |
| VerifyForm | not explicit | none | onCancel={onCancel}; onSaved={onSaved} | open === "verify" (true branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:691` |
| RefuseForm | not explicit | none | onCancel={onCancel}; onSaved={onSaved} | open === "refuse" (true branch); open === "verify" (false branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:698` |
| p | Confirmed. Step 8 is complete and this panel cannot unwind it. | {`payment-done-${payment.instalmentNo}`} | none | payment.state === "verified" (true branch); open === "refuse" (false branch); open === "verify" (false branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:705` |
| p | Nothing claimed yet. There is nothing to check against the bank until they tell us they have sent it. | {`payment-unclaimed-${payment.instalmentNo}`} | none | !claim (true branch); payment.state === "verified" (false branch); open === "refuse" (false branch); open === "verify" (false branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:712` |
| Button | Confirm the transfer | {`button-open-verify-${payment.instalmentNo}`} | onClick={() => onOpen("verify")} | !claim (false branch); payment.state === "verified" (false branch); open === "refuse" (false branch); open === "verify" (false branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:721` |
| Button | Refuse the claim | {`button-open-refuse-${payment.instalmentNo}`} | onClick={() => onOpen("refuse")} | !claim (false branch); payment.state === "verified" (false branch); open === "refuse" (false branch); open === "verify" (false branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:729` |
| Form | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:799` |
| FormFrame | not explicit | verify | onSubmit={form.handleSubmit(onSubmit)}; onCancel={onCancel} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:800` |
| NumberField | Amount that arrived | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:810` |
| p | not explicit | verify-difference | none | difference !== 0 | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:818` |
| Form | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:872` |
| FormFrame | not explicit | refuse | onSubmit={form.handleSubmit(onSubmit)}; onCancel={onCancel} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:873` |
| AreaField | Why | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:883` |
| form | not explicit | none | onSubmit={onSubmit} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:921` |
| ErrorPanel | not explicit | {`${testId}-error`} | none | problem | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:922` |
| Button | not explicit | {`button-save-${testId}`} | none | disabled={isSaving} | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:929` |
| Button | Cancel | {`button-cancel-${testId}`} | onClick={() => confirmLeave() && onCancel()} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseActions.tsx:937` |
| Input | not explicit | {`input-${name}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:58` |
| Input | not explicit | {`input-${name}`} | onBlur={field.onBlur}; onChange={(event) => { const raw = event.target.value; field.onChange(raw === "" ? undefined : event.target.valueAsNumber); }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:109` |
| Textarea | not explicit | {`input-${name}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:151` |
| Input | not explicit | {`input-${name}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:191` |
| select | not explicit | {`input-${name}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/adminFields.tsx:230` |
| Card | Terms | card-terms | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:71` |
| Button | Edit | button-edit-franchise-terms | onClick={() => { setSaved(null); setEditing(true); }} | editing (false branch); locked (false branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:89` |
| TermsForm | not explicit | none | onCancel={() => setEditing(false)}; onSaved={(message) => { setSaved(message); setEditing(false); onSaved(); }} | editing (true branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:106` |
| SuccessPanel | not explicit | franchise-terms-saved | none | saved; editing (false branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:119` |
| Fields | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:133` |
| Field | Tier | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:134` |
| Field | Investment | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:135` |
| Field | Machines to start | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:136` |
| Field | Capital recovery threshold | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:137` |
| Field | Protein share | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:144` |
| Field | Advertising split | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:148` |
| Field | Terms last written | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:152` |
| Field | By | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:153` |
| table | not explicit | table-schedule | none | terms.paymentSchedule (true branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:159` |
| p | No instalment schedule agreed, so the term sheet has unresolved figures in it and cannot be issued. Edit these terms to add one. | schedule-none | none | terms.paymentSchedule (false branch) | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:180` |
| Form | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:253` |
| form | not explicit | none | onSubmit={form.handleSubmit(onSubmit)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:254` |
| ErrorPanel | not explicit | franchise-terms-error | none | problem | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:258` |
| NumberField | Investment | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:261` |
| NumberField | Machines to start | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:268` |
| NumberField | Protein share until recovery (%) | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:273` |
| NumberField | Protein share after recovery (%) | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:278` |
| NumberField | Advertising, their share (%) | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:283` |
| NumberField | Advertising, our share (%) | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:288` |
| Radio | An agreed amount | radio-recovery-amount | onChange={() => recovery.choose("amount")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:305` |
| NumberField | Amount | none | none | recovery.value === "amount" | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:314` |
| Radio | Not agreed yet | radio-recovery-unagreed | onChange={() => recovery.choose("unagreed")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:323` |
| ScheduleEditor | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:333` |
| Button | not explicit | button-save-franchise-terms | none | disabled={isSaving} | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:336` |
| Button | Cancel | button-cancel-franchise-terms | onClick={() => confirmLeave() && onCancel()} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:344` |
| Button | Agree a schedule | button-add-schedule | onClick={() => form.setValue("paymentSchedule", [{ pct: 100, trigger: "" }], { shouldDirty: true, shouldValidate: false }) } | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:403` |
| p | % across | schedule-total | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:426` |
| p | not explicit | schedule-error | none | message | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:442` |
| NumberField | {`Stage ${index + 1} percentage`} | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:455` |
| span | not explicit | {`stage-amount-${index}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:463` |
| Button | {`Remove stage ${index + 1}`} | {`button-remove-stage-${index}`} | onClick={() => remove(index)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:469` |
| TextField | {`Stage ${index + 1} trigger`} | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:482` |
| Button | Add a stage | button-add-stage | onClick={() => append({ pct: Math.max(0, 100 - total), trigger: "" })} | disabled={fields.length >= FRANCHISE_PAYMENT_STAGES.max} | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:495` |
| Button | Mark it not agreed | button-clear-schedule | onClick={() => form.setValue("paymentSchedule", null, { shouldDirty: true, shouldValidate: false })} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:512` |
| input | not explicit | {testId} | onChange={onChange} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:597` |
| InviteActions | not explicit | none | onResend={(body) => resendFranchiseInvite(franchise.franchiseId, body)}; onVoid={() => voidFranchiseInvite(franchise.franchiseId)}; onChanged={onChanged} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminFranchiseInviteActions.tsx:9` |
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
| Card | Gyms and machines | card-franchise-network | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/FranchiseNetworkCard.tsx:36` |
| ConsoleLink | Machine orders | franchise-orders-link | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/FranchiseNetworkCard.tsx:43` |
| ConsoleLink | Reports | franchise-stats-link | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/FranchiseNetworkCard.tsx:46` |
| ErrorPanel | not explicit | franchise-network-error | onRetry={() => setAttempt((n) => n + 1)} | problem | dependency candidate | `client/src/pages/admin/FranchiseNetworkCard.tsx:54` |
| WarningPanel | This franchise holds machines. Its agreement allows . | franchise-over-allocated | none | network?.overAllocated | dependency candidate | `client/src/pages/admin/FranchiseNetworkCard.tsx:59` |
| Empty | Loading… | franchise-network-loading | none | !problem; !network (true branch) | dependency candidate | `client/src/pages/admin/FranchiseNetworkCard.tsx:65` |
| Empty | No gyms or machines yet. Link a gym from its page, or move a machine here from its Owner tab. | franchise-network-empty | none | network.gyms.length === 0 && network.unplacedMachines.length === 0 (true branch); !network (false branch) | dependency candidate | `client/src/pages/admin/FranchiseNetworkCard.tsx:67` |
| table | not explicit | table-franchise-gyms | none | network.gyms.length > 0; network.gyms.length === 0 && network.unplacedMachines.length === 0 (false branch); !network (false branch) | dependency candidate | `client/src/pages/admin/FranchiseNetworkCard.tsx:72` |
| tr | not explicit | {`network-gym-${gym.gymId}`} | none | network.gyms.length > 0; network.gyms.length === 0 && network.unplacedMachines.length === 0 (false branch); !network (false branch) | dependency candidate | `client/src/pages/admin/FranchiseNetworkCard.tsx:83` |
| div | not explicit | franchise-unplaced | none | network.unplacedMachines.length > 0; network.gyms.length === 0 && network.unplacedMachines.length === 0 (false branch); !network (false branch) | dependency candidate | `client/src/pages/admin/FranchiseNetworkCard.tsx:103` |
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
| Card | Activation | card-franchise-activation | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/FranchiseActivationCard.tsx:47` |
| SuccessPanel | not explicit | franchise-activation-done | none | done | dependency candidate | `client/src/pages/admin/FranchiseActivationCard.tsx:50` |
| Fields | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/FranchiseActivationCard.tsx:53` |
| Field | Activated | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/FranchiseActivationCard.tsx:54` |
| Card | Activation | card-franchise-activation | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/FranchiseActivationCard.tsx:62` |
| Empty | This application was declined, so it can&apos;t be activated. Invite them again instead. | franchise-activation-declined | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/FranchiseActivationCard.tsx:63` |
| Card | Activation | card-franchise-activation | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/FranchiseActivationCard.tsx:69` |
| ErrorPanel | not explicit | franchise-activation-error | none | problem | dependency candidate | `client/src/pages/admin/FranchiseActivationCard.tsx:76` |
| ul | not explicit | franchise-activation-context | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/FranchiseActivationCard.tsx:78` |
| input | not explicit | checkbox-notify-franchise | onChange={(event) => setNotify(event.target.checked)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/FranchiseActivationCard.tsx:85` |
| WarningPanel | not explicit | confirm-activate-franchise | none | confirming (true branch) | dependency candidate | `client/src/pages/admin/FranchiseActivationCard.tsx:99` |
| Button | not explicit | button-confirm-activate-franchise | onClick={activate} | confirming (true branch); disabled={busy} | dependency candidate | `client/src/pages/admin/FranchiseActivationCard.tsx:103` |
| Button | Cancel | button-cancel-activate-franchise | onClick={() => setConfirming(false)} | confirming (true branch) | dependency candidate | `client/src/pages/admin/FranchiseActivationCard.tsx:106` |
| Button | Activate franchise | button-activate-franchise | onClick={() => { setProblem(null); setConfirming(true); }} | confirming (false branch) | dependency candidate | `client/src/pages/admin/FranchiseActivationCard.tsx:117` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| fetchAdminFranchiseView | GET | wrapper; trace body | `client/src/pages/admin/AdminFranchiseDetail.tsx:62` | `client/src/lib/adminFranchiseApi.ts:108` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| decideFranchise | POST | wrapper; trace body | `client/src/pages/admin/AdminFranchiseActions.tsx:311` (dependency candidate) | `client/src/lib/adminFranchiseApi.ts:216` |
| refuseFranchisePayment | POST | wrapper; trace body | `client/src/pages/admin/AdminFranchiseActions.tsx:855` (dependency candidate) | `client/src/lib/adminFranchiseApi.ts:254` |
| verifyFranchisePayment | POST | wrapper; trace body | `client/src/pages/admin/AdminFranchiseActions.tsx:782` (dependency candidate) | `client/src/lib/adminFranchiseApi.ts:236` |
| patchFranchiseTerms | PATCH | wrapper; trace body | `client/src/pages/admin/AdminFranchiseTermsEditor.tsx:228` (dependency candidate) | `client/src/lib/adminFranchiseApi.ts:279` |
| resendFranchiseInvite | POST | wrapper; trace body | `client/src/pages/admin/AdminFranchiseInviteActions.tsx:14` (dependency candidate) | `client/src/lib/adminFranchiseApi.ts:306` |
| voidFranchiseInvite | DELETE | wrapper; trace body | `client/src/pages/admin/AdminFranchiseInviteActions.tsx:15` (dependency candidate) | `client/src/lib/adminFranchiseApi.ts:331` |
| fetchFranchiseNetwork | GET | /admin/franchises/${seg(franchiseId)}/network | `client/src/pages/admin/FranchiseNetworkCard.tsx:23` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:47` |
| fetchOwnerChoices | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/ownerBits.tsx:75` (dependency candidate) | `client/src/lib/adminOwnershipApi.ts:133` |
| activateFranchise | POST | wrapper; trace body | `client/src/pages/admin/FranchiseActivationCard.tsx:34` (dependency candidate) | `client/src/lib/adminFranchiseApi.ts:352` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| Link | {listHref} | `client/src/pages/admin/AdminFranchiseDetail.tsx:88` |
| Link | {`/admin/partners/${encodeURIComponent(franchise.franchiseId)}`} | `client/src/pages/admin/AdminFranchiseDetail.tsx:163` |
| a | {`#${owed.section}`} | `client/src/pages/admin/AdminFranchiseDetail.tsx:185` |
| a | {`#${section.id}`} | `client/src/pages/admin/AdminFranchiseDetail.tsx:205` |
| Link | {`/admin/franchises?view=applications&application=${encodeURIComponent(franchise.sourceApplicationId)}`} | `client/src/pages/admin/AdminFranchiseDetail.tsx:518` |
| router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| ConsoleLink | {`/orders?${query}`} | `client/src/pages/admin/FranchiseNetworkCard.tsx:43` |
| ConsoleLink | {`/statistics?${query}`} | `client/src/pages/admin/FranchiseNetworkCard.tsx:46` |
| ConsoleLink | {`/${encodeURIComponent(sn)}?tab=owner`} | `client/src/pages/admin/FranchiseNetworkCard.tsx:130` |
| consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| Link | {`/admin/partners/${encodeURIComponent(partnerId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:49` |
| Link | {`/admin/franchises/${encodeURIComponent(franchiseId)}`} | `client/src/pages/admin/machines/ownerBits.tsx:58` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): [admin-franchises](admin-franchises.md), [admin](admin.md), [admin-partners-partner-id](admin-partners-partner-id.md), [admin-partners-partner-id-view-portal](admin-partners-partner-id-view-portal.md), [admin-partners](admin-partners.md).

### Permission and role checks

| Expression | Evidence |
| --- | --- |

### Read dependencies

- `client/src/pages/admin/AdminFranchiseDetail.tsx`
- `client/src/pages/admin/useAdminGuard.ts`
- `client/src/pages/admin/AdminShell.tsx`
- `client/src/pages/admin/adminFormat.ts`
- `client/src/pages/admin/machines/consoleHost.ts`
- `client/src/pages/admin/machines/viewer.tsx`
- `client/src/pages/admin/machines/consolePaths.ts`
- `client/src/pages/admin/AdminUi.tsx`
- `client/src/pages/admin/AdminFranchiseActions.tsx`
- `client/src/pages/admin/adminFields.tsx`
- `client/src/pages/admin/adminFranchiseFormat.ts`
- `client/src/pages/admin/pageState.ts`
- `client/src/pages/admin/AdminFranchiseTermsEditor.tsx`
- `client/src/pages/admin/AdminFranchiseInviteActions.tsx`
- `client/src/pages/admin/InviteActions.tsx`
- `client/src/pages/admin/FranchiseNetworkCard.tsx`
- `client/src/pages/admin/machines/ConsoleLink.tsx`
- `client/src/pages/admin/machines/MachinesUi.tsx`
- `client/src/pages/admin/machines/ownerBits.tsx`
- `client/src/pages/admin/machines/ownerRules.ts`
- `client/src/pages/admin/machines/WarningPanel.tsx`
- `client/src/pages/admin/FranchiseActivationCard.tsx`
<!-- /dashboard-workflow-audit:generated -->
