# Ingredients

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `materials`; admin /admin/materials, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): {isAdmin ? "The canisters of each model. Recipes and stock slots are made from these." : undefined}. Page source: `client/src/pages/admin/AdminMachineMaterials.tsx`. Permission: "materials.view". Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| MachinesHeader | Ingredients | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:216` |
| Button | Add ingredient | button-add-material | onClick={() => { setNotice(null); setEditing({ material: null }); }} | !noModels && canAdd; disabled={!modelId} | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:221` |
| ProblemPanel | not explicit | materials-error | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:238` |
| SuccessPanel | not explicit | materials-notice | none | notice | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:241` |
| p | There are no machine models yet. A model is added when its first machine is set up, and its ingredients can be edited here after that. | materials-no-models | none | noModels (true branch) | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:246` |
| SelectFilter | Model | filter-model | onChange={(id) => { setModelId(id); setSetId(null); }} | models.length > 1; noModels (false branch) | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:253` |
| SelectFilter | Ingredient set | filter-set | onChange={setSetId} | setsKnown; noModels (false branch) | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:265` |
| Button | New set | button-new-set | onClick={() => setSetDialog({ renaming: null })} | setsKnown && canEditSets; noModels (false branch) | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:275` |
| Button | Rename | button-rename-set | onClick={() => setSetDialog({ renaming: activeSet })} | activeSet; setsKnown && canEditSets; noModels (false branch) | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:288` |
| Button | Delete | button-delete-set | onClick={() => setDeleting(activeSet)} | activeSet; setsKnown && canEditSets; noModels (false branch) | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:291` |
| DataTable | not explicit | materials-table | none | noModels (false branch) | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:307` |
| Head | not explicit | none | none | noModels (false branch) | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:308` |
| Col | Position | none | none | noModels (false branch) | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:309` |
| Col | Name | none | none | noModels (false branch) | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:310` |
| Col | Type | none | none | noModels (false branch) | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:311` |
| Col | Capacity | none | none | noModels (false branch) | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:312` |
| Col | Warning | none | none | noModels (false branch) | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:313` |
| Col | Calibration (g/unit) | none | none | calibrated; noModels (false branch) | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:314` |
| Col | Enabled | none | none | noModels (false branch) | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:315` |
| Col | Updated | none | none | noModels (false branch) | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:316` |
| Col | not explicit | none | none | noModels (false branch) | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:317` |
| tr | not explicit | {`row-material-${m.materialId}`} | none | rows.length === 0 (false branch); noModels (false branch) | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:326` |
| Cell | not explicit | {`rate-${m.materialId}`} | none | calibrated; rows.length === 0 (false branch); noModels (false branch) | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:339` |
| span | not explicit | {`enabled-${m.materialId}`} | none | rows.length === 0 (false branch); noModels (false branch) | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:344` |
| button | Edit | {`edit-material-${m.materialId}`} | onClick={() => { setNotice(null); setEditing({ material: m }); }} | canEditRows; rows.length === 0 (false branch); noModels (false branch) | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:354` |
| MaterialDialog | not explicit | none | onClose={() => setEditing(null)}; onSaved={async (name, machines) => { setEditing(null); setNotice(savedNotice(name, machines)); await load(); }} | editing && modelId | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:382` |
| MaterialSetDialog | not explicit | none | onClose={() => setSetDialog(null)}; onSaved={(saved, created) => { setSetDialog(null); setNotice(created ? `${saved.name} created. Assign it to a partner from the partner's page.` : `Renamed to ${saved.name}.`); if (created) setSetId(saved.setId); else void load(); }} | setDialog && modelId | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:398` |
| ConfirmDialog | {`Delete ${deleting?.name ?? "this set"}?`} | delete-set-confirm | onConfirm={() => void removeSet()}; onClose={() => setDeleting(null)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:412` |
| span | powder not calibrated. | set-uncalibrated | none | shown.uncalibrated > 0 (true branch) | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:432` |
| p | machine , recipe . | set-use | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:439` |
| MachineDialog | {material ? `Edit ${material.name}` : "Add ingredient"} | material-dialog | onClose={onClose} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:529` |
| Button | Cancel | none | onClick={onClose} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:536` |
| Button | not explicit | button-save-material | onClick={save} | disabled={saving} | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:539` |
| ProblemPanel | not explicit | material-error | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:545` |
| p | Slot to slot . | position-warning | none | confirmMove | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:547` |
| FormRow | Name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:552` |
| TextInput | not explicit | none | onChange={set("name")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:553` |
| FormRow | Position | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:555` |
| TextInput | not explicit | none | onChange={set("position")} | disabled={inSet !== null} | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:556` |
| FormRow | Type | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:558` |
| NativeSelect | not explicit | none | onChange={set("rawType")} | disabled={material !== null} | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:559` |
| FormRow | Unit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:567` |
| NativeSelect | not explicit | none | onChange={set("unit")} | disabled={inSet !== null} | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:568` |
| FormRow | {`Capacity (${litreInput ? "L" : values.unit})`} | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:570` |
| TextInput | not explicit | none | onChange={set("capacity")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:582` |
| FormRow | {litreInput ? "Warning (L)" : "Warning"} | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:584` |
| TextInput | not explicit | none | onChange={set("warnCapacity")} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:585` |
| CalibrationTests | not explicit | none | onChange={(tests) => { setConfirmMove(false); setValues((v) => ({ ...v, tests })); }} | calibrated && needsConstant(values.rawType) | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:589` |
| Switch | not explicit | input-enabled | onCheckedChange={(checked) => setValues((v) => ({ ...v, enabled: checked }))} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineMaterials.tsx:600` |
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
| p | not explicit | {`error-${htmlFor}`} | none | error | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:31` |
| Input | {ariaLabel} | {`input-${id}`} | onChange={(event) => onChange(event.target.value)}; onPaste={onPaste} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:67` |
| select | not explicit | {`input-${id}`} | onChange={(event) => onChange(event.target.value)} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:101` |
| button | {label} | {testId} | onClick={onClick} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/formBits.tsx:143` |
| section | not explicit | calibration-tests | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/CalibrationTest.tsx:43` |
| TextInput | {`Test ${i + 1}, units sent`} | none | onChange={set(i, "units")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/CalibrationTest.tsx:60` |
| TextInput | {`Test ${i + 1}, grams weighed`} | none | onChange={set(i, "grams")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/CalibrationTest.tsx:61` |
| Button | Add a test | button-add-test | onClick={() => onChange([...rows, { units: "", grams: "" }])} | rows.length < CALIBRATION_MAX_TESTS | dependency candidate | `client/src/pages/admin/machines/CalibrationTest.tsx:68` |
| p | Calibration: g per unit | calibration-result | none | result (true branch) | dependency candidate | `client/src/pages/admin/machines/CalibrationTest.tsx:82` |
| p | The tests differ by %. Test is furthest from the rest; weigh it again. | calibration-spread | none | result.spreadPct > CALIBRATION_SPREAD_WARN_PCT; result (true branch) | dependency candidate | `client/src/pages/admin/machines/CalibrationTest.tsx:86` |
| p | Enter units and grams for at least tests to see the calibration. | calibration-incomplete | none | touched (true branch); result (false branch) | dependency candidate | `client/src/pages/admin/machines/CalibrationTest.tsx:92` |
| p | Calibration: | calibration-saved | none | saved (true branch); touched (false branch); result (false branch) | dependency candidate | `client/src/pages/admin/machines/CalibrationTest.tsx:96` |
| p | not explicit | error-calibration | none | error | dependency candidate | `client/src/pages/admin/machines/CalibrationTest.tsx:105` |
| MachineDialog | {renaming ? `Rename ${renaming.name}` : "New ingredient set"} | material-set-dialog | onClose={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MaterialSetDialog.tsx:58` |
| Button | Cancel | none | onClick={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MaterialSetDialog.tsx:70` |
| Button | not explicit | button-save-set | onClick={save} | disabled={saving} | dependency candidate | `client/src/pages/admin/machines/MaterialSetDialog.tsx:73` |
| ProblemPanel | not explicit | material-set-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MaterialSetDialog.tsx:79` |
| FormRow | Name | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MaterialSetDialog.tsx:80` |
| TextInput | not explicit | none | onChange={setName} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/MaterialSetDialog.tsx:81` |
| FormRow | Start from | none | none | !renaming | dependency candidate | `client/src/pages/admin/machines/MaterialSetDialog.tsx:84` |
| NativeSelect | not explicit | none | onChange={setCopyFrom} | !renaming | dependency candidate | `client/src/pages/admin/machines/MaterialSetDialog.tsx:85` |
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

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| createMaterial | POST | /models/${seg(modelId)}/materials | `client/src/pages/admin/AdminMachineMaterials.tsx:517` | `client/src/lib/adminMachineApi.ts:189` |
| deleteMaterialSet | DELETE | /material-sets/${seg(setId)} | `client/src/pages/admin/AdminMachineMaterials.tsx:202` | `client/src/lib/adminMachineApi.ts:211` |
| fetchMaterials | GET | /models/${seg(modelId)}/materials | `client/src/pages/admin/AdminMachineMaterials.tsx:177` | `client/src/lib/adminMachineApi.ts:186` |
| fetchMaterialSets | GET | /models/${seg(modelId)}/material-sets | `client/src/pages/admin/AdminMachineMaterials.tsx:172` | `client/src/lib/adminMachineApi.ts:203` |
| fetchModels | GET | /models | `client/src/pages/admin/AdminMachineMaterials.tsx:157` | `client/src/lib/adminMachineApi.ts:184` |
| fetchSetMaterials | GET | /material-sets/${seg(setId)}/materials | `client/src/pages/admin/AdminMachineMaterials.tsx:177` | `client/src/lib/adminMachineApi.ts:216` |
| updateMaterial | PATCH | /models/${seg(modelId)}/materials/${seg(materialId)} | `client/src/pages/admin/AdminMachineMaterials.tsx:516` | `client/src/lib/adminMachineApi.ts:192` |
| updateSetMaterial | PATCH | /material-sets/${seg(setId)}/materials/${seg(materialId)} | `client/src/pages/admin/AdminMachineMaterials.tsx:514` | `client/src/lib/adminMachineApi.ts:218` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |
| createMaterialSet | POST | /models/${seg(modelId)}/material-sets | `client/src/pages/admin/machines/MaterialSetDialog.tsx:47` (dependency candidate) | `client/src/lib/adminMachineApi.ts:205` |
| renameMaterialSet | PATCH | /material-sets/${seg(setId)} | `client/src/pages/admin/machines/MaterialSetDialog.tsx:46` (dependency candidate) | `client/src/lib/adminMachineApi.ts:208` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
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
| isAdmin = session.role === "admin" | `client/src/pages/admin/AdminMachineMaterials.tsx:154` |
| session.role === "admin" | `client/src/pages/admin/AdminMachineMaterials.tsx:154` |
| canEditSets = session.can.has("materialSets.edit") | `client/src/pages/admin/AdminMachineMaterials.tsx:195` |
| session.can.has("materialSets.edit") | `client/src/pages/admin/AdminMachineMaterials.tsx:195` |
| canEditRows = session.can.has("materials.edit") && (isAdmin \|\| activeSet !== null) | `client/src/pages/admin/AdminMachineMaterials.tsx:196` |
| session.can.has("materials.edit") | `client/src/pages/admin/AdminMachineMaterials.tsx:196` |

### Read dependencies

- `client/src/pages/admin/AdminMachineMaterials.tsx`
- `client/src/pages/admin/AdminShell.tsx`
- `client/src/pages/admin/adminFormat.ts`
- `client/src/pages/admin/machines/consoleHost.ts`
- `client/src/pages/admin/machines/viewer.tsx`
- `client/src/pages/admin/useAdminGuard.ts`
- `client/src/pages/admin/machines/consolePaths.ts`
- `client/src/pages/admin/machines/MachinesShell.tsx`
- `client/src/pages/admin/machines/ConsoleLink.tsx`
- `client/src/pages/admin/ShellTopBar.tsx`
- `client/src/pages/admin/machines/newFeedbackCount.ts`
- `client/src/pages/admin/AdminUi.tsx`
- `client/src/pages/admin/machines/formBits.tsx`
- `client/src/pages/admin/machines/calibration.ts`
- `client/src/pages/admin/machines/CalibrationTest.tsx`
- `client/src/pages/admin/machines/MaterialSetDialog.tsx`
- `client/src/pages/admin/machines/MachinesUi.tsx`
<!-- /dashboard-workflow-audit:generated -->
