# ActionMesh V2 — Video to Animated 3D (4D)

Distilled from @foton.labs (Foton Labs) reel DhNuRR6xDTU (2026-12-21), a hands-on showcase of Meta's **ActionMeshV2** — a feed-forward model that turns a video into an animated 3D asset, or animates an asset you supply so it follows a video. The capability is real and the mechanism is worth absorbing; the artifact itself is **research-only**: code and weights ship under the **FAIR Noncommercial Research License**, so nothing built on it can appear in Ronin client work, paid content, or shipped product. Companion to `video-to-mocap-rig` (skeleton retargeting onto a rigged character) and `flito-single-image-3d` (same absorb-the-pattern / refuse-the-checkpoints shape, for a still). Use when a video-to-animated-3D route is proposed, or when fight/action footage needs to drive the Hoid caricature mesh.

## What it actually is (from the primary sources, not the reel)

- **Authors / provenance:** Sabathier (Meta Reality Labs + UCL), Novotny (SpAItial), Mitra (UCL), Monnier (Meta Reality Labs). Paper: *ActionMeshV2: Self-Supervised 3D Shape Factorization for Long 4D Generation*, arXiv:2612.29558 (submitted 2026-12-17). Code: `facebookresearch/ActionMeshV2`; weights: `facebook/ActionMeshV2` on Hugging Face. V2 follows the CVPR 2026 ActionMesh (Jan 2026).
- **The mechanism — the part worth absorbing:** factor the asset into **one fixed identity + a sparse pose of 128 deformation nodes per frame**. A learned decoupler extracts the identity once from the asset's 3D latent; a motion diffusion model then generates only the node trajectories, conditioned on the driving video and the identity. Because the motion space is 128 nodes instead of thousands of latent tokens (16× fewer tokens than V1), it scales to long videos and one motion model drives **both meshes and 3D Gaussians**.
- **Two modes:**
  - **Video → 4D:** the asset is generated from the video's first frame (TripoSG for meshes, TripoSplat for Gaussians), then animated.
  - **{Video + 3D} → 4D:** your own asset — GLB/OBJ mesh or PLY Gaussians, Y-up, posed as the video's first frame — is animated; a mesh keeps its topology, UVs and textures.
- **Inputs/outputs:** video file or frame folder, ≥16 frames. Outputs: `animated.glb` (glTF skin, up to 4 joints per vertex, or one morph target per frame), per-frame Gaussian PLYs, `nodes.npz` with node positions/rotations. The GLB opens in Blender directly.
- **Requirements:** NVIDIA GPU + PyTorch ≥ 2.4. `--low_vram` gives the same results, slower. Weights download automatically from Hugging Face on first run. Author-reported speed on an H100: ~8 s per object end-to-end on ActionBench meshes vs ~91 s for V1 (11×), up to 23% better on the authors' new ActionBench-Long. Trained on synthetic data only; independent reviews note output accuracy is still low and manual cleanup in Blender is expected.

## Claim grades (reel vs record)

| Reel claim | Grade |
|---|---|
| "Meta just released ActionMesh V2" | **Verified** — code, weights and paper public days before the reel; project page hit the HN front page the same day. |
| Drag in a video → it generates the 3D model and animates it automatically ("video input, 4D output") | **Verified as a mode** — that is Video → 4D exactly as documented, and the on-screen demos (bulldog, fish, kangaroo, horse) match the documented examples. Quality caveat: author benchmarks only; cleanup expected. |
| "It uses Meta's SAM technology so you can click on anything in the video and track/rebuild it" | **False as stated for the base model** — the reel's own on-screen fine print corrects it: "*Base model does not use SAM, my demo project does." Click-to-track segmentation is Foton Labs' demo UI (his "Unclaw" project), not ActionMeshV2. The base pipeline masks/crops the subject with its own background remover. |
| Provide your own 3D model and it animates it from the video | **Verified** — {Video + 3D} → 4D, topology/UV/texture preserved, per the model card. The reel's cat demo (one cat's motion driving another cat asset) is this mode. |
| Output is animated geometry you can put directly into Blender | **Verified** — `animated.glb` is the documented output. |
| "Run it completely locally with not that much VRAM required" | **Partly true** — local inference is the documented path and a `--low_vram` mode exists, but: an NVIDIA GPU is mandatory (no Apple Silicon path — the Mac Studio cannot run it as shipped), no minimum VRAM figure is published for V2 (V1 wanted 32 GB, or 12 GB in low-RAM mode), and weights auto-download from Hugging Face on first run. The hosted HF demo is NOT local — footage uploaded there leaves the machine. |
| The free UI he made (comment "Link" + follow) | **Funnel, flagged** — a comment-keyword lead funnel for his own demo project, not a Meta product and not part of the model. Not fetched, not needed: the upstream repo is the source. |

