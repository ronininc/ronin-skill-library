---
name: differentiable-blob-image-fitting
description: Differentiable primitive image fitting — represent a picture as a small program plus tens of thousands of fitted colored Gaussian blobs (position, covariance, color), optimized against a reference image by gradient descent, no diffusion model and no learned prior. Distilled from @heysirio reel Dfnb8aVyzCl (2026-11-11, shortcode verified against the returned permalink) and graded against the published prior art (GaussianImage ECCV 2024, 3D Gaussian Splatting 2023, DiffVG 2020). Use when a Ronin surface needs a resolution-independent, editable, locally rendered image representation (character plates, code-drawn detail passes, procedural portraits), or when grading any "photorealistic image, entirely code, no model" claim. The reel's novelty framing and comment-funnel are refused; the method is absorbed clean-room from the literature, not from his gated repo.
---

# Differentiable Blob Image Fitting — Distilled Skillset

Distilled 2026-12-27 from @heysirio (Sirio Berati,
verified, 337,970 followers) reel Dfnb8aVyzCl —
permalink returned by the fetch matches the dropped
shortcode exactly; posted 2026-11-11 13:27, 71.2 s,
265,052 plays, 6,104 likes, 3,988 comments at fetch.
Stored transcript and on-screen text read in full.
Nothing was installed, run, or requested from the
creator; his repo was not fetched (it is gated behind
a comment-to-DM funnel and no repo is named in the
caption).

## What the reel actually shows

He prompted Claude Fable 5.2 (Anthropic's frontier
coding model, released 2026-11-09, two days before
the reel; $8/$40 per million tokens) to find a way to
produce realistic pictures from a sample photo of
himself. The model wrote a program that starts from
noise and fits 50,400 colored blobs to the reference:
paint, measure the error, nudge by gradient descent.
On screen the reconstruction goes from colored noise
at step 0 to a near-copy of the photo by roughly
16,546 steps, with the full run stated as 30,000+
steps in about 15 minutes. He then shows a 3D face
derived from the one photo, fits 100 random people's
photos the same way, merges all learned blobs into
one face of "a person who does not exist," states the
project is open source, and asks viewers to comment
"CRAZY" to receive it. His bio funnels to Enhancor
AI, his paid product for producers. The comment
thread itself splits between amazement and "bro just
discovered Gaussian splats," which is the correct
instinct.

## Claim grades

- "This picture is entirely code, no diffusion
  model" — partly true. There is genuinely no
  diffusion model and no learned image prior. But the
  picture is not "entirely code" in the sense implied:
  50,400 blobs at roughly 8 parameters each is about
  400,000 fitted numbers, learned per image. That is
  a small overfit model stored as data, rendered by a
  short program. The honest sentence is: a tiny
  program plus fitted parameters, no generative
  weights.
- "Trained the same exact way an AI image model is
  trained" — false as stated. The optimizer is the
  same (gradient descent on a pixel loss), the regime
  is not. A diffusion model trains once on a dataset
  and then generates new images from text. This fits
  one image at a time and can only reproduce what it
  was shown. It is reconstruction and compression,
  not generation. Nothing in the demo takes a prompt
  and invents a scene.
- Indistinguishable replica, error near zero —
  plausible in substance, unverified in specifics.
  GaussianImage (ECCV 2024, arXiv:2403.08551) fits
  images with 8-parameter 2D Gaussians (position 2,
  covariance 3, weighted color 3) under accumulative
  summation rasterization, 50,000 optimization steps,
  and reports representation quality rivaling implicit
  neural representations with 1500–2000 FPS decoding.
  Tens of thousands of blobs reaching photo-like
  fidelity on a portrait is exactly what the
  literature predicts. His step counts, timing, and
  hardware are his own screen's numbers.
- 3D face from one photo — unverified. Single-photo
  face reconstruction is a known field (3D morphable
  model fitting, and 3D Gaussian splatting from
  sparse views since Kerbl et al. 2023), but the reel
  shows a result, not a method, and a blob fit with a
  depth term is not evidence of correct geometry.
- 100 people merged into a person who does not exist
  — misleading. Averaging fitted representations of
  many aligned faces produces an average face, a
  trick older than photography's second century. It
  is not sampling from a learned distribution and it
  does not generalize: merge unaligned photos and the
  result smears. It also raises a consent problem the
  reel never mentions: 100 random people's likenesses
  as raw material.
