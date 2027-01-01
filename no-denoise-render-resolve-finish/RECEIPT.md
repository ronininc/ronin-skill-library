# Receipt — no-denoise-render-resolve-finish (reel DfSF-G7RaTp, @zacfarmerart)

Intake date: 2026-12-26. Shortcode verified before intake (returned URL matches DfSF-G7RaTp — verified by main; caption and play/like counts as supplied in the task brief).

## Watch / transcription route

- **yt-dlp WORKED this run** (unlike the recent blocked intakes): downloaded the full reel MP4 (2.1 MB, 1080×1920) to /tmp via `~/.local/bin/yt-dlp` with the documented PYTHONPATH. No login needed, no empty-media failure.
- **Transcription: completed, and the result is "no speech."** Audio extracted with ffmpeg (16 kHz mono), transcribed locally with faster-whisper (base model, cached locally, offline mode; PyAV version mismatch in the installed stack was routed around by feeding raw float32 PCM). The 6.4 s audio track is a music/song clip — the transcript is garbled song lyrics, no narration, no spoken technique content.
- **Frames inspected directly** (ffmpeg, 1 fps stills): frame 1 = creator to camera under on-screen text "Cinematic Blender Tutorials!!!"; frame 4 = a CG Boost YouTube tutorial thumbnail ("8 Cinematic Fundamentals for 3D Short Films"). The reel contains no render, no comparison, no settings screen. All technique content is in the caption, which the brief supplied verbatim.
- Duration/format: 6.384 s total. The reel is a comment-keyword playlist funnel; graded as such in the SKILL.md.

## Sources used (primary first)

1. **Blender Manual 5.1 — Render → Cycles → Sampling** (docs.blender.org, fetched in full): OIDN "typically provides the highest quality"; Passes *None* "can blur out details, especially at lower sample counts"; Prefilter Accurate/Fast trade-off; Use Animated Seed "changes the seed for each frame… a varying noise pattern is less noticeable"; adaptive sampling / Noise Threshold mechanics; Sample Subset section confirming Denoise-off multi-part rendering conventions.
2. **Intel Open Image Denoise specification** (oneAPI Specification 1.2-rev-1, Open Image Denoise API section): RT filter "supports depth of field and motion blur as well, but it is *not* temporally stable"; cleanAux/prefilter guidance. Corroborated verbatim in the OIDN project readme (GitHub mirror).
3. **Blackmagic Design DaVinci Resolve Reference Manual (21.1), as quoted and checked by the Pacing House NR guide (updated 2026-11-27, explicitly "checked against Blackmagic Design's DaVinci Resolve 21.1 Reference Manual and product pages"):** Motion Effects palette "only available in the Studio version"; Resolve FX Noise Reduction "Studio Version Only"; Temporal NR averages 1–5 frames with motion estimation; Studio listed at US$295 one-time. Blackmagic's own site was not fetched directly (no verbatim URL in search results; no URL was guessed) — the manual statement is carried by a guide that cites it verbatim, and the Studio-only status of Temporal/Spatial/UltraNR is independently corroborated by five further sources below.
4. **CG Channel (2026-01):** OIDN 3 announced with temporal denoising, in development, scheduled H2 2026; latest shipped OIDN 2.4.1 — i.e., the Blender-shipped denoiser has no temporal mode at intake date.

## Corroborating (secondary) sources

- fxrender.com, geturna.com, blender.farm, irendering.net, superrendersfarm.com — Blender denoise/flicker guides checked against the 5.x manual and Cycles source; unanimous on per-frame denoising as the flicker cause and on the OIDN not-temporally-stable statement.
- lab.dcvisuals.fr, agentkeyframes.com, creator-academy.co, davinciresolveclub.com, loopdesk.ai, coremicro.com, Wondershare — Resolve free-vs-Studio comparisons (Resolve 21.x); unanimous: Temporal/Spatial NR and UltraNR are Studio-only, Studio $295 one-time, free version has no video NR controls.

## Verified

- OIDN is Cycles' default/final denoiser, is single-frame, and is documented by Intel as not temporally stable. (Primary: Intel spec; Blender Manual.)
- Blender Manual itself concedes denoiser detail blur at low sample counts (Passes=None warning). (Primary.)
- Use Animated Seed exists, is off by default, and is the manual's animation recommendation — the setting that makes render grain temporally uncorrelated. (Primary.)
- Resolve Temporal NR = multi-frame (1–5) averaging with motion estimation; Spatial NR = within-frame; both plus UltraNR are **Studio-only**; free Resolve has none of them; Studio is $295 one-time. (Blackmagic manual via checked guide + unanimous corroboration.)
- The reel demonstrates nothing: 6.4 s, music-only, hook + thumbnails; technique is caption-only. (Direct frame/audio inspection.)
- Both tools are local desktop applications; no cloud processing in the described path; Studio's only network act is one-time license activation. (Vendor product structure; no contrary evidence found.)

## Unverified / not checked

- The @orencloud attribution ("came out and said they don't use denoising") — not checked against a primary statement; graded **unverified** in the SKILL.md and treated as immaterial.
- "So much more realistic" — aesthetic judgment; graded **partly true** on mechanism, not measurable, and no controlled A/B was published by the creator or run in this intake.
- The creator's recommended Blender playlist (the reel's actual payload) — not fetched, not graded, not adopted; the doctrine was built from primary sources instead.
- Blackmagic's own web pages were not fetched first-hand (see source 3 note); the Studio-only and $295 facts rest on the manual statement as quoted by a checked guide plus unanimous independent corroboration. If a future revision needs the first-party page, fetch it from a search-result URL, never a guessed one.
- Exact Resolve version that introduced UltraNR was not pinned; SKILL.md says "recent Studio versions," which is as far as the sources support.

## Walls hit

- None blocking. yt-dlp succeeded (noted because recent intakes were blocked). faster-whisper hit a PyAV API mismatch (`metadata_errors` kwarg) and an offline model-download failure; both routed around locally (raw PCM input, cached base model, HF_HUB_OFFLINE=1). No security/execution-risk notices were drawn at any step.

## Files written

- `~/workspace/custom-skills/no-denoise-render-resolve-finish/SKILL.md`
- `~/workspace/custom-skills/no-denoise-render-resolve-finish/RECEIPT.md`

INDEX.md and REGISTRATION-QUEUE.md untouched, per instructions — main serializes.
