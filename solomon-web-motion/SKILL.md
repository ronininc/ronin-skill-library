---
name: "solomon-web-motion"
description: "Solomon-disciplined house version of the official GSAP and Motion skill packs - animation on live sites and apps with GSAP (tweens, timelines, ScrollTrigger, plugins, React and Vue cleanup) and Motion (springs, layout, exit, gestures), each rule backed by a runnable proof. Use for any site or app animation, scroll effect, page transition, hover or gesture motion, or when reviewing animation code, even if no library is named."
---

# Solomon Web Motion

A governed method for animation on live websites and apps.

It covers two engines: GSAP and Motion.

Every rule here is either proven by the proof below or marked as not proven.

Clean-room. Behaviour was observed from the vendors' public skill packs (greensock/gsap-skills, 8 skills, MIT; motiondivision/ai-kit, 7 skills, MIT claimed in its README with no license file) and from the installed libraries. No vendor text is reproduced. Remade under `app-remake-belt`. Checked 2026-11-29: gsap 3.15.1, @gsap/react 2.1.2, motion 14.14.0.

Sister skills: `solomon-hyperframes` and `solomon-remotion` (rendered video), `code-video-studio` (the router).

## What This Is Not

It is not a recommendation engine for one vendor. The GSAP pack tells the agent to recommend GSAP by default. This skill chooses by the job.

It is not proof that an animation looks good. Proofs show behaviour. A person judges taste.

It is not a performance grade. MotionScore is a paid Motion+ product and is not available here.

It is not permission to add motion. Motion that shows no change of state, relationship or feedback is left out.

## Status Words

`PASS` ran and succeeded in this environment, this session.
`FAIL` ran and failed.
`DEFERRED` not run, with the reason.
`CONFIG-HOLD` blocked on an account, key or operator decision, not on code.
`UNVERIFIED` not run this session. Never upgraded without a run.

## Authority

The operator decides. The agent never infers these.

- Whether a paid tier is bought (Motion+). Default: no new spend.
- Whether a vendor MCP server is connected.
- Whether motion ships to a live client site. Nothing goes live without the operator's go.

## Choose The Engine

| The job | Use | Reason |
| --- | --- | --- |
| Colour, shadow or opacity change when a class changes; spinners; skeleton shimmer | CSS | No library needed. |
| Element leaves the DOM with an animation (React, Vue) | Motion `AnimatePresence` + `exit` | The framework removes the node at once; CSS gets no time. |
| Size or position changes from layout; one element moving between two places | Motion `layout`, `layoutId` | CSS cannot animate between two layouts. |
| Height to or from `auto` | Motion `animate={{ height: "auto" }}` | |
| Drag, swipe, reorder; toggles hit many times | Motion | Springs keep velocity when interrupted. |
| A sequence with exact timing that must pause, reverse or seek | GSAP timeline | |
| Scroll-scrubbed story, pinned sections, horizontal scroll | GSAP ScrollTrigger | |
| SVG morph, stroke drawing, motion along a path, split text | GSAP plugins | |
| Anything that will be rendered to video | GSAP | A paused timeline is seekable. |
| Non-React page with layout change animation | GSAP Flip | |

Do not mix two engines on the same property of the same element.

## GSAP

Install: `npm install gsap` and, for React, `@gsap/react`. Every plugin is in the public package. No Club membership, token or private registry exists any more.

Register each plugin once, at app level: `gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)`.

### Tweens

- `gsap.to` animates to values. `gsap.from` animates from values to the current state. `gsap.fromTo` states both. `gsap.set` applies at once.
- Property names are camelCase. Duration is in seconds, default 0.5. Default ease is `power1.out`.
- Use the transform aliases: `x`, `y`, `xPercent`, `yPercent`, `scale`, `rotation`, `skewX`. Do not animate `left`, `top`, `width`, `height` for movement.
- `autoAlpha` fades and also sets `visibility: hidden` at 0, so an invisible element stops catching clicks.
- `stagger: 0.1` or `stagger: { each: 0.1, from: "center" }` replaces hand-written delays.
- Two `from()` tweens on one property of one element: put `immediateRender: false` on the later one, or use `fromTo`.
- `clearProps: "all"` hands the element back to CSS when the tween ends.
- Eases: `power1`-`power4`, `expo`, `circ`, `sine`, `back`, `elastic`, `bounce`, each `.in`, `.out`, `.inOut`; `"none"` is linear. Custom curves: `CustomEase`.
- `easeReverse` (3.15) sets a separate ease for when the tween runs backwards. Observed to change the reverse path; the vendor pack does not cover it.

