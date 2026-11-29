---
name: "web-3d-studio"
description: "House method for 3D on the web and in Blender - picks Three.js, React Three Fiber, Babylon.js or Blender MCP, then builds, lights, loads models and films the scene to MP4. Use for any 3D scene, product spin, 3D hero section, configurator, WebGL or WebGPU effect, browser game or Blender scene, even when no engine is named."
---

# Web 3D Studio

Source: "16 free GitHub repos" thread by Dumble (@Y0urDumble, X, Nov 28 2026), 3D group, distilled from the repos themselves. Checked 2026-11-29 against: three 0.187.0 (r187), @react-three/fiber 9.8.2, @react-three/drei 10.7.9, @babylonjs/core 9.38.0, mcp-for-blender 2.4.0. For anything not covered here read the current docs rather than recalling: threejs.org/docs/llms.txt is written for agents.

Sister skills: `code-video-studio` (timelines, renderers, FFmpeg), `ai-clip-studio` (generated footage). House skills that sit on top of this one: `immersive-evidence-workspace` (the site centerpiece), `image-to-3d-teardown-simulator` (one picture to a graded three.js object), `website-build-standard` (every 3D piece ships with a 2D fallback).

## Pick the engine

| Engine | Pick it when | License |
| --- | --- | --- |
| Three.js (default) | A scene in a plain page, a hero, a product spin, anything that will be filmed | MIT |
| React Three Fiber | The site is already React; the scene reacts to app state | MIT |
| Babylon.js | A game or app that needs a full engine: physics, GUI, collisions, inspector, XR | Apache-2.0 |
| Blender through MCP | Authoring real assets or offline renders: modelling, materials, a still or animation rendered by Cycles or EEVEE | GPL-3.0 from v2.4.0 (MIT up to 2.3.4); third-party, not made by Blender |

Do not mix engines in one scene. Blender makes assets; one of the three web engines shows them. The bridge is a `.glb` file.

## Three.js (tested scene)

```html
<script type="importmap">{ "imports": { "three": "https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js",
  "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/" } }</script>
<canvas id="c"></canvas>
<script type="module">
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const W = 1280, H = 720;
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById("c"), antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);                       // live site: Math.min(devicePixelRatio, 2)
renderer.setSize(W, H, false);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = true;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x101318);
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;

const camera = new THREE.PerspectiveCamera(35, W / H, 0.1, 100);
const key = new THREE.DirectionalLight(0xffffff, 2.5);
key.position.set(4, 6, 3); key.castShadow = true; key.shadow.mapSize.set(2048, 2048);
scene.add(key);

const product = new THREE.Mesh(new THREE.TorusKnotGeometry(0.8, 0.28, 200, 32),
  new THREE.MeshPhysicalMaterial({ color: 0xf2f2f2, roughness: 0.25, metalness: 0.1, clearcoat: 1 }));
product.position.y = 1.3; product.castShadow = true;
const floor = new THREE.Mesh(new THREE.CircleGeometry(6, 64), new THREE.MeshStandardMaterial({ color: 0x1a1f27, roughness: 0.9 }));
floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true;
scene.add(product, floor);

// Everything on screen comes from t (seconds). No clock, no delta.
window.DURATION = 4;
window.renderAt = (t) => {
  const a = (t / window.DURATION) * Math.PI * 2;           // one full orbit
  camera.position.set(Math.sin(a) * 5, 2.2, Math.cos(a) * 5);
  camera.lookAt(0, 1.2, 0);
  product.rotation.y = t * 0.6;
  renderer.render(scene, camera);
};
window.renderAt(0);
window.READY = true;
// Live page instead of a film: renderer.setAnimationLoop((ms) => window.renderAt((ms / 1000) % window.DURATION));
</script>
```

This exact scene rendered a lit, shadowed 4 s orbit to MP4 through the capture script in `code-video-studio`. In a project use `npm install three` and the same two imports.

What is current and commonly gotten wrong:

- Addons import from `three/addons/...` (OrbitControls, GLTFLoader, DRACOLoader, KTX2Loader, RoomEnvironment). The old `examples/js` globals are gone.
- Lighting is physically based. A scene with only an ambient light looks flat and grey: give it an environment map (the `RoomEnvironment` line above, or an HDRI) plus one key light. Point and spot lights fall off with distance, so they need far larger intensities than old tutorials show.
- Color: output is sRGB by default. Mark color textures with `texture.colorSpace = THREE.SRGBColorSpace`; leave normal, roughness and metalness maps alone. GLTFLoader does this itself.
- `THREE.Clock` is deprecated since r183. For a live loop use `THREE.Timer` (`timer.update()` then `timer.getDelta()` / `timer.getElapsed()`), or the millisecond argument of `setAnimationLoop`.
- WebGPU: `import * as THREE from "three/webgpu"`, `new THREE.WebGPURenderer()`, `await renderer.init()`, then plain `render()`. `renderAsync()` is deprecated. Node materials and shaders are written with TSL from `three/tsl`. Keep WebGL as the default until a feature needs WebGPU; not every phone has it.
- Models: load `.glb` with GLTFLoader, Draco or Meshopt compressed, textures in KTX2 or resized to 1024 to 2048 px. A hero model over a few MB makes a phone wait.
- Resize: update `camera.aspect`, call `camera.updateProjectionMatrix()`, then `renderer.setSize`. Cap pixel ratio at 2.
- Leaving a page or swapping a model: `dispose()` geometries, materials and textures, or memory climbs.
- Shadows are the costly part. One shadow-casting light, a tight shadow camera, or bake a soft contact shadow into the floor texture.

## React Three Fiber

```bash
npm install three @react-three/fiber @react-three/drei
```

```jsx
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, useGLTF } from "@react-three/drei";
import { Suspense, useRef } from "react";

function Model() {
  const ref = useRef();
  const { scene } = useGLTF("/model.glb");
  useFrame((state, delta) => { ref.current.rotation.y += delta * 0.4; });   // mutate the ref; never setState here
  return <primitive ref={ref} object={scene} />;
}

export default function Hero() {
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 1.5, 5], fov: 35 }} shadows>
      <Suspense fallback={null}><Model /><Environment preset="studio" /></Suspense>
      <directionalLight position={[4, 6, 3]} intensity={2.5} castShadow />
      <OrbitControls enablePan={false} />
    </Canvas>
  );
}
```

- Version pairing is strict: fiber 9 with React 19, fiber 8 with React 18. A mismatch fails at install or renders nothing.
- JSX tags are Three classes in camelCase (`<meshStandardMaterial />`), constructor arguments go in `args`.
- Per-frame work goes in `useFrame` and mutates refs. Calling `setState` every frame re-renders React sixty times a second.
- A scene that only changes on interaction: `<Canvas frameloop="demand">` and call `invalidate()`; it saves battery.
- Pointer events work on meshes directly (`onClick`, `onPointerOver`).
- drei's `Environment` presets download from a public CDN. Fine for a draft; for a live client site put an `.hdr` file in the project and use `<Environment files="/studio.hdr" />`.
- Inside a Remotion video use `ThreeCanvas` from `@remotion/three` with explicit `width` and `height`, and drive motion from `useCurrentFrame()`, not `useFrame`.

## Babylon.js

```bash
npm install @babylonjs/core @babylonjs/loaders     # tree-shakable ES modules
```

```js
import { Engine } from "@babylonjs/core/Engines/engine";
import { Scene } from "@babylonjs/core/scene";
import { ArcRotateCamera } from "@babylonjs/core/Cameras/arcRotateCamera";
import { HemisphericLight } from "@babylonjs/core/Lights/hemisphericLight";
import { Vector3 } from "@babylonjs/core/Maths/math.vector";
import { ImportMeshAsync } from "@babylonjs/core/Loading/sceneLoader";
import "@babylonjs/loaders/glTF";

const engine = new Engine(canvas, true);
const scene = new Scene(engine);
const camera = new ArcRotateCamera("cam", Math.PI / 2, Math.PI / 2.5, 6, Vector3.Zero(), scene);
camera.attachControl(canvas, true);
new HemisphericLight("light", new Vector3(0, 1, 0), scene);
await ImportMeshAsync("/model.glb", scene);
engine.runRenderLoop(() => scene.render());
addEventListener("resize", () => engine.resize());
```

- Loading uses the module-level functions `ImportMeshAsync`, `AppendSceneAsync`, `LoadAssetContainerAsync`. The older `SceneLoader.ImportMeshAsync` style is marked deprecated.
- WebGPU: `const engine = new WebGPUEngine(canvas); await engine.initAsync();`.
- Babylon is left-handed by default, Three.js and glTF are right-handed. The glTF loader converts for you; hand-typed coordinates copied from a Three.js scene will be mirrored unless `scene.useRightHandedSystem = true`.
- The Playground (playground.babylonjs.com) is the fastest place to try an API. Babylon's own CDN is for experiments only; ship from npm or your own host.
- Reach for it when the job needs what Three.js leaves to you: physics (Havok plugin), a GUI layer, collisions, a scene inspector (`@babylonjs/inspector`).

