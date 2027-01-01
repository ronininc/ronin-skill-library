# GitHub Tool Belt

## Purpose

Six open-source tools from the @techskills carousel (https://instagram.com/p/DeCAlxLjSFl/, 2026-10-03), verified live 2026-10-04: all exist, all active, star counts checked. Verdicts come from the repos, not the reel's marketing. None install raw into Solomon — they enter through the remake belt and run inside the audit boundary.

## The six, vetted

1. **claude-ads** — https://github.com/AgriciDaniel/claude-ads — MIT — 9.7k stars. Claude-first paid-media operations skill for Claude Code across 12 ad platforms (Google, Meta, YouTube, LinkedIn, TikTok, Microsoft, Apple, Amazon, Reddit, Pinterest, Snapchat, X). Source-grounded audits, deterministic scoring, versioned JSON reports. Read-only by default; live changes disabled until the exact platform and operation pass approval, idempotency, verification, audit, and rollback gates. Ships its own `ads/SKILL.md` contract and a capability manifest that is the authoritative record for live reads and writes. → **Engine: agency client work** (Meta Ads + Google Ads; pairs with the meta-ads skill). **Verdict: direct install into the skill index; wire its approval gates to Robbie's tap.** Template for how everything else docks.
2. **FinceptTerminal** — https://github.com/Fincept-Corporation/FinceptTerminal — **AGPL-3.0 dual-licensed** — 32.2k stars. Bloomberg-style finance terminal: market analytics, investment research, quant research lab. The dual license requires a **Fincept Commercial License for ANY business/internal company use**; private Enterprise edition is $15–45/user/mo. → **Engine: Copy Trader research.** **Verdict: reverse-engineer target via the remake belt** (Robbie, 2026-10-04 — NOT the paid tier). The belt observes its research workflows, writes the behavioral spec, and rebuilds what matters as a Solomon-native function on open components. AGPL code is never vendored (matches the Kiln AGPL-3.0 flag). Paid Enterprise tier only if he ever asks.
3. **Vibe-Trading** — https://github.com/HKUDS/Vibe-Trading — MIT — 34.7k stars. Multi-agent LLM trading system with backtesting and MCP surfaces. → **Engine: Copy Trader / Kronos.** **Verdict: absorb via the remake belt — infrastructure and backtesting only.** Robbie's strategy and session redline are his edge, never outsourced to a repo. Sandbox and paper-trade in the digital twin first; live stake only from his per-session allocation.
4. **camofox-browser** — https://github.com/jo-inc/camofox-browser — MIT — 11.4k stars. Stealth headless browser for AI agents, drop-in Puppeteer/Playwright replacement; pitches "bypass Cloudflare, bot detection, and anti-scraping." → **Engine: lead engine / Deal Finder browser automation** (browser-driven CRM work, lead page reads). **Verdict: remake as the agent-browsing capability, with a TARGET ALLOW-LIST in the audit boundary** (own properties + authorized pages only). Bypassing protections on third-party sites can violate terms of service — the "bypass" pitch is capability, not permission. Policy restricts, the boundary logs.
5. **hyperframes** — https://github.com/heygen-com/hyperframes — Apache-2.0 — 56.8k stars. "Write HTML. Render video. Built for agents." HTML-to-video rendering pipeline (ffmpeg/puppeteer, MCP surface) designed to be driven by agents. → **Engine: Content Studio.** **Verdict: absorb via the remake belt; highest content value of the six.** Renders reels and carousels straight from HTML — the evidence-dashboard animation language and the noir grade codify as render templates. Client video deliverables become a product.
6. **open-generative-ai** — https://github.com/anil-matcha/open-generative-ai — MIT — 29.6k stars. Self-hosted AI image/video generation studio. Honest read on the marketing ("600+ models — Flux, Midjourney, Kling, Sora, Veo — no content filters"): the models run through third-party APIs that need API keys and cost money; "free" is the hosting, not the generation. → **Engine: Content Studio** (listing photos, reel visuals). **Verdict: absorb the studio via the remake belt; model API keys and spend move under Robbie's existing key protocol** (transient use or self-entry, never stored). Never repeat the "unrestricted / no content filters" branding in his materials.

## How Solomon's governance lays on top

1. **Reverse-engineer-anything (app-remake-belt) is the intake door.** Nothing installs raw. Each tool runs the 11-agent belt: digital-twin sandbox → behavioral spec → clean-room rebuild on open components → license check (MIT/Apache: import allowed; AGPL/dual: no vendor) → governed ship. Exception: claude-ads is already a Claude skill with its own approval/audit gates, so it docks nearly as-is as a registered capability instead of a rebuild.
2. **CLI-Anything + the ROOT-authorized audit boundary is the runtime wrapper.** Every absorbed tool exposes a CLI surface (ad-audit commands, trading agent runs, the agent browser, the render pipeline). Each gets a boundary entry: allowed commands, allowed targets, what needs Robbie's tap; every invocation logged through Intent → Evidence → Governance → Decision → Authorization → Audit. claude-ads' capability manifest is the template for a boundary entry: capability-declared, approval-gated, rollback-capable.

## Operating rules

1. License verification is baked in per tool (above). AGPL/dual-licensed code is never vendored — the line holds without re-litigation.
2. Approvals: Robbie's word counts as the tap. Live ad-account changes (claude-ads), any trading action (vibe-trading), and any new spend are always his.
3. The agent browser's targets are allow-listed; never bypass protections on third-party properties. Violations are policy violations, not cleverness.
4. Model API keys for the media studio move by the existing key protocol: transient use or self-entry. Never store pasted secrets anywhere.
5. $0 new spend is the default; the Fincept Enterprise tier and any model API spend need his explicit go.
6. Standing rules ride along on every run: buyer-audience targeting, sourced claims on every factual statement, publish toggles untouched, TCPA attestation untouched, RE engines off, outreach only on his per-batch tap.
7. Author marketing claims stay labeled as theirs everywhere — "600+ models free," "no content filters," "bypass everything," the reel's "real services businesses will pay for." The belt promises measured spec conformance, not their numbers.

## Available connectors

Use `muse.connector_search` to find the current connector docs before following recovered instructions.
