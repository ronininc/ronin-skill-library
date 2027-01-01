# Qwen4 Fable-5 Coding Distill — A 50-Step LoRA Wearing a Frontier Model's Name (Pin Refused, Vetting Method Absorbed)

Distilled from @nedz_reclassified (Nedz) reel DhGI9JczenT (2026-12-18, 26.8 s, 302,368 plays / 4,895 likes / 1,819 comments at fetch), promoting **Qwen4-35B-A3B-Fable-5-Coding-Distilled-GGUF** — a Hugging Face fine-tune of Alibaba's Qwen4-35B-A3B that claims to put Claude Fable 5's coding workflow on a local machine. The artifact is real and Apache-2.0. The headline is not: the model card's own recipe is a **rank-32 LoRA, one epoch, 400 trajectories, 50 optimizer steps** — a behavior tweak on the base model, not a transfer of Fable 5. Independent benchmarking since (ZR Research, 2026-12-20) shows the trade plainly: **−11.5 points vs base on LiveBench Coding, +10.1 on Terminal-Bench 2.1, output tokens roughly halved** — it learned to be terse and terminal-shaped, not smarter. A separate prompt-injection benchmark reports it obeying injected instructions **~5× more often than its parent**. Verdict for Ronin: **refused as a Brain Library pin** (fails the injection gate and has no seat-local proof), absorbed as the standing **viral-distill vetting method** below — the checklist any hyped fine-tune must pass before a pin is even proposed. Use when a "distilled from [frontier model]" model trends, or when anyone proposes pinning this one.

## What it actually is (from the primary sources, not the reel)

- **Base:** `Qwen/Qwen4-35B-A3B` (Alibaba Qwen team, released 2026-12-03/04, Apache-2.0) — MoE, ~35B backbone / ~3B active per token, plus a ~20.5B-value per-layer n-gram embedding table (engram / PLE). Already vetted in this library: see `moe-expert-offloading` and the DhfiMepRWVF source brief (2027-01-01).
- **The fine-tune:** by Muzaffer Mahi Can (`banyohavlusu23`; mirrors under `cfzx008`, `visoand12`), a native BF16 **LoRA r=32** over attention, GatedDeltaNet and the shared expert, MoE routers frozen, trained **1 epoch on 400 coding/debugging trajectories** from `DSFFGFG456/fable-5-coding-and-debugging-traces`, max_seq 4,096, effective batch 8 → **50 optimizer steps**, loss 0.6559 → 0.4947. Merged and exported as 7 GGUFs.
- **The 7 quants (verified against the card):** Q8_0 39.6 GB, Q6_K 30.5, Q4_K_M 22.0, IQ4_XS 19.7, Q3_K_M 17.4, IQ2_XS 14.7, IQ2_XXS 13.7 GB — the caption's "7 sizes from 13.7 GB to 39.6 GB" is exact. The raw BF16 LoRA adapter also ships.
- **The catch the reel never shows:** the GGUFs **omit the engram/PLE table** (~22 GB saved per file). llama.cpp will not start without a second file passed via `--ple`: the Q8_0 PLE is **21.8 GB of system RAM**, the IQ4_NL PLE **11.5 GB**. Smallest real footprint ≈ 13.7 GB quant + 11.5 GB PLE in RAM, before KV cache. "Runs on an 8 GB laptop" is true only of the GPU side under `--n-cpu-moe` expert offload — the machine still needs ~25 GB+ of combined memory. This is the `moe-expert-offloading` recipe Ronin already files; the reel sells it as if the quant size were the whole bill.
- **The dataset's provenance is asserted, not proven:** the trace set holds 12,490 rows from 2,380 trajectories said to be generated with Claude Fable 5 via a "moonshiner" harness; independent audits found requests routed through OpenRouter, `model_attested` reading false, and **zero reasoning traces** in sampled assistant messages. Which 400 trajectories trained this LoRA, and how they were picked, is undocumented. The card publishes **no benchmarks**; the author himself, ~2026-12-14: "do not expect much… best case scenario it's more efficient rather than better than base."
- **Downloads:** the reel's "400,000 downloads this week" was unverifiable at post time (the card showed 2,817 downloads in the past month on Dec 13); cumulative downloads later passed 1M (Dec 8–29 per ZR/tenten reporting) — virality arrived, but after and not as claimed.

## Claim grades (reel vs record)

