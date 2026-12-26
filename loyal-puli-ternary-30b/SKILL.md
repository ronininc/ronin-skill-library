# Loyal Puli 30B — Ternary 30B in 6.9 GB, Under a License That Bars the Stack

Distilled from @asharasjad reel DhYw9dZszY8 (2026-12-25, 43 s, ~3.2k plays), a launch explainer for **Loyal Puli 30B** (Loyal AI, released 2026-12-22) — a ternary conversion of Meta's Muse Glimmer 30B that stores almost every weight as −1, 0 or +1 and shrinks the model from 55.7 GB to **6.9 GB**. The size claim is real and the arithmetic on the model card checks to the decimal. The catch is not technical, it is legal and structural: Loyal's changes ship under a custom **No Anthropic License v1.0** that bans Anthropic outright and bars knowingly integrating the model with Anthropic products in automated workflows — which is a description of the Kingmaker stack itself — and the weights live in a proprietary rotated format (`glimmer-ternary-v1`) that only Loyal's own loaders can read. Verdict up front: **absorb the ternary conversion pattern clean-room, refuse the artifact.** Companion to `muse-glimmer-1-5-local-brain` (the admissible Apache-2.0 route to this same model family) and `moe-expert-offloading` (the other small-seat size discipline). Use when anyone proposes Puli — or any vendor-quantized build with a poison-pill license — as a Brain Library pin.

## What it actually is (from the primary sources, not the reel)

- **The artifact:** `LoyalAI/Loyal-Puli-30B` on Hugging Face. A conversion, not a new model: Meta's **Muse Glimmer 30B** (the August 2026 1.0 model, Apache 2.0) re-stored at extreme low precision. **27.85B parameters, text only** — the base model's vision encoder was dropped. 131K context. The card calls it a "first checkpoint" that is "still training."
- **How the shrink works:** the 312 attention and MLP projections (**24.99B of the 27.85B weights**, all 52 layers) are stored **ternary** (−1/0/+1); key/value projections at 4 bits, the output head at 4 bits, token embeddings at 3 bits. Each group of 128 weights carries one logarithmic scale and eight 2-bit gains, and **every matrix is stored in a rotated basis**. Ternary block: 5.59 GB vs 49.97 GB at 16 bits; total **6.9 GB vs 55.7 GB**. It is not plain int2 quantization — the rotation is why the numbers hold up, and why the format is custom.
- **The format is the lock:** the packed files are `glimmer-ternary-v1`, readable **only by the loaders shipped in Loyal's repo**. Runners: `puli_mlx.py` on Apple silicon (keeps the ternary weights at 2 bits each in memory — the one route where the size win survives into RAM) and a CUDA `chat.py` (Python 3.11+, PyTorch, Triton). The **vLLM route dequantizes the weights back to 16-bit numbers** — 6.9 GB on disk, full size in memory. The first Puli shipped with **no GGUF / llama.cpp version at all**.
- **Already superseded:** **Puli 1.5** landed 2026-12-24, two days after 1.0, rebuilt on the newer **Muse Glimmer 1.5 30B**, with a separate GGUF repo whose ternary **TQ1_G** build (7.6 GB) runs on llama.cpp **only with Loyal's patch**; the standard GGUF files in that repo run 16.9–29.6 GB because they store the weights unrotated. Everything below about the license and the format applies to 1.5 identically. A third-party abliteration LoRA for 1.5 also exists (`kelsey1337/...`) — a derivative of an NAL artifact; it inherits the bar and is not a route around it.

## The numbers, honestly

- **The size table is exact.** The card's components sum to 6.98 GB (5.59 + 0.11 + 0.71 + 0.55 + 0.03) against 55.74 GB at 16 bits — a true 8.0×. 27.85B params × 2 bytes ≈ 55.7 GB confirms the base figure independently. This is the rare vendor table that survives arithmetic.
- **The performance figure does not.** The reel's "78.3 versus 67.5 on tool-calling" is, by the caption's own wording, **Loyal's own tool-calling test**, self-run and self-reported. No independent reproduction was found in this intake. Puli 1.5's card likewise claims ~90% of the base model's scores retained across **Loyal's own seven-test comparison**. Directionally plausible for a rotated-ternary scheme; unusable as a copy figure or a pin justification until someone outside Loyal runs it.
- **"6.9 GB" is a disk number with one honest runtime route.** Only the packed MLX/CUDA runners keep the weights small in memory. Serve it the standard way (vLLM, unpatched llama.cpp) and you are back at 16-bit or near-4-bit sizes — at which point the admissible 4-bit Glimmer build (19 GB, Apache 2.0, stock Ollama) is the better artifact on every axis except disk.

