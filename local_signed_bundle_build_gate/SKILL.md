# Signed bundle build and launch gate

## Freeze and sequence the build

- Freeze the release tree before building; record the version, git short hash, and target byte size range in the build report.
- Run the build in this order only: trim the payload, sign the nested binaries, sign the app, generate the manifest from the final signed tree, notarize, staple, then hand the artifact to the release ship gate.
- Print a named success marker at the end of each stage; stop the build when a marker is missing. A silent stage is a failed stage, not a passed one.
- Build each stage as its own step with its own exit check. Never chain the whole build into one long command joined by double ampersands — a failing test in the middle can end the chain with no error shown.
- Guard any test inside a loop with an if statement so a nonmatching file cannot kill the loop. (The Scripture Armor signing loop died twice this way: a grep on a non-Mach-O file returned nonzero and the chain stopped before signing ran.)
- Check that every command in a diagnostic or build block exists on the target platform before handing it over. (The macOS diagnostic block that called GNU timeout failed on the Mac — that command is not installed there.)

## Sign every nested binary and prove the count

- Find nested binaries by file content, not filename extension; count them before signing.
- Sign every counted nested binary with the Developer ID identity, a secure timestamp, and the hardened runtime where the binary is an executable.
- Print the signed count and compare it with the found count before signing the app. Refuse the release when the counts differ or any single signing call fails.
- Sign the app last, after its contents are final. Any change to a bundled file after app signing invalidates the signature and restarts this section.
- Read a notarization rejection by grouping the log by error and by path before rebuilding. (The 1.2.7 rejections repeated the same three errors across the bundled JDK and Ghidra binaries — unsigned, no secure timestamp, no hardened runtime — so the fix was in the signing stage, not the submitted artifact.)

## Generate the manifest from the final tree

- Generate the bundle manifest only after trimming and signing are complete and the tree will not change again. A manifest written earlier pins sizes and hashes of files that signing then changes or trimming then deletes.
- Verify the finished manifest against the final tree; print three counts: records kept, records dropped, files present with no record. Refuse the release when the third count is not zero or any kept record names a deleted file.
- Check that the version reads the same in the app plist, the manifest, and the installer label before notarizing. (The shipped 1.2.6 artifact still identified itself as 1.2.2 in all three places.)
- Recompute the artifact hash and byte size after stapling; use only those numbers in the ship report. Numbers taken before stapling describe a different file.

## Accept only on a real double-click launch

- Accept the build only from a fresh install of the downloaded artifact, launched by double click, with the app service answering and its daemon connected. A byte match, a codesign-valid line, or a shell spawn is not acceptance.
- Treat a shell spawn as a preliminary check only. It runs with forced environment and a forced port, so it can pass while the real GUI launch fails (as 1.2.7 did, while the user kept hitting a service-stopped exit 1 message).
- Capture the GUI launch output when the app shell discards it. Route the launch through a logging wrapper or a log file the shell writes; read that log before proposing a cause for an exit 1 failure.
- Name the exact open step when acceptance fails, e.g. manifest mismatch, daemon not connected, GUI launch exit 1. Never roll the site pointer back or forward on an unaccepted build without saying which check failed.

## Available connectors

- Connectors: `muse.connector_search`. Related skills: `muse.skill_search`. If nothing fits, set up a maintained API/MCP via [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md) or build a custom connector.

## Alternatives for better results

- Hand the stapled artifact to the release ship gate skill for the served-artifact probes, pointer flip, and alias check instead of repeating those checks here.
- Keep the failed notarization log and the build report with the release record, so the next build starts from the grouped errors rather than a fresh guess.
