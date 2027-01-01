# Pre-publication gate for public surfaces

## Show the full final version first

- Treat uploading, scheduling and publishing as the same gated step for non-blog surfaces. Never upload a video, schedule a post or push a public page before the user has seen the complete final version.

- Blog posts are carved out of this show-first hold. Follow the current blog rule in [AI Search Ranking](~/workspace/custom-skills/local-ai-search-ranking/SKILL.md), which allows approving and publishing blog posts and using autopilot settings, while site deploys and publish toggles for site pages stay behind the user tap for that change.

- Present the exact final asset and the exact final copy together, including the caption, description, title, thumbnail and end card. A summary, a script or a post-it note is not a review of the final version.

- Hold the item when the user has only approved an earlier cut. A changed crop, face, caption, licence line or claim needs a fresh look at the changed version before it moves.

- Report a held item as held. Never describe an uploaded or pushed item as still awaiting review after the fact.

## Inspect the reference before building

- Open and inspect every reference asset the user names before building anything from it. Record its aspect ratio and dimensions, its visual style and subject, and whether it carries an audio track, with the audio format and channel count when present.

- Build to the inspected reference, not to a remembered or assumed version of it. When the user names a style reference such as a hero video, the new asset matches that reference on orientation, framing, subject placement and sound unless the user ordered a difference.

- Never assume a reference is silent, vertical or centered on a person. Check the file itself and state what the check showed in the build report.

- Verify the finished asset against the same three facts before presenting it. Report any mismatch on aspect, style or audio as the headline, and rebuild instead of delivering a silent or wrongly oriented cut as done.

## Settle the build kind and presenter spec before building

- Assert no default identity for the build before the reference inspection above. A named reference or format overrides the standing default, so an unmasked presenter in the reference means no mask in the build, and a character ordered to look like the user means that likeness, never an overcorrected different face.

- Record the presenter spec from the reference and the order before generating, covering apparent age, speech pace and accent. Verify the finished cut against that spec and report a mismatch on age, pace or accent as a rebuild item, not as a detail for the user to catch.

- Settle whether the build is an edit of existing footage or a generated recreation before building. Ask that one question when the order does not settle it, because reordering or re-cutting clips that already exist is not a reanimation and does not satisfy an order for new generated footage.

- Treat source footage as motion reference only when a generated recreation is ordered. Index the exact maneuvers the user performed first, with timestamps and body shapes, then recreate those maneuvers on the ordered character and generate the whole piece in segments at the ordered length, with zero replayed source footage in the final.

- Rank source clips by actual action and lead with the strongest material. Never pad panels or duration with weak clips when strong clips can loop or the piece can run shorter.

- Keep the subject fully in frame in every panel and verify that on frame grabs before presenting. Never use a blind center crop that drops the subject out of part of the frame.

## Check identity and surface boundaries

- Use only the public identity the user named for that surface or build, currently the Hoid Dismas stage identity for Ronin Inc public material. Never put the user's own face, name or personal accounts on a public surface unless the user named that likeness or surface for that build.

- Keep personal accounts out of branding, purge and publishing work unless the user names a personal account for a specific change.

- Cut internal surfaces from public material. The CRM, the job board and rep or team operations never appear in ads, reels, captions, site copy or repo pages.

- Keep the local and cloud split explicit. Cloud brains the system routes to are cloud services. Only the router and the models the user runs on their own machine are local.

## Check licence and capability claims per product

- Read the licence wording for the specific product from its own licence file and from the user's latest ruling for that product before any public copy names a licence.

- Never flatten two products into one licence line, and never call a product open source unless its own licence file and the user's latest ruling for that product both say so. State each product under its own current ruling, because a licence that holds for one product does not transfer to another.

- Stop and surface the conflict when a licence file and the user's ruling for the same product disagree. Never silently flatten the tension into one wording. Never publish until the user resolves it.

- Keep every other public claim provable from a real source or a verified build state. Cut a claim you cannot source, or label it as analysis, rather than presenting it as a shipped fact.

- Check that a product framed as in progress is never presented as shipped, and that a release claim passes [Release pipeline verification](~/workspace/custom-skills/local_release_pipeline/SKILL.md) before it is repeated in public copy.

## Keep the monetization method off a public recap

- Treat a live stream, public post and spoken rundown as the same public surface. Tell the live what shipped as product facts only, such as the version live, the count traced and the proof that passed.

- Keep how money gets made off that surface until the user has made money from it and says otherwise in explicit words. That covers bounty filing method, per report submission strategy, tollbooth mechanics and any workflow whose value is that competitors do not know it yet.

- Read an order to tell the live or the audience what you did as permission for the shipped facts, never as permission to disclose the method behind them. When a recap item is method rather than product, leave it out and tell the user privately that you held it.


- Publish only the exact version the user saw, through the route [Social Publishing](/opt/muse/skills/social-publishing/SKILL.md) or the release gate names for that surface. Blog posts published under the blog carve-out above follow that blog rule instead.

- Read the published item back on the live surface. Compare the face, identity, caption, licence line and links against the reviewed version.

- Report any mismatch as the headline of the delivery report, with the live link and the exact line or frame that differs.

## Publish and read back

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Websites

- [YouTube Studio](https://studio.youtube.com/) for video uploads and scheduled releases. Carry only the reviewed final file, title and description into the browser task and verify the studio state it returns.

- [ronininc.org](https://ronininc.org/) for the live public site. Verify licence wording, identity and claims on the served page rather than in a local draft.

## Alternatives for better results

- Build the gate checklist into the delivery report for every public item, so the user sees the identity, licence and claim checks beside the asset instead of being asked to catch them.

- Keep one reviewed master copy of recurring licence and identity lines per product. Reuse it verbatim instead of redrafting it per post.