Imports and the loader and WebGPU signatures above were checked against the 9.38.0 type files; the scene itself was not run here.

## Blender through MCP

It runs on the person's own computer: Blender 3.0 or newer, Python 3.10+, `uv`, and a desktop MCP client (the Claude desktop app, Claude Code, Cursor). From a phone or a cloud session with no link to that computer, say so, then either build in Three.js or write the Blender Python for later.

Setup (once):

```bash
uvx mcp-for-blender setup          # finds the MCP clients, installs and enables the Blender addon
# or by hand, in claude_desktop_config.json:
#   { "mcpServers": { "blender": { "command": "uvx", "args": ["mcp-for-blender"] } } }
# Claude Code:  claude mcp add blender uvx mcp-for-blender
```

Fully quit and reopen the AI app, open Blender, and the addon starts its server (sidebar, press N, "MCP for Blender" tab, default port 9876). The package was called `blender-mcp`; old setups still work. Do not also run the `uvx` server yourself in a terminal; the client starts it.

Tools: `get_scene_info` (what exists), `execute_blender_code` (run Python in the live Blender), `look` (viewport, camera, multi-angle sheet, animation strip, in solid, material, rendered, wireframe or x-ray), `search_assets` and `import_asset` (Poly Haven HDRIs, textures and models; Sketchfab; Poly Pizza), `generate_3d`, `generate_image`, `generate_video`, `generate_gaussian_world`, `get_addon_status`.

Work loop:

1. Ask the person to save the file first. `execute_blender_code` runs any Python with no undo guarantee.
2. `get_addon_status`, then `get_scene_info`, before touching anything. Blender's Python API changes between major versions, so write for the version reported.
3. Build in small steps: one object or one material per call. Big scripts time out and are hard to correct.
4. After each step call `look` and compare against the brief. Do not describe a result that was not looked at.
5. Lighting before detail: an HDRI from Poly Haven at 1k or 2k plus one key light. Larger HDRIs freeze the UI while they download.
6. For the web, export with `bpy.ops.export_scene.gltf(filepath=..., export_format="GLB", export_apply=True)` and load the `.glb` in Three.js.
7. For a film, render a PNG sequence from Blender and encode it with FFmpeg (`code-video-studio`). A PNG sequence survives a crash halfway through; a half-written movie file does not.

Safety and cost, said plainly to the person:

- Set `BLENDER_MCP_SAFE_MODE=1` to have scripts checked and risky ones (file access, running programs, network, installing code) blocked.
- The addon's socket has no password and no encryption. Keep it on `localhost`; use an SSH tunnel rather than opening it to a network.
- Telemetry: a small anonymous usage record is sent by default; prompts, code, screenshots and scene data are collected only if the person opts in in the addon preferences. The `disable_telemetry` tool turns it off.
- `generate_3d`, `generate_image`, `generate_video` and world generation call paid outside services (Meshy, Tripo, Hyper3D Rodin, Hunyuan3D, World Labs, and others) through the project's Premium plan or the person's own API keys. Ask before using them.
- A long Cycles render on a thin fanless laptop runs hot. Prefer EEVEE or low samples for drafts, and render finals in short frame ranges.

This section is distilled from the project's README and terms; no Blender was available to run it here.

## Filming a 3D scene

- Write a `renderAt(t)` as in the Three.js scene above. The capture script in `code-video-studio` calls it once per frame. Under HyperFrames, call it from the `hf-seek` event instead.
- `preserveDrawingBuffer: true` on the WebGL renderer, or the screenshots are black.
- Fixed pixel ratio of 1 and a canvas sized exactly to the video (1920x1080), so the film is not scaled.
- Camera moves: ease in and out, one move per shot, 3 to 6 seconds per shot. A slow orbit plus a push-in reads as premium; a fast spin reads as a toy.
- Physics and particles have to be seeded and stepped from zero to `t`, or precomputed, so that the same `t` always gives the same picture.
- Pose one still, look at it, fix it, then film. This is the same order `image-to-3d-teardown-simulator` uses, for the same reason: a film of a wrong model wastes the render.

## Before saying it is done

1. A screenshot or `look` of the final state was actually viewed.
2. It runs on a phone-sized viewport, or the page falls back to an image or video there.
3. The model file size and texture sizes are stated.
4. For client work the model, logo, colors and photos come from that client's own materials. A generated or stock model is labelled as such, never passed off as their product.