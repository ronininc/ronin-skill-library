---
name: "solomon-remotion"
description: "Solomon-disciplined house version of the official Remotion skill pack - React video with Remotion (compositions, frame-driven animation, timing props, media, transitions, captions, fonts, parameters, rendering, licensing), each rule backed by a runnable proof and an operator-declared license tier. Use for any Remotion project, React-based or data-driven video, batch render, or review of Remotion code."
---

# Solomon Remotion

A governed method for making video with Remotion.

Remotion renders React components to video, one frame at a time.

Every rule here is either proven by the proof below or marked as not proven.

Clean-room. Behaviour was observed from the vendor's public skill pack (remotion-dev/skills, 14 skills, no license file in the repo) and from the installed packages. No vendor text is reproduced. Remade under `app-remake-belt`. Checked 2026-11-29 against remotion 4.0.547. The API has changed a great deal recently; anything recalled from older Remotion is suspect until checked against the installed version.

Sister skills: `solomon-hyperframes` (HTML video, no React, Apache-2.0), `solomon-web-motion` (live sites), `code-video-studio` (the router).

## What This Is Not

It is not free for every company. See Authority.

It is not a place for GSAP, Motion, CSS transitions or timers. They follow the wall clock, and the renderer does not.

It is not a renderer of record until the file has been probed and looked at.

It is not the default. With no React project and no data-driven need, use `solomon-hyperframes`.

## Status Words

`PASS` ran and succeeded in this environment, this session.
`FAIL` ran and failed.
`DEFERRED` not run, with the reason.
`CONFIG-HOLD` blocked on a key, a download or an operator decision, not on code.
`UNVERIFIED` not run this session. Never upgraded without a run.

## Authority

The operator decides. The agent never infers these.

- License tier. Free for an individual, a for-profit company of up to 3 employees, a non-profit, or an evaluation. Any other company needs a paid Company License and passes `--license-key` on every render. Company size cannot be read from code. Until the operator sets `SOLOMON_REMOTION_LICENSE=free` or `company`, the status is `CONFIG-HOLD` and no client deliverable is rendered.
- Which browser renders. Remotion downloads its own by default. Pointing it at another Chrome is an operator decision.
- Whether a render happens at all. Preview first. Render when asked for the file.

## Start

```bash
npx create-video@latest --yes --blank --no-tailwind my-video   # empty folder: use "." instead of a name
cd my-video
npx remotion studio            # live preview; keep it open while editing
npx remotion add @remotion/media    # always add Remotion packages this way: it pins the matching version
```

Every `remotion` and `@remotion/*` package must be the same exact version. Upgrade them together with `npx remotion upgrade`.

## Compositions

```tsx
// src/Root.tsx
import { Composition } from "remotion";
import { Launch } from "./Launch";

export const RemotionRoot = () => (
  <Composition id="Launch" component={Launch} durationInFrames={90} fps={30} width={1920} height={1080}
    defaultProps={{ title: "Launch day" }} />
);
```

- One authored `<Composition>` per video, with a literal string `id` and its numbers written on the node. That is what the Studio can edit.
- `<Still>` registers a single image.
- Duration or size that depends on data or on a media file: `calculateMetadata` on the composition, returning `durationInFrames`, `width`, `height` or changed props.
- Props a person should edit: a Zod schema on the composition (`npx remotion add zod`).

## Animation: The Frame Is The Clock

```tsx
import { AbsoluteFill, Easing, Sequence, interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";

const Title = ({ title }: { title: string }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <h1 style={{
      opacity: interpolate(frame, [0, 0.6 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
      translate: interpolate(frame, [0, 0.6 * fps], ["0px 40px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.spring({ damping: 200 }) }),
    }}>{title}</h1>
  );
};
```

- Every moving value comes from `useCurrentFrame()` through `interpolate()`.
- Destructure: `const { fps } = useVideoConfig()`. Writing `const fps = useVideoConfig()` makes every `2 * fps` a `NaN`.
- Seconds become frames by multiplying with `fps`. Never hard-code 30.
- Clamp both ends. An unclamped `interpolate` keeps going past its range.
- Easing: `Easing.bezier(x1, y1, x2, y2)` or `Easing.spring({ damping: 200 })` (no bounce). Several keyframes: pass more points and an array of easings one shorter than the points.
- Scale animations: add `output: "perceptual-scale"` so growth looks even.
- Keep the `interpolate()` call inline in `style`, and use the separate `scale`, `translate`, `rotate` CSS properties instead of a `transform` string. The Studio can then edit the keyframes.
- Randomness: `random("seed")` from `remotion`. Never `Math.random()`.
- Keep `useCurrentFrame()` in the smallest component that needs it, so the rest does not re-render every frame.

