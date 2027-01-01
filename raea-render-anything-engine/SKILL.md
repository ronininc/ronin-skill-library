# RAEA — Render Anything Engine: One Composition, Every Output, Checked by the Machine

Distilled from @0xsojalsec (Md ismail Sojal) Instagram post DhfBjWPDBxS (posted 2026-12-28 00:00:44, permalink verified against the shortcode before anything was read; 584 likes / 2 comments at fetch). The post is a single promotional screenshot of the raea.io landing page (v0.2.0 badges) plus a caption; there is no video, no transcript and no demonstration in the post itself. Every grade below rests on the repo the caption links — github.com/shinyobjectz/raea, read at main commit b93fc4a and at the `raea-0.2` branch, which is the version the post actually shows. Nothing was installed or run during this intake.

**Name collision, flagged first:** RAEA (Render Anything Engine, by Shane Murphy / shinyobjectz) is NOT JuneYaooo's "rea-video" already filed as `rea-video-delta` (Apache-2.0 VIDEO.md breakdown format). Different product, different author, different license. Do not wire one when the other is meant.

## What it is (from the repo, not the post)

A composition is a code file that draws a frame for a given moment. In 0.2 that file is a React + TypeScript component (Remotion-shaped API: `Composition`, `useCurrentFrame`, `interpolate`, `registerRoot`); the engine underneath is Rust — Bevy 0.20 for 3D, a WGSL kernel language, V8 for the JS seam, hardware encode where the machine has it. From the one file:

- `raea render hello.tsx -o hello.mp4` — video / motion graphics export on the local GPU, no browser.
- `raea render … -o frame.png --frame 45` — one frame rendered for an agent to look at.
- `raea play game.tsx` — the same composition played live as a game; `raea export-game` exports it as its own program.
- `raea page` (0.3) / scene verbs — the scene as a web page or a walkable 3D scene.
- `raea cut` — footage cut by what is said in it (pick lines, not timecodes; captions follow the recut).
- `raea check file.mp4` — the rendered output held against a quality floor: clipped text, low contrast, unsafe areas, freezes, loudness.
- Parametric variants: one file reads its text, prices and sizes from data and renders every version and size (`--all`); shared parts are drawn once and reused across variants.
- Agent surface is the product surface: the installer drops agent skills into `~/.claude/skills`, an MCP server (`raea mcp`), and everything the engine draws stays queryable as data, so an agent renders, inspects and fixes without a person in the loop.

**Version warning — the post is already stale.** Main is now 0.3, rewritten from the start: Solid + Three.js instead of React, and 0.3 cannot run 0.2 React projects (the 0.2 code lives on the `raea-0.2` branch). Only in 0.2: the desktop app, the hand-edit timeline, moving 3D parts by hand, Bevy plugins and Blender support, playable ad exports, and local folder/Photos content search. Any Ronin use pins a version and a branch first; "RAEA does X" without a version is not a claim.

## Claim grades (post vs record)

| Claim | Grade |
|---|---|
| "RAEA solves the biggest flaw in AI creative coding" | **Unverified vendor claim** — promotional framing in a third-party repost. The mechanism it points at (agents render and visually inspect their own output instead of generating blind) is real and documented in the repo; "biggest flaw" and "solves" are ad copy. |
| "Build videos, motion graphics, 3D scenes, and playable games using just React & TypeScript rendered locally on your own GPU" | **Partly true** — verified for 0.2 as the *authoring* surface: React/TS compositions, Bevy/R3F 3D, `raea play` / `export-game`, local GPU render and export. Not "just" React/TS underneath (Rust/Bevy/WGSL engine), and false for current 0.3, which dropped React for Solid. |
| "AI agents can now render and visually inspect their own work, turning blind code generation into a real creative loop" | **Verified** — 0.2 README: render a single frame "for an agent to look at," everything drawn "stays queryable as data, so an agent can render a frame, look at it, and fix what's wrong without a person in the loop"; shipped agent skills + MCP server implement it. |
| "Local GPU rendering & export" / free, no account | **Verified for the engine** — README: free, needs no account, renders on your own GPU. Fine print: the 0.2 app sold Pro (cloud storage, cross-machine search, publishing) and Team tiers, so "free" is the engine, not the whole product. |
| "Your editor just became a game engine and a video studio" | **Partly true, ad claim** — it is a composition engine with live play and game export, not a general game engine in the Unreal/Unity sense (no world editor, no asset pipeline of that class; 0.3 removed even the 0.2 hand-editing surfaces). |
| Screenshot badges: FSL-1.1-ALv2, v0.2.0, macOS Apple Silicon / Linux x86_64 / Windows x86_64 | **Verified** — LICENSE file read directly (FSL-1.1-ALv2, © Shane Murphy); platform badges match the 0.2 README and its install routes. The 0.2 README itself warns the app "is unstable for now, especially on Linux and Windows." |
| Main-branch numbers: 180 frames in 0.8s; 12 ads in 36.5s vs Remotion 12m08s / HyperFrames 14m22s; 0.3 ad in 2.1s vs 5.3s, 70 MB vs 328 MB download | **Unverified vendor claim** — the vendor's own benchmark on an M5 Pro, self-measured, not reproduced in this intake. The benchmark page's own caveat: a script made for one campaign could have the rival tools share parts too — the speed comes from shared-part caching across variants, which is a method, not magic. |
| Comment thread | No funnel in the caption (a bare GitHub link, obfuscated as "github. com"). Of 2 comments, one asks "But the quality?" — unanswered — and one is a bare number ("54165"), noise. The post itself is a promotional repost by an account that is not the author. |

