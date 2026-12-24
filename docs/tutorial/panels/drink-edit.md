# Drink

## Reviewed behavior

Route: admin `/admin/goods/:goodsId`; other consoles append `/goods/:goodsId`. Gate `goodsLibrary.view`; editing needs `goodsLibrary.edit` (`AdminMachineGoodEdit.tsx:30`, `:55`). Leaving with unsaved changes asks "You have unsaved changes. Discard them?". There is no Delete here; delete from the [Drinks](drinks.md) list.

Evidence paths are relative to `client/src/pages/admin/`.

| Widget/action | Test ID | Behavior/condition | Evidence |
| --- | --- | --- | --- |
| Orders / Report links | `link-orders`, `link-report` | Machine orders for this drink (`orders.view`) and its sales report (`stats.view`) | `AdminMachineGoodEdit.tsx` (`ActivityLinks`) |
| Load errors | `good-load-error`, `good-models-error` | With retry | `AdminMachineGoodEdit.tsx:74` |
| Read-only view | `good-readonly`, `card-good-summary`, `card-recipe-summary`, `good-materials-error` | Without edit permission: "You can view drinks but not change them." | `AdminMachineGoodEdit.tsx:110` |
| Name and basics | `good-form`, `card-good-fields`, `#no`, `#modelId`, `#materialSetId`, `#name`, `#nameEn`, `#spec`, `#priceInr`, `#sort` | Model cannot be changed after creation; ingredient set shows only when sets exist ("Global (shared)"). Changing model resets set and recipe | `machines/GoodEditor.tsx:365` |
| Serve temperature, coming soon | `serve-temp-normal`, `serve-temp-chilled`, `serve-temp-hot`, `switch-coming-soon` | A coming soon drink may have an empty recipe | `machines/ServeTempField.tsx:4`; `machines/ComingSoonField.tsx:11` |
| Picture | `card-good-picture`, `button-upload-picture`, `error-image`; cropper `crop-dialog`, `button-crop-confirm`, `button-crop-cancel` | Square PNG/JPG, at least 420px, up to 2 MB | `machines/GoodEditor.tsx:422`; `machines/ImageCropDialog.tsx:209` |
| Extra media | `card-good-gallery`, `button-add-gallery`, `gallery-<i>-left/right/remove`, `error-gallery` | Up to 7 more pictures/videos | `machines/GoodsGallery.tsx:82` |
| Pay screen details | `card-pay-screen-details`, `button-add-nutrition`, `button-add-ingredient`, `details-preview` | Tagline, nutrition rows, ingredients | `machines/PayScreenDetails.tsx:219` |
| Recipe | `card-recipe`, `recipe-set`, `recipe-line-<i>`, `#recipe-<i>-material`, `#recipe-<i>-amount`, `#recipe-<i>-water`, `recipe-<i>-up/down/delete`, `button-add-line`, `recipe-water-hint` | Up to 20 lines; uncalibrated powder shows an error | `machines/GoodEditor.tsx:464` |
| Sets error | `good-sets-error` | Has retry and blocks saving | `machines/GoodEditor.tsx:354` |
| Save | `button-save-good`, `good-saved`, `good-save-status`, `good-error` | "Save"/"Saving…"; success says how many machines list the drink | `machines/GoodEditor.tsx:362`, `:599` |
| Stale reload | `button-reload-good` | After someone else changed the drink | `machines/GoodEditor.tsx:358` |

API: `GET /goods/:id`, `PATCH /goods/:id` with `expectedVersion`.

Related: [Drinks](drinks.md), [Ingredients](materials.md), [Machine orders](machine-orders.md), [Reports](reports.md).

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: console suffix `goods/:goodsId`; admin /admin/goods/:goodsId, partner /partner/dashboard/console, franchise /franchise/dashboard/console, operator /operator/console + suffix.

