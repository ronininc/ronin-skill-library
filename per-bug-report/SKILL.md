---
name: per-bug-report
description: "Turns a Scripture Armor findings set (twin-scan / arsenal run output) into submission-ready Intigriti bug reports — ONE report per distinct root cause, never one mega-report. Groups findings by root cause (same root cause in 20 places = one report listing every affected instance; distinct root causes = separate reports), states the grouping decision per finding with no silent merges or splits, and renders each report in the fixed Intigriti template: title, in-scope program/asset, summary, exact reproduction steps, executed-proof evidence, plain-terms impact, severity mapped to the program's bounty table/CVSS with reasoning shown, remediation. A finding without executed proof is flagged NOT SUBMISSION-READY, never dressed up. Every report passes pre-submission checks (in-scope asset, automation permitted, duplicate risk noted, severity matches the program table, evidence attached and timestamped) before it joins the stack. The skill DRAFTS only — the submission tap is always Robbie's; nothing is filed from fixture findings. Companion to armor-intigriti-lane (the lane runs the hunt; this skill converts its findings into the per-report filings the cash register actually pays on). Built 2026-12-20 at Robbie's order."
---

# Per-Bug Report — Armor Findings → Intigriti Reports

Ordered by Robbie 2026-12-20. The reason this skill
exists, in his terms: Intigriti pays **per report**,
and a report is **one root cause**. Armor's sweep
finds everything in one run — but if those findings
are filed as a single "full program report," triage
pays on the one item that matters most and closes
the rest inside it. The run is one; the filings are
per root cause. This skill is the converter between
the sweep and the cash register.

It sits downstream of `armor-intigriti-lane`: the
lane owns program selection, the eligibility gate,
the sealed scope sheet, the twin build, the sweep,
and payout tracking. This skill owns exactly one
stage — **findings → per-root-cause report files** —
and hands a review-ready stack back to the lane.
The submission tap is Robbie's, always (see Hard
Rules).

## 1. Input — an Armor findings set

The input is a findings set from a real Armor run:
a twin-scan report (shape of record:
`~/workspace/stack-completion-2026-12-20/twin-scan/TWIN-SCAN-REPORT.md`),
an arsenal pass record set, or the equivalent raw
lane outputs (per-page lane JSON, model-pass
records, arsenal records, activation table).

A finding, as this skill consumes it, carries:

- **ID and source lane** (file scan / source scan /
  sandbox review / brain lane / arsenal tool /
  manual executed check).
- **What it is** — vulnerability or defect class,
  in plain terms.
- **Where it is** — asset, file/endpoint, line or
  parameter, every known instance.
- **Severity as found** (scanner-assigned or
  analyst-assigned).
- **Evidence** — the proof attached to the finding
  (see the proof standard below).

### The proof standard (inherited from the lane)

A finding is a finding only with **executed proof**:
an offensive module extracted the artifact, a
request/response pair demonstrates the behavior, a
rendered/executed result shows the defect live, or
a named control provably stopped the attempt
(SHIELDED record). **Detection-only output** — a
pattern match, a template hit, a scanner verdict
with no executed demonstration — is a *surface
note*, not a finding.

