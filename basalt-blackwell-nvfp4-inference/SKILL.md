---
name: basalt-blackwell-nvfp4-inference
description: Basalt (jesdga95/basalt, MIT) — the Blackwell-only C++/CUDA inference engine and the aktor-lab Qwen4-Basalt-NVFP4 verified recipes, graded from @tism.maxxing reel DhRq7lDsmll (2026-12-22). The reel's headline numbers collapse three different measurements into one speed: 901.5 tok/s on an RTX 5090 is a workload-specific drafted decode cell, 2,392 tok/s on an RTX PRO 6000 is aggregate throughput at 64 concurrent requests, and the recipes repo's own current verified single-request prose figures are 585.3 (5090) and 618.8 (PRO 6000) tok/s. Absorbed as method: the NVFP4 MoE pack anatomy (NVFP4 routed experts + Q6_K dense spine + bundled speculative drafter in one file), the pinned-engine bit-exact parity-receipt discipline (KL = 0.0, per-tier, per-workload), and the labeling rule that no tok/s figure ships without its concurrency, workload and drafter state. Artifact is a bench-trial candidate only for a Blackwell seat (RTX 50 / PRO 6000 / DGX Spark sm_121) — no current Ronin seat can run it: the fleet is Apple Silicon, Basalt has no Metal or macOS path. Use when a Blackwell GPU or DGX Spark seat is being specced, when a "2.3k tok/s local" claim lands, or when grading any NVFP4 serving recipe.
---

# Basalt — Blackwell NVFP4 Inference: Pinned Engines, Parity Receipts, Honest Token Counts

Distilled from @tism.maxxing (Luke Brinton | Local AI) reel
DhRq7lDsmll (posted 2026-12-22, permalink verified against
the shortcode before anything was read — the returned
post's `url` is exactly `https://www.instagram.com/reel/DhRq7lDsmll/`;
61,270 plays / 1,124 likes / 365 comments at fetch).
Caption, full stored transcript and on-screen text read.
Graded against the primary record: `jesdga95/basalt`
(the engine), `aktor-lab/Qwen4-Basalt-NVFP4` (the recipes
repo the reel funnels to, by Lasse / Maxrio9 and Niklas
Lenz / Nipale-ai), its Hugging Face model card, and
independent write-ups (Inference Academy's Basalt/Qwen4
test roundup, Saylek's 64-request 5090 test, a two-5090
Basalt-vs-vLLM test). Nothing was installed or run —
Ronin owns no Blackwell hardware; every speed grade
below is a receipts grade, not a Ronin measurement.

## What it actually is

- **The engine:** Basalt — a local LLM inference engine
  written in C++/CUDA, **MIT-licensed** (LICENSE file,
  © 2026 Jesús Gulfo), repo `jesdga95/basalt` created
  2026-10-06, ~11.5k stars and v0.12.0 (2026-12-28) at
  vetting. It began as a fork of Strata (MIT) and adapts
  kernels from Infernix / ggml-llama.cpp / NInfer, all
  credited in `THIRD_PARTY_LICENSES`. The server speaks
  the OpenAI and Anthropic APIs. Models ship as single
  self-contained `.basalt` files (weights, tokenizer,
  chat protocol, vision tower, drafters).
- **The hard wall:** NVIDIA Blackwell only — compute
  capability 12.0 (`sm_120`: RTX 50 series, RTX PRO
  Blackwell) or 12.1 (`sm_121`: DGX Spark GB10, RTX
  Spark laptops), CUDA 13+, Linux x86-64 (AVX2) or
  Windows 10 1903+ x64 (Arm64 on Spark). No CUDA 12
  path, no pre-Blackwell support, no macOS, no Metal.
- **The recipes repo:** `aktor-lab/Qwen4-Basalt-NVFP4`
  (created 2026-12-04, MIT) ships one verified way to
  run Qwen4-35B-A3B: **Pack B-Q6K**, a single 46.2 GB
  `.basalt` file — GPTQ NVFP4 routed experts + a `Q6_K`
  dense spine converted from the official
  `Qwen/Qwen4-35B-A3B` BF16 checkpoint + the
  `dflash2-nvfp4` speculative drafter bundled in — run
  by **pinned `aktor-lab/basalt` engine builds** (a
  fork carrying the qualified kernel branches), each
  tier (16gb / 32gb-5090 / 32gb-pro4500 / 96gb / spark)
  with its own pin and receipt.
- **The parity discipline (the part worth stealing):**
  every tier's headline number rides with a receipt —
  bit-exact greedy parity against the reference
  (`KL = 0.0`, exact-match token counts), clocks and
  power stated (e.g. PRO 6000 stock 600 W; Spark runs
  under a stated 2,200 MHz clock limit, flagged
  `stock: false` where it applies), and decode split
  **by workload** (prose / code / conversation) at
  `c=1`. Experimental speed features are opt-in and
  OFF by default; the lossless defaults are the
  verified ones.
