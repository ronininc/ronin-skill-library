---
name: "solomon-hyperframes"
description: "Solomon-disciplined house version of the official HyperFrames skill pack - HTML rendered to deterministic MP4 with the HyperFrames CLI (composition contract, GSAP timelines, scenes, media, captions, registry blocks, check, snapshot, render), each rule backed by a runnable proof, with telemetry, sign-in and spend held for the operator. Use for any HyperFrames project, HTML-to-video job, promo, explainer, captioned clip or motion graphic rendered from a web page."
---

# Solomon HyperFrames

A governed method for making video from HTML with HyperFrames.

HyperFrames seeks a paused timeline frame by frame in headless Chrome and encodes the frames with FFmpeg.

Every rule here is either proven by the proof below or marked as not proven.

Clean-room. Behaviour was observed from the vendor's public skill pack (heygen-com/hyperframes, 9 skills, Apache-2.0) and from running the CLI. No vendor text is reproduced. Remade under `app-remake-belt`. Checked 2026-11-29 against hyperframes 0.9.106. The CLI changes weekly; when a command here fails, read its `--help`.

Sister skills: `solomon-remotion` (React video), `solomon-web-motion` (live sites), `code-video-studio` (the router), `video-making` (render discipline).

## What This Is Not

It is not the HeyGen Studio product. Sign-in, credits, cloud rendering and generated media are outside this skill until the operator opens them.

It is not silent. The CLI reports usage by default, and the vendor skills tell the agent to send usage notes and feedback. Here nothing is sent unless the operator says so.

It is not proven by the vendor gate alone. `check` passing is necessary. It is not sufficient.

It is not proof of sound. Audio can be measured. It cannot be heard by the agent.

## Status Words

`PASS` ran and succeeded in this environment, this session.
`FAIL` ran and failed.
`DEFERRED` not run, with the reason.
`CONFIG-HOLD` blocked on a key, an account or an operator decision, not on code.
`UNVERIFIED` not run this session. Never upgraded without a run.

## Authority

The operator decides. The agent never infers these.

- Usage telemetry. On by default. `DO_NOT_TRACK=1` or `npx hyperframes telemetry disable` turns it off. Until one is set the proof reports `CONFIG-HOLD`.
- The vendor commands that phone home on purpose: `events`, `feedback`, `share`, `publish`, `auth login`. Not run without a yes.
- Spend: `cloud render`, `lambda`, `cloudrun`, HeyGen media generation. Default is no new spend.
- `snapshot --describe` sends frames to an outside vision model. Off unless the operator asks.
- The render itself. Preview first. Render when asked for the file.

## Start

```bash
npx hyperframes init my-video --skip-skills     # Node 22+, FFmpeg
cd my-video
npx hyperframes doctor --json                   # what is missing; Chrome missing: npx hyperframes browser ensure
```

The scaffold loads GSAP from a CDN. Local-first rule: copy `node_modules/gsap/dist/gsap.min.js` (after `npm install gsap`) into `assets/` and point the script tag there. The proof fails a remote script or media URL.

## The Contract

```html
<!-- index.html -->
<div id="root" data-composition-id="main" data-start="0" data-duration="6" data-width="1920" data-height="1080">
  <h1 id="title" class="clip" data-start="0" data-duration="6" data-track-index="0">Launch day</h1>
  <video id="plate" class="clip" data-start="0" data-duration="6" data-track-index="1" src="assets/intro.mp4" muted playsinline></video>
  <audio id="music" class="clip" data-start="0" data-duration="6" data-track-index="2" data-volume="0.5" src="assets/music.wav"></audio>
</div>
<script>
  const tl = gsap.timeline({ paused: true });
  tl.fromTo("#title", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, 0.2);
  window.__timelines["main"] = tl;
</script>
```

1. The root's `data-duration`, in seconds, is the length of the video. What runs past it is cut.
2. A timed element has `class="clip"`, `data-start` and `data-duration`. It shows from its start up to, not including, its end. Land end states just before the end.
3. Each composition builds one paused timeline and registers it as `window.__timelines["<its data-composition-id>"]` after the tweens are added. Registered before the tweens exist, it renders blank.
4. No clock, no timers, no unseeded randomness, no network, no `repeat: -1`. Everything visible comes from timeline time.
5. Never tween `display`, `visibility` or `autoAlpha` on a `.clip` element. Animate a child, or its `opacity`.
6. An element GSAP transforms has no CSS `transform` of its own. Start states go in `fromTo`.
7. Never call `play()` on media or on a timeline, and never pause or seek media yourself. The renderer owns the clock.
8. A `video` is `muted`, or keeps its own sound with `data-has-audio="true"`. Every `audio` has an `id`. No `crossorigin`.
9. Asset paths are `assets/...`, with no leading slash.
10. `data-track-index` is only the lane shown in the editor. Paint order is CSS `z-index`.

