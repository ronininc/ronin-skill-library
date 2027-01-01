# MAGI-2 — Sand AI's 482B Joint Audio-Video Model: Open Weights, Closed License, Data-Center Hardware

Distilled from @opusjake (Opus Jake) reel DhlHhEht_Ac (posted 2026-12-30, permalink verified against the shortcode before anything was read; full stored transcript and on-screen text read). Cross-vetted against the model card at open.higgsfield.ai, the MAGI Model Community License on Hugging Face (sand-ai/MAGI-2), the live Higgsfield Video Arena leaderboard, and Higgsfield's own MAGI-2.5 and GPU Harness guides (all checked 2027-01-01).

The reel is an advertisement. The author is a Higgsfield creator (#higgsfieldcreator in the caption), the caption opens with a comment-"OPEN" keyword funnel for the trial link, and the on-screen demo clip is Higgsfield launch material. Every number in it is a vendor claim until graded below.

## What MAGI-2 actually is

A single-stream Multi-Head Latent Mixture-of-Experts diffusion transformer from Sand AI: 482B total parameters, ~27B active per token, 40 layers. It generates video and its sound in one pass — dialogue, effects and ambience synthesized with the picture, not bolted on after. Inputs: text (T2V), text plus a first frame (I2V), or text plus reference images, videos and audio (R2V, up to 20 references total on the open model). Open-model output: 540p or 720p at 25 or 12.5 fps, clips up to 30 s. Weights released 2026-12-28; the hosted model launched 2026-11-24.

## Claim grades

- "China just open-sourced a frontier AI video model; download it completely free": **partly true**. The weights are publicly downloadable at no cost (Open Higgsfield, Hugging Face sand-ai/MAGI-2, GitHub SandAI-org/MAGI-2). But "open source" is false as stated: the MAGI Model Community License Agreement v1.0 is a non-commercial community license — see the license verdict. And "China" is loose: Sand AI is a Chinese lab, but the license is issued by SANDAI PTE. LIMITED, a Singapore company.
- "Beating Kling 4.0 and Wan 3.0 in blind voting; scores 981 on Video Arena": **verified, with a conflation flagged**. On Higgsfield's own Video Arena (checked 2027-01-01), open-weight MAGI-2 sits at #6 with 980–981 Elo across ~72,000 votes, ahead of Wan 3.0 (944–945) and Kling 4.0 (889). The conflation: Higgsfield's launch marketing "Ranked #4" belongs to the closed MAGI-2.5 (1,042–1,050 Elo on ~5,000 early votes), not to the downloadable model. The arena is also Higgsfield-run and Higgsfield-voted — a vendor leaderboard, not an independent benchmark.
- The milk-drinking demo clip — "generated the video and both voices, even the gulp": **verified as the model's mechanism, unreproduced as a demo**. Joint audio-video generation in one pass is the model's documented architecture (native stereo audio generated with the frames), so a generated gulp is inside the design, not a trick. The specific clip is vendor launch material; nobody here ran the model to reproduce it.
- "Run it locally with eight NVIDIA B300s": **verified, and it is the whole story the reel skips**. The model card: inference needs 8 GPUs with ~240 GB of memory each; the bf16 transformer alone is ~965 GB and the full download is ~1.03 TB; 80 GB and 141 GB GPUs cannot hold the weights at all. There is no consumer or single-workstation route for the full model.
- "Rent the GPUs on Higgsfield, 50% off until January 1st, 98.5 credits/hour": **partly true**. GPU Harness list price for a B300 (288 GB) is 197 credits/GPU/hour, and the on-screen 98.5 figure is the half-price promo rate — per GPU. The full model needs eight of them, so the real promo price of running MAGI-2 is ~788 credits/hour, a number the reel never shows.
- "Use it directly inside Claude — plugins, connect Higgsfield, type /gpu": **verified**. Higgsfield ships an MCP connector for Claude (and ChatGPT); /gpu opens the GPU Harness rental picker inside the chat, price shown before anything starts.
- "Train your own version of MAGI-2 without spending a single dollar on tokens": **partly true, misleading**. Fine-tunes, LoRAs and quantizations of MAGI-2 itself are permitted — for non-commercial purposes only. Training or distilling *other* models on MAGI-2 or its outputs is banned without written permission. And the spend is not tokens, it is GPU time on 8×B300-class hardware, rented or owned.
- "MAGI-2.5 is available exclusively on Higgsfield, two free generations for new users": **exclusivity verified; the free-generations figure is an unverified vendor claim**. MAGI-2.5 (1080p, 4–30 s, up to 70 references, plus Edit-video and Extend-video modes) is hosted-only, no weights. Free-plan math does not obviously support two free generations: new accounts receive a small one-time credit grant and a single short MAGI-2.5 generation costs roughly that much.

## License verdict — the wall that decides everything for Ronin

MAGI Model Community License Agreement v1.0 (read from the LICENSE file on Hugging Face, release dated 2026-12-29):

- Non-commercial use is free: personal learning and creative work, non-profit teaching, academic research, non-profit open-source projects.
- **Any commercial use needs a separate written license from Sand AI, at any scale — expressly including internal evaluation by a for-profit organization.** Ronin Inc is a for-profit company, so even downloading the weights to test them is unlicensed use. Written license route: opensource@sand.ai.
- No training, fine-tuning or distilling other models on MAGI-2 or its outputs without written permission.
- Derivatives (fine-tunes, LoRAs, quantizations) inherit the same restrictions.
- Contrast: MAGI-1 and MAGI-2 Preview ship under Apache-2.0. The permissive artifact in this family is the Preview, not the flagship.

**Verdict: the MAGI-2 artifact is refused for every Ronin surface — no Brain Library pin, no Armor/Kingmaker evaluation, no client work — unless and until a written commercial license exists. The hosted MAGI-2.5 is refused as a production surface on egress grounds (prompts and reference media leave the machine to Higgsfield's cloud), the same ruling as every cloud video lane.**

## The second door: MAGI-2 Local (one GPU)

Higgsfield published a quantized one-GPU path after the reel (guide checked 2027-01-01): INT4 experts + MXFP8 text encoder, ~379 GB download, runs on one RTX PRO 6000 Blackwell (96 GB). Still the same non-commercial license, still far beyond the Studio's Apple Silicon seat, and unproven here — filed as a watch item for non-commercial research only, not a route around the license.

## What is absorbed (method only)

1. **The joint-pass grading axis for video models.** When vetting any video model for the character/content lanes, grade first on whether dialogue, effects and ambience are generated in the same pass as the picture. MAGI-2 proves the property exists at frontier scale; Ronin's character-reel lane (local-character-reel-render) already demands single-pass speech with mouth movement from the render side — this is the model-side version of the same requirement, and a model that bolts audio on afterwards fails the axis by construction.
2. **The open-weights honesty check.** Any "open-sourced / free download" claim gets three attachments before it is reported: the LICENSE file's commercial terms, the full download size, and the minimum hardware from the model card. MAGI-2's gap — "free" in the reel, 1.03 TB + 8×240 GB GPUs + a non-commercial license in the record — is the standing example of why the check exists. Same discipline as the listed-vs-run table absorbed in open-higgsfield-router-studio.
3. **Omni-reference caps as a spec line.** Reference-driven generation is specified by per-type caps, not a total: MAGI-2 takes 20 references total; MAGI-2.5 takes 70 (50 images / 10 videos / 10 audio, each capped separately). When a Ronin lane specs a reference pack (happy-wan-long-take-video's many-input packs), state the per-type caps the same way.
4. **Edit / Extend as named modes.** MAGI-2.5's two hosted modes — Edit (change a shot's background, colors, season from a prompt, subject and camera held) and Extend (Prequel/Sequel generation off either end of a clip) — are the cleanest naming yet for operations the video lane already wants. Absorbed as vocabulary and as acceptance-test shapes for any local edit/extend tool; the hosted implementation is not absorbed.
5. **Arena-reading discipline.** A vendor-run arena score is reported with its operator, its vote count and which sibling model the headline rank actually belongs to. The #4/#6 blur between MAGI-2.5 and MAGI-2 is the filed example.

## Stack-first check

- Higgsfield is already in the record: **open-higgsfield-router-studio (#112)** covered the Open-Higgsfield router app as method only. This intake is the follow-up that record lacked — the actual Higgsfield/Sand AI model, its license and its hardware, graded directly.
- The video lane is already deep: happy-wan-long-take-video (blind-arena benchmarking, long-take coherence, reference packs, cost per accepted take), code-animation-studio-stack, caricature-scene-video, popost-viral-remake. None of them covered a downloadable joint audio-video model or its license class; that gap is what this file closes.
- Kingmaker's Brain Library pins models deliberately under license vetting (garak's per-pin profile discipline is the neighboring pattern). MAGI-2 fails that vetting on license alone, before capability is even weighed.

## Sovereign recipe

There is no sovereign route to MAGI-2 itself: the license bars Ronin's use and the hardware bars the seat. The sovereign position is the one already standing — local video generation stays on the already-filed Wan-family and Blender lanes, where weights are permissively licensed and the media never leaves the machine. If a future MAGI-family release ships under Apache-2.0 the way the Preview did, re-vet it under this file's grades and the joint-pass axis becomes a live pin test. First proof that would change the verdict: a written commercial license from Sand AI, or an Apache-2.0 successor checkpoint — either one reopens the intake; nothing else does.

## Walls

- License: non-commercial only; for-profit internal evaluation expressly included. No Ronin use without a written license.
- Hardware: full model 8 GPUs × ~240 GB, ~1.03 TB download; one-GPU quantized path needs a 96 GB NVIDIA card and 379 GB.
- MAGI-2.5: hosted-only, cloud egress, credit-priced (80 credits per 5 s at 16:9 with audio, checked 2026-12-28).
- Nothing in this intake was run. All grades rest on the model card, the LICENSE file, the live arena leaderboard and Higgsfield's published guides.
