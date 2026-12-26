# Blender-Anything — Phone Video to a Measured Blender Scene

Distilled from @asharasjad's reel DhVjAPztgKA (2026-12-24), a 51-second explainer re-posting a Dec 18 tweet by @Machinedelusion about **blender-anything** (github.com/TiElixir/blender-anything) — an MIT-licensed agent skill that turns a phone video of a real place into an editable Blender scene at true scale, with every object labelled **measured, estimated or guessed**. This is one of the rare intakes where the artifact itself is admissible: MIT code, ordinary local Python, no weights, no cloud of its own. The headline accuracy figure needs its basis stated plainly (below), and the one real egress is the driving agent's eyes. Companion to `agent-blender-scene-builder`, `blender-blockout-keyframe-video` (the inverse direction — blockout first, video second) and `video-to-mocap-rig`. Use when a real room, shop, facade or courtyard has to exist in Blender at real size — a set for reanimation, a digital twin, a floor plan with heights — from nothing but a walkthrough video.

## What it actually is (from the repo, not the reel)

- **An agent skill plus plain Python scripts** (TiElixir, repo created 2026-12-16; 2,262 stars / 186 forks at vetting). Packaged as a Claude Code plugin (marketplace install), but the folder is a standard `SKILL.md` skill — any agent that reads SKILL.md folders can drive it; only Claude Code has been tried by the author, with Claude Opus 5.5.
- **The loop:** frames → marks → solve → measure → build → light → compare, iterated. The agent extracts frames (ffmpeg), reads pixel positions of small unmistakable features (corners, screws, tile joints — 8–15 marks per frame across 20–40 overlapping frames) into a `scene.json`, and `solve_scene.py` (numpy/scipy) solves cameras and surfaces **jointly**, reporting a median pixel miss and a standard error per point. There is no bundled SfM engine and no neural reconstruction — the agent's vision is the marker, the solver is least-squares geometry.
- **Scale comes from one known size** — a floor tile, a brick, a door height — or from an optional second source: a robot vacuum's floor-plan screenshot (checked against, never trusted as the plan) or a LiDAR / RealityScan scan (PLY/OBJ/LAS; can check the solve, supply scale, or supply cameras). With no known size the solver itself prints **"SCALE IS A GUESS"** and sizes are relative only.
- **The evidence contract is the product.** Every built object is tagged via `evidence(obj, 'measured'|'estimated'|'guessed', basis, error_m)` into a `scene-evidence.md` table. "Measured" is defined strictly: the solver or a real triangulation placed it — not that it looks right. Guesses (anything never filmed) are labelled, never dressed as measurements.
- **Light is fitted, not eyeballed:** `fit_look.py` recovers the phone's per-frame exposure and lens haze, then colours are corrected against the footage with per-surface hue ratios. Cloth is simulated (`drape()` / `hang()`), never sculpted — folds are made to resemble, and the README says so.
- **Honest limits, from the author:** not one-click — a detailed room can take an hour or more of agent rounds; works badly on trees, terrain, water, crowds, mirrors and glass walls (use photogrammetry/Gaussian splatting there); the hero room went through several rounds of hand corrections and its camera path was refined for the demo.

## Claim grades (reel vs record)

