# Create a drink, put it on a machine, and follow sales

## Prerequisites

Use an admin for the demonstrated path. Other roles need all relevant view/edit
grants from [roles](../roles.md). Existing compatible model, enabled ingredient,
known calibration if required, a JPG/PNG at least 420 px per side (the cropped
picture must be <=2 MB), and a
machine capable of selling that recipe. Use safe existing IDs, not invented ones.
A real machine order must arrive externally; the console cannot create it.

## Steps

All click counts are **inferred** from code, not measured. Each activated button,
link, checkbox or selected dropdown option is counted; typed fields/focus are
not. Opening and choosing a native select counts two; file picker open and
commit counts two. The picture cropper always opens, so its confirm is counted.
Exclude optional gallery/nutrition, extra recipe lines, scrolling, login and
waiting. The model, ingredient set and one empty recipe line are preselected.

| Step | Role | Panel and control | Action and outcome | Clicks | Page changes | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | admin | [Drinks](../panels/drinks.md), sidebar `machines-tab-goods` | Open library | 1 | 1 | `machines/MachinesShell.tsx:110` |
| 2 | admin | Drinks, `button-new-good` | Open New drink | 1 | 1 | `AdminMachineGoods.tsx:222` |
| 3 | admin | [New drink](../panels/drink-new.md), text fields | Keep the preselected model; type required number/name/price/sort; default ingredient set | 0 | 0 | `machines/GoodEditor.tsx:203`, `:370` |
| 4 | admin | New drink, `button-upload-picture`, `button-crop-confirm` | Open chooser, commit picture, confirm crop; upload | 3 | 0 | `machines/GoodEditor.tsx:292`, `:443` |
| 5 | admin | New drink, first recipe material selector | Choose one enabled non-cup ingredient; enter amount and water details as applicable | 2 | 0 | `machines/GoodEditor.tsx:513` |
| 6 | admin | New drink, `button-save-good` | Create; success routes back to Drinks | 1 | 1 | `machines/GoodEditor.tsx:599`; `AdminMachineGoodNew.tsx:38` |
| 7 | admin | [Machines](../panels/machines.md), sidebar and machine row | Open Machines, then chosen machine | 2 | 2 | `AdminMachines.tsx:746` |
| 8 | admin | [Machine detail](../panels/machine-detail.md), `tab-goods` | Open Drinks tab | 1 | 0 | `AdminMachineDetail.tsx` |
| 9 | admin | Machine Drinks, `button-add-goods`, `pick-${goodsId}`, `button-add-picked` | Open picker, select new drink, add it listed | 3 | 0 | `machines/MachineGoodsTab.tsx:201`, `:536`, `:603` |
| 10 | external customer/device | Not a dashboard panel | Wait for machine to load recipe and a real order; do not report success before it exists | 0 | 0 | `AdminMachineOrders.tsx` |
| 11 | admin | Machine header `link-orders`; [Machine orders](../panels/machine-orders.md) drink filter, Search | Orders open filtered to the machine; type drink name and Search | 2 | 1 | `AdminMachineDetail.tsx:160`; `AdminMachineOrders.tsx:65` |
| 12 | admin | Order number link | Open [Machine order](../panels/machine-order.md), inspect status/timeline/payment/consumption | 1 | 1 | `AdminMachineOrders.tsx` |
| 13 | admin | Machine order, `order-drink-link` | Open the drink | 1 | 1 | `AdminMachineOrderDetail.tsx:138` |
| 14 | admin | Drink header, `link-report` | Open [Reports](../panels/reports.md) Sales filtered to the drink: all machines, last 30 days | 1 | 1 | `AdminMachineGoodEdit.tsx:58` |
| 15 | admin | Reports, `button-export-stats` | Export nonempty Sales CSV | 1 | 0 | `AdminMachineStatistics.tsx` |
| Total | | | | **20** | **9** | Source-derived estimate |

Switching machine tabs changes the query string but counts as a tab change, not
a new page. A different model or a non-global material set adds two selector
activations each; a second ingredient adds its actual activations.
The machine header's `link-report` opens Order totals for that machine instead;
use it when the question is about the machine rather than the drink. The Sales
Machine filter can narrow the drink report before exporting. A partner,
franchise or operator with exactly one machine sees an inline workspace on the
Machines page with no machine row or header Orders/Report links
(`AdminMachines.tsx:231`; `machines/MachineWorkspace.tsx`).
Machine recipe availability is not the same as a completed sale: only made
drinks/completed orders count in the corresponding report.

```mermaid
flowchart TD
  A["Admin: Drinks"] --> B["New drink: model, picture, recipe"]
  B --> C["Create succeeds: Drinks"]
  C --> D["Machines: chosen machine"]
  D --> E["Drinks tab: Add drinks and list"]
  E --> F["External: machine loads recipe and customer orders"]
  F --> G["Machine header: Orders link, filter drink"]
  G --> H["Machine order: inspect outcome"]
  H --> D2["Drink, via order link"]
  D2 --> I["Report link: Sales for this drink"]
  I --> J["Export CSV"]
```

## Gaps and alternatives

- New drink creation ends in the library, not the target machine picker.
  The picker has no New drink link (`machines/MachineGoodsTab.tsx:504`).
- Global List all on machines is a different workflow, with dry-run and
  confirmation; do not replace chosen-machine assignment with it
  (`AdminMachineGoods.tsx`).
- Report rows link to the machine, drink or ad when the viewer has the grant
  and the record still exists (`AdminMachineStatistics.tsx:447`, `:453`).
- The library's ingredient-set filter is applied by the server, with a full
  client-side read as fallback (`AdminMachineGoods.tsx:129`).

Component evidence paths above are under `client/src/pages/admin/`;
API paths are under `client/src/lib/`.
