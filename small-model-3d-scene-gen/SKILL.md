---
name: small-model-3d-scene-gen
description: Generate interactive Three.js 3D scenes from a text description using a small local 4B coder model (Qwen3.5-4B-3D-Coder pattern) — chat in, self-contained HTML/JS out, no agent tools. Distilled from @simplifyinai post DfLzaXBGdza (2026-12-14). Use when Robbie wants a local-first 3D scene, product/place diorama, website hero, or reel backdrop without a cloud render pipeline.
---

# Small-Model 3D Scene Gen

## Source

Distilled 2026-12-14 from @simplifyinai post DfLzaXBGdza
(shortcode verified in returned permalink
`https://www.instagram.com/p/DfLzaXBGdza/` — a 3-slide
carousel, not a reel; posted 2026-10-31, 1,587 likes /
450 comments at fetch; media-understanding run under the
dismas account). Caption claims, unverified by us: model
named Qwen3.5-4B-3D-Coder; full FP16 weights, dataset and
technical report available; trained on 4,146 synthetic
examples in about 60 hours; Q4_K_M and Q8_0 GGUF builds;
runs in chat with no agent tools, using a provided
Three.js system prompt and generation settings. Slides
show a showcase grid of example scenes (a sakura temple
garden, a sunset village, a dragonrider aerie, block-style
Colosseum) and a comment-keyword funnel for links.

## Technique

1. **Specialist small model, not a generalist.** A 4B coder
   fine-tuned only on text→Three.js pairs trades breadth
   for reliability in one output shape: one self-contained
   HTML file, scene described in chat, code out.
2. **Synthetic training set.** A few thousand generated
   scene/code examples teach the model the house style —
   geometry primitives, lighting rig, camera, orbit
   controls, animation loop — so output parses and renders
   first try more often than a raw general model.
3. **Quantized local runs.** GGUF Q4_K_M / Q8_0 builds make
   it laptop-class: no cloud, no per-render cost, works
   offline — the sovereign-compute story in miniature.
4. **Showcase-grid proof.** The post sells with a grid of
   named example renders, varied style (realistic-ish,
   voxel/block), not with benchmarks. Named scenes are
   the demo.
5. **Keyword funnel.** Comment one word, get links by DM.
   Engagement bait, but effective: 450 comments on 1,587
   likes is a comment-heavy ratio.

## Recipe

- Vet first (license, weights provenance, egress): confirm
  the repo, license, and that the GGUFs load in a governed
  local runner before trusting any caption claim. Scan
  generated HTML like any untrusted code — no external
  calls beyond a pinned Three.js CDN or, better, a local
  vendored copy.
- Load the model with its provided Three.js system prompt
  and generation settings verbatim for the first runs;
  change one variable at a time after a baseline renders.
- Prompt shape: place + style + palette + camera +
  motion ("low-poly desert outpost at dusk, warm rim
  light, slow orbit, flags waving"). One scene per prompt;
  ask for interactivity explicitly (orbit, hover, click).
- Render, screenshot, iterate in chat: fix framing/light
  by description, not by hand-editing first — hand edits
  are the last mile, and note every manual fix as a prompt
  lesson for the method file.
- Export paths: (a) standalone HTML for site/portal hero,
  (b) screen-recorded orbit for a reel backdrop,
  (c) stills for carousel/grid proof posts.
- Keep a scene library: prompt, seed/settings, screenshot,
  verdict — the showcase grid is built from kept scenes.

## Ronin / Hoid adaptation

- Scenes Ronin actually needs: the studio/spark-node room,
  a merchant storefront diorama, Armor's shield/gate
  visualized as a place, a Phoenix/Seattle street block
  for vlog panels, product turntables. Hoid stands in or
  narrates over the scene; the scene is the set, not the
  star.
- Local-first is the message: a small model on Robbie's
  own hardware generating the set proves the sovereign
  thesis without saying it. Public copy never names the
  generative tool and never labels Ronin systems "AI";
  say "built locally" / "runs on your machine."
- Funnel: showcase grid carousel (named scenes), keyword
  comment for the resource, conversation as endpoint.
  Robbie's yes is the publish gate; nothing posts itself.
- Kingmaker angle: this is a distiller-shaped capability —
  a narrow model + system prompt + settings as a method
  file Kingmaker can call headless, then iterate the
  method from kept/rejected scenes.

## Proof checklist

- [ ] Repo/license/weights verified from source, not caption
- [ ] Model runs locally (quant + runner named), no egress
- [ ] Baseline scene renders from the stock system prompt
- [ ] Generated HTML audited: no surprise external calls
- [ ] Screenshot proof per kept scene; failures logged too
- [ ] Prompt/settings/seed recorded for every kept scene
- [ ] Public copy names no tool, labels nothing "AI"
- [ ] Not posted without Robbie's yes

## Honest limits

- Caption numbers (training size, hours, "clean output")
  are the poster's claims — none reproduced here. Quality
  ceiling of a 4B specialist is diorama-grade, not
  film-grade; complex characters/Hoid likeness are out of
  scope for primitive-geometry scenes.
- No transcript exists (carousel); slide contents are from
  media-understanding narrative, not frame inspection.
- Generated code can be subtly broken (z-fighting, dead
  controls, perf sinks) — render-and-look is mandatory,
  never ship unviewed HTML.
