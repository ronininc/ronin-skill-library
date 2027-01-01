# FLiTo through Little Brother — Deconstruct → Reconstruct

Companion to `SKILL.md` (the vetting/claim-grade file).
Built 2026-12-18 under Robbie's Little Brother doctrine
(2026-10-20/21): point Little Brother at a capability,
harvest **how it was accomplished** from the public
record — understanding of the method, never a copy of
the artifact — then reconstruct the capability natively
under Ronin doctrine, better where the original fights
the doctrine.

**What was harvested:** method only. No FLiTo or LiTo
weights were downloaded, no Apple code was copied into
this file or any Ronin tree. Sources are the public
record: the `ml-flito` README, its shipped training
configs (`configs/flito/flito_1step.yaml` read in full),
its `documentation/multi-trainer-design.md`, the
Hugging Face model card (vetted in SKILL.md), the LiTo
paper (ICLR 2026; arXiv 2603.11047 / OpenReview —
the teacher's paper is fully public), and Apple's
project page. Marking: **[F]** = sourced fact (source
named), **[N]** = third-party paper-note summary of the
LiTo paper, **[I]** = inference from the record.

---

## Part 1 — Deconstruction dossier

### 1.0 The method in plain terms

FLiTo is not a new 3D model. It is a **compression of
an existing one**. Apple first built LiTo: a tokenizer
that squeezes a 3D object — geometry *and* how its
surface catches light — into a set of latent tokens,
plus decoders that turn those tokens back into
Gaussian splats, a mesh, or a point cloud; and a
flow-matching generator ("the teacher") that dreams up
those tokens from a single photo, slowly (25 ODE steps,
~100 network evaluations with classifier-free
guidance). FLiTo then trains a **student** with the
same architecture to jump straight to the teacher's
answer in **one step**, and keeps the jump honest with
a second training signal Apple added: **grade the
student on rendered pictures of its output**, not just
on token distance. The tokenizer and decoders are
reused untouched — the student speaks the teacher's
token language, so every downstream head still works.

### 1.1 Teacher architecture class

- **[F — LiTo paper]** The teacher is a **latent
  flow-matching DiT** (~623M parameters per [N]) over
  LiTo latent tokens, conditioned on a single image
  via **DINOv2** features. Sampling as released: **25
  Heun steps, CFG 3.0** [F — ml-flito README model
  table]. On an M5 Max that is 188 s; the 25 steps ×
  CFG = ~100 network evaluations [F — README demo
  notes].
- **[F — configs]** Apple maintains **two teachers**:
  the flow-matching teacher (`flito_teacher_fm.ckpt`),
  and a **MeanFlow teacher**
  (`flito_teacher_meanflow.ckpt`, recipe
  `configs/teachers/lito_meanflow.yaml`) — a LiTo
  generator already reparameterized to predict average
  velocities, which is what makes a 1-step student
  reachable at all.
- **[F — LiTo paper]** Training trick worth stealing:
  the world coordinate frame is **rotated during
  training so the input camera view is the identity** —
  generated objects come out already aligned to the
  input photo, no canonical-pose post-processing.

### 1.2 Latent token scheme (the tokenizer)

- **[F — LiTo paper]** A **surface light field** is
  the color of a surface point seen from a direction.
  Multi-view RGB-D renders of an object are samples of
  that field. A **Perceiver IO encoder** with local 3D
  attention encodes random subsamples of the field
  into a compact set of latent vectors carrying
  geometry *and* view-dependent appearance (specular
  highlights, Fresnel) in one unified space.
- **[N — paper-note figures]** ~150 rendered views /
  ~160M light-field samples per object; ~1M samples
  subsampled per encode; **k = 8192 tokens × d = 32**.
  Treat the exact counts as paper-reported, not
  independently re-measured by us.
- **[F — README]** The released tokenizer checkpoint
  (`lito_new_ft_voxel.ckpt`) is the LiTo tokenizer
  with its **voxel decoder fine-tuned on mesh
  occupancy** so mesh cells come out cleaner. A
  separate **O-Voxel head** translates LiTo tokens
  into TRELLIS.2 latents for the PBR-mesh preview —
  i.e., even Apple treats token sets as translatable
  between representation families.
- **[F — README]** Tokenizer training itself lives in
  the sibling repo `ml-lito`; `ml-flito` ships the
  tokenizer's code and the generator trainer.

### 1.3 Decoder heads (tokenize once, decode many)

All **[F — README / tokenizer notebook]**:

- **Gaussian decoder** → 3D Gaussians with
  view-dependent appearance (higher-order spherical
  harmonics [F — LiTo paper]), exported `.spz`/`.ply`.
- **SDF mesh decoder** (the tokenizer's own mesh
  decoder; FlexiCubes extraction) → `.glb`.
- **Point-cloud head** → resampled point cloud from
  tokens.
- **O-Voxel head (WIP)** → TRELLIS.2 latents → PBR
  mesh (preview quality, "triangle soups" on complex
  geometry).

### 1.4 Distillation objectives (the heart of FLiTo)

All **[F — `flito_1step.yaml` + multi-trainer doc]**.
The trainer (`LiToDiTMultiTrainer`) holds **three
generators at once**:

| Role | What it is | Trainable |
|---|---|---|
| `generator` | the student, **initialized from the MeanFlow teacher**, EMA 0.999 | yes |
| `generator_anchor` | the frozen **flow-matching teacher** — DMD's "real score" | no |
| `generator_fake` | DMD's **fake-score network**, initialized from the MeanFlow teacher | yes |

Two optimizer phases alternate: the fake score updates
**every** iteration (fit by flow matching on the
student's own no-grad rollouts); the student updates
**every 10 iterations** starting at iteration 1000.
Both at lr 1e-5. The released 1-step model is
**iteration 170k** of this recipe, trained on
**32 nodes × 8 H100 = 256 GPUs**, batch 1 per GPU.

Student losses (weights as shipped):

1. **DMD KL** (weight 1) — distribution-matching
   distillation: the KL gradient is the difference
   between the anchor's real score and the fake
   score, evaluated at t ∈ [0.02, 0.98], anchor CFG
   3.0, `dmd_abs_mean` weighting. This is the term
   that moves the student's *distribution* onto the
   teacher's.
2. **MeanFlow rollout** — the student itself samples
   with the `imf` (improved MeanFlow) engine, **1
   Euler step, CFG 1.0**. The 1-step property comes
   from the MeanFlow parameterization + init, not
   from DMD alone.
3. **Input-view reconstruction** (weight 1) — render
   the student's Gaussians back at the conditioning
   view and compare to the input photo: RGB L1 (1.0)
   + LPIPS (0.2, VGG16), alpha L1 (1.0) + LPIPS
   (0.2).
4. **Feature-distance (FD) losses** — distribution
   matching in **pretrained feature spaces of
   rendered views**: six judges = {MAE ViT-L16,
   SigLIP SO400M, CLIP ViT-L14} × {RGB, alpha},
   computed over 4 rendered views against an EMA
   feature queue (β 0.999). RGB weight 1, alpha
   weight 0.1.
5. **CLIP view similarity** (weight 0.255, margin
   0.90) — rendered views vs ground-truth views in
   CLIP space.
6. **HPSv3 paired preference** (weight 1e-3) — a
   learned human-preference score (Qwen2-VL-7B
   backbone) against the single fixed prompt "a 3D
   render of an object".

The **4-step variants** decompose the same recipe:
DMD-init runs **stage 1 = DMD only** from the FM
teacher, then **stage 2 = DMD + all judge losses**;
MF-init starts from the MeanFlow teacher with the
full loss set [F — README recipe table].

**[I]** Read of the design: DMD alone buys step-count;
the MeanFlow init buys the 1-step landing spot; the
image-supervision stack (3–6) is what stops the
student from drifting into token-plausible /
picture-wrong outputs. Apple's own framing agrees —
"novel losses that retain the high quality of LiTo
during distillation" [F — README overview].

### 1.5 Image-supervision signals (summary)

Every quality signal is computed on **renders of the
student's decoded output**, never on raw tokens:
input-view RGB/alpha reconstruction + LPIPS; feature
distributions under three independent vision encoders
(MAE / SigLIP / CLIP) on RGB and on alpha (silhouette)
channels; CLIP similarity to ground-truth views; a
preference model's score. The decoders are frozen, so
all gradients flow through the Gaussian renderer back
into the student's tokens [I — from the trainer
structure; the renderer is gsplat-class CUDA, per the
setup notes in README].

### 1.6 Training data class

**[F — README "Training data" + config split dicts]**

- Webdataset tar shards of **Objaverse (84,825) +
  ObjaverseXL-GitHub (155,275) = 240,100 training
  objects** — the intersection of a random split with
  the TRELLIS-500K dataset, **excluding objects with
  significant transparent surfaces**.
- Each sample: the object's **surface points**
  (position, color, and the camera each point was
  seen from, sampled from a ring of rendered views)
  plus **rendered views** — sphere-of-cameras views
  and randomly-placed conditioning views.
- **Three lightings** per object: a diffuse
  environment, TRELLIS's rendering-script lighting,
  and random point/spot/area lights.
- Conditioning resolution **518 × 518** throughout;
  recipes condition on sphere views or cond views.

### 1.7 Inference path

**[F — README]**

Photo → background removal (BRIA RMBG-2.0) → DINOv2
patch encoder (`dinov2_vitl14_reg_rgba`, conditioning
token width 5120) → **1-step student** (EMA weights)
→ LiTo tokens → Gaussian decoder (`.spz`/`.ply`),
SDF mesh decoder (`.glb`), or point cloud. Mac path
is an **MLX port serving the demo only**
(FastAPI, `localhost:8000`); training and tokenizer
work are PyTorch/CUDA on Linux. Runtime quoted
image→Gaussians, excluding background removal and
saving.

### 1.8 Where the public record runs out

Exactly these gaps — everything above is covered,
these are not:

1. **The FLiTo paper does not exist publicly.** arXiv
   link is a placeholder (`abs/XXXX.XXXXX`), BibTeX is
   a TODO in README and model card. So: no formal
   loss derivations, **no ablations** (which of the
   six losses carries the quality is Apple's config
   weights, not published evidence), no stated
   baseline or protocol behind the "47% better FID"
   claim.
2. **Splat count per generated object is published
   nowhere** — not in README, model card, or configs
   read. (Settleable only by running the decoder and
   counting an output file — a research-eval act, not
   a reading act.)
3. **The training-data render pipeline is not
   reproducible from the repo.** Apple states the
   shipped Blender notebook "is a starting point… it
   does not reproduce the separate sphere-view and
   conditioning-view render passes, their view counts
   and resolutions, or the three lightings."
4. **Tokenizer fine-tune detail**: the voxel-decoder
   fine-tune on mesh occupancy ships as a checkpoint,
   not a recipe; tokenizer training proper is in
   `ml-lito` + the LiTo paper.
5. **MeanFlow-teacher rationale**: the MeanFlow
   teacher's config is public, but no public ablation
   separates what the MF init contributes vs DMD vs
   the judge losses at 1 step.
6. **Apple's own speed surfaces disagree** (project
   page 2.5 s vs model card 3.2 s on M5 Max, different
   measurement scopes) — noted in SKILL.md.

