# Release ship gate verification

## Identify the serving account first

- Identify the account and bucket the live worker actually reads from before uploading anything, using a fingerprint only that account holds, e.g. a named KV namespace id.
- Treat the same bucket name on another account as a different bucket. A completed upload to the wrong account serves nothing.
- Keep the shell that holds the working auth profile for the whole mirror. An environment token set in that shell can silently override the profile you just created.

## Put the work in the repo it belongs in

- Confirm the target repo from the user's own naming before pushing anything. Kingmaker public, kingmaker-private and kingmaker-os are different repos with different audiences; a push to the wrong one is rework the user has to catch.
- State the repo and its visibility in the delivery report. A file that exists in some repo is not evidence it landed where it was ordered to go.

## Check the shipped repo contains the claimed code

- Before accepting a report that a route, handler or binding was built, search the exact repo and commit that will deploy for that route path and binding name.
- Treat a builder report, a staged file or a created bucket as a claim until that search finds the code in the shipped repo. Work that never landed in the repo deploys nothing.
- Name the gap plainly when the search comes up empty; grade the job not landed rather than grading a different job that did land, e.g. a page edit or an upload.
- Check the deploy config in the same repo for every binding the new code needs; name any missing binding as a blocker before deploy.

## Prove it in the shipping layout

- Run every suite in a fresh checkout of the exact PR head or release tree before reporting a count. Proof run in a source tree or workspace copy does not transfer to the layout that ships.
- Install dependencies at the root the layout itself defines, then run the suites from that layout. Imports that resolve in a richer local tree fail with module-not-found errors once the user pulls only what the PR contains.
- Check that every module a suite imports is itself inside the PR or release tree. Name any missing sibling module as a failed proof, not a follow-up.
- Report counts only from the in-layout run; label any earlier source-tree run as preliminary. Never present source-tree counts as the proof for the PR.
- Verify each test command you hand over from the directory the user will run it in. A tool path right from a component folder can be wrong from the install root — resolve it from their working directory before delivery.

## Never bypass a release gate

- Stop the release when a gate tool, signer or check is missing from the checkout. Missing tooling is a blocker to fix, not a reason to set a bypass flag.
- Verify the packaged app signing certificate leaf matches the installer pin before building release parts. A valid codesign on the wrong certificate is a failed release.
- Treat a codesign-valid line as one check only. Confirm the archive is complete by size and internal offsets before signing — a truncated archive can pass an early check and fail at launch.

## Mirror in serving order

- Mirror the versioned parts, launcher, manifest, signature and checksums first; put the version pointer file last. A pointer updated early sends installers to parts that are not there yet.
- Update the unversioned installer alias the download button uses in the same run as the versioned installer. A versioned upload alone leaves the public button serving the old build.
- Read upload tool output literally. A success banner from your own script proves nothing when the tool underneath reported a local write instead of a remote one.

## Probe the served artifact before you say shipped

- Probe the live download endpoints after mirroring; compare byte size, ETag or hash against the local build record. Report the numbers you actually saw.
- Probe a public download the way a stranger reaches it: no login, no member session, no special header. An authenticated or gated probe proves nothing about the public path.
- Call a public download shipped only when that stranger probe returns success with the exact byte size and hash from the local build record. Any other status or size is a failed ship, whatever the upload or page report said.
- Check status claims against the installed app tree, not a workspace copy or an earlier audit. State plainly when an earlier status claim audited the wrong artifact.
- Run one build at a time; keep the full error output when a build fails. A truncated error tail hides the cause and invites a blind rebuild.
- Warn that downloads stay closed while a finisher or mirror is mid-run. A user testing mid-mirror pulls a mixed old installer and new parts and hits a hash failure that looks like a broken release.
- Call a release shipped only when the signing pin matches, the pointer is updated, the alias serves the new bytes and a fresh download probe matches. Otherwise name the exact step still open.

## Available connectors

- Connectors: `muse.connector_search`. Related skills: `muse.skill_search`. If nothing fits, set up a maintained API/MCP via [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md) or build a custom connector.

## Alternatives for better results

- Prepare the exact public page copy for review while verification is still pending; flip the page only after the re-signed build passes the probe.
- Stage a finisher script that refuses to run when the rebuild is unfinished or the manifest names the wrong signer, so the mirror cannot start from a bad build.
