---
name: local-llm-pp-tg-benchmark
description: Local-LLM hardware evaluation skillset — judge a machine (Apple silicon Ultra, DGX Spark-class node, any local inference box) on the two numbers that decide agent feel, prompt processing (PP/prefill) and token generation (TG/decode), measured across prompt lengths, distilled from @aziskig reel DgLNU2WgTQE (2026-11-25). Use before buying/upgrading local inference hardware or when a local brain feels slow — never on a vendor headline multiplier or a single short-prompt number.
---

# Local LLM PP/TG Benchmark — Distilled Skillset

Distilled 2026-12-15 from @aziskig (Alex Ziskind) reel
DgLNU2WgTQE (shortcode verified in returned permalink
`https://www.instagram.com/reel/DgLNU2WgTQE/`; posted
2026-11-25, 94 s, 1,535 likes / 23 comments / 63,899
plays at fetch). Caption names an "M6 Mac mini"; the
spoken/on-screen content benchmarks an M5 Ultra against
an M3 Ultra — that mismatch is flagged in Walls, not
smoothed over. The transferable system is the two-number
benchmark method and its prompt-length curve, not the
specific machine. Directly relevant to Ronin seats:
Studio Ultra local brains, Hermes-scale context loads,
and any DGX Spark-class purchase decision.

## Claims as presented (unverified by us)

- Two numbers decide local-LLM feel: prompt processing
  (PP, prefill of the input) and token generation (TG,
  decode of the output).
- Big-model test (named in-reel as a 284B-parameter
  DeepSeek V4 Flash, MLX 4-bit per the stored summary):
  TG 37 tok/s on M3 Ultra → 53 tok/s on M5 Ultra
  (~1.5x); PP on a 2,048-token prompt 483 → 1,485 tok/s
  (~3x).
- TG is memory-bandwidth bound, so its gain tracks the
  bandwidth step between generations (~1.5x here), not
  compute headlines.
- PP gain scales with prompt length: ~1.6x on a short
  (~350-token) prompt, ~3.4x around 1,700 tokens, ~4.0x
  at ~4,500 tokens. The vendor "4x" claim needs the long
  prompt to be true.
- Workload verdict: mostly chatting → barely feel it;
  feeding files / coding agents with long context → feel
  it immediately. Price acknowledged only as a "big
  credit card bill" — no figure, no RAM config stated
  in the reel (commenters guess ~256 GB and argue
  $24k-class pricing vs multi-Spark clusters; all
  commenter numbers are unverified).

## The distilled sequence

1. **Split the two numbers** — never report one
   "tokens/sec". PP and TG are different bottlenecks
   (compute/parallel prefill vs bandwidth-bound decode)
   and upgrade at different rates.
2. **Anchor TG to bandwidth** — predict decode gain
   from the memory-bandwidth ratio between machines;
   if measured TG beats that ratio, suspect quant,
   cache, or measurement error before celebrating.
3. **Sweep prompt length** — PP at short (~350),
   working (~2k), and agent-scale (4.5k+) prompts
   minimum; the speedup curve, not a point, is the
   result. Vendor multipliers are quoted at the long
   end of the curve.
4. **Test big and dense** — one largest-model-that-fits
   run (capacity + TG under real weight) and one dense
   mid-size run (PP curve clean of MoE sparsity
   effects).
5. **Verdict by workload, not by multiplier** — map
   numbers to the actual seat: chat, file-feeding,
   coding agent with harness prefill (commenter note:
   harnesses prefill 10k+ tokens cold; KV-cache reuse
   changes the felt number again).

## Components (each independently callable)

- `pp-tg-split` — measure and report PP and TG
  separately for a model/machine pair, with model,
  quant, runtime (MLX/llama.cpp/etc.), and context
  stated; a blended tok/s number is rejected.
- `prompt-length-sweep` — PP across at least three
  prompt lengths spanning chat to agent-harness scale,
  cold and KV-cache-warm, producing the speedup curve
  against the incumbent machine.
- `bandwidth-anchor` — expected TG from bandwidth
  ratio vs measured TG; flags anomalous results for
  re-measurement.
- `workload-verdict` — translate PP/TG curves into
  felt latency for named workloads (chat turn, file
  ingest, coding-agent cold start, long-context
  session) and a buy / skip / wait call with price
  per felt second saved.
- `cluster-compare` — same PP/TG protocol run against
  the alternative shape (e.g. multi-node Spark-class
  cluster vs one Ultra): aggregate bandwidth and
  capacity vs interconnect/prefill penalties, measured,
  never spec-sheeted.

## Rules

- **No headline multipliers.** "4x faster" without the
  prompt length it was measured at is marketing. Every
  multiplier carries its prompt length, model, quant,
  and runtime.
- **Same everything.** Comparisons hold model, quant,
  runtime version, and prompt set fixed; only the
  machine changes. RAM config of both machines is
  stated (the reel omits it — don't repeat that).
- **Sovereign bench.** Models and prompts are local;
  benchmark prompts are synthetic or already-cleared
  text, never client data or character assets. Any
  internet leg (model download, price check) goes
  through the Scripture Armor handshake against the
  accepted-handoffs allowlist, with a local receipt;
  the bench itself runs offline.
- **Money-route verification.** Before recommending a
  purchase, verify price, availability, and config
  against the actual order page/account state — reel
  and commenter prices are not quotes. State plainly
  when a route is unverified before Robbie spends.
- **Felt-latency accounting.** Report seconds saved on
  Robbie's real workloads (e.g. a 46k-token context
  load) alongside tok/s; tok/s alone doesn't decide.

## Proof

- Bench receipt: machine + RAM, model + quant +
  runtime version, PP at each swept length (cold/warm),
  TG sustained (not burst), ambient/thermal note for
  long runs.
- Curve, not point: speedup vs prompt length plotted
  or tabled against the incumbent seat.
- Re-run on the incumbent machine the same day with the
  same harness — cross-day, cross-version comparisons
  are fixture-grade.

## Walls / unverified

- Caption says "M6 Mac mini"; speech and on-screen text
  say M5 Ultra vs M3 Ultra, and commenters dispute
  mini-vs-Studio framing and RAM (256 GB vs 512 GB).
  Which exact machines/configs were benched is not
  established by the reel. Treat all numbers as
  one reviewer's unverified claims until reproduced.
- Model identities (284B DeepSeek V4 Flash; a 27B dense
  Qwen in the stored summary) and MLX 4-bit detail come
  from the reel/summary, not from Ronin verification;
  no prompts, seeds, repetitions, or variance shown.
- No price, availability, power, or thermal data in
  the reel; commenter price/cluster claims ($24k,
  4x Spark comparisons, "PP 2x the M5U") are
  anecdotes, not measurements.
- Nothing benched by Ronin yet under this protocol.
  First use: PP/TG sweep on the Studio Ultra seat
  against its actual Hermes/Kingmaker context loads,
  before any Spark-class purchase is judged.
- Overlap check: no existing library skill covers
  local-LLM hardware benchmarking (happy-wan's
  blind-arena is model-quality/cost-per-take;
  local_tool_vetting is claim/license vetting). This
  skill is the hardware-feel lane both can call.

## Registration

Ronin library: `~/workspace/custom-skills/local-llm-pp-tg-benchmark/`
(indexed in `~/workspace/custom-skills/INDEX.md`).
CRM methods registration queued — see
`~/workspace/custom-skills/REGISTRATION-QUEUE.md`; this file
is the distilled source of truth until the CRM entry lands
and points back here.
