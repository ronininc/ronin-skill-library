# Scope Sheet — [PROGRAM NAME]

The fixed format a program is read into **before
anything runs** — before the eligibility gate,
before a twin, before a single live request.
Source: the program's **in-account** full detail
on app.intigriti.com, snapshotted in full and
sha256-sealed at read time. Public previews and
aggregator listings are leads, never scope.

Fill every field. A field that cannot be read is
recorded as **IN-ACCOUNT READ REQUIRED** or
**UNVERIFIED** — never filled from memory, never
assumed from another program.

---

## Seal

| Field | Value |
|---|---|
| Program name | |
| Program URL (in-account) | |
| Read date / time | |
| Read by | |
| Snapshot file | |
| Snapshot sha256 | |
| Sheet version | 1 |

## Program basics

| Field | Value |
|---|---|
| Company / program owner | |
| Managed by Intigriti? | yes / no |
| Public or private | |
| Currency (USD / EUR) | |
| 2FA required on account? | |
| ID verification (Onfido) required to submit? | |

## In-scope assets (exact — copy verbatim)

One row per asset, exactly as the program prints
it. Wildcards copied as wildcards. No paraphrase.

| # | Asset (verbatim) | Type | Tier |
|---|---|---|---|
| 1 | | | |
| 2 | | | |

## Out-of-scope (copy verbatim)

| # | Asset / class (verbatim) |
|---|---|
| 1 | |
| 2 | |

## Eligible / ineligible vulnerability classes

- Eligible (verbatim list or summary with the
  verbatim text in the snapshot):
- Ineligible (verbatim list or summary with the
  verbatim text in the snapshot):

## Bounty table by severity

| Severity | Tier 1 | Tier 2 | Tier 3 | Tier 4 (if any) |
|---|---|---|---|---|
| Exceptional | | | | |
| Critical | | | | |
| High | | | | |
| Medium | | | | |
| Low | | | | |

Reward-policy notes (dedupe law, pattern rule,
first-report rule, bonuses, retest pay — verbatim
where the program states them):

>

## Testing requirements (the authorization itself)

| Field | Value |
|---|---|
| Automated tooling max rate (verbatim, e.g. "Automated tooling max. N requests /sec") | |
| Scanner / automation rules (verbatim text) | |
| Required request header (e.g. `X-Intigriti-Username: {Username}`) | |
| `@intigriti.me` test-account usage (required / not applicable / optional) | |
| User-agent rule | |
| Test environment provided? (e.g. PWN environment, VPN) | |
| Testing IP must be reported? | |

## Safe harbour (verbatim — full text, no summary)

>

## Validation / response clocks (as published)

| Severity | Published clock |
|---|---|
| Exceptional | |
| Critical | |
| High | |
| Medium | |
| Low | |

(If the program publishes none: record
**UNVERIFIED — not published on the program page**.)

## Gate verdict (filled by ELIGIBILITY-GATE.md)

| Field | Value |
|---|---|
| Verdict | GO / REDUCED-VALIDATION / NO-GO |
| Named limits (if reduced) | |
| Gate applied by / date | |
