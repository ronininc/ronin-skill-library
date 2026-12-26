---
name: sharp-builder-agent-ops
description: The five "sharp builder" agent-ops habits from @sourcetms reel DgqII0BBqzl (2026-12-07), graded against primary sources and mapped against the Ronin stack — (1) old devices on a private mesh (Tailscale) shipping commits from a phone via a cockpit (T3 Code, pingdotgg/t3code, MIT code / trademark-carved, vendor relay refused), (2) agent results returned as screenshots/videos instead of localhost links, (3) every trace backed up — split into Ronin's trace STORE (have it: memory + receipts + git) vs Agent Trace ATTRIBUTION (cursor/agent-trace, v0.1.0 RFC Jan 2026, CC BY 4.0 — NOT adopted; build path = local sidecar writer on Kingmaker lanes), (4) maintenance prompts as overnight/weekly automations (have the watch class; the repo-maintenance class — dependency + accessibility sweeps — is NOT built; build path named), (5) teams of bots over single prompts (have the architecture — Kingmaker/Hermes/OpenBot + subagent lanes; Claude Code agent teams verified but EXPERIMENTAL and disabled by default per Anthropic's own docs). Reel is a comment-keyword lead funnel ("comment guide"); its numbering skips "number four." Use when any phone-cockpit, visual-proof, trace, maintenance-automation, or agent-team decision lands in the stack.
---

# Sharp-Builder Agent Ops — Distilled Skillset

Distilled 2026-12-21 from @sourcetms (Thomas | AI & Work)
reel DgqII0BBqzl (posted 2026-12-07; shortcode verified
against the returned permalink at intake — exact match),
cross-checked the same day against primary sources:
pingdotgg/t3code README and license posture via the
repo record, cursor/agent-trace (spec v0.1.0, RFC,
January 2026, CC BY 4.0), Anthropic's Claude Code docs
page "Orchestrate teams of Claude Code sessions"
(code.claude.com), and the Ronin board in MEMORY.md.
Nothing was installed or run. The reel is a lead
funnel — caption: comment "guide" and an automation
DMs the full list — so every claim in it is a creator
claim until graded below. The guide itself was not
fetched and is not needed: the reel's five habits are
fully stated on camera.

## What the reel actually shows

A talking-head list, ~90 seconds, of five practices
the creator attributes to "the sharpest builders":

1. **Mesh + phone shipping.** Old devices joined into
   a private Tailscale network; commits pushed from a
   phone, "things like T3 from Theo" (T3 Code) as the
   control surface.
2. **Visual returns.** AI results come back as
   screenshots and videos the owner opens on the
   phone, instead of localhost links that require
   sitting down at the dev environment. On-screen
   evidence: a Devin session analysis with a "Test
   recording on Mac OS X virtual environment."
3. **Trace backup.** "Backing up every trace" — a
   history/store of all prompts, the relevant harness
   and environments, and what they were trying to do.
   On-screen evidence: the Agent Trace spec page
   (v0.1.0, RFC, January 2026).
4. **Maintenance automations.** Maintenance prompts
   running overnight or weekly — dependency updates,
   accessibility standards across repos and sites,
   stability ("crashless"). On-screen evidence:
   ChatGPT scheduled tasks.
5. **Bot teams.** Small teams of bots working together
   instead of individual prompts — "a group of Grok
   bots, a group of Devin bots." On-screen evidence:
   Anthropic's "Orchestrate teams of Claude Code
   sessions" docs page.

Internal inconsistency, flagged per the belt: the
narration counts "number one, two, three, five, six"
for five habits — there is no number four. Harmless,
but it marks the piece as loose creator content, not
a spec.

## Claims graded (reel vs source)

