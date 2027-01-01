# Findings → Report Converter

How one twin-run's findings become Intigriti
reports. Input: the Armor one-run sweep output
(findings with executed extraction proof, SHIELDED
records, surface notes). Output: a stack of
review-ready report **drafts**. This converter
never submits — submission is Robbie's tap
(SKILL.md stage 9).

## Step 1 — Split the run output

| Run output | Disposition |
|---|---|
| Finding with executed extraction proof | → Step 2 |
| SHIELDED record (named control stopped it) | Not a report. Filed with the run record; it is proof the target's control worked. |
| Detection-only / template match, no artifact | Surface note. Never a finding, never a report. |
| Finding whose proof died at live validation (stage 6) | Dead. Counted in the run record, not drafted. |

## Step 2 — Root-cause grouping (dedupe law)

**One root cause = one report**, however many
endpoints, parameters, or assets express it.
Adobe's program page states the law verbatim:
a single root cause reachable via multiple
parameters/endpoints is one finding, one bounty;
duplicates pay $0.

- Group findings by root cause, not by URL.
- A weakness **pattern** across distinct
  locations/components is grouped as one pattern
  family. Platform rule (Adobe's page): the
  **first two valid reports** of a pattern — by
  submission time, across **all** researchers —
  each earn a full bounty at assessed severity;
  further reports are acknowledged (Hall of Fame
  points) but **not paid**. Consequence for
  drafting: a pattern family is drafted as at
  most a deliberate first report (plus a second
  only where the locations are genuinely distinct
  components), with the expectation line in the
  draft stating the first-two rule. Never spray a
  pattern as N reports.
- Cross-tenant / cross-organization variants are
  **not** merged into the base finding where the
  program pays them separately (Adobe: cross-
  tenant ATO pays full bounty at assessed
  severity; same-tenant ATO technique bonuses are
  discretionary — record the program's exact text
  from the scope sheet and draft to it).

## Step 3 — Eligibility filter

Drop (do not draft) any grouped finding that is:

- On the program's **ineligible list** (scope
  sheet, verbatim). Recurring platform examples
  from Intigriti's own program: theoretical issues
  with no realistic exploit scenario; self-XSS;
  missing security headers / cookie flags;
  low-impact CSRF; username/email enumeration;
  email bombing; blind SSRF without proven
  business impact; subdomain takeover without
  actually taking over; out-of-date software
  without a proof-of-concept; DoS/DDoS and
  brute-force classes; spam / social engineering /
  physical intrusion.
- A **known issue / likely duplicate** — flag it
  in the draft stack as duplicate-risk rather
  than drafting it clean; Robbie decides with
  eyes open.
- Outside the program's eligible-class subset in
  a reduced-validation engagement (gate verdict).

## Step 4 — Draft each report

Fixed fields, in order:

1. **Title** — vulnerability class + affected
   asset + root cause, one line.
2. **Vulnerability type** — the program's own
   class vocabulary where it publishes one.
3. **Affected endpoint / asset** — must match an
   in-scope asset **verbatim** from the scope
   sheet. If it doesn't match, stop: the finding
   is out-of-scope and is not drafted.
4. **Reproduction steps** — drawn from the twin
   run's **executed proof**: the exact steps the
   module ran, the artifact it extracted, and the
   minimal live-validation demonstration (stage
   6) with its timestamps. Enough detail for the
   program to reproduce and validate — Adobe's
   page makes reproducibility a reward-eligibility
   condition.
5. **Impact** — what the crossing actually
   reaches (Armor's metric is the crossing:
   penetration is the failure; "nothing taken" is
   subordinate, never the lead). Business impact
   stated concretely, not theoretically —
   theoretical-only reports are ineligible on
   this platform.
6. **Evidence** — the extraction artifact (or its
   sealed reference), request/response captures
   from the twin run and the live validation,
   screenshots where they add proof.
7. **Program-required fields** — from the scope
   sheet. Known example: **Adobe requires the
   researcher's testing IP address in the
   report.** Check the sheet for every program;
   a missing required field is a defective draft.
8. **Expected bounty band** — severity (Step 5)
   mapped to the program's bounty table on the
   scope sheet, stated as a range, labeled an
   expectation, not a promise.

## Step 5 — Severity mapping

- Score with the program's stated method where it
  publishes one (Intigriti's own program scores
  **CVSSv4 with a business-impact modifier**).
- Map to the scope sheet's bounty table by the
  asset's tier. Scope is determined by affected
  asset + demonstrated impact (Adobe's rule;
  IMS-classified exception on its sheet).
- Severity is an assessment proposal — the
  program's triage sets the final severity and
  the bounty. The draft says so.

## Step 6 — Pre-submit checklist (every draft, every box)

- [ ] Affected asset matches the scope sheet's
      in-scope list **verbatim**.
- [ ] Root cause grouped; not a duplicate of
      another draft in this stack or a known issue.
- [ ] Proof was **executed** (artifact extracted
      on the twin), not inferred from a template
      match.
- [ ] Live validation, where performed, stayed
      within the program's rate cap and carried
      the required identity header on every
      request.
- [ ] Live validation touched **only our own**
      `@intigriti.me` accounts and our own data.
- [ ] No out-of-scope asset, endpoint, or data
      was touched at any stage.
- [ ] All program-required fields present
      (testing IP where the program requires it).
- [ ] Class is on the program's eligible list.
- [ ] Reproduction steps are complete enough for
      the program to validate without asking.
- [ ] Draft is in Robbie's review stack.
      **Submission is his tap. This checklist
      never submits anything.**
