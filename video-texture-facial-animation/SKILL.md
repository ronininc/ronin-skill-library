# Video-Texture Facial Animation — an L.A. Noire Face in a Browser, Written by a Coding Model

Distilled from @broskitalk (Broski Talk Podcast) reel Dh6KuS8BnuB (2026-12-24), a podcast clip in which host Mark Santos shows off **Mimic** — a real-time browser demo by French indie developer Alex (@alexfredo87) in which a 15-second face performance plays as a **video texture projected onto a 3D head** in Three.js, L.A. Noire-style, with the code written by OpenAI's GPT-6.3 **Astra**. The reel's headline — "Astra animated this face" — is a compression: Astra is a cloud coding model, and what it produced is *code* (a Three.js/WebGPU player and projection rig), not the performance itself, whose provenance the maker never discloses. The technique is real, playable, and directly relevant to Ronin's character lanes; the "entirely made with AI" framing does not survive contact with the maker's own demo notes. Companion to `video-to-mocap-rig` (performance → skeleton), `humanoid-3d-character` (character construction), and `hybrid-video-code-pass` (code finishing generated footage). Use when a Ronin character needs a convincing talking face for dialogue close-ups without a blendshape rig or a motion-capture stage.

## What it actually is (from the primary sources, not the reel)

- **The demo ("Mimic"):** a live, playable page (webiswild.com/play/mimic, hosted on ChatGPT Sites). It loads a 3D portrait and a 15-second face-performance video, then plays the performance **on** the head as a projected video texture while the viewer orbits. Controls: drag to orbit, scroll to zoom; camera presets — Front, Front Close-up, Mouth, Eyes, Left 30°, Right 30°, Bust, Auto orbit; playback at 0.25× / 0.5× / 1× / 1.5× on a 15-second timeline with a frame counter; FOV readout at 25°. The presets are not decoration — they keep the camera **inside the cone the single frontal capture can honestly texture**.
- **The technique family:** this is L.A. Noire's MotionScan idea inverted. MotionScan used a 32-camera studio rig to capture an actor's face as geometry + texture. Mimic uses **one frontal performance video**: project the frames onto a head mesh, deform the mesh underneath with a procedural rig so lips and eyelids track the performance, and let the video itself carry the skin detail no real-time mesh could. Secondary technical write-ups of the demo describe: lip/eyelid topology split at load time, a ~40-parameter procedural facial rig fitted to tracked 2D mouth contours, projection via Three.js Shading Language (TSL) on `WebGPURenderer` (WebGL 2 fallback), view-dependent shading coefficients packed into interleaved `snorm8x4` buffers, and a per-frame depth-visibility pass so lashes/lips/nose don't bleed onto occluded surfaces. Those internals come from aggregator write-ups, not from published source — treat the architecture as plausible and consistent with the playable result, not as inspected fact.
- **"Astra":** OpenAI's **GPT-6.3 Astra**, launched 2026-12-11 — a proprietary cloud model in ChatGPT / Codex and the API (`gpt-6.3-astra`, $8 / $40 per million input/output tokens, ~1.05M context, native audio/video perception). Independent testers (Simon Willison, 2026-12-13) confirm the class of work the reel implies: Astra writing complete Three.js/WebGPU programs, animation engines, and 3D tooling from prompts. Three days before posting Mimic, Alex separately shared a Codex prompt for Astra 6.3 that turns an orbit video into a textured head and bust — the same hand, the same tool, though Alex does not explicitly tie that prompt to this demo.
- **What "entirely with AI" hides:** the demo's own chronicler (Web Is Wild's process notes) states plainly that **Alex does not say how the performance video or the head were made**. The performance could be AI-generated video, a real recording of a real face, or a hybrid — undisclosed. The technique family also predates Astra: a March 2026 write-up documents the same developer-circle method (AI video via LTX 2 → depth map → projection onto a face mask). Astra's contribution is the *code*, which is the part a coding model can honestly claim.