- **Tailscale private mesh for your own devices —
  VERIFIED as a real, standard tool.** Zero-trust
  mesh VPN; the on-screen text is Tailscale's own
  positioning ("Maybe don't put it on the public
  internet"). The prevalence claim ("the sharpest
  builders are doing this") is anecdote — UNVERIFIED
  as a population claim, and it doesn't need to be
  true for the pattern to be sound.
- **T3 Code is an open-source control plane for
  coding agents — VERIFIED.** Repo pingdotgg/t3code
  (Theo Browne / Ping.gg), MIT-licensed source,
  created Feb 2026; a local server drives the coding
  harnesses already signed in on your machine
  (Claude Code, Codex, Cursor, OpenCode, others) and
  serves one thread UI to desktop, web, and native
  phone apps, with per-turn diffs/checkpoints and
  one-click PRs. Two carve-outs the reel never
  mentions: (1) MIT covers the CODE only — T3 Tools'
  trademarks/branding are expressly not licensed, so
  a fork must rebrand; (2) away-from-home access is
  sold as **T3 Connect, a managed vendor relay** —
  an egress leg through Ping's cloud. The local
  server itself is genuinely local.
- **AI returning screenshots/videos instead of
  localhost — VERIFIED as a shipped pattern.** Devin
  sessions produce test recordings (the reel's own
  on-screen frame is one); agent products broadly
  return visual proof because a phone can't open
  your localhost. This is a delivery-format choice,
  not a technology claim.
- **Agent Trace — VERIFIED as a real spec, PARTLY
  MISDESCRIBED by the reel.** cursor/agent-trace is
  an open specification (v0.1.0, status RFC, January
  2026, spec text CC BY 4.0, drafted with Cognition
  and Google Jules among the partners) for recording
  AI contributions alongside human authorship in
  version-controlled codebases: a vendor-neutral
  Trace Record (contributor type human/ai/mixed/
  unknown, optional model_id, file + line ranges,
  conversation link, VCS revision), storage
  implementation-defined (sidecar JSONL such as
  `.agent-trace/traces.jsonl`, git notes, or a DB).
  The reel folds it into "back up every trace" —
  but the spec is ATTRIBUTION (which lines, which
  model, which conversation), not backup, and its
  own non-goals exclude legal ownership/copyright.
  Tooling is young: the reference writer does not
  yet emit the spec's content_hash, and line ranges
  drift across later edits. Grade the spec real,
  the maturity early.
- **Maintenance prompts on a schedule — VERIFIED as
  capability.** ChatGPT scheduled tasks exist as
  shown; the same class exists in Claude/cron form.
  The outcome word "crashless" is UNVERIFIED
  marketing — a scheduled prompt updates and checks;
  it does not guarantee stability.
- **Teams of Claude Code sessions — VERIFIED with
  the fine print the reel omits.** Anthropic's docs
  describe agent teams exactly as shown (team lead,
  teammates with own context windows, shared task
  list, mailbox messaging) — AND label them
  **experimental, disabled by default**
  (`CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1`), with
  known limitations around session resumption, task
  coordination, and shutdown. The reel presents a
  preview feature as settled practice. Devin teams
  are a vendor product claim, not independently
  graded here.

## The Ronin gap map (the point of this intake)

Robbie's order on this drop: "Whatever we arnt doing
needs to get done." Graded habit by habit against
the board as it stands 2026-12-21:

1. **Mesh + phone shipping — PARTLY HAVE, with the
   missing leg already named as a wall.** Ronin has
   the Tailscale connector and a DECIDED doctrine
   (2026-12-19): the Launcher owns Headscale/
   Tailscale docking for mobile companions, home
   server is the head. But the head grading FAILED
   Tailscale+Headscale+DERP on PQC/isolation, the
   WireGuard + Rosenpass + coturn substitute verdict
   is still pending, and live companion dock is
   SEAT-WALLED. Phone control today runs through
   the Muse phone→Kingmaker intermediary and voice
   orders — proven — but there is NO phone cockpit
   over local coding threads (thread list, per-turn
   diff, approve-from-phone) of the T3 kind.
   Kingmaker is the intended native surface for
   exactly that; its install/run proof is currently
   blocked at the Mac seat.
2. **Visual returns — DOCTRINE HAVE, SYSTEM NOT.**
   "Show the work, not the summary" is standing law
   and receipts/ artifacts ride chat already. What
   is NOT systematized: a standard PROOF PACKET —
   screenshot or short video of the changed thing
   actually running, phone-readable, attached to
   every code-change receipt — so a change can be
   judged from the phone without opening an
   environment. Today the proof is text receipts and
   shown documents; visual proof is ad hoc.
3. **Traces — STORE HAVE, ATTRIBUTION NOT DOING.**
   The store half is stronger than the reel's:
   memory files, daily notes, receipt files, git
   history — every firing receipts is doctrine.
   The attribution half — Agent Trace records saying
   which lines in a repo came from which model in
   which conversation — is NOT done anywhere in the
   Ronin repos. This is the clearest clean gap in
   the reel.
4. **Maintenance automations — WATCH CLASS HAVE,
   MAINTENANCE CLASS NOT BUILT.** The fleet runs
   watchdogs and watches (vaultd, weights, lane
   checks, investor watch) — silent-unless-event,
   exactly the reel's shape. But no scheduled
   MAINTENANCE run exists: no overnight/weekly pass
   that updates dependencies, checks accessibility
   standards, and stability-checks the active repos
   and sites. The crons watch; nothing maintains.
5. **Bot teams — HAVE, architecture-grade.**
   Subagent lanes, side-chat work lanes, and the
   stack law (Kingmaker → Hermes → OpenBot, NATS
   recipe under governance) are this habit already,
   with governance the reel never mentions. Open
   item is not the pattern but the packaged-grade
   proof (Kingmaker team orchestration untested
   packaged-grade per the lane board). No build
   owed from this reel.

## Build path for the gaps (in order)

1. **Agent Trace sidecar writer (gap 3 — smallest,
   fully local, do first).** A Kingmaker-lane writer
   that appends spec-shaped Trace Records
   (cursor/agent-trace v0.1.0 schema) to
   `.agent-trace/traces.jsonl` in the working repo
   whenever an agent lane edits files: contributor
   `ai`, model_id of the driving brain, conversation/
   job id, files + line ranges at the recorded
   revision. Storage stays LOCAL — traces do not go
   into pushed history of public proof-catalog repos
   (attribution metadata is disclosure; per Robbie's
   repo-access principle it rides member-gated/local
   until he rules otherwise). First proof: one lane
   job on one repo, records validate against the
   published JSON schema, blame-style query answers
   "who wrote this range" from the sidecar.
2. **Proof-packet step (gap 2).** Extend the receipt
   rule (local_receipt_before_claim): a code-change
   receipt is not complete without a visual leg —
   screenshot of the running result, or a short
   capture when motion is the change — rendered
   phone-readable, no localhost URLs. Lane: Kingmaker
   delivery surface. First proof: one shipped change
   whose receipt Robbie judges entirely from his
   phone.
3. **Maintenance cron class (gap 4).** One weekly
   report-only run per active repo on the Kingmaker/
   compiler lane: dependency freshness, accessibility
   checks on the site surfaces, stability/test pass;
   findings land as a flat pass/fail list; FIXES stay
   behind Robbie's tap (maintenance proposes, never
   silently mutates the finished product — cloud/
   agent work stays on isolated trees per doctrine).