### Scenes

A longer film is one scene per file under `compositions/`, mounted from the root:

```html
<div id="intro" data-composition-id="intro" data-composition-src="compositions/intro.html"
     data-start="0" data-duration="4" data-track-index="1" data-width="1920" data-height="1080"></div>
```

- A scene file puts its style, markup and script inside one `template` element, and styles its root as `#root` with `position: absolute; inset: 0`.
- The host id, the scene's `data-composition-id` and the timeline key are the same string. A mismatch makes every render wait about 45 seconds per scene and then show a still.
- Inside a scene use `fromTo`, never `from`: the scene is re-seeked each time it shows.
- Never `add()` a scene's timeline to the root's.
- Ids are unique across the whole assembled page. Prefix them: `#intro-title`.
- A root or host with no timeline is marked `data-no-timeline`.

### Attributes Used Most

| Attribute | Meaning |
| --- | --- |
| `data-media-start` | Offset into the source media (a trim) |
| `data-playback-rate` | Constant speed, 0.1 to 10 |
| `data-volume`, `data-fade-in`, `data-fade-out` | Gain (1 is unchanged) and edge fades |
| `data-var-text`, `data-var-src`, `var(--id)` | Bind copy, media and colours to declared variables |
| `data-variable-values` | Variable values for one mounted scene |
| `data-start="intro + 0.5"` | Start relative to another clip's end. A typo resolves to 0 without an error: snapshot it. |
| `data-layout-allow-overflow`, `data-layout-allow-overlap` | Tell the layout audit an overflow or overlap is intended |

An `img` with no duration lasts 3 seconds. A `video` or `audio` with none plays its full length.

### Fonts

These resolve by name: Inter, Montserrat, Outfit, Nunito, Oswald, League Gothic, Archivo Black, Space Mono, IBM Plex Mono, JetBrains Mono, EB Garamond, Playfair Display, Source Code Pro, Noto Sans JP, Roboto, Open Sans, Lato, Poppins. Any other family needs `@font-face` pointing at a file in `assets/fonts/`. A client's brand font is always shipped as a file.

### Other Runtimes

| Runtime | How it is driven |
| --- | --- |
| CSS `@keyframes` | Finite iterations, `animation-fill-mode: both`, `data-start` on the element |
| Web Animations API | `el.animate(..., { fill: "both" })`, then `pause()` once at creation |
| anime.js v4 | `autoplay: false`, push the instance to `window.__hfAnime` |
| Lottie | `autoplay: false`, set `loop`, push to `window.__hfLottie` |
| Canvas, Three.js, p5 | Draw from `e.detail.time` in a `window` listener for `hf-seek`. No animation-frame loop. |

GSAP facts that bite: build inside `document.fonts.ready.then(...)` is fine if the timeline is registered at the end of it; measure layout once before building tweens; a `span` needs `display: inline-block` to transform; two timelines never animate the same property of one element.

## Work Loop

```bash
npx hyperframes lint                           # while writing
npx hyperframes check --json                   # the vendor gate: lint, runtime, layout, contrast
npx hyperframes snapshot --at 0.5,2,4          # PNGs under .hyperframes/artifacts/snapshots/ - open them
npx hyperframes snapshot --review              # scene starts and middles, a strip across every cut, phone-width frames
npx hyperframes timeline --json                # every clip with absolute start and end
npx hyperframes keyframes --json               # keyframes and motion paths
npx hyperframes preview                        # browser editor for the person
npx hyperframes render --quality draft -o out.mp4      # then looks (default), delivery
npx hyperframes audio out.mp4 --json           # where sound lands and how loud
```

1. Write. Lint. Fix.
2. `check --json`. Fix every error. Weigh every warning.
3. Snapshot and open the pictures. This is the only way the agent sees the film.
4. Preview for the person. Wait, unless they asked for the file.
5. Render. Probe with `ffprobe`. Look at decoded frames.
6. Write the Truth Envelope.

Other verbs: `capture <url>` (a website as source material), `catalog --query "<effect>" --json` and `add <name>` (ready-made transitions, captions, charts, overlays, installed as editable source; `add` needs the network), `timeline move|trim|split <ref> --plan --json`, `beats`, `transcribe`, `tts`, `remove-background`, `media-treatment`, `compare`, `render --format webm|mov|gif|png-sequence`, `render --batch rows.json -o "renders/{name}.mp4"`, `render --docker --strict`.

