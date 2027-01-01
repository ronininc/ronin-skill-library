# Future AGI — Trace → Eval → Simulate → Improve Loop for Agents

Distilled from @githubprojects (Github Projects, 360,238 followers) reel DhgHdFbBtqB (posted 2026-12-28 10:11:46, permalink verified against the shortcode before anything was read; 30,130 plays / 406 likes / 0 comments at intake). The reel itself demonstrates nothing: it is a static screen view of the Future AGI GitHub README over licensed music ("Programmer" by Andrius Klimka), no speech, no demo, no run shown. Every claim in it is a README claim, graded below against the repo itself (future-agi/future-agi, main @ 633abc4a, read 2027-01-01). Caption carries the funnel link `osp.fyi/future-agi`; the posting account is a GitHub-showcase aggregator whose bio solicits promotions via Ko-Fi — a promotional showcase post, not Future AGI's own account and not a paid-promotion disclosure.

## What it actually is (from the repo README and LICENSE files, not the reel)

An open-source, self-hostable platform that wraps a loop around any agent:

1. **Trace** — every LLM call, tool call and agent step, with inputs, outputs, tokens, cost and latency, as a step graph. Built on OpenTelemetry; ready-made instrumentation for 50+ frameworks; zero-code Python auto-tracing (`fi-instrument` / traceAI).
2. **Evaluate** — each run scored and explained: agent-as-judge (walks the whole trace tree, can check facts against web / knowledge bases / MCP tools while judging), LLM-as-judge, or deterministic code evals in a sandbox. Live-traffic scoring, datasets, experiments, annotations, evals in CI.
3. **Simulate** — realistic users (personas, text and voice) against the agent in a test world built around it: a test copy of everything its tools touch (mailbox, Slack, calendar, Postgres/MySQL/ClickHouse/MongoDB/Redis/Qdrant/RabbitMQ/NATS/MinIO), seeded per scenario, never live data. Every call graded goal-by-goal against the world state, not the transcript — an agent that says "booking cancelled" while the booking is still active fails. Production sessions can be turned into scenarios. README scale: up to 1,000 scenarios per build, up to 20 repeats per scenario.
4. **Improve** — Epoch: starts from a failing run, searches for a version of the agent (instructions, tools, settings or code — owner sets what may change and the cost/latency limits) that fixes the failures without breaking the passes, and **proves the result on cases it never saw while searching**. Owner reads the diff and decides whether to ship. Plus prompt optimization (GEPA, ProTeGi, PromptWizard, Bayesian, meta-prompting, random search), every trial compared as a diff.
5. **Protect** — an OpenAI-compatible gateway (Go) with routing/fallbacks, guardrail scanners (PII, prompt injection, leaked secrets, unsafe tool use), caching, per-app keys/budgets, shadow experiments, MCP and A2A traffic through the same gateway. New runs are traced and the loop restarts.

Self-host shapes: Standalone (one app container + Postgres + ClickHouse, 2 vCPUs / 4 GB, ~800 MB image pull, 10–20 min first boot), Distributed, or Kubernetes. No supported migration from Standalone data to Distributed/Helm later — choose before adding data.

## Claim grades (reel / README vs record)

| Claim | Grade |
|---|---|
| "The infrastructure for self-improving AI agents" — turns traces, evaluations and simulations into improvements | **Partly true** — the Trace/Evaluate/Simulate plumbing and the prompt-optimization half of Improve are in the Apache-2.0 core; the headline Improve engine, **Epoch, is enterprise-gated** on a self-hosted install (see license verdict). "Self-improving" also overstates the shipped posture: Epoch produces a diff and the owner decides whether to ship — improvement is proposed and proven, not auto-applied. That is the correct posture, and it is not the headline's implication. |
| Open source and self-hostable | **Partly true** — core is Apache-2.0 (LICENSE file verified) and self-hosting is documented and real; directories named `ee/` are under the Future AGI Enterprise License (LICENSE-EE in repo), and on self-host Error Feed, Insights, Instant eval, the Turing and Protect models and Epoch need an Enterprise license key, and Falcon AI needs an Enterprise plan. |
| 130+ built-in evals (hallucination, groundedness, tool use, task completion, PII, toxicity, tone, JSON validity…) | **Verified as the repo's stated catalog** — the number and categories are the README's own; the count was not independently audited eval by eval in this intake. |
| Simulation scale: up to 1,000 scenarios per build, parallel worlds, up to 20 repeats per scenario | **Unverified vendor claim** — README-stated limits, not reproduced; no run of any kind was performed in this intake. |
| Tracing for 50+ frameworks on OpenTelemetry, zero-code Python auto-tracing | **Verified in substance** — README integration table names the frameworks/packages (LangChain/LangGraph, OpenAI, Anthropic, LlamaIndex, CrewAI, AutoGen, DSPy, PydanticAI, Google ADK, Vercel AI SDK, Mastra, voice stacks) and the `fi-instrument` flow is documented step by step; not executed here. |
| Repo weight: ~8,591 stars, 846 forks, 88 releases, created 2026-04-23 | **Verified** at vetting (2027-01-01 crawl of the repo page). A large, actively shipped project — not a weekend demo. |
| The reel shows the product working | **False as stated if read that way** — the reel is a static README page on screen. It shows the claim, not the capability. All grades above rest on the repo, not the reel. |
| Caption link `osp.fyi/future-agi` + showcase-account promotion | **Ad / funnel flag** — aggregator account ("We're sharing/showcasing best of @github projects/repos… Promotions: Check Ko-Fi link"), short-link funnel in the caption. Treat every number as a vendor claim until reproduced — which is how they are graded above. |

