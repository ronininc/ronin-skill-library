---
name: ai-motion-studio-control-plane
description: AI Motion Studio (gmidave/ai-motion-studio, MIT) graded from @askgpts carousel DhVM8V8E9iy (2026-12-24, permalink verified) + repo README vetting — a control plane (agent routing rules + 6 domain skills + profile installer + license/hardware catalog) over 38 upstream creative tools for Claude Code / Codex / Cursor. It vendors none of them. Absorbed as method: the control-plane packaging pattern for Ronin's creative stack (core-first profiles, check-before-install, per-tool license + hardware catalog), plus the CAD leg Ronin had not filed. Refused: the artifact as a dependency, installing all 38, and every non-commercial upstream for Ronin production.
---

# AI Motion Studio — Control Plane over 38 Creative Tools

Distilled 2027-01-01 from @askgpts (Ask GPTs, verified,
150,977 followers) carousel DhVM8V8E9iy, posted
2026-12-24 04:27:51 (provider timestamp); permalink
verified — the CLI's returned `url` matches the requested
shortcode exactly. Three slides, no video, no transcript;
caption + stored narrative read. Slide 1 shows the GitHub
repo; the repo (gmidave/ai-motion-studio, curated by
@GMIDave) was read at its README on 2027-01-01. The post
is a promotion with a comment-"STUDIO" DM funnel
(913 comments at fetch); every number in it is a vendor
claim until checked against the repo — which is what
happened here.

## What the thing actually is

Not a bundle. The repo contains no creative tools. It is
a control plane an agent reads when pointed at the repo:

- **Routing rules** — `AGENTS.md` (Codex/Cursor) +
  `CLAUDE.md` (Claude Code) telling the agent which
  engine owns which kind of shot.
- **6 standalone skills** (`skills/`): motion-graphics,
  3d-and-cad, ai-video-and-splatting, editing-and-export,
  captions-and-subtitles, voice-and-audio.
- **Modular installer** (`setup/install.sh`) with
  profiles — core, motion, 3d, ai-3d, ai-video, editing,
  audio, all — and a `--check` mode that inventories what
  is already installed before installing anything.
- **Starter templates** (`templates/`) and **pipeline
  scripts** (`pipelines/`: mastering, auto-captions,
  background cutouts, GLB mesh inspection), plus a
  Blender MCP config example.
- **A 38-tool catalog** (`docs/TOOLS.md`) with verified
  licenses and hardware notes per tool.

Rule #1 in the README: start with the Core 3
(HyperFrames + Remotion + FFmpeg); do not install all 38.

The 38, by leg: Motion & code video (5: HyperFrames,
Remotion, Manim, Motion Canvas, MoviePy) · 3D/CAD/
shaders (10: Three.js, Blender MCP, FreeCAD, OpenSCAD,
CadQuery, Manifold, SuperSplat, model-viewer, gsplat,
LYGIA) · AI video / image-to-3D / splatting (8: ComfyUI,
Wan2.2, rembg, Gaussian Splatting, Hunyuan3D-2, TRELLIS,
Nerfstudio, TripoSR) · Digital humans / meshes (5:
LivePortrait, Open3D, MeshLab, InstantMesh, trimesh) ·
Editing / captions (5: yt-dlp, OpenCut, FFmpeg,
whisper.cpp, LosslessCut) · Voice / music (5: Fish
Speech, Chatterbox, AudioCraft, Tone.js, Demucs).

## Claim grades

- **"Connects 38 creative tools"** — partly true. The
  repo catalogs and routes to 38 upstream repos; it
  vendors none of them, and a given machine only ever
  has the profiles it installed. "Connects" = routing
  rules + installer, not integration shipped.
