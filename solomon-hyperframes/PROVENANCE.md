```yaml
name: solomon-hyperframes
description: "Solomon-disciplined house version of the official HyperFrames skill pack - HTML rendered to deterministic MP4 with the HyperFrames CLI (composition contract, GSAP timelines, scenes, media, captions, registry blocks, check, snapshot, render), each rule backed by a runnable proof, with telemetry, sign-in and spend held for the operator. Use for any HyperFrames project, HTML-to-video job, promo, explainer, captioned clip or motion graphic rendered from a web page."
path: ~/.claude/skills (Claude account skill, anthropic-skills plugin)
source: Clean-room remake, under `app-remake-belt`, of the vendor skill pack in heygen-com/hyperframes (9 skills, Apache-2.0); no vendor text reproduced. By Claude, 2026-11-29
date_added: 2026-11-29
category: solomon-capability
```
SKILL.md copied from the Claude account copy on 2026-11-29, then revised the same day after code review on pull request #11: the `data-no-timeline` exemption now applies only to the composition that carries it, and snapshots and the render are accepted only when freshly produced by a command that succeeded. The same edits were proposed for the account copy; until they are saved there, this copy is ahead of it. Edit both copies together.

Proof evidence in the file is from a cloud Linux sandbox on 2026-11-29 (22 PASS, 0 FAIL with a full render of a two-scene project; negative control failed as designed). UNVERIFIED on any other machine. HyperFrames usage telemetry is on by default; the proof holds until the operator turns it off or accepts it.
