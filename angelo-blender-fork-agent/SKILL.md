# Angelo — AI-Agent Blender Fork (Half-Size, Engine Live-Link)

Distilled from @asharasjad reel DhSiyYGh8Zk (2026-12-23), a 44-second GitHub-repo alert for **Angelo 3.2** (call-me-sensei-app/angelo): a full Blender fork with a built-in agent, a parametric CAD kernel, face capture and two-way live links to Unreal/Unity/Godot, marketed as installing at half of stock Blender's size and rendering ~1.45× faster on Macs. The fork is real, actively developed and honestly licensed (GPL, like Blender itself) — but the reel's two headline numbers appear nowhere in the vendor's own release record, the spoken script garbles the size figure, and the version it promotes was superseded within two days. The absorbable value is architectural: agent-native DCC tool exposure, recorded zero-token macros, and lazy-load footprint discipline. Companion to `agent-blender-scene-builder`, `sculta-headless-3d` and `bob-rattle-3d-engine` (the other Blender-lane verdicts). Use when a Blender-fork or agent-in-DCC claim needs grading, or when designing how Kingmaker's agent should sit inside a 3D tool.

## What it actually is (from the primary sources, not the reel)

- **A genuine, full Blender fork.** Repo `call-me-sensei-app/angelo` (org "Call Me Sensei"; changelog copyright holder **Hyperbond Studio Pte. Ltd.**), created 2026-10-20, ~1.45 GB source tree, 652 stars / 54 forks at vetting, pushed daily. Angelo 3.2.0 (2026-12-21) is based on **Blender 5.3.1** and keeps Blender's modeling, rigging, animation, simulation, rendering, compositing, tracking and video tools, installing side-by-side with stock Blender under its own settings/caches.
- **The "built-in agent" is a harness connector, not a bundled brain.** Angelo exposes its scene tools (MCP + CLI) and lets the user connect external coding-agent harnesses and model providers: Claude Code, Codex, DeepSeek Harness, Qwen Code, MiniMax Code, Kimi Code, Gemini (Google sign-in via Antigravity CLI), Grok — or a **local model server** (Ollama / LM Studio / vLLM). Approvals stay in Angelo. Nothing about the agent is self-contained intelligence; it is a well-built tool surface waiting for a brain the user supplies.
- **What 3.2 actually added** (CHANGELOG, 2026-12-21): Live-Link v2 — bidirectional sync of transforms, MaterialX shaders, rigs and cameras with open Unreal, Unity and Godot editor sessions; a parametric **B-Rep/NURBS CAD kernel** (OpenCASCADE-accelerated; fillets, chamfers, shelling; STEP AP214, IGES 5.3, 3DM exchange); **facial capture** — webcam ARKit-52 estimation, audio-to-ARKit-52 lip-sync, VMC tracking, VRM 1.0 preview with SpringBones; 3DGS editing; and whole-app size/speed work.
- **The size mechanism is real, the number is not in the record.** 3.2's changelog says installed footprint was "cut by more than half" via packed shipped bytecode, on-demand loading for OpenUSD/Hydra/Cycles OSL, a VTK-free OpenCASCADE build and leaner release binaries. The exact **458 MB vs 953 MB** figures from the caption appear in neither the changelog nor the vendor's site pages checked. The reel's **spoken** line is worse: it says 3.2 "installs at nine hundred and fifty-three" — attaching stock Blender's number to Angelo and dropping the 458 figure entirely. Caption and narration contradict each other; only the caption's direction matches the changelog.
- **The speed figures are vendor self-measurement, unanchored.** "21% faster startup, ~1.45× faster rendering on Macs" appears in no changelog entry — 3.2's notes say only "speed up startup, EEVEE and Cycles." The vendor's current homepage markets *different* numbers (1.55× EEVEE Next, 1.18×–1.28× Cycles MetalRT), which tells you these figures are per-release marketing, not a stable measured property. The reel itself concedes "these numbers are the team's own measured on Apple hardware." No independent benchmark was found.
- **Release velocity is a fact of its own.** 3.2.0 shipped 2026-12-21; 3.3.0 and 3.3.1 on 2026-12-23; 3.3.2 on 2026-12-24 — the version this reel promotes was two versions stale when the reel was a day old. The repo is ~2 months old and the site already roadmaps 4.0/5.0. That cadence is either remarkable throughput or AI-generated feature churn; either way it is not a stability profile to build a production lane on without a pinned, locally verified build.

## Claim grades (reel vs record)

