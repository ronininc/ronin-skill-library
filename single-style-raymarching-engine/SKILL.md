# Single-Style Raymarching Engine — Build the Smallest Renderer for One Look

Distilled from @rollacode (Andry) reel DhQ3vfkyjnA (posted 2026-12-22), a 114-second explainer and showreel for an unnamed, private render engine built for his short **THE DROP**. The transferable idea is not the unavailable binary. It is the discipline: **choose one visual style first, then build the smallest specialized renderer that makes that style fast and repeatable**. His implementation combines a raymarched signed-distance-field (SDF) environment, ordinary triangle meshes for selected subjects, and a second, agent-facing command path beside manual scene handles. Companion to `scene-as-code-vfx` (general agent-written scene rendering), `code-animation-studio-stack`, `agent-blender-scene-builder`, and `sculta-headless-3d`. Use when a Ronin/Hoid shot needs a locked, repeatable procedural world — especially endless architecture, fractal forms, fog, wells, water, or other geometry that is more natural as mathematics than as modeled triangles.

## What it actually is

- **A personal micro-engine, not a released product.** The creator says he left the realism chase in Blender and Unreal because his style disappeared inside a general-purpose tool. He built a small engine for one look and used it for THE DROP. No engine name, source repository, executable, project file, platform list, or public demo was supplied in the reel or found in the first comment page checked.
- **Pillar one — raymarching / sphere tracing.** A scene function returns the distance to the nearest surface. Each pixel's ray advances by that safe distance, evaluates again, and stops near zero. This part is standard, well-documented SDF practice: repeated domain operations can make one formula describe an apparently endless corridor, and recursive/fractal distance estimators produce forms that would be wasteful or impossible to store as ordinary meshes.
- **Pillar two — math plus mesh, not math instead of everything.** The creator explicitly keeps meshes for the heroine and a stone, while fog, a well, and water are mathematical. That hybrid boundary is the useful design decision: SDFs own repeating architecture and volumetric-looking forms; meshes own characters, hero props, and assets that need conventional rigs, UVs, or topology.
- **Pillar three — dual control.** He still moves objects with handles, but added a command-line path called **Art Engine** for an AI agent. The pattern is one scene state with two doors: direct manipulation for the artist and a constrained, text-addressable command surface for the agent. The reel does not disclose the command grammar, agent/model, transaction model, or whether the separate Domios workspace drove these commands.
- **Domios is a separate project.** The creator's bio points to domios.dev and, in a comment, he calls Domios his main project when asked about agent access. Public Domios sources describe an agent workspace/orchestration application, not this renderer. Do not treat Domios as the engine, as its source, or as its license.

## Claim grades (reel vs record)

| Reel claim | Grade |
|---|---|
| He wrote his own render engine | **Partly true** — the reel demonstrates a coherent custom rendering path and explains its architecture in specific terms, but supplies no source, executable, project files, engine name, or independent reproduction. The scope of “engine” is also undefined: it may be a focused renderer and editor layer rather than a general engine. |
| He previously made everything in Blender and Unreal and chased realism there | **Unverified** — plausible creator history, supported only by his narration. His current bio separately names Blender, Houdini, and his own code, but that does not prove the earlier all-Blender/Unreal history. |
| Small engines built for one job are the future, replacing one giant engine for everything | **Unverified — opinion/forecast** | The reel makes a credible case for a personal production niche. It does not establish a general replacement for full engines, whose asset, animation, physics, collaboration, and platform systems are outside this demo. |
| A normal 3D scene is made of triangles | **Partly true** — conventional mesh pipelines and GPU rendering are triangle-centered, and Blender/Unreal scenes commonly resolve to triangle meshes. It is an oversimplification: both ecosystems also use curves, volumes, particles, signed-distance features, and other representations before or beside final mesh rendering. |
| Raymarching walls are a formula that returns the distance to the nearest surface; each pixel's ray jumps forward exactly that distance until it touches something | **Verified** — this is the standard sphere-tracing loop for an exact or conservative SDF. The safety of the step depends on the function being a true distance or a non-overestimating bound; arbitrary implicit functions do not automatically have that guarantee. |
| Because the formula repeats, the walls go on forever and produce infinite fractal forms | **Partly true** — domain repetition can tile a formula indefinitely in mathematical space, and fractal estimators can generate detail recursively. A rendered shot remains bounded by camera far range, floating-point precision, step limits, and frame cost. “Forever” is a production shorthand, not literal rendered infinity. |
| The heroine and stone are meshes; fog, the well, and even the water are pure math | **Partly true** — the split is technically sound and consistent with the visuals and narration, but no scene files or node/shader sources were provided to verify the assignment element by element. |
| The water is a real standing wave and the beat drives it | **Unverified** — an audio-reactive shader parameter is straightforward, and the reel presents the water as music-responsive. No shader, waveform mapping, timing analysis, or reproducible project was supplied. “Real standing wave” should not be read as a physical fluid simulation. |
| Scene-as-code gives an AI agent a second way in through a command line called Art Engine | **Partly true** — the creator describes both handles and the agent command path, and this is the reel's central workflow claim. No command transcript, API, source, permissions model, or independent run was available to verify its breadth or autonomy. |
| An agent-entered change re-bakes the light in under a second | **Unverified** — no hardware, resolution, scene, bake method, or timing receipt is given. Treat it as an interaction target for a Ronin build, not as a measured benchmark. |
| A frame renders in about a tenth of a second | **Unverified** — no resolution, hardware, step count, scene state, samples, or final-versus-preview distinction is disclosed. A commenter’s “10fps engine?” joke identifies the obvious ambiguity: 0.1 s/frame is fast for lookdev or a narrow final style, but it is not automatically real-time final rendering. |
| The work was made for the short THE DROP | **Partly true** — the reel presents the footage as that short's material and the caption states the connection. No separate release page, credits, or project record was found in this intake's searches. |
| The creator's bio says the films are “not AI renders” | **Partly true** — the frames are presented as engine renders rather than outputs of a generative video/image model, while an AI agent is explicitly used as a scene-editing tool. Without project provenance, the stronger claim about every production step remains creator-reported. |

