# Dashboard workflow audit

Source revision: `f91444e4290f3a7125aa59076e0a6fdcb5d6cb5e`.
Audit date: 2026-12-22. Application source was not modified.

## Reading order

1. [Roles](roles.md)
2. [Panels](panels/): 43 console route panels and 18 business/portal route panels.
3. [Entities](entities.md)
4. [Create a drink and follow its sales](workflows/drink-to-sales.md)
5. [Schedule an ad and check its plays](workflows/ad-to-plays.md)
6. [Navigation](navigation.md)
7. [Findings](findings.md)
8. [Proposed fixes](fixes.md)

## Coverage and confidence

The TypeScript extractor read 219 source files and indexed 205 exported API
helpers. Every routed panel has source-derived widget, handler, API, gate and
link evidence. Reports, Ads, Ad detail, Machine orders, Machine order detail,
Machine detail, Drinks and both role dashboards have additional reviewed prose.
Other panels' generated inventories are extraction evidence, not completed
semantic walkthroughs: child imports can contain unused exports. Resolve those
candidate rows before making a video about those panels. Generated panels with
an inferred purpose require a human/agent component review.

This is a source-only run. No roles were logged in, no permission grants from a
live `/me` were observed, no APIs were called, and no screenshots or ARIA
snapshots were captured. Backend deployment and enforcement are not established.
Click counts are explicitly inferred estimates. No video was created.

## Re-run

```sh
node .claude/skills/dashboard-workflow-audit/scripts/extract.mjs
node .claude/skills/dashboard-workflow-audit/scripts/extract.mjs --inventory
```

If Node is absent from the shell PATH on this Mac, use the installed runtime:

```sh
PATH=/opt/homebrew/bin:$PATH node .claude/skills/dashboard-workflow-audit/scripts/extract.mjs --inventory
```

Follow [the skill](../../.claude/skills/dashboard-workflow-audit/SKILL.md) to
refresh reviewed sections after extraction. The JSON index and generated
sections have no timestamp, so unchanged source produces stable evidence.
Generated markers preserve the reviewed prose above them.

Repository tracking note: `.gitignore` excludes `/.claude/skills`. The requested
skill is persisted at its exact local path but will not appear in an ordinary
`git add`; deliberately include these specific skill files when committing.
The audit does not change ignore rules or stage files.

## Tutorial-agent boundaries

Use existing safe IDs and the actual viewer's permission set. Do not turn
missing feeds into zero, confuse default and machine prices, equate scheduled
ads with downloaded/playing ads, or narrate an API rejection as success.
Keep customer/payment details private. Video creation happens separately.
