---
name: loopy-rust-inference
description: loopy (itsthecsguy/loopy) — a four-day-old, single-author, from-scratch Rust GGUF inference engine (own parser, tokenizer, CUDA + Metal kernels; dual MIT OR Apache-2.0) claiming 2.5x llama.cpp. Vetted at the source 2026-12-18: the 2.5x is one benchmark cell (Qwen4-35B-A3B Q4_K_M, RTX 5090, MTP-vs-MTP decode), plain decode is 1.66–1.99x in the author's own tables, Gemma 4 prefill is SLOWER than llama.cpp (0.50–0.72x), and nothing is third-party reproduced. It has a real Metal backend, so it is a benchmark-trial candidate for the Studio Ultra under the PP/TG protocol — never an adoption on the headline. Use when a "faster than llama.cpp" engine claim lands, or when grading loopy itself for a Ronin seat.
---

# loopy Rust Inference — Distilled Skillset

Distilled 2026-12-18 from @asharasjad reel DhHK2y1tKdf
(shortcode as supplied at intake; posted 2026-12-18),
which screen-records and amplifies the launch post by
Nick (@thecsguy) on X, 2026-12-14. Cross-checked the
same day against the source itself: GitHub repo
`itsthecsguy/loopy` (metadata, full tree, README read
in full, LICENSE-MIT read in full, LICENSE-APACHE
present, all seven Cargo.tomls, CHANGELOG, the
headline bench file `bench/results/loopy_qwen4_5090_final.md`
read in full, release listing, code-search sweeps for
telemetry / analytics / reqwest / huggingface.co).
Nothing was installed, built, or run.

**Name trap, settled first:** the reel's on-screen
repo path, `github.com/itshecsguy/loopy`, **404s**.
The real repo is **`github.com/itsthecsguy/loopy`**
(owner `itsthecsguy`, one letter more). Anyone sent
to the reel's spelling finds nothing.

## What loopy actually is (vetted 2026-12-18)

- A **self-hosted LLM inference engine written from
  scratch in Rust** — six-crate workspace
  (`loopy-gguf`, `loopy-core`, `loopy-cuda`,
  `loopy-metal`, `loopy-engine`, `loopy-cli`),
  445 files: 125 `.rs`, 18 `.cu` CUDA kernel
  sources, 14 `.metal` shaders, its own zero-copy
  GGUF v3 parser, dequantizers, tokenizers and chat
  templates, and hand-written per-architecture
  backends. The dependency tree is infrastructure
  only — `memmap2`, `half`, `serde`/`serde_json`,
  `thiserror`, `libc`, and the `objc2-metal` stack
  on macOS. **No candle, no llama.cpp bindings, no
  `tokenizers` crate, no HTTP framework, no HTTP
  client crate** — the OpenAI/Anthropic server is
  hand-rolled in the binary. "From scratch" checks
  out at the dependency level.
- **Model coverage is narrow — this is the fact the
  reel never mentions.** Backends exist for exactly:
  Qwen4-35B-A3B (MoE with a built-in MTP/nextn
  head), the Gemma 4 family (26B-A4B, dense 31B,
  Edge E2B/E4B), Gemma 3, and Inkling 2 Mini. It is
  **not a general GGUF runner**: a Qwen3, Llama,
  Mistral, or DeepSeek GGUF has no backend and will
  not run. llama.cpp's breadth is the incumbent's
  moat and loopy does not contest it.
- Features as shipped in v0.1.0: zero-copy mmap GGUF
  loading (plus optional 16 KiB-aligned `.lpack`
  caches), MTP speculative decoding (built-in nextn
  heads; external draft heads for Gemma 4), DSpark
  drafting for Inkling 2, suffix drafting, continuous
  batching (server switches from single-stream
  speculative at concurrency 1 to batched at 2+ via
  `--parallel N`), CUDA graphs + PDL prefetch on
  NVIDIA, `--kv-offload` mmap KV cache on Metal
  (153K context on a 16 GB Mac mini, SSD-paced),
  OpenAI `/v1/chat/completions` + Anthropic
  `/v1/messages` APIs with tool calling and thinking
  blocks, and an embedded Web UI chat window in the
  same binary.