4. **Phone cockpit (gap 1 — last, because it rides
   the walls).** Order of operations is fixed by the
   existing walls, not by this reel: (a) compiler
   lane closes the mesh verdict (WireGuard +
   Rosenpass + coturn vs Tailscale/Headscale), (b)
   Launcher live companion dock proven at the seat,
   (c) Kingmaker's own phone surface grows the
   cockpit: thread list, per-turn diff, approve/
   correct from the phone — the T3 feature set,
   native, over Ronin's own mesh. T3 Code itself is
   admissible ONLY as a stopgap evaluation under
   governance: MIT code, self-hosted server, reached
   over Ronin's mesh — T3 Connect relay REFUSED
   (vendor cloud leg), and it does not drive local
   models natively (open models only indirectly via
   a harness like OpenCode), so it can never be the
   Kingmaker surface.

## Sovereign recipe (what to absorb, what to refuse)

- **Absorb the five-habit checklist as an ops audit**
  — mesh, visual returns, traces, maintenance,
  teams — run against the stack quarterly; this
  file is the checklist with grades attached.
- **Absorb the Agent Trace FORMAT** (CC BY 4.0 spec;
  a data format, not a product) via the clean-room
  sidecar writer above. The spec's storage freedom
  is the sovereign-friendly part: our traces live
  where our receipts live.