## Timing Props

Built-in components (`AbsoluteFill`, `Sequence`, `Track`, `Img`, `CanvasImage`, `AnimatedImage`, `Solid`, `Interactive.*`, and `Video` / `Audio` from `@remotion/media`) take timing directly. All values are frames.

| Prop | Meaning |
| --- | --- |
| `from` | When the item starts in its parent. Its children start at frame 0. |
| `trimBefore` | First frame of the item's own timeline (skip the start of footage). |
| `durationInFrames` | How many of its own frames are shown, starting at `trimBefore`. |
| `playbackRate` | Speed. The item occupies `durationInFrames / playbackRate` frames in the parent. |
| `loop` | Repeats the selected range until the parent ends. |

They apply in that order. A component that lacks them goes inside `<Sequence>`; `layout="none"` adds no wrapper element.

## Scenes And Transitions

- Scenes with independent start times: a `Track`, each scene with its own `from` and `durationInFrames`. Items on one track do not overlap.
- Scenes that stay adjacent when a length changes: `TransitionSeries` from `@remotion/transitions`.

```tsx
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";

<TransitionSeries>
  <TransitionSeries.Sequence durationInFrames={60}><Intro /></TransitionSeries.Sequence>
  <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: 15 })} />
  <TransitionSeries.Sequence durationInFrames={60}><Feature /></TransitionSeries.Sequence>
</TransitionSeries>
```

A transition plays both scenes at once, so it shortens the total: 60 + 60 - 15 = 105 frames. Set the composition duration to match.

## Media

```tsx
import { Audio, Video } from "@remotion/media";
import { AnimatedImage, CanvasImage, staticFile } from "remotion";

<Video src={staticFile("clip.mp4")} trimBefore={2 * fps} durationInFrames={8 * fps} volume={0.5} objectFit="cover" />
<Audio src={staticFile("music.mp3")} from={1 * fps} volume={interpolate(frame, [0, fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
<CanvasImage src={staticFile("logo.png")} style={{ width: 200 }} />
<AnimatedImage src={staticFile("loop.gif")} />
```

- Files live in `public/` and are referenced with `staticFile()`. Remote URLs also work.
- No raw `video`, `audio` or `img` tags. The proof fails them.
- `muted`, `playbackRate`, `loop` and `toneFrequency` (pitch, 0.01 to 2, final render only) are props. Reverse playback is not supported.
- Fonts (not run here): `@remotion/google-fonts` (`loadFont("normal", { weights: ["400", "700"], subsets: ["latin"] })` returns `fontFamily` and holds the render until loaded), or a local font file.
- 3D (not run here): `ThreeCanvas` from `@remotion/three`, with explicit `width` and `height`, driven by `useCurrentFrame()`.
- Captions: JSON in Remotion's `Caption` shape: `text` (with its leading space), `startMs`, `endMs`, `timestampMs`, `confidence`. Shape read from the package's types; display not run here. Keep each clip's video and captions inside the same `Sequence` and put trim and speed on that parent, or the captions drift from the picture.
- Effects (not run here) such as blur, glow, vignette and colour correction come from `@remotion/effects` and go on the `effects` prop of media and shape components.

## Render

```bash
npx remotion compositions                                   # list ids
npx remotion still Launch out/frame.png --frame=45          # one frame, to look at
npx remotion render Launch out/launch.mp4 --props=./props.json
npx remotion render Launch out/frames --frames=0,45,89 --image-format=png   # written as element-00.png ...
```

- Always pass the composition id. Without it the CLI waits for a picker.
- Input props are shallow-merged over `defaultProps`.
- A company on the paid tier adds `--license-key=<key>` to every render. Test renders add `--is-production=false`.
- After a render: `ffprobe` for size, frame rate and duration, then a contact sheet, then look at it.

## Proof

Save as `scripts/solomon-remotion-proof.mjs` in the project. Run `node scripts/solomon-remotion-proof.mjs`. It reads `package.json` and `src/`, asks the operator's license tier through an environment variable, lists compositions, renders one frame twice and compares the two files, writes `.test-runtime/proofs/remotion-proof.json`, and exits non-zero on any failure. Add `.test-runtime/` to `.gitignore`.

