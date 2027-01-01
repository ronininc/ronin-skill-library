---
name: bob-rattle-3d-engine
description: Bob (Bndrwe/bob) — a one-day-old, MIT-licensed, Sculta-Pipe-compatible headless 3D modeling + path-tracing engine for AI agents, written in Anthropic's Rattle (a research-preview verified language Anthropic itself says is unmaintained, unaudited, and not for production). Real code, real bench harness, self-measured speed claims, no prebuilt binary, x86_64-Linux only. Use when grading Bob vs Sculta/Blender for a Ronin 3D seat, or when absorbing its per-part JSON receipt contract and one-screen spec pattern — never as a production adoption on its README.
---

# Bob (Rattle 3D engine) — Distilled Skillset

Distilled 2026-12-19 from Robbie's bare link drop
(2026-12-19 03:48 MST) of `https://github.com/Bndrwe/bob`.
Vetted the same day against the source itself: repo
cloned read-only and pinned at HEAD
`05ad343f6241bc3533fc1c696c31ecfd5e895051`
(2026-12-19 10:44 UTC, author "Andrew"), README and
LICENSE read in full, `src/cli.rt` and `src/main.rt`
read in full, BUILD.bazel / MODULE.bazel, kernel
README, the repo's own agent skill
(`skills/bob/SKILL.md`), bench method + results
(`bench/results/BLENDER.md`, generated 2026-12-19
09:49 UTC), the Cycles comparison note
(`docs/render_compare/README.md`), and both fetch
scripts. GitHub API for maturity signals. Web check
for the Rattle toolchain claim. **Nothing was
installed, built, or run — no Bob binary, no Bazel,
no Rattle. Every performance number below is the
author's own measurement, graded as such.**

## What Bob actually is (vetted 2026-12-19)