- **The 16 GB fit is expert offloading, again:** on a
  16 GB card the pack runs with `--mmap-experts` —
  MoE experts memory-mapped from system RAM/SSD while
  the GPU holds the dense spine and cache. Same
  mechanism as `moe-expert-offloading`, different
  engine. The pack on disk is 34.4–46.2 GB depending
  on build; "fits in 16 GB" is a VRAM statement, never
  a file-size statement.

## Claim grades (reel vs record)

| Claim | Grade |
|---|---|
| Basalt exists — a local inference engine running Qwen4 on NVIDIA Blackwell GPUs with NVFP4 | **Verified** — engine repo (MIT, 2026-10-06, v0.12.0 at vetting), recipes repo, HF packs, and independent test write-ups all live. |
| "This only works for NVIDIA Blackwell GPUs — RTX 50 series, RTX PRO or DGX Spark; RTX 40 series and older don't work" | **Verified** — `sm_120`/`sm_121` + CUDA 13.0+ is a hard requirement in both repos; pre-Blackwell (Ampere/Ada/Hopper) is explicitly unsupported. |
| On-screen requirements (Linux x86-64 AVX2 or Windows 10 1903+ x64, Blackwell CC 12.0, CUDA 13, CMake 3.24+, GCC 13+, Python 3.10+) | **Verified** — matches the engine and recipes docs. |
| Qwen4-35B-A3B is "Alibaba's open-source AI model" | **Partly true** — the weights are real and Apache-2.0 (Alibaba, released 2026-12-04; already vetted in `moe-expert-offloading`), but it is open-weight, not fully open source: training data is undisclosed. |
| "Qwen4 local speed: 901.5 tok/s on an RTX 5090" | **Partly true** — a real cell, mislabeled as the speed. The on-screen graphic itself tags it "community-1": a drafted, workload-specific decode figure. The recipes repo's current verified lossless `c=1` prose on a 5090 is **585.3 tok/s**; independent tests put 5090 chat at ~445–512 tok/s and code at ~935 tok/s (drafting lifts structured/code output far above prose). One number without workload + drafter state is marketing, per `local-llm-pp-tg-benchmark`. |
| Spoken headline "Your Qwen 4 can run at 2.3k tokens per second" | **False as stated** as a single-request speed — 2,392 tok/s is the PRO 6000 figure **at 64 concurrent requests** (aggregate throughput across requests, caption admits "with 64 requests at once"). The same card's verified `c=1` prose is 618.8 tok/s. Aggregate and single-stream are different numbers; the reel's speech merges them. |
| "RTX PRO 6000: 2,392 tok/s with 64 requests at once" | **Partly true** — plausible as an aggregate-throughput cell from an earlier build/receipt set (independent 64-request tests on lesser cards clear 1,000+ aggregate tok/s), but it is the recipes project's own community receipt, not independently reproduced, and current RC5 receipts lead with the `c=1` figures instead. Grade the shape (aggregate scales with concurrency), not the point value. |
| "16 GB card: up to 142.7 tok/s, and 128K context fits in 14.4 GB or less" | **Verified in substance** — the recipes repo's current 16 GB tier receipts read 155.2 / 124.2 tok/s (server generation, stock 180 W, `--mmap-experts`), so 142.7 sits inside the project's own measured band; the ≤14.4 GB VRAM fit at 128K is the tier's stated receipt. Caveat: it is a VRAM fit via expert offload — the pack file is 46.2 GB on disk and system RAM carries the experts. |
| Spoken "it only has 16 gigabytes" | **False as stated** if read as the model's size — see above. The 16 GB is the smallest GPU tier it fits, not the artifact. |
| "DGX Spark: 100.8 tok/s, 90.8 at 128K" | **Verified in substance** — the repo's Spark (GB10, `sm_121`) receipts bracket it: decode 105.6 / 123.3 / 100.1 tok/s by workload in the current qualification, under a disclosed 2,200 MHz clock limit. Workload-dependent, receipt-backed. |
| "Comment BASALT and I'll send it to you" / "The DM sends the GitHub link… free" | **Funnel, flagged** — a comment-keyword DM gate in front of a public GitHub repo whose URL is the whole payload, plus the author's free-Skool community funnel in his bio. The artifact is genuinely free (MIT repo, public weights); the gate is audience capture, not access control. Never route a Ronin intake through a keyword funnel when the repo is public. |

## Stack-first check (what Ronin already has)

- **Qwen4-35B-A3B itself: already vetted in full** —
  `moe-expert-offloading` (2026-12-21: Apache-2.0,
  architecture, 8 GB offload route, honest speeds),
  with Qwen4 serving also graded in
  `loopy-rust-inference` and `mac-ai-team-stack`. This
  intake adds nothing about the model.
- **Expert offloading: already filed** —
  `moe-expert-offloading` is the llama.cpp form;
  Basalt's `--mmap-experts` is the same mechanism in a
  Blackwell engine. Not re-filed.
