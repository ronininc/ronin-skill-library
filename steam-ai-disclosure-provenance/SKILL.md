# Steam AI Disclosure — The Code Carve-Out and the Provenance-Indirection Problem

Distilled from Tim Ruswick (@timruswick, indie game-dev educator, "made 30+ games since 2015") reel DhWOyKkzvfs (2026-12-24), a 44-second talking-head arguing that Steam's AI disclosure "has a loophole": the Content Survey asks about AI that creates **content players consume**, not AI that writes **code** — so, he says, you could clone a whole game with Claude and never disclose it, and assets made by AI-written code (a Python script that runs Blender) blur the line further. The core observation is **real and, since January 2026, written into Valve's form by name** — but the reel overstates two edges: runtime-generated assets are NOT exempt when an AI model does the generating (that is Valve's Live-Generated category, with guardrail duties), and "not disclosable" is not "legal" — a clone still runs into the Steam Distribution Agreement's no-infringing-content promise and ordinary copyright. Filed because the taxonomy and the indirection problem — *did the model make the asset, or write the code that made the asset?* — are exactly the provenance questions Ronin's own agent pipelines raise. Companion to `hybrid-video-code-pass` (code drawing on generated plates) and `agent-blender-scene-builder` (agents driving Blender by script).

## What the policy actually is (from Valve's documents, not the reel)

Steam's generative-AI disclosure lives in section 3 of the **Steamworks Content Survey**, completed before a game's store page and build go to review. Valve's current scope sentence:

> "We are aware that many modern game development environments have AI powered tools built into them. Efficiency gains through the use of these tools is not the focus of this section. Instead, it is concerned with the use of AI in creating content that ships with your game, and is consumed by players. This includes content such as artwork, sound, narrative, localization, etc."

Two disclosable categories:

- **Pre-Generated:** content that ships with the game and is consumed by players, created with the help of AI tools during development. The developer describes the implementation in detail; much of it is published on the store page. Valve reviews the output like all other content — including the Distribution Agreement promise that the game contains no illegal or infringing content.
- **Live-Generated:** content created with the help of AI tools **while the game is running**. Everything above, plus the developer must describe the guardrails preventing illegal content; Steam added a player reporting overlay for it. Live-Generated Adult Only Sexual Content is not shipped at all.

**History that decides the grading:** the original January 9, 2024 announcement defined Pre-Generated as "any kind of content (art/**code**/sound/etc) created with the help of AI tools during development" — code was named. In **January 2026** (spotted 2026-01-16 by GameDiscoverCo; reported by Game Developer / VGC / PC Gamer), Valve rewrote the form: code helpers were named as the example of what does **not** need citing, and in the same edit the scope **expanded** to cover the store page, Steam community assets, and marketing materials. The form's question now reads: "Does this game use generative artificial intelligence to generate content for the game, either pre-rendered or live-generated? This includes the game itself, the store page, and any Steam community assets or marketing materials." The 2024 announcement post was never corrected and still ranks first in search — the source of half the public confusion, including some of this reel's framing.

## Claim grades (reel vs record)

| Reel claim | Grade |
|---|---|
| "Steam's AI disclosure doesn't count code — they're saying you do not have to disclose code" | **Verified** — under the current form. The January 2026 rewrite names code-helper software as the thing you leave out, and the living documentation's content list (artwork, sound, narrative, localization) omits code. Fine print the reel skips: the January 2024 announcement *did* name code; the carve-out is a deliberate 2026 edit, not an original oversight. |
| "You could theoretically clone an entire game with Claude and not disclose it" | **Partly true — the disclosure half only, with the legal wall omitted.** Narrowly: if AI wrote only the code and no player-consumed content is AI-made, section 3 doesn't ask. But (a) any real clone's art, sound, or text trips Pre-Generated immediately; (b) disclosure is not permission — the developer separately promises Valve the game holds no infringing content, Valve reviews AI output like all content, and products must meet the content rules "regardless of whether it is disclosed"; (c) copying a game's expression/assets is infringement under ordinary copyright no matter what a survey asks (mechanics and ideas are not protected; expression is). "Not disclosed" ≠ "got away with it." |
| "The way it makes assets is through code — Claude generates a Python script that then runs in Blender to generate the asset" | **Verified as a workflow** — this is the standard agent-Blender route (and Ronin's own lanes work exactly this way). |
| "Slippery slope: did it create the asset or did it write the code that created the asset?" | **Partly true as a framing; cleaner in the text than the reel admits.** Valve's test attaches to the **content**, not the keystrokes: a shipped model "created with the help of AI tools" is Pre-Generated even when the help arrived one step removed as a script. The genuinely murky zone is narrower — a general-purpose generator written long before, deterministic output, heavy human authorship layered on top. The plain script-to-Blender case reads as disclosable on the honest reading. |
| "Some people are shipping games that generate their assets on the fly because then they don't have to disclose" | **False as stated.** Live generation by an AI model is its own disclosure category (Live-Generated) with added guardrail duties. What escapes the label is not runtime generation — it is runtime generation **with no AI model in the loop**: ordinary procedural generation by conventional code, which was never an AI-disclosure event regardless of who or what wrote the code. The reel conflates the two. |
| Closing question: "If you only use AI for the code, but the code generates the art at runtime, do you have to disclose it at all?" | **The one genuine gap, and the reel lands it.** On the current text: AI-authored procedural code generating art at runtime involves no AI-generated content (the generator is code, out of scope; the output is produced by code, not by an AI tool) — arguably nothing to disclose under section 3. This is the real edge of the policy, and it is untested by any Valve statement found in this vetting. |

## License verdict

- **No code or weights artifact exists to license.** The artifact is a platform policy (Valve's Content Survey text and Steamworks documentation). Nothing is pinned, vendored, or shipped; the taxonomy is absorbed as method, which needs no license.
- **Claude** (the tool the reel name-checks) is Anthropic's proprietary hosted service under its own terms — incidental to the verdict; the same disclosure answer holds no matter which model, cloud or local, wrote the code, because the form classifies by *what the AI touched*, not which AI it was.
- **Blender** is GPL — a host application; scripts driving it are the developer's own work product under the normal Blender position. No issue for the pattern.

## Egress map

- **The disclosure itself is a filing to Valve** — process text you write about your pipeline; the descriptive part is published on the game's store page. Filing is a deliberate, developer-initiated disclosure, not telemetry.
- **The reel's premise route (cloud coding agent) is total egress by design** — your codebase and prompts go to the provider. Ronin's own code-writing lanes run on local brains; note carefully that this changes the *privacy* posture completely and the *Steam disclosure* answer not at all — the form cannot see the difference, which is itself a finding about what the label measures (provenance category, not data flow).
- **No hosted demo, no upload of Robbie material is involved in this artifact.** Nothing to refuse on that axis; the footage rule is untouched.

## Platform / filing constraints

- The survey is mandatory pre-review for anything shipping on Steam; the disclosure text lands in the store page's "About This Game" area and is public and archived — communities audit it against credits and asset provenance.
- The label is contested in the industry (Epic's Tim Sweeney has argued since November 2025 that AI tags "make no sense" for game stores), and disclosure volume is large (independent GYLD counts: ~33.9% of Steam releases through 2026-10-20 carried an AI disclosure). Treat the Steam form as one platform's floor, not as a definition of honest labeling.
- Ronin ships through its own site and Launcher, not Steam, today. This skillset's home is (a) any future Steam listing of a Ronin game or demo, and (b) Ronin's own labeling doctrine everywhere else.

## What Ronin already has vs the gap

- **HAVE — the indirection, in production:** `hybrid-video-code-pass` (a video model films a blank plate, code draws the exact detail — provenance already splits across model and code in one shot), `agent-blender-scene-builder` and the Blender lanes (the script-generates-the-asset case, verbatim), `show-the-build-proof-reel` (public proof discipline: shipped facts only).
- **HAVE — the stricter instinct:** Ronin copy doctrine already keeps the local/cloud split explicit even where a platform wouldn't require it (the #87 intake flagged a "#localai" tag sitting on a cloud-mix screenshot as a framing defect).
- **GAP (real):** no Ronin method file records a **provenance rule for shipped content**: which Ronin outputs count as AI-made when an agent's help arrived indirectly — model → script → asset, model → generator → runtime output, model → plate + code finish. Steam's form answers it for Steam by content-type; Ronin's own surfaces (site, store pages, marketing, client deliverables) have no filed rule, so each disclosure is currently improvised.
- **NOT A GAP:** a Steam listing process — nothing Ronin ships is on Steam today; the filing mechanics are a when-needed lookup, not a missing capability.

## Sovereign recipe

1. **Absorb the taxonomy as Ronin's labeling vocabulary.** Three buckets for any shipped output: **pre-generated** (AI helped make content that ships), **live-generated** (an AI model makes content while the product runs), **efficiency** (AI helped make the *means* — code, tooling, drafts that don't ship). Use Valve's words; they are the clearest public statement of the split.
2. **File the provenance rule on the strict reading.** For Ronin's own disclosures, AI help counts even one step removed: if a model wrote the script that generated the shipped asset, the asset is AI-helped content — the indirection does not launder provenance. Steam's form is the floor for Steam; Ronin's own channels disclose on this stricter reading, the same doctrine as the local/cloud split in copy.
3. **Log provenance per asset at build time.** Every shipped asset in a Ronin pipeline carries one line in its build record: direct-AI / via-code-AI / procedural-from-AI-authored-code / human. The hybrid-video and Blender lanes already produce the evidence; the log line is what was missing. This makes any platform's survey — Steam's included — a lookup instead of an investigation.
4. **Treat live generation as a design gate, not a label.** If a Ronin product ever generates content at runtime with a model in the loop, the Steam rule is the right shape anywhere: guardrails against illegal/infringing output and a user reporting path are designed in *before* ship, not disclosed after.
5. **Refuse:** the "clone it and don't disclose" play in full — non-disclosure under a survey is not a right to ship infringing work, and Ronin does not build on other people's expression; the conflation of procedural generation with AI generation (in either direction — claiming a disclosure exemption for model-at-runtime, or claiming AI credit for deterministic code); and any use of "not the focus of the form" as "it didn't happen" in Ronin's own records.

## Available connectors

- [Instagram](/opt/hatch/connectors/instagram/CONNECTOR.md) for reading the source reel and checking the returned permalink against the requested shortcode.
- Steamworks Documentation — Content Survey (partner.steamgames.com/doc/gettingstarted/contentsurvey) for the living policy text; Valve's January 2024 "AI Content on Steam" announcement for the superseded definition (read it knowing it is stale); GameDiscoverCo / Game Developer / VGC coverage (January 2026) for the form rewrite.

## Alternatives for better results

- For an actual Steam filing, re-read the Content Survey documentation the week of submission — Valve has rewritten this form twice in two years and the announcement post does not track the changes.
- Where a provenance call is genuinely borderline (AI-authored generator, deterministic output), disclose and describe the pipeline in the survey's own text box; the description field exists for exactly the cases the checkboxes flatten.