## Name collision — read before wiring anything

Future AGI's typed eval judge is also called **Jev** — in their repo it is **TypeSafe's decision model** (typed pass/fail, category or rubric verdicts with probabilities, run through your own TypeSafe or OpenRouter key). It is **not** Ronin's JEV (the scribe) and **not** Open Jev (Armor's scanner brain). Same name, unrelated artifacts, three different stacks. Any Ronin surface that imports, pins or cites a "Jev" must say which one, in writing, at the pin.

## License verdict

- **Core: Apache-2.0 — clean.** Taken from the LICENSE file in the repo, not the badge. Commercial use, modification and redistribution of the core are permitted.
- **`ee/` directories: Future AGI Enterprise License** (LICENSE-EE in repo) — not Apache, not absorbable as open source. The gated set on a self-hosted install: Error Feed, Insights, Instant eval, Turing models, Protect models, Epoch (license key), Falcon AI (Enterprise plan).
- **SDK satellites are separately licensed** under the org's own terms (traceAI, ai-evaluation, agent-opt, simulate-sdk, agentcc, futureagi-sdk) — vet each repo's LICENSE before a pin; the org profile describes them as Apache/MIT, which is a claim to check per repo, not a blanket grant.
- **Judge/model keys stay the user's:** evals run on your own OpenAI/Anthropic/Bedrock/Vertex/Azure/TypeSafe/OpenRouter keys, or Future AGI's managed models — a key and egress decision, not a license term.

## Egress map

- **Cloud default is the trap:** the SDK's default endpoint is `https://api.futureagi.com` (Future AGI Cloud). Self-hosting only keeps data home if `FI_BASE_URL` / `FI_TRACES_URL` are pointed at the local install — traces carry full inputs and outputs, so a mis-pointed SDK ships your agent's whole working record to the vendor cloud.
- **Self-host telemetry is ON by default:** one registration including the **email addresses and domains of the install's owner, admin and staff accounts**, then scheduled usage counts. The README states no traces, prompts, completions, datasets or API keys are ever in it. Opt out with `./bin/install --no-telemetry` or `FUTURE_AGI_TELEMETRY_DISABLED=true` — an opted-out install **still sends one registration without email addresses**; sending nothing requires blocking `api.futureagi.com`. Any Ronin install is `--no-telemetry` plus the block, or it does not run.
- **Judge egress:** agent-as-judge / LLM-as-judge send the trace (or its compaction) to whichever model endpoint the eval is configured with; with web-search fact-checking on, claims also leave to the search provider. On local brains this leg stays home; on cloud keys it is per-eval egress of production content.
- **Gateway leg:** routing production traffic through the gateway puts the gateway on the data path by design — self-hosted it stays on the owner's machine; the Cloud gateway does not.

## What Ronin already has vs the gap

