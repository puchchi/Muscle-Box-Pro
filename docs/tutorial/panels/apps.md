# App updates

## Reviewed purpose and behaviour

"App updates": upload app versions and offer them to machines. Admin `/admin/apps`; append `/apps` to the other console bases in [roles](../roles.md). Page gate `apps.view`; `apps.edit` for changes, `apps.approve.edit` for approval (`client/src/pages/admin/AdminMachineApps.tsx:95-96`).

| Section | Test IDs | Actions |
| --- | --- | --- |
| Versions | `apps-releases`, `releases-table`, `row-release-<code>` | `offer-release-` "Send to machines", `rename-release-` "App name", `delete-release-` "Delete" |
| Waiting for approval | `apps-pending`, `row-pending-<id>` | `approve-<id>` "Approve and send"; `reject-<id>` "Reject" (approve or edit permission) |
| Being sent now | `apps-active`, `row-active-<id>` | `stop-<id>` "Stop sending" |
| Machines | `apps-fleet`, `row-fleet-<sn>` | Status per machine |
| History | `apps-audit`, `row-audit` | Load more; serials are plain text |

Header: `button-new-release` "New release". Approve, reject and stop each confirm in `apps-confirm` (`apps-confirm-confirm`): "Approve and send this update?", "Reject this request?", "Stop sending this version?". Delete confirms in `delete-confirm`. `apps-notice`; `apps-error` with retry. App name: `app-name-dialog`, `input-app-name`, `button-save-app-name`, `app-name-error`.

**New release** (`machines/ReleaseDialog.tsx`): `release-dialog`; choose an `.apk` (`input-apk`), `release-uploading` then `release-uploaded`; `button-create-release` "Add this version"; `release-found`; `button-release-done` "Done"; refusals in `release-refusal`.

**Send** (`machines/OfferDialog.tsx`): `offer-dialog` "Send X to machines"; `offer-search`, `offer-machines`, `offer-pick-<sn>`, `offer-silent` (`offer-silent-list`), `offer-note`, `offer-summary`; errors `offer-check-error`, `offer-error`; `button-request-offer` "Ask for approval". The dialog asks before discarding changes on Esc/outside/X. Dialog copy: "Start with up to 3 machines. Once one has run this version for 10 minutes without a sale, send up to <max> at a time." (`machines/OfferDialog.tsx:126`).

