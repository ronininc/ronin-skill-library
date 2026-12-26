---
name: s-tier-web-stack
description: The "20 tools to make your website s-tier not slop" list (Adam Hayes, @adam_ha_yes, reel DhLtWVNxcI8, 2026-12-20) graded item by item — 18 real products plus one platform API (WebGL) and one technique (Shaders) sold as tools; 13 of the 18 are permissive-clean (MIT / Apache-2.0), and the traps are GSAP (100% free since 2025-04-30 but under GreenSock's proprietary no-charge license, NOT open source), Spline (proprietary cloud editor, watermarked free exports, self-hosting is Enterprise-only), Rive (MIT runtimes, but the editor is a paid seat and free exports carry a splash screen), React Bits (MIT + Commons Clause — not OSI, components may not be sold or redistributed), Aceternity UI (free tier has no published license text; Pro is a proprietary end-product license), p5.js (LGPL-2.1), and Theatre.js (Apache-2.0 core, AGPL-3.0 studio, public repo quiet since Aug 2024). The headline claim is unverified — the reel demonstrates nothing, shows no site, and its own comments carry the performance counterweight. Sovereign recipe = a small self-hosted subset behind the ronininc.org CSP rule (external .js only), one or two motion moments per page, never the whole list at once. Use when a Ronin site build reaches for an animation/3D library, a component kit, or any "s-tier" tool list.
---

# S-Tier Web Stack — Distilled Skillset

Distilled 2026-12-21 from @adam_ha_yes (Adam Hayes)
reel DhLtWVNxcI8 (posted 2026-12-20 11:59; shortcode
verified against the returned permalink at intake —
`https://www.instagram.com/reel/DhLtWVNxcI8/`).
Cross-checked the same day against primary sources:
Webflow's GSAP announcement (2025-04-30) and the GSAP
Standard License, the theatre-js/theatre repo license
split, p5js.org/copyright, Spline's pricing page,
Rive's pricing page and the MIT LICENSE in
rive-app/rive-runtime, and the published license
terms of React Bits and Aceternity UI. Nothing was
installed or run.

## What the reel actually is

A 17-second talking-head listicle. The creator reads
20 names aloud while a numbered list fills in beside
him under the on-screen headline "20 tools to make
your website s-tier not slop." The caption is empty.
There is no demo, no site shown, no before/after, no
metric of any kind — the entire evidentiary content
is the list itself. It is not marked as an ad and
carries no comment-keyword funnel (6 comments, all
casual); the two substantive ones cut against the
headline — one warns WebGL/Three.js is "too laggy…
only use them on designer portfolios and that too,
with limits," another jokes that loading all of them
without defer zeroed his conversion rate. Treat the
reel as a table of contents for vetting, not as
evidence any of it works.

## The 20, graded by layer (licenses verified 2026-12-21)

**3D / WebGL layer**
- **Three.js** — MIT. The default WebGL scene library.
  Clean.
- **React Three Fiber** — MIT. React renderer for
  Three.js (pmndrs). Clean.
- **Babylon.js** — Apache-2.0. Full engine, heavier
  than Three.js. Clean.
- **OGL** — MIT. Minimal WebGL library — the
  low-footprint alternative when Three.js is more
  than the page needs. Clean.
- **PixiJS** — MIT. 2D WebGL/WebGPU renderer.
  Clean.
- **WebGL** — NOT A TOOL. It is the Khronos browser
  API the libraries above wrap. Listing it as a
  purchasable/installable "tool" is a category
  error.
- **Shaders** — NOT A TOOL. GLSL shader authoring is
  a technique, not a product. Second category error.

**Motion layer**
- **GSAP** — 100% free since 2025-04-30, including
  every former Club plugin (SplitText, MorphSVG,
  ScrollSmoother), commercial use covered — VERIFIED
  via Webflow's announcement. BUT it is **not open
  source**: it ships under GreenSock's proprietary
  Standard "No Charge" License, which bans using
  GSAP inside a competing no-code visual animation
  builder and which Webflow can amend. Free ≠ MIT.
  Fine for building sites; never present it as
  open-source, and re-check terms if a Ronin product
  ever ships an animation *builder*.
- **Motion** (motiondivision, ex-Framer Motion) —
  MIT. Clean.
- **Anime.js** — MIT. Clean, small.
- **Lenis** — MIT. Smooth-scroll library. Clean.
- **Lottie** (lottie-web, Airbnb) — MIT. Plays
  After Effects exports (Bodymovin JSON). The
  library is clean; the *assets* still come from a
  designer's AE seat — see Rules.
- **Theatre.js** — split license: `@theatre/core`
  and `@theatre/r3f` are Apache-2.0 and are the only
  parts that ship; `@theatre/studio` (the visual
  editor) is **AGPL-3.0**, dev-time only — never
  vendor the studio. Maintenance flag: the public
  repo has been quiet since Aug 2024 with 1.0
  developed in a private repo — pin 0.7.x knowingly.
- **p5.js** — **LGPL-2.1** (p5js.org/copyright).
  Ship it unmodified as a separate library file
  with its license and source reachable; do not
  statically bundle/modify it into a closed build
  without revisiting the LGPL terms. Its docs and
  examples pages sit under CC BY-NC-SA 4.0 — do not
  lift example code into commercial work on the
  assumption it shares the library's license.

**Design-tool layer (the egress seats)**
- **Spline** — proprietary cloud editor (Spline,
  Inc.). Free plan: limited files, **watermarked web
  exports**; watermark removal starts at paid tiers
  ($12–60/seat/mo); **self-hosted export is
  Enterprise-only** — hosted embeds load from
  Spline's CDN, so a Spline hero is a live
  third-party dependency on your page. The runtime
  publishes no license on npm. Refuse as a site
  dependency; if a scene is ever prototyped there,
  re-build it in Three.js/OGL before it ships.
- **Rive** — two halves with opposite postures. The
  **runtimes are MIT** (rive-app org; no royalties,
  no runtime fees, files never phone home —
  VERIFIED on rive.app/pricing and the rive-runtime
  LICENSE). The **editor is a proprietary hosted
  seat**: free exports play a Rive splash screen;
  shipping clean starts at Cadet $9/seat/mo. Absorb
  the runtime; treat the editor as a rented design
  seat, never a stack dependency.

**Component-kit layer**
- **shadcn/ui** — MIT, and architecturally the
  honest one: components are copied into your repo
  and become your code. Clean.
- **Magic UI** — MIT. Clean.
- **React Bits** — **MIT + Commons Clause**: use in
  any product is fine, but you may **not sell,
  sublicense, or redistribute the components
  themselves** — alone, bundled, or ported. Not an
  OSI open-source license. Using a background on a
  client site is fine; harvesting components into a
  Ronin kit, template, or library is a direct
  violation.
- **Aceternity UI** — free tier (~118 components)
  is stated usable in personal and commercial
  projects, but **no license text for the free
  components could be found** on the site or a repo
  (there is no public repo) — the risk is the
  absence of a grant. Pro items sit under the
  proprietary Aceternity License: unlimited end
  products for you or clients, **no redistribution
  of source, no marketplace templates**. Use in a
  finished client site within those terms; never
  harvest.

## Claims graded (reel vs source)

- **"20 tools" — PARTLY TRUE.** 18 are real,
  named products or libraries. WebGL is a platform
  API and "Shaders" is a technique; the count is
  padded by two category errors.
- **Every named product exists and does roughly
  what its name implies — VERIFIED.** All 18 were
  confirmed against their own repos/sites/pricing
  pages during this vetting.
- **"Make your website s-tier not slop" —
  UNVERIFIED as stated.** No website is shown, no
  outcome measured, no comparison made. Tool choice
  is not a quality mechanism: the same libraries
  power slow, heavy pages, and the reel's own
  comment section supplies the counterweight
  (performance limits, conversion joke). What makes
  a page feel top-tier is restraint, art direction,
  and performance budget — the list is inventory,
  not a recipe.
- **The implied claim "these are all free/open to
  use" — PARTLY TRUE, false at the edges that
  matter.** 13 of 18 are permissive-clean. The other
  five each carry a condition the reel never
  mentions: GSAP is proprietary-free (not open
  source), Spline watermarks and hosts your scene,
  Rive's clean exports are a paid seat, React Bits
  forbids redistribution, Aceternity's free tier has
  no published license, plus p5.js's LGPL terms and
  Theatre studio's AGPL.

## Egress map

- **The libraries themselves: zero egress when
  self-hosted.** Every MIT/Apache entry is plain JS
  that runs in the visitor's browser; nothing phones
  home. Self-hosting is the whole game.
- **CDN loading is the silent egress.** Pulling
  Three.js/GSAP/etc. from a public CDN hands every
  visitor's IP and timing to that CDN. Vendor the
  files into the site repo instead.
- **Spline hosted embeds are a live dependency:**
  the scene loads from Spline's servers on every
  page view — availability, watermark, and data
  flow all sit with Spline. Enterprise self-hosting
  is the only exit, which is the lock-in working as
  designed.
- **Rive hosted pages / embed URLs** (Voyager+)
  are the same shape; a downloaded `.riv` file
  played by the MIT runtime is not — prefer the
  file.
- **Registry installs are build-time egress only:**
  shadcn-style CLI adds (Aceternity's registry/MCP
  included) pull source from the vendor at build
  time. What lands in the repo is then yours to
  read — read it before it ships.

## Sovereign recipe (Ronin posture)

- **Slot: the site motion/3D shelf for
  ronininc.org and client sites** — beside
  `direct-manipulation-portfolio` (the tactile
  component set this list feeds) and
  `code-animation-studio-stack` (which already
  carries GSAP + Three.js). This skill is the
  license-and-selection gate for that shelf.
- **The standing subset (self-hosted, permissive):**
  GSAP or Motion for DOM motion (GSAP's terms
  re-checked per Rules), Lenis for smooth scroll,
  Three.js — or OGL when the scene is small — for
  the one 3D moment, Rive's MIT runtime or Lottie
  for lightweight interactive marks, shadcn/ui +
  Magic UI as the component base. Babylon.js and
  PixiJS stay on the shelf for game-like surfaces
  only; p5.js for generative sketches, shipped
  unmodified per LGPL.
- **ronininc.org hard rules apply unchanged:** CSP
  is `script-src 'self'` — all behavior lives in
  external `.js` files in the repo, no inline
  scripts, no CDN tags; verify by a live browser
  click test against the served page, never by
  reading source.
- **Restraint is the actual "s-tier" mechanism:**
  one or two motion moments per page (the
  direct-manipulation principle), a performance
  budget the page must meet with the libraries
  loaded, `prefers-reduced-motion` honored, and a
  low-power/mobile fallback. Loading all 20 — or
  even six — is the slop the headline claims to
  cure.
- **Refuse:** Spline as a page dependency (hosted
  embed + watermark + Enterprise-only self-host),
  any harvested React Bits or Aceternity component
  in anything Ronin redistributes, Theatre studio
  in any shipped bundle, and any "open source"
  label for GSAP in Ronin copy.
- **First proof gate:** the next ronininc.org
  section built from this shelf ships with the
  subset above vendored locally, passes the live
  click test under the real CSP headers, and holds
  its performance budget on a mid-tier phone —
  receipted like any other site change. Until then
  this skill is a graded catalog, not a deployed
  stack.

## Components (each independently callable)

- `license-gate` — for any animation/3D/component
  library proposed for a Ronin build: read the
  LICENSE file or published terms (never the badge),
  classify permissive / proprietary-free /
  commons-clause / seat-gated, and name the exact
  act it forbids before the library is chosen.
- `layer-pick` — choose by layer, one tool per job:
  motion (GSAP/Motion/Anime.js), scroll (Lenis),
  3D (Three.js/OGL/Babylon), 2D canvas
  (PixiJS/p5.js), interactive marks (Rive runtime/
  Lottie), components (shadcn/Magic UI). A second
  tool in the same layer needs a named reason.
- `cdn-strip` — replace every CDN script tag with a
  vendored local file at a pinned version, and
  record the version + license in the site repo.
- `splash-and-watermark-check` — before any
  design-tool export ships (Spline, Rive free),
  confirm the paid tier removed the vendor mark and
  the file plays from Ronin's own hosting.

## Rules

- **Free is not a license.** GSAP costs $0 and is
  still proprietary; React Bits costs $0 and still
  forbids redistribution. The grade is always the
  license text, never the price tag or the README
  badge.
- **Never harvest a component kit into anything
  Ronin ships as a product** unless its license
  permits redistribution in terms (Magic UI and
  shadcn/ui do; React Bits and Aceternity do not).
  Using a component inside a finished site and
  reselling the component are different acts —
  keep them separate.
- **AGPL stays out of shipped bundles.** Theatre
  studio is a dev-time editor; if a build ever
  needs it at runtime, that is a fork-and-review
  decision for Robbie, not a default.
- **Design-tool seats are rentals, recorded as
  such.** Spline and Rive editor work product must
  leave the tool as a file Ronin hosts (`.riv`,
  exported JSON, rebuilt scene) before it counts as
  an asset; a hosted embed is a dependency, not an
  asset.
- **One page, one budget.** Every library added to
  a page is weighed against the page's performance
  budget in the same commit that adds it; a page
  that misses budget loses the library, not the
  budget.

## Walls / unverified

- Nothing was installed or run — every license and
  pricing statement is source-grade (vendor pages
  and LICENSE files read 2026-12-21), and no
  performance claim about any library was measured
  on a Ronin seat.
- Aceternity UI's free-tier license text was not
  found in any primary source; the "commercial use
  OK" grade rests on the vendor's own FAQ wording.
  Get the grant in writing before a paid client
  build leans on a free component.
- GSAP's license is Webflow-amendable by design;
  the 2025-04-30 free terms are today's fact, not a
  perpetual grant. Re-check at each major pin.
- Theatre.js 1.0 is being developed in a private
  repo; its eventual license and API are unverified
  until it lands publicly.
- The reel's author bio claims ($4M raised, builder
  in residence) were not vetted — they are not
  load-bearing for the list and were not graded.

## Registration

Ronin library: `~/workspace/custom-skills/s-tier-web-stack/`
(indexed in `~/workspace/custom-skills/INDEX.md` as #73).
CRM methods registration queued — see
`~/workspace/custom-skills/REGISTRATION-QUEUE.md`; this file
is the distilled source of truth until the CRM entry lands
and points back here.