Purpose (source header): { <span className="flex flex-wrap items-center gap-2"> <ConsoleLink href="/goods" className="text-primary hover:underline"> Drinks </ConsoleLink> {good && ( <span className="text-xs"> Listed on {good.machinesListed} machine{good.machinesListed === 1 ? "" : "s"}. Last edited{" "} {formatIstStamp(good.updatedAt)} {good.updatedBy ? ` by ${good.updatedBy}` : ""}. </span> )} </span> }. Page source: `client/src/pages/admin/AdminMachineGoodEdit.tsx`. Permission: "goodsLibrary.view" AND "goodsLibrary.view". Roles: admin; partner, franchise, operator conditional on /me grants and code gates.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| MachinesHeader | {good ? good.name : "Drink"} | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoodEdit.tsx:56` |
| ProblemPanel | not explicit | good-load-error | onRetry={good ? undefined : () => void load()} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoodEdit.tsx:74` |
| ProblemPanel | not explicit | good-models-error | onRetry={() => void loadModels()} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoodEdit.tsx:75` |
| GoodEditor | not explicit | none | onReload={load}; onSubmit={async ({ modelId: _modelId, ...input }) => { const result = await updateGood(good.goodsId, input, good.version); if (result.ok) setGood(result.data.good); return result; }} | good && canEdit && models | root JSX | `client/src/pages/admin/AdminMachineGoodEdit.tsx:78` |
| div | not explicit | good-readonly | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoodEdit.tsx:110` |
| Card | Drink details | card-good-summary | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoodEdit.tsx:112` |
| Fields | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoodEdit.tsx:113` |
| Field | Picture | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoodEdit.tsx:114` |
| Field | Drink number | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoodEdit.tsx:115` |
| Field | Name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoodEdit.tsx:116` |
| Field | English name | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoodEdit.tsx:117` |
| Field | Specification | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoodEdit.tsx:118` |
| Field | Price | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoodEdit.tsx:119` |
| Field | Coming soon | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoodEdit.tsx:120` |
| ProblemPanel | not explicit | good-materials-error | onRetry={() => void loadMaterials()} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoodEdit.tsx:123` |
| Card | Recipe | card-recipe-summary | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoodEdit.tsx:128` |
| Fields | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoodEdit.tsx:129` |
| Field | {materials.find((m) => m.materialId === line.materialId)?.name ?? line.materialId} | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminMachineGoodEdit.tsx:131` |
| GatedLink | Orders | link-orders | none | showOrders | dependency candidate | `client/src/pages/admin/machines/ActivityLinks.tsx:16` |
| GatedLink | Report | link-report | none | showReport | dependency candidate | `client/src/pages/admin/machines/ActivityLinks.tsx:21` |
| ConsoleLink | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/entityLinks.tsx:24` |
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
| form | not explicit | good-form | onSubmit={submit} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:350` |
| ProblemPanel | not explicit | good-error | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:351` |
| ProblemPanel | not explicit | good-sets-error | onRetry={() => setSetsAttempt((n) => n + 1)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:352` |
| Button | Reload | button-reload-good | onClick={onReload} | stale && onReload | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:358` |
| SuccessPanel | not explicit | good-saved | none | saved | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:362` |
| Card | Drink details | card-good-fields | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:365` |
| FormRow | Drink number | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:367` |
| TextInput | not explicit | none | onChange={set("no")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:368` |
| FormRow | Model | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:370` |
| NativeSelect | not explicit | none | onChange={(value) => { set("modelId")(value); setSetId(""); setLines(linesOf(null)); }} | disabled={!creating} | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:371` |
| FormRow | Ingredient set | none | none | sets.length > 0 | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:384` |
| NativeSelect | not explicit | none | onChange={setSetId} | sets.length > 0 | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:389` |
| FormRow | Name | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:397` |
| TextInput | not explicit | none | onChange={set("name")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:398` |
| FormRow | English name | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:400` |
| TextInput | not explicit | none | onChange={set("nameEn")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:406` |
| FormRow | Specification | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:408` |
| TextInput | not explicit | none | onChange={set("spec")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:409` |
| FormRow | Price (₹) | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:411` |
| TextInput | not explicit | none | onChange={set("price")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:412` |
| FormRow | Sort order | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:414` |
| TextInput | not explicit | none | onChange={set("sort")} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:415` |
| ServeTempField | not explicit | none | onChange={setServeTemp} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:417` |
| ComingSoonField | not explicit | none | onChange={setComingSoon} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:418` |
| Card | Picture | card-good-picture | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:422` |
| input | not explicit | input-picture | onChange={(event) => { void pickPicture(event.target.files?.[0]); event.target.value = ""; }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:425` |
| Button | not explicit | button-upload-picture | onClick={() => fileInput.current?.click()} | disabled={uploading} | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:436` |
| p | not explicit | error-image | none | errors.image | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:448` |
| GoodsGallery | not explicit | none | onChange={setMedia}; onUploadingChange={setGalleryUploading} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:456` |
| PayScreenDetails | not explicit | none | onChange={setDetails} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:459` |
| Card | Recipe | card-recipe | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:461` |
| p | Ingredient set | recipe-set | none | sets.length > 0 | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:467` |
| table | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:475` |
| tr | not explicit | {`recipe-line-${i}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:505` |
| NativeSelect | not explicit | none | onChange={(materialId) => setLine(line.key, { materialId, saved: undefined })} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:512` |
| TextInput | not explicit | none | onChange={(amount) => setLine(line.key, { amount, saved: undefined })} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:524` |
| NativeSelect | not explicit | none | onChange={(waterType) => setLine(line.key, { waterType: waterType === "2" ? "2" : "1" })} | field !== "qty" | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:537` |
| IconButton | Move up | {`recipe-${i}-up`} | onClick={() => move(i, -1)} | disabled={i === 0} | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:552` |
| IconButton | Move down | {`recipe-${i}-down`} | onClick={() => move(i, 1)} | disabled={i === lines.length - 1} | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:555` |
| IconButton | Delete line | {`recipe-${i}-delete`} | onClick={() => setLines((ls) => ls.filter((l) => l.key !== line.key))} | disabled={lines.length === 1} | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:558` |
| p | Cups are added automatically. A water fault sells this drink out. | recipe-water-hint | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:575` |
| Button | Add line | button-add-line | onClick={() => setLines((ls) => [...ls, { key: nextKey++, materialId: "", amount: "", waterType: ls[0]?.waterType ?? "1" }])} | disabled={lines.length >= MAX_LINES} | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:578` |
| Button | not explicit | button-save-good | none | disabled={saving \|\| uploading \|\| galleryUploading \|\| setsProblem !== null} | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:599` |
| p | not explicit | good-save-status | none | (saved \|\| problem \|\| setsProblem) | dependency candidate | `client/src/pages/admin/machines/GoodEditor.tsx:603` |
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
| button | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PayScreenDetails.tsx:159` |
| button | {label} | {testId} | onClick={onClick} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PayScreenDetails.tsx:171` |
| Card | Pay screen details | card-pay-screen-details | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PayScreenDetails.tsx:216` |
| FormRow | Tagline | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PayScreenDetails.tsx:223` |
| TextInput | not explicit | none | onChange={(tagline) => onChange((d) => ({ ...d, tagline }))} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PayScreenDetails.tsx:229` |
| section | not explicit | nutrition-editor | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PayScreenDetails.tsx:238` |
| li | not explicit | {`nutrition-row-${i}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PayScreenDetails.tsx:244` |
| TextInput | {`Nutrition row ${i + 1} name`} | none | onChange={(name) => setNutrition((rows) => rows.map((r) => (r.key === row.key ? { ...r, name } : r)))} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PayScreenDetails.tsx:252` |
| TextInput | {`${row.name \|\| `Nutrition row ${i + 1}`} value`} | none | onChange={(value) => setNutrition((rows) => rows.map((r) => (r.key === row.key ? { ...r, value } : r)))} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PayScreenDetails.tsx:263` |
| DeleteButton | {`Delete ${row.name \|\| `row ${i + 1}`}`} | {`nutrition-${i}-delete`} | onClick={() => setNutrition((rows) => rows.filter((r) => r.key !== row.key))} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PayScreenDetails.tsx:273` |
| Button | Add row | button-add-nutrition | onClick={() => setNutrition((rows) => [...rows, { key: nextKey++, name: "", value: "" }])} | disabled={draft.nutrition.length >= DETAIL_LIMITS.nutritionRows} | dependency candidate | `client/src/pages/admin/machines/PayScreenDetails.tsx:281` |
| section | not explicit | ingredients-editor | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PayScreenDetails.tsx:299` |
| li | not explicit | {`ingredient-row-${i}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PayScreenDetails.tsx:306` |
| TextInput | {`Ingredient ${i + 1}`} | none | onChange={(text) => setIngredients((items) => items.map((it) => (it.key === item.key ? { ...it, text } : it)))}; onPaste={(event) => pasteIngredients(event, i)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PayScreenDetails.tsx:314` |
| DeleteButton | {`Delete ${item.text \|\| `ingredient ${i + 1}`}`} | {`ingredient-${i}-delete`} | onClick={() => setIngredients((items) => items.filter((it) => it.key !== item.key))} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PayScreenDetails.tsx:324` |
| Button | Add ingredient | button-add-ingredient | onClick={() => setIngredients((items) => [...items, { key: nextKey++, text: "" }])} | disabled={draft.ingredients.length >= DETAIL_LIMITS.ingredients} | dependency candidate | `client/src/pages/admin/machines/PayScreenDetails.tsx:332` |
| aside | Preview | details-preview | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/PayScreenDetails.tsx:361` |
| div | not explicit | field-coming-soon | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ComingSoonField.tsx:6` |
| Switch | not explicit | switch-coming-soon | onCheckedChange={onChange} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ComingSoonField.tsx:11` |
| Pill | Coming soon | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ComingSoonField.tsx:21` |
| Card | More pictures and videos | card-good-gallery | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/GoodsGallery.tsx:82` |
| ol | Pictures and videos in order | gallery-list | none | items.length > 0 (true branch) | dependency candidate | `client/src/pages/admin/machines/GoodsGallery.tsx:86` |
| li | not explicit | {`gallery-item-${i}`} | none | items.length > 0 (true branch) | dependency candidate | `client/src/pages/admin/machines/GoodsGallery.tsx:88` |
| IconButton | Move left | {`gallery-${i}-left`} | onClick={() => onChange((list) => moveItem(list, i, i - 1))} | items.length > 0 (true branch); disabled={i === 0} | dependency candidate | `client/src/pages/admin/machines/GoodsGallery.tsx:91` |
| IconButton | Move right | {`gallery-${i}-right`} | onClick={() => onChange((list) => moveItem(list, i, i + 1))} | items.length > 0 (true branch); disabled={i === items.length - 1} | dependency candidate | `client/src/pages/admin/machines/GoodsGallery.tsx:94` |
| IconButton | Remove | {`gallery-${i}-remove`} | onClick={() => onChange((list) => list.filter((m) => m.url !== item.url))} | items.length > 0 (true branch) | dependency candidate | `client/src/pages/admin/machines/GoodsGallery.tsx:102` |
| p | None yet. | gallery-empty | none | items.length > 0 (false branch) | dependency candidate | `client/src/pages/admin/machines/GoodsGallery.tsx:110` |
| input | not explicit | input-gallery | onChange={(event) => { const files = Array.from(event.target.files ?? []); event.target.value = ""; void pick(files); }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/GoodsGallery.tsx:115` |
| Button | Add pictures or videos | button-add-gallery | onClick={() => input.current?.click()} | disabled={progress !== null \|\| full} | dependency candidate | `client/src/pages/admin/machines/GoodsGallery.tsx:129` |
| span | Uploading of … | gallery-progress | none | progress | dependency candidate | `client/src/pages/admin/machines/GoodsGallery.tsx:142` |
| div | not explicit | error-gallery | none | (refusals.length > 0 \|\| error) | dependency candidate | `client/src/pages/admin/machines/GoodsGallery.tsx:150` |
| span | {`Video ${position}`} | {`gallery-video-${position - 1}`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/GoodsGallery.tsx:165` |
| input | not explicit | {`${testId}-input`} | onChange={(event) => { const file = event.target.files?.[0]; event.target.value = ""; if (file) onFile(file); }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/mediaBits.tsx:172` |
| Button | not explicit | {testId} | onClick={() => input.current?.click()} | disabled={disabled} | dependency candidate | `client/src/pages/admin/machines/mediaBits.tsx:184` |
| MachineDialog | Crop picture | crop-dialog | onClose={onCancel} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ImageCropDialog.tsx:204` |
| Button | Cancel | button-crop-cancel | onClick={onCancel} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ImageCropDialog.tsx:212` |
| Button | not explicit | button-crop-confirm | onClick={confirm} | disabled={!natural \|\| tooSmall \|\| busy \|\| failed} | dependency candidate | `client/src/pages/admin/machines/ImageCropDialog.tsx:215` |
| div | Crop area. Drag the picture, or use the arrow keys, to move it. Plus and minus zoom. | crop-area | onPointerDown={(event) => { event.currentTarget.setPointerCapture(event.pointerId); drag.current = { from: { x: event.clientX, y: event.clientY }, start: offset }; }}; onPointerMove={(event) => { const d = drag.current; if (!d \|\| !natural) return; setOffset(clampOffset({ x: d.start.x + event.clientX - d.from.x, y: d.start.y + event.clientY - d.from.y }, natural, scale, view, viewH)); }}; onPointerUp={() => (drag.current = null)}; onPointerCancel={() => (drag.current = null)}; onKeyDown={(event) => { if (event.key === "+" \|\| event.key === "=") return void (event.preventDefault(), changeZoom(zoom + 0.25)); if (event.key === "-") return void (event.preventDefault(), changeZoom(zoom - 0.25)); const step = { ArrowLeft: [KEY_STEP_PX, 0], ArrowRight: [-KEY_STEP_PX, 0], ArrowUp: [0, KEY_STEP_PX], ArrowDown: [0, -KEY_STEP_PX] }[event.key]; if (!step) return; event.preventDefault(); moveBy(step[0]!, step[1]!); }} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ImageCropDialog.tsx:228` |
| img | not explicit | crop-image | onLoad={onLoad}; onError={() => setFailed(true)} | src | dependency candidate | `client/src/pages/admin/machines/ImageCropDialog.tsx:257` |
| IconButton | Zoom out | crop-zoom-out | onClick={() => changeZoom(zoom - 0.25)} | disabled={!canZoom \|\| zoom <= 1} | dependency candidate | `client/src/pages/admin/machines/ImageCropDialog.tsx:283` |
| input | Zoom | crop-zoom | onChange={(event) => changeZoom(Number(event.target.value))} | disabled={!canZoom} | dependency candidate | `client/src/pages/admin/machines/ImageCropDialog.tsx:286` |
| IconButton | Zoom in | crop-zoom-in | onClick={() => changeZoom(zoom + 0.25)} | disabled={!canZoom \|\| zoom >= maxZoom} | dependency candidate | `client/src/pages/admin/machines/ImageCropDialog.tsx:298` |
| span | not explicit | crop-output | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ImageCropDialog.tsx:304` |
| button | Reset | crop-reset | onClick={reset} | disabled={!natural} | dependency candidate | `client/src/pages/admin/machines/ImageCropDialog.tsx:309` |
| p | not explicit | crop-too-small | none | tooSmall && natural | dependency candidate | `client/src/pages/admin/machines/ImageCropDialog.tsx:326` |
| ImageCropDialog | not explicit | none | onCancel={() => done(null)}; onCropped={done} | pending (true branch) | dependency candidate | `client/src/pages/admin/machines/ImageCropDialog.tsx:349` |
| div | not explicit | field-serve-temp | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ServeTempField.tsx:22` |
| button | not explicit | {option.testId} | onClick={() => onChange(option.value)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ServeTempField.tsx:29` |
| p | not explicit | error-serveTemp | none | error (true branch) | dependency candidate | `client/src/pages/admin/machines/ServeTempField.tsx:46` |
| span | not explicit | serve-temp-pill | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/machines/ServeTempField.tsx:61` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| fetchGood | GET | /goods/${seg(goodsId)} | `client/src/pages/admin/AdminMachineGoodEdit.tsx:39` | `client/src/lib/adminMachineApi.ts:227` |
| fetchMaterials | GET | /models/${seg(modelId)}/materials | `client/src/pages/admin/AdminMachineGoodEdit.tsx:100` | `client/src/lib/adminMachineApi.ts:186` |
| fetchModels | GET | /models | `client/src/pages/admin/AdminMachineGoodEdit.tsx:33` | `client/src/lib/adminMachineApi.ts:184` |
| fetchSetMaterials | GET | /material-sets/${seg(setId)}/materials | `client/src/pages/admin/AdminMachineGoodEdit.tsx:100` | `client/src/lib/adminMachineApi.ts:216` |
| updateGood | PATCH | /goods/${seg(goodsId)} | `client/src/pages/admin/AdminMachineGoodEdit.tsx:84` | `client/src/lib/adminMachineApi.ts:231` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| listFeedback | GET | /feedback${queryString({ ...filters, cursor, limit })} | `client/src/pages/admin/machines/newFeedbackCount.ts:21` (dependency candidate) | `client/src/lib/adminMachineApi.ts:285` |
| fetchMaterials | GET | /models/${seg(modelId)}/materials | `client/src/pages/admin/machines/GoodEditor.tsx:257` (dependency candidate) | `client/src/lib/adminMachineApi.ts:186` |
| fetchMaterialSets | GET | /models/${seg(modelId)}/material-sets | `client/src/pages/admin/machines/GoodEditor.tsx:236` (dependency candidate) | `client/src/lib/adminMachineApi.ts:203` |
| fetchSetMaterials | GET | /material-sets/${seg(setId)}/materials | `client/src/pages/admin/machines/GoodEditor.tsx:257` (dependency candidate) | `client/src/lib/adminMachineApi.ts:216` |
| uploadGoodsPicture | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/GoodEditor.tsx:304` (dependency candidate) | `client/src/lib/adminMachineApi.ts:303` |
| contentTypeOf | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/GoodsGallery.tsx:50` (dependency candidate) | `client/src/lib/adminMachineApi.ts:323` |
| uploadMachineFile | POST, PUT, POST | /uploads; /uploads/${seg(started.data.uploadId)}/complete | `client/src/pages/admin/machines/GoodsGallery.tsx:66` (dependency candidate) | `client/src/lib/adminMachineApi.ts:328` |
| contentTypeOf | wrapper; trace body | wrapper; trace body | `client/src/pages/admin/machines/mediaBits.tsx:94` (dependency candidate) | `client/src/lib/adminMachineApi.ts:323` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| ConsoleLink | /goods | `client/src/pages/admin/AdminMachineGoodEdit.tsx:61` |
| consoleHref | role, path | `client/src/pages/admin/machines/ConsoleLink.tsx:12` |
| Link | {toConsole(href)} | `client/src/pages/admin/machines/ConsoleLink.tsx:17` |
| consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |
| router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| GatedLink | {`/orders?${new URLSearchParams(orders)}`} | `client/src/pages/admin/machines/ActivityLinks.tsx:16` |
| GatedLink | {`/statistics?${new URLSearchParams(report)}`} | `client/src/pages/admin/machines/ActivityLinks.tsx:21` |
| ConsoleLink | {href} | `client/src/pages/admin/machines/entityLinks.tsx:24` |
| GatedLink | {machinePath(sn)} | `client/src/pages/admin/machines/entityLinks.tsx:38` |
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

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): [drinks](drinks.md).

### Permission and role checks

| Expression | Evidence |
| --- | --- |
| canEdit = session.can.has("goodsLibrary.edit") | `client/src/pages/admin/AdminMachineGoodEdit.tsx:30` |
| session.can.has("goodsLibrary.edit") | `client/src/pages/admin/AdminMachineGoodEdit.tsx:30` |

### Read dependencies

- `client/src/pages/admin/AdminMachineGoodEdit.tsx`
- `client/src/pages/admin/machines/ConsoleLink.tsx`
- `client/src/pages/admin/machines/consolePaths.ts`
- `client/src/pages/admin/machines/viewer.tsx`
- `client/src/pages/admin/useAdminGuard.ts`
- `client/src/pages/admin/AdminShell.tsx`
- `client/src/pages/admin/adminFormat.ts`
- `client/src/pages/admin/machines/consoleHost.ts`
- `client/src/pages/admin/machines/ActivityLinks.tsx`
- `client/src/pages/admin/machines/entityLinks.tsx`
- `client/src/pages/admin/machines/MachinesShell.tsx`
- `client/src/pages/admin/ShellTopBar.tsx`
- `client/src/pages/admin/machines/newFeedbackCount.ts`
- `client/src/pages/admin/machines/GoodEditor.tsx`
- `client/src/pages/admin/AdminUi.tsx`
- `client/src/pages/admin/machines/formBits.tsx`
- `client/src/pages/admin/machines/MachinesUi.tsx`
- `client/src/pages/admin/pageState.ts`
- `client/src/pages/admin/machines/PayScreenDetails.tsx`
- `client/src/pages/admin/machines/ComingSoonField.tsx`
- `client/src/pages/admin/machines/GoodsGallery.tsx`
- `client/src/pages/admin/machines/mediaBits.tsx`
- `client/src/pages/admin/machines/ImageCropDialog.tsx`
- `client/src/pages/admin/machines/ServeTempField.tsx`
- `client/src/pages/admin/machines/calibration.ts`
<!-- /dashboard-workflow-audit:generated -->
