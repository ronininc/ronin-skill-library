---
name: open-world-3d-studio
description: >-
  The map for building a 3D open world with free tools: which of 18 public projects does which step, in what order, on
  what computer, and which of them you may use for something you sell. Covers towns, nature, props, cars, rust and paint,
  people, movement, sky, film pictures and the engine, and has tested code that turns finished files into a town you can
  walk through. Use WHENEVER someone says "build me an open world", "3D game studio", "make a city like in GTA", "which tool
  for 3D cars, people or sunsets", names the post with 20 GitHub repos for games, mixes several of these tools, asks what may
  be sold, or starts a 3D game without naming a tool. Read this first, then the one skill it points to. For one 3D scene on a
  web page, web-3d-studio is enough.
---

# Open-world 3D studio: which tool does which step

A post on Threads, read in December 2026, listed open-source projects as "a 3D game studio upgrade" for a coding assistant. Every
project it names has its own skill in this library. This page puts them in order: what first, what next, what your computer
can do, and what you may sell.

- **Read:** 18 projects, each at the commit named in its skill. Checked 2026-12-30.
- **Tried together:** a block of ten houses imported with Blosm from an invented map, twelve people from MPFB2 with the walk from Mesh2Motion, and
  its dog, in the Babylon.js world with the code below. The player walked down the street and was stopped by a house wall. People
  and dog stood on the ground at the height asked for and looked where they walked. Three copies with one fault each failed the test.
  The engine only calculated: **no picture was rendered.**

## The short answer

When somebody only says "build me an open world", take this row. It needs no NVIDIA card, and every tool in it lets you sell what you make with it:

1. **Grey town:** `blosm-real-city-import` for a real street plan, or `blender-mcp-agent-control` with a kit for an invented one.
2. **Walk through it today:** `babylonjs-game-engine` and the code below. Before anything is pretty.
3. **Things:** `infinigen-procedural-worlds` for furniture, lamps and plants that all differ.
4. **Surfaces:** `material-maker-textures`, or free scanned ones from `aaa-render-sources`.
5. **People:** `mpfb2-human-generator`, then a walk from `mesh2motion-rig-and-animate`.
6. **The few pieces everybody looks at,** last: one car (ready ones: `aaa-render-sources`), one hero, one landmark.

## Step by step