- Release state: **v0.1.0, repo created 2026-12-14,
  106 commits, last push 2026-12-16, 41 stars /
  6 forks / 1 open issue at vetting. Four days old,
  one author.** Prebuilt tarballs with SHA-256
  checksums: macOS Apple Silicon
  (`aarch64-apple-darwin`) and Linux CUDA 12.9
  (**x86_64 only**). MSRV Rust 1.88.

## The speed claims, dissected (PP/TG discipline)

The grading instrument is `local-llm-pp-tg-benchmark`:
no blended tok/s, PP and TG separate, model + quant +
hardware + context stated, speculative decoding never
compared against a plain baseline without saying so.
Against that instrument, loopy's own repo is unusually
well-documented — full bench files with dates, rounds,
parity checks, and published failures — and the
headline still does not survive contact with its own
tables.

**The 500 tok/s cell, exactly:** Qwen4-35B-A3B
`Q4_K_M` GGUF, one RTX 5090, bench run 2026-12-08,
medians of 5 interleaved rounds, max 128 generated
tokens, 4-prompt suite. loopy MTP decode mean
**504.55 tok/s**; llama.cpp **200.64 tok/s**;
ratio **2.51x**. The same file
(`bench/results/loopy_qwen4_5090_final.md`) shows
what that number is made of:

- **It is spec-vs-spec — fairer than the usual
  trick.** llama.cpp ran its own `draft-mtp` mode in
  the same suite. But the draft configs differ:
  loopy K_max=6 + suffix=4 vs llama.cpp draft
  length 3 (each side's "native defaults"), and
  loopy's MTP acceptance rate ran 55.6–97.4%
  (1.65–2.42 tokens accepted per step) against
  llama.cpp draft-mtp's 24.9–54.5%. Part of the
  2.51x is kernel speed; part is a better-fed
  drafter. Both parts are real, and neither is
  "the engine is 2.5x faster."
- **Plain TG (the honest decode comparison):**
  `tg128` loopy **315.24** vs llama.cpp **158.70**
  = **1.99x**; `tg256` **316.38** vs **190.08** =
  **1.66x**. End-to-end plain decode across the
  prompt suite runs ~290–315 vs ~178–191 tok/s.
  So the no-spec decode advantage, in the author's
  own numbers, is **~1.7–2.0x**, not 2.5x.
- **PP (prefill), synthetic cases:** pp128 **2.64x**,
  pp512 **1.82x**, pp2048 **2.12x** (14,720 vs
  6,957 tok/s). Per-prompt prefill ratios on short
  prompts are inflated by llama.cpp's TTFT overhead
  (152 tok/s on a 36-token prompt) — the synthetic
  pp rows are the cleaner read.
- **Batch:** B=16 aggregate decode 1,373 vs 505
  tok/s = **2.72x** — the headline's bigger sibling,
  same run, same caveats.
- **Bandwidth anchor (benchmark-skill check):**
  the file's own effective-bandwidth column for
  tg128 is 999.3 GB/s against the RTX 5090's
  ~1,792 GB/s GDDR7 ceiling — the plain-decode
  number is physically plausible, not a
  too-good-to-be-true outlier. The MTP figure
  exceeds naive single-stream expectations exactly
  the way accepted draft tokens explain.
- **Parity honesty:** loopy's speculative output
  matches its own plain output on 60/60 runs
  (spec decoding is lossless against itself).
  Cross-engine greedy parity "FAILs" in the tables
  are loopy-vs-llama numeric divergence, which the
  README itself explains; against the f64 CPU
  reference, both engines diverge mostly at
  near-ties. This is normal kernel-numerics
  territory, disclosed properly.

**Where the claim inverts — Gemma 4:** on the same
RTX 5090, Gemma 4 26B-A4B Q4_0 decode is **1.17x**
(tg128 368.1) and **prefill is 0.50–0.72x of
llama.cpp — loopy is slower at prefill**, while
batch16 is 2.05x. On an M1 Max the same model:
decode 1.16x, prefill 0.61–0.70x, batch8 aggregate
1.58x but end-to-end batch **0.71x** (slower), and
the Q2_K file loses outright (0.93x). The "2.5x
engine" is a **one-model, one-quant, one-GPU,
spec-decode cell**. Everywhere else in the author's
own tables the engine is somewhere between 0.44x
and 2.8x depending on model, metric, and machine.

**The Inkling 2 DSpark row is the one asymmetric
comparison in the repo:** 290.5 tok/s DSpark vs
llama.cpp **plain** decode 126.34 = "2.30x" —
llama.cpp ran with no drafter, and the README says
so in plain text ("The DSpark rows put loopy with
its drafter next to llama.cpp plain decode"). Plain
loopy decode on the same model is 220.67 = **1.75x**.
The reel's framing inherits the asymmetry without
the footnote.

**Mac numbers carry a baseline caveat the reel
never mentions:** on the Mac mini (M4 Pro in a
16 GB VM), loopy ran 5 rounds against **one stored
llama.cpp run from a day earlier** — not interleaved,
and that llama.cpp was patched with the repo's own
simdgroup patch. First no-warm Mac run measured
loopy prefill at **0.80x (pp512) and 0.44x (pp2048)**
of llama.cpp; the warmed rerun flips PP to 1.80x.
Warm-up state is a first-order variable in these
numbers, on both sides.

## Claims graded (reel / X post vs source)

- **"Open-source LLM inference engine written from
  scratch in Rust" — VERIFIED.** Repo, workspace,
  own GGUF parser/tokenizer/kernels; dependency
  tree contains no inference framework (see above).
  One lane of the repo is Python — `scripts/inkling2_base_mlx`,
  a separate MLX experiment with its own numbers —
  but it is tooling around the engine, not the
  engine.
- **"2.5x the speed of llama.cpp" — PARTLY TRUE as
  one cell, FALSE AS STATED as a general claim.**
  2.51x is the Qwen4 Q4_K_M / RTX 5090 / MTP-decode
  cell only. Plain TG on the same setup is
  1.66–1.99x; Gemma 4 decode is 1.17x and its
  prefill is 0.50–0.72x. No workload-independent
  "2.5x" exists in the repo's own data.
- **"~500 tokens/sec on an RTX 5090" — VERIFIED as
  the repo's documented measurement; UNVERIFIED by
  anyone else.** 504.55 tok/s MTP decode mean,
  setup fully specified in the bench file. It is a
  speculative-decode TG number, not plain decode
  (315 tok/s), it is single-author self-measurement,
  and no third-party reproduction existed at
  vetting. Quote it only with all three qualifiers.
- **"Zero Python runtime" — VERIFIED** for the
  engine: one Rust binary; Python appears only in
  bench harnesses and scripts.
- **"Zero-copy mmap GGUF loading" — VERIFIED.**
  `memmap2` + a zero-copy GGUF v3 parser in
  `loopy-gguf`; parser validates counts/offsets
  before allocating.
- **"Custom quantized GEMV/MMA kernels" —
  VERIFIED.** In-tree sources: `gemv_decode.cu`,
  `gemm_mma.cu`, NVFP4 FP4 MMA prefill on sm_120a,
  14 Metal shader files. Existence is proven by the
  tree; the performance they deliver is the
  self-measured part above.
- **"Fused MoE kernels" — VERIFIED as shipped**
  (dedicated MoE kernel sources for Qwen4 and
  Inkling 2, incl. `inkling2_mega.cu`; both headline
  models are MoE). Performance grading inherits the
  benchmark caveats, not a separate discount.
- **"CUDA graphs" — VERIFIED** (CHANGELOG + Qwen4
  CUDA backend; PDL weight prefetching alongside).
- **"MTP/DSpark speculative decoding" — VERIFIED.**
  Built-in nextn MTP (Qwen4, Gemma 4 external
  heads), DSpark drafter for Inkling 2, suffix
  drafting; acceptance rates published per prompt;
  output proven identical to the engine's own plain
  decode in the author's parity runs.
- **"Continuous batching" — VERIFIED** (scheduler
  switches at concurrency 2+; published batch runs
  to B=128 synthetic, with llama.cpp OOM rows the
  author could not or did not reproduce as logs —
  those specific OOM claims are UNVERIFIED).
- **"OpenAI + Anthropic compatible APIs" —
  VERIFIED.** `/v1/chat/completions`,
  `/v1/completions`, `/v1/models`,
  `/v1/messages`, plus `/v1/status`, `/metrics`,
  `/health`, `/ready`; SSE streaming, tool calling,
  `reasoning_effort` / `thinking` blocks, sampling
  penalties; SDK examples in the README.
- **"Single program with a built-in chat window" —
  VERIFIED.** One binary; embedded Web UI served
  at `/` with chat threads and live speed display;
  prebuilt tarballs for macOS ARM64 and Linux
  x86_64 CUDA.
- **"Apple Silicon works too" (author, in the X
  replies) — VERIFIED, and weaker than it sounds.**
  A real Metal backend with published Mac benches
  and a prebuilt macOS tarball. The Mac gains are
  the modest ones above (TG 1.16–1.36x class, PP
  mixed incl. sub-1x runs), measured on an M4 Pro
  VM and an M1 Max — no Ultra-class Mac has been
  benched by anyone.
- **Aggregator noise — noted, not graded:** at
  least one AI-news aggregator's "receipts" for
  this launch cite a different repo entirely
  (RustingStudio/RustingStrata) under loopy's
  numbers. The secondary coverage of this launch
  is unreliable even when it sounds precise; the
  repo is the only source that counts.

## License verdict

- **Code: dual-licensed MIT OR Apache-2.0** —
  standard texts (`LICENSE-MIT` read in full:
  unmodified MIT, © 2026 Loopy Contributors;
  `LICENSE-APACHE` present; workspace `Cargo.toml`
  declares `license = "MIT OR Apache-2.0"`).
  GitHub's **NOASSERTION / "Other" is an artifact
  of the dual-file layout, not a custom license** —
  aggregator pages calling loopy "custom license"
  are wrong. No non-commercial clause, no
  source-available trap, no patent-retaliation
  surprise beyond stock Apache-2.0 terms. Pick
  either license and build on it.
- **Dependency stack:** permissive infrastructure
  crates only (MIT/Apache-2.0 class: memmap2, half,
  serde, thiserror, libc, objc2 family). Nothing
  copyleft, nothing phoning home for a license.
- **Models are not loopy's to license.** It ships
  no weights; `loopy pull` aliases point at
  third-party Hugging Face repos (bartowski,
  unsloth, google, ggml-org), each with its own
  model terms. The engine being MIT does not wash
  the weights — read the model card, per Ronin
  standing rule.

## Egress map

- **No telemetry, no analytics, no phone-home found.**
  Code-search sweeps: `analytics` 0 hits, `reqwest`
  0 hits (there is no HTTP client in the binary at
  all). The word "telemetry" in the code is the
  server's own local operational surface — TTFT /
  decode-speed response headers and the `/v1/status`
  + `/metrics` endpoints on the server you run.
- **The one outbound path is `loopy pull`:** it
  shells out to `curl` against `huggingface.co`
  only, pins built-in aliases to immutable HF commit
  revisions, verifies byte count + GGUF magic +
  SHA-256 after download, and per the CHANGELOG
  sends `HF_TOKEN` only to huggingface.co and its
  subdomains, passed to curl on stdin (not argv).
  That is the correct shape — and it is still an
  internet leg: under Ronin doctrine it runs through
  the Scripture Armor handshake against the
  accepted-handoffs allowlist, or models arrive by
  an already-governed route and loopy never pulls.
- **Server posture:** binds `127.0.0.1` by default;
  binding wider without `--api-key` prints a warning
  and starts anyway (a footgun to close in any Ronin
  deployment — always set the key); no CORS headers
  unless `--cors-origin` is passed; docker-compose
  publishes loopback-only unless told otherwise.
- Caveat of method: this is a code-and-docs sweep,
  not a packet capture. A runtime egress proof is
  part of the adoption gate below, not claimed here.

## Hardware applicability — Robbie's seats

- **Mac Studio Ultra (Apple Silicon): CANDIDATE
  FOR A BENCH TRIAL — the only seat where loopy
  could run today.** Metal backend exists, prebuilt
  `aarch64-apple-darwin` tarball exists. But: every
  published Metal number comes from an M4 Pro in a
  16 GB VM or an M1 Max; gains there are TG
  ~1.2–1.4x class with PP sometimes below 1x; and
  the supported-model list must contain the model
  you actually want to serve (of the current Ronin
  weights shelf, the Gemma 4 Edge class is on the
  list; Qwen3-Coder-class GGUFs are not — Qwen4 is
  a different architecture with its own backend).
  An Ultra's unified bandwidth is exactly what the
  PP/TG sweep exists to measure; nobody's headline,
  including this repo's, substitutes for it.
- **DGX Spark (GB10, aarch64 Linux): UNVERIFIED,
  likely a source-build project.** The prebuilt
  Linux tarball is x86_64-only; the Dockerfile's
  default CUDA arch list (80, 86, 89, 90, 120a)
  does not name the GB10's compute capability —
  `LOOPY_CUDA_ARCHS` is configurable, so a build is
  conceivable, but zero Spark evidence exists and
  the purchase case for a Spark never rested on an
  unproven engine. Do not let loopy move the Spark
  decision in either direction.
- **RTX 5090: not a Ronin seat.** The headline
  numbers live on hardware Robbie doesn't own;
  they grade the author's kernels, not Robbie's
  options.

## Sovereign recipe (Ronin posture)

- **Lane:** local inference engines, beside the
  incumbent **llama.cpp** (and MLX on Apple seats).
  loopy's slot, if it ever earns one, is a
  **specialist accelerator for the specific models
  it has backends for** — never the general GGUF
  runner. llama.cpp keeps breadth, maturity, and
  every architecture loopy hasn't hand-built.
- **The adoption gate is the PP/TG sweep, run on
  our seat, or it doesn't count** (per
  `local-llm-pp-tg-benchmark`):
  1. Same GGUF file, same quant, both engines,
     same day, interleaved rounds — the author's
     Mac protocol (stored baseline, day-old
     numbers) is explicitly not accepted.
  2. PP swept at ~350 / ~2k / agent-scale (10k+)
     prompt lengths, cold and warm, reported as a
     curve; TG sustained, plain **and** speculative
     on **both** sides with matched draft budgets —
     a spec-vs-plain cell is rejected on sight.
  3. Bandwidth anchor checked: TG gain beyond the
     bandwidth expectation gets explained
     (acceptance rate, KV layout) or re-measured.
  4. Workload verdict in felt seconds on Robbie's
     real loads (Hermes/Kingmaker context loads),
     plus a runtime egress capture proving the
     binary talks to nothing but its listen socket.
  5. Model-coverage check first: if the seat's
     working models aren't on loopy's backend list,
     the sweep doesn't start.
- **What IS absorbable today, without adopting
  anything:** the *benchmark-reporting pattern* —
  this four-day-old repo publishes dates, rounds,
  parity tables, near-tie analysis, and its own
  sub-1x rows. That is the receipt standard the
  PP/TG skill demands, demonstrated. Also the
  engineering notes in `docs/` (Metal port,
  per-model specs) as study material for the local
  stack's own kernel work — ideas are not licensed;
  and with MIT/Apache dual licensing, even the code
  is liftable if a Ronin engine ever wants its
  GGUF parser or its MTP scheduler shape.
- **Pin or it didn't happen:** any trial pins the
  exact commit (HEAD at vetting:
  `5600430fe53010f2af82cd1c6292bede053280f5`),
  verifies the release tarball's published SHA-256,
  and archives the license files — a four-day-old
  single-author repo can change its mind, its
  license posture, or its maintainer at any time.

## Components (each independently callable)

- `pp-tg-dissect` — take any engine's headline
  multiplier and decompose it from its own bench
  files: which cell, which model/quant/hardware,
  PP vs TG, spec on/off both sides, draft budgets,
  baseline freshness (interleaved vs stored).
- `spec-symmetry-check` — the one-question test:
  did the baseline run the same speculative mode
  with a comparable draft budget? If not, the
  ratio is marketing, whatever the absolute number.
- `backend-coverage-check` — before any engine
  trial: does it have a hand-built backend for the
  exact architectures on the shelf? A GGUF logo is
  not coverage.
- `seat-fit-grade` — map an engine's evidence to
  the actual seats (Ultra / Spark / none) with the
  prebuilt-binary arch, the benched-hardware class,
  and the gap between them stated.
- `egress-sweep-serving` — for local serving
  binaries: dependency tree first (HTTP clients,
  analytics crates), then the pull/update paths,
  then a runtime capture at trial time.

## Rules

- **A multiplier names its cell or it doesn't get
  repeated.** Model, quant, hardware, PP or TG,
  spec mode on both sides — the 2.51x is a
  Qwen4-MTP-decode cell, and that is the only
  sentence in which it may appear.
- **Self-measured is self-measured.** Author-run
  benchmarks, however well documented, are
  UNVERIFIED until reproduced on our hardware
  under the PP/TG protocol. Good documentation
  raises prior confidence; it is not a receipt.
- **Spec asymmetry is the tell.** When a newcomer
  beats llama.cpp by >2x on decode, check the
  drafter first — in this repo the honest rows
  (Qwen4) are spec-vs-spec and the one asymmetric
  row (Inkling DSpark) is disclosed in the text.
  Assume the next engine's isn't.
- **Breadth is a feature.** An engine with four
  hand-built backends does not replace the engine
  that runs everything, even where it's faster.
- **Four days old means four days old.** v0.1.0,
  one author, no track record: trial behind the
  benchmark gate, never a production swap, and
  never a hardware purchase justification.

## Walls / unverified

- Nothing installed, built, or run by Ronin — all
  performance statements are repo-grade (the
  author's own bench files) until a Studio Ultra
  sweep receipts real numbers.
- No third-party reproduction of any loopy number
  existed at vetting; secondary coverage is
  actively unreliable (wrong-repo receipts in at
  least one aggregator).
- llama.cpp build flags are not recorded in the
  bench JSONs (commits are: `a105b19`, `aa16847`,
  `e339c7d`) — an unflagged baseline is a known
  soft spot in every ratio quoted.
- Generations in the headline benches cap at 128
  tokens; long-decode thermal/sustained behavior
  and long-context TG on CUDA are unmeasured in
  the repo. (Metal long-context data exists via
  `--kv-offload` on the Mac mini.)
- The Qwen4 MTP acceptance advantage may be
  model-specific (a built-in nextn head with a
  97.4% accept rate on long-context is the best
  cell in the file); expect regression toward the
  plain-TG ratio on other models/prompts.
- DGX Spark support is unproven in both directions
  — no aarch64 Linux binary, GB10 arch not in the
  default build list, zero Spark results.

## Registration

Ronin library: `~/workspace/custom-skills/loopy-rust-inference/`
(indexed in `~/workspace/custom-skills/INDEX.md` as #62).
CRM methods registration queued — see
`~/workspace/custom-skills/REGISTRATION-QUEUE.md`; this file
is the distilled source of truth until the CRM entry lands
and points back here.