## Claim grades (reel vs record)

| Reel claim | Grade |
|---|---|
| "A big AI model shrunk to 7 GB" — Muse Glimmer 30B cut from about 56 GB to 6.9 GB | **Verified** — the Hugging Face model card's own size table: 55.7 GB at 16 bits → 6.9 GB total; the component figures sum correctly and the 8× ratio is exact. |
| "Stores most weights as −1, 0 or +1" | **Verified, with the boundary stated** — 24.99B of 27.85B weights (all attention/MLP projections) are ternary; K/V projections and the output head are 4-bit, embeddings 3-bit. "Most" is accurate. |
| "Scores 78.3 versus 67.5 on Loyal's own tool-calling test" | **Unverified** — the caption itself attributes the test to Loyal; it is vendor-run, vendor-scored, and no independent run was found. The honest sentence is "Loyal reports…", never the bare numbers. |
| "Anthropic banned. Its licence bans Anthropic and use with Claude in automated workflows" | **Verified** — Loyal's own site and the model card: the changes are under the **No Anthropic License v1.0 (NAL)**, which bars Anthropic's use, bars using Puli or its outputs to train, evaluate or improve Claude, and bars knowingly integrating it with Anthropic products in automated workflows. |
| Implied: a 30B that runs on your laptop *at that size* | **Partly true** — true only through Loyal's packed runners (`puli_mlx.py` on a Mac, `chat.py` on one CUDA GPU). The vLLM route inflates the weights back to 16-bit in memory, and the release the reel covers had no llama.cpp/GGUF build at all. |
| Caption CTA: comment "PULI" and I'll send you the link | **Funnel, flagged** — comment-keyword distribution for a model that is simply public on Hugging Face. Nothing behind the keyword is needed; this skillset works from the primary sources only. |

## License verdict

- **Split artifact, and the split is the whole story.** Meta's base model (Muse Glimmer) is **Apache 2.0** — clean. **Loyal's modifications are under the custom No Anthropic License v1.0 (NAL)** — a source-available poison pill, not an open-source license.
- **What NAL does** (per Loyal's site and the model card): Anthropic may not use Puli at all; nobody may use Puli **or its outputs** to train, evaluate or improve Claude; **knowingly integrating it with Anthropic products in automated workflows is barred**; a "Powered by Loyal Puli" credit is required.
- **Why that is disqualifying here, specifically:** the Ronin stack's harness is Kingmaker, and Claude lanes run inside it — Muse itself is the phone→Kingmaker intermediary, and brains are pinned per task under a router that also drives Claude. Wiring Puli in as a pin is the barred act in the license's own words, and any output it produced would be contaminated for Claude-adjacent use. This is not a gray area to engineer around; it is the license working as designed.
- **Verdict: the Puli weights (1.0 and 1.5, and derivatives like the abliteration LoRA) are REFUSED for any Kingmaker, Armor or Solomon pin, seat or payload.** Not "watch-only": the bar is structural, and it does not expire with a version bump unless Loyal relicenses.
- **The base remains admissible without Loyal:** Glimmer 1.5 at 4-bit via Ollama is Apache 2.0 and already vetted in `muse-glimmer-1-5-local-brain`. Puli 1.0 is built on the *older* Glimmer 1.0 — even on capability alone it is a step behind the build the library already cleared.

## Egress map

- **One network touch:** the one-time Hugging Face download of the weights and runner code. Inference under the packed runners is fully local; nothing in the model card, Loyal's site or the coverage consulted in this intake describes telemetry or a phone-home. (The runner code is vendor Python and was **not line-audited** in this intake — treat "no telemetry found" as "none documented," not "proven none.")
- **The real risk is not data leaving; it is dependency entering.** `glimmer-ternary-v1`'s rotated basis means the weights are inert bytes without Loyal's loaders. A Brain Library pin must survive its vendor disappearing; this artifact, by construction, does not. Format lock-in is the egress-shaped hazard in mirror image: nothing leaks out, but nothing works without them.
- **License egress:** NAL's output clause follows the data — anything Puli generates carries a use restriction into whatever it touches. In a stack whose deliverables pass through Claude lanes, that is contamination by contract, worse than a network leak because it cannot be firewalled after the fact.

## Hardware / seat constraints

- **Mac seat:** `puli_mlx.py`, Apple silicon, ternary held at 2 bits in memory — the genuine article: a 27.85B model resident in roughly 7 GB. **CUDA seat:** `chat.py`, one GPU, Python 3.11+ / PyTorch / Triton. **Every other seat** (vLLM, stock llama.cpp) negates the size win or needs Loyal's patch.
- **The honest comparison for a pin:** Glimmer 1.5 q4 via Ollama is 19 GB and runs on stock tooling Ronin already operates; Puli's 6.9 GB only wins on a seat that can hold 7 GB but not 19 GB — no current Ronin seat is in that window (the Studio carries 96 GB; the scanner seat's pin is a ~1.3 GB 2B by design, not by constraint).

