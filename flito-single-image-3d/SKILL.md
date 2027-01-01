---
name: flito-single-image-3d
description: Apple's FLiTo — one-step single-image-to-3D-Gaussian model (distilled from the 25-step LiTo teacher), vetted at the source 2026-12-18. Weights are Apple ML Research Model License — research-only, non-commercial, so FLiTo itself can never enter a Ronin product or client pipeline; what transfers is the distillation pattern (one-step student + image-supervision losses, tokenize-once/decode-to-splats-or-mesh) for the local 3D scene-gen lane. Use when a photo-to-3D claim, model, or pipeline decision lands in the 3D lane — and read the license verdict before anyone downloads a checkpoint.
---

# FLiTo Single-Image 3D — Distilled Skillset

Distilled 2026-12-18 from @simplifyinai (Simplifying
AI, verified) carousel DhFeA7LEtcr (shortcode verified
against the returned post URL supplied at intake;
posted 2026-12-18 01:49), cross-checked the same day
against the source itself: GitHub repo
`apple-aiml-research/ml-flito` (metadata, full tree,
LICENSE / LICENSE_MODEL / LICENSE_DATA read in full,
README read in full) and the Hugging Face model card
`apple/FLiTo` read in full. Nothing was installed or
run. The carousel is a creator post with a
"Comment AI" DM funnel for a free-resources list —
an ad-shaped surface; every caption claim is graded
against Apple's own materials below, not the caption.

## What FLiTo actually is (vetted 2026-12-18)

- **FLiTo = Fast High-Fidelity 3D Generation via Image
  Supervision**, by Dorian Chan, Niki Nezakati,
  Muhammed Kocabas, Vishwanath Saragadam, Oncel Tuzel
  and Jen-Hao Rick Chang (Apple + UC Riverside).
- It is a **distillation, not a new architecture**: the
  25-step flow-matching LiTo generator (LiTo = Surface
  Light Field Tokenization, ICLR 2026) collapsed into
  a **1-step student** (plus two 4-step variants) using
  DMD/MeanFlow distillation plus new image-supervision
  losses (input-image reconstruction, semantic
  consistency via SigLIP/CLIP-class distances, a
  learned human-preference score). The student emits
  LiTo **latent tokens** in one pass; LiTo's decoder
  turns tokens into **3D Gaussians with view-dependent
  appearance**, an SDF mesh (.glb), or a point cloud.
- Release shape: code repo public 2026-12-15
  (283 stars / 10 forks / 0 open issues at vetting);
  weights on Hugging Face `apple/FLiTo` from
  2026-12-14, versioned under `v1.0`. Checkpoints:
  1-step 4.1 GB, 4-step 3.6/4.1 GB, teacher 3.6 GB,
  tokenizer 1.1 GB. First demo start downloads ~8 GB
  total (generator + tokenizer + DINOv2 + BRIA
  RMBG-2.0 + VGG16 + TRELLIS VAE).
- Inputs are **518 × 518** images of **objects**,
  trained on ~240k Objaverse / Objaverse-XL objects.
  Apple itself warns results on **humans and animals
  are poorer** — few in the training data. It makes
  one object per image, **not a scene**; the project
  page's room demo is seven photos → seven separate
  FLiTo objects placed by Claude-written three.js
  code, i.e. scene assembly is an agent's work around
  the model, not the model.
- Runtime: interactive FastAPI demo, local server at
  `localhost:8000`. **macOS 14+ on Apple silicon runs
  the demo only, via MLX**; training and the tokenizer
  notebook need Linux + NVIDIA (CUDA 12.8). Outputs:
  splats as .spz/.ply, mesh as .glb. The PBR-mesh
  option (TRELLIS.2 O-Voxel head) is a work-in-progress
  preview, off by default, and per Apple "usually
  produces triangle soups" at complex geometry.
