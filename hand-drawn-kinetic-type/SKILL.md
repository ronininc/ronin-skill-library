---
name: hand-drawn-kinetic-type
description: Hand-drawn kinetic-typography animation for advertisements, reels, and website heroes — bait-hook open, narration-synced word-by-word type reveal, pixel/hand-drawn icon beats, glowing silhouette motifs, punchline resolve. Distilled from @jordans.archivess "Yeah I use AI... Actual Imagination" reel (2026-10-07). Use when Robbie wants a spoken-line ad/reel where the words themselves are the animation, or a hand-drawn motion piece that reads human-made, not generated.
---

# Hand-Drawn Kinetic Type

Distilled 2026-12-14 from @jordans.archivess reel DeOPXpGBXRq.
Structure: a joke hook ("Yeah I use AI...") resolves into the
thesis ("Actual Imagination"), then a calm narration carries a
hand-drawn motion piece where every spoken word lands on screen
as it is said. The craft signal is the point — it must read
hand-made.

## The distilled sequence

1. **Bait hook (0–2s)** — a claim the audience thinks they know,
   on screen over a human, tactile shot (hands, desk, tool).
   The hook is a setup; the resolve reframes it.
2. **Resolve** — the thesis lands as the punchline of the hook
   ("Actual Imagination"). One beat of stillness after.
3. **Question line** — narration asks the piece's question;
   type appears word-by-word in sync, hand-drawn feel
   (slight rotation/scale jitter per word, never mechanical).
4. **Answer beats** — short answers, one per cut, each with a
   small drawn/pixel icon (heart, controller, cat, plant,
   clapperboard in the source; ours drawn from the subject).
5. **Motif** — one recurring glowing silhouette (head, hand)
   anchoring the abstract beats; same motif, evolving state.
6. **Final word** — the emotional payload word alone on screen,
   letter-spaced, held. End.

## Components (each independently callable)

- `bait-hook` — setup/resolve text pair over tactile footage
  or still; resolve timed to the cut.
- `word-sync-type` — narration-aligned word reveal; input is
  script + voice track, output timed type track. Words land
  ON the spoken beat, never before.
- `icon-beats` — drawn/pixel icon per answer beat, pop-in with
  hand-drawn wobble (2–3 frame boil, the classic hand-drawn
  line-boil at 8–12fps inside a 24/30fps timeline).
- `glow-silhouette` — single-color glowing silhouette motif,
  state changes per beat.
- `final-word` — letter-spaced hold, fade to end card.

## Rules

- **Hand-made read is the product.** Line boil, imperfect
  registration, drawn icons. Smooth vector perfection kills
  the signal this format exists to send. If it could be a
  template, redo it.
- **Voice first.** Record/select narration, then animate to it.
  Type sync is measured against the waveform, not estimated.
- **One question, one answer chain.** The script is a question
  and ≤5 beats. Longer scripts are a different format.
- **Web delivery:** external .js + SVG/CSS only under CSP;
  word-sync driven by an audio element's timeupdate or a
  timed track; reduced-motion fallback is the full text,
  static. Verify live-browser against the served page.
- **Ad/reel delivery:** 9:16, hook readable muted (captions
  are the type itself), final word held ≥1.5s.
- **Hoid pieces:** mask law holds; the tactile hook shot uses
  the character's hands/desk, Robbie's footage motion-reference
  only, never on screen. No voice cloning without Robbie's
  explicit say-so.
- **Proof:** rendered example per component + one full
  end-to-end piece, hashed. Described-not-rendered is
  fixture-grade.

## Registration

CRM skill-index registration tracked with the brand-identity
animation set; this file is the distilled source of truth until
the CRM entry lands and points back here.