```js
// Solomon proof: Remotion project. Run from the project root: node scripts/solomon-remotion-proof.mjs
// Operator inputs (never guessed): SOLOMON_REMOTION_LICENSE=free|company   REMOTION_BROWSER=/path/to/chrome (optional)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const proofDir = path.join(root, '.test-runtime', 'proofs');
fs.mkdirSync(proofDir, { recursive: true });
const checks = [];
const add = (name, passed, details = {}) => checks.push({ name, status: passed ? 'PASS' : 'FAIL', passed: !!passed, ...details });
const hold = (name, status, reason) => checks.push({ name, status, passed: true, reason });
const walk = (d) => !fs.existsSync(d) ? [] : fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);

// 1. Toolchain, read from the project itself.
const packageJson = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const deps = { ...packageJson.dependencies, ...packageJson.devDependencies };
const remotionDeps = Object.entries(deps).filter(([n]) => n === 'remotion' || n.startsWith('@remotion/'));
const [nMaj, nMin] = process.versions.node.split('.').map(Number);
add('Node is 20.19+, 22.13+ or 24+', (nMaj === 20 && nMin >= 19) || (nMaj === 22 && nMin >= 13) || nMaj >= 24, { node: process.versions.node });
add('remotion is a dependency', remotionDeps.some(([n]) => n === 'remotion'));
add('every remotion package is pinned to one exact version', remotionDeps.length > 0 && new Set(remotionDeps.map(([, v]) => v)).size === 1 && /^\d/.test(remotionDeps[0][1]),
  { versions: Object.fromEntries(remotionDeps) });

// 2. Source discipline: a frame must be a function of the frame number.
const files = walk(path.join(root, 'src')).filter((f) => /\.(tsx?|jsx?|css)$/.test(f));
const all = files.map((f) => fs.readFileSync(f, 'utf8')).join('\n');
add('source files exist under src/', files.length > 0, { files: files.length });
add('the root is registered', /registerRoot\(/.test(all));
add('at least one Composition has a literal id', /<(Composition|Still)\b[^>]*\bid="[^"]+"/s.test(all));
add('motion is driven by useCurrentFrame()', /useCurrentFrame\(/.test(all));
for (const [name, re] of [
  ['no CSS transition or animation', /\b(transition|animation)(Duration|Name)?\s*:/],
  ['no Tailwind animate-* class', /\banimate-[a-z]/],
  ['no wall-clock animation library (framer-motion, motion, gsap)', /from\s+['"](framer-motion|motion|motion\/react|gsap)['"]/],
  ['no Math.random() (use random(seed))', /Math\.random\(/],
  ['no clock reads (Date.now, new Date, performance.now)', /Date\.now\(|new Date\(|performance\.now\(/],
  ['no timers or requestAnimationFrame', /\bset(Timeout|Interval)\(|requestAnimationFrame\(/],
  ['no raw <video>, <audio> or <img> tags', /<(video|audio|img)\b/],
]) add(name, !re.test(all));
add('useVideoConfig() is destructured, never assigned whole to fps (2 * fps would be NaN)', !/\b(const|let)\s+fps\s*=\s*useVideoConfig\(\)\s*[;\n]/.test(all));
const calls = [...all.matchAll(/\binterpolate\(/g)].map((m) => { let d = 1, i = m.index + 12; for (; d && i < all.length; i++) d += all[i] === '(' ? 1 : all[i] === ')' ? -1 : 0; return all.slice(m.index, i); });
add('every interpolate() clamps its right edge or says unclamped-ok', calls.every((c) => /extrapolateRight/.test(c) || /unclamped-ok/.test(c)), { calls: calls.length });

// 3. Authority: the license tier is the operator's statement, not an inference.
const tier = process.env.SOLOMON_REMOTION_LICENSE;
if (tier === 'free') hold('license tier declared by operator', 'PASS', 'operator attests free-license eligibility');
else if (tier === 'company') add('company license key is present', !!process.env.REMOTION_LICENSE_KEY);
else hold('license tier declared by operator', 'CONFIG-HOLD', 'set SOLOMON_REMOTION_LICENSE=free or company; company size is not inferable from code');

// 4. Runtime: list, render one frame twice, compare. Browser problems are a hold, not a failure.
const flags = process.env.REMOTION_BROWSER ? [`--browser-executable=${process.env.REMOTION_BROWSER}`, '--chrome-mode=chrome-for-testing'] : [];
const run = (args) => spawnSync('npx', ['remotion', ...args, ...flags], { cwd: root, encoding: 'utf8', timeout: 600000 });
const list = run(['compositions', '--quiet']);
const ids = (list.stdout || '').trim().split(/\s+/).filter(Boolean);
const out = `${list.stdout}\n${list.stderr}`;
if (list.status !== 0 && /ENOTFOUND|ECONNREFUSED|ETIMEDOUT|download|browser|Chrome/i.test(out)) hold('compositions can be listed', 'CONFIG-HOLD', 'no usable browser: let Remotion download its own, or set REMOTION_BROWSER with the operator\'s approval');
else {
  add('compositions can be listed', list.status === 0 && ids.length > 0, { ids });
  if (ids.length) {
    const sha = (n) => { const f = path.join(proofDir, `remotion-still-${n}.png`); const r = run(['still', ids[0], f, '--frame=20']);
      return r.status === 0 && fs.existsSync(f) && fs.statSync(f).size > 0 ? crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex') : null; };
    const a = sha('a'), b = sha('b');
    add(`a still of "${ids[0]}" renders`, !!a);
    add('the same frame renders identically twice', !!a && a === b, { sha256: a });
  }
}

const failed = checks.filter((c) => !c.passed);
const holds = checks.filter((c) => c.status === 'CONFIG-HOLD' || c.status === 'DEFERRED');
const report = { status: failed.length ? 'REMOTION_FAILED' : holds.length ? 'REMOTION_PASS_WITH_HOLDS' : 'REMOTION_PASS', checkedAt: new Date().toISOString(), checks,
  holds: holds.map((c) => `${c.name}: ${c.reason}`), blockers: failed.map((c) => c.name) };
fs.writeFileSync(path.join(proofDir, 'remotion-proof.json'), `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify(report, null, 2));
process.exitCode = failed.length ? 1 : 0;
```

A claim in a status report cites a check name from this proof, or it is `UNVERIFIED`.

## Evidence Ledger

Run 2026-11-29, cloud Linux sandbox, Node 22.23.5.

- Scaffold with `create-video`: PASS.
- Proof with no operator inputs: `REMOTION_PASS_WITH_HOLDS`. Source checks PASS. License tier `CONFIG-HOLD`. Browser `CONFIG-HOLD`: Remotion's own browser download was blocked by that sandbox's network policy.
- Proof with `REMOTION_BROWSER` set to the sandbox's Chrome for Testing 153: 19 PASS, 0 FAIL, license tier `CONFIG-HOLD`. Same frame rendered identically twice.
- Full render of a 3 s 1280x720 30 fps composition with a props override: PASS, probed at 90 frames, H.264, frames viewed.
- Media and transition render (trimmed `Video`, `CanvasImage`, `Audio` with a volume ramp, one `fade()` in a `TransitionSeries`, packages added with `npx remotion add`): PASS. Probed at 105 frames for 60 + 60 - 15, crossfade seen at frame 52, AAC audio present at a mean of -28.9 dB. Sound measured, not heard.
- Negative control (a file with `framer-motion`, a CSS transition, `Math.random()`, `Date.now()`, a raw `img`, a Tailwind `animate-` class): `REMOTION_FAILED`, 6 FAIL, as designed.
- Revised 2026-11-29 after code review: the first version read past the end of each `interpolate()` call, so an unclamped call passed when a clamped one followed it. Fixed. That case now fails as designed, and the clean project re-ran at 19 PASS, 0 FAIL.
- Rendering with Remotion's own bundled browser: `UNVERIFIED`.

On any other machine every line is `UNVERIFIED` until the proof runs there.

## Review Gaps Closed

Open issues on the vendor repo were read by title: 10. Bodies were not read.

- Trim values labelled as seconds in places upstream. Here every timing prop is stated in frames.
- `fps` not destructured upstream, giving `NaN`. Stated as a rule and enforced by the proof.
- Inconsistent spring guidance upstream. One form here: `Easing.spring` inside `interpolate`.
- Sub-skill links reported dead after install upstream. This skill is one file with no links to break.
- Hidden Unicode characters reported upstream. This file is plain ASCII.

## Not Carried Over

Left out on purpose. Ask and they are added.

Maps (Mapbox, MapLibre, MapTiler, Cesium); video matting and background removal; colour-correction and effect parameter tables; motion blur; light leaks; Lottie; GIF details; Arabic and right-to-left text; measuring text and DOM nodes; silence detection; sound effects; audio visualisation; OpenTimelineIO export; transparent video; HTML-in-canvas; connected compositions and the Studio-editable `Interactive.create()` schema system; Elements libraries; the Player and SaaS templates; Lambda, Vercel and Cloudflare rendering; local Whisper transcription.

## Deferred

- License tier: `CONFIG-HOLD` until the operator declares it.
- Bundled-browser render on the operator's machine: `UNVERIFIED`.
- Sound: measured, heard by no one here.
- Lambda and other cloud rendering: `DEFERRED` (no account connected; spend is an operator decision).

## Delivery Format

End every Remotion task with:

```
TRUTH ENVELOPE
Facts:        proof status and counts, check names for each claim, ffprobe numbers
Assumptions:  what was taken as given
Unknowns:     what was not tested (audio, bundled browser, cloud render)
Constraints:  license tier, spend, client rules
Authority:    what the operator approved; what is on hold
Execution:    scaffolded / previewed / proven / rendered / delivered - only what happened
```