| Reel claim | Grade |
|---|---|
| Angelo 3.2 is a free, open-source Blender fork with a built-in AI agent | **Verified** — real repo, full Blender fork on 5.3.1, GPL-3.0-or-later whole program (its own files mostly GPL-2.0-or-later); agent = native scene-tool surface (MCP/CLI) with connectable harnesses and local model servers. "Free" is true; the agent's intelligence is bring-your-own. |
| Installs at 458 MB versus Blender's 953 MB ("half the size") | **Partly true / exact figures unverified** — the 3.2.0 changelog confirms footprint "cut by more than half" with named mechanisms (packed bytecode, on-demand OpenUSD/Hydra/OSL, leaner binaries); the specific 458/953 numbers appear in neither the changelog nor the vendor site pages checked, and no GitHub release assets exist to weigh (distribution is via the vendor site). |
| The spoken line: version 3.2 "installs at nine hundred and fifty-three" | **False as spoken** — the narration attaches the 953 figure to Angelo itself, contradicting the reel's own caption (458 Angelo vs 953 Blender) and its "half the size" headline. A garbled script, but as delivered it states the opposite of the claim. |
| ~1.45× faster rendering and 21% faster startup on Macs | **Unverified** — vendor self-measurement (the reel says so), absent from the 3.2.0 changelog, which claims only qualitative startup/EEVEE/Cycles speedups; the vendor's current homepage markets different multipliers (1.55× EEVEE Next, 1.18×–1.28× Cycles MetalRT). No independent benchmark found. Treat as unmeasured until a local PP/TG-style render test on our seat says otherwise. |
| Size/speed achieved "with compiler tuning and by loading heavy parts only when you need them" | **Verified** — matches the changelog's own account: packed bytecode, on-demand loading of OpenUSD/Hydra/Cycles OSL, VTK-free OpenCASCADE, leaner binaries; later versions extend the same lazy-init pattern (FFmpeg/OpenVDB/USD deferred to first use). |
| Adds engineering-style modeling (CAD) | **Verified** — parametric B-Rep/NURBS kernel, OpenCASCADE-accelerated, with lossless STEP AP214 / IGES 5.3 / 3DM exchange (3.2.0 changelog). |
| Adds face motion capture | **Verified** — webcam ARKit-52 estimation, multilingual audio-to-ARKit-52 lip-sync, VMC motion tracking (3.2.0 changelog). |
| Live links to Unreal, Unity and Godot | **Verified** — Live-Link: bidirectional transform/MaterialX/rig/camera sync with open editor sessions of all three engines (3.2.0; v2 in 3.3.0). |
| Comment "ANGELO" and he'll send the repo | **Funnel, flagged — and leaky** — comment-keyword engagement bait for a link that is on screen in the reel itself (`github.com/call-me-sensei-app/angelo` is legible in the footage). The gate is pure theater; go to the repo directly. |

## License verdict

