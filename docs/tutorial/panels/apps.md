# App updates

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `apps`; admin /admin/apps, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): Send a new version of the machine app to your machines. Upload it, send it to a few machines first, then approve it.. Page source: `client/src/pages/admin/AdminMachineApps.tsx`. Permission: "apps.view". Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| span | not explicit | app-name | none | name (true branch) | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:57` |
| section | not explicit | {testId} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:62` |
| h2 | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:63` |
| MachinesHeader | App updates | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:183` |
| Button | New release | button-new-release | onClick={() => setCreating(true)} | canEdit | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:188` |
| ProblemPanel | not explicit | apps-error | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:196` |
| SuccessPanel | not explicit | apps-notice | none | notice | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:199` |
| Section | Versions | apps-releases | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:203` |
| DataTable | not explicit | releases-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:208` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:209` |
| Col | Version | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:210` |
| Col | Size | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:211` |
| Col | Uploaded | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:212` |
| Col | Signature | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:213` |
| Col | Running it | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:214` |
| Col | Offered | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:215` |
| Col | Downloading | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:216` |
| Col | Waiting to install | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:217` |
| Col | Failed | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:218` |
| Col | Operate | none | none | canEdit | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:219` |
| tr | not explicit | {`row-release-${release.versionCode}`} | none | releases.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:226` |
| span | {`Signed by ${release.signedBy}`} | none | none | release.signedBy (true branch); releases.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:238` |
| button | Send to machines | {`offer-release-${release.versionCode}`} | onClick={() => setOffering(release)} | canEdit; releases.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:255` |
| button | App name | {`rename-release-${release.versionCode}`} | onClick={() => setRenaming(release)} | canEdit; releases.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:263` |
| button | Delete | {`delete-release-${release.versionCode}`} | onClick={() => setDeleting(release)} | canEdit; releases.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:271` |
| Section | Waiting for approval | apps-pending | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:289` |
| DataTable | not explicit | pending-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:294` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:295` |
| Col | Release | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:296` |
| Col | Machines | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:297` |
| Col | Note | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:298` |
| Col | Requested | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:299` |
| Col | Operate | none | none | (canApprove \|\| canEdit) | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:300` |
| tr | not explicit | {`row-pending-${offer.id}`} | none | pending.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:308` |
| Button | Approve and send | {`approve-${offer.id}`} | onClick={() => decide("approve", offer)} | canApprove; pending.length === 0 (false branch); disabled={busy === offer.id} | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:322` |
| button | Reject | {`reject-${offer.id}`} | onClick={() => setConfirming({ kind: "reject", offer })} | canEdit; pending.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:334` |
| Section | Being sent now | apps-active | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:353` |
| DataTable | not explicit | active-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:354` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:355` |
| Col | Release | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:356` |
| Col | Machines | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:357` |
| Col | Running it | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:358` |
| Col | Downloading | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:359` |
| Col | Waiting to install | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:360` |
| Col | Failed | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:361` |
| Col | Operate | none | none | canEdit | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:362` |
| tr | not explicit | {`row-active-${offer.id}`} | none | active.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:369` |
| button | Stop sending | {`stop-${offer.id}`} | onClick={() => setConfirming({ kind: "stop", offer })} | canEdit; active.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:378` |
| Section | Machines | apps-fleet | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:395` |
| DataTable | not explicit | fleet-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:400` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:401` |
| Col | Machine | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:402` |
| Col | App version | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:403` |
| Col | Offered version | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:404` |
| Col | Update status | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:405` |
| Col | Last seen | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:406` |
| Col | Vendor apps | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:407` |
| Section | History | apps-audit | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:419` |
| DataTable | not explicit | audit-table | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:420` |
| Head | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:421` |
| Col | When | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:422` |
| Col | Who | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:423` |
| Col | What | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:424` |
| Col | Version | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:425` |
| Col | Machines | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:426` |
| Col | Note | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:427` |
| tr | not explicit | row-audit | none | audit.length === 0 (false branch) | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:434` |
| LoadMore | not explicit | none | onClick={more} | cursor | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:446` |
| ReleaseDialog | not explicit | none | onClose={() => setCreating(false)}; onCreated={() => { setNotice(null); void load(); }} | creating | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:450` |
| ConfirmDialog | {`Delete ${deleting ? appVersionLabel(deleting.versionName, deleting.versionCode) : ""}?`} | delete-confirm | onConfirm={() => void removeRelease()}; onClose={() => setDeleting(null)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:458` |
| AppNameDialog | not explicit | none | onClose={() => setRenaming(null)}; onSaved={(release) => { setNotice(`App name for ${appVersionLabel(release.versionName, release.versionCode)} saved.`); setRenaming(null); void load(); }} | renaming | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:470` |
| OfferDialog | not explicit | none | onClose={() => setOffering(null)}; onRequested={() => { setNotice(`Request to send ${appVersionLabel(offering.versionName, offering.versionCode)} saved. It goes out once it is approved.`); setOffering(null); void load(); }} | offering | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:481` |
| ConfirmDialog | {confirming?.kind === "stop" ? "Stop sending this version?" : "Reject this request?"} | apps-confirm | onConfirm={() => confirming && decide(confirming.kind, confirming.offer)}; onClose={() => setConfirming(null)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:492` |
| tr | not explicit | {`row-fleet-${row.sn}`} | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineApps.tsx:513` |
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
| Button | Cancel | none | onClick={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/OfferDialog.tsx:69` |
| Button | not explicit | button-request-offer | onClick={request} | disabled={saving} | dependency candidate | `client/src/pages/admin/machines/OfferDialog.tsx:72` |
| ProblemPanel | not explicit | offer-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/OfferDialog.tsx:78` |
| Input | Search machines | offer-search | onChange={(event) => setSearch(event.target.value)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/OfferDialog.tsx:79` |
| div | not explicit | offer-machines | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/OfferDialog.tsx:87` |
| p | not explicit | offer-no-machines | none | shown.length === 0 (true branch) | dependency candidate | `client/src/pages/admin/machines/OfferDialog.tsx:89` |
| input | not explicit | {`offer-pick-${row.sn}`} | onChange={() => toggle(row.sn)} | shown.length === 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/OfferDialog.tsx:97` |
| div | not explicit | offer-silent | none | silent.length > 0 | dependency candidate | `client/src/pages/admin/machines/OfferDialog.tsx:115` |
| p | not explicit | offer-silent-list | none | silent.length > 0 | dependency candidate | `client/src/pages/admin/machines/OfferDialog.tsx:119` |
| Input | not explicit | offer-note | onChange={(event) => setNote(event.target.value)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/OfferDialog.tsx:129` |
| p | not explicit | offer-check-error | none | checkError | dependency candidate | `client/src/pages/admin/machines/OfferDialog.tsx:138` |
| p | not explicit | offer-summary | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/OfferDialog.tsx:142` |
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

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| deleteRelease | DELETE | /apps/releases/${versionCode} | `client/src/pages/admin/AdminMachineApps.tsx:172` | `client/src/lib/appsApi.ts:23` |
| fetchAudit | GET | /apps/audit${queryString({ cursor })} | `client/src/pages/admin/AdminMachineApps.tsx:121` | `client/src/lib/appsApi.ts:37` |
| fetchOffers | GET | /apps/offers${queryString({ state })} | `client/src/pages/admin/AdminMachineApps.tsx:118` | `client/src/lib/appsApi.ts:26` |
| fetchReleases | GET | /apps/releases | `client/src/pages/admin/AdminMachineApps.tsx:117` | `client/src/lib/appsApi.ts:16` |
| fetchAllMachines | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/AdminMachineApps.tsx:120` | `client/src/lib/adminMachineApi.ts:133` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |
| requestOffer | POST | /apps/offers | `client/src/pages/admin/machines/OfferDialog.tsx:50` (dependency candidate) | `client/src/lib/appsApi.ts:29` |
| renameRelease | PATCH | /apps/releases/${versionCode} | `client/src/pages/admin/machines/AppNameDialog.tsx:25` (dependency candidate) | `client/src/lib/appsApi.ts:20` |
| createRelease | POST | /apps/releases | `client/src/pages/admin/machines/ReleaseDialog.tsx:44` (dependency candidate) | `client/src/lib/appsApi.ts:18` |
| uploadApk | POST, POST | /uploads; /uploads/${seg(started.data.uploadId)}/complete | `client/src/pages/admin/machines/ReleaseDialog.tsx:32` (dependency candidate) | `client/src/lib/appsApi.ts:59` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| ConsoleLink | {`/${encodeURIComponent(row.sn)}`} | `client/src/pages/admin/AdminMachineApps.tsx:515` |
| router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
| ConsoleLink | {back.href} | `client/src/pages/admin/machines/MachinesUi.tsx:29` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): none resolved; inspect expressions above.

### Permission and role checks

| Expression | Evidence |
| --- | --- |
| canEdit = session.can.has("apps.edit") | `client/src/pages/admin/AdminMachineApps.tsx:94` |
| session.can.has("apps.edit") | `client/src/pages/admin/AdminMachineApps.tsx:94` |
| canApprove = session.can.has("apps.approve.edit") | `client/src/pages/admin/AdminMachineApps.tsx:95` |
| session.can.has("apps.approve.edit") | `client/src/pages/admin/AdminMachineApps.tsx:95` |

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
- `client/src/pages/admin/machines/AppNameDialog.tsx`
- `client/src/pages/admin/machines/ReleaseDialog.tsx`
<!-- /dashboard-workflow-audit:generated -->
