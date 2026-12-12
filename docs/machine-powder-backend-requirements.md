# Different powder in the same jar on different machines: backend requirements

**Superseded 2026-12-07 by material sets** ([partners-backend-requirements.md](partners-backend-requirements.md) track B). Do not build this.

Frontend contract for item 4 of `dashboard-changes-2026-12.md`. Written 2026-12-05. Builds on
[powder-grams-backend-requirements.md](powder-grams-backend-requirements.md): the grams-per-unit
constant has to exist first.

## The problem

A material belongs to a machine **model** (`DEVICETYPE#<id>` / `MATERIAL#<id>`) and is both the jar
(`position`) and the powder in it (name, capacity, constant). Every machine of the model gets one
`STOCK#<materialId>` row per material with the same values, and an inventory item fills a whole
material. So two machines of one model cannot hold different powders in the same jar, and a second
material at the same position would be sent to every machine's canister table.

## Design (phase 1: a different brand in the same jar)

Split the two meanings.

- **Jar** stays the model material: position, `rawType`, the default name, capacity and constant. A
  recipe keeps pointing at it.
- **Powder** is new and global: what you buy, with its own constant and full-jar weight. A machine's
  jar may point at one; with none it behaves exactly as today.

Phase 2 (a different flavour, where recipes would have to point at a powder rather than a jar, and a
drink may only be listed on machines whose jars hold its powders) is not specified here.

## Requested backend changes

### Powders (admin only)

`Powder`: `{ powderId, name, rawType, gramsPerUnit, capacity, itemId, active, machines, version, updatedAt, updatedBy }`

- `rawType` is `powder` or `sugar`. `gramsPerUnit` is 0.0001 to 1000. `capacity` is the weight of a
  full jar in grams. `itemId` is an optional inventory item. `machines` is how many machines use it.
- `GET /powders` returns `{ items: Powder[] }`.
- `POST /powders` with `{ name, rawType, gramsPerUnit, capacity, itemId, active }` returns
  `{ powder }`.
- `PATCH /powders/{powderId}` with the same fields and `expectedVersion` returns
  `{ powder, machinesUpdated }`. A changed `gramsPerUnit` or `capacity` updates every machine that
  uses the powder, as a material save does (recompute `qty` on recipe lines that carry `grams`,
  rebuild those machines' products, update their stock rows). `409 stale_write` on a version
  mismatch.
- `active: false` is refused with a 409 while any machine uses the powder.
- No delete.

### A machine's jar

- `GET machines/{sn}/stock` rows gain `powder: { powderId, name } | null` (null: the model's
  default) and `gramsPerUnit: number | null` (the constant in force for that jar). A backend that
  does not support powders leaves both out, which is how the frontend knows to show nothing.
- `PUT machines/{sn}/stock/{slotId}/powder` with `{ powderId: string | null }` sets or clears the
  machine's powder for that jar and returns `{ items: StockSlot[] }` (the whole stock, as restock
  does). Refuse a powder whose `rawType` differs from the jar's.
- Effective values for that jar, in this order: the machine's powder, then the model material. Use
  them for `name` and `capacity` in the stock view and in the machine's `replenishList`, and clamp
  `remaining` to the new capacity.
- Rebuild that machine's products when the powder changes (`catalogSync.rebuildMachineProducts`), so
  `formulaList[].qty = round(grams / effective gramsPerUnit)`.
- Dispense, sold-out and cost use the effective constant. Cost reads the inventory item of the
  machine's powder when it has one, otherwise the material's item.
- Record who changed it and when in the restock history (`RESTOCK#`) so a level that jumps is
  explained.

### Permissions

Add to `permissions.ts`, in this order after their neighbours, admin only for now:

| Permission | Where |
| --- | --- |
| `stock.powder.edit` | Choose the powder for a jar on a machine |
| `powders.view` | See the Powders page |
| `powders.edit` | Add and edit powders |

Franchise, gym and operator see the powder's name on their own machine's stock rows (from the
stock view) and nothing else.

### Migration

None for existing machines: with no powder chosen they behave as today. Create the powders, then
pick them per jar where a machine differs.

## What the frontend does

- **Powders** page under Menu (admin console): list, add, edit, with the weigh-a-test helper and an
  optional stock-item link.
- **Stock** tab on a machine: a "powder in this jar" selector per row (admin with
  `stock.powder.edit`, only when the stock rows carry `powder`), a confirmation before changing, and
  "Own powder for this machine" under the name for anyone who can see the tab.
- Nothing appears against a backend that does not return `powder` on the stock rows.
