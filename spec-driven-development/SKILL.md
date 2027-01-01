# Spec-Driven Development — GitHub Spec Kit's Specify → Clarify → Plan → Tasks → Implement → Converge Pipeline

Distilled from @nick_saraev (Nick Saraev, verified, 815,179 followers) reel DgjaUvgovpX (posted 2026-12-04, permalink verified against the shortcode before anything was read; caption, full stored transcript and on-screen text read). The reel is a 41-second explainer for GitHub's Spec Kit (github/spec-kit), ending in a comment-"GITHUB" funnel for a public MIT repo anyone can open directly. Everything below is graded against the repo and independent evaluations, not the reel.

## What it actually is

Spec Kit is GitHub's open-source toolkit for spec-driven development (SDD): a Python `specify` CLI (`uv tool install specify-cli`) that scaffolds a `.specify/` directory (templates, scripts, a per-project constitution) into a repo and installs agent commands/skills for the chosen integration. Inside the coding agent, each feature then moves through reviewed Markdown artifacts — `spec.md` (what/why, tech stack deliberately excluded), `plan.md` (stack/architecture), `tasks.md` (dependency-ordered work) — before any implementation, and a converge step checks the built code back against those artifacts. The spec is durable Markdown in the repo, not a machine-enforced validation gate.

## Claim grades

- "GitHub just released a completely free tool": **false as stated on timing, verified on price.** The repo history begins 2025-08-21, it crossed v1.0.0 on 2026-08-21 and was at v1.5.0 by 2026-12-09 — roughly fifteen months old at the reel's 2026-12-04 posting, not just released. Commenters on the reel itself made the same point. It is free: MIT License, copyright GitHub, Inc., no paid tier.
- "Already crossed 150,000 stars on GitHub": **verified in substance.** ~152k stars recorded November 2026, 154,887 on 2026-12-10, 157,599 at the latest crawl at intake. The 150k figure was accurate for the posting window.
- "Fixes the current biggest problem with vibe coding" / "fix a bad idea before your agent wastes hours and your tokens": **unverified vendor claim.** That agents build the wrong thing from vague prompts is a real, widely observed failure, but no evidence in the reel or repo shows Spec Kit fixes it or saves tokens net — the ceremony itself consumes tokens before code starts, a criticism raised in the reel's own comments, and the specs are Markdown documents, not enforced gates: an agent can drift from them.
- "Just type /specify … /clarify … /plan … /tasks … /implement": **partly true — simplified names, real sequence.** The workflow is real, but the actual invocations are integration-specific and prefixed, e.g. `/speckit-specify`, `/speckit-clarify`, `/speckit-plan`, `/speckit-tasks`, `/speckit-implement` in Claude Code (other integrations use `.`, `-` or `$speckit-` forms). The reel also omits the steps that carry much of the value: `/speckit-constitution` (once per project), `/speckit-analyze` (cross-artifact consistency check) and `/speckit-converge` (implementation checked back against the artifacts, repeated until converged).
- "/clarify will make it ask about anything that's missing": **verified in substance** — clarify interrogates underspecified areas of the spec (up to five targeted questions in the reference docs) and writes the answers back into the spec before planning.
- "Works with Claude Code, Codex, and over 25 other coding agents": **verified, and understated** — independent listings at intake put integrations at 40+. Claude Code, Codex, Copilot and Gemini CLI are all named integrations.
- Funnel flag: comment "GITHUB" for the link — an engagement funnel for a free public repo whose URL is shown on screen. Flagged; not used. The creator's bio is a funnel for his own Maker School ("first AI client in 90 days or money back") — soft self-promotion riding a GitHub announcement, not a Spec Kit ad.

## Stack-first verdict

Ronin already owns most of the discipline, in pieces:

