---
name: raw-vs-edited-photo-reel
description: RAW vs EDITED before/after photo reel — each action shot shows flat as the RAW, then wipes/cuts on the beat to the punchy graded EDITED version of the same frame. Distilled from @fxguillain reel Dg7oTNaqC19 (2026-12-14); Robbie's use case is his fight photos. Use when Robbie supplies action/fight photos and wants the before/after edit showcase.
---

# RAW vs EDITED Photo Reel

Distilled 2026-12-14 from @fxguillain reel Dg7oTNaqC19
(shortcode verified; "POV: you didn't delete your photos —
RAW vs EDITED, judo edition", ~28s mashup audio). Frame-level
detail from caption + genre; fetch returned no frame URLs.

## The format

1. **Hook text first 2s** — "POV: you didn't delete your
   photos" + series label "RAW vs EDITED".
2. **Per shot:** flat, dull straight-out-of-camera frame
   labeled RAW, hold ~0.8s → wipe/split/flash cut on the beat
   → punchy graded edit of the SAME frame labeled EDITED,
   hold ~1.2s. The wow is the grade: contrast, color, crop,
   subject pop.
3. **6–8 photos ≈ 15–20s reel**, 1080×1920, beat-timed.

## Build path (deterministic, local)

For each photo generate two versions:
- RAW simulation: flattened contrast, desaturated, lifted
  blacks, uncropped/full frame (skip if real RAW/DNG supplied
  — real before/after is better).
- EDITED: tight crop, contrast + clarity, saturated warm
  grade, vignette, subject sharpening.
Assemble in ffmpeg with labels and hook text; licensed or
original audio bed only for posting.

## Robbie's fight-photo version

Shot list (6–10, best first): peak action (strike landing /
throw / takedown), face + emotion, wide ring shot, close
detail (wraps/gloves/belt), walkout/staredown, training
grind. Highest resolution, vertical preferred, JPG fine.
Status 2026-12-14: no fight photos on this machine yet —
awaiting Robbie's upload. Photos he supplies are authorized
by his order; personal videos remain motion-reference only,
never on screen.