**Never invent findings.** Nothing enters the
grouping stage that is not in the input set. A
finding whose evidence does not meet the proof
standard is carried through this skill flagged
**NOT SUBMISSION-READY — proof gap**, with the
missing proof named. It is never rewritten,
softened, or dressed up to look ready. A known
false positive in the input (e.g. a source-lane
pattern hit on prose, the twin-scan's S-1) is
carried as **NOT SUBMISSION-READY — false
positive**, with the evidence for that call stated;
it is never silently dropped and never filed.

## 2. Grouping — cluster by root cause

Group the proof-carrying findings by **root
cause**: the single underlying defect whose fix
removes every instance in the group.

- **Same root cause, many places = ONE report.**
  The report lists **every affected instance**
  (every file, endpoint, parameter, URL) inside
  it. Twenty instances do not make twenty reports,
  and they do not make the bounty twenty times —
  they make one report with complete coverage,
  which is what makes it undeniable.
- **Distinct root causes = separate reports**,
  even on the same page, the same endpoint, or in
  the same run. If fixing one leaves the other
  standing, they are two reports.
- **The grouping decision is stated per finding.**
  The output index (§6) records, for every input
  finding: which report it landed in, or its
  not-ready flag — and for every merge, the shared
  root cause in one line; for every split of
  findings a scanner presented together, the line
  that separates the causes. **No silent merges,
  no silent splits.**
- **Pattern findings** (one weakness class across
  distinct locations/components, per the lane's
  dedupe law): the first two valid reports of a
  pattern platform-wide earn full bounty; further
  reports of the pattern are acknowledged, not
  paid. Flag pattern groups in the index so the
  filing sequence is a deliberate choice, never a
  spray.
- Findings against **the scanner itself** (product
  defects, e.g. the twin-scan's P-1/P-2/P-3) and
  findings against **the target** never share a
  report. Product defects are not Intigriti
  material at all — they route back to the Armor
  build, flagged in the index as NOT SUBMISSION
  MATERIAL — wrong register.

## 3. The report template (one report per file)

Each surviving root-cause group becomes **one
file**, named by root cause:
`report-<root-cause-slug>.md` (e.g.
`report-broken-payment-link-construction.md`).
Fixed sections, in this order, none optional —
a section that cannot be filled from the evidence
is filled with the gap stated, and the report is
flagged NOT SUBMISSION-READY until it can be:

1. **Title** — `<Vulnerability> in <asset>`:
   the defect and the affected asset, nothing
   else. (E.g. "Broken payment-link construction
   in armor/checkout.html + armor/status.html".)
2. **Program / asset** — the Intigriti program
   name and the exact in-scope asset(s) from the
   sealed scope sheet this report files against.
3. **Summary** — what the defect is, where it
   lives, and why it matters, in a short paragraph
   a triager can grade without opening the
   evidence.
4. **Steps to reproduce** — exact, numbered,
   drawn from the run's executed proof: the
   requests made, the inputs given, the order.
   Reproducible by a stranger from the steps
   alone; no step that exists only in the
   analyst's head.
5. **Executed-proof evidence** — the proof itself,
   referenced and attached: request/response
   pairs, run logs, extraction artifacts,
   screenshot references, the mirror/grep record —
   each with its **timestamp** and its source
   file in the run output. Evidence is cited, not
   paraphrased into existence.
6. **Impact** — what an attacker actually gains,
   in plain terms: what they can reach, take, or
   break, and who it hurts. No inflated claims —
   the impact stated is the impact the evidence
   demonstrates, nothing past it.
7. **Severity suggestion** — mapped to **the
   program's own bounty table** first (the band
   the table assigns this class/severity), with a
   CVSS vector/score alongside where the program
   uses one. **The reasoning is shown**: which
   table row, which CVSS inputs, and why — so a
   severity dispute is an argument about stated
   premises, not a surprise.
8. **Remediation** — the fix that removes the
   root cause (not a per-instance patch list):
   what to change so every instance in §4's list
   dies with it.

## 4. Pre-submission checks (per report, before it joins the stack)

Every report passes all five, recorded on the
report itself:

- [ ] **In-scope asset?** The asset is on the
      sealed scope sheet for this program and
      hunt. Out-of-scope = the report does not
      exist; the finding routes back to the lane.
- [ ] **Automation permitted?** The program's
      rules allow the automated method that
      produced the finding (the eligibility gate
      already answered this for the program; this
      check confirms the *finding's* method is
      inside what was permitted, rate included).
- [ ] **Duplicate risk noted** — the program's
      known-issues / ineligible list and the
      pattern law checked as far as the sealed
      material allows; the residual duplicate risk
      is stated on the report in one line (first
      submission discipline: a duplicate pays $0,
      so the risk is named, never hidden).
- [ ] **Severity matches the table** — the §7
      suggestion is the program table's band for
      this finding, reasoning shown, not the
      scanner's raw severity carried over.
- [ ] **Evidence attached and timestamped** —
      every claim in §§4–6 traces to an attached,
      timestamped artifact from the run. A claim
      that traces to nothing sends the report back
      to NOT SUBMISSION-READY — proof gap.

A report that fails any check is flagged with the
failed check named. Flags are part of the output,
not an embarrassment to be edited away.

## 5. Hard rules (no exceptions)

- **The submission tap is always Robbie's.** This
  skill prepares reports; it never submits, holds
  no Intigriti credential or session, and contains
  no submit path. The stack it produces is
  review-ready drafts, full stop — same law as
  the lane.
- **Nothing is filed from fixture findings.**
  Findings from fixture targets, test rigs, or
  our own properties (a twin scan of our own site
  is a product test, not a hunt) never become
  Intigriti reports. They may exercise this skill's
  grouping and template as a dry run, labeled
  FIXTURE — NOT FOR SUBMISSION on every file.
- **Never invent findings** (§1). The input set is
  the whole universe of this skill; absence of a
  finding is reported as absence, never filled in.
- **Proof or flag.** Executed proof, or the
  NOT SUBMISSION-READY flag with the gap named.
  There is no third state and no dressing up.
- **Once Robbie files, everything stays inside
  the platform** — triage questions, clarifications,
  disputes are answered in the report thread, in
  Intigriti. No side channels, no public disclosure
  of a filed finding.

## 6. Output

For one findings set, the skill produces, in
`~/workspace/bug-bounty-pipeline/<program>-<date>/reports/`
(dry runs: the run's own folder, labeled FIXTURE):

- **One report file per root-cause group** —
  `report-<root-cause-slug>.md`, template of §3,
  checks of §4 recorded on it.
- **`REPORT-INDEX.md`** — the one-page index of
  the set:
  - report count (ready vs not-ready),
  - one line per report: title, severity band,
    instance count, READY or NOT SUBMISSION-READY
    with the reason,
  - the **grouping ledger**: every input finding →
    its report or its flag, merges and splits with
    their one-line reasons (§2),
  - the not-submission-material list (product
    defects, out-of-scope items) and where each
    was routed.

The index is the page Robbie reviews; the report
files are what he files, one tap each.

## Files in this skill

- `SKILL.md` — this converter, end to end.

Companions (owned by `armor-intigriti-lane`, read
alongside, never duplicated here): `SCOPE-SHEET.md`
(the sealed program format the §4 scope check reads),
`ELIGIBILITY-GATE.md` (the automation/scope gate),
`FINDINGS-TO-REPORT.md` (the lane's converter notes
and pre-submit checklist this skill operationalizes),
`PAYOUT.md` (what happens after Robbie's tap).
