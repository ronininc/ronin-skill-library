---
name: babylonjs-game-engine
description: >-
  A complete, free game engine for the browser (Apache-2.0): physics, a walking player, sound, menus, animated GLB
  figures, phones, VR. Comes with a tiny world whose player walks, jumps, stops at walls and steps onto a curb, and with
  a test that plays it without a screen, so an agent can prove game rules by itself. Also covers Babylon's own seven
  helper servers (MCP) with 183 tools for materials, shapes, particles, menus and logic. Use
  WHENEVER someone says "make it playable", "walk around in my 3D town", "browser game", "physics in the browser",
  "Babylon.js", "open world on the web". Complements web-3d-studio (which engine to pick, first scene) and takes cities,
  cars and people as GLB files from the other open-world skills. Take three-geospatial-sky when the project is already
  built on Three.js, and filament-realtime-engine for a 3D view inside a native phone app.
---

# Babylon.js: the engine that turns the world into a game

The other tools make towns, cars and people. This one lets somebody walk between them. The world also runs without a
screen, so "does the player get through the gate?" is a test and not a guess.

- **Source:** https://github.com/BabylonJS/Babylon.js, read at commit `1e37000` (2026-12-29); packages 9.40.0, physics (Havok) 1.3.14. Checked 2026-12-30.
- **Licence:** Apache-2.0, the physics package MIT · **Runs on:** every current browser, phones included; tests in Node.js
- **An agent drives it by:** JavaScript, TypeScript and seven MCP servers
- **Tried here:** the world below passed its test in a second, and two copies with one setting removed failed it. Vite built the page (391 KB compressed, plus 669 KB for physics). The touch stick was tried with pretend touches, not on a phone. GLB people and houses loaded with the right triangles and bones. The shape server built 200 trees that loaded with 19,200 triangles. No picture was rendered here.

## Pick it when

- People shall play: move, collide, collect, talk, win.
- It must open from a link, on a phone too, without a store.
- A pretty scene without game rules: `web-3d-studio` is enough.

## Licence: what you may do

| Part | Licence | Sell a game made with it | Ship it inside your product |
| --- | --- | --- | --- |
| Engine, loaders, helper servers | Apache-2.0 | Yes | Yes, with licence and `NOTICE.md` |
| Physics package `@babylonjs/havok` | MIT for the package; the engine inside is a closed binary | Yes | Yes |

## What it needs

- Node.js 22 for building and testing. The helper servers ask for Node 20.19, 22.13 or 24.
- Any web host that serves the physics file (2.1 MB) as `application/wasm`.

## Install

```bash
npm install @babylonjs/core @babylonjs/loaders @babylonjs/havok
npm install -D vite
```

An MCP client starts the helper servers: command `npx`, arguments `-y @babylonjs/mcp-servers nge`. `nge` makes shapes. In its place: `nme` materials, `npe` particles, `nrge` picture steps, `gui` menus, `flow-graph` game logic, `smart-filters` picture filters.

## The working loop

1. Write the world once, without any page in it:

