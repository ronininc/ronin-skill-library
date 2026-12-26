# Recursive Agent Harnessing — Harness² (Google Research)

Distilled from @justinmendez.ai (Justin Mendez) reel DhQlB5uoT57 (2026-12-22), a 44-second explainer on **Harness²** — Google Cloud AI Research + Northwestern's open-source framework (arXiv:2610.14224, github.com/google-research/harness2, **Apache-2.0**) that improves an agent's *harness* — system prompt, guardrails, memory, tool guidance, subagents, skills, scripts, plugins — recursively, while the model's weights stay frozen. The reel's numbers are real and trace exactly to the paper's Table 1; its headline ("GLM-5 beat Gemini") is true only against Gemini's *base* harness, and the framework as shipped runs its improvement loop on **cloud frontier models at 10M+ tokens per task** — both graded below. This is the published reference implementation of the loop Kingmaker's doctrine already names (attempt → metric → uncover the gap → rewrite the method → conduct again); the pattern is the absorbable asset, the cloud-inference bonfire is not. Companions: `sharp-builder-agent-ops` (agent-ops discipline), `local-open-harness` (which open harness executes), `local-llm-pp-tg-benchmark` (honest measurement).

## What it actually is (from the paper and repo, not the reel)

- **Two connected levels of recursion, weights fixed throughout.** Nothing trains, fine-tunes, or generates training data — "self-improving" here means *file edits to the harness*, every one a reviewable diff.
  - **Task-level recursion** refines the execution harness for the task in front of the agent through a contrastive **Propose–Probe–Compose** step: propose candidate edits, probe them by running the task, compose the winners — a behavioral-contrast signal standing in for the ground-truth verifier an open world doesn't provide.
  - **Harnessing-level recursion** distills each task's refinement experience into a second, persistent *improvement harness*: a library of adopted harnesses plus `EXPERIENCE.md` entries, so later tasks start from what earlier tasks taught. Retrospective tests in the paper show this memory is worth real points (WorkBuddy-Bench 77.5 → 79.4 when later experience is replayed onto earlier tasks).
- **The harness is eight editable files:** system prompt, guardrails, memory, tool guidance, subagents, skills, scripts, and a middleware plugin that hooks every tool call and *enforces* behavior rather than instructing it. File-level decomposition means every improvement is a diff compatible with the OpenCode and Codex executors it supports.
- **Recursion budget scales:** parallel or sequential recursion at k=5 adds a further ~2.9–3.9 points on WorkBuddy-Bench over a single step — at a price (below).
- **The default editor is someone else's cloud model.** In the paper's main configuration the harness *editor and selector* is Anthropic's **Claude Opus 4.8** running under OpenCode; the frozen executors are Gemini 3.5 Flash and GLM-5. A Google framework, edited by a rival's frontier model, spending cloud inference to improve harnesses for cloud models.
- **Requirements:** Linux, Python 3.12, uv; model-backed benchmarks need Node.js 20+, the Google Cloud CLI (Vertex AI for Gemini), Docker for WorkBuddy-Bench. Repo carries Google's standard disclaimer: *not an officially supported Google product.*

## The numbers (paper Table 1, WorkBuddy-Bench, OpenCode executor, macro-average of code/web/office)

| Model | Base harness | Harness² (k=1) | 5× recursion (k=5) | Total gain |
|---|---|---|---|---|
| GLM-5 | 64.2 | 75.7 | 79.6 | **+15.4 pts** |
| Gemini 3.5 Flash | 72.4 | 77.5 | 80.8 | **+8.4 pts** |

The reel's on-screen chart reproduces these figures exactly. The paper's own framing of the headline: one Harness² step "lifts GLM-5 to 75.7 … surpassing the corresponding base Gemini scores of 72.4" — i.e., **an improved harness on the weaker executor beats the stronger model on its stock harness; it does not beat the stronger model given the same harness** (Gemini + Harness² = 77.5 / 80.8, ahead at every budget). Weaker executors gain more everywhere (GLM-5 +11.8 pts on LAB's partial pass rate vs Gemini's +2.0) — harness quality is worth most where the model is weakest. Cross-model transfer is real: a harness refined for Gemini moved to GLM-5 coding tasks gained +17.3 points. Gains also held on JobBench (+4.5 best case) and against three baselines (Meta-Harness, ReasoningBank, Harness Scaling) in nearly every configuration.

## Claim grades (reel vs record)