## License verdict

- **Renderer code: private / no license granted.** No public repository, download, source release, or license for the unnamed renderer was found in the reel, the checked comments, or web searches. Treat it as all-rights-reserved. Do not copy, request leaked code, or build a Ronin product on the assumption that it will be open-sourced.
- **Film and reel footage: no reuse license.** The pattern and general techniques may be studied; the creator's frames, footage, music, and scene assets may not be reused.
- **Weights: none / not applicable.** No model weights are offered or identified. The unnamed agent that uses Art Engine could be local or cloud-hosted; the reel does not identify it, so there is no model license to clear.
- **Domios, separately: AGPL-3.0-only for the core application.** The public `domios-dev/domios` repository identifies the core as GNU AGPL v3. Secondary project material reports Apache-2.0 for the plugin SDK/chat-engine/plugin area, but that does **not** license the renderer. AGPL is not Ronin's permissive default: do not embed or network-deploy modified Domios code in a closed product without a specific license ruling. Evaluating Domios as an external, unmodified user tool is a separate intake.
- **Underlying techniques: clean-room admissible.** Sphere tracing, SDF primitives, domain repetition, smooth unions, and gradient normals are general graphics methods. Implement them from mathematics and permissively licensed Ronin code. Specific shader code copied from Shadertoy, articles, or repositories still carries its own license and must be checked line by line.

## Egress map

- **Renderer as presented:** appears to be a local desktop process, and no hosted renderer or demo is involved. That is not a certification: with no binary or source available, telemetry, update checks, crash reporting, and network behavior are **unknown**.
- **Agent split:** the pixels can be local while the brain is not. If Art Engine is driven by a cloud coding agent, prompts, scene descriptions, code, and possibly rendered frames leave the machine for that service. The reel never identifies the agent or data path, so it does not prove an end-to-end local workflow.
- **Domios split (only if Domios is the agent front end):** Domios is local-first in its public description, but optional account/plan services, Telegram bridges, paired-machine mesh/Tailnet access, visible browser work, and supporter integrations create feature-dependent egress. None of that was shown to be part of this render session; do not import Domios's egress map into the renderer or vice versa.
- **No hosted-demo route is proposed.** Robbie's footage remains motion reference only and is never uploaded to a hosted demo. Any future Ronin version renders plates and scene files locally.

## Hardware / seat constraints

- **Creator seat is undisclosed.** No OS, CPU, GPU, RAM, resolution, render scale, step cap, or output specification is given. The 0.1-second frame claim is therefore not portable to the Studio, a customer laptop, or the VM.
- **Raymarching cost is scene-shaped.** Fractals, grazing angles, fog/volumes, reflections, and long sightlines can multiply step counts. A corridor that is cheap at proxy resolution can become expensive at final resolution; benchmark the exact shot, not the technique in the abstract.
- **GPU shader access is the floor.** A clean-room Ronin version can target local GLSL/WebGPU, Metal, or a Blender shader environment, but each target needs its own proof. The VM is not a substitute for Robbie's graphics seat when judging final visual quality or speed.
- **No character promise.** The hybrid keeps conventional meshes for hero subjects for a reason. This lane does not solve rigging, facial performance, cloth, or Robbie likeness; it supplies worlds and effects around those assets.