```js
// world.js: one world, used by the page and by the test
import { Scene } from "@babylonjs/core/scene.js";
import { Vector3 } from "@babylonjs/core/Maths/math.vector.js";
import { FreeCamera } from "@babylonjs/core/Cameras/freeCamera.js";
import { HemisphericLight } from "@babylonjs/core/Lights/hemisphericLight.js";
import { CreateBox } from "@babylonjs/core/Meshes/Builders/boxBuilder.js";
import { HavokPlugin } from "@babylonjs/core/Physics/v2/Plugins/havokPlugin.js";
import { PhysicsAggregate } from "@babylonjs/core/Physics/v2/physicsAggregate.js";
import { PhysicsShapeType } from "@babylonjs/core/Physics/v2/IPhysicsEnginePlugin.js";
import { PhysicsCharacterController } from "@babylonjs/core/Physics/v2/characterController.js";
import "@babylonjs/core/Physics/joinedPhysicsEngineComponent.js";   // both needed, though never named
import "@babylonjs/core/Materials/standardMaterial.js";

const UP = new Vector3(0, 1, 0), DOWN = new Vector3(0, -1, 0), GRAVITY = new Vector3(0, -9.81, 0);

export function makeWorld(engine, havok) {
  const scene = new Scene(engine);
  scene.enablePhysics(GRAVITY, new HavokPlugin(true, havok));
  const camera = new FreeCamera("camera", new Vector3(0, 3, -10), scene);
  new HemisphericLight("sky", UP, scene);
  const solid = (name, [width, height, depth], at, mass = 0) => {   // metres and kilograms; mass 0 never moves
    const mesh = CreateBox(name, { width, height, depth }, scene);
    mesh.position.set(...at);
    new PhysicsAggregate(mesh, PhysicsShapeType.BOX, { mass }, scene);
  };
  solid("ground", [200, 1, 200], [0, -0.5, 0]);
  solid("wall", [1, 3, 4], [5, 1.5, 0]);
  solid("curb", [20, 0.18, 4], [0, 0.09, 5]);

  const hero = new PhysicsCharacterController(new Vector3(0, 1.2, 0), { capsuleHeight: 1.8, capsuleRadius: 0.3 }, scene);
  hero.keepDistance = 0.02; hero.keepContactTolerance = 0.01;       // defaults: up to 12 cm of air under the feet
  hero.maxSlopeCosine = 0.3;   // without it the curb is a wall; the price: slopes up to 70 degrees can be climbed
  const wish = { x: 0, z: 0, jump: false };    // metres a second, set by keys or by the test
  let air = 0; // seconds after a jump in which the ground is ignored
  scene.onBeforeRenderObservable.add(() => {
    const dt = Math.min(engine.getDeltaTime(), 50) / 1000, support = hero.checkSupport(dt, DOWN);
    const stands = (air -= dt) <= 0 && support.supportedState === 2;
    let y = stands ? 0 : hero.getVelocity().y + GRAVITY.y * dt;
    if (stands && wish.jump) { y = 5; air = 0.2; }
    wish.jump = false;
    hero.setVelocity(new Vector3(wish.x, y, wish.z));
    hero.integrate(dt, support, GRAVITY);
  });
  return { scene, camera, hero, wish };
}
```

2. Play it without a screen. `node test.js` prints `passed`:

```js
// test.js: play the world without a screen
import { readFileSync } from "node:fs";
import { NullEngine } from "@babylonjs/core/Engines/nullEngine.js";
import HavokPhysics from "@babylonjs/havok";
import { makeWorld } from "./world.js";

const wasmBinary = readFileSync("node_modules/@babylonjs/havok/lib/esm/HavokPhysics.wasm");
const engine = new NullEngine(); // calculates all, draws nothing
engine.getDeltaTime = () => 1000 / 120; // equal steps, every run is the same; 120 like a fast screen
const { scene, hero, wish } = makeWorld(engine, await HavokPhysics({ wasmBinary }));
const play = (seconds) => { for (let i = 0; i < seconds * 120; i++) scene.render(); };
const near = (what, is, should) => { if (Math.abs(is - should) > 0.1) throw new Error(`${what}: ${is}, not ${should}`); };

play(1); near("stands", hero.getPosition().y, 0.92);
wish.x = 2; play(1); near("walks two metres", hero.getPosition().x, 2);
play(3); near("the wall stops", hero.getPosition().x, 4.2);
wish.x = 0; wish.z = 2; play(2.5); near("steps onto the curb", hero.getPosition().y, 1.1);
wish.z = 0; wish.jump = true; play(0.5); near("jumps", hero.getPosition().y, 2.4);
play(1.5); near("lands", hero.getPosition().y, 1.1);
console.log("passed");
```

3. Put it on a page with a `<canvas>`; `npx vite` shows it, `npx vite build --base ./` packs it into `dist`, for a subfolder of a site too:

