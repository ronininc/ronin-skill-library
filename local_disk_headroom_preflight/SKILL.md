# Disk Headroom Preflight

## Measure before the job starts

- Check free space on the target machine with the device bridge or `muse.exec` before any build, fold-in, model transfer or packaging run that writes gigabytes.

- Estimate the full write size of the job first, counting the source payload, the unpacked tree, build intermediates and the final artifact, and require free space above that total plus a working margin.

- Stop before the job starts when headroom is short, and report the free bytes, the estimated need and the shortfall instead of starting and failing partway through.

## Inventory staged trees by verdict

- List the large staged and build trees by size and give each one a flat verdict of clear, commit then clear, or keep, with the size beside it.

- Commit verified work in a staged tree to its local repo before clearing it, following the standing rule that work ends committed and a tree with no git metadata is a defect to fix.

- Move trees marked clear to the Trash for the user to review, and never hand the user a recursive delete command or delete owner data as part of a cleanup.

## Clear and recheck

- Clear only the trees the inventory marked clear or commit then clear, in the order that frees the most space first.

- Recheck free space after clearing and print the new figure as the receipt before the blocked job starts.

- Restart the blocked job only after the recheck passes the headroom requirement, and name the job and the recheck figure in the start report.

## Watch headroom during long runs

- Recheck free space at each stage boundary of a multi hour build or transfer, not only at the start.

- Pause the run at a stage boundary when free space falls below the remaining estimated need, and repeat the inventory and clear pass instead of pushing into a mid copy failure.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Stream or stage a large payload in verified parts from another machine when the target cannot hold the source and the artifact at the same time.

- Build in a tree that is already a git clone of the canonical repo, so the commit then clear pass takes minutes instead of a rescue pass.
