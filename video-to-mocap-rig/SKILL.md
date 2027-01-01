---
name: video-to-mocap-rig
description: Video-to-motion-capture pipeline — turn ordinary footage into editable 3D animation on a rigged character (RGB MoCap by toyxyz), no suit, local PC. Distilled from @renderrides reel DgIyzy2Sxfv (2026-12-14). Use when Robbie wants fight footage reanimated onto Hoid/a 3D character, dance/action clips retargeted, or a mocap route evaluated before spending on hardware.
---

# Video to MoCap Rig

Distilled 2026-12-14 from @renderrides (Agniv Duarah)
reel DgIyzy2Sxfv — shortcode verified in returned
permalink; posted 2026-11-24, 4,616 likes / 1,223
comments at fetch. "Toolkit Tuesday Episode 16."
Technique below is from the media-understanding
narrative + transcript + on-screen text; the tool itself
was not run in this extraction.

## What the source demonstrates (verified)

1. **The hook is a price collision:** a Rokoko Smartsuit
   Pro II at $2,295 on the wall vs. a free app that made
   the animation shown. "Motion capture might be dead"
   is the opening line — then he walks it back.
2. **The tool: RGB MoCap by toyxyz** — free, open-source
   Windows app. Workflow as presented: open a clip, pick
   a person, it rebuilds full-body motion in 3D, fingers
   included, with foot-sliding reduction.
3. **Retarget targets:** VRM or Mixamo characters;
   streams into Blender, MetaHuman, and Unreal Engine.
   Demos shown: dance videos → animated characters,
   motion applied to a Spider-Man model.
4. **Local, not cloud** — runs on your own PC. That is a
   stated selling point, and it matches Ronin doctrine.
5. **The catch, stated on camera:** Windows + NVIDIA GPU
   + >40 GB free space required; most underlying models
   are **non-commercial use only**, so paid client work
   still needs the hardware suit. He explicitly calls
   out creators who hide this to farm comments.
6. **Funnel:** comment "TOOLKIT" for the DM link — he
   names the tool anyway, so the gate is engagement,
   not secrecy.

## Recipe (pipeline)

- Source clip: single subject, full body in frame,
  minimal occlusion, steady camera. Fight footage:
  pick top-tier exchanges where both bodies stay
  separable — pick one person per pass.
- Install RGB MoCap (toyxyz, GitHub) on a Windows +
  NVIDIA machine with >40 GB free; verify model
  licenses in the repo before any commercial use.
- Run extraction → inspect skeleton overlay against
  source frames (feet, hands, hip rotation) before
  retargeting. Foot-slide reduction on.
- Retarget to VRM/Mixamo rig; stream or export into
  Blender for cleanup (keyframe fixes on contacts,
  throws, ground work — grappling will need the most).
- Render character in venue; composite/edit per the
  target format skill (e.g. athletes-unconventional-
  spaces for venue collision).

## Ronin / Hoid adaptation

- **Fight reanimation engine candidate:** Robbie's own
  fight footage as motion reference → mocap → Hoid rig.
  This is exactly the footage-is-reference rule made
  mechanical: his motion, the character on screen,
  Robbie never appears.
- Local-only processing fits the sovereign stack — no
  footage leaves the machine. Say so in copy if used;
  never name the tool publicly per standing rule.
- **License wall is real:** non-commercial models mean
  this route is for personal/organic content proofs,
  NOT paid client deliverables, until licenses are
  verified model-by-model or replaced. Hardware suit
  (Rokoko-class) remains the commercial route.
- Hardware gate: needs Windows + NVIDIA. The Mac studio
  does not run it as presented; a Windows/NVIDIA seat
  or a port/alternative must be named before promising
  output. Commenters asked about AMD/Linux — unresolved
  in the source.

## Proof checklist

- [ ] Source clip: subject separable, full body, steady
- [ ] Skeleton overlay frame-checked vs. source (feet/hands/hips)
- [ ] Foot sliding inspected at contact moments
- [ ] Retarget rig proportions matched to character
- [ ] Grappling/contact frames hand-cleaned in Blender
- [ ] License status of every model recorded before use
- [ ] Commercial vs. personal use decided before render
- [ ] Render frame-checked; not posted w/o Robbie's yes

## Honest limits

- Extracted from a presenter reel, not a hands-on run:
  quality claims (fingers, foot-slide) are the creator's
  demo, unverified on fight footage — throws, clinch,
  and ground work are the hardest case for monocular
  mocap and will degrade first.
- Non-commercial model licenses block paid work as
  shipped; "free app" ≠ free to monetize.
- Windows/NVIDIA/>40 GB requirements are from the reel;
  current repo requirements may differ — verify at
  install time, from the canonical repo only.