## What Ronin already has vs the gap

- **HAVE — `scene-as-code-vfx`:** the broader rule that an agent writes scene code, renders, views the frame, and fixes the code. This reel narrows that rule to a private SDF renderer and adds a direct-manipulation door beside the agent door.
- **HAVE — Blender and code-animation lanes:** `agent-blender-scene-builder` for incremental mesh scenes, `code-animation-studio-stack` for deterministic compositions, and `sculta-headless-3d` / Bob-style lanes for geometry kernels and preview receipts.
- **HAVE — Kingmaker's tool doctrine:** a capability should be registered, callable headless, measured end to end, and written back into a method file. Art Engine is another example of giving the agent a narrow typed command surface instead of asking it to drive a general editor blindly.
- **GAP (real):** Ronin has no filed **SDF/raymarching micro-kernel**: no standard `map(p)` scene contract, sphere-tracing budget, domain-repetition library, SDF/mesh depth-compositing rule, or benchmark sheet for fractal/repeating worlds.
- **GAP (real):** no filed **dual-door scene contract** in which the artist's handles and the agent's commands mutate the same versioned scene state, with every agent command logged, reversible, and followed by a rendered proof frame.
- **NOT A GAP:** the creator's private engine itself, THE DROP footage, or Domios as a renderer. None is available or licensed as a Ronin dependency.

## Sovereign recipe

1. **Pick one Hoid look and freeze its grammar.** Start with a single repeatable world — for example an endless Ronin corridor/gate system with a defined palette, fog law, hero-material rule, and camera grammar. The style sheet comes before the renderer; every feature must serve that look or stay out.
2. **Clean-room the SDF kernel.** Write Ronin's own `map(p) -> (distance, materialId)` contract with sphere tracing, gradient normals, soft shadows, domain repetition, smooth unions, and a hard step/time budget. Use mathematics and permissive code only; do not lift unlicensed shader text.
3. **Keep the hybrid boundary explicit.** SDFs own corridors, gates, wells, fog, fractal dressing, and beat-driven water/light fields. Meshes own Hoid, hero props, text-bearing objects, and anything needing UVs, rigs, or exact topology. Composite by depth and document which side owns each element.
4. **Build two doors over one scene state.** A human can drag named objects in a local viewport; Kingmaker can issue the same changes through a small command/API surface (`move`, `raise`, `set_material`, `set_light`, `set_beat_response`). Commands are schema-checked, transactional, undoable, and appended to a scene log. No free-form code execution as the default agent path.
5. **Separate lookdev speed from final speed.** The agent loop uses a proxy render target and a fast approximate light update, with a target of under one second for a *named proxy scene on named hardware*. Final frames record resolution, GPU, step cap, render time, and whether volumetrics/reflections were enabled. Never publish the creator's 0.1-second figure as a Ronin claim.
6. **Make the beat a parameter, not a simulation claim.** Drive water phase, light intensity, or fog density from a local audio envelope/beat grid. Call it audio-reactive shader motion unless an actual physical solver is implemented and measured.
7. **Proof loop:** write scene source → issue one agent command → render proxy → view frame → measure command-to-frame time → fix → render final → archive scene source, command log, benchmark, and frame hashes. A command that changes state without a proof frame is not done.
8. **Refuse:** the private binary/source if it appears without a license; Domios AGPL code as a payload dependency; literal “infinite” copy; unqualified frame-time claims; and any workflow that sends Robbie's plates, footage, or scene files to a hosted renderer/demo.

## Available connectors

- [Instagram](/opt/hatch/connectors/instagram/CONNECTOR.md) for fetching the source reel by exact URL and checking its returned permalink against the requested shortcode.
- Public Domios repository and terms pages for the **separate** agent-workspace license check only; they are not sources for the renderer.

## Alternatives for better results

- If the shot is mostly conventional objects and character action, stay in Blender and add an SDF environment pass only where repetition/fractals earn it.
- If the shot is a one-off abstract shader visual, a small local Shadertoy-style fragment program may be enough; do not build an “engine” around it until a second shot reuses the same grammar.
- If final image quality matters more than iteration speed, use the micro-renderer for lookdev and previs, then finish in Cycles or another measured final renderer.
