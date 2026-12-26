# MoE Expert Offloading — Big Local Models on an 8 GB GPU

Distilled from @jamothefounder (Jamie | Local AI + Games) reel DhOHn1tg6z7 (2026-12-21), a 75-second proof-of-concept arguing that 8 GB of VRAM is enough for serious local AI. The headline is true and the mechanism is real — **MoE expert offloading**: keep the always-on parts of a mixture-of-experts model (attention, router, KV cache) in VRAM and park the expert weights in system RAM, so a 35B or even 95B-total-parameter model runs on a modest gaming PC. The reel's specific speed figure for its flagship model does not survive contact with an independent measurement, and one of its two demo models carries a **modified-MIT license with a commercial carve-out** — both graded below. Companion to `local-llm-pp-tg-benchmark` (how to judge local-inference speed honestly) and `loopy-rust-inference`. Use when a Kingmaker brain pin, a Launcher preconfiguration, or a customer seat has to run the biggest possible local model on a small GPU.

## What it actually is (from the primary sources, not the reel)

- **The mechanism:** in an MoE model only a few experts fire per token (Qwen4-35B-A3B: 3B of 35B active; NemoChonk-Nano: 6.7B of 95.2B active), so the expert tensors — the bulk of the file — can live in system RAM and be read over PCIe while the GPU holds attention, embeddings and KV cache. In llama.cpp this is `--cpu-moe` (all experts on CPU) or `--n-cpu-moe N` (experts of the first N layers on CPU; tune N to fill the VRAM you have). LM Studio exposes the same as a load setting (since 0.3.23). Ollama has no expert-specific control — it splits by layer automatically.
- **Correction to the reel's explanation:** stock llama.cpp offloads **by layer, not by hot/cold frequency** — the first N layers' experts go to RAM regardless of how often they fire. Frequency-based placement exists in newer tooling (calibrated hot-expert profiles, `--moe-cache-mib` VRAM cache for RAM-resident experts), but "most-used on GPU, cold in RAM" is a simplification of the default path, not a description of it.
- **The two demo models:**
  - **Qwen4-35B-A3B** (Qwen Team, released 2026-12-03/04): MoE, 35B total / 3B activated, plus a 20B n-gram embedding (Engram, offloadable to SSD) and a 2B MTP head — ~56B parameters on the repo card. 1M native context, multimodal. **Apache-2.0.** GGUFs from Unsloth (Dynamic v3.1); llama.cpp support since 2026-12-03. Documented 8 GB path: Q4_K_XL quant, `--n-cpu-moe 38–40` at 128K context, ~20 GB of system RAM holding experts.
  - **Mistral 5 Nano "NemoChonk" — mistralai/NemoChonk-Nano-95B-A7B-Preview** (Mistral × NVIDIA Nemotron Coalition, released 2026-12-17): 95.2B total / 6.7B active, 512 routed experts top-10 + shared expert, MXFP4 weights (63.4 GB), 1M context, **Preview** status. Mistral's own card specifies **1× H100 or H200**; the 8 GB route exists only through community GGUF quants (down to IQ1_S, published 2026-12-20) plus heavy offloading and 64 GB-class system RAM.
- **The honest speed picture:** an independent write-up running Qwen4-35B-A3B Q4_K_M on an RTX 4070 Laptop (8 GB) + 64 GB RAM measured **~22–25 tok/s generation at 128K context**. The reel's on-screen report claims **76–84 tok/s** for Qwen — from a self-described "horrendously vibe coded HTML report," with no statement of whether the number is prompt processing or generation, at what context, or with MTP speculative decoding on (MTP alone is worth ~1.2–1.4×, plus 15–20% for the newer head). Treat 76–84 as unverified and likely a prefill or best-case figure; ~22–25 tok/s generation is the reproducible planning number. The Mistral figure is given only as "acceptable speeds for long running tasks" at 64K context — no number, nothing to grade against.

## Claim grades (reel vs record)

