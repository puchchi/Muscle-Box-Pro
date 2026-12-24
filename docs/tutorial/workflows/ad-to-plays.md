# Schedule an ad on chosen machines and check its plays

## Prerequisites

Demonstrated role: admin. Partner/franchise/operator need `ads.view`,
`ads.edit` (without it Add, Delete and the editors are replaced by read-only
views), `machines.list.view` for machine choices and `stats.view` for reporting.
`dataSync.view` and a configured machineOps service are needed for live
verification. Those grants are not established by this source audit. A machine
must have Play ads enabled; ad statistics must be enabled and backed up for
reportability. Use an MP4 (H.264, up to 100 MB) or a JPG/PNG (up to 5 MB),
ideally 1080×1920.

## Steps

Click counts are **inferred**, not observed. Typed dates/times/names do not
count; file picker open/commit count two. Use one existing visible machine, one
schedule row, no cropper and no quick-end button.

| Step | Role | Panel/control | Action and outcome | Clicks | Page changes | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | admin | [Ads](../panels/ads.md), `machines-tab-ads` | Open Ads | 1 | 1 | `machines/MachinesShell.tsx:119` |
| 2 | admin | `button-add-ad` | Open Add ad dialog; closing it with typed input asks first | 1 | 0 | `AdminMachineAds.tsx:110` |
| 3 | admin | `button-ad-file` and file chooser | Upload media; enter required Name and optional Description. A picture of another size opens the cropper | 2 | 0 | `machines/AdForm.tsx:87`, `:147` |
| 4 | admin | `button-save-ad`, "Add and choose where it shows" | Create; route to [Ad detail](../panels/ad-detail.md) `#where-shown` | 1 | 1 | `machines/AdForm.tsx:185`; `AdminMachineAds.tsx:248` |
| 5 | admin | `button-add-row` | Add one row; admin rows default to All machines | 1 | 0 | `AdminMachineAdDetail.tsx:369` |
| 6 | admin | `chosen-machines-0`, checkbox in `picker-0` | Choose Chosen machines, select one; enter start/end IST and play order | 2 | 0 | `AdminMachineAdDetail.tsx:333`; `machines/scopeBits.tsx:100` |
| 7 | admin | `button-save-schedules`, "Save where shown" | Replace the schedule list with a version check; read restart-pending notice | 1 | 0 | `AdminMachineAdDetail.tsx:242`, `:384` |
| 8 | external device | No dashboard action | Wait for download/load, menu idle and actual plays; scheduled does not imply playing | 0 | 0 | `machines/AdsLivePanel.tsx:14` |
| 9 | admin | Ad detail header, `link-report` | Open [Reports](../panels/reports.md) on the Ads tab, filtered to this ad (day grouping, last 30 days, all machines) | 1 | 1 | `AdminMachineAdDetail.tsx:89`; `machines/ActivityLinks.tsx` |
| 10 | admin | `button-export-stats` | Export nonempty Plays/Clicks report; check Reporting/Not reporting/No backup | 1 | 0 | `AdminMachineStatistics.tsx` |
| 11 | admin | Ads sidebar, `button-ads-live-refresh` ("Check machines") | Return to Ads and check the machine's loaded/missing/playing status | 2 | 1 | `AdminMachineAds.tsx:132`; `machines/AdsLivePanel.tsx:50` |
| Total | | | | **13** | **4** | Source-derived estimate |

If live verification is unavailable, explicitly skip step 11: **11 clicks,
3 page changes**. Do not silently replace live state with schedule status.
For a non-admin there is no All machines option, so Chosen machines is already
selected (one click fewer). Saving an empty list over existing rows asks for
confirmation. Leaving with unsaved ad or schedule edits also asks.

```mermaid
flowchart TD
  A["Admin: Ads"] --> B["Add ad: upload and save"]
  B --> C["Ad detail: Where shown"]
  C --> D["Add row: chosen machines and IST window"]
  D --> E["Save where shown"]
  E --> F["External: device downloads and plays"]
  F --> G["Ad detail: Report link, Ads tab prefiltered"]
  G --> H{"Machine reporting?"}
  H -->|yes| I["Read plays/clicks and export"]
  H -->|off or no backup| J["Investigate machine settings; not zero plays"]
  I --> K["Ads: Check machines, if permitted"]
```

## Blockers

- A scheduled ad may wait for app restart or download; live state is separate.
- A stale schedule version is refused; reload with `button-reload-schedules`
  and reapply the change.
- Backend enforcement of the write grants was not exercised.

Component paths are under `client/src/pages/admin/`.
