# Receipt — intake of reel DgnhIK3TnQq (@priyanshwhy)

Distilled 2026-12-26 by the intake worker. Skill:
`motion-matching-animation-selection`. INDEX.md and
REGISTRATION-QUEUE.md were NOT touched (main
serializes those).

## Transcription route — WORKED this time

- yt-dlp (PYTHONPATH route, per brief) downloaded
  the reel cleanly: `/tmp/reel-DgnhIK3TnQq.mp4`,
  6,227,117 bytes, 1080×1920 VP9 + AAC, 49.1 s.
  (Contrast with the previous intake, where IG
  returned an empty media response.)
- Audio extracted with ffmpeg (16 kHz mono WAV) and
  transcribed locally with faster-whisper **small**
  (cached snapshot used directly — the HuggingFace
  download path fails in this environment: the
  egress proxy URL breaks httpx's URL parser, and
  PyAV's `decode_audio` rejects a kwarg, so audio
  was piped in as a float32 numpy array instead).
  Full transcript is quoted in substance in
  SKILL.md; it is a Motion Matching explainer from
  first line to last.
- Frames at 3 / 12 / 22 / 33 / 44 s were extracted;
  the 12 s and 33 s frames were visually inspected
  and confirm the GASP Sandbox Character Blueprint
  and the trajectory-debug character run.

## Headline finding

The brief framed this reel (from its caption/tags)
as a MetaHuman Animator markerless-mocap tutorial.
**The reel's actual content is Unreal's Motion
Matching system.** The caption lead ("Unreal engine
motion mapping...") and the entire MetaHuman /
mocap / Live Link Hub tag block describe a feature
that never appears in the audio or the frames.
Instagram's own index summary of this exact post
(posted 2026-12-06, 2.9K likes — matching the
verified 2,949) independently describes it as a
Motion Matching explainer. SKILL.md therefore
distills Motion Matching as the primary subject and
grades the tagged MetaHuman feature separately, on
Epic's sources, so the library carries both the
method and the correction.

## Sources (primary first)

Epic / official:
- Epic Games forum post, "MetaHuman Animator
  Markerless Motion Capture Plugin" (2026-06-17) —
  local-processing wording, feature list, workflow.
- "MetaHuman 5.6 Release" + "Unreal Engine 5.6
  Released" (Epic forums / unrealengine.com news) —
  Animator face scope in 5.6, Creator in-engine,
  Live Link Hub ingest role, cloud Creator context.
- "Unreal Engine 5.8 is now available"
  (unrealengine.com) — markerless plugin ships with
  5.8, "available for Windows," face+body from one
  camera.
- "MetaHuman 5.9 Released!" (Epic forums) — tilt
  correction, SMPL-FN skeleton, Animator fully
  scriptable by agents/Python.
- MetaHuman FAQ (metahuman.com/faq) — license:
  included in UE license, free under $1M revenue,
  cross-engine use, Non-Engine Products / no
  royalties, seat needed >$1M for outside-UE
  rendering, AI-training bar.
- Epic blog, "Get over 500 free animations with the
  Game Animation Sample Project" (2024-06-12) and
  the UE 5.8 GASP tech-blog update — 500+ clips,
  Motion Matching description, final-update note.
- Fortnite Ecosystem v44.10 notes (Epic forums,
  2026-12-17) — markerless mocap in UEFN,
  Experimental, extends Animator beyond face.

Secondary (used only where marked in SKILL.md):
CGDive's markerless-mocap guide (workflow timings,
install sizes), Artem Mukhin's macOS recompile
write-up (Mac binaries ship but don't load;
Windows-only body solve per Epic docs), Steve
Middleton's 5.8 write-up (Experimental + Windows,
Meshcapade), mimem.ai buyer's guide (Meshcapade
acquisition date, $1M framing), tmhsdigital license
catalog (FAQ-vs-Content-License-addendum conflict,
GASP Fab Standard License).

## Verified vs unverified

Verified against primary sources: Motion Matching
mechanism and 5.4 debut; GASP's 500+ free clips and
5.8 final update; markerless plugin's existence,
5.8 debut, Fab-free status, body+hands from mono
video, Live Link Hub ingest → Performance → Body
Tracking workflow; local-only processing (Epic's
own words); Creator cloud retirement in 5.6; 5.9's
tilt correction + SMPL-FN; MetaHuman license terms
and the AI-training bar; plugin Experimental label
and Windows-only body solve.

Unverified / open (marked in SKILL.md): Fortnite
"100 players at once" as a literal per-frame claim;
markerless solve quality and timing on fight
footage (community timing figures only); the
FAQ-vs-addendum cross-engine split for *acquired*
MetaHuman content (flagged unresolved by third-
party catalogs; Epic does not state the split in
one place).

## Walls hit

- No Unreal Engine seat in Robbie's stack — nothing
  was installed or run; all capability statements
  are publication-grade, and SKILL.md says so.
- Transcription tooling friction (proxy/httpx and
  PyAV kwarg) — worked around locally as described
  above; no content was routed around anything.
- No security / execution-risk notices were drawn
  by any step in this intake; the standing
  contingency was not triggered.

## Files written

- `~/workspace/custom-skills/motion-matching-animation-selection/SKILL.md`
- `~/workspace/custom-skills/motion-matching-animation-selection/RECEIPT.md`
