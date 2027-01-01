# RD-Agent(Q) — Microsoft's Autonomous Quant Research Loop (Factor–Model Co-Optimization on Qlib)

Distilled from @keeran.ai (Keeran Jagadesan, verified, 20,087 followers) reel DhgLRDGAqXS (posted 2026-12-28, permalink verified against the shortcode before anything was read; full stored transcript and on-screen text read). The reel is a 22-second explainer for Microsoft's RD-Agent — specifically RD-Agent(Q), the quantitative-finance scenario of microsoft/RD-Agent — ending in a comment-keyword funnel ("comment MICROSOFT, I'll send you the setup prompt"). The repo is public and free; the funnel sells nothing but the creator's engagement, and no setup prompt from him is needed or used — everything below is graded against the repo and the paper (R&D-Agent-Quant, arXiv:2505.15155, NeurIPS 2025), not the reel.

## What it actually is

RD-Agent is a general R&D automation framework (Research agent proposes, Development agent implements as code, the run's measured feedback drives the next proposal). RD-Agent(Q) points that loop at quant research on top of Microsoft's Qlib platform: it proposes trading **factors** and **models**, writes the Python for them, backtests them in Qlib against historical market data, analyses what failed, and iterates — factor and model branches alternating under a scheduler. It is a **research** agent. It does not place trades, hold keys, or run a live book; its output is factors and models with backtest scores.

## Claim grades

- "Microsoft just open sourced their AI trading bot": **partly true, mislabeled**. microsoft/RD-Agent is public under the MIT License (repo record) — verified. But it is not a trading bot: it is an autonomous quant *research* loop whose deliverable is backtested factors/models. Calling it a bot that trades is false as stated; nothing in the repo executes live trades.
- "They ran it for 12 hours and it stayed under $10 in token costs": **verified as the authors' reported result**. The R&D-Agent-Quant paper runs its comparisons under a 12-hour budget and reports total LLM API cost under $10 per run (Appendix D.5). These are the authors' own numbers on their own benchmark, not independently reproduced here.
- On-screen average token costs "$8.11 (o3-mini) / $7.28 (GPT-4o)": **partly true**. Consistent in magnitude and pairing with the paper's under-$10 claim and its GPT-4o / o3-mini configurations; the exact averages are the demo/paper figures as displayed, not re-derived at intake.
- "It comes up with its own trading ideas, writes the code, tests them against historical stock data, then looks at what went wrong and improves the strategy": **verified** as the architecture — that is the paper's five-module loop (Specification, Synthesis, Implementation, Validation via Qlib backtest, Analysis) and the repo's `rdagent fin_quant` scenario.
- Backtest shown on screen ("Jan 2017 – Jul 2020, 10-day lookback, simulated account start = 100, −23.0% dip"): **partly true**. The paper's headline test window is CSI 300, January 2017 to August 2020 (training 2008–2014, validation 2015–2016) — the reel's dates are the demo chart's, close to but not exactly the paper window, and the −23% dip is a demo-chart feature, not the paper's headline max drawdown (paper Table 1: MDD −7.42% for the joint o3-mini configuration). Do not quote the demo chart as the paper result.
- Caption: "In one demo it looked at 10 days of price swings, got mixed results and tried 30 days instead": **unverified vendor/demo anecdote** — plausible as one loop iteration changing a factor's lookback window (that is exactly what the loop does), but no matching run is identified in the paper. It illustrates the mechanism; it is not evidence.
- "16.0k stars on GitHub": **verified** — ~15.9k at the repo's last crawl before intake, 16,051 recorded 2026-12-29.
- The claim the reel *doesn't* make, from the repo/paper headline: "~2× the annualized return of benchmark factor libraries with over 70% fewer factors": **authors' claim, partly true with a contamination caveat**. Paper Table 1: R&D-Agent(Q) o3-mini ARR 14.21% vs Alpha 158's 5.70% on CSI 300 — the 2× is real in that table. But GPT-4o and o3-mini both have an October 2023 training cutoff, *after* the 2017–2020 test window, so factor knowledge from that era can be in the models; the paper's own later-window extension (2024–2025, o4-mini) is the cleaner evidence and is smaller. Backtest ARR is not live-trading performance, and the reel's own caveat ("historical performance doesn't guarantee that you'll make money") is **verified** as stated and is the load-bearing sentence in the piece.
- Funnel flag: comment "MICROSOFT" for the setup prompt — an engagement funnel for a free MIT repo anyone can clone directly. Flagged; not used.

## Stack-first verdict

Ronin already owns the general shape and most of the trading lane:

- **The loop itself is Kingmaker doctrine** — attempt vs a quality metric, uncover the gap, rewrite, conduct again — and RD-Agent's general scenarios (Kaggle / MLE-bench, paper-to-code) are that loop in another house. Not new, not re-filed.
- **The trading lane exists**: Kronos is Ronin's trading engine, Copy Trader is paper-only (Alpaca paper + live both "Not set up" at the Dec 25 check; keep-or-kill is Robbie's call), Nautilus Trader was already graded as the backtest/research spine candidate (same code path backtest and live, LGPL-3.0, no Alpaca adapter), and OpenAlice sits study-only under AGPL. Vibe-Trading was already routed through the belt for infrastructure and backtesting only, with the strategy/session redline never outsourced.
- **What was genuinely unfiled**: an autonomous *factor/model invention* loop — a research agent that proposes its own factors, codes them, and co-optimizes factor and model branches against a backtest under a bandit/LLM scheduler, at a stated per-run token budget. Kronos and Nautilus execute and evaluate known strategies; neither invents the factor set. That invention loop, plus its proof discipline, is the absorb.