- A **headless 3D modeling, lighting and rendering
  engine for AI agents**, written in **Rattle**:
  an agent writes a short `.pipe` script, Bob builds
  solid parts, reports a closed-solid check per part,
  exports GLB / STL / OBJ, and can path-trace a PNG
  of the scene. CLI shape (from `src/cli.rt`,
  version string `0.1.0`):
  `bob eval [--json] [--out FILE.glb|.stl|.obj]
  [--render FILE.png] [--scene] [--spp N]
  [--size WxH] SCRIPT`, plus `bob render`,
  `bob inspect FILE.stl|.obj`, `bob spec` (the whole
  language on one screen, for an agent's context),
  and `bob version`.
- **Modeling:** primitives (box, cylinder, cone,
  sphere, torus, revolve, extrude, tubes), union /
  cut / intersect on polygon meshes ("exact local
  booleans and a BSP fallback"), bevel, shell,
  solidify, subdivision surface, mirror, array,
  radial copies. Per-part JSON report in `cli.rt`:
  verts, faces, tris, `watertight`, boundary edges,
  non-manifold edges, components, genus, volume,
  surface area, bounding box, material.
- **Materials / light / render:** Principled-style
  BSDF (metal, roughness, glass, clearcoat, sheen,
  emission), procedural shaders, photo textures
  (colour / roughness / bump maps box-projected in
  world space, no UVs; `tools/totex.py` converts a
  photo to Radiance `.hdr` locally with PIL), point /
  spot / area / sun lights, sky, and a path tracer
  with BVH, denoiser and ACES tone mapping. GLB
  export carries PBR materials, lights
  (KHR_lights_punctual) and camera.
- **Language compatibility is the strategic fact:**
  the language is **Sculta-Pipe** — scripts for
  Sculta (formerly Forma) run on Bob. Bob is, in
  effect, a second, independent implementation of
  the pipe lane Ronin already has distilled in
  `sculta-headless-3d`, plus the two things Sculta
  does not have: lights and a real path tracer.
- **Architecture:** 177 files. All engine code is
  Rattle (`.rt`) under `src/` (at, cli, conv, csg,
  export, lang, math, mesh, ops, real, render,
  text) plus a `kernel/` crate (closed-solid check
  + GLB container, with AnTT contracts/proofs).
  By design only `cli.rt` does IO — file read/write,
  stdin/stdout, threads, env args; every other
  module is marked confined. Bench harness, figures
  and converters are Python; build is Bazel.
- **The build is the wall.** There is **no release,
  no tag, and no prebuilt binary** (GitHub releases:
  none at vetting). Building requires Bazel plus a
  local checkout of `anthropics/rattle` symlinked at
  `third_party/rattle` with its compiler already
  bootstrapped (`MODULE.bazel` says so plainly).
  `src/main.rt` declares `#![targets("x86_64-linux")]`
  — **x86_64 Linux only: no macOS, no Apple Silicon,
  no Windows target as shipped.**

## The Rattle problem (the part the README underplays)

Rattle is real: Anthropic published
`anthropics/rattle` on 2026-12-17 — a Rust-like,
dependently typed language whose contracts are
proved through to x86-64 Linux executable bytes,
released explicitly as infrastructure for a world
where LLMs write most code. Bob's README calls it
"Anthropic's verified systems language" and stops
there. What Anthropic's own release says, and Bob's
README does **not** say:

- **Research preview. Not maintained. Not accepting
  contributions. Not security audited.**
- **Known holes in AnTT and Rattle; Anthropic asks
  readers not to use either for production.**
- Proofs stop at Anthropic's model of x86/Linux;
  the surface-language frontend is trusted, not
  proved.
- One target (x86-64 Linux, no glibc), AVX2 machine
  required, and bootstrapping the compiler is a
  multi-hour, tens-of-GB-RAM job (secondary-source
  figures: 16 GiB to run, 32 GiB / 4–6 hours on
  12 cores to bootstrap).

So Bob's toolchain is a two-day-old, deliberately
unmaintained research artifact. That does not make
Bob fake — the code is substantial and the bench
harness is honest work — but it caps what Bob can
ever be for Ronin today: a study object and a
benchmark candidate on a Linux x86_64 seat, never
a load-bearing production engine, and never a
reason to build Ronin code in Rattle.

**Proof scope, graded from Bob's own files:** the
`kernel/` README states the kernel is proved
(`bazel build //kernel` exits 0; contracts for
`is_closed`, `edges`, `in_range`, `glb`) and states
in the same breath that for everything in `src/`
"its proofs are not written yet." The top README's
line that `bazel build //:bob_proved` "proves every
operator, index, cast and float operation in them
safe" is therefore, at best, a safety-proof claim
without the functional contracts — the watertight
check has a proved contract; the booleans, exporter
and path tracer do not. Neither proof claim was
independently run by Ronin (building is exactly
what this intake does not do).

## Claims graded (README / HN launch post vs source)

- **"A 3D modeling, lighting and rendering engine
  for AI agents, written in Rattle" — VERIFIED.**
  `.rt` sources for modeller, booleans, exporters
  and path tracer are in tree; Rattle itself is
  real and two days older than Bob (above).
- **"One program of 1.03 MB (1,033,968 bytes) with
  no runtime dependencies" — PARTLY TRUE.**
  The 1,033,968-byte figure is the author's own
  bench footprint table (2026-12-19 run), not
  reproduced by anyone else; the same table's ldd
  closure is "0 files" beyond libc/libm/libgcc_s —
  so "no runtime dependencies" means no *extra*
  libraries, not no libc. And the *build-time*
  dependency is enormous (Bazel + a bootstrapped
  research compiler). The author's own Hacker News
  launch post the same day said **1.35 MB** — the
  number is moving hourly as the code changes.
- **"The language is compatible with Sculta-Pipe,
  so scripts for Sculta run unchanged" — PARTLY
  TRUE, well-supported for the tested set.**
  Bob's 32 bench tasks are Sculta's tasks;
  `bench/compare.py` cross-checks volume,
  watertightness, components and genus against
  Sculta, with 31/32 volumes within 0.5% (the
  subdivision blob is the outlier, and Bob's own
  results file explains it as cage-layout-dependent
  in every engine). Universal compatibility for
  arbitrary Sculta scripts is claimed, not proven.
- **"Every part is checked: watertightness,
  non-manifold and boundary edges, shell count,
  genus, volume, area, bounding box" — VERIFIED**
  as shipped behaviour in `cli.rt`'s report path
  and the kernel's `is_closed` contract. (Not
  run by Ronin; read, not executed.)
- **"Faster than Sculta on all 31 parts (1.45x to
  2.94x); whole run 2.0x Sculta, 220x Blender" —
  PARTLY TRUE as one self-measured run, FALSE AS
  STATED as a property of the engine.** Bob's own
  `BLENDER.md` (the honest document behind the
  README table) says: shared 4-core machine, load
  average 1.45–6.55 at start, medians of 5 runs,
  "individual runs of the same command varied by up
  to 4x," and "Bob-vs-Sculta wins or losses of a
  few ms on a single task are within noise." The
  README's geomean excludes the chess pawn (Blender's
  script does no boolean there — a disclosed, fair
  exclusion, but an exclusion); in-process, Bob's
  modeling is actually *slower* than Blender's on
  that pawn (3.71 ms vs 1.81 ms). Headline ratios
  also disagree across the author's own surfaces:
  README 220x whole-run vs Blender, `BLENDER.md`
  213.3x geomean, HN post 189x / 98x less memory /
  1.8x vs Sculta. Direction (Bob is much faster
  than a Blender process and modestly faster than
  Sculta on these small parts) is plausible and
  internally consistent; any specific multiplier
  is a moving, self-measured cell — the loopy rule
  applies: a multiplier names its cell or it
  doesn't get repeated.
