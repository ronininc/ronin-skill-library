# FreeComputerUse — Teach Once, Replay Without the Model

Distilled from @justinmendez.ai (Justin Mendez) reel Dg-mPTYIszx (2026-12-15), a 64k-play explainer for **FreeComputerUse** (OthmaneBlial/FreeComputerUse) — an open-source, local-first browser agent whose one idea is worth stealing outright: **a repeated web task should be figured out by a model exactly once, frozen as a readable procedure, and replayed by Playwright with zero model calls from then on**; when the page drifts, the model repairs only the step that broke and the fix is saved. The mechanism is real and documented in the repo. The reel's headline number (a Codex task dropping from **110,810 tokens to zero**) is the developer's own earlier figure — it no longer appears in the current README, which counts model *calls* instead — and the creator had **not tried the tool himself** when he posted ("I'm really excited to try this out"). Both graded below. Companion to `recursive-agent-harnessing` (the improvement loop) and `hands-of-horus` (device control with approval discipline). Use when a Kingmaker/Hermes browser chore repeats — release uploads, invoice pulls, the same form with new values — and the stack is paying a brain to re-derive it every time.

## What it actually is (from the primary sources, not the reel)

- **The repo:** github.com/OthmaneBlial/FreeComputerUse — created 2026-09-18, 368 commits, ~77 stars at vetting, TypeScript + Playwright, **MIT**, no paid tier, no telemetry. Runs as a local dashboard (127.0.0.1:4318) or as an **MCP server** (six tools) that Claude Code, Codex or Cursor can list and run procedures through. Demo: `npx free-computer-use demo` — no key, account or clone; replays a saved procedure on a bundled local simulator site.
- **The procedure:** a task is saved as **readable steps with named values** (the parts that change each run — a file, a note — become values it asks for), plus alternative labels per step, a success check, restorable versions, and JSON import/export. Passwords are **never** saved in a procedure or an export — they become values asked for again at run time.
- **Four ways to teach:** (1) *Show it* — press Teach me and do the task in the live browser; (2) *Write it* — list the steps in plain words; (3) *Keep a run* — save a task a model already completed; (4) *Show one step* — when a step fails, do that one step yourself and your action is saved.
- **Replay:** Playwright runs the steps on your machine and a final check confirms the result. While the page still matches, **no model is called** — this part of the claim is architectural, not a benchmark: there is no model in the replay path.
- **Smart replay (the repair loop):** saved alternative labels are tried first; if none match, the model repairs **that step only**, and the fix is saved as a new version you can undo. With no model configured, the run stops or pauses so you can show the step.
- **Approval gates (the part that matches Ronin doctrine):** publishing, paying and deleting **ask every time, even inside a recorded procedure** — a recording is never a standing approval. New site origins ask before first access; normal mode blocks private-network addresses. Under MCP, approvals ride the host's form elicitation; **without elicitation support, sensitive steps are refused**.
- **The model is boxed:** it sees only a compressed view of the page and returns actions from a fixed list — it **cannot run shell commands or JavaScript**. Vision is optional, off by default, a masked screenshot as last resort.
- **Escape hatch:** any procedure exports to a **standalone Playwright script** (readable, no secrets, asks before sensitive steps) that needs only Node + the `playwright` package — the artifact outlives the tool.
- **Name correction:** despite "ComputerUse," this is a **browser** agent — Playwright over the DOM/accessibility tree. It does not drive desktop apps or native OS UI. The reel's "computer use tasks" framing glosses that.

## The numbers, honestly

- **The vendor's own benchmark** (README "Measured," 25 Oct 2026): one release task, nine runs, on the **bundled Play Console simulator — not Google software** (on the real Play Console only the signed-out start was ever checked). DeepSeek Flash: 27/27 correct across 3 trials; first run 8–9 model calls; after a UI change 3–4 calls; the other six replays **0 calls**; first run ~46 s, replay 2.6–2.8 s; nine DeepSeek runs cost **$0.0052–$0.0057 total**. Claude Code and Codex CLI rows show the same shape (9/9, first run 9–12 calls, replays 0). The README itself states: *"This is one task on one simulator, so it does not predict success on other websites."*
- **The 110,810-token figure** appears in the older README/site copy shown on screen in the reel ("took a Codex task from 110,810 tokens to ZERO"). It is **not in the current README**, which reports the Codex route in calls (12 first run → 0). It is one task, developer-reported, with no independent reproduction: **unverified** — directionally consistent with the call counts, unusable as a copy figure.
- **The version caveat the reel's own screenshot carries:** "Procedures, teach mode and smart replay are on main and not yet in the npm release 0.2.23. Run from source to use them." At reel time, the headline features were **source-only**; the npm install got you the agent without the teach/replay layer. (Current npm version not independently confirmed in this intake — npmjs returned 403 to the reader; the repo shows 3 releases / 27 tags and active development.)

