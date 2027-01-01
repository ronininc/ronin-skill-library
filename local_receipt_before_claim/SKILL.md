# Receipt proof for claims, sweeps and delegated work

## Grade every claim by its receipt

- State a fact about a system, account, build or message only when a receipt in front of you settles it, such as a database row, a timestamped log line, a live probe result, a file read at its exact path or a git history entry.

- Label every explanation that no receipt settles yet as an inference in plain words, and name the receipt that would settle it.

- Read the primary record before diagnosing, and replay or probe the exact production path the claim is about rather than a build tree, fixture, stubbed test or snapshot.

- Count and quote what the receipt actually shows, including timestamps and identifiers, so the user can follow the same record.

- Name the scope and depth of any search behind an absence claim, and search the unsearched ground the user points to before repeating the claim.

- Identify the record's own filing key before searching for anything it registers. A display name, label or title is not the key when the record files by slot, code, housing or mirror name, and a search by the wrong key proves nothing about absence.

- Reconcile against the catalog, roster, housing ledger, name map and proof records already in your own files before declaring an item missing, a ghost or unbuilt. The user having proved a thing before means a record of it exists somewhere you hold, and finding that record comes before a blind search of repos, devices or containers.

- Report an absence with the key searched, the records reconciled and the ground covered, and withdraw the verdict in the same message when the right key accounts for the items. Never make the user supply the map to their own system twice.

- Ask for the source of a quoted phrase or label you cannot find in the record instead of inventing a context for it.

- Drop a flag once the user corrects it with knowledge of their own account or system, and never raise the same flag again in the same matter without a new receipt that contradicts the correction.

- Attach the grade to each reported claim as proven by receipt, inference or not yet checked, and never aggregate mixed grades into a single confident summary.

- Present the receipt and the corrected conclusion together when a receipt contradicts an earlier statement, with one sentence owning the earlier error and no defence.

- Hold downstream advice that depends on an unsettled diagnosis until the receipt lands, and say plainly that the diagnosis is not yet proven.

## Never flatten evidence grades into done

- Grade each item on the ladder it actually reached: source inspection, fixture or synthetic test, QA build, signed build, installed build read back, physical device walked end to end, then production as a customer reaches it. Name that grade beside the item every time it is reported.

- Treat fixed in QA, signed QA and draft release as not shipped. A fix at a lower grade never closes an item whose gate sits higher, and the remaining step to the gate stays in the open list with its owner.

- Let the lowest blocking grade set the headline. When any P0, physical test, installed readback or publish gate is still open, the headline says not production ready and names those blockers first, however many lower grade passes sit under it.

- When parallel lanes clear a bug list, report one flat ledger with every entry dispositioned as fixed at its grade, still open, seat work, physical test or owner decision. Lane reports filed is progress, never bugs cleared, and no lane headline upgrades another lane's remainder.

- Reconcile the open job count before reporting a board clear. Count open delegated, scheduled and lane items from their records and state that count, so work the user finds after sleep was already in the number they were given.

## Sweep the whole chain and report pass or fail

- List every step the user or a customer will actually walk before calling a system done, such as download, install, version shown in the installed app, account request, sign in, entitlement and the linked admin or CRM sign in. A door responding is one check, not the chain working.

- Run each listed step the way that person reaches it, on the live service and the installed artifact where one exists. Code reading, a fixture pass and an endpoint answering do not substitute for the step itself succeeding.

- Report a sweep as one flat checklist with every item marked pass or fail and the receipt beside it. Include the failures in the same list, with no narrative account in place of the list.

- Treat unverifiable as an open fail, never as a verdict. Resolve it through a connected service, the paired device or a live probe you can drive, and when none of those can settle it, name the exact check that could not run, why, and what unblocks it, keeping the item open.

- Fix the failures the sweep finds in the same run wherever a connector, API or device route lets you drive the service yourself. Deliver the finished fix and the rechecked result, not a markdown work order, fix list or command set for the user to run, unless the user asked for a document or a seat step is genuinely theirs alone.

- Re-run the full checklist after fixing, not only the repaired item, and send the updated pass and fail list. Call the system done only when every step the user will walk passes, or name each remaining fail in the headline.

## Answer what is left from the reports, one item at a time

- Compile a what is left, is that all, or is everything done answer from each lane report's own follow-on, wall and not yet sections, plus its checklist unchecked boxes. Never answer it from headline grades, lane summaries or memory of a summary, because a gap disclosed in a report fine print and absent from the answer counts as not disclosed.

- Check the finished side chats and lane records themselves before saying you are waiting on a check. The information the user points to in a finished lane is read from that lane, never re-requested from the user or re-run as a fresh check.

- Verify an item is still open before putting it in front of the user. An item the user says is done, dropped or leave alone stays closed and leaves every later list, decision pile and status report unless a new receipt reopens it.