- **Absorb the proof-packet discipline** — visual
  evidence as a receipt leg, which is Ronin's own
  show-the-work doctrine extended to code changes.
- **Refuse T3 Connect** (managed relay = rented
  cloud between the owner and his own machines) and
  refuse T3 branding in any fork (trademark carve-
  out in its own README).
- **Refuse the funnel** — the "comment guide"
  automation is a lead trap; nothing in this intake
  needed it, and no Ronin surface copies the pattern
  onto the owner's audience without his order.
- **Refuse vendor team surfaces as the control
  plane** (Devin teams, ChatGPT tasks): the habits
  port; the seats don't. Kingmaker governs, per
  stack law.

## Components (each independently callable)

- `ops-habit-audit` — grade any stack (ours or a
  proposed tool's) on the five habits: mesh reach,
  visual returns, trace store + attribution,
  maintenance class, team shape — have / partial /
  not-doing, each with its wall named.
- `trace-record-cut` — emit a spec-shaped Agent
  Trace record for an agent edit (contributor,
  model_id, conversation, ranges, revision) into
  the local sidecar; validate against the v0.1.0
  schema before the job receipts.
- `proof-packet-check` — before a code-change
  receipt is filed: is there a phone-readable visual
  of the result running? No packet, no "done."
- `maintenance-pass-design` — scope a report-only
  scheduled maintenance run (dependencies,
  accessibility, stability) for one repo, fixes
  gated behind the owner tap.

## Rules

- **A habit is not a product.** Every item in the
  reel ports to a native Ronin lane or it doesn't
  port at all; the named tools (Tailscale, T3,
  Devin, ChatGPT tasks) are evidence the habit is
  real, not a shopping list.
- **Attribution ≠ backup ≠ ownership.** Agent Trace
  records who/what wrote a range. It is not a
  backup system and, by its own non-goals, not a
  copyright record. Don't let any of the three words
  stand in for another in a receipt.
- **Experimental means experimental.** A vendor
  docs page is proof a feature exists, not that it
  is settled — check for the experimental/disabled-
  by-default flags before grading any "everyone is
  doing X" claim (Claude Code agent teams, above).
- **The relay is the egress.** Any cockpit, bus, or
  control surface whose remote leg transits the
  vendor's cloud fails the egress row no matter how
  local the rest is (T3 Connect; cf. Synadia Cloud
  in nats-agent-bus).
- **Maintenance proposes, the owner disposes.**
  Scheduled maintenance runs report-only; a
  maintenance prompt that silently rewrites the
  finished product violates the isolated-tree rule.

## Walls / unverified

- Nothing in this intake was installed or run; T3
  Code's behavior is README/docs-grade, Agent Trace
  tooling maturity is source/docs-grade, and the
  build paths above are unproven until their first
  proofs receipt.
- The creator's prevalence framing ("the sharpest
  builders," "smart kids") is ungraded anecdote; the
  comment section was mixed enthusiasm/skepticism
  per stored understanding, and the promised guide
  was not fetched.
- Gap 1's build path inherits the standing walls:
  mesh verdict pending (compiler lane), Launcher
  live dock seat-walled, Kingmaker install/run
  proof blocked at the Mac seat as of 2026-12-21.
- Agent Trace v0.1.0 is an RFC: schema can move;
  pin the version in the writer and re-grade on
  any spec bump.

## Registration

Ronin library: `~/workspace/custom-skills/sharp-builder-agent-ops/`
(indexed in `~/workspace/custom-skills/INDEX.md`, entry #72).
CRM methods registration queued — see
`~/workspace/custom-skills/REGISTRATION-QUEUE.md`; this file
is the distilled source of truth until the CRM entry lands
and points back here.
