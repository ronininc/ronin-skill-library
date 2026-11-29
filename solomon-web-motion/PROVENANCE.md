```yaml
name: solomon-web-motion
description: "Solomon-disciplined house version of the official GSAP and Motion skill packs - animation on live sites and apps with GSAP (tweens, timelines, ScrollTrigger, plugins, React and Vue cleanup) and Motion (springs, layout, exit, gestures), each rule backed by a runnable proof. Use for any site or app animation, scroll effect, page transition, hover or gesture motion, or when reviewing animation code, even if no library is named."
path: ~/.claude/skills (Claude account skill, anthropic-skills plugin)
source: Clean-room remake, under `app-remake-belt`, of the vendor skill packs greensock/gsap-skills (8 skills, MIT) and motiondivision/ai-kit (7 skills, MIT claimed in its README, no license file); no vendor text reproduced. By Claude, 2026-11-29
date_added: 2026-11-29
category: solomon-capability
```
SKILL.md copied from the Claude account copy on 2026-11-29, then revised the same day after code review on pull request #11: the proof now checks each engine only when it is installed, so a Motion-only or GSAP-only project gets a report where the first version crashed. The same edits were proposed for the account copy; until they are saved there, this copy is ahead of it. Edit both copies together.

Proof evidence in the file is from a cloud Linux sandbox on 2026-11-29 (33 PASS, 0 FAIL; negative control failed as designed). It is UNVERIFIED on any other machine until `scripts/solomon-web-motion-proof.mjs` runs there. Corrects two upstream errors found by review-mining the vendor issue lists and proven here: the timeline default position and the `refreshPriority` direction.