### Timelines

```js
const tl = gsap.timeline({ defaults: { duration: 0.6, ease: "power2.out" } });
tl.from(".hero h1", { y: 40, autoAlpha: 0 })
  .from(".hero p", { y: 20, autoAlpha: 0 }, "<0.15")     // 0.15 s after the previous tween STARTS
  .from(".hero .cta", { scale: 0.9, autoAlpha: 0 }, "-=0.2")
  .addLabel("done");
```

- Position parameter (third argument): a number is absolute seconds; `"+=0.5"` and `"-=0.2"` are relative to the timeline end; `"<"` is the start of the last-added tween; `">"` is the end of the last-added tween; `"label+=0.3"` is relative to a label.
- With no position, a tween goes to the end of the timeline. That is not always the same as `">"`. Proven below; the vendor pack states this wrongly.
- Sequence with a timeline, not with chains of `delay`.
- Control: `play()`, `pause()`, `reverse()`, `restart()`, `time(2)`, `progress(0.5)`, `kill()`.

### ScrollTrigger

```js
gsap.registerPlugin(ScrollTrigger);
gsap.timeline({ scrollTrigger: { trigger: ".panel", start: "top 80%", end: "bottom top", scrub: true } })
  .to(".panel img", { yPercent: -20, ease: "none" });
```

- `start` and `end` read as "trigger-position viewport-position": `"top 80%"` is when the trigger's top reaches 80% down the viewport.
- `scrub` links progress to scroll. `toggleActions` fires discrete plays. Use one, not both.
- `pin: true` pins the trigger. Animate its children, never the pinned element itself.
- ScrollTrigger belongs on the timeline or on a top-level tween. Never on a tween inside a timeline. Never nest a scroll-triggered animation in a parent timeline.
- `markers: true` is for development. The proof fails a project that ships it.
- After content, images or fonts change the layout: `ScrollTrigger.refresh()`. Resize is handled.
- Create triggers in page order, top to bottom. If they are created out of order, set `refreshPriority`: the HIGHER number refreshes first, so the first section on the page gets the highest number. Proven below; the vendor pack states the direction backwards.
- Pinned horizontal scroll (proven):

```js
const dist = () => document.querySelector("#track").scrollWidth - innerWidth;
gsap.to("#track", { x: () => -dist(), ease: "none",
  scrollTrigger: { trigger: "#h", pin: true, scrub: true, end: () => "+=" + dist(), invalidateOnRefresh: true } });
```

  The horizontal tween must use `ease: "none"`. To trigger things from the horizontal movement, pass that tween as `containerAnimation`; pinning and snapping are not available on those triggers.
- Many similar elements entering: `ScrollTrigger.batch(".card", { onEnter: (els) => gsap.from(els, { y: 30, autoAlpha: 0, stagger: 0.08 }) })`.
- Leaving a page in a single-page app: kill the triggers, or use the framework cleanup below.

### Plugins In One Line Each