| Reel claim | Grade |
|---|---|
| Google Research dropped a GitHub repo called "Harness Squared," a recursive harness improvement repository | **Verified** — google-research/harness2, created 2026-10-06, Apache-2.0, paper arXiv:2610.14224 (Oct 2026). Fine print: lead author is a Northwestern PhD student who did the work interning at Google Cloud AI Research; repo is "not an officially supported Google product." |
| It works at both the task level and the agent level | **Verified** — task-level recursion (Propose–Probe–Compose per task) + harnessing-level recursion (the persistent improvement harness, adopted-harness library, EXPERIENCE.md). The reel's "agent level" is a fair gloss of the second loop. |
| GLM-5 scored better than Gemini when able to build its own harness (caption: "GLM5 scored better than Gemini did") | **Partly true — the comparison is rigged by omission** — GLM-5 + Harness² (75.7) beats **base-harness** Gemini (72.4), which is the paper's own stated result. Gemini + Harness² scores 77.5, and 80.8 at k=5 vs GLM-5's 79.6 — head-to-head at equal harnessing, Gemini still wins. The reel never states the qualifier. |
| On-screen chart: GLM-5 64.2 → 75.7 → 79.6 (+15.4); Gemini 72.4 → 77.5 → 80.8 (+8.4) | **Verified** — matches paper Table 1 (WorkBuddy-Bench, OpenCode executor) to the decimal, including the 5× recursion column. |
| "Small model beats Gemini by writing its own harness" (on-screen headline) | **Partly true, glossed** — GLM-5 is the *weaker executor in this test*, not a small model; and it beats base Gemini only (see above). |
| It doesn't stop at writing a skill file or sub-agent — it benchmarks, tests, and keeps iterating on the skill, sub-agent, and rules "until it gets done to the highest quality standard it can achieve" | **Verified as mechanism, overstated as guarantee** — the Propose–Probe–Compose loop plus k-budget recursion is exactly that iteration, and the harness's eight editable components include skills, subagents, and guardrails. But the paper is explicit that contrastive refinement "does not guarantee correctness or transfer": no ground-truth verifier exists in the loop, and gains are bounded by the recursion budget you pay for. |
| "You shouldn't even write your own harness — Google showed us" | **Opinion, and stronger than the source** — the paper shows automated harness *improvement* beats static harnesses on three benchmarks; it does not show hand-design is obsolete (someone still designs the initial harness, the eight-component decomposition, and the improvement harness itself). |
| Big providers are "throwing as much inference as they can at these to hopefully find a golden ticket" | **Partly true** — the inference appetite is documented in the paper itself: full online Harness² at k=5 exceeds **10M tokens per task** on WorkBuddy-Bench and **100M tokens per task** on JobBench. "Golden ticket" is the creator's characterization; the paper frames the same spend as a measured compute–performance trade-off that stays Pareto-superior to offline search. |
| "I'll drop a link in the comments below" | **Funnel, mild** — comment-link distribution, no comment-keyword bait, no follow-gated sequel. The artifact itself (repo + paper) is public and complete; nothing of substance is withheld. |

## License verdict

- **Harness² code: Apache-2.0 — clean.** Commercial use, modification, redistribution, forking into Ronin payloads: all permitted. This is the adoptable artifact.
- **No weights ship with it.** The framework is weight-agnostic orchestration; the models it was demonstrated with are separate artifacts under separate terms: Gemini 3.5 Flash is a proprietary Google cloud model (API access only, no weights), GLM-5 is Zhipu's open-weights model under its own license (not carried by this repo — read it at the source before any pin), and the default editor, Claude Opus 4.8, is Anthropic's proprietary cloud model. An Apache framework does not launder the terms of the models it drives.
- **The paper** (arXiv:2610.14224) is CC BY 4.0 per the arXiv listing — cite freely with attribution.

## Egress map

- **The framework itself is local code** (Python, runs on your Linux box), but **as configured it is a cloud-inference machine**: executor runs call Gemini via Vertex AI (Google Cloud CLI / Vertex project required) or GLM-5 endpoints, and every improvement step calls the editor model — Claude Opus 4.8 by default — over the network. Prompts, task content, and harness files leave the machine on every probe run and every edit session. That is the shipped configuration's data flow, not an accident of it.
- **The repo's own safety warning:** executor network access is **unrestricted**, and the Codex executor runs with its **sandbox disabled** — the README itself notes public benchmark rubrics may be reachable online during runs (a contamination channel the authors disclose rather than close).
- **Cost egress:** k=5 recursion burns >10M tokens/task (WorkBuddy-Bench) to >100M tokens/task (JobBench) of *paid frontier inference*. On Ronin's rails that spend profile is a design decision to refuse by default, not a default to inherit.
- **No hosted demo is involved** — the repo and paper are the whole artifact. The only funnel is the reel's comment link, refused as a source (the repo is linked from the paper and findable directly).

## Hardware / seat constraints

