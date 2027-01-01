# Alpie Seed 9B — The Phone-Tier Brain Candidate (Tiered GGUF Quantization With a Published Fidelity Table)

Distilled from @asharasjad reel Dhobdw1hAKQ (2026-12-31, permalink verified against the shortcode, full transcript + on-screen text read): **169Pi's Alpie Seed 9B** — a Qwen3.5-9B fine-tune (SFT + GRPO post-training, multimodal text+image in, text out) shipped as four Apache-2.0 GGUF quantization tiers (Q4_K_M 5.63 GB, Q3_K_M 4.62 GB, IQ2_M 3.7 GB, IQ1_M 3.02 GB) so the same brain fits a laptop, a phone, or an edge device, with the vendor publishing a per-tier fidelity table (top-1 next-token agreement, mean KL, perplexity delta vs the BF16 original) instead of asking buyers to trust the shrink. The reel's core numbers check out against the vendor's own model card (HF `169Pi/Alpie_Seed_GGUF`, documentation updated 2026-12-21) — and the card is unusually honest about its own walls, which this skillset preserves verbatim in the grading. Use when a Brain Library pin is being chosen for a phone or small seat, when a quantized model's "same quality, smaller" claim needs grading, or when the tier for a seat is being picked.

## What it actually is (from the primary source, not the reel)

