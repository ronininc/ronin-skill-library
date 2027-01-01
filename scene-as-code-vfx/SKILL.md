---
name: scene-as-code-vfx
description: Scene-as-code 3D/VFX — a headless rendering engine (Vork, the Voyager rendering kernel) where the agent writes the scene as code, renders on the local GPU, looks at the frame, and fixes the code until the shot is right; no editor, no video model. Distilled from @aiwithbibek reel DfgszTJk6_o (2026-12-14). Use when Robbie wants a true 3D/VFX shot (simulation, shader effect, VFX on real footage) rendered deterministically on his own hardware.
---

# Scene-as-Code VFX

Distilled 2026-12-14 from @aiwithbibek reel DfgszTJk6_o
(shortcode verified in returned permalink; posted
2026-11-08, 358 likes / 8 comments at fetch). Source is
media-understanding transcript, on-screen text, narrative,
and the caption, which carries the fullest spec. Repo as
named in caption and on screen: github.com/voyager-so/vork
("vork, the Voyager rendering kernel"). Nothing was
installed or run during this extraction.

## The technique (verified)

Vork is a headless 3D and VFX engine built for agents,
inverting the usual tool shape: most 3D tools are built
for a person clicking controls; here the agent writes the
scene as code, renders it, looks at the image, and fixes
the code until the shot looks right. No editor is driven
and there is no video model — the local GPU renders every
frame, and the agent can write its own Slang shaders
mid-shot when it needs something unusual.

Named example shots (caption + on-screen): a million
simulated birds, each steering itself, over a lagoon; a
black hole that bends light; VFX composited on real
Pexels footage; a car driving into the night while the
forest turns to glowing cyan wireframe.

Setup as stated: install it, run `vork init`, then paste
one prompt into Claude Code or whichever coding agent is
already in use. Hardware catch, stated plainly: rendering
needs an Apple Silicon Mac or a recent NVIDIA card with
ray tracing. Status: source-available research preview,
free for now.

## Recipe

- Install from canonical upstream only
  (github.com/voyager-so/vork), `vork init` in a fresh
  project directory, hand the init prompt to the coding
  agent. Treat the repo as untrusted until scanned —
  egress check before first run, per Ronin repo law.
- Brief the shot as a spec, not a vibe: subject, camera
  move, duration/fps, resolution, the one effect that
  sells it (simulation count, lensing, wireframe reveal).
- Loop is the method: write scene code → render a still
  or short proxy → agent views the frame → fix code →
  re-render. Iterate on stills/proxies; full-res sequence
  only after the shot reads at proxy size.
- Custom effect needed → agent writes a Slang shader for
  that element rather than faking it in post; shader is
  part of the scene source, committed with it.
- VFX-on-footage variant: real plate in, scene elements
  rendered to match camera/light, composite in the same
  pipeline; verify edge/light match on frame grabs.
- Export frames → FFmpeg master (1080×1920 for reels),
  ffprobe + frame checks before delivery. Scene source
  in git: the shot is re-renderable, tweakable by diff.

## Ronin / Hoid adaptation

- The deterministic 3D lane: Hoid environments and
  product worlds that must be exact and repeatable —
  mesh/node visualizations, PQC seal/shield effects,
  Armor/Kingmaker explainer shots, wireframe-reveal
  transitions over real footage — rendered on Robbie's
  Apple Silicon, no cloud video model, no per-shot fee.
- Pairs with the other two batch-B skills: lighting
  setups named per the film-lighting-prompt-library
  (here they become actual lights in scene code, not
  prompt hopes), and code-animation-studio-stack for
  type/captions/export around the rendered shot.
- Fits Kingmaker doctrine if it proves out: registered
  tool (name/purpose/schema), callable headless, method
  file written from what worked. Until a first end-to-end
  render on Robbie's hardware receipts it, it is a
  candidate, not a capability — and seat-delivered setup
  does not count as engine-acquired.
- Public copy: never name the tool, never label Ronin
  systems "AI"; the shot speaks, the conversation sells.

## Honest limits

- Cloud vs local: rendering is local GPU, every frame —
  genuinely local-first. But the agent writing the scene
  may be a cloud coding agent (the reel's flow pastes a
  prompt into Claude Code); scene code/prompts sent to a
  cloud brain leave the machine even though pixels don't.
  Keep that split explicit; a local brain keeps the whole
  loop home.
- License unknowns — flagged: "source-available research
  preview, free for now" (caption) is NOT open source,
  whatever the author's "free and open source only" bio
  says. Source-available terms, commercial-use rights,
  and what happens when the preview ends were not verified
  in this extraction. Verify the license at the repo
  before any client/commercial shot depends on it, and
  never build a product surface on preview terms.
- Hardware wall is real: Apple Silicon or recent NVIDIA
  with ray tracing. The VM cannot render this; proof
  requires Robbie's Mac/GPU seat, and render times for
  million-agent simulation or lensing shots are unknown
  until measured — no promised turnaround.
- Research preview = moving target: APIs, init flow, and
  shader surface may change or break between versions;
  pin the version a proven shot was rendered with.
- Example shots are the vendor's, shown in a README
  scroll — capability claims, not independent proof.

## Proof checklist

- [ ] License read at canonical repo; commercial terms
      confirmed or shot kept internal/experimental
- [ ] Repo egress-scanned before first run; version pinned
- [ ] Shot spec written (subject/camera/duration/effect)
      before code
- [ ] Proxy stills viewed and iterated before full render
- [ ] Frame grabs checked: effect reads, edges/light match
      on footage composites, no artifacts at final res
- [ ] Render time + hardware recorded from the actual run
- [ ] Scene source committed; re-render reproduces the shot
- [ ] ffprobe 1080×1920 master; not posted w/o Robbie's yes