API: `fetchReleases`, `fetchOffers`, `fetchAllMachines`, `fetchAudit`, `uploadApk`, `createRelease`, `requestOffer`, `approveOffer`, `rejectOffer`, `stopOffer`, `deleteRelease`, `renameRelease`.

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `apps`; admin /admin/apps, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): Send a new version of the machine app to your machines. Upload it, send it to a few machines first, then approve it.. Page source: `client/src/pages/admin/AdminMachineApps.tsx`. Permission: "apps.view". Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| span | not explicit | app-name | none | name (true branch) | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:58` |
| section | not explicit | {testId} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:63` |
| h2 | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:64` |
| MachinesHeader | App updates | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:184` |
| Button | New release | button-new-release | onClick={() => setCreating(true)} | canEdit | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:189` |
| ProblemPanel | not explicit | apps-error | onRetry={() => void load()} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:197` |
| SuccessPanel | not explicit | apps-notice | none | notice | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:200` |
| Section | Versions | apps-releases | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:204` |
| DataTable | not explicit | releases-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:209` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:210` |
| Col | Version | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:211` |
| Col | Size | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:212` |
| Col | Uploaded | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:213` |
| Col | Signature | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:214` |
| Col | Running it | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:215` |
| Col | Offered | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:216` |
| Col | Downloading | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:217` |
| Col | Waiting to install | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:218` |
| Col | Failed | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:219` |
| Col | Operate | none | none | canEdit | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:220` |
| tr | not explicit | {`row-release-${release.versionCode}`} | none | releases.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:227` |
| span | {`Signed by ${release.signedBy}`} | none | none | release.signedBy (true branch); releases.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:239` |
| button | Send to machines | {`offer-release-${release.versionCode}`} | onClick={() => setOffering(release)} | canEdit; releases.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:256` |
| button | App name | {`rename-release-${release.versionCode}`} | onClick={() => setRenaming(release)} | canEdit; releases.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:264` |
| button | Delete | {`delete-release-${release.versionCode}`} | onClick={() => setDeleting(release)} | canEdit; releases.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:272` |
| Section | Waiting for approval | apps-pending | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:290` |
| DataTable | not explicit | pending-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:295` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:296` |
| Col | Release | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:297` |
| Col | Machines | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:298` |
| Col | Note | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:299` |
| Col | Requested | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:300` |
| Col | Operate | none | none | (canApprove \|\| canEdit) | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:301` |
| tr | not explicit | {`row-pending-${offer.id}`} | none | pending.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:309` |
| Button | Approve and send | {`approve-${offer.id}`} | onClick={() => setConfirming({ kind: "approve", offer })} | canApprove; pending.length === 0 (false branch); disabled={busy === offer.id} | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:325` |
| button | Reject | {`reject-${offer.id}`} | onClick={() => setConfirming({ kind: "reject", offer })} | (canApprove \|\| canEdit); pending.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:337` |
| Section | Being sent now | apps-active | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:356` |
| DataTable | not explicit | active-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:357` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:358` |
| Col | Release | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:359` |
| Col | Machines | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:360` |
| Col | Running it | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:361` |
| Col | Downloading | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:362` |
| Col | Waiting to install | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:363` |
| Col | Failed | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:364` |
| Col | Operate | none | none | canEdit | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:365` |
| tr | not explicit | {`row-active-${offer.id}`} | none | active.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:372` |
| button | Stop sending | {`stop-${offer.id}`} | onClick={() => setConfirming({ kind: "stop", offer })} | canEdit; active.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:383` |
| Section | Machines | apps-fleet | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:400` |
| DataTable | not explicit | fleet-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:405` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:406` |
| Col | Machine | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:407` |
| Col | App version | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:408` |
| Col | Offered version | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:409` |
| Col | Update status | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:410` |
| Col | Last seen | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:411` |
| Col | Vendor apps | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:412` |
| Section | History | apps-audit | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:424` |
| DataTable | not explicit | audit-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:425` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:426` |
| Col | When | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:427` |
| Col | Who | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:428` |
| Col | What | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:429` |
| Col | Version | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:430` |
| Col | Machines | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:431` |
| Col | Note | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:432` |
| tr | not explicit | row-audit | none | audit.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:439` |
| LoadMore | not explicit | none | onClick={more} | cursor | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:451` |
| ReleaseDialog | not explicit | none | onClose={() => setCreating(false)}; onCreated={() => { setNotice(null); void load(); }} | creating | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:455` |
| ConfirmDialog | {`Delete ${deleting ? appVersionLabel(deleting.versionName, deleting.versionCode) : ""}?`} | delete-confirm | onConfirm={() => void removeRelease()}; onClose={() => setDeleting(null)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:463` |
| AppNameDialog | not explicit | none | onClose={() => setRenaming(null)}; onSaved={(release) => { setNotice(`App name for ${appVersionLabel(release.versionName, release.versionCode)} saved.`); setRenaming(null); void load(); }} | renaming | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:475` |
| OfferDialog | not explicit | none | onClose={() => setOffering(null)}; onRequested={() => { setNotice(`Request to send ${appVersionLabel(offering.versionName, offering.versionCode)} saved. It goes out once it is approved.`); setOffering(null); void load(); }} | offering | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:486` |
| ConfirmDialog | { confirming?.kind === "approve" ? "Approve and send this update?" : confirming?.kind === "stop" ? "Stop sending this version?" : "Reject this request?" } | apps-confirm | onConfirm={() => confirming && decide(confirming.kind, confirming.offer)}; onClose={() => setConfirming(null)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:497` |
| tr | not explicit | {`row-fleet-${row.sn}`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:532` |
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
| MachineDialog | {`Send ${versionLabel} to machines`} | offer-dialog | onClose={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/OfferDialog.tsx:60` |
| Button | not explicit | button-request-offer | onClick={request} | disabled={saving} | dependency candidate | `client/src/pages/admin/machines/OfferDialog.tsx:71` |
| ProblemPanel | not explicit | offer-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/OfferDialog.tsx:77` |
| Input | Search machines | offer-search | onChange={(event) => setSearch(event.target.value)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/OfferDialog.tsx:78` |
| div | not explicit | offer-machines | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/OfferDialog.tsx:86` |
| p | not explicit | offer-no-machines | none | shown.length === 0 (true branch) | dependency candidate | `client/src/pages/admin/machines/OfferDialog.tsx:88` |
| input | not explicit | {`offer-pick-${row.sn}`} | onChange={() => toggle(row.sn)} | shown.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/OfferDialog.tsx:96` |
| div | not explicit | offer-silent | none | silent.length > 0 | dependency candidate | `client/src/pages/admin/machines/OfferDialog.tsx:114` |
| p | not explicit | offer-silent-list | none | silent.length > 0 | dependency candidate | `client/src/pages/admin/machines/OfferDialog.tsx:118` |
| Input | not explicit | offer-note | onChange={(event) => setNote(event.target.value)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/OfferDialog.tsx:128` |
| p | not explicit | offer-check-error | none | checkError | dependency candidate | `client/src/pages/admin/machines/OfferDialog.tsx:137` |
| p | not explicit | offer-summary | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/OfferDialog.tsx:141` |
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
| MachineDialog | App name | app-name-dialog | onClose={() => !saving && onClose()} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/AppNameDialog.tsx:35` |
| Button | Cancel | none | onClick={onClose} | disabled={saving} | dependency candidate | `client/src/pages/admin/machines/AppNameDialog.tsx:43` |
| Button | not explicit | button-save-app-name | onClick={save} | disabled={saving} | dependency candidate | `client/src/pages/admin/machines/AppNameDialog.tsx:46` |
| ProblemPanel | not explicit | app-name-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/AppNameDialog.tsx:52` |
| Input | App name | input-app-name | onChange={(event) => setName(event.target.value)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/AppNameDialog.tsx:53` |
| MachineDialog | New release | release-dialog | onClose={() => !busy && onClose()} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ReleaseDialog.tsx:57` |
| Button | Done | button-release-done | onClick={onClose} | step.name === "created" (true branch) | dependency candidate | `client/src/pages/admin/machines/ReleaseDialog.tsx:65` |
| Button | Cancel | none | onClick={onClose} | step.name === "created" (false branch); disabled={busy} | dependency candidate | `client/src/pages/admin/machines/ReleaseDialog.tsx:70` |
| Button | not explicit | button-create-release | onClick={() => step.name === "uploaded" && create(step.fileName, step.uploadId)} | step.name === "created" (false branch); disabled={step.name !== "uploaded"} | dependency candidate | `client/src/pages/admin/machines/ReleaseDialog.tsx:73` |
| p | not explicit | release-refusal | none | refusal | dependency candidate | `client/src/pages/admin/machines/ReleaseDialog.tsx:87` |
| input | not explicit | input-apk | onChange={(event) => void pick(event.target.files?.[0])} | (step.name === "pick" \|\| step.name === "uploaded") | dependency candidate | `client/src/pages/admin/machines/ReleaseDialog.tsx:94` |
| p | uploaded. Press Add this version to check it. | release-uploaded | none | step.name === "uploaded"; (step.name === "pick" \|\| step.name === "uploaded") | dependency candidate | `client/src/pages/admin/machines/ReleaseDialog.tsx:103` |
| div | not explicit | release-uploading | none | step.name === "uploading" | dependency candidate | `client/src/pages/admin/machines/ReleaseDialog.tsx:111` |
| div | not explicit | release-found | none | step.name === "created" | dependency candidate | `client/src/pages/admin/machines/ReleaseDialog.tsx:129` |
| Fields | not explicit | none | none | step.name === "created" | dependency candidate | `client/src/pages/admin/machines/ReleaseDialog.tsx:133` |
| Field | Version | none | none | step.name === "created" | dependency candidate | `client/src/pages/admin/machines/ReleaseDialog.tsx:134` |
| Field | App name | none | none | step.name === "created" | dependency candidate | `client/src/pages/admin/machines/ReleaseDialog.tsx:135` |
| Field | Size | none | none | step.name === "created" | dependency candidate | `client/src/pages/admin/machines/ReleaseDialog.tsx:136` |
| Field | SHA-256 | none | none | step.name === "created" | dependency candidate | `client/src/pages/admin/machines/ReleaseDialog.tsx:137` |
| Field | Signed by | none | none | step.name === "created" | dependency candidate | `client/src/pages/admin/machines/ReleaseDialog.tsx:138` |
| ConsoleLink | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/entityLinks.tsx:24` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| deleteRelease | DELETE | /apps/releases/${versionCode} | `client/src/pages/admin/AdminMachineApps.tsx:173` | `client/src/lib/appsApi.ts:23` |
| fetchAudit | GET | /apps/audit${queryString({ cursor })} | `client/src/pages/admin/AdminMachineApps.tsx:122` | `client/src/lib/appsApi.ts:37` |
| fetchOffers | GET | /apps/offers${queryString({ state })} | `client/src/pages/admin/AdminMachineApps.tsx:119` | `client/src/lib/appsApi.ts:26` |
| fetchReleases | GET | /apps/releases | `client/src/pages/admin/AdminMachineApps.tsx:118` | `client/src/lib/appsApi.ts:16` |
| fetchAllMachines | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/AdminMachineApps.tsx:121` | `client/src/lib/adminMachineApi.ts:133` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |
| requestOffer | POST | /apps/offers | `client/src/pages/admin/machines/OfferDialog.tsx:50` (dependency candidate) | `client/src/lib/appsApi.ts:29` |
| renameRelease | PATCH | /apps/releases/${versionCode} | `client/src/pages/admin/machines/AppNameDialog.tsx:25` (dependency candidate) | `client/src/lib/appsApi.ts:20` |
| createRelease | POST | /apps/releases | `client/src/pages/admin/machines/ReleaseDialog.tsx:44` (dependency candidate) | `client/src/lib/appsApi.ts:18` |
| uploadApk | POST, POST | /uploads; /uploads/${seg(started.data.uploadId)}/complete | `client/src/pages/admin/machines/ReleaseDialog.tsx:32` (dependency candidate) | `client/src/lib/appsApi.ts:59` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| ConsoleLink | {`/${encodeURIComponent(row.sn)}`} | `client/src/pages/admin/AdminMachineApps.tsx:534` |
| router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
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
| consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| Link | {href} | `client/src/pages/admin/ShellTopBar.tsx:19` |
| Link | {accountHref} | `client/src/pages/admin/ShellTopBar.tsx:121` |
| router.push | signedInHome(role) | `client/src/pages/admin/ShellTopBar.tsx:155` |
| ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:30` |
| ConsoleLink | {href} | `client/src/pages/admin/machines/entityLinks.tsx:24` |
| GatedLink | {machinePath(sn)} | `client/src/pages/admin/machines/entityLinks.tsx:38` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): none resolved; inspect expressions above.

### Permission and role checks

| Expression | Evidence |
| --- | --- |
| canEdit = session.can.has("apps.edit") | `client/src/pages/admin/AdminMachineApps.tsx:95` |
| session.can.has("apps.edit") | `client/src/pages/admin/AdminMachineApps.tsx:95` |
| canApprove = session.can.has("apps.approve.edit") | `client/src/pages/admin/AdminMachineApps.tsx:96` |
| session.can.has("apps.approve.edit") | `client/src/pages/admin/AdminMachineApps.tsx:96` |

### Read dependencies

- `client/src/pages/admin/AdminMachineApps.tsx`
- `client/src/pages/admin/AdminShell.tsx`
- `client/src/pages/admin/adminFormat.ts`
- `client/src/pages/admin/machines/consoleHost.ts`
- `client/src/pages/admin/machines/viewer.tsx`
- `client/src/pages/admin/useAdminGuard.ts`
- `client/src/pages/admin/machines/consolePaths.ts`
- `client/src/pages/admin/AdminUi.tsx`
- `client/src/pages/admin/machines/MachinesShell.tsx`
- `client/src/pages/admin/machines/ConsoleLink.tsx`
- `client/src/pages/admin/ShellTopBar.tsx`
- `client/src/pages/admin/machines/newFeedbackCount.ts`
- `client/src/pages/admin/machines/appRules.ts`
- `client/src/pages/admin/machines/appsRules.ts`
- `client/src/pages/admin/machines/OfferDialog.tsx`
- `client/src/pages/admin/machines/MachinesUi.tsx`
- `client/src/pages/admin/pageState.ts`
- `client/src/pages/admin/machines/AppNameDialog.tsx`
- `client/src/pages/admin/machines/ReleaseDialog.tsx`
- `client/src/pages/admin/machines/entityLinks.tsx`
<!-- /dashboard-workflow-audit:generated -->
