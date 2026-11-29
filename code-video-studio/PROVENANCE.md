```yaml
name: code-video-studio
description: "House method for making a video in code and rendering a real MP4 - motion graphics, promos, explainers, title cards, kinetic type, captions, social clips. Picks the animation library (GSAP, Motion, anime.js, Theatre.js) and the renderer (HyperFrames, Remotion, Motion Canvas, FFmpeg). Use whenever a video, animation, reel or motion graphic is to be built from code or HTML, even if no library is named."
path: ~/.claude/skills (Claude account skill, anthropic-skills plugin)
source: X thread by Dumble (@Y0urDumble) https://x.com/Y0urDumble/status/2126764498581131625 (2026-11-28, "16 free GitHub repos"), MOTION and RENDER groups; distilled from the repos themselves (GSAP, Motion, anime.js, Theatre.js, Remotion, HyperFrames, Motion Canvas, FFmpeg) by Claude
date_added: 2026-11-29
category: content-studio
```
SKILL.md copied unchanged from the Claude account copy on 2026-11-29. Edit both copies together.

Router for the set: it picks the animation library and the renderer, then hands depth to `solomon-hyperframes`, `solomon-remotion` and `solomon-web-motion`. Tested 2026-11-29 in a cloud sandbox: a GSAP + Three.js page captured frame by frame to MP4, a HyperFrames check and render, and every FFmpeg command in the file. Remotion rendering and Motion Canvas were not run for this file.