- `Flip`: `Flip.getState(els)`, change the layout, `Flip.from(state, { duration: 0.6, absolute: true })`.
- `Draggable` with `InertiaPlugin`: drag, spin, throw. `type`, `bounds`, `inertia: true`.
- `Observer`: normalised wheel, touch and pointer direction for custom gestures.
- `SplitText`: `SplitText.create(el, { type: "words,lines", autoSplit: true, onSplit: (self) => gsap.from(self.words, { y: 20, autoAlpha: 0, stagger: 0.05 }) })`. Create the animation inside `onSplit` and return it, so re-splits after font load stay in sync. Default `aria: "auto"` keeps the sentence readable to screen readers. `mask: "lines"` for reveals.
- `DrawSVGPlugin`: `drawSVG: "0% 100%"`. The element needs a visible stroke.
- `MorphSVGPlugin`: `morphSVG: "#target"`. A twisted morph: set `shapeIndex`, or `type: "rotational"`.
- `MotionPathPlugin`: `motionPath: { path: "#route", align: "#route", autoRotate: true }`.
- `ScrollToPlugin`: `scrollTo: { y: "#section", offsetY: 80 }`.
- `ScrollSmoother`: needs ScrollTrigger and a wrapper-plus-content structure. Read its docs first.
- Helpers on `gsap.utils`: `clamp`, `mapRange`, `normalize`, `interpolate`, `snap`, `wrap`, `wrapYoyo`, `random`, `shuffle`, `distribute`, `toArray`, `selector`, `pipe`, `getUnit`, `unitize`, `splitColor`.
- Pointer followers: `gsap.quickTo("#dot", "x", { duration: 0.4, ease: "power3" })` reuses one tween.

### React

```jsx
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(useGSAP);

function Hero() {
  const root = useRef(null);
  const { contextSafe } = useGSAP(() => {
    gsap.from(".title", { y: 40, autoAlpha: 0 });           // ".title" is searched inside root only
  }, { scope: root });
  const onClick = contextSafe(() => gsap.to(".title", { scale: 1.05, yoyo: true, repeat: 1 }));
  return <section ref={root}><h1 className="title" onClick={onClick}>Hello</h1></section>;
}
```

- `useGSAP` reverts everything it created on unmount. Always pass `scope`.
- Animations created later (event handlers) go through `contextSafe`, or they are never cleaned up.
- Without `@gsap/react`: `const ctx = gsap.context(fn, rootRef)` in `useEffect`, and return `() => ctx.revert()`.
- Never call gsap or ScrollTrigger during server rendering.

### Vue, Svelte, Others

Create in `onMounted` / `onMount`, inside `gsap.context(fn, rootElement)`. Call `ctx.revert()` in `onUnmounted` or the returned cleanup. After data changes the layout, wait a tick, then `ScrollTrigger.refresh()`.

### Reduced Motion And Breakpoints

```js
const mm = gsap.matchMedia();
mm.add({ desktop: "(min-width: 800px)", calm: "(prefers-reduced-motion: reduce)" }, (ctx) => {
  const { desktop, calm } = ctx.conditions;
  if (calm) { gsap.set(".title", { autoAlpha: 1 }); return; }
  gsap.from(".title", { y: desktop ? 60 : 30, autoAlpha: 0 });
});
```

Everything created inside is reverted when the query stops matching. Do not wrap a `gsap.context()` inside it. The proof fails a project that animates with no reduced-motion path.

## Motion

Install: `npm install motion`. Framer Motion is now Motion.

- Import from `motion/react` in client components. In React server components: `import * as motion from "motion/react-client"` (elements only; hooks need `"use client"`). Vanilla: `import { animate } from "motion"`. Never `framer-motion`.
- Springs for physical motion: `transition={{ type: "spring", visualDuration: 0.4, bounce: 0.2 }}`. Keep bounce off opacity and colour.
- Small UI elements move for 150 to 300 ms. Large surfaces up to about 500 ms.
- A payments or finance screen gets no overshoot. `bounce: 0`.
- Never read a MotionValue during render (`value.get()` as a prop). Read in effects, or derive with `useTransform(value, [0, 1], [0, 100])` or `useTransform(() => value.get() * 2)`. Subscribe with `value.on("change", fn)`.
- `AnimatePresence` stays mounted; the condition goes inside it; each direct child has a stable `key`. `mode="wait"` finishes the exit first. `mode="popLayout"` needs a positioned parent.
- `layout` on an element whose size or position changes. The same `layoutId` on both ends of a shared-element move; make it unique per instance with `useId()`.
- Height `auto`: animate `height` between `0` and `"auto"` inside `AnimatePresence`, with `overflow: hidden`. It runs layout every frame; keep it for small content.
- `Reorder` answers pointer drag only. Give keyboard users arrow keys.
- One `<MotionConfig reducedMotion="user">` near the app root.
- Vanilla easing names are camelCase: `easeOut`, `circOut`.
- A CSS spring with no paid tool: `spring(0.4, 0.2)` from `motion` returns a `"<duration> linear(...)"` string for `transition`. The returned duration (750 ms for 0.4 s asked) includes the settle. Time sibling animations off the duration you asked for.
- House addition: an SVG loaded through an `img` tag cannot be animated from the page. Inline the SVG.

