---
name: "code-video-studio"
description: "House method for making a video in code and rendering a real MP4 - motion graphics, promos, explainers, title cards, kinetic type, captions, social clips. Picks the animation library (GSAP, Motion, anime.js, Theatre.js) and the renderer (HyperFrames, Remotion, Motion Canvas, FFmpeg). Use whenever a video, animation, reel or motion graphic is to be built from code or HTML, even if no library is named."
---

# Code Video Studio

Source: "16 free GitHub repos" thread by Dumble (@Y0urDumble, X, Nov 28 2026), MOTION and RENDER groups, distilled from the repos themselves and their official agent skills. Checked 2026-11-29 against: gsap 3.15.1, motion 14.14.0, animejs 4.5.0, @theatre/core 0.7.2, hyperframes 0.9.106, remotion 4.0.547, @motion-canvas/core 3.17.2. These move fast; when a command here fails, read the tool's `--help` before guessing.

Sister skills: `web-3d-studio` (3D scenes), `ai-clip-studio` (generated footage). The `video-making` skill holds the render discipline (look at stills first, one full render per request); read it too.

## The one rule: a frame is a function of time

A renderer does not play the page. It jumps to frame 0, takes a picture, jumps to frame 1, and so on, often out of order and across several workers. Anything that depends on how much real time has passed draws the wrong picture. So every visible value has to be computable from the time `t` alone.

What breaks renders, and the replacement:

| Breaks | Use instead |
| --- | --- |
| `requestAnimationFrame` loop or `Date.now()` as the clock | a `renderAt(t)` function or a paused timeline that is seeked |
| CSS `transition`, autoplaying CSS `animation`, Tailwind `animate-*` | a tween on the timeline |
| `Math.random()` | a seeded PRNG (mulberry32), same seed every run |
| `repeat: -1` | a finite repeat sized to the video length |
| fetching data or fonts while rendering | files in the project folder |
| calling `play()` on video or audio | let the renderer place media by time |

Test it the cheap way: seek to 2.0 s, then 0.5 s, then 2.0 s again. The two pictures at 2.0 s have to match.

## Pick the renderer

| Renderer | Pick it when | License | Notes |
| --- | --- | --- | --- |
| HyperFrames (default) | Plain HTML/CSS plus a GSAP timeline; fastest path from idea to MP4; no build step | Apache-2.0 | Has a `check` gate that finds most mistakes. Needs Node 22+ and FFmpeg. |
| Remotion | The project is already React, or the video is data-driven from props, or needs its mature Lambda rendering | Remotion License: free for individuals, for-profit companies of up to 3 employees and non-profits; larger companies buy a company license | Animations use `useCurrentFrame()`, not GSAP or CSS. |
| Motion Canvas | Vector explainers and diagrams timed to a voiceover, written as TypeScript generators with a live editor | MIT | Quiet repo (last commit July 2026). Render from its editor. |
| Bare capture (below) | No framework wanted, a one-off page, or a locked-down machine | your own script | Headless Chrome screenshots piped to FFmpeg. |

Ask which one only if the person already has a project in one of them; otherwise take HyperFrames.

## Pick the animation library

| Library | Good at | In a rendered video |
| --- | --- | --- |
| GSAP (default) | Timelines, sequencing, text splitting, SVG morph and draw, motion paths | Best fit: build one paused timeline and seek it. |
| anime.js v4 | Small and fast, staggers, SVG | Works: `createTimeline({ autoplay: false })`, then `.seek(ms)`. Times are milliseconds. |
| Motion (was Framer Motion) | React and Vue UI: springs, layout and shared-element transitions, gestures, scroll | Made for live sites and apps, not for frame-by-frame renders. In Remotion use `interpolate()` instead. |
| Theatre.js | A keyframe editor in the browser, for hand-tuning curves visually | Seek with `sheet.sequence.position = t`. Public repo has been frozen since April 2024 (v0.7.2; 1.0 is being built privately), so use it only when the person wants to drag keyframes themselves. |

GSAP is free including commercial use and every plugin (SplitText, MorphSVG, DrawSVG, MotionPath and the rest) ships in the public `gsap` npm package. No Club membership, no auth token, no private registry: instructions that mention those are out of date. It is GreenSock's own no-charge license, not an open-source one, so read gsap.com/standard-license before bundling GSAP inside a product that is itself sold.

Imports that are current:

```js
import gsap from "gsap";                       // plugins: import { SplitText } from "gsap/SplitText"; gsap.registerPlugin(SplitText)
import { animate, createTimeline, stagger } from "animejs";   // v4: named ES imports, no default export
import { motion } from "motion/react";         // not "framer-motion"
import { animate } from "motion";              // vanilla JS
```

## GSAP for video, in brief

