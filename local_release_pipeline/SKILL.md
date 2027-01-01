# Release build and ship pipeline

## Prove the product complete before signing or publishing

- Build the completion checklist before the build, one checkable list per bucket or lane, covering everything that was supposed to be built for the release and not only the parts already finished. Hand each list to the lane that governs that bucket and check items off only from receipts.

- Count components in three separate numbers and report all three, such as registered or listed, actually shipped in the payload, and actually executed in a real end to end run. A registry entry, a display only listing or a bound but treeless entry is not a working component.

- Run the assembled product on a real job the way a customer will, with every component the job depends on activated by the driving process that is supposed to activate it, and account for every component in the run report as executed, failed or not reached with the reason. A scan, build or test that reaches none of its tools has not run end to end however green its headline reads.

- Sign, notarize, publish or hand the user download commands only after the completion checklist passes. Preparing a publish script, a markdown plan or a download step for unfinished work is publishing non finished work in another form, so finish and prove the work first and deliver the finished artifact instead.

- Treat a public announcement the user has already made about the release as raising the bar, not as a deadline that lowers it. What the announcement points to must work end to end before the next version goes out.

- Treat a finished chunk as a chunk, never as completion. Report the count done against the full promised total with the remainder named, and read an order for the next chunk as the rest of the total unless the user names a smaller batch, because serializing the remainder into more chunks is not the order.

- Ship symbolic links in component trees as links on every installed device, never silently dropped or stripped by a packaging flag. A flagged link is checked for where it points and whether reading it sends anything anywhere, and that verdict decides keeping it, not the flag alone.

- Declare every external program a component needs inside the app itself, with an install button beside the declaration. A component that silently fails for a non-technical user because a dependency is missing is an unfinished component, and the dependency manifest is built from evidence inside each tree before the release checklist can pass.

## Measure headroom and freeze the tree

- Check free space on the target machine with the device bridge or `muse.exec` before any build, fold-in, model transfer or packaging run that writes gigabytes.

- Estimate the full write size of the job first, counting the source payload, the unpacked tree, build intermediates and the final artifact, and require free space above that total plus a working margin.

- Stop before the job starts when headroom is short, and report the free bytes, the estimated need and the shortfall instead of starting and failing partway through.

- List the large staged and build trees by size and give each one a flat verdict of clear, commit then clear, or keep, with the size beside it.

- Commit verified work in a staged tree to its local repo before clearing it, following the standing rule that work ends committed and a tree with no git metadata is a defect to fix.

- Move trees marked clear to the Trash for the user to review, and never hand the user a recursive delete command or delete owner data as part of a cleanup.

- Recheck free space after clearing and print the new figure as the receipt before the blocked job starts.

- Restart the blocked job only after the recheck passes the headroom requirement, and name the job and the recheck figure in the start report.

- Recheck free space at each stage boundary of a multi hour build or transfer, and pause the run at a stage boundary when free space falls below the remaining estimated need.

- Freeze the release tree before building, and record the version, git short hash, and target byte size range in the build report.

- Build each stage as its own step with its own exit check, and print a named success marker at the end of each stage, stopping the build when a marker is missing.

- Never chain the whole build into one long command joined by double ampersands, because a failing test in the middle can end the chain with no error shown.

- Guard any test inside a loop with an if statement so a nonmatching file cannot kill the loop.

- Check that every command in a diagnostic or build block exists on the target platform before handing it over.

## Sign every nested binary and build the manifest

- Find nested binaries by file content, not filename extension, and count them before signing.

- Sign every counted nested binary with the Developer ID identity, a secure timestamp, and the hardened runtime where the binary is an executable.

- Print the signed count and compare it with the found count before signing the app, and refuse the release when the counts differ or any single signing call fails.

- Sign the app last, after its contents are final, because any change to a bundled file after app signing invalidates the signature and restarts this section.

- Generate the bundle manifest only after trimming and signing are complete and the tree will not change again.