## License verdict

**FSL-1.1-ALv2 — source-available, NOT open source.** Read from the LICENSE file, not the badge: use, copy, modify and redistribute for any purpose *except a Competing Use* — making the software available in a commercial product or service that substitutes for it or offers substantially similar functionality. Internal use and professional services to a licensee are named Permitted Purposes. Each version converts to Apache-2.0 on the second anniversary of its release. Consequences for Ronin:

- Using the `raea` tool itself, internally or to produce client work, sits inside the license's own permitted purposes.
- **Vendoring its code, or building a Ronin render product on it, is barred** until the specific version's Apache conversion date. The sovereign recipe below is clean-room method only, on Ronin's own parts.
- Third-party parts and the sample films carry their own licenses (the `raea-films` sources are Apache-2.0; vendor crates are listed in `vendor/vendor.toml`).

## Egress map

- 0.2 README, stated plainly: "raea sends nothing on its own: no telemetry, crash reports or update checks." `RAEA_OFFLINE=1` refuses all network. (The 0.2 desktop *app* did announce updates and self-update on Mac — engine ≠ app.)
- What reaches the network is what the user asks for: a remote URL inside a composition, a model downloaded on first use, a `raea gen` step on a provider the user holds a key for, and `raea bug`, which sends a scrubbed bug report (paths, emails, keys stripped; `--dry-run` prints it first) to raea's server.
- The AI itself is bring-your-own: the user's own agent (Claude, ChatGPT, Kimi, or a local model, per the 0.2 README) writes the code. Egress is therefore whatever that agent's route already is — RAEA adds no model egress of its own.

## Stack-first: what Ronin already has vs the gap

- **HAVE — `scene-as-code-vfx` (Vork):** the same core loop — agent writes the scene as code, local GPU renders, agent looks at the frame, fixes the code — for 3D/VFX shots, Slang shaders included. RAEA's inspect-loop is not new to Ronin.
- **HAVE — `code-animation-studio-stack`:** Remotion (React components rendered frame-by-frame — RAEA 0.2's exact authoring shape) + three.js + GSAP + Manim + WhisperX + FFmpeg as one agent-operated pipeline. The video leg already exists as separate owned parts.
- **HAVE — `hybrid-video-code-pass`:** render → inspect → fix, with a decode-and-verify gate — but scoped to exact detail on generated plates, not to whole renders.
- **HAVE — the Blender lanes and generative-video lanes** for 3D and footage respectively.
- **GAP (real, three parts):**
  1. **One composition, every output kind.** No filed Ronin method treats a single code file as the source for video, motion graphic, 3D scene, playable game and web page at once, with data-driven variants (text/prices/sizes from a table, every size rendered in one pass, shared parts drawn once). Ronin's lanes are per-medium pipelines; the variant-matrix discipline is unfiled.
  2. **The check gate as a standing floor.** `raea check` — clipped text, contrast, safe areas, freezes, loudness, held against the brief's goals when the agent's turn ends — generalizes Ronin's per-shot verifiers into one output-QA gate every render passes before delivery. Unfiled as a general gate.
  3. **Cut by words.** WhisperX word timings are in the stack; the edit rule built on them — pick lines not timecodes, captions re-derive from the cut automatically — is not filed as a method.

## Sovereign recipe (absorb the method, never the code)

1. **One composition per piece, data outside the code.** A Ronin render's text, prices, sizes and openings live in a data table; the composition reads them. One change re-renders every variant; never hand-edit 12 copies of an ad.
2. **Cache by part, not by file.** When variants share segments, render each unique segment once and assemble. This is the whole of RAEA's benchmark advantage, and it is a scheduling rule, not an engine feature — Remotion/FFmpeg lanes can adopt it today.
3. **Build the check gate.** Before any Ronin render is delivered: decode the export and machine-check clipped/overflowing text, contrast of burned-in type, safe-area violations, frozen-frame runs, and loudness. A render that has not passed the gate is an unverified claim, same standing as the hybrid pass's decode-verify rule — now applied to whole outputs, with the brief's goals as the floor.
4. **Cut by words on footage work.** Transcript with word timings first (WhisperX, already in the stack); the edit decision is a line selection; captions generate from the selected lines, never hand-timed after a recut.
5. **Agent surface = product surface.** Any Ronin render tool ships with: a single-frame render verb for agent inspection, output queryable as data (not just a file), and a skill file that teaches an agent to write, render and check the work. If an agent cannot inspect it, it is not done (tool-wiring doctrine).
6. **RAEA itself:** permitted as a *tool* under its license for internal and client production work, but installing it is a seat decision for Robbie — not installed in this intake. Its code is never vendored, and no Ronin product is built on it before the pinned version's Apache-2.0 conversion date.

## Walls

- Version churn is the headline wall: 0.3 broke 0.2 projects outright and removed features the post advertises. Pin version + branch, or do not depend on it.
- Vendor benchmarks are vendor benchmarks: M5 Pro, self-measured, unreproduced here. The shared-part caching method is gradeable; the seconds are not.
- FSL is not a permissive license: the competing-use bar is broad ("substantially similar functionality"), so any Ronin render-engine work stays clean-room on owned parts.
- Quality question stands open in the post's own comments and in this intake: nothing was rendered with RAEA here, so output quality is ungraded, not assumed.