| Step | Take first | Take instead, when |
| --- | --- | --- |
| Town, land, rooms | `blosm-real-city-import` | Invented town: `blender-mcp-agent-control`. Rooms and nature: `infinigen-procedural-worlds`. A place out of photos: `hunyuanworld-scene-generator`, licence first |
| Engine | `babylonjs-game-engine` | One 3D view inside an app: `filament-realtime-engine`. A big engine such as Godot or Unreal takes the same GLB files |
| Props | `infinigen-procedural-worlds` | From a picture: `triposg-image-to-mesh`. Shape with colour, not for sale: `trellis2-image-to-3d` |
| Cars | A ready CC0 model through `aaa-render-sources` (Kenney's car kit, simple style; take its folder `Textures` along) | From a picture, with an NVIDIA card: `triposg-image-to-mesh`; with wheels and doors that move: `partcrafter-separate-parts` |
| Surfaces | `material-maker-textures` | One model by hand, or words to a surface: `armorpaint-model-painting`. `dream-textures-blender` only with an older Blender |
| People | `mpfb2-human-generator` | The one hero with hair and clothes: `humanoit-character-editor` |
| Movement | `mesh2motion-rig-and-animate` | A movement no collection has: `kimodo-text-to-motion` |
| Sky and sun | A sky picture (code below) and one sun | The game is made with Three.js: `three-geospatial-sky`. **It does not work inside Babylon.js** |
| Trailer, poster | Blender's own Cycles | A film team that works with USD: `moonray-film-renderer` |

One engine per game. Blender is the workbench in the middle: almost every model passes through it once.

## What your computer can do

| Computer | Works there |
| --- | --- |
| Any, also a server without a screen | `blosm-real-city-import`, `mpfb2-human-generator`, `infinigen-procedural-worlds` (shapes; Linux or Mac, Windows only as a trial), the script of `mesh2motion-rig-and-animate`, tests with `babylonjs-game-engine` |
| Desktop with a screen and a normal graphics card | `blender-mcp-agent-control`, `material-maker-textures`, `armorpaint-model-painting`, `humanoit-character-editor`, `three-geospatial-sky`, `filament-realtime-engine`, `dream-textures-blender` |
| NVIDIA card with 8 GB | `triposg-image-to-mesh`, `partcrafter-separate-parts` (Linux) |
| NVIDIA card with 17 GB, or 3 GB, 32 GB of ordinary memory and patience | `kimodo-text-to-motion` (Linux; Windows through Docker) |
| Linux and an NVIDIA card with 24 GB | `trellis2-image-to-3d`, the light mode of `hunyuanworld-scene-generator` |
| Rocky Linux 9 or a Mac with Apple chip, and time to build it | `moonray-film-renderer` |

## What you may sell

| Skill | Licence of the tool | Its results in a game you sell | Watch out for |
| --- | --- | --- | --- |
| `blender-mcp-agent-control` | GPL-3.0 | Yes | Models it fetches have their own licences |
| `infinigen-procedural-worlds` | BSD-3-Clause | Yes | |
| `blosm-real-city-import` | GPL-3.0 | Yes, with "© OpenStreetMap contributors" | **Google's 3D tiles: never.** Terrain heights need their own credits |
| `trellis2-image-to-3d` | MIT | **No, as it stands** | Two parts of the step that writes the GLB are NVIDIA's, for research only |
| `triposg-image-to-mesh` | MIT | Yes | Take out the background remover |
| `partcrafter-separate-parts` | MIT | Yes | The same background remover, and the "Flash" decoder |
| `material-maker-textures` | MIT | Yes | Shared materials each have their own licence |
| `armorpaint-model-painting` | zlib | Yes | The finished download costs money, building it is free |
| `dream-textures-blender` | GPL-3.0, model OpenRAIL++-M | Yes, within the model's rules | Its picture readers OpenPose, PidiNet, Pidsafe and LeRes: not for anything you sell |
| `three-geospatial-sky` | MIT, BSD-3-Clause, Apache-2.0 | Yes, with noise of your own | Its noise file is NVIDIA's, not free for business. The npm packages lack the notices, copy them over |
| `filament-realtime-engine` | Apache-2.0 | Yes | Pass on the notices of its bundled helpers. Three of its sample models are not for business |
| `moonray-film-renderer` | Apache-2.0 | Yes | NVIDIA's OptiX may not be passed on |
| `humanoit-character-editor` | MIT, the body under Epic's terms | Yes. Epic wants its release form before the sale, and payment above a limit | Hair made from a photo: research only. For the built-in clothes and faces no licence is named |
| `mpfb2-human-generator` | GPL-3.0, its bodies CC0 | Yes | Extra packs each have their own licence |
| `kimodo-text-to-motion` | Apache-2.0, model NVIDIA Open Model License | Yes | The SMPL-X model: research only |
| `mesh2motion-rig-and-animate` | MIT, movements CC0 | Yes | Five ready-made models need credit or more care. Leave out Sophia: her licence is unclear |
| `hunyuanworld-scene-generator` | Tencent's own | **Not where people in the EU, the UK or South Korea can see it** | Several helpers forbid business use |
| `babylonjs-game-engine` | Apache-2.0 | Yes | Pass on its licence and `NOTICE.md` |

**The code on these pages** belongs to this library: an independent creator may sell what they build with it, a company needs a written licence
from Ronin Inc. first (`LICENSE`). The GPL speaks about the program, not about the models you make with it. It counts when the add-on itself goes into your product.
A picture you start from needs rights too: a brand's car stays the brand's design.

## What an agent does alone, and what it does not

- **Four bring an agent connection (MCP) of their own:** Blender MCP, ArmorPaint from version 26.11, Humanoit, and Babylon.js with its helper
  servers. All others are driven by commands, Blender's Python or code. None of them belongs to one assistant.
- **The owner, never the agent,** accepts terms and asks for access: Humanoit's characters, TRELLIS.2, Kimodo, most of HunyuanWorld.
- **A person** paints the strokes that need an eye, sets the joints in a figure without bones, and looks at the result.

## From files to a town you can walk through

`world.js` is the first example in `babylonjs-game-engine` (ground, player, gravity). This joins the finished files to it:

```js
// town.js: finished GLB files become solid houses and walking people
import { LoadAssetContainerAsync } from "@babylonjs/core/Loading/sceneLoader.js";
import { PhysicsAggregate } from "@babylonjs/core/Physics/v2/physicsAggregate.js";
import { PhysicsShapeType } from "@babylonjs/core/Physics/v2/IPhysicsEnginePlugin.js";
import "@babylonjs/loaders/glTF/index.js";
const load = (scene, file) => LoadAssetContainerAsync(file, scene, { pluginExtension: ".glb" });

export async function addHouses(scene, file) {
  const town = await load(scene, file);
  town.addAllToScene();
  for (const mesh of town.meshes.filter((m) => m.getTotalVertices())) {
    mesh.computeWorldMatrix(true);
    const { minimumWorld: low, maximumWorld: high } = mesh.getBoundingInfo().boundingBox;
    if (high.y > 1) new PhysicsAggregate(mesh, PhysicsShapeType.MESH, { mass: 0 }, scene);   // walls and roofs are solid
    else if (low.y > 0.05 && high.y - low.y < 0.01) mesh.position.y -= low.y - 0.02;         // map roads float; put them down
  }
}

export async function addPeople(scene, file, places, { height, clip = "Walk", speed = 1.3 }) {
  const box = await load(scene, file);
  box.addAllToScene(); scene.render();
  const parts = box.meshes.filter((m) => m.getTotalVertices()).map((m) => m.getBoundingInfo().boundingBox); // body, hair, clothes
  const size = Math.max(...parts.map((b) => b.maximumWorld.y)) - Math.min(...parts.map((b) => b.minimumWorld.y));
  box.removeAllFromScene();
  return places.map(([x, z, turn]) => {
    const copy = box.instantiateModelsToScene((n) => n, false, { doNotInstantiate: true }), root = copy.rootNodes[0];
    root.scaling.scaleInPlace(height / size);                     // metres, whatever the file says
    root.position.set(x, 0, z); root.rotationQuaternion = null; root.rotation.y = turn + Math.PI;   // half a turn, or they walk backwards
    for (const g of copy.animationGroups) g.name === clip ? g.start(true) : g.stop();
    return { root, walk: (dt) => { root.position.x += Math.sin(turn) * speed * dt; root.position.z += Math.cos(turn) * speed * dt; } };
  });
}
```

On the page `file` is an address (`"town.glb"`, lying in the folder `public`), in a test the bytes
(`new Uint8Array(readFileSync("public/town.glb"))`). Call `walk(dt)` for each figure once per picture. Large generated models get a plain
box instead of `MESH`.

**Fit `world.js` to the town.** Its ground ends 100 m from the start, and whoever walks on falls for ever: enlarge `[200, 1, 200]`. Start on a
street, because a player who starts inside a house cannot get out. Places read off in Blender change the sign of x: (10, -4, 0) is (-10, 0, 4) here.

**Sky, and light for metal.** Put a sky as `sky.hdr` (CC0, `aaa-render-sources`, 1k for a start) into `public` and this at the end of `main.js`.
Without it there is no sky, metal is almost black, and a model without a material dark grey. Calculated with five free skies no wall burnt
out; nobody has looked at it on a screen yet:

```js
import "@babylonjs/core/Helpers/sceneHelpers.js";
import { HDRCubeTexture } from "@babylonjs/core/Materials/Textures/hdrCubeTexture.js";
scene.createDefaultSkybox(new HDRCubeTexture("sky.hdr", scene, 256, false, true, false, true), true, 5000);
```

**Make the files small,** as the very last step, after surfaces and movement: walls, roofs and roads that still look alike share one material afterwards.

```bash
npx -y @gltf-transform/cli optimize in.glb out.glb --compress quantize --texture-size 1024 --join false --instance false --palette false
```

A person with a walk went from 983 to 519 KB, and the town passed the same test. Babylon.js, Three.js and Blender opened the result without a
decoder. By their source Filament reads it too and **Godot refuses it:** write `--compress false` there (810 KB).

- Keep the switches: with the tool's own settings a player walks through repeated houses, and wheels grow onto the car.
- Earlier than last it throws away a UV map that has no picture yet.
- Pictures that lie beside the file come inside. The test without a screen needs that for Kenney's models.
- What is small already can grow: leave packed files (the dog) alone, and for a small picture put `--texture-compress false` in place of the size.

## What decides after the first walk

A reader's comment under the post says it best: licences, saved games and limits for speed decide whether these projects become a game.

- **Count before you build.** The ten houses with their streets have 112 triangles, one MPFB2 person has 26,756. Twelve people were 99 of every 100
  triangles in that town. Full bodies near the player, light ones far away: `ai-recycling-crowd-lod`. Write down the limit for triangles,
  separate pieces and megabytes on the weakest phone you promise.
- **Measure every model in the engine once.** The ready-made dog came in two metres tall. Generated models have no real size at all.
- **One list for every file,** filled in on the day it arrives: tool, version, picture or words, seed, licence, credit line. The credits page
  is written from it, and so is the answer to a shop that asks about AI.
- **Decide early what the world remembers.** Give the save file a version number and keep one old save as a test.
- **One file per neighbourhood,** so the game can load and drop it.

## Where the 18 projects live

| In the post | GitHub | Skill |
| --- | --- | --- |
| Blender MCP | https://github.com/ahujasid/blender-mcp | `blender-mcp-agent-control` |
| Infinigen | https://github.com/princeton-vl/infinigen | `infinigen-procedural-worlds` |
| Blosm | https://github.com/vvoovv/blosm | `blosm-real-city-import` |
| TRELLIS.2 | https://github.com/microsoft/TRELLIS.2 | `trellis2-image-to-3d` |
| TripoSG | https://github.com/VAST-AI-Research/TripoSG | `triposg-image-to-mesh` |
| PartCrafter | https://github.com/wgsxm/PartCrafter | `partcrafter-separate-parts` |
| Material Maker | https://github.com/RodZill4/material-maker | `material-maker-textures` |
| ArmorPaint | https://github.com/armory3d/armory | `armorpaint-model-painting` |
| Dream Textures | https://github.com/carson-katri/dream-textures | `dream-textures-blender` |
| Three Geospatial | https://github.com/takram-design-engineering/three-geospatial | `three-geospatial-sky` |
| Filament | https://github.com/google/filament | `filament-realtime-engine` |
| MoonRay | https://github.com/OpenMoonRay/openmoonray | `moonray-film-renderer` |
| Humanoit | https://github.com/azakhary/humanoit | `humanoit-character-editor` |
| MPFB2 | https://github.com/makehumancommunity/mpfb2 | `mpfb2-human-generator` |
| Kimodo | https://github.com/nv-tlabs/kimodo | `kimodo-text-to-motion` |
| Mesh2Motion | https://github.com/Mesh2Motion/mesh2motion-app | `mesh2motion-rig-and-animate` |
| HunyuanWorld | https://github.com/Tencent-Hunyuan/HunyuanWorld-1.0 | `hunyuanworld-scene-generator` |
| HunyuanWorld, newer version | https://github.com/Tencent-Hunyuan/HY-World-2.0 | `hunyuanworld-scene-generator` |
| Babylon.js | https://github.com/BabylonJS/Babylon.js | `babylonjs-game-engine` |

## The post against the repositories

| The post says | Verdict | Why |
| --- | --- | --- |
| "Claude Code just got a 3D game studio upgrade" | Not as said | Independent projects. Any agent can use them, four through a connection of their own |
| "20 open-source repos" | 18 are named | 16 in the text, HunyuanWorld and Babylon.js only in the picture. The last two are not named anywhere |
| "Everything you need to build an open world" | No | Nothing that makes sounds or a story, saves the game or joins several players, and nothing that tests on real phones |
| "185K+ GitHub stars" | Not counted | Stars say nothing about age or licence: the last release of Dream Textures is from 2024 |
| "verified GitHub repos" | They exist | But the badge on a project page is not the whole licence, see "What you may sell" |

## Fits with

- Before: `hearthwick-detailed-greybox` (grey first, with a person for scale). Beside: `belief-state-npc-perception`; for
  Three.js `gltf-draco-model-normalizer`, a loader that gives any model the right size and sets it on the floor.
- One scene on a page: `web-3d-studio`. Pictures and film from AI on your own machine: `local-media-generation-stack`, `happwan-previz-to-final`.
- Before release: `steam-ai-disclosure-provenance`.

## Before saying it is done

1. Somebody walked from one end of the world to the other, on the weakest promised device, and the pictures per second were noted.
2. The test without a screen covers walls, ground and every rule, and was seen to fail once.
3. Every file stands in the list with a licence that allows selling, and the credits page shows what it must.
4. Nobody claims more than was looked at: calculated, seen on a screen, and played by a person are three different things.