- Verify the finished manifest against the final tree, and print three counts for records kept, records dropped, and files present with no record, refusing the release when the third count is not zero.

- Check that the version reads the same in the app plist, the manifest, and the installer label before notarizing.

- Recompute the artifact hash and byte size after stapling, and use only those numbers in the ship report.

- Read a notarization rejection by grouping the log by error and by path before rebuilding, so a repeated signing error is fixed in the signing stage.

## Prove the build in the shipping layout and by launch

- Identify the account and bucket the live worker actually reads from before uploading anything, using a fingerprint only that account holds.

- Treat the same bucket name on another account as a different bucket, because a completed upload to the wrong account serves nothing.

- Confirm the target repo from the user naming before pushing anything, and state the repo and its visibility in the delivery report.

- Before accepting a report that a route, handler or binding was built, search the exact repo and commit that will deploy for that route path and binding name.

- Treat a builder report, a staged file or a created bucket as a claim until that search finds the code in the shipped repo, and name the gap plainly when the search comes up empty.

- Check the deploy config in the same repo for every binding the new code needs, and name any missing binding as a blocker before deploy.

- Run every suite in a fresh checkout of the exact PR head or release tree before reporting a count, and report counts only from that in-layout run.

- Install dependencies at the root the layout itself defines, then run the suites from that layout.

- Check that every module a suite imports is itself inside the PR or release tree, and name any missing sibling module as a failed proof.

- Verify each test command you hand over from the directory the user will run it in.

- Accept the build only from a fresh install of the downloaded artifact, launched by double click, with the app service answering and its daemon connected.

- Treat a shell spawn as a preliminary check only, because it runs with forced environment and a forced port and can pass while the real GUI launch fails.

- Capture the GUI launch output when the app shell discards it, by routing the launch through a logging wrapper or a log file the shell writes, and read that log before proposing a cause for an exit 1 failure.

- Name the exact open step when acceptance fails, and never roll the site pointer back or forward on an unaccepted build without saying which check failed.

## Mirror in serving order and probe the served artifact

- Keep the shell that holds the working auth profile for the whole mirror, because an environment token set in that shell can silently override the profile you just created.

- Mirror the versioned parts, launcher, manifest, signature and checksums first, and put the version pointer file last.

- Update the unversioned installer alias the download button uses in the same run as the versioned installer.

- Read upload tool output literally, because a success banner from your own script proves nothing when the tool underneath reported a local write instead of a remote one.

- Probe the live download endpoints after mirroring, and compare byte size, ETag or hash against the local build record.

- Probe a public download the way a stranger reaches it, with no login, no member session, and no special header.

- Call a public download shipped only when that stranger probe returns success with the exact byte size and hash from the local build record.

- Check status claims against the installed app tree, not a workspace copy or an earlier audit.

- Run one build at a time, and keep the full error output when a build fails.

- Warn that downloads stay closed while a finisher or mirror is mid-run, because a user testing mid-mirror pulls a mixed old installer and new parts and hits a hash failure.

- Call a release shipped only when the signing pin matches, the pointer is updated, the alias serves the new bytes and a fresh download probe matches, and otherwise name the exact step still open.

## Never bypass a release gate

- Stop the release when a gate tool, signer or check is missing from the checkout, because missing tooling is a blocker to fix and not a reason to set a bypass flag.

- Verify the packaged app signing certificate leaf matches the installer pin before building release parts.

- Treat a codesign-valid line as one check only, and confirm the archive is complete by size and internal offsets before signing.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Prepare the exact public page copy for review while verification is still pending, and flip the page only after the re-signed build passes the probe.

- Stage a finisher script that refuses to run when the rebuild is unfinished or the manifest names the wrong signer, so the mirror cannot start from a bad build.

- Stream or stage a large payload in verified parts from another machine when the target cannot hold the source and the artifact at the same time.

- Build in a tree that is already a git clone of the canonical repo, so the commit then clear pass takes minutes instead of a rescue pass.
