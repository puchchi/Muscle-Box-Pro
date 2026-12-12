# Powder in real grams: backend requirements

Frontend contract for item 3 of `dashboard-changes-2026-12.md`. Written 2026-12-05.

## The problem

A recipe line's `qty` is **board units**: the canister motor time the board is sent, before the
machine's local tuning (`mbp-machine/docs/API-REQUIREMENTS.md` §2.2). The dashboard labels it "Powder
amount" and the stock tab counts the canister in grams, so 75 in a recipe takes about 40 g from the
jar and subtracts 75 g from its level. The same wrong number drives cost of drinks. `expendRate`
("Consume rate") is not read by the machine app and not used by any backend maths.

## What the frontend now does

It works with a backend that does not have any of this yet (nothing changes on screen), and switches
on per model as soon as `GET /models/{id}/materials` returns the `gramsPerUnit` key on a material.

| Where | Before | After |
| --- | --- | --- |
| Materials page | "Consume rate" column and field | "Grams per unit" column and field, with a "work it out from a test" helper (units sent and grams weighed). Capacity label says grams and mentions the 4 L jar |
| Recipe editor | Powder amount in board units | Powder in grams, with "= N units on the machine" beside it, for materials that have a constant. Others stay in board units with a note |
| Material save | sends `expendRate` | still sends `expendRate` (the backend requires it) and adds `gramsPerUnit` |
| Goods save | `qty` | for a powder with a constant: `qty` (the units, `round(grams / gramsPerUnit)`, at least 1) **and** `grams` |

Sending `qty` as well as `grams` means a backend that ignores `grams` still produces the right
machine behaviour at save time. It only loses the "recalibrate and the recipe follows" behaviour
below.

## Requested backend changes

### Materials (`services/machine/src/admin/handlers/materials.ts`, `admin/repo/materials.ts`)

- Store `gramsPerUnit`: grams of this material for one board unit. Number from 0.0001 to 1000, or
  `null` for not measured. Optional on `POST` and `PATCH` (`null` clears it). Return it on every
  material view, as `null` when unset, so the frontend can tell "unsupported" (key absent) from
  "not measured" (null).
- Keep `expendRate` stored, accepted and echoed, and keep its `required` rule until the frontend
  stops sending it. The machine's `listTypeAllMaterial` and `replenishList` views keep carrying it
  (vendor wire format).
- Add `gramsPerUnit` to the material view the machine gets only if the machine app is changed to
  read it. Today it should not be sent.
- `capacity` stays as is: grams for powders. Existing values (5000 in the seeds) are not what a 4 L
  jar holds. Correct them per model from the dashboard once the constants exist; saving a material
  already updates every machine's stock row (`machinesUpdated`).

### Recipes (`admin/handlers/goods.ts`, `domain/goodsView.ts`)

- Accept an optional `grams` on a recipe line and return `grams` (number, or `null`) on every
  line.
- For a powder or sugar line whose material has `gramsPerUnit`: `grams` is the source of truth and
  `qty = max(1, round(grams / gramsPerUnit))`. If the request also carries `qty`, ignore it and use
  the derived value. Validate `grams` above 0 and up to 100000.
- For any other line, `grams` is `null` and `qty` is stored as sent.
- `buildProductView` keeps sending `formulaList[].qty` in board units, so the machine is unchanged.
- When a material's `gramsPerUnit` changes, recompute `qty` on every recipe line that has `grams`
  and uses that material, bump those goods' versions and rebuild the products of every machine that
  lists them (`catalogSync.rebuildMachineProducts`), the way a recipe edit already does. Report how
  many machines changed.

### Stock, sold-out and cost (`domain/dispense.ts`, `repo/stock.ts`, `domain/soldout.ts`, inventory ledger)

- A dispensed order reports `expendTime` per material in board units, after the machine's tuning and
  the customer's strength choice. For a material with `gramsPerUnit`, deduct
  `expendTime x gramsPerUnit` grams from `STOCK#remaining` and write the same grams to the
  inventory consume movement. Materials without a constant keep today's behaviour.
- `soldOutRecipe` (the sold-out check) should use grams for a line that has `grams`, so a drink is
  sold out when the jar cannot cover the recipe in grams.
- Store the constant used on the order (`materialExpendList[].gramsPerUnit`) so past cost does not
  move when the constant is recalibrated.

### Migration

1. Measure the constant for each powder: send a known number of units (a recipe amount, in board
   units) from a reference machine, weigh what comes out, divide. The dashboard helper does the
   division.
2. Enter it on the material. For every recipe line on that material set
   `grams = round(qty x gramsPerUnit, 1)`. Machine behaviour does not change: the units stay as they
   were, the library now says what they weigh.
3. Re-baseline `STOCK#remaining` per machine after a physical check, because past deductions were in
   board units. Without a re-baseline, levels are low by the ratio of units to grams.
4. Set `capacity` per powder to the weight of a full jar.

### Not covered

- Water (`waterQty`, pump time) and ice (`kqty`, a count) stay in board units. The same idea can
  follow with `mlPerUnit` if pump time needs it.
- Per machine tuning on the machine (operator screens) still scales units. The constant is the
  nominal value for the model; a machine tuned far from nominal needs its own override, which is
  item 4.
