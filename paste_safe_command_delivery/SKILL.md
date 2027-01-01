# Paste-Safe Command Delivery

## Verify against the real machine first

- Run the command yourself with `muse.exec` or `device.invoke` before handing it over; confirm every path, flag, and filename exists.
- Resolve every placeholder before delivery. A command that leaves the user to fill in `<manifest-path>` or `your-offline-private.pem` is unfinished.
- Match the command to the shell it will run in. zsh chokes on `#` comments pasted inline and on unquoted `*` globs that expand against the wrong directory.

## Preflight the handoff

- Verify every file, folder and script the command names exists on the actual target machine in the same turn, using the device bridge or a listing from that machine. Never hand over a command that reads, hashes or runs a file whose existence you only assumed.
- Check the payload size against the limit of the tool or route you chose before handing over the command. When a file exceeds a single put, upload or paste limit, choose a multipart, chunked or worker route that fits and name that route in the delivery.
- Check who can create each credential the command needs before handing it over. When you already hold API access that can set the token or secret, set it yourself; never hand the user a credential invention step as if it were theirs.
- Verify the script belongs to the seat and environment that will run it. A script for a Mac terminal seat never goes to a browser cloud seat; any identifier copied into a script, e.g. a certificate ID, comes from the source record for that exact step, not from memory or a nearby step.
- Make every step safe to run twice before delivering it. Check for leftovers from a prior run, use force or replace forms where a link or output may already exist, give a rebuilt artifact a distinct output name, and state what a second run does.
- Verify the identity of the exact artifact an irreversible step will act on before that step. Read back its name, size and hash where the step allows it, so a re-run or leftover file cannot send an old artifact through notarization, upload or deployment under a new label.
- Finish your own portion completely before handing over the block. A delivery that still needs your file, token, script correction or pin change after the user runs it is unfinished.

## Write commands that survive the paste

- Emit literal, complete commands only. Strip `#` comments, angle-bracket placeholders, and any token the user must edit before running.
- Quote globs or expand them explicitly. A `*` that the paste path strips or the shell expands silently corrupts the command — prefer explicit filenames or single-quoted patterns you tested.
- Keep one command per fenced block in the order it must run. Number the steps when order matters; name the expected output of each step so a failure shows up at the right step.

## Label the channel

- Say whether the block is a terminal command or a prompt for another agent such as Codex. Never let a Codex prompt look like shell input or vice versa.
- When the user says gimme one command, deliver exactly one verified command, not a menu of options.

## Label the seat first

- Put the destination as the first line of every command, order, or paste meant for a specific seat or window, in the form FOR: followed by that seat name, e.g. FOR: Scripture Armor seat or FOR: CRM seat.
- Label each block separately when one delivery carries work for two or more seats. Never deliver two seats' work in one unlabeled batch and leave the user to work out which block belongs where.
- Split commands for different seats into separate, non-overlapping deliveries. A block for one seat never repeats or includes another seat order.
- Treat a missing seat label as a delivery defect, not a user error. If the user reports sending a block to the wrong window, check your own labeling first before warning about collisions or crossed seats.

## Available connectors

- Connectors: `muse.connector_search`. Related skills: `muse.skill_search`. If nothing fits, set up a maintained API/MCP via [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md) or build a custom connector.

## Alternatives for better results

- Run the command yourself on the user's machine with `device.invoke` when the device is paired and online; report the result instead of asking the user to paste.
- When the task needs a file rather than a typed command, write the file and hand over a path instead of a long command string.