## Claim grades (reel vs record)

| Reel claim | Grade |
|---|---|
| "Freecomputeruse is an open source repo that can help you save a whole lot of tokens on your computer" | **Verified as mechanism** — MIT repo is real and public; replay genuinely removes the model from repeated runs. The *size* of the saving is task-dependent and rests on the vendor's one-task numbers below. |
| "It builds a Playwright automation on the first time that your model uses the computer use" | **Partly true, two glosses** — (1) the saved artifact is a *procedure* (readable steps + named values) that Playwright executes; a literal Playwright script is an export option, not the storage format. (2) First contact doesn't have to be a model run — you can teach by doing it yourself or writing the steps. (3) It is browser automation, not OS computer use. |
| "Then you're able to just call that automation so you spend zero tokens the next time" | **Verified, with the condition the README states** — zero model calls **while the page still matches**; a drifted page spends a small repair (3–4 calls in the benchmark) once, then returns to zero. |
| "If that automation ever breaks, you can automatically dispatch the agent to run through it again and fix the automation" | **Partly true** — repair is real but narrower than "run through it again": saved alternatives first, then the model repairs **the failed step only** and the fix is versioned. It does not re-derive the whole task, and with no model configured the run stops or pauses for you. |
| "This developer, they use Codex with it, cost them 110,810 tokens the first time, and then every other time that they used it, it was zero tokens" | **Unverified** — the developer's own figure from the older README copy on screen; absent from the current README (which counts Codex calls: 12 → 0); one task; no independent check. The zero-after-teach half is architectural and verified; the 110,810 half is a number without a receipt. |
| "If you've used computer use, you know it's super slow — and so this cuts all of that out" | **Partly true** — the vendor's simulator numbers support the direction (replay 2.6–2.8 s vs ~46 s first run, and no per-step vision round-trips on replay), but the creator had **not run the tool** ("I'm really excited to try this out… I'm going to check this out"), so this is anticipation, not a test report; and the comparison is against browser-agent runs, not OS computer use. |
| On-screen badges: npm v0.2.23, license MIT | **Verified (MIT) / caveat (version)** — LICENSE file in repo is MIT. The same screenshot's own note says teach mode, procedures and smart replay were **not yet in that npm release** — run-from-source only at reel time. |
| "I'll drop a link in the comments below" | **Funnel, flagged** — link-in-comments distribution; the repo and docs are public and complete, which is where this skillset takes the method from. |

## License verdict