| Reel claim | Grade |
|---|---|
| "Film your room and get a 3D copy of it" — an editable Blender scene from a phone video | **Verified** — repo, pipeline, worked examples (two synthetic scenes with known ground truth, plus the real hero clip) and a test suite all exist as described; output is ordinary selectable Blender geometry. |
| "The walls and furniture come out in very accurate real measurements" | **Partly true** — the method is real measurement (joint solve, per-point standard errors, cm errors in the evidence table). On the author's clean synthetic test films, typical position error is 0.8–1.6 cm with 24/24 cameras solved. On real footage the author's own number is room sizes within ~5% (see next row) — good, not survey-grade, and "very accurate" should never be quoted without the basis. |
| "In the creator's own example, room sizes landed within about 5% of a careful manual version" | **Partly true, basis narrower than it sounds** — the README's basis is ~5% agreement with **a careful hand-tuned solve of the same clip**, i.e. solve-vs-solve agreement, not a tape-measure ground truth. The reel's caption itself discloses "Accuracy figures come from its creator." No independent reproduction exists. |
| "It's a free add-on for coding assistants like Claude Code" | **Verified** — MIT, $0, Claude Code plugin install is two commands; the skill folder also works with other SKILL.md-reading agents, untested by the author (his words). Requires Blender 5, ffmpeg, Python 3.10+ on the seat. |
| "It works out where your phone was in each shot" | **Partly true** — cameras are solved for the marked frames jointly with the surfaces; on the real 33-second hero clip, 32 of 38 frames solved from rough guesses. Frames that share too little are reported "not solved" and the skill forbids placing them by eye — so "each shot" is the aim, not the guarantee. |
| "You tell it one real size, like a 60 cm floor tile, and it scales the rest according to it" | **Verified** — exactly the mechanism; one known dimension anchors the whole solve, and the solver flags itself when none exists. |
| "It labels every single object as measured, estimated or guessed" | **Verified** — the evidence table is a required deliverable of the workflow, with the strict definition above and a cm error where one exists. This labelling discipline is the artifact's most portable idea. |
| "Fabric and clutter on the floor are only approximate" | **Verified** — README concurs verbatim in substance: cloth folds, small clutter and patterns are made to resemble the original, not copied; anything never filmed is a labelled guess. |
| "Matches the lighting" (reel's framing of the result) | **Verified as mechanism** — per-frame exposure + lens-haze fit, colour corrected against footage; on synthetic tests exposure lands within 0.2 stops (night room) / 0.01 stops (courtyard) of the true value. Real-footage light quality is bounded by the footage itself. |
| Comment "ROOM" and he'll send the repo | **Funnel, flagged** — engagement bait, and unnecessary: the repo URL is printed on screen in the reel itself and the repo is public and complete. Refused as a source route; this skillset is taken from the repo directly. |

## License verdict

- **blender-anything: MIT — clean.** Code, scripts and the skill text, all under the one LICENSE file in the repo root (GitHub license field: MIT). Commercial use, forking, vendoring into Ronin method files, customer seats: all permitted with attribution. This is the adoptable artifact.
- **No weights ship.** There is no model to license — the perception is the driving coding agent's own vision, under that agent's terms (see Egress). Nothing in the pipeline phones a model API itself.
- **Dependencies are permissive:** numpy / scipy / Pillow (BSD-family) installed into a project-local `.venv`; ffmpeg and Blender 5 are seat tools. Blender is GPL as an application, but the skill only drives it (`blender -b -P`) — scenes and scripts produced are the user's, and nothing of Blender is linked into a Ronin payload. RealityScan (optional leg) is a separate third-party application under its own terms — not required, not part of this verdict.
- **Halfdesk** (a free third-party desktop GUI that wraps the skill, linked from the README) is a separate, unaffiliated product — **not vetted, not covered by the MIT verdict, not needed.** Terminal/skill route only.

## Egress map

- **The scripts themselves: zero egress.** numpy/scipy/Pillow geometry on local files; no network calls in the pipeline; working files stay in a scratch folder and only the .blend, renders, evidence table and .venv land in the project folder.
- **The one real egress is the agent's eyes.** The README states it plainly: the scripts run on your computer, but "your agent does see the frames it looks at, so its provider's privacy terms apply to them." Drive it with a cloud agent (Claude Code as packaged) and the frames of someone's home go to that provider. Drive it with a local brain under Kingmaker and the frames never leave the machine. **The egress decision is the choice of driver, not the tool.**
- **Footage of a home is personal data.** The skill's own standing orders to its agent are sound and are adopted with it: leave people out; replace readable screens, letters, photos and number plates with neutral stand-ins; do not upload or publish the footage or renders unless asked. Under Ronin's footage-is-reference rule, Robbie's personal videos are never fed to a cloud driver for this — local driver or not at all.

## Hardware / seat constraints

- **Seat spec:** Blender 5 (author tested 5.3; older untested), Python 3.10+, ffmpeg on PATH. Any OS Blender runs on; the optional RealityScan leg is Windows-only. No GPU requirement beyond what Blender rendering itself wants — the heavy cost is the driving agent's vision rounds, not local compute.
- **Time is the real budget:** a detailed room is an hour-plus of agent iterations (mark → solve → build → compare rounds). Quote it as a working session, never as a one-click conversion.
- **Footage discipline decides quality:** walk don't pan (parallax is the depth signal), move slowly, lights on, overlap every surface for seconds, include the floor and one known size, finish where you started. Blurred frames cannot be measured — no setting fixes bad input.

## What Ronin already has vs the gap

- **HAVE — agent-driven Blender building:** `agent-blender-scene-builder`, the Angelo fork work, `happwan-previz-to-final`, `small-model-3d-scene-gen`, `sculta-headless-3d`. Ronin can already build scenes from prompts, references and blockouts.
- **HAVE — the inverse pipeline:** `blender-blockout-keyframe-video` (#84) stages a grey blockout and lets a video model finish it. This intake is the opposite direction: real footage in, measured scene out.
- **GAP (real):** no Ronin method file covers **video → measured, true-scale scene reconstruction** — camera solving from footage with per-object provenance. Ronin's existing lanes start from imagination or reference; none starts from a tape-measure-grade record of a real place. Concrete homes for it: reconstructing a real training space at true scale as the stage for fight reanimation (the character work already demands the real room's dimensions), and digital-twin inputs — Armor's own spec has findings proven "inside the digital twin"; a phone walkthrough that yields a measured twin with an evidence table is a concrete way to build one.
- **GAP (portable pattern):** the **measured / estimated / guessed evidence table** is Ronin's receipt discipline applied to geometry — every number carries its basis and its error, and a guess is never described as a measurement. That contract ports to every Ronin lane that reports derived numbers, not just 3D.
- **NOT A GAP:** photogrammetry of organic subjects — the author himself routes trees/terrain/water/crowds to photogrammetry or Gaussian splatting, and Ronin's scan lanes already live there.

## Sovereign recipe

1. **Adopt the artifact — pinned, read, then vendored.** MIT permits it outright. Pin the vetted commit, read the scripts before first run (standard supply-chain hygiene — `scan.py` and `solve_scene.py` are the big files), and vendor the skill folder into the Ronin library as this skillset's working copy. No plugin-marketplace auto-update channel; updates are re-vetted like the Bob re-vet.
2. **Drive it locally.** The pipeline's only egress is the driver's vision, so the driver is a local brain under Kingmaker (or a seat where the footage is the client's own and they accept their agent provider's terms in writing). Personal footage of Robbie's spaces: local driver only, no exceptions — the footage-is-reference rule governs.
3. **Keep the evidence contract verbatim.** measured / estimated / guessed with basis + cm error is a required deliverable of every run, and the summary reports main sizes with errors, what set the scale, and what is still wrong. A run that returns a scene without its evidence table is not done.
4. **Film to the discipline.** Walkthroughs shot for reconstruction follow the author's five rules (walk, slow, lit, overlap, floor + known size, close the loop) — file them with the job, because input quality is the accuracy ceiling.
5. **Quote accuracy with its basis.** Ronin copy may say "within ~5% of a hand-tuned solve on the author's real test clip; sub-2 cm typical position error on his synthetic tests" — never "survey-accurate" and never the 5% without its basis. An independent local run on a measured room is the only upgrade path for the claim.
6. **Refuse:** the comment-"ROOM" funnel (the repo is public); the Halfdesk wrapper (unvetted third-party, unnecessary); any cloud-agent run over personal footage; and the reel's "very accurate" as copy. Also refuse the method where it doesn't fit — mirrors, glass, foliage, crowds go to the photogrammetry lanes, as the author himself directs.

## Available connectors

- [GitHub API (raw REST)](/home/hatch/workspace/custom-connectors/custom.github-api/CONNECTOR.md) for reading the repo of record — metadata, tree, README, SKILL.md and LICENSE were all read through it for this vetting (one lane, read-only).
- [Instagram](/opt/hatch/connectors/instagram/CONNECTOR.md) for reading the source reel and checking the returned permalink against the requested shortcode.

## Alternatives for better results

- Add a scan when one exists: a phone LiDAR PLY or a vacuum-map screenshot costs minutes and converts the solve's weakest numbers into checked ones — the author's own hero room was verified exactly that way (wall angle 19° in the solve vs ~18° on the map; map scale agreed with the tiles to ~5%).
- For a room that must be right (a set, a twin a customer pays for), run the author's two synthetic examples first on the seat — their ground truth is known, so the seat's install proves itself before real footage is trusted to it.
