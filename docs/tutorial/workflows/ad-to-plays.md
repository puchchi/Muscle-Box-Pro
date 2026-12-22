# Schedule an ad on chosen machines and check its plays

## Prerequisites

Demonstrated role: admin. Partner/franchise/operator need `ads.view`,
`ads.edit` for writes, `machines.list.view` for machine choices and
`stats.view` for reporting. `dataSync.view` and a configured machineOps service
are needed for live verification. Those grants are not established by this
source audit. A machine must have Play ads enabled; ad statistics must be
enabled and backed up for reportability. Use a valid upright JPG/PNG or MP4.

## Steps

Click counts are **inferred**, not observed. Typed dates/times/names and filter
text do not count; file picker open/commit count two. Use one existing visible
machine, one schedule row, no cropper and no quick-end button.

| Step | Role | Panel/control | Action and outcome | Clicks | Page changes | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | admin | [Ads](../panels/ads.md), `machines-tab-ads` | Open Ads | 1 | 1 | `machines/MachinesShell.tsx:119` |
| 2 | admin | `button-add-ad` | Open Add ad dialog | 1 | 0 | `AdminMachineAds.tsx:100` |
| 3 | admin | `button-ad-file` and file chooser | Upload correct media; enter required Name and optional Description | 2 | 0 | `machines/AdForm.tsx:131` |
| 4 | admin | `button-save-ad` | `POST /ads`; route to [Ad detail](../panels/ad-detail.md) `#where-shown` | 1 | 1 | `AdminMachineAds.tsx:227` |
| 5 | admin | `button-add-row` | Add one schedule row; admin default permits All machines | 1 | 0 | `AdminMachineAdDetail.tsx:285`; `machines/adRules.ts` |
| 6 | admin | `chosen-machines-0`, checkbox within `picker-0` | Choose Chosen machines, select one; enter start/end IST and play order | 2 | 0 | `AdminMachineAdDetail.tsx:250`; `machines/scopeBits.tsx:137` |
| 7 | admin | `button-save-schedules` | `PUT /ads/:adId/schedules`, expectedVersion; read restart-pending notice | 1 | 0 | `AdminMachineAdDetail.tsx:160`, `:302` |
| 8 | external device | No dashboard action | Wait for download/load, menu idle and actual plays; scheduled does not imply playing | 0 | 0 | `AdminMachineAds.tsx:98`; `machines/AdsLivePanel.tsx:78` |
| 9 | admin | [Reports](../panels/reports.md), `machines-tab-statistics`, `tab-ads`, Search | Type Program/ad identifier, machine serial and covering dates; apply filters | 3 | 1 | `AdminMachineStatistics.tsx:294`, `:311` |
| 10 | admin | `button-export-stats` | Export nonempty Plays/Clicks report; check Reporting/Not reporting/No backup | 1 | 0 | `AdminMachineStatistics.tsx:203`, `:423`, `:479` |
| 11 | admin | Ads sidebar, `button-ads-live-refresh` | Return to Ads and check machine's loaded/missing/playing status | 2 | 1 | `AdminMachineAds.tsx:123`; `machines/AdsLivePanel.tsx:46` |
| Total | | | | **15** | **4** | Source-derived estimate |

If live verification is unavailable, explicitly skip step 11: **13 clicks,
3 page changes**. Do not silently replace live state with schedule status.
For a non-admin, Chosen machines may already be selected, reducing one click;
the role must have real write grants despite unguarded UI affordances.
No link goes directly from an ad to its plays report.

```mermaid
flowchart TD
  A["Admin: Ads"] --> B["Add ad: upload and save"]
  B --> C["Ad detail: Where shown"]
  C --> D["Add row: chosen machines and IST window"]
  D --> E["Save schedules with expectedVersion"]
  E --> F["External: device downloads and plays"]
  F --> G["Reports: Ads, re-enter ad/machine/dates"]
  G --> H{"Machine reporting?"}
  H -->|yes| I["Read plays/clicks and export"]
  H -->|off or no backup| J["Investigate machine settings; not zero plays"]
  I --> K["Ads: Check machines, if permitted"]
```

## Blockers

- Add/Edit/Delete and schedule Save do not use `ads.edit` UI gates. A successful
  page visit is not proof that a write will succeed.
- A scheduled ad may wait for app restart or download; live state is separate.
- Ad names in live status can be raw IDs when outside the current Ads list page.
- Reports switching loses URL owner context; save your chosen scope explicitly.

See [findings](../findings.md). Component paths are under
`client/src/pages/admin/`, API paths under `client/src/lib/`.