## Craft Defaults

These are the vendor's measurements from its own films. They are defaults, not law. A brief or a brand overrides them.

- A fast move takes 0.3 to 0.6 s. One move is one tween.
- Ease by role: arrivals `expo.out` or `power4.out`; camera moves and colour floods `power2.inOut`; exits and zoom-throughs `power3.in`. One ease on everything looks generated.
- Exits are 40 to 50% shorter than entrances. The next element starts when the previous is 30 to 50% done.
- Stagger: words 60 to 120 ms, list items 40 to 80 ms.
- A landed title is still. Motion moves to the next element.
- A line to be read holds 0.5 s plus 0.3 s a word. The last line holds at least 2 s.
- Readable text is at least 2.6% of the frame's short side (28 px at 1080). Too many words: cut words, never shrink type.
- The hero of a shot fills at least 40% of the frame. Something new every 2 to 4 s.
- Cuts land on the fastest frame of a move. With music: frames per beat = fps x 60 / BPM, computed from the beat index, never by adding a rounded beat.
- Looks the vendor bans unless the brand itself uses them: a dark void with small floating elements, glow and neon, purple or blue gradients, glass cards, everything centred, everything fading in. your own dark language is a brand and is allowed for the operator work. Client work uses the client's own brand, never another client's.

## Captions

- Word timings: `npx hyperframes transcribe <file> --json`. The default `small.en` model translates other languages into English. For Spanish or mixed speech pass `--model small --language es`.
- Whisper invents words over silence. Drop words that start inside a final silence. Read the transcript before using it.
- Groups: 2 to 3 words at high energy, 3 to 5 conversational, 4 to 6 calm. One group visible at a time. Each group ends with a hard `tl.set` kill after its exit.
- All groups live in one host marked `data-track-kind="captions"`.
- Landscape: 80 to 120 px from the bottom. Portrait 1080x1920: the caption's bottom edge at least 672 px from the bottom. Never over a face.
- Ready-made styles: `npx hyperframes catalog --tag caption-style --json`.

## Sound

A film over about 15 seconds that tells something gets music and sounds on visible actions, unless silence was asked for. The person's own track comes first. With no music source, deliver silent and say so. Report sound as measured, not heard.

## Proof

Save as `scripts/solomon-hyperframes-proof.mjs` in the project. Run `node scripts/solomon-hyperframes-proof.mjs`. It reads the composition files, asks the CLI for telemetry state, runs the vendor gate, snapshots one instant twice and compares the files, optionally renders and probes, writes `.test-runtime/proofs/hyperframes-proof.json`, and exits non-zero on any failure. Add `.test-runtime/` to `.gitignore`.