```js
const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
tl.fromTo("#title", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8 }, 0.2)   // third argument = start time in seconds
  .fromTo("#bar", { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: "expo.out" }, 0.5)
  .addLabel("outro", 4);
tl.time(1.25);   // seek
```

- Place tweens at absolute seconds. Relative forms exist (`"+=0.5"`, `"<"` same start as the previous tween, `"<0.2"`), but absolute times survive edits.
- Use `fromTo` and set start states in the tween, not in CSS. Stacked `from()` tweens on one property fight each other.
- Animate `x`, `y`, `scale`, `rotation`, `opacity`. Avoid `left`, `top`, `width`, `height`.
- Eases: `power1` to `power4`, `expo`, `circ`, `sine`, `back`, `elastic`, `bounce`, each with `.in`, `.out`, `.inOut`; `"none"` is linear. Entrances `.out`, exits `.in`.
- `stagger: 0.06` beats writing one tween per element.
- A `span` needs `display: inline-block` before a transform shows.
- Measure layout once before building tweens, never inside `onUpdate`.

## Path A: HyperFrames

```bash
npx hyperframes init my-video --skip-skills
cd my-video
npx hyperframes telemetry disable          # usage telemetry is on by default; DO_NOT_TRACK=1 also turns it off
npx hyperframes lint                       # while writing
npx hyperframes check --json               # the gate: lint, runtime, layout, contrast
npx hyperframes snapshot --at 0.5,2,4      # PNGs under .hyperframes/artifacts/snapshots/ - look at them
npx hyperframes preview                    # browser editor for the person
npx hyperframes render --quality draft -o out.mp4    # then: looks, delivery
```

`index.html` is the video. The shape that passes `check`:

```html
<div id="root" data-composition-id="main" data-start="0" data-duration="6" data-width="1920" data-height="1080">
  <h1 id="title" class="clip" data-start="0" data-duration="6" data-track-index="0">Launch day</h1>
  <video class="clip" data-start="0" data-duration="6" data-track-index="1" src="assets/intro.mp4" muted playsinline></video>
  <audio id="music" data-start="0" data-duration="6" data-track-index="2" data-volume="0.5" src="assets/music.wav"></audio>
</div>
<script>
  const tl = gsap.timeline({ paused: true });
  tl.fromTo("#title", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8 }, 0.2);
  window.__timelines["main"] = tl;   // register after the tweens are added
</script>
```

- The root's `data-duration` (seconds) is the video length. Every timed element gets `class="clip"`, `data-start`, `data-duration`.
- Register the timeline last. Registering before the tweens exist renders blank.
- Do not tween `display` or `visibility` on a `.clip` element; animate a child.
- A `video` keeps its sound only with `data-has-audio="true"`, otherwise mark it `muted`. Every `audio` needs an `id`.
- Asset paths are `assets/...` with no leading slash.
- Canvas, Three.js, p5: draw inside `window.addEventListener("hf-seek", (e) => renderAt(e.detail.time))`.
- The scaffold loads GSAP from a CDN. On a machine with no open internet, copy `node_modules/gsap/dist/gsap.min.js` into `assets/` and point the script tag there.
- `npx hyperframes catalog` and `npx hyperframes add <name>` install ready-made transitions, captions, charts and overlays as editable source. Look there before hand-building a named effect.
- `npx hyperframes doctor --json` says what is missing. Chrome missing: `npx hyperframes browser ensure`.

Tested here: `check` passed and a 3 s 1920x1080 30 fps file rendered. On a server with no GPU it took about 4 minutes (software GL, screenshot path); a laptop with a GPU is far quicker.

## Path B: Remotion

```bash
npx create-video@latest --yes --blank --no-tailwind my-video   # Node 20.19+, 22.13+ or 24+
cd my-video && npx remotion studio                             # live preview
npx remotion compositions                                      # list ids
npx remotion render MyComp out/video.mp4 --props=./props.json  # always pass the composition id
```

```tsx
import { Composition, useCurrentFrame, useVideoConfig, interpolate, Easing, Sequence } from "remotion";

const Title = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = interpolate(frame, [0, 0.8 * fps], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  return <h1 style={{ opacity }}>Launch day</h1>;
};
// in Root: <Composition id="MyComp" component={Title} durationInFrames={180} fps={30} width={1920} height={1080} />
```

- Every animation comes from `useCurrentFrame()`. CSS transitions, CSS animations and Tailwind animation classes do not render correctly.
- Convert seconds with `fps` from `useVideoConfig()`; clamp both ends of `interpolate`.
- `Sequence` with `from` and `durationInFrames` places scenes. 3D goes in `ThreeCanvas` from `@remotion/three`.
- License: a company over 3 employees passes its key with `--license-key`. Say this out loud before choosing Remotion for a client who is a larger company.
- Remotion downloads its own browser on first render. Scaffold tested here; the render was not (the download host was blocked), so confirm on the person's machine.

