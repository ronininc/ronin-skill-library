---
name: sculta-headless-3d
description: Headless agent-driven 3D modeling skillset — Sculta (pure-Rust, ~1.2-1.7 MB native / ~0.8 MB WASM, CLI + MCP, GPL-3.0) as a token-efficient mesh-modeling and preview lane for agents, distilled from @wutronicai reel DgwWWjnOt7V (2026-12-09) plus Ronin vetting 2026-12-10. Use when an agent must build/export geometric 3D (props, CAD-like parts, printables, scene blockouts) locally without Blender's GUI/GPU weight — never as a Blender replacement for characters, animation, texturing, or photoreal rendering.
---

# Sculta Headless 3D — Distilled Skillset

Distilled 2026-12-15 from @wutronicai (Łukasz Wieczorek)
reel DgwWWjnOt7V (shortcode verified in returned permalink
`https://www.instagram.com/reel/DgwWWjnOt7V/`; posted
2026-12-09, 934 likes / 30 comments / 35,624 plays at
fetch, caption "Bye bye blender?"), cross-checked against
the Ronin vetting of 2026-12-10
(`~/workspace/your_files/sculta-laya-vetting-2026-12-10.md`,
search-grade, nothing installed or run by us) and the
reel's own comment thread, which is substantially
skeptical. The reel is promotion; the transferable system
is the headless-agent-3D shape, with honest scope walls.

## Claims as presented (unverified by us unless noted)

- Sculta: fully headless 3D program, ~300x smaller than
  Blender, ~1.2 MB native (~0.8 MB WASM), pure Rust.
  (Vetting found ~1.7 MB native — size varies by build;
  either way, megabyte-class.)
- Agent drives it via CLI/MCP; token-efficient because
  there is no GUI surface to describe or screenshot.
- No beefy GPU; runs on any basic laptop.
- 100% open-source. (Vetting: GPL-3.0-or-later,
  `wrong-nebula/sculta` — open, but copyleft; see Rules.)
- Implied: replaces Blender for agent 3D work. (False as
  stated — see Walls. Commenters who tried it: fast,
  CAD/geometric only, no animation, weak-to-useless on
  hero characters/organic forms; Blender itself also
  runs headless.)

## What vetting established (2026-12-10, search-grade)

- Standalone polyhedral modeling engine, not a Blender
  bridge: declarative pipe language (Sculta-Pipe),
  semantic edge/face selectors instead of vertex indices,
  manifold CSG booleans, transactional snapshots/rollback.
- MCP surface is 4 tools — `eval`, `inspect`, `tx`,
  `export` (~900 tokens of schema per README); also CLI
  and npm/WASM package `sculta-3d`.
- Zero-GPU studio renderer (PNG/SVG previews); exports
  GLB/STL/OBJ/3MF/STEP, imports GLB/OBJ/STL.
- Brand new at vetting: first release 2026-12-02, renamed
  from Forma 2026-12-07, fast-moving. Independent
  quickstart re-run succeeded (flange sample, ~48 ms);
  randomized CSG testing also found real geometry
  failures (issue #190, 64/800 combos on v0.4.5).
- "Claude Haiku solved 4 of 6 3D tasks" (earlier reel
  claim): no receipt found. Marketing until reproduced.

## The distilled sequence

1. **Strip to the kernel** — remove every surface an
   agent doesn't need (GUI, viewport, manual tooling);
   keep only geometry construction + inspection + export.
2. **Declarative pipe, semantic selectors** — agent
   states operations on named edges/faces, never raw
   vertex indices it cannot see.
3. **Transactional edits** — snapshot before, rollback on
   failure; geometry work is trial-and-error, so undo is
   a first-class tool, not an afterthought.
4. **Fused eval/render/export** — one call builds, renders
   a preview the agent (or watcher) can judge, and
   exports the mesh. Preview is the proof surface.
5. **Tiny dock** — megabyte binary, no GPU, CLI/MCP:
   fits machines and sandboxes Blender never will.

## Components (each independently callable)

- `headless-mesh-build` — geometric/CAD-like part or prop
  from a declarative spec via CLI/MCP eval; semantic
  selectors only; snapshot before each risky operation.
- `preview-proof` — zero-GPU PNG/SVG studio render from
  fixed angles, judged against the spec (dimensions,
  silhouette, boolean results) before export is accepted.
- `mesh-export` — GLB/STL/OBJ/3MF/STEP export with format
  matched to destination (print = STL/3MF, scene = GLB,
  CAD handoff = STEP); file hashed into the receipt.
- `csg-stress-check` — randomized boolean/combination
  sweep on the exact version in use before trusting it
  for production geometry (issue #190 is why).
- `blender-escalation` — the honest exit: characters,
  organic sculpting, texturing, rigging, animation, or
  photoreal render leave this lane for Blender
  (agent-blender-scene-builder) — named, not fudged.

## Rules

- **Scope honesty.** This lane is geometric mesh modeling
  + preview. It is not a Blender replacement; saying so
  in copy or client work is banned.
- **GPL boundary.** GPL-3.0: drive Sculta as a separate
  process/tool; never embed/link it into a distributed
  closed product (Solomon lane) without Robbie's ruling
  with counsel. Process boundary is the default posture.
- **Sovereign run.** Local binary/WASM only, pinned
  version + hash, no network at runtime, inputs/outputs
  on device. Character scans and client assets stay in
  this local lane or don't move at all.
- **Preview or it didn't happen.** No mesh is accepted on
  eval success alone — rendered preview judged, export
  hashed, receipt written.
- **Version-pin and re-stress.** Fast-moving upstream:
  pin the release, re-run `csg-stress-check` on every
  bump, never auto-update mid-production.
- **Token accounting.** The efficiency claim is measured
  per accepted model (schema + calls + retries), compared
  against headless-Blender scripting — not asserted.

## Proof

- Build: spec + pipe script versioned beside the export;
  preview renders attached; export hash recorded.
- Stress: CSG sweep pass rate on the pinned version,
  sample size stated. A rate without n is fixture-grade.
- Economics: tokens + wall-clock per accepted model vs
  the Blender lane on the same spec.

## Walls / unverified

- 300x smaller, token savings, basic-laptop performance:
  reel claims; size roughly corroborated by vetting,
  token/performance numbers not measured by us.
- Nothing installed or run by Ronin yet — all capability
  statements are vetting/search-grade until a sandboxed
  trial (flange/render sample) receipts them. Held
  behind the 4.6.0 freeze per the 2026-12-10 ruling:
  file, don't build, until Robbie lifts it.
- Geometry robustness is an open question (issue #190);
  maturity is weeks, API churn expected.
- No texturing/animation/character capability claimed
  by the tool itself; commenter reports agree.

## Registration

Ronin library: `~/workspace/custom-skills/sculta-headless-3d/`
(indexed in `~/workspace/custom-skills/INDEX.md`).
CRM methods registration queued — see
`~/workspace/custom-skills/REGISTRATION-QUEUE.md`; this file
is the distilled source of truth until the CRM entry lands
and points back here.