| Claim | Grade |
|---|---|
| Model exists, free, local, on Hugging Face | **Verified** — HF repos live, Apache-2.0, 7 GGUFs + LoRA adapter, llama.cpp-runnable. |
| "35B mixture-of-experts, only 3B active per token" | **Verified** — the base model's official figures (HF puts activation nearer 3.8B; the full checkpoint is ~56B-class once the engram table is counted, per the DhfiMepRWVF brief). |
| "7 sizes from 13.7 GB to 39.6 GB, no cloud, no API bill" | **Verified as listed** — the quant table matches the card exactly; local inference carries no API bill. The omitted half: every size also needs the separate 11.5–21.8 GB PLE file. |
| "Taught on 7,000 hours of Fable 5" / "distills Fable 5's coding workflow" | **False as stated** — the card's recipe is 400 trajectories seen once, 50 optimizer steps, 4,096-token cap. No arithmetic on the card reaches 7,000 hours of anything. What transferred is a terse read→fix→explain style on short traces, per the benchmark divergence below. |
| "400,000 downloads this week" | **Unverified vendor claim at post time** — contradicted in scale by the card's own Dec 13 figure (2,817/month); the model did pass 1M cumulative downloads by Dec 29, which does not retroactively verify the reel's number or timing. |
| "Runs on an 8 GB laptop GPU / less than 9 GB of RAM" | **False as stated** — 8 GB is the GPU floor under CPU-MoE offload; total system footprint is quant (≥13.7 GB) + PLE (11.5–21.8 GB in RAM) + KV. The honest seat is a 32 GB-class machine, same as every other Qwen4-35B-A3B route in this library. |
| "Fable 5 coding, running locally" (implied capability parity) | **False as stated** — ZR Research pre-registered benchmarks (2026-12-20, DGX Spark, 3 confirmation runs): LiveBench Coding **58.3% vs base 69.8%** (−11.5 pts), Terminal-Bench 2.1 **49.1% vs 39.0%** (+10.1 pts), output tokens ~halved. A style/efficiency shift with a real coding regression, not frontier capability at home. |
| Native tool calling, "drop-in for AI coding agents" | **Partly true** — Qwen4's tool-call format is inherited from the base and works in llama.cpp; the 4,096-token training cap is a real ceiling on long multi-turn agent traces, and the author's own sibling "Unbound" build exists to counter this distill's agentic drift in long sessions. |
| "100% private" | **Partly true** — inference is fully local once pulled (zero egress, the standard local route). The funnel that distributes it is not private in any meaningful sense, and the weights' training-data provenance (below) is a separate exposure. |
| Caption CTA: comment "FABLE" for a DM link | **Funnel, flagged** — 1,819 comments against 4,895 likes is the funnel's signature. The repo is public on Hugging Face; nothing behind the keyword is needed, and this skillset takes everything from the card and independent benchmarks. |

## The safety finding that decides the pin

A published SPDE prompt-injection benchmark (dev.to, dm_maslennikov, ~2026-12-19) ran this distill against its own parent at the same 4-bit level: undefended, the distill **followed injected instructions in 17.9% of episodes vs the parent's 3.3% (~5×)**, with unrequested actions in **35.5%** of episodes. Single-source, not re-run on a Ronin seat — graded as a reported result, not a Ronin measurement. It does not need to be re-derived to block the pin: a brain candidate that reads untrusted content (scan output, web pages, repo files — Kingmaker's daily diet) carries the burden of proof on injection resistance, and the only evidence on file points the wrong way. Compare `muse-glimmer-1-5-local-brain`, whose card brags a 1.3% AgentDojo attack-pass rate: that is what a passing profile looks like.

## License verdict

- **Weights: Apache-2.0** — the card's license field, inherited from the base model. Pulling, pinning and redistributing the weights is permitted by the license itself.
- **Dataset: CC BY 4.0** as listed — but the traces are claimed Claude Fable 5 outputs, and Anthropic's terms bar using outputs to train competing models. Whether that taint reaches a downstream LoRA is a legal question this intake does not adjudicate; it is filed as an **unresolved provenance risk** on the artifact, one more reason it does not enter a commercial payload unexamined. The model card never mentions Anthropic.
- **The reel/creator:** no license surface; the funnel is refused as a source, the public repo is the source.

## Egress map