| Reel claim | Grade |
|---|---|
| "Can you run local AI with only 8 GB of VRAM? Yes — a resounding yes" | **Verified** — for MoE models via expert offloading, with the standing fine print: system RAM + VRAM together must still hold the model, and speed is set by RAM/PCIe bandwidth, not the GPU. Dense models get no such free pass (layer offload only, slower). |
| He ran Qwen4 (35B-A3B GGUF) on a GPU capped at 8 GB VRAM | **Verified as a documented route** — Unsloth GGUF + llama.cpp `--n-cpu-moe` settings for exactly an 8 GB GPU are published by independent quant guides; the model is real, Apache-2.0, released 2026-12-03/04. |
| He ran Mistral's NemoChonk-Nano-95B-A7B-Preview (95B) on the same 8 GB cap | **Partly true / unverified in his setup** — the model is real (2026-12-17, 95.2B total / 6.7B active — the reel's "95 billion parameter model" and "A7B" both check out), but Mistral's card requires an H100/H200; the 8 GB path is community GGUF quants + offload, published days before the reel. Plausible; his run itself is not independently confirmed. |
| Qwen at 76–84 tok/s | **Unverified, likely inflated as a generation figure** — self-reported from his own HTML report; the one independent 8 GB measurement found ~22–25 tok/s generation. Could be prompt-processing speed or an MTP-assisted best case; the reel doesn't say. |
| Mistral at "acceptable speeds for long running tasks" with 64K context | **Unverified** — no number given. 64K is well inside the model's native 1M window, so the context claim is plausible; the speed claim is ungradeable as stated. |
| "Expert offloading stores the most used parts in the GPU and the cold parts in system RAM" | **Partly true** — the offload-to-RAM mechanism is real and is the correct one-line intuition; the stock llama.cpp implementation splits by layer (`--n-cpu-moe N`), not by usage frequency. Hot-expert caching exists in newer tooling but is not the default he describes. |
| Both models designed two taco trucks in Blender, "results are pretty good" | **Unverified** — on-screen demo anecdote; output quality is his judgment, no artifacts published to check. |
| "Just over 80,000 people interested in running AI locally" | **Unverified** — presumably the audience of his earlier video; no source given or checkable from the reel. |
| Comment "yahooo!" and he'll try to tag you in the next one; follow for the how-to | **Funnel, flagged** — comment-keyword engagement bait + a follow-gated sequel. The how-to is not in this reel; the technique is fully documented upstream (llama.cpp docs, Unsloth guide), which is where this skillset takes it from. |

## License verdict

- **Qwen4-35B-A3B (and the Unsloth GGUFs): Apache-2.0 — clean.** Commercial use, shipping in payloads, customer seats: all permitted. This is the adoptable artifact of the pair.
- **NemoChonk-Nano-95B-A7B-Preview: Mistral 5 Ecosystem Open-Weight License — a modified MIT with teeth.** Operating a Model-as-a-Service business, or use by an organization with annual revenue above $1B, requires a separate agreement with Mistral. It is also a **Preview** checkpoint — vendor-flagged as not a settled release. Verdict: usable locally under the license's terms for Ronin's own scale, but it is **not** a plain permissive artifact — do not treat it as Apache-equivalent, do not build a paid hosted service on it, and re-read the license before any customer-seat distribution.
- **llama.cpp / LM Studio route:** llama.cpp is MIT — the offload flags are free to build on. (LM Studio is a proprietary app; fine as a user tool, not a payload dependency.)

## Egress map

- **Local run, weights pre-downloaded:** prompts and outputs never leave the machine. This is the entire point of the technique and the only route consistent with Ronin doctrine.
- **First pull:** GGUFs download from Hugging Face (Unsloth / community quant repos) — a download, not an upload; pre-pull once, pin the file hash, run offline after.
- **No hosted demo is involved in this reel** — nothing to refuse on that axis. The funnel (comment "yahooo!", follow for the how-to) is audience marketing, refused as a source: the upstream docs carry the full method.

## Hardware / seat constraints