- **Kingmaker doctrine is already spec-before-build in spirit** — attempt vs a quality metric, uncover the gap, rewrite the method, conduct again; assemble → freeze → test the assembled unit once; dependency chains written first (`local_dependency_ordering`); no claim without a receipt at its source (`local_receipt_before_claim`); the remake belt itself runs behavioral spec → clean-room design → sandbox test against the spec.
- **What was genuinely unfiled**: a single, named, per-feature pipeline for *coding-agent work in a repo* that binds those pieces into artifacts with gates between them — a per-project constitution carried into every stage, a clarify gate capped at a small number of questions before planning, an analyze pass that cross-checks spec/plan/tasks for drift before implementation, a checklist treated as "unit tests for English," and a converge loop that is not done until the implementation is checked back against the artifacts. No filed skill held that pipeline as one callable method. That pipeline, with its gates, is the absorb.
- Credit what exists: this does not replace Kingmaker's loop or the receipt doctrine — it is the repo-level front end for them on coding work.

## Absorbed method

1. **Constitution once per project.** A short principles file (quality, testing, maintainability, Ronin's own rails where they apply) written once and carried into every later stage; a stage output that violates it is a defect, not a preference.
2. **Specify — what and why only.** User stories prioritized, requirements and success criteria in `spec.md`. The tech stack is deliberately kept out; a spec that names its stack has smuggled a plan decision past review.
3. **Clarify before planning, capped.** Interrogate the spec's underspecified areas with a small capped set of targeted questions (reference: up to five), write answers back into the spec. Uncapped clarification is a stall; zero clarification on an ambiguous spec is how the wrong thing gets built.
4. **Plan — the how.** Stack, architecture and constraints in `plan.md`, checked against the constitution.
5. **Checklist + analyze gates.** Generate requirement checklists ("unit tests for English") and run a read-only cross-artifact consistency check across spec, plan and tasks before implementation. Drift found here costs a document edit; drift found after implementation costs a rebuild.
6. **Tasks — dependency-ordered.** `tasks.md` split into setup, foundational, one phase per user story in priority order, and a polish phase, with parallel-safe tasks marked. This is `local_dependency_ordering` applied per feature.
7. **Implement, then converge — not done at first green.** Implement against the tasks, then run the converge check: implementation assessed against spec/plan/tasks, remaining work appended, implement → converge repeated until the check reports converged. This is the receipt gate: first-green is fixture-grade until converge passes.
8. **Ceremony scales to the stakes.** The full pipeline is for features and ambiguous work. A scoped bug fix or a one-file change does not pay constitution-to-converge overhead — adaptive effort applies; heavy ceremony on a small fix is its own waste of tokens, the exact failure the reel claims to cure.

## Sovereign recipe

Spec Kit is MIT, so the artifact is admissible as-is — no license wall, no egress of its own (it is templates, scripts and agent commands running locally; the coding agent it drives is whatever Kingmaker already pins, local or the user's own keys, with the usual split stated). The Ronin route: `specify init` per repo on the coding seat under Kingmaker governance, constitution seeded from the repo's own standing rules, artifacts committed with the code they govern, and the converge step wired to Ronin's receipt discipline so "converged" means checked, not asserted. First proof that would count: one real Ronin feature run end to end through specify → clarify → plan → tasks → implement → converge on a VM seat, with the artifacts and the converge report filed — not a demo project.

## Walls

- **Markdown is not enforcement.** Specs, plans and constitutions are documents an agent can ignore or drift from; the analyze/converge checks are themselves agent runs. The pipeline reduces the wrong-thing failure, it does not eliminate it — never present a spec's existence as proof the build matches it.
- **Token cost is real and front-loaded.** Every gate burns tokens before code exists. On well-specified small work the pipeline can cost more than it saves; the reel's token-saving claim is unproven in both directions.
- **Fast-moving templates.** v1.0.0 (2026-08-21) to v1.5.0 (2026-12-09) in under four months, with breaking changes along the way (the old `--ai` flag removed, `speckit` deprecated then removed from core). Pin a release tag per repo; do not float on main.
- **Not a Kingmaker replacement.** Spec Kit governs one repo's feature work. Routing, brain pinning, governance and cross-repo orchestration stay Kingmaker's; Spec Kit slots underneath as the coding lane's spec discipline.