- "I open sourced this project" — unverified vendor
  claim, ad-shaped. No repository is named in the
  caption; access runs through a comment keyword and
  a DM, which is a lead-generation funnel for
  Enhancor, not open-source distribution. Treat the
  artifact as unavailable until a public repo with a
  license is in hand.
- Novelty ("we are cooked," "Fable 5.2 figured it
  out") — false as stated. The technique is published
  prior art three times over: differentiable vector
  graphics (DiffVG, Li et al. 2020), 3D Gaussian
  Splatting (2023), and 2D Gaussian image fitting
  (GaussianImage and Image-GS, 2024). What is
  actually new in the reel is only that a frontier
  coding model, asked cold, re-derived and
  implemented a known method in one sitting. That is
  a statement about the coding model, not about
  image synthesis.

## Stack-first check (what Ronin already has)

- Gaussian representations are already in the library
  twice: flito-single-image-3d (Apple's one-step
  image-to-3D-Gaussians) and reality-view-3d-scene
  (Gaussian splat reconstruction vs diffusion
  rendition). Both are 3D scene lanes; neither files
  the 2D per-image fitting method.
- Code-drawn imagery is already doctrine:
  hybrid-video-code-pass (the model films the shot,
  code draws the details), scene-as-code-vfx,
  single-style-raymarching-engine. This skill is the
  still-image member of that family.
- The character lane (local_character_reel_render,
  caricature-scene-video, video-texture-facial-
  animation) owns Hoid's plates; a fitted-blob plate
  is a new representation option inside it, not a new
  lane.
- Nothing here touches Armor, Kingmaker routing, or
  the Brain Library. The one theory link is real and
  worth naming: a picture reduced to a short program
  plus a finite parameter set, rendered anywhere with
  no data center, is Robbie's standards-and-functions
  argument in miniature. It is an exhibit, not a
  product.

## Sovereign recipe (absorb the method, refuse the funnel)

1. Representation: N anisotropic 2D Gaussians, each
   position (2), covariance via Cholesky or
   rotation-scale factors (3), weighted color (3).
   Render by accumulative summation (order
   independent, no depth sort), per GaussianImage.
   The asset on disk is the parameter table plus a
   renderer measured in hundreds of lines.
2. Fitting: initialize blobs from image statistics
   (sample positions by gradient magnitude, colors
   from the source), optimize with Adam/Adan against
   an L1 + SSIM loss, densify where error stays high
   and prune where opacity collapses, the same
   adaptive density control 3DGS uses. Budget tens of
   thousands of steps; measure PSNR/SSIM against the
   reference and report the numbers, never "looks
   identical."
3. Where it earns its place at Ronin: resolution-
   independent character plates and poster art that
   must render identically on any surface; editable
   portraits (move, recolor, or delete blob groups
   instead of repainting pixels); a code-drawn detail
   pass over generated footage where diffusion
   flicker is the enemy, since a fitted representation
   is temporally stable by construction; and
   provenance-friendly assets whose entire content is
   inspectable numbers.
4. Hard walls, stated before use: it cannot invent
   content the reference does not contain; per-image
   fitting costs minutes where a diffusion model
   costs seconds; the parameter table can exceed a
   JPEG of the same image, so it is not a compression
   win at portrait fidelity without quantization-aware
   coding; text and hard edges fit poorly and need
   far more blobs than skin and cloth.
5. Refusals: his gated repo and the comment funnel;
   Enhancor as a dependency; merging real people's
   fitted likenesses into synthetic persons; and the
   framing that this replaces generative models. It
   complements them: generation proposes, fitting
   makes it exact, editable, and owned.

## Evidence grade

Method verified against published prior art
(GaussianImage arXiv:2403.08551, ECCV 2024; code
public). The reel's specific numbers, 3D claim, and
open-source claim are unverified; no Ronin-side run
has been made yet. First proof owed before any
production use: fit one Hoid plate locally, report
blob count, steps, wall time, PSNR/SSIM, and file
size against the source PNG, on the Studio seat.
CRM registration queued; no GitHub push.