## Claim grades (reel vs record)

| Reel claim | Grade |
|---|---|
| "Astra animated this face for a video game" | **Partly true** — Astra (GPT-6.3) wrote the animation *system*; the face's performance is a pre-made 15-second video played as a texture. The model animated nothing at runtime — the browser plays a video on a mesh. The reel's own caption hedges correctly: Alex "says it was made entirely with AI." |
| Alex, a French game developer, built this animation test with just Astra and Three.js | **Verified as the documented route** — the demo is live and playable, credited to @alexfredo87, built with Astra + Three.js and hosted on ChatGPT Sites; independent demo catalogs (threejsai, Web Is Wild, AICrier) all carry it with the same attribution, dated 2026-12-20. "Just" is doing quiet work: a performance video and a head asset also had to come from somewhere (see below). |
| "It was made entirely with AI" | **Unverified** — the maker's claim, repeated by the reel. The demo's chronicler explicitly notes the performance video's and the head's provenance are undisclosed. AI-generated performance is plausible; a filmed performance is equally consistent with what is shown. |
| The demo shows a woman moving her mouth and blinking; "it looks really realistic" | **Verified as presented** — the playable demo shows exactly this: blinking, mouth movement, expression changes on an orbitable head. Realism is strongest inside the capture cone; the camera presets exist precisely because a single frontal video cannot texture the back or deep profile of a head. |
| This is a technique "for his upcoming games" | **Partly true** — it is a *test/prototype* for upcoming games (his words), not a shipped game system. Single-capture projection fits dialogue close-ups and interrogation scenes; full 360° gameplay faces still need multi-view synthesis or conventional rigs. |
| "I think these games are just going to keep getting better" | **Opinion** — the host's sign-off, not a claim. |
| Caption push: "Full episode on YouTube: Broski Talk Podcast" | **Funnel, flagged** — cross-platform audience routing; the demo and its documentation are public and complete without it. |

## License verdict

- **Three.js: MIT — clean.** The rendering stack the demo stands on is free to build on, ship, and sell with.
- **GPT-6.3 Astra: proprietary OpenAI cloud model — no artifact to license or pin.** Access is ChatGPT/Codex/API under OpenAI's terms and per-token pricing. It is a docked cloud brain, never a payload component; nothing about it can be vendored, hash-pinned, or run offline.
- **The Mimic demo itself: no license granted.** It is a hosted demo page (ChatGPT Sites); no source repository or license was published with it. Read it, play it, learn the pattern — do not lift its code or assets into a Ronin payload.
- **The performance video and head asset: provenance and rights undisclosed.** If the face is a real person's recording, likeness rights attach; if AI-generated, the generating tool's terms attach. Either way: not ours to reuse.

## Egress map

