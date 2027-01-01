---
name: rea-video-delta
description: The absorbed delta of JuneYaooo's "rea-video" (Apache-2.0) — the VIDEO.md video-breakdown format and the filmed/AI/coded classification method, extracted 2026-11-23 and vetted against the repo's own code. Consult BEFORE: breaking down any reference video for the Kingmaker pipeline, running the remake belt on a video/demo/reel, triaging a reel Robbie sends as data instead of prose, emitting or consuming a VIDEO.md package, classifying shots as live action / AI-generated / 3D / code-rendered / screen capture, or writing a remake plan (generation units, shooting plans, packaging timelines) for the media pipeline.
---

# rea-video — absorbed delta (VIDEO.md method)

Source: JuneYaooo, "rea-video" (GitHub: JuneYaooo/rea-video), **Apache-2.0** — license read from the repo's LICENSE file 2026-11-23; NOTICE reads "rea-video / Copyright 2026 JuneYaooo" and must be preserved on any redistribution. Absorbed by Robbie's order 2026-11-23, after vetting — see the audit for why the plugin itself is NOT installed.

## Where it lives

- **Delta register + complete VIDEO.md format spec:** `~/workspace/absorbed/rea-video/DELTA.md` — Part 1 is the format (package inventory, card fields, timeline keys, per-shot record, the 11-label classification vocabulary with fusion weights, remake-plan and packaging/sound structures, uncertainty discipline), Part 2 is the gap deltas D1–D7 against Kingmaker, Part 3 is the binding absorption rules.
- **Vetting verdict:** `~/workspace/absorbed/rea-video/AUDIT.md` — license, claim grades, network/execution surface, install-risk read.
- **Full source (for re-checking against the original):** `~/workspace/absorbed/rea-video/repo/` (HEAD 9572a00b, 2026-11-22).

## How a seat uses it

1. When a task touches any domain in the description, read DELTA.md Part 1 first and work in the VIDEO.md format: card → overview/map → timeline → shot files, stopping at the layer the question needs.
2. Keep the format's honesty conventions in anything you emit: inferred keys carry `~`, every classification carries a probability + runner-up + who decided, unresolved calls are written "to confirm" with what's missing.
3. Route remake plans to Ronin's own media pipeline / the remake belt — never to the source's sponsor routes (ChatCut, capsule-cinema). Cite the delta ID (D1–D7) in your report so the absorption is traceable.
4. If this delta and fleet doctrine conflict, fleet doctrine wins — surface the conflict to Robbie rather than silently choosing.

## Hard rules (from the vetting)

- **Do not install the rea-video plugin or CLI in a governed seat** — no marketplace add, no `scripts/install_skill.sh`, no symlinks into agent homes. The manifests declare no hooks/MCP servers, but installation writes into every agent home on the machine and hands the host agent a stranger's standing instruction set (AUDIT.md).
- **No external VLM by default.** The tool's vision calls (Gemini or a configured endpoint) send the user's video off-machine. Any run that uses one needs Robbie's explicit tap for that run; the deterministic + own-eyes path is the default.
- **The `videomd` validator package is unvetted** (license not yet read). Work from the spec in DELTA.md Part 1; do not vendor `videomd` until its LICENSE is checked from its own file.
- **Robbie's footage is reference only** — a breakdown never puts his footage on screen in any output.

## Caveats

- Classification is hybrid: deterministic forensics are decisive for temporal/texture questions but weak on live-vs-AI-vs-3D, which a vision reader decides; three of the 11 labels (anim_2d, stop_motion, film_footage) are reader-only by design. The author's own eval: 98.3–99.6% duration-weighted on small self-built sets with disclosed independence caveats; sound-source attribution is the weak layer (music source 2/5).
- The format spec in DELTA.md was extracted from the repo's docs, code vocabulary, and one full example case; the upstream spec home is the separate videomd project — if a field-level dispute matters, check the clone's `docs/en/videomd.md` and `rea_video/classify.py` before ruling.

## Refresh

Re-clone the repo over the local copy, re-read LICENSE/NOTICE and the manifests, re-check the network/execution surface, and append only NEW deltas to DELTA.md (updating counts and HEAD here and in the audit).