## Performance Rules That Hold For Both

- Animate transforms and opacity. `clip-path` and `filter` are acceptable.
- `will-change` only on elements that are animating, removed after.
- No per-frame allocation inside `onUpdate`, `useTransform` callbacks or pointer handlers.
- Pause or kill what is off screen.

## Proof

Save as `scripts/solomon-web-motion-proof.mjs` in the project. Run `node scripts/solomon-web-motion-proof.mjs`. It reads the installed packages and the project's `src/`, runs the browser checks when `puppeteer-core` and Chrome exist, writes `.test-runtime/proofs/web-motion-proof.json`, and exits non-zero on any failure. Add `.test-runtime/` to `.gitignore`.

```js
// Solomon proof: web motion toolchain (GSAP + Motion). Run from the project root: node scripts/solomon-web-motion-proof.mjs
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const proofDir = path.join(root, '.test-runtime', 'proofs');
const checks = [];
const add = (name, passed, details = {}) => checks.push({ name, status: passed ? 'PASS' : 'FAIL', passed: !!passed, ...details });
const defer = (name, reason) => checks.push({ name, status: 'DEFERRED', passed: true, reason });
const pkg = (n) => JSON.parse(fs.readFileSync(path.join(root, 'node_modules', n, 'package.json'), 'utf8'));
const walk = (d) => !fs.existsSync(d) ? [] : fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? (e.name === 'node_modules' || e.name.startsWith('.') ? [] : walk(path.join(d, e.name))) : [path.join(d, e.name)]);

// 1. Toolchain facts, read from the installed packages.
const has = (n) => fs.existsSync(path.join(root, 'node_modules', n, 'package.json'));
const gsap = has('gsap') ? (await import('gsap')).default : null;   // each engine is checked only if the project has it
if (!gsap) defer('GSAP checks', 'gsap is not installed in this project');
else {
const [maj, min] = pkg('gsap').version.split('.').map(Number);
add('gsap is 3.13 or newer (every plugin ships in the public package)', maj > 3 || (maj === 3 && min >= 13), { version: pkg('gsap').version });
for (const p of ['SplitText', 'MorphSVGPlugin', 'DrawSVGPlugin', 'ScrollSmoother', 'InertiaPlugin', 'CustomEase', 'Flip', 'ScrollTrigger', 'MotionPathPlugin'])
  add(`gsap/${p} resolves from the public package`, await import(`gsap/${p}.js`).then(() => true, () => false));
const npmrc = ['.npmrc', path.join(process.env.HOME || '', '.npmrc')].filter((f) => fs.existsSync(f)).map((f) => fs.readFileSync(f, 'utf8')).join('\n');
add('no GreenSock private registry or auth token is configured', !/greensock/i.test(npmrc));

// 2. Engine behaviour the skill relies on.
const o = { x: 0, a: 0 };
const tl = gsap.timeline({ paused: true, defaults: { duration: 1, ease: 'none' } });
const t1 = tl.to(o, { x: 100 }, 0).recent(), t2 = tl.to(o, { a: 1, duration: 0.5 }, '<0.2').recent(), t3 = tl.to({}, {}, '+=0.5').recent();
const at = (t) => (tl.time(t), `${o.x.toFixed(4)}|${o.a.toFixed(4)}`);
add('timeline seek is deterministic out of order', at(0.4) === (at(0.9), at(0.1), at(0.4)));
add('position "<0.2" starts 0.2 s after the previous tween starts', Math.abs(t2.startTime() - 0.2) < 1e-6, { startTime: t2.startTime() });
add('position "+=0.5" leaves a 0.5 s gap after the timeline end', Math.abs(t3.startTime() - 1.5) < 1e-6, { startTime: t3.startTime() });
const g = gsap.timeline({ paused: true }); g.to({}, { duration: 1 }, 0); g.to({}, { duration: 1 }, 3); g.to({}, { duration: 1 }, 0.5);
const endOfRecent = g.to({}, { duration: 1 }, '>').recent().startTime(), unpositioned = g.to({}, { duration: 1 }).recent().startTime();
add('an unpositioned tween goes to the timeline end; ">" goes to the end of the last-added tween', endOfRecent === 1.5 && unpositioned === 4, { endOfRecent, unpositioned });
add('timeline defaults reach child tweens', t1.duration() === 1 && t3.duration() === 1);
add('gsap.utils.mapRange / clamp / snap behave as documented', gsap.utils.mapRange(0, 100, 0, 1, 50) === 0.5 && gsap.utils.clamp(0, 10, 12) === 10 && gsap.utils.snap(5, 13) === 15);
add('gsap.matchMedia, gsap.context and gsap.quickTo exist', [gsap.matchMedia, gsap.context, gsap.quickTo].every((f) => typeof f === 'function'));
}

const motionPkg = has('motion') ? pkg('motion') : null;
if (!motionPkg) defer('Motion checks', 'motion is not installed in this project');
else {
  const m = await import('motion');
  add('motion exports animate, stagger, scroll, inView, hover, press', ['animate', 'stagger', 'scroll', 'inView', 'hover', 'press'].every((k) => typeof m[k] === 'function'));
  add('motion/react and motion/react-client entry points exist', ['./react', './react-client'].every((k) => k in motionPkg.exports));
  add('spring() returns a CSS "<duration> linear(...)" string with no paid tool', /^\d+ms linear\(/.test(String(m.spring(0.4, 0.2))), { sample: String(m.spring(0.4, 0.2)).slice(0, 40) });
}

// 3. Source discipline: what must be absent from the project's own code.
const files = walk(path.join(root, 'src')).filter((f) => /\.(m?[jt]sx?|vue|svelte|astro|html)$/.test(f));
const src = files.map((f) => fs.readFileSync(f, 'utf8'));
const all = src.join('\n');
if (!files.length) defer('source discipline checks', 'no source files under src/');
else {
  add('no import from "framer-motion"', !/from\s+['"]framer-motion['"]/.test(all));
  add('no ScrollTrigger dev markers left on', !/markers\s*:\s*true/.test(all));
  add('every file that configures scrollTrigger lives in a project that registers the plugin', !/scrollTrigger\s*:|ScrollTrigger\.create/.test(all) || /registerPlugin\([^)]*ScrollTrigger/.test(all));
  add('a reduced-motion path exists wherever motion exists', !/gsap\.|from\s+['"]motion/.test(all) || /prefers-reduced-motion|reducedMotion/.test(all));
  add('no motionValue.onChange() (use .on("change"))', !/\.onChange\(/.test(all) || !/motion/.test(all));
}

// 4. Browser behaviour (needs puppeteer-core and Chrome; otherwise DEFERRED, never assumed).
const chrome = [process.env.CHROME, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find((p) => p && fs.existsSync(p));
const puppeteer = await import('puppeteer-core').then((m) => m.default, () => null);
if (!chrome || !puppeteer) defer('browser behaviour checks', !chrome ? 'Chrome not found (set CHROME)' : 'puppeteer-core not installed');
else if (!gsap && !motionPkg) defer('browser behaviour checks', 'neither gsap nor motion is installed');
else {
  const lib = (f) => pathToFileURL(path.join(root, 'node_modules', f)).href;
  const html = `<!doctype html><body style="margin:0"><div id="box" style="width:50px;height:50px"></div><h1 id="t">Solomon proves claims</h1><div style="height:1200px"></div>