- **The real budget is RAM + VRAM combined.** Qwen4 Q4_K_XL on 8 GB VRAM wants ~20 GB of RAM for experts at 128K context (32 GB system RAM is the comfortable floor; the independent 8 GB test box had 64 GB). NemoChonk at usable quants wants 64 GB-class RAM. A seat spec that lists only the GPU is lying by omission.
- **Speed is RAM-bandwidth-bound** once experts live in system memory — grade any offload claim with the PP/TG method in `local-llm-pp-tg-benchmark`, generation and prefill reported separately, context length stated.
- **Apple Silicon note:** unified memory changes the shape — there is no separate VRAM wall on the Studio Ultra (96 GB unified), so offloading is a small-GPU/Windows-Linux-seat technique, not a Studio technique. It matters for customer seats and modest Launcher installs, which is exactly where it earns its place.

## What Ronin already has vs the gap

- **HAVE — the Brain Library + pin system:** Kingmaker pulls and pins GGUF brains (the abliterated Open Jev merge is the Armor scanner-battery pin). Expert offloading is a *serving* setting on that same stack, not a new system.
- **HAVE — `local-llm-pp-tg-benchmark`:** the honest measurement discipline this reel's headline number fails — PP vs TG, stated context, no vendor multipliers.
- **HAVE — Qwen-lineage brains:** the scanner battery already runs on a Qwen base; Qwen4-35B-A3B (Apache-2.0) is a candidate pin upgrade on its own merits, independent of this reel.
- **GAP (real, small):** no Ronin method file currently records the **offload serving recipe** — `--cpu-moe` / `--n-cpu-moe N` tuning, the RAM+VRAM combined budget rule, or per-seat minimum specs for small-GPU installs. A customer on an 8 GB card following the default load path hits an out-of-memory wall that this one flag removes. That is the gap this skillset closes.
- **NOT A GAP:** NemoChonk itself. A Preview checkpoint under a modified license, officially H100-class, is not a missing Ronin capability — it is a watch item at most.

## Sovereign recipe

1. **Absorb the serving pattern, file it as the small-seat standard.** For any MoE brain pin served through llama.cpp: start from `--n-cpu-moe` set to the layer count (all experts in RAM), verify it loads, then lower N until VRAM is nearly full — lowest N that fits is the fastest legal setting. Record per-pin: quant, N, context, KV-cache type (`q8_0` halves cache cost), and measured PP/TG at that context.
2. **Budget seats on combined memory.** Every Launcher/Kingmaker seat spec states VRAM + system RAM together, with the expert-RAM figure named (e.g. "8 GB GPU + 32 GB RAM" for Qwen4 Q4_K_XL at 128K). Never publish a VRAM-only minimum.
3. **Adopt the Apache artifact, watch the modified-license one.** Qwen4-35B-A3B is admissible as a brain-pin candidate through the normal Brain Library vetting (hash pin, behavioral scoring against the incumbent). NemoChonk stays evaluation-only: local runs permitted at Ronin's scale, no MaaS, no customer distribution without a fresh license read, no Preview checkpoint as a production pin.
4. **Grade every speed claim before it reaches a customer.** Any "runs at X tok/s on Y hardware" line in Ronin copy must come from a local PP/TG measurement with context length stated — the reel's 76–84 vs the independent 22–25 is the standing example of why.
5. **Refuse:** the follow-gated how-to funnel (upstream docs are complete and free); VRAM-only seat specs; the hot/cold description as implementation truth (it's layer-wise — say so in method files so the next builder tunes the right knob).

## Available connectors

- [Instagram](/opt/hatch/connectors/instagram/CONNECTOR.md) for reading the source reel and checking the returned permalink against the requested shortcode.
- Hugging Face model cards (unsloth/Qwen4-35B-A3B-GGUF; mistralai/NemoChonk-Nano-95B-A7B-Preview) and the llama.cpp documentation for flags, licenses and settings — read the license file itself, never the badge.

## Alternatives for better results

- Rest any seat recommendation on a local load test with the exact pin, quant and `--n-cpu-moe` value recorded — never on a creator's on-screen report.
- For dense (non-MoE) models on small GPUs, the honest options are a smaller quant, layer offload at reduced speed, or a smaller model — expert offloading does not apply, and copy must not imply it does.