- **The model:** Alpie Seed 9B by 169Pi AI, base Qwen3.5-9B, architecture `qwen35`, 9B parameters, text + image input (0.92 GB F16 projector file, or the 6.6 GB Ollama `:vision` tag), text output. Native context 262,144 tokens — but the GGUF builds were **tested only up to 32K**; the card itself says start at 8K.
- **The license is plain Apache 2.0** — stated in the GGUF repo's metadata and file table. Weights admissible to the Brain Library outright, same class as Muse Glimmer 1.5.
- **The tiers are a use map, not just sizes:** Q4_K_M = coding / maths / demanding work, thinking + non-thinking; Q3_K_M = everyday general use; IQ2_M = short focused Q&A, non-thinking only, formal task accuracy **not established**; IQ1_M = experimental, severe memory constraints, "expect inconsistent answers and repetition" (vendor's own words).
- **Runs fully offline** via llama.cpp / Ollama GGUF runtimes — no account, no API, no signal. That is the reel's true headline and it is verified in substance: the artifact is a local file in a local runtime.

## The numbers, honestly

- **Fidelity table (vendor-internal, llama-perplexity with KL, four plain-text slices — English, code, maths, Hindi):** Q4_K_M +2.4% perplexity, mean KL 0.029, **94.1% top-1 agreement**; Q3_K_M +10.3%, 0.093, 89.4%; IQ2_M +15.7%, 0.163, 85.8%; IQ1_M **+127.8%**, 0.803, **66.4%**. The drop from Q3 to IQ1 is not a slope, it is a cliff at the bottom tier.
- **Speed (vendor-measured, 4-bit builds):** iPhone 17 Pro 9.6 tok/s generation / 231 tok/s prompt processing at ~7 GB peak memory; MacBook M2 16 GB ~14.1 tok/s; RTX PRO 4500 110.7 tok/s; Galaxy Z Flip8 5.9 tok/s; CPU-only Windows 1.95 tok/s.
- **File size is not memory:** the 5.63 GB Q4 file peaks at ~7 GB on the phone once KV cache, recurrent state and compute buffers are counted. Any seat calculation that budgets the file size alone is wrong by ~25%.
- **The card's own caveats (preserved, not laundered):** fidelity figures are 169Pi internal measurements, **not independently reproduced**; calibration/evaluation corpus overlap was **not checked**, so fidelity may be optimistic; exact checkpoint revision, llama.cpp commit, dataset revisions, quantization commands and SHA-256 hashes were **not recorded** for the original fidelity run; legacy Q2_K build's source provenance is **unverified** (deprecated — do not use); all headline benchmarks (GPQA Diamond 84.32, SWE-Bench Verified 61.20, OCRBench 90.30) were run on the **16-bit model, not on any GGUF file**.

## Claim grades (reel vs record)

| Claim | Grade |
|---|---|
| "Shrank its model from 18.8 GB to 5.6 GB so it fits on an iPhone 17 Pro" | **Verified** — BF16 9B ≈ 18.8 GB; Q4_K_M file is 5.63 GB on the HF repo; the card's own device table lists the iPhone 17 Pro running the 5.62 GB build. Caveat the reel omits: peak memory ~7 GB, not 5.6. |
| "Runs on an iPhone with no signal" (offline) | **Verified in substance** — GGUF in llama.cpp/Ollama is local inference with zero inference egress; the weights pull once, then nothing leaves the device. No independent iPhone run was performed in this intake. |
| "Still picks the same next word as the full model 94% of the time" | **Verified as stated, vendor-measured** — the card publishes 94.1% top-1 agreement for Q4_K_M with method named. It is an internal, unreproduced measurement with unchecked calibration/eval overlap, and the card itself warns: **fidelity is not task accuracy**. Never quote 94% as "94% as good." |
| "Generates about nine tokens per second" (on the phone) | **Partly true** — the card says 9.6 tok/s generation on iPhone 17 Pro; the reel rounds down honestly. Still a vendor number, not a seat measurement. |
| Tier ladder 5.6 / 4.6 / 3.7 / 3 GB for code-maths / everyday / short questions / edge | **Verified** — matches the card's four builds and suggested-use table exactly, including the honesty that the two bottom tiers are non-thinking and IQ1 is experimental. |
| "A coding and maths AI" on the phone | **Partly true** — Q4_K_M is the vendor's preferred tier for coding and demanding tasks, but every coding benchmark on the card (SWE-Bench 61.20 etc.) was measured on the 16-bit model. The GGUF files' formal task accuracy is unmeasured — for IQ2_M the card says so explicitly. |
| Comment "OFFLINE" and I'll send you the link | **Funnel, flagged** — comment-keyword distribution for a public Hugging Face repo whose URL is on screen in the reel itself (`huggingface.co/169Pi/Alpie_Seed_GGUF`). Nothing behind the keyword is needed; this skillset takes everything from the model card. |
| Narrative date | The stored understanding dates the piece December 29, 2026; the post record's created_at is 2026-12-31 16:00:05. Filed as posted 2026-12-31 per the post record. |

## License verdict

- **Alpie Seed 9B weights and GGUF builds: Apache 2.0 — clean and admissible.** Read from the repo's own metadata (`license: apache-2.0`, base model `169Pi/Alpie_seed`, relation: quantized). Commercial use, redistribution and fine-tuning permitted under ordinary Apache terms.
- **Base model Qwen3.5-9B** rides under its own terms upstream; the GGUF repo's Apache 2.0 is the operative license for this artifact.
- **The deprecated legacy Q2_K file is refused regardless of license** — unverified source provenance per the vendor itself.

## Egress map

- **Local GGUF route: inference egress is zero.** One weights pull from Hugging Face or the Ollama registry, then prompts and outputs stay on the device. This is the only endorsed route.
- **169Pi Playground / hosted demos are cloud surfaces** — not used, not endorsed; a hosted demo of an offline model is still a hosted surface.
- **The reel's funnel:** commenting OFFLINE enrolls the commenter in the creator's DM funnel. No Ronin account engages it; the repo is public.

## What Ronin already has vs the gap

- **HAVE — the pin mechanism and the tier habit:** the Brain Library already pulls, hash-verifies and pins GGUF brains sized to hardware (abliterated Open Jev Q4 pin, pull-verified 2026-12-20), and the brain-picker already suggests by hardware class and never offers oversized models. Tiered quantization itself is not new to the stack.
- **HAVE — phone-form doctrine:** the 2026-12-01 phone-Kingmaker intake (OGAM, PrivateLM) already settled the shape — phone as mesh node/worker + control surface, iOS-constrained. The 2026-11-26 Inkling 2 Mini note already filed a 1-bit iPhone brain claim as a Brain Library identification job.
- **HAVE — big-brain candidates:** Muse Glimmer 1.5 (30B, Apache 2.0) is the filed Kingmaker general/coding candidate, gated on seat-local proof — but at 19 GB q4 it cannot load on a phone or a 16 GB seat at all.
- **GAP (real): a phone-tier brain candidate.** The proven pins are 2B-class; the filed upgrade candidate is 30B-class. A 9B Apache-2.0 multimodal coding/maths brain whose Q4 tier runs on an iPhone 17 Pro and whose Q3 tier fits small laptop seats is the missing middle rung — a candidate for the phone node and for small-seat Kingmaker/Hermes work.
- **NOT PROVEN, so not yet a pin:** every number in this skillset is the vendor's. No Ronin seat has run any tier. The stack's law applies exactly as it did to Glimmer: promotion happens on a seat-local brain-proof pass, never on a model card.

## Sovereign recipe

1. **Catalog Alpie Seed 9B as a candidate phone/small-seat brain** in the Brain Library under its unambiguous name (`169Pi/Alpie_Seed_GGUF`, Ollama `169pi/alpie-seed`), Apache 2.0 noted, Q4_K_M as the default tier, legacy Q2_K excluded by name.
2. **Pick tiers by the fidelity table, never by fit alone:** Q4_K_M for coding/maths/demanding work; Q3_K_M for general use; IQ2_M only for short non-thinking Q&A; **IQ1_M refused as a working brain** (+127.8% perplexity, 66.4% top-1 — a demo that a file loads, not a brain). Budget peak memory (~7 GB for Q4 on phone), not file size, and set context explicitly (8K start, 32K tested ceiling — never the advertised 256K).
3. **Prove it on the seat before any promotion:** pull one tier on a real Ronin seat (Studio or MacBook first, phone second), run the brain-proof pass shape used for the Jev pin plus one real coding task and one maths task, record tok/s, peak memory and completion beside the pin. Vendor fidelity and speed numbers stay in this skillset as context.
4. **Grade any future "shrunk with no loss" claim by this card's standard:** a fidelity claim counts only with a named reference (BF16), a named method (perplexity + KL + top-1), per-tier numbers, and the vendor's own caveats carried with it — and fidelity is never restated as task accuracy.
5. **Refuse:** the comment-OFFLINE funnel as a source (the repo is public); the deprecated Q2_K build (unverified provenance); the 16-bit benchmark scores as evidence about any GGUF tier; and any Ronin copy that says "94% as good" — the honest line is "94.1% next-token agreement with the full model, vendor-measured, task accuracy of the quantized builds unmeasured."

## Walls

- No seat-local proof exists; all performance and fidelity numbers are 169Pi-internal and unreproduced, with calibration/evaluation overlap unchecked and no hashes recorded for the fidelity run.
- GGUF builds tested only to 32K context despite the 256K native window.
- IQ2_M / IQ1_M failed to load on Ollama 0.40.14 (missing tensor); 0.40.25 fixed the observed failure — pin the runtime version with the model.
- Vision costs +0.92 GB (projector) on top of any tier; the phone Q4+vision configuration was not among the card's measured device rows.

## Available connectors

- [Instagram](/opt/hatch/connectors/instagram/CONNECTOR.md) for reading the source reel and checking the returned permalink against the requested shortcode.
- The primary source: Hugging Face model card `169Pi/Alpie_Seed_GGUF` (README, documentation updated 2026-12-21) — sizes, fidelity table, device speeds, license and caveats all from the card, never from the reel.
