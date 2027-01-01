---
name: code-animation-studio-stack
description: Code-driven animation studio stack — motion-design skill (timing/easing/Disney 12 principles) + Remotion + three.js + GSAP + Manim + WhisperX + FFmpeg as one agent-operated pipeline from brief to exported video. Distilled from @asharasjad reel DfxCq5oBAAO (2026-12-14). Use when Robbie wants an explainer, motion-graphic, caption-burned, or 3D-titled reel built deterministically in code instead of a video model.
---

# Code Animation Studio Stack

Distilled 2026-12-14 from @asharasjad reel DfxCq5oBAAO
(shortcode verified in returned permalink; posted
2026-11-15, 371 likes / 470 comments at fetch; caption:
"20 FREE REPOS THAT TURN AI INTO AN ANIMATION STUDIO.
Motion skills, Remotion, three.js, GSAP, Manim, WhisperX
and FFmpeg, all in one list. Comment \"MOTION\"...").
Source is media-understanding transcript, on-screen text,
and narrative. The reel presents a viral X post by
@0xMovez ("These 20 GitHub repos will turn your Fable 5.2
into a premier motion studio"); the full 20-repo list sits
behind the comment gate and was NOT retrieved — only the
components named on screen are distilled here. Do not
invent the other entries.

## The technique (verified)

One pipeline, each repo owning one stage, an agent
operating all of it:

1. **Motion-design skill first** — the named first entry
   is LottieFiles' motion-design-skill
   (github.com/LottieFiles/motion-design-skill, shown on
   screen), which teaches the agent timing, easing, and
   Disney's 12 principles of animation. Craft rules before
   tools: the skill is what stops code animation from
   looking like a slideshow.
2. **Remotion** — programmatic video composition (React
   components rendered frame-by-frame to video); named in
   the caption as a core stack piece.
3. **three.js** — 3D scenes inside the composition.
4. **GSAP** — timelines: sequenced, eased motion of
   elements over time.
5. **Manim** — explainers: math/diagram animation in the
   3Blue1Brown style.
6. **WhisperX** — word-by-word captioning from the audio
   track, timed per word.
7. **FFmpeg** — final export/mux: encode, scale, burn,
   loudness, container.

The reel's own framing: "It covers the whole pipeline...
basically the best list out there... to make your videos
better with motion graphics." One skeptical comment is
worth keeping: whether an agent alone suffices vs pairing
it with a video-editor engine — i.e. this stack replaces
the editor for generated motion, not for cutting footage.

## Recipe

- Brief → shot list with per-shot stage owner: type/kinetic
  (Remotion+GSAP), 3D insert (three.js), diagram (Manim),
  captions (WhisperX), master (FFmpeg). One stage per shot;
  no shot needs two renderers.
- Load the motion rules before writing animation code:
  easing curves (no linear moves), anticipation/overshoot,
  stagger, hold beats. If the LottieFiles skill is adopted,
  absorb it as a method file under Kingmaker governance —
  canonical upstream only, license checked first (below).
- Compose at final spec from the start: 1080×1920, fps
  locked (30), safe zones for captions/UI chrome.
- Render deterministically: same code + same assets =
  same frames. Version the composition in git; a reel is
  a commit, re-renderable on demand.
- Captions from the actual audio via WhisperX word timings,
  styled once as a component, never hand-timed.
- FFmpeg master pass: H.264/AAC, loudness normalized,
  cover frame extracted; ffprobe before delivery.

## Ronin / Hoid adaptation

- This is the deterministic lane beside generated Hoid
  footage: kinetic-type product explainers (Armor seat,
  Kingmaker loop, PQC explainer via Manim-style diagrams),
  price/membership cards, caption-burned voice reels —
  all re-renderable when copy or pricing changes, which
  generated video is not.
- Hoid appears as locked still/art or generated insert;
  type, diagrams, and UI proof move in code around him.
  Mask law and brand-animation skills still govern look.
- Fits Kingmaker doctrine directly: tools registered with
  name/purpose/schema, callable headless in background,
  method file updated with what worked — the stack is a
  capability Kingmaker operates, not a seat-delivered
  one-off. Public copy never names the tools or labels
  Ronin systems "AI".
- The comment-gate funnel ("comment MOTION") is the
  creator's, not Ronin's: Ronin endpoint is a
  conversation; a keyword gate only if Robbie orders it.

## Honest limits

- Cloud vs local: the renderers (Remotion, three.js,
  GSAP, Manim, WhisperX, FFmpeg) run locally — this is
  the local-first lane. The agent driving them may be a
  cloud brain (the reel's premise is a hosted agent,
  "Fable 5.2"); keep the split explicit: code and renders
  stay on Robbie's machine, prompts to a cloud brain do
  not. WhisperX model weights download once, then run
  offline.
- License unknowns — flagged, not assumed: the full
  20-repo list was not retrieved, so most entries' names
  and licenses are unknown. For the named pieces, verify
  each license at canonical upstream before commercial/
  client use — in particular Remotion and GSAP have
  historically carried commercial-use conditions distinct
  from plain MIT, and the LottieFiles skill's license was
  not verified in this extraction. "20 FREE REPOS" is the
  reel's claim, not a license finding.
- Code animation is not footage: it cannot cut, grade, or
  rescue real video (that stays ffmpeg/editor work), and
  3D via three.js is real-time raster, not film VFX —
  for scene-as-code 3D/VFX see the scene-as-code-vfx
  skill.
- Nothing in this stack was installed or run during
  extraction; every stage is unproven on Robbie's machines
  until a first end-to-end render receipts it.

## Proof checklist

- [ ] Shot list assigns each shot one stage owner
- [ ] Motion rules applied: eased moves, no linear slides,
      stagger/holds visible in frame grabs
- [ ] License verified at canonical upstream for every
      component used commercially — unknowns flagged, not
      waved through
- [ ] Captions word-timed from actual audio, legible muted,
      inside safe zones
- [ ] Re-render from clean checkout reproduces the reel
      (deterministic, committed)
- [ ] ffprobe 1080×1920, loudness checked, cover frame set
- [ ] No tool named publicly; not posted w/o Robbie's yes