---

## Part 2 — Reconstruction spec (the Ronin-native build)

### 2.0 Verdict, plainly

**Study-only for the full FLiTo replica; buildable
now for the transplant.** Rebuilding Apple's whole
stack — our own surface-light-field tokenizer plus a
623M DiT teacher — is **not worth it yet**: the LiTo
paper's own training bill is ~64 GPUs × 9 days for
the tokenizer and ~128 H100 × 20 days for the teacher
[N], no Ronin seat has that class of compute, and a
permissively-licensed teacher that already implements
tokenize-once/decode-many exists (TRELLIS, MIT). Per
doctrine, the replica is a **study target**; the
**method transplant** is the build:

> Take FLiTo's actual invention — *one-step student,
> initialized from a mean-flow-parameterized teacher,
> held honest by DMD plus a stack of image-supervision
> losses computed on renders* — and run it on a
> teacher we are allowed to ship.

Working name: **RONIN-1STEP-3D** (photo → object,
one step, ours end to end).

### 2.1 Candidate components, license-graded

Grades: A = permissive, ship-safe · B = usable with
conditions · C = terms fight the doctrine · WALL =
study only. Verify every grade again at pin time —
licenses are read at the repo, not from this table.

| Component | Role in the build | License | Grade |
|---|---|---|---|
| **TRELLIS-image-large** (Microsoft) | **Teacher + tokenizer + decoders.** SLAT structured latents; decodes to Gaussians, mesh, radiance field — the same tokenize-once/decode-many shape as LiTo | MIT code **and** MIT weights | **A** — with two traps routed around (below) |
| TRELLIS.2-4B | Heavier teacher option / PBR mesh head | MIT | A− (4B, ≥24 GB VRAM, Linux-tested only) |
| TripoSR | Cheap baseline / smoke-test teacher | MIT code + weights | A (mesh-only, lower fidelity) |
| LibreYOLO LibreTRELLIS port | Proof the CUDA-free, Inria-free route exists (pure-PyTorch sparse ops) | MIT | A |
| DINOv2 ViT-L/14 (Meta) | Conditioning encoder **and** FD judge (replaces the MAE judge) | Apache-2.0 | A |
| SigLIP (Google) | FD judge | Apache-2.0 weights | A |
| CLIP (OpenAI) | FD judge + view similarity | MIT | A |
| BiRefNet | Background removal | MIT | A — replaces BRIA |
| gsplat (Nerfstudio) | Differentiable splat renderer for the image-supervision losses | Apache-2.0 | A (verify at pin) |
| Objaverse / Objaverse-XL | Training data | ODC-By 1.0; per-object source terms vary — filter | A− |
| Blender | Render-shard factory for training data | GPL-3.0 tool; outputs unencumbered | A as a tool |
| DMD2 / MeanFlow objectives | The distillation math itself | Published methods (papers) — techniques, not artifacts | A |
| HPSv3 preference judge | Optional preference loss | Backbone Qwen2-VL is Apache-2.0; HPSv3's own terms unverified by us | B — droppable (Apple weights it 1e-3) |
| MAE judge weights (Apple's FD choice) | — | **CC-BY-NC-4.0** | **REJECTED** — DINOv2/SigLIP features take its seat |
| BRIA RMBG-2.0 (Apple's default bg remover) | — | **Non-commercial** | **REJECTED** — BiRefNet takes its seat |
| nvdiffrast (in TRELLIS GLB export path) | — | NVIDIA source license, non-commercial | **ROUTED AROUND** — mesh export via our own extractor (Sculta lane / marching cubes), never nvdiffrast |
| Inria 3DGS renderer (in TRELLIS upstream install) | — | Research-only | **ROUTED AROUND** — gsplat / LibreYOLO route |
| Hunyuan3D-2 (Tencent) | Alternate teacher | Community license with territory/revenue terms | C — not needed; TRELLIS is cleaner |
| FLiTo / LiTo weights | — | Apple ML Research Model License | **WALL** — study only, forever, per SKILL.md |

Better-where-it-fights-doctrine, concretely: Apple's
own pipeline ships two non-commercial passengers (BRIA
RMBG-2.0, the MAE judge) and TRELLIS's stock install
carries two more (nvdiffrast, Inria renderer). The
Ronin build has **zero** — every seat at the table is
MIT/Apache. That is the reconstruction improving on
the original, not just copying its shape.

### 2.2 Architecture of the Ronin build

1. **Teacher (frozen, MIT):** TRELLIS-image-large.
   Its SLAT tokens are our token language; its
   Gaussian and mesh decoders are reused untouched —
   the FLiTo pattern, transplanted exactly.
2. **Student:** a DiT of the teacher's own generator
   class, in two stages mirroring Apple's recipe
   decomposition:
   - *Stage A — mean-flow reparameterization:* train
     (or fine-tune) a MeanFlow variant of the TRELLIS
     image-to-SLAT flow model, so a 1-step landing
     spot exists. This is the expensive step and the
     one Apple's recipe quietly depends on.
   - *Stage B — DMD + image supervision:* three-
     network trainer (student / frozen teacher as
     real score / trainable fake score), DMD KL,
     then the judge stack: input-view reconstruction
     (L1 + LPIPS), FD losses under **DINOv2 + SigLIP
     + CLIP** on RGB and alpha renders, CLIP view
     similarity. HPS-style preference loss optional
     and last.
3. **Render loop:** gsplat differentiable rendering
   of the student's decoded Gaussians at 4 views —
   every quality loss is computed on pictures, per
   the harvested method.
4. **Data:** Objaverse/Objaverse-XL subset rendered
   locally with Blender (agent-blender-scene-builder
   lane) into webdataset shards — sphere views +
   conditioning views, multiple lightings. Apple's
   shard layout is a fine schema to mirror; the
   renders are ours.
5. **Serving:** student + decoders behind the
   scene3d lane; objects land in scenes via the
   composition step (`object-to-scene-compose` in
   SKILL.md) and the Sculta/Blender lanes. MLX or
   GGUF-class quantization for the Studio is a
   later optimization, not a v1 requirement.

### 2.3 Seat and compute honesty

- **Inference seat: Studio Ultra** — TRELLIS-class
  models run on Apple silicon via the LibreYOLO
  pure-PyTorch route or an MLX port; Gate 0 below
  proves it on our metal.
- **Training seat: none exists locally today.** Every
  recipe in this family is CUDA-shaped (TRELLIS
  upstream is CUDA-only; gsplat is CUDA). The Studio
  cannot train this. Stage A/B training waits on a
  CUDA seat (a Spark-class node is the shape of the
  answer — Yordi's DGX Spark interest is adjacent but
  is **not** bought and not assumed). The spec, data
  pipeline, and inference proof are buildable now;
  the distill itself is **seat-blocked**, stated
  plainly rather than papered over.

### 2.4 First-proof gates

- **Gate 0 — teacher on our metal (do first, cheap):**
  pinned TRELLIS-image-large (commit + checkpoint
  hashes recorded), one stock object photo (not
  Robbie's footage, not a client asset) → Gaussians
  + mesh end to end on the Studio via the
  Inria-free route. **Measured, ours:** wall-clock
  including background removal and saving, and the
  **splat count read from the actual output file** —
  the number Apple never published for FLiTo, we
  publish for our own stack.
- **Gate 1 — distillation smoke (needs the CUDA
  seat):** Stage B trainer on a small shard subset
  (~1k objects); success = the loss stack decreases,
  the 1-step student's renders beat its own
  initialization's 1-step renders on the FD judges,
  and a named human (Robbie) eyeballs three objects.
  Fixture-grade until Gate 2.
- **Gate 2 — the real distill:** full Stage A + B on
  the full shard set; speed/quality ladder published
  with Apple's honesty (1-step labeled prototyping
  until it earns better), timings quoted with their
  exclusions named.

### 2.5 Compiler-lane registration (candidate)

Register as a **domain compiler candidate** in
`~/workspace/compiler-lane/registry.json` — proposed
entry, **not yet added** (registration is a reviewed
change to the lane, and per the registry's own note,
presence is not callability):

- `id`: `photo3d-distill-compiler`
- `domain`: `scene3d` (under the existing
  registered-gap `scene3d-compiler`)
- `specialty`: single-image → 3D object: teacher
  validation, render-shard compilation, distillation
  recipe compilation, student export + splat-count /
  timing receipts
- `activation`: `on-demand`
- `status`: `registered-gap` — spec landed, Gate 0
  unproven, training seat-blocked (no local CUDA)

### 2.6 What stays study-only

- Our own surface-light-field tokenizer (LiTo's
  representation itself). It is the one piece with a
  genuine edge over SLAT — view-dependent appearance
  as a first-class citizen — and the only piece whose
  rebuild cost is measured in GPU-months. Revisit if
  a Ronin product ever needs light-field appearance
  that TRELLIS's textured meshes can't deliver, or
  if a permissive light-field tokenizer appears.
- FLiTo's exact loss-weight balance. Apple's config
  is a data point, not a derivation; our Stage B
  tunes its own weights against our judges.

---

## Doctrine receipt

- Harvested: method understanding from the public
  record only — papers, configs, docs, model card.
- Not taken: FLiTo/LiTo weights, Apple code, BRIA or
  MAE judge weights, nvdiffrast, the Inria renderer.
- Reconstructed: a spec whose every load-bearing
  component is MIT/Apache-2.0, with the original's
  non-commercial passengers named and replaced.
- Verdict: **transplant buildable, replica
  study-only, training seat-blocked** — Gates 0–2
  above are the path, in order.