- **The paper is not out.** The arXiv link is a
  placeholder (`abs/XXXX.XXXXX`) and the BibTeX is a
  TODO in both README and model card. All performance
  and quality figures are Apple's own measurements;
  no third-party evaluation was found at vetting.
- Name-collision note: the code lives at
  **apple-aiml-research/ml-flito** while the weights
  live at **apple/FLiTo** — two different orgs. And
  `ml-flito` and `ml-lito` both install a Python
  package named `lito`; they must live in separate
  environments.

## Claims graded (caption vs source)

- **"Apple just released FLiTo" — VERIFIED.** Repo
  and weights published 2026-12-14/15 by Apple's own
  orgs; authors are Apple + UC Riverside researchers.
- **"Turns a single image into a 3D scene in one
  step using Gaussian splatting" — PARTLY TRUE,
  "scene" FALSE AS STATED.** One image → one
  **object** as 3D Gaussians (and optionally a mesh),
  verified. The "one step" is the generator's single
  token-prediction pass; decoding to Gaussians
  follows, and the demo pipeline also runs background
  removal first (timings exclude it). A scene is
  multiple objects composed by other code.
- **"Only needs one input image" — VERIFIED, with
  conditions.** One 518 × 518 image per object; the
  demo's default background remover is part of the
  practical pipeline, and object photos are the
  trained domain — people/animals degrade.
- **"Generates hundreds of thousands of 3D splats" —
  UNVERIFIED.** No splat count appears anywhere in
  Apple's README or model card (both read in full).
  The number may be plausible for a Gaussian decoder
  but Apple publishes no figure; do not repeat it as
  fact.
- **"Runs locally on Apple Silicon" — VERIFIED.**
  macOS 14+ demo on MLX, fully local server; weights
  download once from Hugging Face. Training does not
  run on a Mac — Linux/NVIDIA only.
- **"Took just 10.17 seconds in an M3 Max demo" —
  FALSE AS STATED.** Apple's published Mac figure is
  **3.2 s for the 1-step model on an M5 Max**
  (average over 50 Objaverse objects, excluding
  background removal and saving). No M3 Max figure
  and no 10.17 s figure exists in Apple's materials.
  Full Apple table (B200 / H100 / M5 Max): 1-step
  0.2 / 0.2 / 3.2 s; 4-step DMD 0.3 / 0.4 / 8.5 s;
  4-step MF 0.4 / 0.5 / 9 s; teacher 5.1 / 6.5 /
  188 s. Note Apple's own surfaces disagree with
  each other: the project page quotes 67.5 ms (B200)
  and 2.5 s (M5 Max) for a narrower measurement the
  model card states as 0.2 s / 3.2 s end-to-Gaussians.
- **"100% open-source" — FALSE AS STATED.** The
  release is three licenses deep, and the part that
  matters is the restrictive one:
  - **Code** — Apple's own license (LICENSE):
    use, reproduce, modify and redistribute permitted
    with notice retained; **no patent rights granted**;
    no Apple-name endorsement. Permissive-flavored
    but not an OSI open-source license. GitHub's
    license detection for the repo: NOASSERTION /
    "Other".
  - **Weights** — **Apple Machine Learning Research
    Model License** (LICENSE_MODEL): a personal,
    non-transferable, **revocable** license
    **exclusively for Research Purposes** —
    "non-commercial scientific research and academic
    development"; the license expressly states
    Research Purposes "does not include any
    commercial exploitation, **product development or
    use in any commercial product or service**."
    Model derivatives inherit the same restriction.
  - **Sample data** — CC-BY-NC-ND-4.0 (LICENSE_DATA).
  - **Bundled traps:** the demo's default background
    remover, BRIA RMBG-2.0, is **non-commercial
    only** (and gated behind accepting BRIA's terms
    on Hugging Face); runtime-downloaded pieces keep
    their own licenses (DINOv2 is Apache-2.0; a
    training-side MAE judge is CC-BY-NC-4.0).
  Weights you may download are not weights you may
  ship with. "Open weights for research" is the
  honest label; "100% open-source" is not.