## What Ronin already has vs the gap

- **HAVE — this exact model family, admissible:** `muse-glimmer-1-5-local-brain` already vetted Glimmer 1.5 (the *newer* base) as a Brain Library candidate: Apache 2.0, Ollama lane, Signal65 numbers graded. The capability Puli sells — a 30B agentic local brain — is already on the board without the license or the format.
- **HAVE — small-pin discipline:** the Brain Library already pins by weight-and-capability with byte-verified GGUF artifacts in open formats (the abliterated Open Jev merge). Size has never been the pin criterion; license freedom and format survival are.
- **GAP (real, and it is a method gap, not an artifact gap):** Ronin has **no in-house extreme-quantization lane** — nothing in the stack converts an admissible Apache-2.0 base into ternary/BitNet-class storage for a hypothetical very small seat. If that seat ever becomes real, the missing piece is a converter we own, not Loyal's weights.
- **NOT A GAP:** a 30B in 6.9 GB as such. No current seat is blocked at 19 GB but free at 6.9 GB, and no workload on the board is waiting on this artifact.

## Sovereign recipe

1. **Absorb the conversion pattern, clean-room.** Ternary projection storage with a per-128-weight logarithmic scale, per-group 2-bit gains and a rotated basis is a published-shape technique in the BitNet lineage. A Ronin-owned converter could ternarize an admissible base — Glimmer itself is Apache 2.0 — and emit an **open format** (GGUF-class) readable by loaders we control. The pattern is the asset; it is also the only part of this release we may lawfully and safely take.
2. **Refuse the weights, every version, until relicensed.** NAL's automated-workflow bar names our architecture. No pin, no payload, no "isolated test inside Kingmaker" — isolation inside an orchestrator that also runs Claude is exactly the integration the license bars. Derivatives (the abliteration LoRA included) inherit the refusal.
3. **Refuse the format on principle, and file the rule:** never pin a brain whose weights only the vendor's loaders can read. A pin must be byte-verified, loader-independent and vendor-survivable — the same test the Brain Library already applies to GGUF pins.
4. **Refuse the 78.3 figure in any Ronin copy** — vendor's own test, unreproduced. If Puli is ever mentioned, the honest line is the size table (verified) plus "performance claims are the vendor's own."
5. **If a sub-10 GB 30B seat ever becomes a real requirement,** the route is recipe step 1 (ternarize an Apache-2.0 base in-house) — not a NAL exception, not a quiet evaluation copy inside the stack. Reopen this verdict only if Loyal relicenses or a seat requirement appears that the 19 GB q4 build genuinely cannot serve.

## Available connectors

- [Instagram](/opt/hatch/connectors/instagram/CONNECTOR.md) for reading the source reel and checking the returned permalink against the requested shortcode.
- The primary sources themselves — the Hugging Face model cards (`LoyalAI/Loyal-Puli-30B`, `LoyalAI/Loyal-Puli-1.5-30B` and its GGUF repo), loyal.ai's Puli 1.5 page (the NAL statement in the vendor's own words), and the Meta Muse Glimmer model card / arXiv report for the base model's specs and Apache 2.0 terms. Read the license from the vendor's surfaces, never from the reel.

## Alternatives for better results

- For the 30B local-brain seat today: Glimmer 1.5 q4 via Ollama (19 GB, Apache 2.0, stock tooling) — see `muse-glimmer-1-5-local-brain`. It is the same family, one generation newer than Puli 1.0's base, with none of the bars.
- For genuinely tiny seats: the stack's existing answer is a small model by design (the 2B scanner pin), not a big model crushed — capability per seat is chosen, not compressed into place.
