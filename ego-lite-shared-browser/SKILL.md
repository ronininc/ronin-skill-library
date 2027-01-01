# Ego Lite — The Shared Browser: Human and Agents in Parallel, Sessions Inherited

Distilled from @theodacoda (Theodoro da Rosa) reel DbWAet_x8Aq (posted 2026-07-28, permalink verified against the shortcode — the returned post's url matches DbWAet_x8Aq exactly; full Portuguese transcript and on-screen text read), plus the primary record: github.com/CitroLabs/ego-lite (README + LICENSE), lite.ego.app docs/FAQ, and independent write-ups (andrew.ooo review, ethan.hobbyland-group.com guide, both Dec 2026). The product is **ego (lite)** by CitroLabs: a Chromium browser built so a human and AI agents work **in the same browser at the same time** — each agent runs in its own isolated **Space**, reusing the user's real logged-in sessions, while the user's own tabs stay untouched. The reel is a funnel (comment "BROWSER" for the install guide); the repo and docs are public and complete, which is where this skillset takes the method from. Companion to `freecomputeruse-teach-replay` (browser chores), the belt's camofox-browser remake directive (agent browsing capability), and `hands-of-horus` (device control with takeover discipline).

## What it actually is (from the primary sources, not the reel)

- **The repo:** github.com/CitroLabs/ego-lite — created 2026-04-16, ~28.5k–30.8k stars across Dec 2026 trackers, **MIT** LICENSE in-repo. Critical split: **the MIT repo contains the `ego-browser` skill, docs and plugins — the browser app itself is a separate free download**, not source in the repo. "Open-source browser" is therefore only partly accurate (see grades).
- **Spaces:** each agent (or task) gets a fully isolated workspace inside the same browser. The user browses in front; agents work in the background; the user can see which Space has an agent running and **take it over or stop it at any time**. README example: one agent enriching 10 leads in 10 parallel Spaces while another scrapes 5 competitor sites in 5 more.
- **Session inheritance (the mechanism and the catch in one):** on first launch the user may migrate Chrome data; agents then reach the user's **real logins and tabs** through `ego-browser` — no per-site API keys. The vendor's own FAQ concedes the consequence: if you import your Chrome data, the agent acts as you — same accounts, same sessions; a wrong click is your click.
- **Code-based, not CLI-based:** the capabilities exposed to the agent are wrapped as **JavaScript functions the agent calls directly** (`snapshot`, `fill`, `click`, `wait`, `navigate`, `capture`), composed into one script per task instead of a run-a-command / look / run-another loop. Perception is a **Snapshot** — the page turned into structured text.
- **Distribution is a skill:** installing ego lite adds the `ego-browser` skill to **every agent CLI's skills directory on the machine** (Claude Code, Codex, Cursor, Gemini CLI, custom agents — anything that can run a shell command can drive it). Skill-only install: `npx skills add citrolabs/ego-lite`.
- **Platforms:** macOS and Windows (Windows marked beta on the site); **Linux is roadmap, not shipping**. Current release line v2.3.0 (2026-12-16, per RepoRadar).
- **Trending:** hit **#1 on GitHub Trending on 2026-07-24** (independent review, andrew.ooo; RepoRadar counts 27 trending appearances) — the reel (2026-07-28) rode that wave, and its on-screen "GITHUB TRENDING #1 Repository Of The Day" checks out.

## Claim grades (reel vs record)

| Claim | Grade |
|---|---|
| A repo exists that lets AI browse logged into all your accounts without APIs | **Verified as mechanism** — Chrome-data migration + session reuse through `ego-browser`; no per-site API needed. "All your accounts" = whatever sessions the migrated profile carries. |
| "You install it, it pulls all your Chrome logins — email, WhatsApp, Instagram, whatever — and hands them to your agent; it opens pages as if it were you" | **Verified, and stated more honestly than the reel's framing** — this is session inheritance: the agent operates with credential-equivalent access inside those sessions. The vendor FAQ says the quiet part out loud ("a wrong click is your click"). The reel sells it as pure convenience; commenters on the reel itself flagged hijacking/consent risk. |
| Isolated spaces; you keep using your normal browser while the agent works | **Verified** — Spaces are the product's core, documented in README/docs; running Spaces are visible, takeover/stop is a named feature. |
| "Ten tabs logged into your account while you work" | **Partly true** — 10 is the README's *example* (10 leads in 10 parallel Spaces), not a stated cap or guaranteed spec. The reel converts an example scenario into a product number. |
| "It's free" | **Verified** — zero cost, zero config is the repo's own line; the browser is a free download. The agent's model costs remain the user's own, as with any local harness. |
| "Works with any model" | **Partly true** — it works with any *agent CLI/harness* that can run shell commands and load the skill (Claude Code, Codex, Cursor, Gemini CLI, custom). It does not talk to a bare model; the harness is the interface. |
| "The fastest browser for AI agents" / tasks complete faster on fewer tokens | **Unverified vendor claim** — the superlative is the repo's own tagline with no published benchmark in the sources checked. The mechanism behind the token claim is real (one composed JS pass vs a CLI round-trip loop; a review cites CitroLabs claiming up to 2.5×–3× on complex tasks), but the multiplier is the vendor's, unreproduced. |
| On-screen: "LICENSE MIT" | **Partly true** — MIT covers the repo (skill, docs, plugins). The browser binary is a separate free download whose source is not in the repo; do not repeat "the browser is MIT open source." |
| On-screen: "GITHUB TRENDING #1 Repository Of The Day" | **Verified in substance** — #1 on GitHub Trending 2026-07-24 per independent coverage, days before the reel posted. |
| Caption: comment "BROWSER" and I'll send the tutorial | **Funnel, flagged** — comment-keyword distribution; the post drew 1,844 comments against 1,161 likes at intake, the funnel's signature. Nothing in the tutorial is gated in substance: repo, docs and install are public. |

## License verdict

- **Repo (skill + docs + plugins): MIT — clean.** Absorb, fork, redistribute permitted.
- **Browser app: free download, source not in the repo.** Treat the binary as a proprietary free artifact until CitroLabs publishes otherwise — admissible to *run* on a seat by owner choice, never to vendor, bundle, or describe as open source in Ronin copy.
- No weights ship; the driving brain is the user's own agent CLI and its own terms.

## Egress / security map — the part that decides Ronin use

- **Session inheritance is the whole risk surface.** An agent in a Space holds the user's live sessions: email, WhatsApp, Instagram, banking — anything the migrated profile is logged into. That is broader, blunter access than Ronin's standing shape (docked accounts are reasoning-only batteries via browser session, **no credential held**; credentials live in the vault flow, never handed to a browsing agent wholesale).
- **Prompt injection becomes account action.** A page the agent reads inside a logged-in Space can carry instructions; in this browser those instructions are one click from sending mail or posting as the user. The reel's own comment section raised exactly this (hijack / consent-leak warnings) — the concern is correct.
- **The mitigations that exist are human-side:** Spaces are visible, an agent's Space can be watched, taken over, or stopped. There is no per-site allowlist, per-action approval gate, or audit ledger in the documented surface — governance is the user's eyes, not the tool's rules.
- **Self-update:** the app updates itself (per install guides) — an auto-updating, session-holding binary is a standing trust decision, not an install-and-forget.

## What Ronin already has vs the gap

- **HAVE — governed browser work:** Muse's browser tasks and the belt's camofox-browser remake directive (agent browsing capability **with a target allowlist in the audit boundary**) already cover agent browsing — deliberately *without* wholesale session inheritance.
- **HAVE — teach/replay cost discipline:** `freecomputeruse-teach-replay` (#~filed) covers freezing repeated browser chores; ego's one-pass code invocation is a different answer to the same token bill (compose once per task vs replay forever).
- **HAVE — takeover discipline:** Hands of Horus already names ambient observation + takeover offers + execution under granted permissions for device control.
- **GAP (real, form-factor):** no filed Ronin method covered the **co-resident browser** — one browser where the human keeps browsing while agents run parallel isolated workspaces against the same login state, with per-Space visibility and stop. That shape, plus two transferable mechanisms — **code-based one-pass invocation** (JS functions composed into a single script, Snapshot as perception) and **skill-as-distribution** (install writes the capability into every agent CLI's skills directory) — is what this intake adds.
- **NOT A GAP:** logged-in access itself. Ronin reaches logged-in surfaces through governed routes on purpose; ego's contribution is the parallel-Spaces form, not permission to inherit sessions by default.

## Sovereign recipe

1. **Absorb the Spaces pattern into the camofox/Kingmaker browsing lane as a design requirement:** any Ronin agent browser runs agent work in isolated, **visible** workspaces parallel to the user's own browsing — the user can always see which workspace is active, take it over, or stop it. An agent that seizes the user's tabs or mouse is a failed design, whatever it ships.
2. **Absorb code-based invocation:** expose Ronin browser capabilities to the brain as composable functions it assembles into one script per task (snapshot → act → verify), instead of a per-step command loop — the token saving is in the composition, and it compounds with teach→replay for chores that repeat.
3. **Absorb skill-as-distribution:** a capability install that registers itself with every harness on the machine (name, purpose, schema — Ronin's tool-wiring doctrine) in the same pass. ego's `npx skills add` is that doctrine, shipped by someone else.
4. **Refuse session inheritance as a default.** Importing a whole Chrome profile into an agent browser hands over credential-equivalent access with no allowlist, no per-action gate, and no ledger. Ronin route: per-site, per-task session grants inside an allowlisted Space, sends/payments/publishes still gated, every Space's actions receipted. If the owner runs ego lite itself on a Mac seat, it runs with a **dedicated browser profile holding only the accounts that seat's work needs** — never the primary profile.
5. **Refuse in copy:** "fastest browser for AI agents" and any token multiplier (vendor claims, no published benchmark); "open-source browser" for the binary (MIT covers the repo only); the reel's framing of login inheritance as a pure feature — in Ronin material it is named as the risk it is.
6. **First proof if ever adopted:** on the Mac seat, disposable profile, one public-site task and one logged-in low-stakes task in parallel Spaces while the user browses — measure task time and tokens against the current governed browser route, and verify takeover/stop mid-run. Linux seats are walled until the vendor ships Linux.

## Walls

- **Seat wall:** no Linux build (roadmap only) — the VM cannot run it; Mac/Windows seats only.
- **Governance wall:** no allowlist, approval gates, or audit trail in the documented surface — it cannot enter a governed Ronin lane as-is; only the patterns above cross over.
- **Trust wall:** closed binary + self-update + full session access is a combination Ronin doctrine does not admit by default, MIT repo notwithstanding.

## Available connectors

- [Instagram](/opt/hatch/connectors/instagram/CONNECTOR.md) for reading the source reel and checking the returned permalink against the requested shortcode.
- The repo itself — github.com/CitroLabs/ego-lite (README, LICENSE, docs) and lite.ego.app/document — read the LICENSE and the FAQ's own session warning, never the tagline.

## Alternatives for better results

- For repeated chores, teach→replay (`freecomputeruse-teach-replay`) beats per-task composition: freeze once, replay at zero model cost.
- For one-off logged-in tasks under governance, the existing governed browser-task route keeps approval cards and receipts that ego lite does not offer.