- **Quality framing — VENDOR-GRADE.** Apple rates
  every FLiTo variant "**prototyping**" quality and
  reserves "highest" for the 188-second teacher. The
  "47% better FID than the strongest baseline" claim
  names no baseline, and with the paper unposted
  there is nothing to check it against.

## Injection note

No agent-directed instruction block was found in the
README or model card at vetting (unlike some prior
intakes) — the docs are standard setup instructions
for a human operator. The carousel itself carries a
"Comment AI" comment-keyword DM funnel; that is a
marketing mechanism, noted, not engaged.

## The distilled sequence (transferable system)

1. **Distill the teacher, keep the decoder.** The
   speed is not a smaller model — it is a one-step
   student trained to land where a 25-step teacher
   lands, emitting the *same latent tokens*, so the
   existing decoder (splats, mesh, point cloud) is
   reused untouched. Any Ronin image-to-X pipeline
   with a slow multi-step generator is a candidate
   for the same move.
2. **Image supervision is the quality lock.** Plain
   distillation degraded at low step counts; Apple
   added losses measured on *rendered images* of the
   output (reconstruction, semantic consistency,
   human-preference score). Lesson: when compressing
   a generator, grade the student on pictures of its
   output, not on token distance.
3. **Tokenize once, decode many.** One latent
   representation fans out to splats for viewing,
   .glb for engines, point clouds for processing.
   The token layer is the durable asset; renderers
   are interchangeable heads.
4. **Speed table is a product surface.** Apple ships
   1-step / 4-step / teacher as a named
   speed-vs-quality ladder with per-hardware timings
   and honest quality labels ("prototyping" vs
   "highest"). Copy the honesty, not just the ladder.
5. **Object ≠ scene.** Single-image models make
   objects; scenes are an agent composing objects
   into a staged space (the break-room demo). Budget
   the composition step as its own job.

## Sovereign recipe (Ronin posture)

- **Lane:** local 3D scene gen — beside
  `small-model-3d-scene-gen` (text→Three.js),
  `reality-view-3d-scene` (splat vs diffusion
  rendition), `sculta-headless-3d` (mesh kernel),
  `agent-blender-scene-builder`, and the
  photo-to-rigged-3D helper work. FLiTo's slot in
  that lane would be photo→object prop generation;
  the license decides whether it may sit there.
- **The wall is the weights license, full stop.**
  Research-only, non-commercial, revocable, and
  "product development" is expressly excluded — so
  FLiTo cannot be used in Ronin client work, product
  prototyping toward a deliverable, or any Solomon /
  Kingmaker surface, and neither can anything
  fine-tuned from it. The demo's default background
  remover is separately non-commercial. There is no
  configuration that pins this shut; the restriction
  is in the grant itself.
- **What IS absorbable:** the *method* — one-step
  distillation with image-supervision losses, and
  the tokenize-once/decode-many architecture —
  applied to a permissively-licensed base model, or
  studied to grade other vendors' one-step claims.
  Ideas are not licensed; checkpoints are.
- **Natural seat, if ever evaluated:** the Studio
  Ultra (Apple silicon, MLX demo path) — the M-class
  seat is the only local hardware the Mac demo runs
  on, and Apple's own Mac timings are the comparison
  baseline. Evaluation means benchmark-and-study
  under the research license, nothing downstream of
  it ships.