- **FreeComputerUse: MIT — clean.** Commercial use, forking, shipping in payloads: all permitted. No paid tier. This is the rare intake where the artifact itself is admissible, not just the pattern.
- **No weights ship.** The "model" is bring-your-own: DeepSeek / Anthropic / OpenAI APIs, any OpenAI-compatible endpoint, OpenRouter, or a signed-in **Claude Code / Codex CLI subscription** route. Those carry their own terms — the subscription-CLI routes ride the user's own plan, which is the Ronin-shaped option.
- **Playwright: Apache-2.0** — the export target is clean too.
- **Live-tested vs contract-tested (README's own table):** DeepSeek API, Claude subscription and Codex subscription routes are marked tested live; Claude API, OpenAI API and the OpenAI-compatible catch-all are **contract tests only** — treat untested routes as unproven until run.

## Egress map

- **Replay:** zero egress to any model — Playwright drives the local browser; the browser, its profile, history and downloads **stay on the machine**. Procedures, run history and reports are stored locally.
- **Teach / repair / unprocedured goals:** your goal and the compressed page context needed to plan go to **the provider you configure** — that is the one real egress, and it is operator-chosen. API routes send page context to that vendor; subscription-CLI routes send it through your own signed-in Claude Code / Codex. Page context from a logged-in internal tool is still page context — teach on accounts whose pages you accept sending to the chosen provider, or teach by demonstration (Show it) where no model is needed at all.
- **Telemetry:** none — the README FAQ states it outright: "The project has no telemetry. It contacts the websites you open and the model provider you configure."
- **Standing warnings from the README itself:** local data is **not encrypted**; keys go to the macOS Keychain or a private file; sensitive-step detection is rule-based and **can miss a deceptive page** ("watch runs on important accounts"); **Ultra mode** is an opt-in that skips the origin and private-network checks — never a default.
- **CAPTCHAs / 2-Step Verification:** not solved and not bypassed — it pauses for the human. That is the correct posture and matches Ronin doctrine.

## Hardware / seat constraints

- **Node.js 22.13+ and Chrome** (or Playwright's Chromium). No GPU, no model hosting — the seat cost is a Node process plus a browser.
- **macOS + Chrome is the only tested seat.** Windows and Linux are explicitly **unverified** in the README (reports welcome). A Linux VM run is an experiment, not a supported route, until proven.
- **Model cost exists only on teach/repair** — and the vendor's own nine-run DeepSeek total was under six-tenths of a cent. The real budget line is the *first* run of each new chore and each drift repair.

## What Ronin already has vs the gap

- **HAVE — the doctrine, verbatim, in another medium:** Kingmaker's method files are exactly this shape — attempt once, write the method, replay without re-deriving. `recursive-agent-harnessing` (#80) filed the improvement loop; this reel is the same loop pointed at browser chores instead of harness files.
- **HAVE — the approval law:** recordings never becoming standing approvals is Ronin's own NEVER-list discipline (third-party sends, payments, deletions never auto-fire). FreeComputerUse's "publishing, paying and deleting ask every time, even in a procedure" is that law, independently arrived at — evidence the design is right, and a template for how to state it in tooling.
- **HAVE — browser lanes with gates:** the governed browser-task route already runs web work under approval cards; Hands of Horus covers device control.
- **GAP (real, narrow):** no Ronin method file names the **teach→freeze→replay→repair-one-step** cost discipline for *repeated browser chores* — the CRM admin clicks, release uploads, invoice pulls and form fills the stack currently pays a brain to re-derive on every run, at vision-agent speed. Nor is there a filed rule that a frozen procedure must carry named values, a success check, and versioned repairs. That is the gap this skillset closes.
- **NOT A GAP:** OS-level computer use. This tool does not do it, and nothing here argues Ronin lacks it — Hands of Horus is that lane.

## Sovereign recipe

1. **Absorb the pattern as the browser-chore standard.** Any web task the stack runs a third time gets taught once, frozen as a procedure (named values, success check, versioned), and replayed at zero brain cost. The brain is spent on the first run and on drift — nowhere else.
2. **Keep the approval law inside the recording.** A procedure is never a standing approval: sends, payments, publishes and deletions re-ask on every run, exactly as the tool already behaves and exactly as the NEVER list demands. If a host can't elicit approval, sensitive steps are refused — keep that failure mode.
3. **Adopt the artifact by evaluation, pinned from source.** MIT + local-first + no telemetry makes FreeComputerUse itself admissible — but pin a source commit, not the npm release, until teach/procedures/smart-replay ship in a numbered release, and prove it first on the macOS seat (the only tested one) against a disposable site before any real account touches it. Untested provider routes (API rows marked contract-tests-only) are unproven until run.
4. **Prefer the demonstration teach-mode for sensitive surfaces.** "Show it" teaching needs no model and sends no page context anywhere — for internal or logged-in pages, that is the default teach route; model-planned teaching is for public pages.
5. **Refuse:** the 110,810-token figure in any Ronin copy (unverified, superseded by call counts in the vendor's own current docs); Ultra mode as a default (it strips the origin/private-network checks that make the tool safe to leave running); any framing of this as OS computer use (it is a browser agent — say so); the link-in-comments funnel as a source (the repo carries the whole method).

## Available connectors

- [Instagram](/opt/hatch/connectors/instagram/CONNECTOR.md) for reading the source reel and checking the returned permalink against the requested shortcode.
- The repo itself — github.com/OthmaneBlial/FreeComputerUse (README, docs/TEACH.md, SECURITY.md, threat model) and the project site othmaneblial.github.io/FreeComputerUse — read the LICENSE and the security boundaries, never the badge or the reel.

## Alternatives for better results

- For a chore that must survive the tool disappearing, export the procedure to a standalone Playwright script and file the script — artifact independence beats tool loyalty.
- For open-ended, one-off web tasks, a model-driven browser agent is still the right tool; teach/replay only pays when the task repeats. Don't freeze procedures for tasks that will never run twice.