- **Building this way (the reel's route):** total cloud egress on the authoring leg — prompts, code iterations, and any reference media go to OpenAI (ChatGPT/Codex/API), and the finished demo is hosted on ChatGPT Sites. That is the maker's choice for a public toy; it is not the Ronin route for private material.
- **Playing the demo:** a web page load — the portrait and the 15-second video download to the viewer's browser. Nothing uploads.
- **The Ronin route:** the *runtime* is fully local — Three.js in a browser or a packaged webview, performance video and head mesh as local files, zero network. The only egress decision is which brain writes the code. **Robbie's footage is motion-reference only and never leaves the machine**: a performance of Robbie or Hoid is captured, projected, and rendered locally; it is never uploaded to a hosted demo, a cloud video generator, or a model API as part of this pipeline.

## Hardware / seat constraints

- **Viewer/player side: trivial.** A WebGPU-capable browser (WebGL 2 fallback) on ordinary hardware runs the demo in real time; the heavy asset is a 15-second video texture. Any Launcher seat clears this bar.
- **Authoring side: the cost is the coding model's bill and iteration count**, not local compute — Astra-class work is metered per token, and showcase posts do not disclose their burn. A local pin can write the same class of Three.js code at zero marginal cost, slower.
- **Capture side: one frontal performance video** at the longest lens available (the demo's process notes lead with exactly this: a long lens flattens the face and keeps the projection honest). No rig, no markers, no studio.

## What Ronin already has vs the gap

- **HAVE — `video-to-mocap-rig`:** performance → skeletal/body motion. Faces are its known weak end; this pattern is the face-specific complement, not a replacement.
- **HAVE — character lanes (`humanoid-3d-character`, `caricature-scene-video`, `small-model-3d-scene-gen`):** locked character sheets and generated character video. None of them covers a *projected-performance* face — a real (or generated) performance driving a 3D head the viewer can orbit.
- **HAVE — `hybrid-video-code-pass`:** code finishing generated footage. This is the inverse move — footage finishing a 3D scene — and the two compose: generate the performance, project it, then let code draw anything load-bearing on top.
- **HAVE — the local Three.js/WebGPU serving pattern** throughout the 3D lanes; the demo's runtime is exactly that stack.
- **GAP (real, specific):** no Ronin method file records the **video-texture face recipe** — single frontal performance → contour-fitted procedural lip/eyelid rig → TSL projection with depth-visibility pass → camera presets clamped to the capture cone, slow-motion mouth inspection as the QA gate. For dialogue-driven Hoid content (the interrogation/talking-head register the masked character lives in), this is a cheaper and more convincing face than any blendshape rig Ronin currently files. That is the gap this skillset closes.
- **NOT A GAP:** Astra itself. A proprietary cloud coding model is a docked brain Ronin can rent by the token through the normal route; it is not a capability to own, and its absence from the payload is doctrine, not lack.

## Sovereign recipe

1. **Absorb the projection pattern as the dialogue-face standard.** For any Ronin talking-head shot: capture or generate one frontal performance (long lens, head mostly still), fit a ~40-parameter procedural rig to the tracked mouth/eye contours, split lip and eyelid topology at load, project the performance as a texture via TSL on `WebGPURenderer` with a per-frame depth-visibility pass, WebGL 2 fallback.
2. **Clamp the camera to the capture — and say so in the shot plan.** Ship presets (Front, Close-up, Mouth, Eyes, ±30°, Bust) that stay inside the textured cone; never let a camera move promise a profile the capture can't texture. The demo's preset list is the honest contract; copy the discipline, not the demo.
3. **Judge the mouth at quarter speed.** The demo ships 0.25× playback for a reason: lip-sync and contour fit are graded at slow speed, frame by frame, before a shot is accepted. Make slow-motion review the acceptance gate for every projected face.
4. **Keep every leg local except the optional brain.** Performance capture, head mesh, projection, render: local files, local runtime. If a frontier cloud brain writes or repairs the code, it receives code and stills under the normal docked-brain rules — **never the performance footage of Robbie/Hoid**, which stays on the machine end to end.
5. **Refuse:** the "entirely made with AI" line in any Ronin copy (name the legs honestly — performance source, code author, runtime); the demo's code and assets (unlicensed); any hosted-demo upload of Ronin footage; and the podcast's YouTube funnel as a source (the demo and its process notes are public and complete).

## Available connectors

- [Instagram](/opt/hatch/connectors/instagram/CONNECTOR.md) for reading the source reel and checking the returned permalink against the requested shortcode.
- The live demo and its process notes (Web Is Wild's Mimic page) and the threejsai demo catalog for the technique's documented shape — read the maker's own framing, and note where it goes silent (performance provenance).

## Alternatives for better results

- For a face that must survive full-profile and 360° camera work, use multi-view performance capture or a conventional blendshape/mocap rig (`video-to-mocap-rig`) — single-capture projection is a close-up technique and degrades exactly where its texture runs out.
- If the performance itself is AI-generated video, grade it under `hybrid-video-code-pass` rules first (never ask the video model to spell anything load-bearing; verify by decoding) before it becomes a texture.