```js
// main.js: the same world on a page
import { Engine } from "@babylonjs/core/Engines/engine.js";
import { VirtualJoystick } from "@babylonjs/core/Misc/virtualJoystick.js";
import HavokPhysics from "@babylonjs/havok";
import { makeWorld } from "./world.js";
const engine = new Engine(document.querySelector("canvas"), true);
const { scene, camera, hero, wish } = makeWorld(engine, await HavokPhysics());
const keys = {}, way = (a, b) => 4 * ((keys[a] ? 1 : 0) - (keys[b] ? 1 : 0));
onkeydown = (e) => { keys[e.code] = true; if (e.code === "Space") wish.jump = true; };
onkeyup = (e) => { keys[e.code] = false; };
const stick = navigator.maxTouchPoints > 0 ? new VirtualJoystick(true) : null;   // phones: steer on the left half,
stick?.setActionOnTouch(() => { wish.jump = true; });   // tap on the right half to jump
scene.onBeforeRenderObservable.add(() => {
  wish.x = way("KeyD", "KeyA"); wish.z = way("KeyW", "KeyS");
  if (stick?.pressed) { wish.x = 4 * stick.deltaPosition.x; wish.z = 4 * stick.deltaPosition.y; }
  else stick?.deltaPosition.setAll(0);   // or the next touch starts with the old direction
  camera.position.copyFrom(hero.getPosition()).addInPlaceFromFloats(0, 2, -6);
});
engine.runRenderLoop(() => scene.render());
onresize = () => engine.resize();
```

   The stick covers the page with a layer of its own: a button beneath it gets no touch.

4. Models: put them into a folder `public`, or the packed page has none. `import "@babylonjs/loaders/glTF/index.js"`, then `await ImportMeshAsync("car.glb", scene)` from `@babylonjs/core/Loading/sceneLoader.js`, without a slash in front of the name. Solid houses, walking people, a sky and smaller files: the code in `open-world-3d-studio`.
5. For every new rule add one line to the test first.

## Pitfalls

- **"... needs to be imported before as it contains a side-effect":** add the import the message names.
- **Floating feet and curbs like walls:** see the two `hero` lines. With them steps up to 20 cm worked at 0.5 to 5.6 metres a second and 20 to 240 pictures a second; 25 cm never did. Lay an invisible ramp over stairs.
- **Mirrored places:** the loader handles models, numbers copied by hand need this: Blender's (10, -4, 0), in the GLB (10, 0, 4), is `new Vector3(-10, 0, 4)` here.
- **Things tremble far from the start:** past a few kilometres create the engine with `useLargeWorldRendering: true`.
- **Slow with many trees:** `thinInstanceAdd` for copies, `addLODLevel` for distance.
- **No sky, and metal almost black:** a sky picture is missing; the code stands in `open-world-3d-studio`. The sky add-on (`@babylonjs/addons`) is marked experimental.
- **The helper servers make parts, not worlds:** one JSON file each, which the game loads.

## What leaves the computer

- Decoders for packed models (`cdn.babylonjs.com`) and light tables (`assets.babylonjs.com`) come from Babylon's servers unless you host them. The first server is not meant for finished products.
- **`save_snippet` in every helper server except `flow-graph` and `smart-filters` puts the work on Babylon's public server.** Export to a file instead.
- For watching, the servers open a page on this computer only (`localhost`).

## The post against the repository

| The post says | Verdict | Why |
| --- | --- | --- |
| Named only in the picture, in the group "open_world" | Fits | It is the part that makes the world playable |
| "verified GitHub repos" | True | The official one, new version in December 2026 |

## Fits with

- In: `blosm-real-city-import`, `mpfb2-human-generator`, `mesh2motion-rig-and-animate`, `trellis2-image-to-3d` (not for sale), all made small as in `open-world-3d-studio`.
- Beside: `ai-recycling-crowd-lod` for crowds, `belief-state-npc-perception` for figures that notice.

## Before saying it is done

1. The test covers each rule of the game and was seen to fail once.
2. Someone played it on a phone.
3. The network list shows only your server.