- **"Closed solids: 32 of 32 (all three engines)" —
  VERIFIED as reported in the author's own run,**
  including GLBs re-imported into Blender and
  re-checked there (32/32 agree). Self-run, not
  third-party reproduced.
- **"A physically based picture / path tracer with
  BVH, denoiser and ACES" — VERIFIED as present;
  quality vs Cycles PARTLY TRUE by the author's
  own comparison.** `docs/render_compare/README.md`
  is admirably blunt: exposure, falloff and shadow
  shape agree closely with Cycles, but Bob is
  "somewhat noisier" at equal samples (plain random
  sampling, no light tree), its metal is
  single-scatter GGX and loses energy (white
  furnace 0.47 vs 0.50 at roughness 0.5), and the
  full 64-spp comparison run "was stopped before
  it finished, so `results.json` was not written."
  One earlier 16-spp measurement: Bob 2.4 s whole
  process vs Cycles 8.1 s on a machine under load —
  "only rough," per the author.
- **"Proved safe / verified" (implied by the
  Rattle framing) — PARTLY TRUE.** Kernel proved
  per its README; `src/` contracts not written
  (see above); and the proving toolchain itself
  carries Anthropic's known-holes / not-for-
  production warning. "Verified" in any Ronin
  sentence about Bob must carry all three
  qualifiers.
- **HN launch claim "it adds lights and
  path-traced rendering that Sculta doesn't have"
  — VERIFIED** against Ronin's own Sculta
  distillation: Sculta's renderer is a zero-GPU
  studio preview, not a path tracer, and it has
  no scene lighting model of this kind. This is
  Bob's one clear capability delta over Sculta.

## License verdict

- **Bob: MIT** — standard MIT text read in full
  (`LICENSE`, "Copyright (c) 2026 Andrew").
  Use, copy, modify, merge, publish, distribute,
  sublicense and **sell** are all permitted, with
  the copyright/permission notice retained; no
  warranty. **Nothing in Bob's license bars Ronin
  commercial use** — this is the cleanest license
  posture of any 3D intake in this library (Sculta
  is GPL-3.0-or-later by contrast).
- **The toolchain's license is separate:** Rattle
  is Apache-2.0 per its repo — also permissive.
  Rattle's barrier is not license, it is status
  (unmaintained research preview, above).
- **Fetched bench/example assets** (HDR environment
  maps, wood/brick photos) are described in the
  fetch scripts as CC0 and are **not in the repo**
  (gitignored, downloaded on demand from the
  three.js examples tree). They are not Bob's to
  license and not needed to use the engine.
- GitHub's API license field agrees: MIT.

## Egress map

- **The Bob binary: no network egress found.**
  `src/cli.rt` — the only IO module — uses local
  file read/write, stdin/stdout, thread count and
  env args only; there is no socket, HTTP client,
  telemetry, analytics, auto-update, account or
  credential handling anywhere in the CLI surface,
  and the other modules are confined (no IO) by
  construction. Caveat of method: this is a
  source-read of the CLI + architecture, not a
  packet capture of a built binary (none was
  built); a runtime egress capture is part of any
  trial gate, not claimed here.