- **Speed-claim grading: already filed** —
  `local-llm-pp-tg-benchmark` (PP/TG split, workload
  verdict, no headline multipliers). Basalt's reel is
  a textbook case for it: three unlike cells (drafted
  code decode, `c=64` aggregate, `c=1` prose) sold as
  one number.
- **The gap this fills:** no filed skill covered a
  Blackwell-native NVFP4 serving lane, the `.basalt`
  pack anatomy, or the recipes project's
  pinned-build + parity-receipt discipline. And the
  hardware is a named Ronin future: a DGX Spark
  (GB10, `sm_121` — a first-class Basalt tier) is the
  spark-class node already on the board as a wanted
  purchase (not bought). If a Spark or an RTX 50 seat
  ever lands, this is its serving engine candidate.
- **Prior instances of the creator:** Luke Brinton
  (@tism.maxxing) is a repeat source in the record —
  Inkling 2 Mini (2026-11-24) and the EAGLE-4 reel
  (2026-10-20) both came through him; Basalt's own
  model list includes Inkling 2 Mini and Muse
  Glimmer 1.5, both already graded in this library.

## The distilled method (what transfers without the GPU)

1. **Pin the engine to the weights.** A serving recipe
   names the exact engine build (commit/branch) each
   number was produced with, per hardware tier. A
   speed claim against a floating `main` is not a
   receipt.
2. **Parity before speed.** Greedy bit-exact parity
   against the reference checkpoint (`KL = 0.0`,
   exact-match counts published) is the gate a build
   passes before its tok/s is quotable. Lossy speed
   modes are opt-in, off by default, and labeled.
3. **Split decode by workload.** Prose, code and
   structured output decode at wildly different rates
   under speculative drafting (structured can run
   ~3x prose). Report the three cells; never average
   them into a headline.
4. **Label concurrency or it didn't happen.** Every
   tok/s figure carries `c=1` or its aggregate
   concurrency, its drafter state, context length,
   clocks and power. An aggregate `c=64` number
   presented as per-request speed is a false claim,
   whoever makes it.
5. **Pack anatomy for MoE at 4-bit:** quantize the
   routed experts hardest (NVFP4), keep the dense
   spine at higher precision (Q6_K), bundle the
   speculative drafter inside the same file so the
   pack is one artifact with one hash.
6. **State the whole memory bill.** VRAM fit, disk
   size and system-RAM expert residency are three
   different numbers; a seat spec states all three
   (extends the combined-budget rule in
   `moe-expert-offloading`).

## Sovereign recipe / adoption gate

Basalt itself is admissible as an artifact — MIT
engine, Apache-2.0 model weights, fully local at
runtime; the only network leg is the one-time weight
pull (~46 GB from Hugging Face), which goes through
the normal Armor handshake and hash pin. But it is
**bench-trial only, gated on hardware Ronin does not
own**: no current seat (Mac Studio Ultra, MacBook) can
run it — there is no macOS or Metal build, and none
should be expected from a CUDA-13-only project.

- If a DGX Spark or RTX 50 / PRO Blackwell seat lands:
  run the recipes repo's pinned tier build, verify
  greedy parity from its receipt, then run the
  `local-llm-pp-tg-benchmark` protocol (PP/TG split,
  workload cells, `c=1` and aggregate labeled) before
  any number is quoted or any brain pin is served
  through it.
- Until then: watch item. The engine is young and
  fast-moving (25 releases in under three months,
  pack format already at v2) — re-vet at the current
  release before any seat decision, per the belt's
  re-drop rule.
- Refused: the comment-keyword funnel as a discovery
  route (the repo is public; go direct), and any use
  of the reel's merged "2.3k tok/s" headline in Ronin
  copy or seat specs.

## Walls

- Blackwell-only is absolute: RTX 40 and older, AMD,
  Intel and Apple Silicon are all out, by design.
- All speed grades here rest on the project's own
  receipts plus a small number of independent
  write-ups; nothing was run on Ronin hardware
  (none qualifies). First Ronin proof is the bench
  above, on a seat that does not yet exist.
- The recipes repo's numbers move between builds
  (RC4 → RC5 changed the PRO 6000 prefill/decode
  picture by 6–16%); any figure quoted from this
  skill must be re-checked against the repo's current
  receipts before use.
- Qwen4's checkpoint is ~57B stored parameters
  (35B backbone + ~20B n-gram embedding + ~2B MTP)
  despite the 35B-A3B name — capacity planning uses
  the stored count, per `moe-expert-offloading`.

## Registration

Ronin library: `~/workspace/custom-skills/basalt-blackwell-nvfp4-inference/`
(skill #125, indexed in `~/workspace/custom-skills/INDEX.md`).
CRM methods registration queued — see
`~/workspace/custom-skills/REGISTRATION-QUEUE.md`; this file
is the distilled source of truth until the CRM entry lands
and points back here. No GitHub push.
