# Dependency-ordered execution

## Map the chain before you start

- Write the dependency chain for the job before starting any part of it, naming each prerequisite and the downstream work that depends on it.
- Rank the items in the chain by the user's own ranking and keep that ranking visible while you work, so a lower-ranked item never quietly becomes the first step.
- Name every item whose machinery does not exist yet or is not wired; treat that item as unbuilt until a real run proves otherwise.

## Prove each prerequisite end to end

- Prove a prerequisite on the real thing before loading downstream work onto it; report a fixture-only result as fixture grade, never as usable.
- Enable a scheduled job, daemon or task load only after naming the end-to-end proof for the machinery it drives, with the run or record that shows it working.
- Stop the downstream step when its prerequisite fails the proof; fix the prerequisite instead of working around the failure in the downstream layer.
- Keep a user interface prerequisite honest by testing it at real data and real controls — a surface the user cannot use blocks every token, method file and payment step that lives inside it.

## Park a blocked item and move on

- Park an item after a named blocker stops real progress; record the blocker and the exact step that remains, and move to the next ranked unblocked item.
- Return to a parked item only when its blocker changes; never keep retrying workarounds the user has already rejected.
- Report a parked item once in the batched completion report, with what is blocked and whose act unblocks it, instead of asking about it repeatedly while other work waits.

## Finish before you escalate

- Finish the current chain in dependency order before bringing the user a new ask that the finished work would have answered or removed.
- Bring the user one completion report when the chain is done, naming what was proven end to end, what is parked and why, and the few acts that are physically theirs alone.
- State the order you worked in the report, so the user can see that no downstream step ran ahead of its prerequisite.

## Available connectors

- Connectors: `muse.connector_search`. Related skills: `muse.skill_search`. If nothing fits, set up a maintained API/MCP via [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md) or build a custom connector.

## Alternatives for better results

- Work the highest-ranked unblocked item when the top item is parked, rather than shrinking the top item into a workaround that changes its meaning.
- Split a chain at a proven boundary when part of it can finish now; name the unfinished part as its own chain with its own prerequisites.
