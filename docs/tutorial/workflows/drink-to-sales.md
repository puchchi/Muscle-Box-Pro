# Create a drink, put it on a machine, and follow sales

## Prerequisites

Use an admin for the demonstrated path. Other roles need all relevant view/edit
grants from [roles](../roles.md). Existing compatible model, enabled ingredient,
known calibration if required, a square JPG/PNG at least 420 px and <=2 MB, and a
machine capable of selling that recipe. Use safe existing IDs, not invented ones.
A real machine order must arrive externally; the console cannot create it.

## Steps

All click counts are **inferred** from code, not measured. Each activated button,
link, checkbox or selected dropdown option is counted; typed fields/focus are
not. Opening and choosing a native select counts two; file picker open and
commit counts two. Exclude cropper (use an already-correct picture), optional
gallery/nutrition, extra recipe lines, scrolling, login and waiting.

| Step | Role | Panel and control | Action and outcome | Clicks | Page changes | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | admin | [Drinks](../panels/drinks.md), sidebar `machines-tab-goods` | Open library | 1 | 1 | `machines/MachinesShell.tsx:110` |
| 2 | admin | Drinks, `button-new-good` | Open New drink | 1 | 1 | `AdminMachineGoods.tsx:185` |
| 3 | admin | [New drink](../panels/drink-new.md), Model selector | Choose one model; type required number/name/price/sort; default Global set assumed | 2 | 0 | `machines/GoodEditor.tsx:342` |
| 4 | admin | New drink, `button-upload-picture` | Open picker and commit valid picture; upload to signed URL | 2 | 0 | `machines/GoodEditor.tsx:397`; `adminMachineApi.ts:327` |
| 5 | admin | New drink, first recipe material selector | Choose one enabled non-cup ingredient; enter amount and water details as applicable | 2 | 0 | `machines/GoodEditor.tsx:480`; validation `:122` |
| 6 | admin | New drink, `button-save-good` | `POST /goods`; success routes back to Drinks | 1 | 1 | `machines/GoodEditor.tsx:575`; `AdminMachineGoodNew.tsx:49` |
| 7 | admin | [Machines](../panels/machines.md), sidebar and machine link | Open Machines, then chosen machine | 2 | 2 | `AdminMachines.tsx:780` |
| 8 | admin | [Machine detail](../panels/machine-detail.md), `tab-goods` | Open Drinks tab | 1 | 0 | `AdminMachineDetail.tsx:187` |
| 9 | admin | Machine Drinks, `button-add-goods`, `pick-${goodsId}`, `button-add-picked` | Open picker, select new drink, add; `POST /machines/:sn/goods` adds it listed | 3 | 0 | `machines/MachineGoodsTab.tsx:179`, `:505`, `:551` |
| 10 | external customer/device | Not a dashboard panel | Wait for machine to load recipe and a real order; do not report success before it exists | 0 | 0 | `machines/MachineGoodsTab.tsx:386`; `AdminMachineOrders.tsx:135` |
| 11 | admin | [Machine orders](../panels/machine-orders.md), sidebar, filters, Search | Type machine and drink; apply Search | 2 | 1 | `AdminMachineOrders.tsx:156` |
| 12 | admin | Order number link | Open [Machine order](../panels/machine-order.md), inspect status/timeline/payment/consumption | 1 | 1 | `AdminMachineOrders.tsx:225`; `AdminMachineOrderDetail.tsx:81` |
| 13 | admin | [Reports](../panels/reports.md), sidebar, `tab-sales`, Search | Re-enter machine/drink and covering date range; apply Sales filters | 3 | 1 | `AdminMachineStatistics.tsx:253`, `:294`, `:311` |
| 14 | admin | Reports, `button-export-stats` | Export nonempty Sales CSV | 1 | 0 | `AdminMachineStatistics.tsx:203` |
| Total | | | | **22** | **8** | Source-derived estimate |

Switching machine tabs changes the query string but counts as a tab change, not
a new page. A mandatory non-global material set adds two selector activations.
Cropper/confirmation or a second ingredient adds its actual activations.
Machine recipe availability is not the same as a completed sale: only made
drinks/completed orders count in the corresponding report.

```mermaid
flowchart TD
  A["Admin: Drinks"] --> B["New drink: model, picture, recipe"]
  B --> C["Create succeeds: Drinks"]
  C --> D["Machines: chosen machine"]
  D --> E["Drinks tab: Add drinks and list"]
  E --> F["External: machine loads recipe and customer orders"]
  F --> G["Machine orders: filter"]
  G --> H["Machine order: inspect outcome"]
  H --> I["Reports: Sales, re-enter context"]
  I --> J["Export CSV"]
```

## Gaps and alternatives

- New drink creation ends in the library, not the target machine picker.
  The picker has no New drink link (`MachineGoodsTab.tsx:505`).
- Global List all on machines is a different workflow, with dry-run and
  confirmation; do not replace chosen-machine assignment with it
  (`AdminMachineGoods.tsx:133`).
- Report rows do not drill back to order/drink/machine detail.
- If partner-set filtering leaves a short/empty library page, do not conclude
  the drink does not exist; see [F2](../findings.md).

Component evidence paths above are under `client/src/pages/admin/`;
API paths are under `client/src/lib/`.
