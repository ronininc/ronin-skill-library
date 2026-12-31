---
name: mesh2motion-rig-and-animate
description: >-
  Gives a 3D figure a skeleton and ready-made movements: 250 for people and 92 for eight animal skeletons (fox, horse,
  bird, dragon, kaiju, spider, snake, fish; a dog uses the fox's). Free browser app, code MIT, movements CC0. A person
  fits the skeleton in the browser. An agent needs no browser: every movement is a small GLB file, and the script here
  puts walks, dances and Kimodo's movements onto a rigged character of another size or build, feet on the floor. Use
  WHENEVER someone says "make it walk", "rig my character", "free Mixamo alternative", "animate my dog", "my GLB has no
  animation", "walk cycle", "move this animation to another character". Pairs with mpfb2-human-generator (people) and
  kimodo-text-to-motion (a movement from a sentence). Not for faces, clothes or machines.
---

# Mesh2Motion: a skeleton and 342 movements

A figure from a generator or a shop often stands still for ever. This tool puts bones into it and lets it walk, sit,
fight or dance. For people and animals of an open world it is the shortest way from "statue" to "alive".

- **Source:** https://github.com/Mesh2Motion/mesh2motion-app, read at commit `342da14` (2026-11-29), no numbered versions. Checked 2026-12-30.
- **Licence:** code MIT, movements CC0, five of the ready-made models need more care (below) · **Runs on:** a current desktop browser; the files work anywhere
- **An agent drives it by:** the GLB files and `scripts/move-character.mjs`. The app itself has no command line and no MCP server
- **Tried here:** the script put movements onto all 29 ready-made people, the animals, and three people made with MPFB2. A second engine (Babylon.js, without a screen) loaded six of the finished figures: every arm and leg pointed where it points in the original, to a hundredth of a degree. A figure packed with Meshopt went through as well. No picture was rendered, and the browser app was not opened.

## Pick it when

- The figure exists and has to move: walk, run, sit, swim, attack, work, talk.
- It is an animal. Most free movement libraries only know people.
- The movement must be free to sell and to pass on.
- Take `kimodo-text-to-motion` when no ready movement fits, and Blender when a movement has to be made by hand.

## Licence: what you may do

| Part | Licence | Sell a game made with it | Ship it inside your product |
| --- | --- | --- | --- |
| The app's code | MIT | Yes | Yes, keep the notice |
| All 342 movements, the skeletons, most models | CC0 | Yes | Yes, no credit needed |
| Models Jay, Sintel, Bunny (Blender Studio) and the cat "Carrot" (David Revoy) | CC BY | Yes, with credit | Yes, with credit |
| Model Sophia (3D model by GDQuest, after Tyson Tan's drawing) | Unclear: the app says "CC-SA 4.0"; GDQuest's own repository says CC BY-NC-SA 4.0, not for business, since May 2026 | Not without asking GDQuest; take another figure | Same |

The README says that all art is CC0. The app's own list (`src/lib/RigConfig.ts`) names the five exceptions, so check the
model you take. Your own figure keeps its own licence.

## What it needs

- The app: a desktop browser. At home: Node.js (the author uses 24) or Docker.
- The script: Node.js and five small packages (7 MB).

## Install

Only the files, 25 MB instead of the whole project:

```bash
git clone --depth 1 --filter=blob:none --sparse https://github.com/Mesh2Motion/mesh2motion-app
git -C mesh2motion-app sparse-checkout set static/assets/fox static/assets/human/animations
npm install @gltf-transform/core @gltf-transform/extensions meshoptimizer gl-matrix fflate
```

This brings the fox family and the human movements. More: `git -C mesh2motion-app sparse-checkout add static/assets/horse
static/assets/human/variations` (the second is the 29 ready-made people, 21 MB; also `bird`, `dragon`, `kaiju`, `spider`, `snake`, `shark`).

The app: https://app.mesh2motion.org, or `npm install` and `npm run dev` in the full copy, then the address it prints.

## The working loop

**A. The figure has a skeleton already.** Copy `scripts/move-character.mjs` from this skill next to the packages:

```bash
A=mesh2motion-app/static/assets
node move-character.mjs $A/fox/variations/dog.glb dog.glb $A/fox/animations/idle.glb $A/fox/animations/walk.glb $A/fox/animations/run.glb
node move-character.mjs my_person.glb my_person_moves.glb $A/human/animations/walk.glb $A/human/animations/dance-simple.glb
```

It prints one line per movement, for example `Walk: 1.63 s, 52 bones converted, size x 1.18`. Two cases:

- *Same skeleton* (the app's own figures, or yours after step B): the turns are copied, the path of the hips is scaled.
- *Another skeleton*: people only, with the bone names `pelvis`, `spine_01`, `upperarm_l`, `thigh_l` and so on. MPFB2's
  rig "game_engine" and Unreal's mannequin use them. Bones that rest at other angles are turned first.

The result is one GLB with all movements by name. Play them in any engine.

**B. The figure has no bones.** This part belongs to a person, in the browser:

1. Open "Use Your Model" and load the figure (GLB, FBX or a ZIP; the README still says only GLB).
2. Choose the skeleton. A dog takes the fox.
3. Drag the joints into the body: knees into knees, wrists into wrists. "Mirror Left/Right Joints" does the other side.
4. "Bind pose", watch a test movement, correct, choose movements, export GLB. FBX has settings for Unreal and Unity.

**C. Other cases, also in the browser.** "Use Your Rigged Model" puts the movements onto a figure with foreign bones and
knows the names of Mixamo and Rigify. "Remix" joins the upper body of one clip with the legs of another.

**What exists?** `static/assets/<rig>/animations/` has one file per movement. `https://app.mesh2motion.org/api/rigs.json`
lists the rigs. For each, `variations_url` leads to its models with licence and `animations_url` to its movements with length
and loop. It needs no key. (Read in `API.md`, not called here.)

## Pitfalls

- **Copying clips the simple way breaks other bodies.** On a woman made with MPFB2 the limbs still pointed right, but
  one edge in a hundred of her skin was stretched or squeezed more than 3 times. With the script it was 1.55 times.
- **Floating or sunken feet.** Clips are made for one body height. The app corrects this with numbers typed in by hand
  (0.92 to 1.55), and its public list leaves them out. The script measures the hips and came within 0.03 of each number.
- **Compressed clips.** They use `EXT_meshopt_compression`. A loader without that decoder shows an empty movement or an error.
- **A figure packed with Draco** stops the script with an error about `DT_FLOAT32`. Open it in Blender and export it without
  compression first.
- **`-rm` in the file name** means the figure travels through the room (root motion). All other clips walk on the spot,
  and the game moves the figure. Mixing the two makes people slide or jump back.
- **Walking speed.** Set the game's speed to the clip, not the other way round, or the feet skate.
- **Folder names.** The fish live in `static/assets/shark`, but the public list calls them `fish`.
- **Wrong animal.** Fox movements do not fit people. The script stops and names the missing bone.

## What leaves the computer

In the source, a loaded model is not uploaded anywhere. The two dialogs "survey" and "request an animation" send what you
type to the author's server. The script sends nothing.

## The post against the repository

| The post says | Verdict | Why |
| --- | --- | --- |
| "drop in a 3D dog, it gets up and runs" | True for the ready-made dog | Three commands, above. Your own dog first needs its joints placed by hand in the browser |
| Part of a studio run by one AI product | Not in the repository | It is a browser app for people. An agent uses its files |

## Fits with

- Figures: `mpfb2-human-generator`, `humanoit-character-editor`, `trellis2-image-to-3d`; hands and claws: `limbkit-blender-limbs`.
- More movements: `kimodo-text-to-motion`. Its `.npz` files go straight into the script.
- The world: `babylonjs-game-engine`, `three-geospatial-sky`; many people: `ai-recycling-crowd-lod`.

## Before saying it is done

1. Every movement was played on the real figure, in the real engine, and somebody looked at it.
2. The feet stand on the floor on the tallest and on the shortest figure, and do not skate.
3. Walk, idle and run change into each other without a jump.
4. The licence of the model is noted, with the credit where one is needed.