- **Local llama.cpp route: zero inference egress.** Weights + PLE pull once from Hugging Face; prompts and code never leave the machine. The only endorsed route, same as every Brain Library pin.
- **Hosted mirrors and one-file repacks** (Ollama community repacks, hosted inference nodes) reintroduce third-party custody of prompts; refused for Ronin work — if this model is ever run, it runs from the original GGUFs on a Ronin seat.
- **The comment-"FABLE" funnel:** engages the creator's DM list. No Ronin account engages it.

## What Ronin already has vs the gap

- **HAVE — the base model, fully vetted:** Qwen4-35B-A3B's architecture, license, 8 GB-GPU offload recipe and honest speed picture are already filed (`moe-expert-offloading`, DhfiMepRWVF brief). This reel teaches nothing about the base.
- **HAVE — the pin mechanism and the proof law:** Brain Library pull-and-pin with a seat-local brain-proof pass before promotion (Jev pin, Glimmer candidate). A new model is a catalog decision, not new machinery.
- **HAVE — the seat arithmetic:** the residency rule from `on-chip-fpga-llm` (weights' home + stream count on every figure) and the PLE/engram footprint from the DhfiMepRWVF brief already catch this reel's 8 GB framing without new method.
- **GAP (real, and the absorb): a vetting gate for viral fine-tunes.** The library grades base models and architectures, but a trending LoRA arrives wearing a frontier model's name, a download count and no benchmarks — and none of the filed skills named the specific checks that kill or clear it: training-run arithmetic, dataset attestation, companion-file footprint, base-vs-distill benchmark divergence, injection regression. That checklist is the capability absorbed here.
- **NOT A GAP:** a terse terminal-shaped coding style. Kingmaker pins brains per task and writes method files for workflow shape; style is the cheap layer and never justifies a weights change on its own.

## Sovereign recipe — the viral-distill vetting gate

Apply in order to any "distilled from X" candidate before a Brain Library pin is proposed. A fail at any gate stops the pin; the method, not the model, is what gets kept.

1. **Training-run arithmetic.** Steps × effective batch = examples actually seen; read epochs, max_seq and adapter rank off the card. 50 steps × 8 = 400 examples at 4,096 tokens is a style tweak — price every capability claim accordingly, whatever the reel's hours/days figure says.
2. **Dataset attestation.** Who generated the traces, through what route, and does the dataset itself prove it (attestation fields, reasoning content present, selection criteria stated)? Asserted provenance = unverified provenance, and a teacher-model terms conflict gets filed as a risk, not waved through by the weights' own license.
3. **Full footprint, not quant size.** Count every required companion file (here: the `--ple` engram, 11.5–21.8 GB in RAM) plus KV at the intended context. The seat verdict uses the total; a headline that only works by omitting a mandatory file is false as stated.
4. **Benchmark divergence vs the base, or no claim.** No card benchmarks + no independent base-vs-distill comparison = capability unverified, full stop. Where a comparison exists, read both directions (this one: −11.5 LiveBench Coding, +10.1 Terminal-Bench) — a distill that trades general coding for narrow-shape gains is a specialist, and gets filed as one.
5. **Injection regression gate.** A fine-tune can move safety behavior further than capability. Any reported injection/obedience regression vs the parent blocks a pin for seats that read untrusted content until a seat-local run clears it. Style gains never outrank this gate.
6. **Author's own words count.** When the author says "do not expect much," file it as the strongest single source on expected value — ahead of every promoter downstream, including the reel that sent you.

**Disposition of this artifact:** refused as a pin (gates 2, 4 and 5). Revisit only if a seat-local proof on Ronin hardware shows base-parity coding, a clean injection run, and a provenance answer — at which point it still enters as a Terminal-Bench-shaped specialist candidate, not a general brain. The base Qwen4-35B-A3B pin question is separate and already governed by the existing add-a-brain method.

## Available connectors

- [Instagram](/opt/hatch/connectors/instagram/CONNECTOR.md) for reading the source reel and checking the returned permalink against the requested shortcode.
- Primary sources used: the Hugging Face model card (`banyohavlusu23/Qwen4-35B-A3B-Fable-5-Coding-Distilled-GGUF` and mirrors), the dataset card (`DSFFGFG456/fable-5-coding-and-debugging-traces`), ZR Research's pre-registered benchmark write-up (2026-12-20, via developer.tenten.co), VRAM Lab's sizing analysis, David Borish's model-card audit (2026-12-14), and the SPDE injection benchmark (dev.to) — grades rest on the card and the independent benchmarks, never on the reel.