- **First proof gate (only on Robbie's order, as a
  research eval):** pinned repo commit + checkpoint
  hashes recorded; one stock object photo (not
  Robbie's footage, not a client asset) through the
  demo on the Studio; **end-to-end wall-clock timed
  including background removal and saving** — the
  caption's "10.17 s" and Apple's "3.2 s" both
  exclude pieces of that — plus splat count read
  from the actual .ply/.spz output, which settles
  the "hundreds of thousands" claim with a number
  Apple never published. Receipt the run; fixture-
  grade until then.

## Components (each independently callable)

- `claim-grade-3d` — grade any photo-to-3D release
  against its own repo + model card: license files
  first, then the timing table's measurement scope
  (what's excluded), then the hardware named.
- `distill-pattern` — the one-step-student +
  image-supervision-loss recipe, portable to a
  permissively-licensed generator; teacher stays the
  quality ceiling and is labeled as such.
- `token-fanout` — one latent token set → splats /
  mesh / point cloud heads; pick the head per job
  (viewing, engine import, processing).
- `object-to-scene-compose` — the agent-side step
  that places generated objects into a staged scene
  (three.js-class); never attribute the composition
  to the object model.
- `license-tripwire-check` — before any 3D model
  download: read LICENSE_MODEL-equivalents and the
  acknowledgements for bundled non-commercial parts
  (background removers are the repeat offender).

## Rules

- **License first, from the files — all three of
  them.** Code license ≠ model license ≠ data
  license, and the most restrictive one governs the
  use you actually want. "Open-source" in a caption
  is a claim to grade, never a fact to repeat.
- **Research-only means research-only.** No client
  work, no product development, no shipped outputs
  from FLiTo or its derivatives — and no laundering
  the restriction by re-exporting through another
  tool.
- **Timings carry their exclusions.** Apple's 3.2 s
  excludes background removal and saving; quote any
  speed with its scope and hardware, or don't quote
  it.
- **Objects, not scenes; prototyping, not highest.**
  Use Apple's own quality labels when describing
  what a one-step model gives you.
- **Personal material stays out.** Robbie's photos
  and client assets never enter a research-licensed
  model's pipeline — the footage-is-reference rule
  and the license point the same direction.

## Walls / unverified

- Nothing installed or run by Ronin — all capability
  statements are repo/model-card-grade until a
  sandboxed research eval receipts a real generation
  end to end, with the exclusions timed in.
- The paper is unposted (arXiv placeholder, BibTeX
  TODO): the distillation-loss claims and the 47%
  FID figure are currently unverifiable beyond
  Apple's say-so, and Apple's own project page and
  model card publish different speed numbers.
- Splat count per generation is unpublished by
  Apple; the caption's "hundreds of thousands" stays
  unverified until an output file is counted.
- Repo is days old (2026-12-15) and fast-moving;
  the model license is revocable — pin commit and
  checkpoint hashes and archive the license texts at
  any eval.
- PBR mesh output is a self-described preview that
  "usually produces triangle soups" on complex
  geometry; SDF .glb is the reliable mesh path.

## Little Brother companion (deconstruct → reconstruct)

`LITTLE-BROTHER.md` in this folder runs FLiTo through
Robbie's Little Brother doctrine: a deconstruction
dossier of the method from the public record only
(teacher class, token scheme, the full distillation
loss stack with weights from Apple's shipped configs,
image-supervision signals, data class, inference path,
and exactly where the public record runs out), plus
the Ronin-native reconstruction spec — the one-step
distillation transplanted onto the MIT-licensed
TRELLIS teacher, with every candidate component
license-graded, Apple's non-commercial passengers
(BRIA RMBG-2.0, MAE judge) named and replaced, Gates
0–2 as the proof path, and a `photo3d-distill-compiler`
candidate for the compiler lane. Verdict there:
transplant buildable, full replica study-only,
training seat-blocked (no local CUDA). Read it before
any build decision in this lane.

## Registration

Ronin library: `~/workspace/custom-skills/flito-single-image-3d/`
(indexed in `~/workspace/custom-skills/INDEX.md`).
CRM methods registration queued — see
`~/workspace/custom-skills/REGISTRATION-QUEUE.md`; this file
is the distilled source of truth until the CRM entry lands
and points back here.