## Absorbed method

1. **Two roles, never one.** A Research role proposes one hypothesis at a time (a factor or a model change, stated before code exists); a Development role implements only that hypothesis as runnable code. A proposal with no stated expectation is not run.
2. **Factor and model branches alternate.** Optimizing factors on a frozen model, then the model on the frozen factor set, beats joint thrash; a scheduler (the paper's bandit scheduler beat LLM and random schedulers on its o3-mini runs) picks which branch and which past result to build on.
3. **The backtest is the judge, and it is a backtest.** Every loop's output is a score against a fixed window with fixed costs, recorded beside the code that produced it. No score, no iteration credit.
4. **Budget is a spec, not a surprise.** The run carries a hard time budget (the paper used 12 hours) and a hard token budget (the paper's runs landed under $10) set before it starts; the loop stops at the budget, and cost per valid loop is part of the result.
5. **Contamination gate (the paper's own weakness, made a rule here).** Any headline window that ends before the brain's training cutoff is graded *in-sample for the model* no matter how out-of-sample it is for the code. A factor set only counts as proven on a window that starts after the pinned brain's cutoff, or on live paper trading after the run.
6. **Drawdown is reported with the return.** Every result carries ARR and max drawdown together; a demo chart's dip is never substituted for the table's MDD.

## Sovereign recipe

RD-Agent is MIT, so the artifact is admissible — but its reference configuration spends cloud tokens (GPT-4o / o3-mini) on market hypotheses, which is egress of strategy research to a vendor. The Ronin route: run the `fin_quant` loop on the Linux seat under Kingmaker governance, brain pinned from the Brain Library through an OpenAI-compatible local endpoint where the seat can drive it, Qlib data supplied locally, and the output landing in the Kronos / Copy Trader **paper** lane only. Governance rails that do not move: paper-first, the session redline is Robbie's and is never renegotiated mid-drawdown, no live order ever originates from this loop (Muse's desk never submits trades), and any move from paper to live is Robbie's tap. First proof that would count: one `fin_quant` run on the VM seat, brain pinned locally, full loop log and cost reported, winners re-scored on a post-cutoff window before anyone calls them factors.

## Walls

- **Linux only** — the repo states RD-Agent currently supports Linux only; the Mac seat is out, the VM/Studio Linux seats are the route.
- **Data supply is yours** — Qlib needs market data in its format; the loop does not come with a live data feed, and a factor is only as honest as the data and cost model under it.
- **Backtest ≠ book** — 2× ARR is a CSI 300 backtest from the system's own authors. Overfitting to the evaluation split is the standing failure mode of every factor miner, this one included; the contamination gate above is the mitigation, not a cure.
- **Not a Ronin product** — trading is not one of Ronin's four products; this is an internal research capability for the Kronos/Copy Trader lane, and Copy Trader's keep-or-kill remains Robbie's call.
