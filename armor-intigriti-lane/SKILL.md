---
name: armor-intigriti-lane
description: The Armor → Intigriti lane — Scripture Armor's digital-twin method run inside Intigriti's rulebook for paid bug-bounty findings. Armor does NOT hunt bug-by-bug: it builds a digital twin of an in-scope target and finds ALL findings in ONE run inside the twin, with executed extraction proof. Intigriti is the rulebook (scope, rate caps, identity headers, safe harbour) and the cash register (validation, bounty, payout) around that run. The lane covers: program selection → eligibility gate → scope sheet → twin build → one-run sweep → findings triage → report drafting → ROBBIE SUBMITS (the submit tap is his, always) → payout tracking. Built 2026-12-18 at Robbie's order from the verified intake pack at ~/workspace/bug-bounty-pipeline/intigriti-2026-10-31/INTAKE-PACK.md. Submission automation is FORBIDDEN in this lane — drafting only; nothing here holds an Intigriti session or a submit path.
---

# Armor → Intigriti Lane

Ordered by Robbie 2026-12-18. Source facts: the
2026-10-31 intake pack (Intigriti's own public
pages + Help Center, read fresh that day) and the
Armor behavior spec (`~/memory/topics/scripture-armor.md`).
Any platform fact not in the intake pack is marked
UNVERIFIED in this lane's files — never asserted.

## The method (Robbie's correction, 2026-12-18)

Scripture Armor does not hunt bug-by-bug. It builds
a **digital twin** of the target and finds **all
findings in one run inside the twin**, with
**executed extraction proof** — an offensive module
extracts the artifact, or a named control provably
stops it (SHIELDED). Detection-only is a surface
note, never a finding. Template matches without
artifacts are not confirmed breaches.

Intigriti wraps that run in two things:

1. **The rulebook** — the program's scope, rate
   caps, identity requirements, and safe-harbour
   terms are part of the authorization itself.
   Exceeding a cap is a rules violation with
   published sanctions (invalidated reports, removal
   from the program, platform suspension).
2. **The cash register** — triage, validation,
   bounty award, payout. Validation is measured in
   working days to weeks; submission → money is
   weeks, never days (see PAYOUT.md).

## The lane, stage by stage

### 0. Owner acts (Robbie only, before any hunt)

Nothing in this lane can substitute for these —
the connector doc and the intake pack agree:

- Intigriti account in his name; **2FA enabled**
  (required by programs; Adobe's page states it).
- **Onfido ID check passed.** Since the platform's
  2026-10 change, ID verification gates
  **submission** on public bounty programs, not
  just payout. Max three attempts per user.
- **Payout method set** at Preferences > Payment
  info (see PAYOUT.md — Wells Fargo wire is the
  lane default per Robbie's 2026-12-18 direction;
  PayPal is the documented fallback).
- Until these exist, no report can even be filed.
  Status as of 2026-12-18: account exists
  (hoid_dismas), password recovered and vaulted,
  2FA re-enrollment on the Pixel is Robbie's
  in-progress act; Onfido and payout status are
  his to confirm in-account.

### 1. Program selection

- Start from **public programs** — no invitation or
  waiting period. Private programs arrive by
  invitation off track record; they are not a
  starting lane.
- Known-quantity first hunts from the intake pack:
  **Adobe Public** (Tier 1 $150–$15,000; Tier 2
  $100–$10,000; Tier 3 $75–$5,000) and **Intigriti's
  own program** (top tier €50–€13,337; testing on
  its PWN test environment via program VPN; cap
  10 req/s; header `X-Intigriti-Username`;
  published validation clock 2–15 working days).
- Prefer: wide in-scope surface, a published bounty
  table, automation explicitly permitted with a
  stated cap, verbatim safe-harbour text present.
- A program is a candidate only — it earns a run
  by passing the eligibility gate (stage 2).

### 2. Eligibility gate (BEFORE any twin is built)

Apply `ELIGIBILITY-GATE.md` to the scope sheet.
The gate is absolute: **scanner ban = NO-GO;
rate cap below validation needs = NO-GO or
reduced-validation mode with the limit named;
scope ambiguity = NO-GO until clarified.** No
twin is built for a NO-GO program. The gate
verdict is recorded on the scope sheet.

### 3. Scope sheet (BEFORE anything runs)

Read the program's **in-account** full detail —
never the public preview alone, never an
aggregator — into the fixed format in
`SCOPE-SHEET.md`, and seal it (snapshot + sha256)
before any traffic. Public pages do not expose
everything (Adobe's per-asset scope table, exact
req/s cap, and safe-harbour wording were all
IN-ACCOUNT READ REQUIRED in the intake pack).
Rules change without notice; that is why the
sheet is re-read and re-sealed per hunt, not
trusted from an old copy.

### 4. Twin build

- The twin is built from **in-scope assets only**,
  from material the scope sheet authorizes
  (publicly served bundles/source, the program's
  own test environment where one is provided —
  e.g. Intigriti's PWN environment).
- Harvest discipline from the intake runbook:
  static reads only, identity on every request
  (`@intigriti.me` test identity where accounts
  are needed; the program's required header), at
  or under the stricter of the program cap and
  our own dial. Every fetched artifact receipted
  (URL, sha256, fetched-at, size, scope-sheet ref).
- No form submissions, no state changes, no
  fuzzing against the live target in this stage.

### 5. One-run sweep (inside the twin)

- Armor's full finding run executes **inside the
  twin**: the default-on trio's reach plus the
  offensive modules, full chain, plug → retest
  where a fix is being proven.
- Every finding carries its **executed extraction
  proof** from the twin run, or the SHIELDED
  record naming the control that stopped it.
  Detection-only output is filed as a surface
  note and never promoted to a finding.
- **Heavy exploitation happens ONLY on the twin.**
  The live target is touched only in stage 6.

### 6. Live validation (minimal, in-rate, identified)

- A twin finding earns a live touch only where
  the program's rules require or allow live
  confirmation, and only the **minimal
  demonstration** those rules permit — on **our
  own `@intigriti.me` accounts and our own data
  only**. Never another user's data. Never
  validate a found credential against a live
  service.
- Every live request stays **at or under the
  program's rate cap** and carries the program's
  required identity — `X-Intigriti-Username:
  hoid_dismas` where the program requires that
  header (Intigriti's own program does; check the
  scope sheet for each program — the Help Center
  is blunt that missing a required header risks
  suspension).
- No demonstration the rules permit = the finding
  does not become a report. It dies at this gate
  and is counted.

### 7. Findings triage

- **One root cause = one finding**, however many
  endpoints or parameters express it (Adobe's
  page states this dedupe law verbatim). A
  weakness **pattern** across distinct
  locations/components: the first two valid
  reports platform-wide earn full bounty; further
  reports of the pattern are acknowledged, not
  paid — so pattern findings are sequenced
  deliberately, never sprayed.
- Findings are checked against the program's
  ineligible list before drafting (theoretical
  issues with no realistic exploit scenario,
  self-XSS, missing headers/cookie flags, blind
  SSRF without proven business impact, out-of-date
  software without a PoC, etc. — the exact list
  lives on the scope sheet, per program).
- Duplicates of an already-known issue pay $0.
  First-report discipline beats volume.

### 8. Report drafting

Convert surviving findings with
`FINDINGS-TO-REPORT.md`. Each draft carries:
title, vulnerability type, affected endpoint,
reproduction steps drawn from the twin run's
executed proof, impact, evidence, the
program-specific required fields (Adobe requires
**the researcher's testing IP address** in the
report), and the expected bounty band from the
program's table. Drafts are stacked for Robbie's
review. **Nothing in this lane submits.**

### 9. Robbie submits (his tap — absolute)

Submission of bug bounty reports is the user's
tap (connector limit, restated as lane law). The
lane's job ends at a review-ready draft stack.
On his submission, record the receipt: report ID,
timestamp, program, finding ref → the payout
ledger (stage 10).

### 10. Payout tracking

Per `PAYOUT.md`. Track per report: submitted →
under validation → validated / duplicate /
ineligible → bounty awarded → balance ≥ €50
minimum → payout executed → landed at Wells
Fargo. Validation clocks from the intake pack:
Intigriti's own program publishes Exceptional /
Critical 2 working days, High 5, Medium / Low 15,
after platform verification; Adobe publishes no
equivalent table in its public text (UNVERIFIED
in-account) — plan in weeks. Late validation on
Intigriti's own program may earn a €25 bonus;
requested fix-verification retests pay up to €50.

## Hard rules (no exceptions in this lane)

- **No submission automation.** Drafting only.
  No component of this lane holds an Intigriti
  credential, session, or submit path.
- **No out-of-scope touch.** Not for the twin,
  not for validation, not "just to check."
- **No cap is ever exceeded** — the effective rate
  is always the stricter of the program cap and
  our dial (intake-pack dial proposal: 1 req/s).
  On 429/503: back off, ledger it, never evade.
- **Identity is part of the authorization** —
  required headers/aliases are configured before
  the first request, not remembered mid-run.
- **Connector reality:** the custom.intigriti
  connector's GraphQL endpoint is UNVERIFIED
  (bare 404 on 2026-10-31, with and without the
  credential). Until its endpoint is verified
  from a signed-in web session, the lane treats
  the connector as unusable for reads too — all
  program facts come from the sealed scope sheet,
  not from API calls.

## Files in this skill

- `SKILL.md` — this lane, end to end.
- `SCOPE-SHEET.md` — the fixed program format,
  filled before anything runs.
- `ELIGIBILITY-GATE.md` — the go/no-go checklist
  applied before a twin is built.
- `FINDINGS-TO-REPORT.md` — the twin-findings →
  Intigriti-report converter + pre-submit checklist.
- `PAYOUT.md` — the cash-out runbook (Wells Fargo
  wire default, €50 minimum, PayPal fallback).

## Standing walls

- Onfido, 2FA, and payout setup are Robbie's own
  acts in the web app; the lane waits on them.
- X Money and Cash App are **not** Intigriti
  payout methods (intake pack §1.3). Robbie's
  2026-12-18 rails (X Money, Cash App, Wells
  Fargo) resolve to: **Wells Fargo wire** for
  Intigriti money; X Money / Cash App stay
  Ronin's client rails, untouched by this lane.
- Program rules change without notice — a scope
  sheet older than the current hunt is stale by
  definition.
