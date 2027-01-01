# Eligibility Gate — applied to the scope sheet BEFORE a twin is built

The gate decides whether a program earns a twin
run at all. It is applied to the sealed scope
sheet (`SCOPE-SHEET.md`), and the verdict is
recorded on the sheet. **No gate pass, no twin.
No exceptions, no workarounds** — a NO-GO is
reported as a finding about the program, not
engineered around.

Platform baseline (intake pack, 2026-10-31):
Intigriti's model is automation **permitted,
capped, and identified** — public programs publish
automated-tooling caps of **1–10 requests/sec**,
and exceeding a program's cap draws published
sanctions: invalidated reports, removal from the
program, platform suspension. The platform default
never overrides a program's own text.

## NO-GO conditions (any one = NO-GO)

1. **Scanner / automation ban.** The program's own
   rules text bans automated scanners or automated
   tooling. Absolute NO-GO for this lane — Armor's
   sweep is automated by construction.
2. **Automation silence.** The program page is
   silent on automation where a cap or permission
   would be expected. Silence is not permission:
   NO-GO for autonomous testing until the program
   clarifies in writing (in-account) — the
   standing scope discipline from the intake pack.
3. **Scope ambiguity.** In-scope assets cannot be
   stated exactly (wildcard boundaries unclear,
   tier mapping unreadable, asset list only
   available secondhand). NO-GO until the
   in-account detail resolves it. Aggregator data
   is a lead, never scope.
4. **Safe harbour absent.** No safe-harbour
   statement can be read verbatim from the
   program's own text. Unread ≠ assumed.
5. **Identity requirements unmeetable.** The
   program requires a header, alias, or test-
   account pattern we cannot put on **every**
   request. Identity is part of the authorization;
   partial identity is a rules violation in
   progress (the Help Center: missing a required
   header risks suspension).
6. **Out-of-scope adjacency that cannot be
   fenced.** The in-scope surface is technically
   inseparable from named out-of-scope assets
   (shared endpoints that cannot be filtered by
   the scope sheet's exact asset list), so a twin
   build or a capped validation would foreseeably
   touch out-of-scope ground.

## REDUCED-VALIDATION conditions (GO, with the limit named on the sheet)

1. **Rate cap below full validation needs.** The
   program's cap permits the twin harvest and
   minimal live confirmation but not the full
   live-validation set. → The run proceeds in
   **reduced-validation mode**: the twin sweep is
   unaffected (it never touches the live target),
   live touches are cut to the smallest set that
   confirms or kills each finding, and **the
   limit is named on the scope sheet** (cap value,
   which validations were reduced, which findings
   died unvalidated because of it).
2. **Narrow eligible-class list.** The program
   pays only for a subset of classes. → The twin
   still finds everything (that is Armor's
   method), but only in-list findings are drafted;
   the rest are filed as surface notes, never
   reported.
3. **Test-environment-only programs.** Testing is
   confined to a provided environment (e.g.
   Intigriti's own program: PWN environment via
   program VPN). → GO against that environment
   exactly as scoped; the environment **is** the
   twin's ground truth, and nothing outside it is
   touched at all.

## GO conditions (all must hold)

- Scope sheet sealed, every field read in-account.
- Automation explicitly permitted; cap stated;
  our effective rate = min(program cap, lane dial
  of 1 req/s) is workable for harvest + minimal
  validation, or reduced-validation mode is named.
- Required header/alias identified and configured
  **before** the first request.
- Safe-harbour text on the sheet, verbatim.
- In-scope assets fence cleanly away from the
  out-of-scope list.

## Standing rules the gate enforces downstream

- **Heavy exploitation happens ONLY on the twin.**
  Live touches are minimal demonstrations, on our
  own `@intigriti.me` accounts and our own data
  only, in-rate, identified. Never another user's
  data; never validate a found credential against
  a live service.
- **Backoff law:** on 429/503, back off and ledger
  it. Never evade, never burst "just once."
- **Kill switch:** per-program and global kills
  exist before the first run and are exercised
  without argument (intake-pack dials proposal).
- A program whose terms change mid-engagement is
  re-sheeted and re-gated before the next run.
  Rules change without notice; a stale sheet is
  a NO-GO by definition.