- **The only outbound paths in the repo are two
  manual, opt-in shell scripts** a human runs by
  hand: `examples/textures/fetch.sh` and
  `bench/photoreal/fetch_hdr.sh`, both `curl`ing
  CC0 textures / HDR environment maps from
  `raw.githubusercontent.com/mrdoob/three.js`.
  Nothing runs them automatically; the engine
  works without them.
- **Support link:** the README's Buy Me a Coffee
  link (`buymeacoffee.com/bndrw88`) is a web link
  in documentation only — no code path touches it.
- `tools/totex.py` is local-only (PIL in, `.hdr`
  out). Bench Python scripts drive local Bob /
  Sculta / Blender binaries; no hosted service,
  no API key, no sign-up anywhere in the repo.

## Maturity signals

- **Age: one day.** Repo created **2026-12-18
  20:56 UTC**; vetted 2026-12-19. Version string
  `0.1.0`. **166 stars / 23 forks / 4 open issues**
  at vetting — a fast first day (Hacker News launch
  post 2026-12-19), which measures attention, not
  stability.
- **Authorship: effectively one author plus a
  first-day PR crowd.** Owner `Bndrwe` ("Andrew";
  GitHub account created 2025-04-20, 8 followers,
  21 public repos). Same-day merged PRs from
  outside handles (AegeanWorks, Ashay — bench
  fixes, docs, a GLB checker fix, PRs #8, #9, #15,
  #16, #18, #19, #22) show the repo is being
  actively swarmed and patched *today*; the bench
  tree still contains a `bench/regress/` folder of
  known-failing minimized crash/geometry repros,
  reported XFAIL unless `STRICT_REGRESS=1`.
- **No releases, no tags, no CI verdict claimed.**
  The regression suite is a shell script
  (`bench/tests.sh`: 32 tasks vs Sculta, 20
  handmade degenerate cases, seeded fuzz) that a
  user runs locally — good shape, no hosted proof
  it is green on HEAD.
- GitHub's language meter misreports the repo as
  Python (131 KB) because `.rt` is not a language
  GitHub knows; the engine is Rattle, the Python
  is bench tooling. Do not quote the language bar.

## Name traps

- **"Bob" is maximally generic.** The repo that
  counts is exactly `github.com/Bndrwe/bob`
  (owner `Bndrwe`, created 2026-12-18). Any other
  "bob" 3D tool, build tool or agent is a different
  project; cite owner + repo or say nothing.
- The support handle is spelled differently from
  the GitHub owner (`bndrw88` on Buy Me a Coffee
  vs `Bndrwe` on GitHub) — noted so a future
  payment/support check does not conflate or
  "correct" either spelling.
- **Sculta was formerly Forma** — Bob's "Sculta
  (formerly Forma)" is accurate, and older Forma
  material is Sculta material.
- **Rattle ≠ the language's hype.** "Anthropic's
  verified systems language" is true and
  incomplete in exactly the way detailed above;
  there is also a long tail of unrelated projects
  named Rattle. The one that counts is
  `anthropics/rattle`, 2026-12-17.

## Sovereign recipe (Ronin posture)

- **Lane:** headless agent 3D, beside
  `sculta-headless-3d` (same pipe language, GPL,
  runs anywhere incl. via npm/WASM),
  `agent-blender-scene-builder` (the escalation
  seat for characters / animation / sculpting),
  and `scene-as-code-vfx`. Bob's slot, if it ever
  earns one, is **the Linux-x86_64 fast lane for
  Sculta-Pipe parts that also need a lit,
  path-traced render** — the one job neither
  Sculta (preview only) nor Blender (heavyweight
  process) fits.
- **Absorb now, without adopting anything:**
  1. **The per-part JSON receipt contract** — one
     line per part carrying watertight /
     boundary / non-manifold / components / genus /
     volume / bbox / material. That is exactly the
     QC-gate shape the Ronin mocap/3D lanes already
     want; adopt it as the reporting standard for
     *any* pipe-lane engine, Sculta included.
  2. **`bob spec`** — the whole language on one
     screen, sized for an agent's context. A
     method-file pattern worth copying into every
     Ronin agent tool: one command, full surface,
     no doc crawl.
  3. **The kernel-contract idea** — a tiny proved
     core (`is_closed`, GLB container) under a
     larger unproved engine, with the boundary
     stated in the README of the core itself.
     Absorb the *honesty pattern*; do not absorb
     Rattle to get it.
  4. **Box-projected photo textures with no UVs**
     (`mat(texture=, rough_tex=, bump_tex=,
     tscale=)`) and the local `totex.py`
     conversion shape — a genuinely useful
     agent-3D move, implementable in the existing
     Sculta/Blender lanes without Bob.
  5. **The bench shape** — same 32 tasks, three
     engines, per-part volume/watertight cross-
     checks with GLBs re-imported into the rival
     engine. That is how an engine claim becomes
     a receipt; reuse it for the Sculta-vs-Bob
     trial if one is ever ordered.
- **Refuse:** adopting the Bob binary for
  production work (one day old, no release, known-
  failing regress folder); building anything
  Ronin-owned in Rattle (unmaintained, unaudited,
  not-for-production by its own author's order —
  and a multi-hour bootstrap before the first
  compile); quoting any Bob speed multiplier
  without its cell; and treating "proved kernel"
  as "proved engine."
- **Trial gate, if Robbie orders one:** Linux
  x86_64 seat only (this VM's class — **not the
  Studio Ultra: Bob cannot target Apple Silicon
  as shipped, and that single fact may end the
  conversation**); pin HEAD
  `05ad343f6241bc3533fc1c696c31ecfd5e895051` or a
  later named commit; build in an isolated tree
  with the Rattle checkout pinned and hashed;
  runtime egress capture proving the binary talks
  to nothing; run Bob's own 32 tasks **and** the
  Ronin dojo/character parts through both Bob and
  Sculta, compare per-part reports + volumes, and
  grade the path tracer against Cycles on the
  `docs/render_compare` scene with the run
  actually finished. Seat time for the Rattle
  bootstrap is part of the cost and gets reported
  as such.
- **Kingmaker wiring:** if trialed, Bob enters as
  a governed CLI adapter in the compiler lane
  (alongside the registered `scene3d-compiler`
  gap), invoked as `bob eval --json` with scripts
  confined to a job workspace and outputs hashed
  into the receipt — never as an MCP free-for-all,
  never auto-updated (there is nothing to update
  from: no releases exist).

## Components (each independently callable)

- `pipe-receipt-contract` — the per-part JSON
  report (watertight, edges, components, genus,
  volume, bbox, material) as the acceptance
  receipt for any pipe-lane modeling job.
- `one-screen-spec` — generate/keep a single
  `spec` output that teaches an agent a tool's
  whole language in one context load.
- `engine-cell-grade` — decompose any "Nx faster
  than Blender/Sculta" claim into its cell:
  task set, exclusions, machine, load, runs,
  median vs geomean, and whether the author's own
  detail file warns the gap is within noise.
- `sculta-compat-check` — run a `.pipe` script on
  both pipe engines and diff the per-part reports
  before trusting "runs unchanged."
- `rattle-status-check` — before any Rattle-based
  tool is graded: re-read Anthropic's current
  status for Rattle (maintained? audited? holes?)
  — a toolchain whose author says "not for
  production" grades every downstream claim.

## Owner ruling (Robbie, 2026-12-19 03:55 MST)

- **No native trial. "We have a translator."**
  Bob is NOT adopted as a seat and the Rattle
  toolchain is NOT bootstrapped as a production
  path. Bob's capability enters the Ronin stack
  the way foreign code enters it now: through
  the compiler lane's code-transfer compiler
  (registry v4, branch `compiler-lane`), which
  translates it into our stack — the same route
  as the PyTorch→MLX TRELLIS transfer. Bob is
  MIT, so translating its code is licensed.
- Honest state of that route: the translator's
  only built pair today is PyTorch/CUDA → MLX.
  A Rattle pair (source: Bob's `.rt`; target:
  a Ronin stack language) does not exist yet —
  building it is compiler-lane work, and until
  it receipts, Bob remains a study object.
- This supersedes the trial-gate framing below:
  the gate is kept as the *validation* standard
  for translated output (same 32 tasks, same
  receipts), not as a plan to run Bob natively.

## Rules

- **Bob is a study object and a translation
  source, not a seat.** One day old, no binary,
  research toolchain — nothing ships on Bob
  until a translated port receipts against the
  trial gate's standard.
- **A multiplier names its cell or it doesn't get
  repeated** (the loopy rule, applied to 3D):
  2.0x / 213x / 220x are three different cells
  from one noisy shared machine in one day.
- **"Verified" carries its qualifiers.** Kernel
  proved, engine contracts unwritten, prover
  itself known-holed and not for production —
  all three clauses, every time.
- **x86_64-Linux only is a seat fact, not a
  footnote.** No Mac/Studio path exists as
  shipped; do not let a Bob trial drift into a
  Studio plan.
- **MIT means the ideas *and* the code are
  liftable** — if a Ronin engine ever wants Bob's
  report shape or its box-projection approach,
  the license permits it with notice. Lifting
  code out of a one-day-old tree still means
  owning it from that day on.

## Walls / unverified

- Nothing installed, built, or run by Ronin —
  every capability and performance statement is
  repo-grade (source read + author's bench files)
  until a trial receipts real numbers.
- No third-party reproduction of any Bob number
  existed at vetting; the only external coverage
  is the author's own HN launch post, whose
  numbers already differ from the README's.
- The full Cycles render comparison was never
  finished by the author (`results.json` not
  written); render quality grading rests on one
  side-by-side image and the author's notes.
- Proof claims (kernel proved, `bob_proved` safe)
  were read, not re-checked — re-checking requires
  the Rattle bootstrap this intake deliberately
  did not perform.
- Missing from the public record: any prebuilt
  binary or checksum; any release/tag; a language
  reference beyond `bob spec` output and the
  bundled agent skill; macOS/ARM support or any
  statement about it; a maintainer commitment of
  any kind (the repo is one day old and its
  toolchain is explicitly unmaintained).

## Registration

Ronin library: `~/workspace/custom-skills/bob-rattle-3d-engine/`
(indexed in `~/workspace/custom-skills/INDEX.md` as #65).
CRM methods registration queued — see
`~/workspace/custom-skills/REGISTRATION-QUEUE.md`; this file
is the distilled source of truth until the CRM entry lands
and points back here.

---

## Re-vet 2026-12-23 (Robbie's re-drop of the repo URL)

Re-vetted at Robbie's order (2026-12-23 14:43 MST)
against the repo's current state, read-only via the
GitHub API, one lane. **Current HEAD:
`95f457187c69bf40772d079a3ca7f1fc7989b084`**
(2026-12-24 00:35 UTC, "Bob 1.2.1: smaller binary").
Delta vs the pinned 2026-12-19 baseline
(`05ad343f…`): **1,037 commits in five days**, 300+
files changed (compare-API cap), version string
0.1.0 → **1.2.1**. The original vetting above stands
as the record for `05ad343f`; the verdicts below
**supersede** it where they conflict.

### Verdict changes

- **Release / binary — CHANGED, the biggest delta.**
  Was: no release, no tag, no prebuilt binary; the
  build was the wall. Now: **18 tagged releases**
  (v0.1.1 → v1.2.1, 2026-12-19 → 2026-12-23), each
  shipping prebuilt binaries with `SHA256SUMS`,
  built by a new CI release workflow
  (`.github/workflows/release.yml`, 492 lines), plus
  an in-repo `dist/bob-linux-x86_64`. Building from
  source still requires Bazel + a bootstrapped
  Rattle checkout — but *using* Bob no longer
  requires building it.
- **Platform support — CHANGED, with a qualifier.**
  Was: x86_64-Linux only. The v1.2.1 release ships
  `bob-linux-x86_64` (1,146,937 B), `bob-windows-
  x86_64.exe`, `bob-macos-x86_64` and
  **`bob-macos-arm64`** (1,119,008 B), plus
  experimental GPU programs (`bob-gpu` for
  Linux/Windows; Metal and OptiX ports under
  `tools/`). The qualifier: `src/main.rt` at HEAD
  still declares only `#![targets("x86_64-linux")]`
  — the Linux binary is the Rattle-proved one; the
  Windows/macOS binaries are the same sources
  compiled with rustc (a native port under
  `tools/native/`), labeled **experimental** by the
  author, and gated in CI on producing byte-for-byte
  identical models to the Linux binary. So a Mac
  binary now exists; a *proved* Mac binary does not.
  The 2026-12-19 rule "no Mac/Studio path exists as
  shipped" is superseded by: a Studio could run the
  experimental arm64 port, but nothing about it
  carries the Rattle proof, and Robbie's no-native-
  trial ruling (below) is unaffected.
- **Size claim — UPDATED, still author's number,
  now checkable.** Headline moved from 1.03 MB to
  **1.15 MB** (repo description now says 1.16 MB).
  The v1.2.1 Linux release asset is exactly
  1,146,937 bytes, matching the README's stated
  byte count — the figure is now verifiable against
  a published, checksummed binary instead of a
  bench table.
- **Speed claims — SAME GRADE, new cell.** Current
  self-measured cell (`bench/results/BLENDER.md`,
  bob 1.2, generated 2026-12-23): whole-run geomean
  **211.4x vs Blender, 1.99x vs Sculta**; in-process
  modeling 26.9x / 2.51x; 32/32 closed solids in all
  three engines. Same caveats as before, verbatim:
  shared 4-core machine, load average 2.90–7.37 at
  start, medians of 5 runs, author's own harness,
  no third-party reproduction. The README's "up to
  409x / 218x average" is the same cell's max/mean
  dressing. The loopy rule stands: a multiplier
  names its cell or it doesn't get repeated.
- **License — UNCHANGED.** MIT (GitHub API license
  field: MIT; `LICENSE` not among the changed
  files). Still the cleanest posture in the 3D
  library; translation/absorption remains licensed.
- **Rattle dependency — UNCHANGED.** `anthropics/
  rattle` has had **no pushes since 2026-12-17**
  (its release day); the research-preview /
  unmaintained / not-for-production status that
  caps Bob's ceiling is exactly as it was. Bob's
  growth does not lift it.
- **Egress — CHANGED at the edges; the binary
  itself is unchanged.** Current `src/cli.rt`
  (55 KB, read in full) still contains no socket,
  HTTP or network code — only a `PROJECT_URL`
  string constant; the proved Linux binary's
  no-egress verdict stands. **New companion tools
  are separate programs, not the engine:** an MCP
  server (`tools/mcp/bob-mcp.py`, stdio transport,
  subprocesses the local `bob`) and a live-preview
  server (`tools/live/bob-live.py`, HTTP;
  localhost-only by default, with an opt-in `--lan`
  mode that exposes the scene to the local
  network). Any future trial grades those tools
  separately; the `--lan` mode is a LAN-exposure
  surface that did not exist at first vetting.
  One-line remote-fetch installers now exist under
  `tools/` (existence recorded; contents not
  reproduced here, and nothing was installed).
- **Capability — BROADENED materially.** New since
  baseline, per the tree and release record:
  animation (`src/anim.rt`; GIF / Y4M / animated
  GLB), character rigging and skinning
  (`src/rig.rt`), decimation, inset, UV generation,
  3MF export (3D printing lane, `docs/3d-printing.
  md`), gears and screw threads, fur, weather,
  a Blender add-on (`tools/blender/bob_import.py`),
  and the GPU render programs. The bench/regression
  surface grew from 32 tasks to 170+ cases plus
  ~35 Python test files and a fuzz/compat harness.
- **Maturity — CHANGED in scale, not in shape.**
  Stars 166 → 3,551; forks 23 → 319; open issues
  4 → 44; repo ~38.5 MB. Still effectively one
  author (HEAD commits are Andrew's) moving at
  swarm speed; one bench case
  (`176_shell_radial_closed`) is explicitly
  allowlisted as failing in the release workflow,
  and one minimized regress repro remains in
  `bench/regress/`. Five days of velocity is not
  five months of stability — the "study object"
  posture in Robbie's 2026-12-19 ruling stands
  untouched, and this re-vet changes no part of
  that ruling: no native trial, Bob enters via the
  compiler lane's translator or not at all.

### Re-vet walls

- Nothing was installed, built, or run — this
  re-vet is API-read-only, same as the first.
  Every new capability above is graded from the
  tree, release metadata and the author's own
  docs, not from execution.
- The current README could not be fully relied on
  as a vetting source this round: a system security
  notice fired on the README read (recorded
  verbatim in `RECEIPT.md`). Verdicts above rest
  on API metadata, release records, the workflow
  file, and direct source reads (`src/main.rt`,
  `src/cli.rt`, bench results) — not on README
  prose — wherever the two could differ.
