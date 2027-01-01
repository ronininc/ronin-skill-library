# PenClaw Scan — Kingmaker format

## Purpose

Proven-findings-only penetration testing for Kingmaker and every Ronin cloud agent: static analysis, dynamic scanning, and deterministic triage in one pipeline. Severity, confidence, and false-positive likelihood are computed **deterministically by the tool, never by the model**; the model only writes reasoning, proof-of-concept, and fix text. Findings that cannot be actively confirmed are suppressed, not reported. A bounty pays on proven exploits, not CVE lists — this tool reports proven exploits.

## Source and provenance

- Upstream: https://github.com/andupetcu/penclaw (Andrei Petcu), TypeScript, Node ≥ 20.
- License: **MIT** (verified from the repo LICENSE file, 2026-11-18) — use, modify, redistribute with the copyright notice kept.
- Pinned commit: `6ce1c55071e791df3a9bdaa3c4903ac5ac71c476` (no tagged releases; always pin the commit, never float on main).
- Local vetted copy: `~/workspace/penclaw-vet/penclaw` (Muse's VM). Structure verified against README claims 2026-11-18: `src/{cli,config,profiler,scanners,dynamic,crawl,triage,reporters,types,utils}`, payload packs in `data/payloads` (sqli, ssrf, xss, path-traversal, open-redirect, directories), tests covering jwt, idor, ssrf, blind-sqli.
- NOT the Brain Library "PenClaw" model (audnai abliterated GLM-5.3) — same name, different thing. This is a tool, not weights.
- Vetting status: README + structure + license verified 2026-11-18. **Full code read completed 2026-12-19 — verdict CLEAN, CONDITIONAL** (full report: `~/workspace/penclaw-vet/penclaw/VET-2026-12-19.md`). No telemetry/phone-home/auto-update/remote-code in PenClaw's own code; subprocesses are `execFile` arg-arrays to local trivy/semgrep/nuclei only; executable config formats are refused. Two conditions: (1) AI triage egress is config-activated and the repo's own `.penclawrc.yml` sets `provider: anthropic` — always run from a clean CWD with no `ANTHROPIC_API_KEY`/`OPENAI_API_KEY`/`AWS_BEARER_TOKEN_BEDROCK` in env (or pin ollama), or finding+profile JSON goes to the provider; (2) if semgrep/trivy are ever installed, Semgrep's `p/security-audit` config and Trivy's DB are downloads by those tools (neither is installed in the VM lane; both degrade to warnings). Secret-scanner findings embed the matched line in reports — filesystem-scan reports are credential-bearing. Live fixture run 2026-12-19: see coverage grade in `~/workspace/bug-bounty-pipeline/lane-proof-2026-12-19/item5-penclaw/` — crawler found 4/5 pages (sitemap-only orphan missed, no sitemap/robots handling in the crawler), 2/3 in-scope API routes; COVERAGE INCOMPLETE for PenClaw alone.

## What it does

1. **Profile** — detect target type (filesystem path vs URL), languages, frameworks, package managers.
2. **Static scan** — Trivy (CVEs, misconfigs), Semgrep security rulesets, secret detection (regex + entropy). Missing tools degrade gracefully with a warning.
3. **Dynamic scan** (URL targets, `--dynamic` / `--full`) — Nuclei templates (5,600+), Playwright crawl with XSS verification, API fuzzing (SQLi incl. blind, NoSQLi, command injection, path traversal, IDOR, auth bypass), OWASP Top 10 checks (headers, CORS, CSRF, open redirects, SSRF), directory bruteforcing, JWT attacks (alg:none confusion, weak-secret brute force, claim validation).
4. **Active confirmation** — JWT and IDOR findings are proven against the target before being reported at high/critical: a forged `alg:none` or expired token is replayed and escalated only if the server accepts it where an unauthenticated request was rejected; IDOR is confirmed when identity B (`--auth-bearer-b`) can read identity A's resource. Unconfirmed candidates are marked and suppressed in triage.
5. **Triage + correlate** — static and dynamic findings matched; the model fills in reasoning, PoC, and fix suggestions only.
6. **Report** — Markdown, JSON, SARIF (GitHub Code Scanning), or interactive HTML. CI mode exits 0 clean / 1 findings above threshold / 2 critical (`--ci --fail-on high` default).

## How Kingmaker calls it

- Headless, in the background: `penclaw scan <target...> [--full] --format <md|json|sarif|html> -o <report path>`. The report at the named path is the deliverable — a scan is DONE only when the report file exists at that path, non-empty, and parses.
- Config lives in `.penclaw.yml` (provider/model, static/dynamic toggles, exclude paths, rate limits). AI provider is pluggable: anthropic / openai / ollama — for Ronin work prefer the seat's own key or a local Ollama model; credentials come from environment variables only, never written into the config or the report.
- Prerequisites on the seat: Node 20+, Trivy, Semgrep, Nuclei (Playwright is bundled). Check presence before the run; a degraded scan (missing scanner) must be reported as degraded, never as clean.

## Operating rules (non-negotiable)

1. **Authorized targets only.** Robbie's own systems, client systems under engagement, and deliberately vulnerable test targets. Nothing else, ever.
1a. **Link-in, no crawling.** In Scripture Armor engagements the operator drops a link into Armor and the scan works that target directly. No crawler discovery, no wandering the site — the dropped link is the scope (Robbie, 2026-11-18).
1b. **Batch intake as a file.** The operator may drop a plain-text file instead — one link per line. PenClaw's CLI takes targets as a list, not a file, so the Armor runner reads the file and expands it into the queue, one lane at a time, one report per target (Robbie, 2026-11-18).
2. **Guards stay on.** SSRF guard on by default; `--allow-private` only for an authorized internal target. TLS verification on; `--insecure` only on a named, authorized test target.
3. **Deterministic verdicts.** Never let the model raise or lower a severity. If PenClaw says unconfirmed, the finding is reported as unconfirmed or not at all.
4. **Credentials are inputs, not output.** Auth tokens (`--auth-bearer`, `--auth-cookie`) are supplied per-run for the engagement and never logged, committed, or carried into the report body.
5. **One lane.** Scans run one at a time per target; respect the configured request delay/concurrency — no parallel hammering.
6. **PQC wrap.** Any report or artifact that leaves the seat gets wrapped in Scripture Armor like everything Kingmaker produces.

## Fit in the stack

- Pairs with HexBrain (reference knowledge Armor checks against) and the 20-vuln test set (the grading set): PenClaw is the active arm that proves findings live.
- Home: Scripture Armor's red-team kit on the SD card, once the full vet (code read + vulnerable-target run) passes.
- Same method file is issued to Claude, Codex, and Grok Bot — one capability, every cloud agent, identical rules.