- **HAVE — the loop doctrine, verbatim.** Kingmaker's stated loop is attempt vs quality metric → uncover the gap → rewrite the method → conduct again, with the loop writing/updating method files as its final step. Future AGI is that doctrine productized as a platform around an arbitrary agent.
- **HAVE — the harness-improvement reference implementation.** `recursive-agent-harnessing` (Harness²) already files contrastive Propose–Probe–Compose harness edits with an experience log, on Apache-2.0.
- **HAVE — the co-optimization loop in one domain.** `rd-agent-quant-research` files hypothesis → code → backtest → improve with a contamination gate (results only count on windows after the brain's cutoff, or live paper).
- **HAVE — evals as a scanner profile.** `garak-llm-vulnerability-scanner` files a scoped vulnerability profile beside every Brain Library pin — evals for brains, at pin time.
- **HAVE — the twin habit.** Armor already builds a digital twin of a target and finds all findings in one run inside the twin. Future AGI's Simulate is the same move aimed at Ronin's own agents instead of a target.
- **GAP (real): the production-side plumbing.** Nothing filed gives Kingmaker (a) a persistent trace store of its own real runs (every call, tool call and step, with cost/latency), (b) a standing eval library run against live traces and in CI, (c) a simulation test world — seeded test copies of the tools an agent touches, graded against world state rather than transcript plausibility, with production failures converted into regression scenarios, or (d) the held-out proof gate for agent changes: a fix must pass cases it never saw while being searched before it ships, with the diff as the ship artifact. That four-part plumbing — not the doctrine — is what this intake absorbs.
- **NOT A GAP:** the gateway/router shape (Kingmaker already routes and pins brains per task), and prompt-optimization algorithms as a named product (GEPA et al. are techniques inside step 4 of the sovereign recipe, not a missing platform).

## Sovereign recipe

1. **Trace Kingmaker's own runs, locally, on open interfaces.** OpenTelemetry spans for every brain call, tool call and agent step — inputs, outputs, tokens, cost, latency, step graph — stored on the owner's machine (Postgres/ClickHouse shape is proven by the source; any local store with the same fields serves). No trace leaves the device; this is the record every later step reads.
2. **Grade live traces with a standing eval library.** Three tiers, cheapest first: code evals (deterministic, sandboxed — JSON validity, format, business rules), local-brain LLM-as-judge on a pinned Brain Library brain, and agent-as-judge only where the check genuinely needs investigation. Ronin's existing garak profile rides as one eval family at pin time. Evals also run in CI on every method/skill change.
3. **Build the test world before trusting a fix.** For each Ronin agent surface, a seeded test copy of what its tools touch (CRM test tenant, mailbox fixture, calendar fixture, filesystem sandbox) so a simulated run really changes state and grading reads the state, not the agent's narration. Every production failure becomes a scenario in the regression set — the case that went wrong last week runs on every change from then on.
4. **Improve by diff, prove on held-out cases.** The Epoch pattern, run clean-room: a search (over instructions, method files, tool settings — owner sets the editable set and the cost limit) proposes a change that fixes the failing scenarios without breaking the passing ones; the change ships only if it also passes held-out cases excluded from the search, and only as a readable diff the owner approves. Prompt-optimization algorithms (GEPA, ProTeGi, PromptWizard, Bayesian search) are admissible techniques inside this step. This is Harness²'s loop with Future AGI's held-out gate bolted on — the gate is the part Harness²'s contrastive loop lacks.
5. **Protect at the gateway the stack already has.** Guardrail scanners (PII, prompt injection, leaked secrets, unsafe tool use) as checks on the Kingmaker routing path, per-app keys and budgets where a surface is exposed — absorbed as a checklist for the existing router, not as a second gateway product.
6. **If the artifact itself is ever run:** self-host Standalone only, `--no-telemetry` at install plus `api.futureagi.com` blocked at the boundary, SDK endpoints verified pointing at the local install before the first trace, judge evals pinned to local brains, and the `ee/` set treated as absent (Epoch/Instant eval/Error Feed/Insights/Falcon are not the open-source product). Standalone chosen knowing its data cannot migrate to Distributed later.

## Refused

- **Future AGI Cloud as the trace home.** Production traces are the agent's whole working record; the default cloud endpoint is refused for Ronin runs regardless of the free tier.
- **Default telemetry.** An install that registers admin email addresses by default, and still phones a registration home after opt-out, runs blocked or not at all.
- **The enterprise-gated "self-improving" headline as an open-source claim.** Epoch is the piece the headline sells; on self-host it is a license key. Ronin copy never repeats "open-source self-improving platform" without the split attached.
- **The Jev name, unqualified.** No Ronin pin, doc or UI may say "Jev" for TypeSafe's judge without the qualifier — the collision with JEV / Open Jev is a wiring accident waiting to happen.
- **The reel as evidence.** A static README screenshot is a pointer to a repo, never proof of a capability; nothing from this intake is graded on the reel.

## Walls

- Nothing in this intake was run: no install, no trace, no eval, no simulation was executed. The grades rest on the repo README, its LICENSE / LICENSE-EE files and the repo page — platform behavior, eval quality and simulation fidelity are unproven until a local seat runs them.
- The simulation test world is the expensive part to build honestly: seeded tool-twins per surface is real engineering per agent, not an install step.
- Agent-as-judge quality is bounded by the judge brain; on small local brains the judge tier must be validated against human-labelled traces before its verdicts gate anything.
- Standalone → Distributed migration does not exist in the source; a Ronin install that outgrows Standalone is a re-install and data decision, made knowingly.

## Available connectors

- [Instagram](/opt/hatch/connectors/instagram/CONNECTOR.md) for reading the source reel and checking the returned permalink against the requested shortcode.
- The primary source: github.com/future-agi/future-agi (README, LICENSE, LICENSE-EE, INSTALLATION.md — read the license files themselves, and the "Open source and your data" / Telemetry sections before any install).

## Alternatives for better results

- Where a real verifier exists (tests, compilers, executed proof), verifier-guided improvement beats judge-graded improvement — use evals for the open-world residue, not as a substitute for proof.
- Start with steps 1–2 (trace store + code evals on live traces) before building any simulation world: most production failures are visible in traces long before they need a twin to reproduce.
