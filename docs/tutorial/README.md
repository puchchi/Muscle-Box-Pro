# Dashboard workflow audit

First audit at revision `ea1e645`; reviewed prose refreshed at `21c9cf1` on 2026-12-24.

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

The TypeScript extractor read 225 source files and indexed 209 exported API
helpers. The reviewed prose of every panel was re-read from source after the
fixes. Generated evidence sections can still list unused child-import exports;
trust the reviewed prose over them.

No screenshots or ARIA snapshots were captured. Some screens were checked as
admin on sandbox, without saving; partner, franchise and operator logins were
not used. Backend enforcement and live role grants are not established. Click
counts are inferred estimates. No video was created.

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