- **No GPU requirement of its own** — the framework is orchestration; the compute lives wherever the executor/editor models run. In the paper's configuration that means cloud APIs, so the "seat" is an API bill, not a machine.
- **Local re-implementation changes the seat math:** the loop's cost is (probe runs + editor sessions) × recursion budget. On local brains the constraint becomes the same RAM/VRAM + PP/TG discipline as any local serving job — budget k explicitly per task class, and never let an improvement loop spend more inference than the task it improves is worth.
- **Benchmark harness dependencies are real** if reproducing the paper: Docker (WorkBuddy-Bench), Pandoc/Poppler (LAB), Node 20+ — reproduction is a Linux workstation job, not a phone/laptop job.

## What Ronin already has vs the gap

- **HAVE — the doctrine, verbatim.** Kingmaker's stated loop is attempt vs quality metric → uncover the gap → rewrite the method → conduct again, recursively, with every run feeding a per-user learning record toward one-shotting deliverables; the done-criterion for any Ronin feature already includes "the loop writes/updates method files with the techniques that worked." Harness² is independent, Apache-2.0, frontier-lab confirmation that this doctrine is worth double-digit benchmark points — and a published blueprint of one way to build it.
- **HAVE — the components, as files.** Ronin's harness is already file-shaped the same way: skills (the custom-skills library), system prompts, guardrails (standing orders), memory files, subagent briefs. The eight-component decomposition maps onto the existing stack almost one-to-one.
- **HAVE — local brains to edit with.** The Brain Library pins local GGUF models; an improvement loop does not inherently need a cloud editor — the paper's editor choice is a configuration, not a law of the method.
- **GAP (real, and it is the central one):** Kingmaker's acquisition/improvement engine — the automated loop itself — **is not built yet**; it is the named missing piece of the whole stack. Ronin has the doctrine, the file-shaped harness, and human-driven iteration (intakes, receipts, method updates by hand). What does not exist is the machine loop: contrastive probe runs against a task, composed harness edits, an adopted-harness library, and an experience log that compounds across tasks. Harness²'s paper is the closest published spec for that engine, including its honest failure modes (no correctness guarantee, budget-bounded gains).
- **NOT A GAP:** the benchmark suite (WorkBuddy-Bench/JobBench/LAB are their harness's test tracks, not Ronin's), and the cloud editor configuration — a dependency to refuse, not a capability to envy.

## Sovereign recipe

1. **Absorb the two-level loop as the Kingmaker engine spec.** Task-level: for a live task, Propose–Probe–Compose harness edits (prompt, skill, guardrail, tool-guidance diffs) selected by behavioral contrast between probe runs — no ground-truth verifier required, which matches Ronin's real work. Harnessing-level: persist what worked into an adopted-harness library + an experience log (the EXPERIENCE.md pattern), so improvement compounds across tasks instead of evaporating per run.
2. **Keep every edit a file diff under governance.** The eight-component decomposition is the discipline: harness changes land as reviewable diffs to named files (skills, prompts, guardrails), never as opaque state. An improvement the owner can't read is an improvement the owner doesn't ship — the loop proposes, the receipt shows the diff, standing approval rules decide what auto-adopts.
3. **Run the editor on local brains, with a hard budget.** Replace the cloud editor/executor pairing with Brain Library pins; set k per task class from measured value (the paper's own curve: most of the gain is in step one — +11.5 of GLM-5's +15.4 total — and k=5 costs >10M tokens/task). Default k=1; recursion is a purchased upgrade per task, never the ambient setting.
4. **Refuse the shipped posture:** unrestricted executor network access and a sandbox-disabled executor are disqualifying as-is — any Ronin build of this loop runs executors inside the existing sandbox/egress rules, and probe runs never reach out to fetch the rubric they're being graded against.
5. **Refuse the headline, keep the lesson.** "Weaker model + better harness beats stronger model + stock harness" is verified and is a Kingmaker sales-grade truth; "GLM-5 beat Gemini" without the base-harness qualifier is the kind of claim Ronin copy never makes. Harness quality is the product — say it with the qualifier attached.
6. **Grade transfer claims locally before relying on them.** The +17.3 cross-model harness transfer and the experience-replay gains are the two results most valuable to Ronin (one harness library serving many brain pins) — and both are single-paper, self-measured results. Reproduce on Ronin's own task stream before either number appears in Ronin material.

## Available connectors

- [Instagram](/opt/hatch/connectors/instagram/CONNECTOR.md) for reading the source reel and checking the returned permalink against the requested shortcode.
- The primary sources: github.com/google-research/harness2 (README + LICENSE — Apache-2.0, read the license file itself) and the paper, arXiv:2610.14224 (Tables 1–2 carry every number in this skillset).

## Alternatives for better results

- For a task class that recurs, a single contrastive improvement step on the harness (k=1) captures most of the published gain at a fraction of the k=5 cost — spend recursion budget only where measured task value justifies it.
- Where a real verifier exists (tests, compilers, executed-proof standards), prefer verifier-guided edits over behavioral contrast — contrast is the fallback for open-world tasks, not the first choice.