## License verdict — the wall

**FAIR Noncommercial Research License (code and weights).** Research and evaluation only; commercial use is barred. Consequences, plainly:

- No V2 output in client deliverables, paid productions, ads, or any Ronin revenue surface.
- No vendoring the code into Kingmaker/Armor/Launcher payloads.
- Study and pattern absorption are exactly what a research license is for — that is the lane this skillset takes.

## Egress map

- **Local run, weights pre-cached:** footage never leaves the machine. This is the only acceptable route for Robbie's own footage (his footage is motion reference only, never on screen, never uploaded).
- **First run:** weights + components (motion model, DINOv2, TripoSG/TripoSplat, background remover) download from Hugging Face — a pull, not an upload; pre-download to a local dir once, then run offline.
- **Hosted HF demo:** uploads your video to a third-party server. **Refused for any Robbie footage or client material** — same standing rule as every hosted demo.

## What Ronin already has vs the gap

- **HAVE — `video-to-mocap-rig`:** footage → skeleton motion retargeted onto a rigged character (toyxyz RGB MoCap lane). Different mechanism: it needs a rig and produces bone animation, not geometry.
- **HAVE — the fight-reanimation doctrine:** Robbie's footage is motion reference; the caricature/Hoid art is what appears on screen; maneuvers indexed, generated in segments. ActionMeshV2's {Video + 3D} mode is the first feed-forward route that matches this doctrine's shape — drive the existing character asset from reference motion, topology preserved.
- **HAVE — `flito-single-image-3d`, `small-model-3d-scene-gen`, `sculta-headless-3d`, `agent-blender-scene-builder`:** stills/scene generation and headless mesh lanes; none animates an asset from video.
- **GAP (real):** feed-forward video → animated geometry, and specifically the **identity + sparse-node factorization** as a motion representation — compact (128 nodes/frame), representation-agnostic (mesh or Gaussians), long-sequence stable. No Ronin lane currently represents motion this way.
- **GAP (seat):** the only local seat that could even evaluate V2 is NVIDIA — the DGX Spark class machine, not the Studio Ultra (Apple Silicon). Evaluation is seat-walled until an NVIDIA box is in hand, and even then it is research-only.

## Sovereign recipe

1. **Absorb the factorization pattern, not the artifact.** The transferable design: split any animated-asset problem into (a) a fixed identity extracted once, (b) a sparse explicit pose (nodes/control points) per frame, (c) a motion generator that produces only pose trajectories. This representation is what makes long sequences cheap and lets one motion source drive meshes and Gaussian assets alike. Write Ronin motion work (mocap-rig outputs included) in this shape: identity asset + per-frame node/control trajectories as the interchange, `animated.glb` skin export as the delivery.
2. **Route the pattern onto permissive parts.** The clean-room rebuild assembles from openly licensed components (own or MIT/Apache pieces in the existing Blender/scene-as-code lanes); V2's code and weights never enter the build. If a component in the chain (e.g. a first-frame asset generator) carries a noncommercial or source-available license, it gets the same treatment: pattern yes, artifact no.
3. **Evaluation protocol, if an NVIDIA seat appears:** run V2 locally, weights pre-cached, on throwaway public footage only — never Robbie's footage, never client material — and grade output against the reel's demos (topology stability over long clips, cleanup minutes per asset in Blender). The numbers decide whether the pattern is worth the clean-room build; the license bars shipping its outputs regardless of how good they grade.
4. **Refuse:** the hosted HF demo for any real footage; the comment-"Link" funnel (go to the upstream repo); any commercial use of V2 outputs; any framing of V2 as "open source" — it is source-available research code.

## Available connectors

- [Instagram](/opt/hatch/connectors/instagram/CONNECTOR.md) for reading the source reel and checking the returned permalink against the requested shortcode.
- GitHub / Hugging Face public pages for the repo, model card and LICENSE.txt — read the license file itself, never the badge.

## Alternatives for better results

- Rest any adoption verdict on a local evaluation run with measured cleanup time, never on the reel's demos or the authors' H100 benchmarks.
- For production motion today, the mocap-rig lane remains the shippable route; this skillset is the pattern file for the feed-forward lane, filed study-grade until a clean-room build exists.
