# Wiring the belt into a host system

The belt owns the 11 agents. The host system owns the gates. Map each step to whatever plays that role in your system before the first run.

| belt step | what the host system must provide |
|---|---|
| Tier triage (hardware-bound or data-moat stops the belt) | An owner-only way to record the need; the triage verdict goes in `behavior-spec.md` |
| 1 Reverse Engineer (clean-room behavior spec) | A quarantined record of the observed mechanism. It never fetches the source URL and never executes anything |
| 2-6 Architect, Designers, Builder, Backend | A skill or module template that builds against the system's real interfaces |
| 7 QA Tester | A self-contained proof run; numbers are measured, never simulated |
| 8 Inspector | A safety screen and a quality score for the candidate |
| 9 Entrepreneur | Public reviews only, with honest counts; output is `review-gaps.md` |
| 10 Tech Lead (license check on every import) | A license gate: permissive may stage automatically, copyleft goes to the owner for review |
| 11 Deployer | Activation only after the operator confirms, with a separate check before full rollout |

Example output: `openart-demo-run/behavior-spec.md` and `openart-demo-run/review-gaps.md` (steps 1 and 9; no build started).
