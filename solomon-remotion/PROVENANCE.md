```yaml
name: solomon-remotion
description: "Solomon-disciplined house version of the official Remotion skill pack - React video with Remotion (compositions, frame-driven animation, timing props, media, transitions, captions, fonts, parameters, rendering, licensing), each rule backed by a runnable proof and an operator-declared license tier. Use for any Remotion project, React-based or data-driven video, batch render, or review of Remotion code."
path: ~/.claude/skills (Claude account skill, anthropic-skills plugin)
source: Clean-room remake, under `app-remake-belt`, of the vendor skill pack remotion-dev/skills (14 skills, no license file in the repo); no vendor text reproduced. By Claude, 2026-11-29
date_added: 2026-11-29
category: solomon-capability
```
SKILL.md copied from the Claude account copy on 2026-11-29, then revised the same day after code review on pull request #11: the proof now reads each `interpolate()` call on its own, so an unclamped call followed by a clamped one fails where the first version passed it. The same edits were proposed for the account copy; until they are saved there, this copy is ahead of it. Edit both copies together.

Proof evidence in the file is from a cloud Linux sandbox on 2026-11-29 (19 PASS, 0 FAIL, license tier on CONFIG-HOLD; two real renders). Rendered with that sandbox's Chrome, not Remotion's bundled browser, whose download was blocked there. UNVERIFIED on any other machine. The Remotion license tier is an operator declaration: free up to 3 employees, paid above.