- **"Open-source toolkit"** — partly true. The repo's own
  scripts/templates/skills/docs are MIT (verified in the
  README's license section). The stack is not uniformly
  open or commercial-clean: Remotion (own license, free
  only for individuals / ≤3-person orgs), LYGIA
  (Prosperity 3.0.0, non-commercial), AudioCraft weights
  (CC-BY-NC-4.0), original Gaussian Splatting
  (research/non-commercial), Hunyuan3D-2 (Tencent
  Community License, excludes EU/UK/South Korea), Fish
  Speech (community license with revenue caps), plus
  GPL/LGPL upstreams (ComfyUI, Blender MCP, MeshLab,
  OpenSCAD, LosslessCut, FreeCAD, FFmpeg).
- **"Works through Claude Code, Codex, or Cursor"** —
  verified (AGENTS.md / CLAUDE.md routing is the repo's
  core mechanism).
- **"6 specialised skills"** — verified (the six `skills/`
  directories are listed in the repo architecture).
- **"Complete / studio-grade production studio"** —
  unverified vendor claim. The carousel demonstrates
  nothing: three slides of AI-generated promo imagery,
  no output produced on screen. The repo is routing +
  installer + templates; production quality depends
  entirely on the installed upstreams and the seat's
  hardware. Nothing was installed or run in this intake.
- **Capability list (motion graphics, 3D/CAD, AI video,
  VFX, audio)** — partly true: real via the named
  upstreams, conditional on profile install; the ai-3d
  and ai-video profiles require an NVIDIA CUDA GPU
  (Wan2.2 wants 12–24 GB+ VRAM).

## Ad / funnel flag

Comment-"STUDIO"-for-a-DM-link funnel on a free public
repo whose URL is visible on slide 1 — the gate is
engagement farming, not access. The account's bio is
"DM for promotions and collabs"; treat the post as a
paid-shaped promotion. Funnel refused; repo taken
directly from GitHub.

## Stack-first check (what Ronin already has)

- The pipeline core is already filed: **code-animation-
  studio-stack** (Remotion + three.js + GSAP + Manim +
  WhisperX + FFmpeg, brief → exported video) covers the
  motion leg; **hyperframes** is already an absorb
  directive in the remake belt (HTML→video); Blender
  lanes (agent-blender-scene-builder, sculta, bob),
  scene-as-code-vfx, raea (one composition → every
  output), open-higgsfield-router-studio (the cloud-model
  router shape, method only) and the Kingmaker
  tool-wiring doctrine (a tool is done when registered
  with name/purpose/schema) all predate this drop.
- No prior intake of AI Motion Studio or @GMIDave exists
  in the library or memory record — this is a first
  encounter, not a follow-up.
- The genuine gaps: (1) the **packaging pattern itself**
  as a named method for the creative stack — routing
  file + domain skills + profile installer + license/
  hardware catalog in one repo an agent self-serves;
  (2) the **CAD leg** — parametric CAD (CadQuery,
  FreeCAD, OpenSCAD, Manifold) and mesh plumbing
  (trimesh, Open3D) had no filed skill.

## Absorbed (method, clean-room)

1. **Core-first profile installation.** Any multi-tool
   Ronin stack ships with profiles and a default core
   (for the creative stack: HyperFrames + Remotion +
   FFmpeg). Never install the full catalog up front;
   a profile is added when a real job names its leg.
2. **Check before install.** The installer inventories
   the seat first (`--check`) and reports present/absent
   per tool — the creative-stack instance of Ronin's
   verify-on-the-actual-machine rule.
3. **Catalog with license + hardware per tool.** Every
   catalog entry carries its license verdict and its
   hardware floor next to its name, in the catalog
   itself — not in a separate notices file nobody reads.
   (Ronin's Brain Library listed-vs-run honesty table
   from the Open-Higgsfield intake is the sibling rule.)
4. **Routing file as the product surface.** AGENTS.md /
   CLAUDE.md-style routing ("which engine owns which
   shot") is what makes a tool collection agent-operable;
   the collection without routing rules is a pile. This
   is Kingmaker's tool-wiring doctrine in repo form —
   credit it as outside validation, absorb the per-shot
   routing phrasing for creative jobs.
5. **CAD leg, external-tool only.** CadQuery (Apache-2.0)
   and Manifold (Apache-2.0) are the admissible first
   picks for parametric CAD scripting; trimesh / Open3D
   (MIT) for mesh inspection and repair. GPL CAD
   (FreeCAD LGPL-2.1, OpenSCAD GPL-2.0) stays an external
   tool invoked via CLI, never vendored.

## Refused / walls

- **The artifact as a dependency** — single-curator repo
  created 2026-12-17, two weeks old at intake; absorb
  the pattern, pin nothing to it.
- **Non-commercial upstreams for Ronin production:**
  LYGIA, AudioCraft weights, original Gaussian
  Splatting (use gsplat, Apache-2.0), Hunyuan3D-2,
  Fish Speech, and Remotion beyond its free tier — each
  enters Ronin work only under its own terms, checked
  per job.
- **Seat wall:** ai-3d / ai-video profiles are CUDA —
  they do not run on Ronin's Apple Silicon seats
  (Mac Studio / MacBook). Those legs stay on the
  already-filed local lanes (Wan via happy-wan method,
  splatting via flito / reality-view verdicts) until a
  CUDA seat exists.
- **Voice cloning** (Fish Speech / Chatterbox) — Ronin
  law: voice cloning needs Robbie's say-so, per use.
- The comment funnel and the post's "complete studio"
  framing — neither is evidence of a working studio.

## Sovereign recipe

Kingmaker already is the control plane; the creative
stack becomes one of its registered capability sets:
the code-animation-studio-stack pipeline as the core
profile, Blender/Sculta lanes as the 3d profile,
CadQuery + trimesh as the cad profile, whisper.cpp
captions and Demucs-fork audio as the editing/audio
profiles — each tool registered with name, purpose,
schema, license verdict and hardware floor in one
catalog, installed profile-by-profile on the seat that
runs it, all renders local. First proof: a `--check`-
style inventory of the Studio seat against that catalog,
then one core-profile job rendered end to end.

## Proof checklist

- [ ] Catalog entry exists for every creative-stack tool
      with license verdict + hardware floor filled
- [ ] Core profile renders one job end to end on a Ronin
      seat (HyperFrames + Remotion + FFmpeg)
- [ ] Installer/check step reports present/absent per
      tool from the actual machine, not from memory
- [ ] No non-commercial upstream in a production render
      without its terms checked for that job
- [ ] CUDA-walled legs named as walled, not silently
      skipped