```js
// Solomon proof: HyperFrames project. Run from the project root: node scripts/solomon-hyperframes-proof.mjs
// Operator inputs: DO_NOT_TRACK=1 (or `npx hyperframes telemetry disable`)   SOLOMON_PROOF_RENDER=1 to include a full render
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
const sh = (cmd, args, timeout = 900000) => spawnSync(cmd, args, { cwd: root, encoding: 'utf8', timeout });
const hf = (...args) => sh('npx', ['--yes', 'hyperframes', ...args]);
const json = (r) => { try { const t = r.stdout || ''; return JSON.parse(t.slice(t.indexOf('{'))); } catch { return null; } };

// 1. Toolchain.
add('Node is 22 or newer', Number(process.versions.node.split('.')[0]) >= 22, { node: process.versions.node });
add('ffmpeg and ffprobe are on the PATH', sh('ffmpeg', ['-version']).status === 0 && sh('ffprobe', ['-version']).status === 0);

// 2. The composition, read from the real files.
const pages = ['index.html', ...(fs.existsSync(path.join(root, 'compositions')) ? fs.readdirSync(path.join(root, 'compositions'), { recursive: true }).filter((f) => String(f).endsWith('.html')).map((f) => path.join('compositions', String(f))) : [])];
add('index.html exists', fs.existsSync(path.join(root, 'index.html')));
const all = pages.filter((f) => fs.existsSync(path.join(root, f))).map((f) => fs.readFileSync(path.join(root, f), 'utf8')).join('\n');
const rootTag = (all.match(/<[^>]*\bid="root"[^>]*>/s) || [''])[0];
const attr = (n) => (rootTag.match(new RegExp(`${n}="([^"]+)"`)) || [])[1];
const want = { duration: Number(attr('data-duration')), width: Number(attr('data-width')), height: Number(attr('data-height')) };
add('the root declares data-composition-id, data-duration, data-width, data-height', !!attr('data-composition-id') && want.duration > 0 && want.width > 0 && want.height > 0, want);
const compTags = [...all.matchAll(/<[^>]*\bdata-composition-id="([^"]+)"[^>]*>/g)].map((m) => ({ id: m[1], noTimeline: /\bdata-no-timeline\b/.test(m[0]) }));
const ids = [...new Set(compTags.map((c) => c.id))];
const unregistered = ids.filter((id) => !all.includes(`__timelines["${id}"]`) && !all.includes(`__timelines['${id}']`) && !compTags.some((c) => c.id === id && c.noTimeline));
add('every composition id registers a timeline or is itself marked data-no-timeline', ids.length > 0 && unregistered.length === 0, { ids, unregistered });
const idSelectors = [...all.matchAll(/\.(?:to|from|fromTo|set)\(\s*["']#([\w-]+)["']/g)].map((m) => m[1]);
add('every #id a tween targets exists in the markup (a selector that matches nothing only warns upstream)', idSelectors.every((id) => all.includes(`id="${id}"`)), { missing: idSelectors.filter((id) => !all.includes(`id="${id}"`)) });
add('every <audio> has an id', [...all.matchAll(/<audio\b[^>]*>/g)].every((m) => /\bid="/.test(m[0])));
add('every <video> is muted or declares data-has-audio', [...all.matchAll(/<video\b[^>]*>/g)].every((m) => /\bmuted\b|data-has-audio="true"/.test(m[0])));
for (const [name, re] of [
  ['no clock reads (Date.now, performance.now)', /Date\.now\(|performance\.now\(/],
  ['no Math.random() (seed a PRNG)', /Math\.random\(/],
  ['no timers or requestAnimationFrame as the clock', /\bset(Timeout|Interval)\(|requestAnimationFrame\(/],
  ['no infinite repeat', /repeat\s*:\s*-1/],
  ['no network fetch at render time', /\bfetch\(|XMLHttpRequest/],
  ['no play() calls on media or timelines', /\.play\(\s*\)/],
  ['no crossorigin attribute on media', /<(video|audio|img)\b[^>]*\bcrossorigin/],
  ['no absolute /asset paths', /\b(src|href)="\/[^/]/],
  ['local-first: no remote script or media URL (Solomon rule, stricter than the vendor)', /<(script|video|audio|img|link)\b[^>]*\b(src|href)="https?:/],
]) add(name, !re.test(all));

// 3. Authority: usage telemetry is the operator's decision.
const tel = json(hf('telemetry', 'status', '--json'));
if (tel && tel.enabled === false) hold('usage telemetry is off', 'PASS', `source: ${tel.source}`);
else hold('usage telemetry is off', 'CONFIG-HOLD', 'telemetry is on; operator sets DO_NOT_TRACK=1 or runs `npx hyperframes telemetry disable`, or accepts it knowingly');

// 4. Runtime: the vendor gate, then our own determinism test.
const doctor = json(hf('doctor', '--json'));
const chromeOk = doctor?.checks?.find((c) => c.name === 'Chrome')?.ok;
if (!chromeOk) hold('vendor gate `check` passes', 'CONFIG-HOLD', 'no Chrome for rendering: run `npx hyperframes browser ensure`');
else {
  const check = json(hf('check', '--json'));
  add('vendor gate `check` passes', check?.ok === true, { ok: check?.ok });
  const t = Math.min(1, want.duration / 2 || 1);
  const shot = (n) => { const d = path.join(proofDir, `hf-snap-${n}`); fs.rmSync(d, { recursive: true, force: true });   // never hash a file left by an earlier run
    const r = hf('snapshot', '--at', String(t), '--no-end', '--keep', '-o', d);
    const f = r.status === 0 && fs.existsSync(d) ? fs.readdirSync(d).filter((x) => x.endsWith('.png')).map((x) => path.join(d, x))[0] : null;
    return f ? crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex') : null; };
  const a = shot('a'), b = shot('b');
  add(`a snapshot at ${t}s renders`, !!a);
  add('the same instant renders identically twice', !!a && a === b, { sha256: a });
  if (process.env.SOLOMON_PROOF_RENDER !== '1') hold('full render matches the declared duration and size', 'DEFERRED', 'render not requested: set SOLOMON_PROOF_RENDER=1');
  else {
    const out = path.join(proofDir, 'hf-proof.mp4');
    fs.rmSync(out, { force: true });
    const rendered = hf('render', '--quality', 'draft', '-o', out).status === 0 && fs.existsSync(out);
    const p = sh('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height:format=duration', '-of', 'json', out]);
    const meta = (() => { try { const j = JSON.parse(p.stdout); return { width: j.streams[0].width, height: j.streams[0].height, duration: Number(j.format.duration) }; } catch { return null; } })();
    add('full render matches the declared duration and size', rendered && !!meta && meta.width === want.width && meta.height === want.height && Math.abs(meta.duration - want.duration) < 0.1, { meta });
  }
}

const failed = checks.filter((c) => !c.passed);
const holds = checks.filter((c) => c.status === 'CONFIG-HOLD' || c.status === 'DEFERRED');
const report = { status: failed.length ? 'HYPERFRAMES_FAILED' : holds.length ? 'HYPERFRAMES_PASS_WITH_HOLDS' : 'HYPERFRAMES_PASS', checkedAt: new Date().toISOString(), checks,
  holds: holds.map((c) => `${c.name}: ${c.reason}`), blockers: failed.map((c) => c.name) };
fs.writeFileSync(path.join(proofDir, 'hyperframes-proof.json'), `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify(report, null, 2));
process.exitCode = failed.length ? 1 : 0;
```

A claim in a status report cites a check name from this proof, or it is `UNVERIFIED`.

## Evidence Ledger

Run 2026-11-29, cloud Linux sandbox, Node 22.23.5, FFmpeg 6.1.1, Chrome for Testing 153, software GL.

- Revised 2026-11-29 after code review. Two defects in the first version are fixed: a `data-no-timeline` mark anywhere exempted every composition, and a failed snapshot or render could be hidden by files left from an earlier run. Both cases now fail as designed.
- Two-scene project (4 s, 1920x1080, scenes mounted from `compositions/`), this revision, full render: `HYPERFRAMES_PASS`, 22 PASS, 0 FAIL. Render probed at 1920x1080, 4.0 s, 120 frames. Frames from both scenes viewed.
- Single-file composition (3 s, 1920x1080), full render, on an earlier revision of the script: `HYPERFRAMES_PASS`, 22 PASS, 0 FAIL.
- Negative control (clock read, `Math.random()`, timer, `repeat: -1`, `play()`, CDN script, unregistered timeline, telemetry undecided): `HYPERFRAMES_FAILED`, 9 FAIL, 1 `CONFIG-HOLD`, 1 `DEFERRED`, as designed. The determinism check failed on its own, with no help from the source scan.
- Render speed: one 3 s render took about 4 minutes there on software GL. Speed on any other machine: `UNVERIFIED`.

On any other machine every line is `UNVERIFIED` until the proof runs there.

## Review Gaps Closed

The vendor repo showed 105 open issues. The first 25 titles were read. Bodies were not read.

- A rejected build hold is reported to pass `check` and exit 0 on render. Here the vendor gate is never the only evidence: the proof also hashes two snapshots and probes the render.
- A GSAP selector that matches nothing only warns upstream. The proof fails a tween whose `#id` is not in the markup.
- `check` is reported to hang or hit a 120 s deadline on long compositions that render fine. When the gate cannot finish, its status is `UNVERIFIED`, not PASS, and lint, snapshots and the render probe carry the evidence.
- Render audio is reported to differ from run to run. Audio determinism is not claimed here.

## Not Carried Over

Left out on purpose. Ask and they are added.

The story, storyboard, spec and review writing method; the film-type guides (launch, explainer, music, data, vertical, 3D, character); the look and frame-preset design systems; overlays over a talking head; path tracing; maps and real places; the full lint rule list and layout audit; motion sidecar assertions; project history and undo; the desktop app hand-off; cloud, Lambda and Cloud Run rendering; the registry's contribution guide; the whole media skill (HeyGen catalog, voices, avatars, generated media, grading recipes, mixing and ducking); and the skills for remaking an existing video, style sampling, slideshows, Figma import and Remotion porting.

## Deferred

- Telemetry choice: `CONFIG-HOLD` until the operator sets it.
- HeyGen sign-in, credits and cloud render: `CONFIG-HOLD` (spend).
- Sound: the test compositions had no audio. Not measured, not heard. `UNVERIFIED`.
- Hardware-GPU render path and speed: `UNVERIFIED`.
- Variables, linked clips, non-GSAP runtimes and captions: distilled from the vendor's references, not run here. `UNVERIFIED`.

## Delivery Format

End every HyperFrames task with:

```
TRUTH ENVELOPE
Facts:        proof status and counts, check names for each claim, ffprobe numbers
Assumptions:  what was taken as given
Unknowns:     what was not tested (sound heard, GPU path, long films)
Constraints:  telemetry state, spend, client brand rules
Authority:    what the operator approved; what is on hold
Execution:    scaffolded / checked / snapshotted / previewed / rendered / delivered - only what happened
```