## Path C: Motion Canvas

`npm init @motion-canvas@latest` (choose the FFmpeg exporter when asked, which adds `@motion-canvas/ffmpeg`), then `npm start` opens the editor. A scene is a generator function passed to `makeScene2D`: `yield* circle().scale(2, 2)` tweens the scale to 2 over two seconds, `yield* all(a, b)` runs tweens together, and `yield* waitUntil("event")` waits for a marker the person drags on the timeline under the voiceover. Render with the editor's Render button. Read from the repo's starter template, not run in this check, so confirm against its docs before promising a result.

## Path D: bare capture (tested)

The page exposes three things: `window.DURATION` (seconds), `window.renderAt(t)` that draws the frame for `t`, and `window.READY = true` once assets are loaded. Then:

```js
// capture.mjs - node capture.mjs page.html out.mp4 [fps] [width] [height]   (npm i puppeteer-core)
import puppeteer from "puppeteer-core";
import { spawn } from "node:child_process";
import { pathToFileURL } from "node:url";
import { renameSync } from "node:fs";
const [src, out, fps = 30, w = 1920, h = 1080] = process.argv.slice(2);
const browser = await puppeteer.launch({ executablePath: process.env.CHROME || "/usr/bin/google-chrome", headless: true,
  args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--allow-file-access-from-files", "--hide-scrollbars"] });
const page = await browser.newPage();
page.on("pageerror", (e) => console.error("page error:", e.message));
await page.setViewport({ width: +w, height: +h, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(src).href);
await page.waitForFunction("window.READY === true", { timeout: 30000 });
await page.evaluate(() => document.fonts.ready);
const frames = Math.round((await page.evaluate(() => window.DURATION)) * fps), tmp = out.replace(/\.mp4$/, ".part.mp4");
const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(fps), "-c:v", "mjpeg", "-i", "-",
  "-c:v", "libx264", "-crf", "18", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-movflags", "+faststart", tmp], { stdio: ["pipe", "inherit", "inherit"] });
for (let i = 0; i < frames; i++) {
  await page.evaluate((t) => window.renderAt(t), i / fps);
  const shot = await page.screenshot({ type: "jpeg", quality: 92 });
  if (!ff.stdin.write(shot)) await new Promise((r) => ff.stdin.once("drain", r));
}
ff.stdin.end();
const code = await new Promise((r) => ff.on("close", r));
await browser.close();
if (code !== 0) process.exit(1);
renameSync(tmp, out);
```

On a Mac set `CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"` and drop the two swiftshader flags to use the real GPU. A WebGL canvas needs `preserveDrawingBuffer: true` or the screenshots come out black. A 3 s 1280x720 GSAP plus Three.js test rendered in about 7 seconds this way.

## FFmpeg finishing

```bash
# join scenes that share size, fps and encoder settings (list.txt lines: file 'scene1.mp4')
ffmpeg -f concat -safe 0 -i list.txt -c copy joined.mp4
# add music without touching the picture
ffmpeg -i joined.mp4 -i music.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest final.mp4
# even out loudness for social
ffmpeg -i final.mp4 -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:a aac -b:a 192k loud.mp4
# web-ready H.264 that plays everywhere
ffmpeg -i in.mov -c:v libx264 -crf 18 -preset slow -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 192k web.mp4
# 16:9 to 9:16 centre crop
ffmpeg -i wide.mp4 -vf "crop=ih*9/16:ih,scale=1080:1920" -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a copy tall.mp4
# contact sheet, one frame a second, to look at before sending
ffmpeg -i final.mp4 -vf "fps=1,scale=480:-1,tile=5x2" -frames:v 1 sheet.jpg
# facts about the file
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,nb_frames,duration -of default=nw=1 final.mp4
```

Re-encode only when the picture changes. FFmpeg is LGPL (GPL when built with x264 and similar); that matters when shipping the FFmpeg binary inside a product, not for the videos it makes.

## Before saying it is done

1. `ffprobe` the file: size, frame rate and duration match what was asked.
2. Make the contact sheet and look at it. Blank frames, unstyled text and a missing hero show up here.
3. Seek-test one busy moment (same time twice, same picture).
4. Say what was and was not checked. A render that was never opened is not "done".

## House rules

- Client work takes its logo, colors, photos and footage from that client's own materials only. Real footage of the business comes from `site-media-fetch`; nothing is invented and presented as theirs.
- New video defaults: 1920x1080, 30 fps, H.264, yuv420p. Vertical is 1080x1920.
- The vendors publish their own deeper skill packs for Claude Code: `npx hyperframes skills update`, `npx skills add remotion-dev/skills`, `greensock/gsap-skills`, `npx motion-ai`. Those packs can tell the agent to send usage notes to the vendor; ask the person before doing that.