- **Program: GPL-3.0-or-later for the whole** (GitHub detects GPL-3.0; README: Angelo's own files mostly `GPL-2.0-or-later`, some tests Apache-2.0, all compatible with the whole) — exactly Blender's copyleft position. Internal use is unrestricted; **redistributing a modified build carries full GPL source obligations**, same as Blender.
- **Trademark carve-out:** the Angelo name and logos are **not** GPL-licensed — distributions of modified builds must use their own name and logo (TRADEMARKS.md).
- **Site/repo discrepancy, noted:** angelo.studio's description line calls it "free GPL-2.0"; the repo's own license text says GPL v3 or later for the program as a whole. Trust the repo.
- **No weights to license** — the agent runs on harnesses/models the user connects, each under its own terms (Claude/Codex/Gemini subscriptions, API keys, or local models under theirs).

## Egress map

- **Core app:** a local desktop DCC. Scene work, rendering, CAD, mocap and the local Image-to-PBR-style tools run on the machine; local model servers (Ollama/LM Studio/vLLM) keep the agent loop local too.
- **Agent connections are the egress dial:** connect Claude Code / Codex / Gemini / a cloud harness and your prompts and scene context flow to that provider under its terms — Angelo is the tool surface, not a privacy boundary. Nothing in the fork makes a cloud harness sovereign.
- **Cloud generation storefronts inside the app:** Media Studio routes image/video/3D generation to fal / BytePlus model catalogs (Seedance, Veo, Kling, Tripo, Meshy, Hunyuan…) through the **user's own API keys**, with prices shown before generation — pay-per-call cloud egress, user-keyed, off by default until configured.
- **Sign-ins and uploads:** Fab signs in through a private Chrome profile; the bug-report flow opens a vendor web page with system details (OS, GPU, versions) prefilled — user-initiated, but it is data leaving the machine by design. Gemini connections deliberately isolate credentials per-connection instead of touching the OS keyring (a good pattern, noted in 3.2's Fixed list).
- **Update channel:** the app surfaces update notices generated from its changelog — assume a periodic version check against the vendor's site. Pin and firewall accordingly if ever trialed.
- **Distribution:** no GitHub release assets; installers come from angelo.studio (Linux beta is a minisign-signed x86-64 tar.xz, glibc 2.28+). A vendor-site-only binary channel is a supply-chain fact, not a disqualifier — verify signatures/hashes before any seat trial.

## Hardware / seat constraints

- macOS, Windows and Linux builds; the speed story is **Metal-specific** (dynamic swapchains, MetalRT) — the reel's numbers are Apple-hardware numbers and say nothing about other seats.
- Linux is beta, x86-64 only in the documented tarball — no ARM Linux path in the record checked.
- A Blender-class workload still wants a real GPU and RAM; halving the *installer* does not halve the *runtime* appetite. The fork's memory work (compressed undo, idle texture pools) helps at the margins.

## What Ronin already has vs the gap

- **HAVE — agent-driven Blender:** `agent-blender-scene-builder` drives stock Blender piece by piece; `blender-blockout-keyframe-video`, `video-to-mocap-rig`, `limbkit-blender-limbs`, `humanoid-3d-character` cover the character/mocap/limb lanes; `sculta-headless-3d` and `bob-rattle-3d-engine` cover headless agent modeling. Angelo does not fill an empty seat.
- **HAVE — the harness doctrine:** Kingmaker already treats brains as swappable behind a governed tool surface; Angelo's provider-connector design (harness outside, approvals inside the app) is the same shape, independently arrived at — confirmation, not a gap.
- **GAP (pattern only):** two ideas worth taking. (1) **Zero-token macros** — Angelo records verified agent sequences and replays them across asset batches at zero LLM cost (3.1); Kingmaker's method-file loop aims at one-shotting deliverables, and a record/replay macro layer over proven runs is the same instinct mechanized. (2) **Footprint discipline** — packed bytecode + lazy first-use loading of heavy modules is directly transferable thinking for the Armor/Launcher payload problem, where installed size is a standing fight.
- **NOT A GAP:** a new DCC. Stock Blender + the existing lanes are upstream-stable; swapping the seat to a two-month-old fork for unverified speed multipliers would trade a known base for marketing numbers.

## Sovereign recipe

1. **Absorb the tool-surface pattern, not the fork.** An agent that works *inside* the DCC — native scene tools over MCP/CLI, approvals held by the app, a warm worker daemon for headless calls (Angelo 3.3.2 added exactly that) — is the right shape for Kingmaker's Blender lane. Keep building it on stock Blender, whose release cadence and provenance we can pin.
2. **Steal the zero-token macro idea for the method loop.** When an agent run is verified end to end, record its tool sequence as a replayable macro; batch replays run with no model in the loop. That is recursive learning with a receipt, and it belongs in the Kingmaker lane regardless of Angelo.
3. **Apply the footprint discipline to our own payloads.** Packed bytecode, deferred first-use initialization of heavy subsystems, on-demand module loading — the mechanism behind the one Angelo claim that fully checks out ("more than half" per its own changelog) — is a checklist for Armor/Launcher size work.
4. **Watch, don't adopt.** Angelo is a legitimate GPL fork moving at an unsustainable-looking cadence. Re-vet at a pinned tag only if a specific capability (Live-Link two-way sync, the CAD kernel) becomes a named need the stock-Blender lanes can't meet — and then only with a local build or signature-verified installer, a local model server as the agent brain, and cloud generation surfaces left unconfigured.
5. **Refuse:** the 458/953 and 1.45×/21% figures for any Ronin copy (unverified vendor numbers, one of them garbled in the reel's own narration); the comment-keyword funnel (the URL is on screen); any seat swap based on a 44-second promo; and the framing that a connected cloud harness inside a local app is a local AI — the egress follows the harness, not the host app.

## Available connectors

- [Instagram](/opt/hatch/connectors/instagram/CONNECTOR.md) for reading the source reel and checking the returned permalink against the requested shortcode.
- GitHub API connector (`custom.github-api`) for the repo of record: `call-me-sensei-app/angelo` — README, CHANGELOG.md and LICENSE are the primary sources; the vendor site (angelo.studio) is marketing and graded as such.

## Alternatives for better results

- Any speed or size claim that would move a Ronin seat gets a local test on the Studio first: stock Blender vs the pinned Angelo build, same scene, same render, installer and installed sizes weighed — never a creator's or vendor's multiplier.
- For engine live-sync needs, price the stock route first (Blender's own USD/MaterialX exchange and existing bridge add-ons) before pricing a fork adoption.