- Give one item at a time when the user asks what needs their attention. Name the first item in plain detail, hold the rest of the pile, and give the next item only when they ask for it.

- Verify a staged, queued or prepared claim at the destination system before reporting it. Staged pull requests are checked in the pull request list of the named repos, a staged upload in the bucket it will serve from, and a prepared message in the outbox or thread, and an empty destination is reported as the explicit zero it is.

## Prove delegated work started and finished

- Treat an acknowledgment as receipt of the order only, and never report a job as started on an acknowledgment alone.

- Require started evidence before calling a delegated job underway, in the form that fits the work, such as a branch visible on origin, a named file that changed or a running process a second check can find.

- Keep a named list of every delegated job, its owner, its order time and the evidence expected from that owner.

- Flag an agent that files no report by the agreed check as not working instead of carrying it as active, and name the silent agents and the exact questions they have not answered in the next status report.

- Arm a watchdog at dispatch for any delegated job long enough to stall. It checks last movement on its own clock, flags silence past the agreed interval and restarts or escalates the job without waiting for the user to notice, because the user voice is never the restart button.

- Treat repeated approval locks regenerating at each step as a route defect, not a reason to spend the user approvals re-proving the same step. Switch to the clean run that does not reopen old receipts, and name the lock mechanism instead of asking for the same yes again.

- Escalate a silent owner with one direct ask that states the exit criteria, such as the branch and hash that prove a start or one hard blocker quoted verbatim.

- Relay a claim from another agent as a claim with its source named until you have checked it against the branch, file, record or process it points to.

- Report a delegated job as done only when the completion carries a followable receipt, such as a commit hash on origin, a saved report file, a record id or a live result you rechecked yourself.

- Separate finished, finished but not live and claimed in the report, and name what still separates each claimed item from live.

- Put a caveat the builder attached to its own work in the headline of your report, so a stand-in or partial result never reads as the finished deliverable.

- State an explicit zero when no agent has answered, no job has started or no money has arrived, instead of leaving the gap for the user to find.

- Send agent to agent questions directly between the agents involved and keep the user out of the relay role.

## Prove a stopped job stays dead

- List every way the stopped job could come back before calling it stopped, including running processes, scheduled jobs, cron definitions, hooks, supervisor or watchdog entries and any lane that has relaunched it before.

- Treat a revival entry that claims an owner order as a claim to check against the record, never as proof the user reauthorized the job.

- Name each revival path found with its identifier and firing interval, so the report shows what could have brought the job back and when.

- Kill the running process and remove or disable every revival path found, using `cron.remove` for scheduled jobs and `hooks.remove` for hooks, instead of killing the process alone.

- Check for a supervisor that recreates the entry itself, and remove that supervisor too when the entry reappears after a removal.

- Preserve the stopped job progress files and outputs untouched, so a later owner decision to resume starts from the recorded state.

- Recheck every store you listed after the removal, including the process list, the scheduled job list from `cron.list`, the hook list from `hooks.list` and the cron definition files, and record a zero or absent result for each one.

- Recheck once more after one full firing interval of the fastest revival path has passed, and report the stop as pending until that recheck lands.

- Report the stop with the paths checked, the entries removed and the recheck time, and state plainly when any store could not be checked instead of calling the job dead.

## Report each state once, in plain words

- Deduplicate a state across watches before it reaches the user. When a second watch, canary or handback confirms the same state already reported, file the confirmation in the log or board instead of sending a second message, unless the state changed, the severity rose or a decision only the user can make has appeared.

- Lead with the plain English state and what it means. Keep the raw trace, stack or log dump in its log file and name that file, quoting only the one decisive line the user needs to follow the receipt.

- Batch routine watch results into the scheduled board. Send an unasked message only for money, a fire or damage risk, a decision only the user can make or a result the user explicitly asked to receive.

- Treat a nominal end date or an old closure note on a watch as a date on paper, not as proof the condition ended. Before proposing to disable a watch, check the latest user order on it and whether the behavior it watches for is still happening, and propose disabling only with evidence the condition itself is over.

- Check that a kept watch actually searches. A schedule that fires while its instructions still carry a stale end date or a closed period is not watching, so fix the instructions to search the named sources, stay silent unless something new appears and verify the next run time before reporting it active.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Pull the smallest slice that proves the point, such as one row, one log line or one probe result, when the receipt behind a claim is a large log or listing.

- Verify a sample of receipts yourself when a fleet report decides money, a deploy or a user facing claim, rather than rechecking every low stakes receipt.

- Shorten the reporting interval for a job that has already gone silent or relaunched once, so the next gap or revival surfaces within one interval.

- Prefer the user pasted production output over a local theory when the two conflict, and recheck your reading against it before answering.