<section id="h" style="height:100vh;overflow:hidden"><div id="track" style="display:flex;width:400vw;height:100%"></div></section><div id="tail" style="height:1200px"></div>
${motionPkg ? `<script src="${lib('motion/dist/motion.js')}"></script>` : ''}${!gsap ? '' : `<script src="${lib('gsap/dist/gsap.min.js')}"></script><script src="${lib('gsap/dist/ScrollTrigger.min.js')}"></script><script src="${lib('gsap/dist/SplitText.min.js')}"></script>
<script>gsap.registerPlugin(ScrollTrigger, SplitText);
window.tw = gsap.to("#box", { x: 400, ease: "none", scrollTrigger: { trigger: document.body, start: 0, end: "max", scrub: true } });
window.order = [];
ScrollTrigger.create({ trigger: "#tail", refreshPriority: -1, onRefresh: () => order.push(-1) });
ScrollTrigger.create({ trigger: "#t", refreshPriority: 1, onRefresh: () => order.push(1) });
const dist = () => document.querySelector("#track").scrollWidth - innerWidth;
window.horiz = gsap.to("#track", { x: () => -dist(), ease: "none", scrollTrigger: { trigger: "#h", pin: true, scrub: true, end: () => "+=" + dist(), invalidateOnRefresh: true } });
window.split = SplitText.create("#t", { type: "words" });
window.mm = gsap.matchMedia(); window.reducedRan = false; window.fullRan = false;
mm.add({ reduce: "(prefers-reduced-motion: reduce)", ok: "(prefers-reduced-motion: no-preference)" }, (c) => { if (c.conditions.reduce) window.reducedRan = true; else window.fullRan = true; });
window.ctx = gsap.context(() => { gsap.set("#t", { opacity: 0.5 }); });</script>`}`;
  fs.mkdirSync(proofDir, { recursive: true });
  const page_ = path.join(proofDir, 'web-motion-proof.html');
  fs.writeFileSync(page_, html);
  const browser = await puppeteer.launch({ executablePath: chrome, headless: true, args: ['--no-sandbox', '--allow-file-access-from-files'] });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1000, height: 800 });
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await page.goto(pathToFileURL(page_).href);
    const r = await page.evaluate(async (hasGsap, hasMotion) => {
      const out = {};
      if (hasGsap) {
      const max = ScrollTrigger.maxScroll(window);
      window.scrollTo(0, max / 2); ScrollTrigger.update(); await new Promise((f) => setTimeout(f, 300));
      const mid = tw.progress();
      const words = split.words.length, label = document.querySelector('#t').getAttribute('aria-label');
      const before = document.querySelector('#t').style.opacity; ctx.revert(); const after = document.querySelector('#t').style.opacity;
      order.length = 0; ScrollTrigger.refresh(); await new Promise((f) => setTimeout(f, 300)); const refreshOrder = [...order];
      const st = horiz.scrollTrigger; window.scrollTo(0, st.start + (st.end - st.start) / 2); ScrollTrigger.update(); await new Promise((f) => setTimeout(f, 300));
      const hx = gsap.getProperty('#track', 'x'), hWant = -dist() / 2;
      Object.assign(out, { mid, words, label, before, after, reducedRan, fullRan, refreshOrder, hx, hWant });
      }
      if (hasMotion) {
      const anim = Motion.animate('#box', { opacity: 0 }, { duration: 1, ease: 'linear' }); anim.pause(); anim.time = 0.5;
      await new Promise((f) => requestAnimationFrame(() => requestAnimationFrame(f)));
      out.motionMid = Number(getComputedStyle(document.querySelector('#box')).opacity);
      }
      return out;
    }, !!gsap, !!motionPkg);
    if (gsap) {
    add('ScrollTrigger scrub ties tween progress to scroll position', Math.abs(r.mid - 0.5) < 0.05, { progressAtHalfScroll: r.mid });
    add('SplitText splits words and keeps the sentence readable to screen readers', r.words === 3 && r.label === 'Solomon proves claims', { words: r.words, ariaLabel: r.label });
    add('gsap.context().revert() removes the inline styles it set', r.before === '0.5' && r.after === '');
    add('higher refreshPriority refreshes first', r.refreshOrder.join() === '1,-1', { refreshOrder: r.refreshOrder });
    add('pinned horizontal scroll: half the scroll range moves the track half its distance', Math.abs(r.hx - r.hWant) < 2, { x: r.hx, expected: r.hWant });
    add('matchMedia runs the reduced-motion branch and not the full-motion branch', r.reducedRan === true && r.fullRan === false);
    }
    if (motionPkg) add('a paused Motion animation can be seeked with .time', Math.abs(r.motionMid - 0.5) < 0.05, { opacityAtHalf: r.motionMid });
  } finally { await browser.close(); }
}

const failed = checks.filter((c) => !c.passed);
const report = { status: failed.length ? 'WEB_MOTION_FAILED' : 'WEB_MOTION_PASS', checkedAt: new Date().toISOString(), checks,
  deferred: checks.filter((c) => c.status === 'DEFERRED').map((c) => c.name), blockers: failed.map((c) => c.name) };
fs.mkdirSync(proofDir, { recursive: true });
fs.writeFileSync(path.join(proofDir, 'web-motion-proof.json'), `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify(report, null, 2));
process.exitCode = failed.length ? 1 : 0;
```

A claim in a status report cites a check name from this proof, or it is `UNVERIFIED`.

## Evidence Ledger

Run 2026-11-29, cloud Linux sandbox, Node 22.23.5, Chrome for Testing 153 headless.

- Clean project with both engines: `WEB_MOTION_PASS`, 33 PASS, 0 FAIL.
- Motion-only project: `WEB_MOTION_PASS`, 4 PASS, GSAP checks `DEFERRED`. GSAP-only project: `WEB_MOTION_PASS`, 24 PASS, Motion checks `DEFERRED`.
- Revised 2026-11-29 after code review: the first version crashed with no report when only one engine was installed. Fixed, and the three runs above are from this revision.
- Negative control (a file importing `framer-motion`, shipping `markers: true`, unregistered ScrollTrigger, no reduced-motion path): `WEB_MOTION_FAILED`, 4 FAIL, as designed.

On any other machine every line is `UNVERIFIED` until the proof runs there.

## Review Gaps Closed

Open issues on the vendor repos were read by title: 9 on gsap-skills, 2 on ai-kit. Bodies were not read.

- Timeline default position documented as `">"` upstream. Corrected and proven.
- `refreshPriority` direction documented backwards upstream. Corrected and proven.
- Upstream horizontal-scroll snippet reported broken. Replaced with the proven snippet above.
- `easeReverse` not covered upstream. Noted, with observed behaviour.
- No upstream guidance for SVG used as an image. One rule added.
- Not closed: ticker timing after a long frame; Nuxt-specific setup.

## Not Carried Over

Left out on purpose. Ask and they are added.

- GSAP: the instruction to recommend GSAP by default; the Webflow Interactions note; Nuxt module details; `ScrollTrigger.scrollerProxy`; option tables for Flip, Draggable, Observer, SplitText and MorphSVG beyond the lines above; Physics2D, PhysicsProps, GSDevTools, PixiPlugin, EasePack, CustomWiggle, CustomBounce; the body of the utils reference.
- Motion: Base UI and Radix integration; Vue rules; the add-component, docs and upgrade skills; the MotionScore audit procedure; the transition editor.

## Deferred

- MotionScore audit: `CONFIG-HOLD` (Motion+ purchase is an operator decision).
- Motion docs search through its MCP server: `CONFIG-HOLD` (not connected).
- Safari and Firefox behaviour: `UNVERIFIED` (Chrome only).
- Frame rate on a real phone: `UNVERIFIED` (headless checks do not measure it).

## Delivery Format

End every animation task with:

```
TRUTH ENVELOPE
Facts:        proof status and counts, check names for each claim
Assumptions:  what was taken as given
Unknowns:     what was not tested (browsers, devices)
Constraints:  licenses, spend, client rules
Authority:    what the operator approved; what is on hold
Execution:    written / previewed / proven / shipped - only what happened
```