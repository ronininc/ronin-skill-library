---
name: armorpaint-model-painting
description: >-
  ArmorPaint is a free-licensed painting program for 3D models: brush colour, roughness, metal and relief straight onto a
  car, a prop or a character, in layers with masks, then export the pictures for a game engine. Since version 26.11 it
  brings its own agent connection, so an agent can add layers, build materials, look at the result and go back a step.
  Use WHENEVER someone says "ArmorPaint", "paint my 3D model", "Substance Painter alternative", "texture painting", "rust
  on the edges of my car", "layers and masks on a mesh", "bake maps from high poly to low poly", "ORM or Unity texture
  export", "text to texture on my own computer", or wants a script to texture a model. It paints one model by hand; for a
  surface that repeats over walls and roads take material-maker-textures.
---

# ArmorPaint: paint on the model itself

You see the model, you brush on it, and colour, roughness, metal and relief land in the right place together. It is the
free-licensed answer to the paid painting programs. The licence is free; the finished download is not.

- **Source:** https://github.com/armory3d/armory, folder `paint`, read at tag `26.11` (`4ee0896`) and at commit `3784ff2` (2026-12-29). Checked 2026-12-30.
- **Licence:** zlib/libpng, very open · **Runs on:** Windows, Linux, Mac with Apple chip, iPad, Android tablet; the computer needs a graphics card with DirectX 12 (Windows), Vulkan (Linux) or Metal (Mac)
- **An agent drives it by:** the built-in MCP server `ArmorPaint --mcp`, from 26.11 on (26.09 does not have it), or `--script` with a script in simple C
- **Tried here:** 26.11 built from source on Linux; its MCP server answered with the five tools below; the scripts below went
  through the program's own script language with stand-in functions, and three broken copies showed what it catches.
  **Nothing was painted:** the program itself needs a graphics card and a screen, and there was neither.

## Pick it when

- One model matters: the hero's car, a weapon, a sign, a face.
- Wear has to sit where it belongs: rust at the wheel arch, dirt under the door.
- An agent should do the groundwork (layers, materials, export) and a person the brush strokes.
- Not for house walls, streets, ground: `material-maker-textures`. Not for a hundred props at once: `trellis2-image-to-3d`.

## Licence: what you may do

| Part | Licence | Sell a game made with it | Ship it inside your product |
| --- | --- | --- | --- |
| The program | zlib/libpng | Yes | Yes. Do not claim you wrote it, mark changed versions, keep the notice |
| Material blocks taken from Cycles | Apache-2.0 | Yes | Yes, keep the notice |
| What you paint | yours | Yes | Yes |
| Material packs and models from the web | each its own | Read it first | Read it first |

- **Free to build, paid to download.** The project asks money for the finished program to pay for the work; a web search on
  2026-12-30 showed 19 US dollars or more, once, on itch.io, and about the same for the tablet app. Building it is allowed and took
  under a minute here.

## What it needs

- A model with a **UV map** (the flat layout the paint goes on). It can lay one out itself: right click on the mesh, UV Unwrap.
- Reads `.obj` and `.blend`, with plugins `.fbx`, `.gltf`, `.glb`, `.stl`. Picture sizes 2048 up to 16384.

## Install

Buy the finished program at https://armorpaint.org/download, or build the released state (the first line is for Linux only):

```bash
sudo apt install git make clang libvulkan-dev libgtk-3-dev libssl-dev libxi-dev libxrandr-dev libxcursor-dev libasound2-dev
git clone --depth 1 --branch 26.11 https://github.com/armory3d/armory && cd armory/paint
../base/make --compile
```

On Linux the program is then `build/out/ArmorPaint`.

Mac: `../base/make` writes an Xcode project into `build`. Windows: `..\base\make` writes one for Visual Studio (with the
clang tools). The newest state on GitHub, which on Windows also wants the Vulkan SDK, is for developers and "may not be stable", says the project.

**Connect an agent** (any client that speaks MCP):

```json
{ "mcpServers": { "armorpaint": { "command": "<path to>/ArmorPaint", "args": ["--mcp"] } } }
```

On a Mac the program lies inside the app, here and in the export command: `<path to>/ArmorPaint.app/Contents/MacOS/ArmorPaint`.

## The working loop

1. **Start ArmorPaint, open the model, save the project.** The server only talks to a running program ("ArmorPaint is not
   running") and only to a saved project. Keep a second copy of the file.
2. **`reference`** first. It starts the session and says where the list of all functions lies (`api.h`, next to the project).
3. **`step`** with one small script at a time. It answers with the messages and a picture of the screen. Look at the picture.

```c
void main() {
    // colours are 0xAARRGGBB; then occlusion, roughness, metallic
    slot_layer_t *paint = script_layer_new_color(0xff7a1f1a, 1.0, 0.35, 0.0);
    script_layer_set_name(paint, "Red paint");

    // rust lies on top; its black mask hides it until something paints the mask white
    slot_layer_t *rust = script_layer_new_color(0xff6b3a1e, 1.0, 0.9, 0.0);
    script_layer_set_name(rust, "Rust");
    slot_layer_t *mask = script_layer_new_mask(rust, 0);
    script_layer_set_name(mask, "Where it rusts");
}
```

   A material whose roughness changes from spot to spot, as a new layer:

```c
void main() {
    slot_material_t *m = script_material_create("Worn metal");
    script_material_set(m);
    ui_node_t *noise = script_material_create_node_at("TEX_NOISE", -500.0, 0.0);
    script_material_set_float(noise, 1, 1, 8.0);      // input 1 is the scale
    ui_node_t *out = script_material_get_node("OUTPUT_MATERIAL_PBR");
    script_material_connect(noise, 0, out, 3);        // input 3 is the roughness
    script_material_set_float(out, 1, 4, 1.0);        // input 4 is metallic
    slot_layer_t *worn = script_layer_new_fill();
    script_layer_set_name(worn, "Worn metal");
    slot_layer_t *mask = script_layer_new_mask(worn, 0);   // black mask, or it covers all layers below
    script_layer_set_name(mask, "Where metal shows");
}
```

4. **The other tools:** `restore` puts the project back to the start of the session, `run` starts a script kept in the
   project, `play` runs a small game made in ArmorPaint for up to 30 seconds and rolls it back.
5. **The strokes** that need an eye are for a person: choose the mask "Where it rusts", white, soft brush, edges and seams.
   **Then, and before every export, the agent calls `reference` again:** that saves the project. Otherwise a failed step,
   `play` or `restore` opens the last saved file, the strokes are gone, and step 6 exports the old state.
   **Words to a surface, on your own card:** the material blocks below load their model once under Preferences → Neural and then
   work without a cloud. The switch *Tile* is for surfaces that repeat. On Windows they reach the card through Vulkan; without it they run on the processor. The numbers are the program's own.

| Block | Model and licence | Download | Graphics memory |
| --- | --- | --- | --- |
| Text to Image, Edit Image | FLUX.2 klein 4B, Apache-2.0 | 8.7 GB | 4 GB |
| Image to PBR: relief, shading, roughness from one picture | Depth Anything 3 mono, Apache-2.0 | 1.4 GB | 6 GB |
| Upscale Image | Real-ESRGAN, BSD-3-Clause | 0.07 GB | 1 GB |

6. **Export** from the window, or without it (graphics card and screen are still needed). Make the folder first: the program
   does not create it and does not complain.

```bash
mkdir -p textures
"<path to>/ArmorPaint" "$PWD/car.arm" --background --export-textures png unreal "$PWD/textures"
```

   Give full paths, on Windows with backslashes (`C:\cars\car.arm`), in PowerShell with `&` in front. A short project name is looked for in the program's folder,
   not in yours. When it is not there, the pictures of an empty cube come out, named `untitled_…`. So count the pictures and
   read their names.

| For | Preset | Pictures |
| --- | --- | --- |
| Web, Blender, most tools | `generic` | base, nor, occ, rough, metal |
| Unreal | `unreal` | base, nor (green turned round), orm |
| Unity | `unity` | base, nor, mos, height |

   Also there: `base_color`, `specular`, `unigine`, `minecraft_mer`, `xplane`. A misspelled preset quietly becomes `generic`.

## Pitfalls

- **It never asks before a step runs,** and a script can write files. Work on a copy, read each step first.
- **A step is limited to 60 seconds** and is rolled back when it fails. Split long work.
- **The script language is a small C.** `#define` and `#include` lines do nothing, tables with two dimensions do not work,
  text is put together with `string("%d", n)`. A wrong function name or a missing value stops it with the line number.
- **`script_paint_world(x, y, z)` paints as seen from the camera.** What the camera does not see gets no paint.
- **A model without UV map** or with overlapping parts shows the same stroke in two places.
- **Without a screen nothing starts,** not even `--help`; only `--mcp` answers.

## What leaves the computer

- Painting works offline. The program's own console can hand your request to a model on the computer or to the command-line
  agents of cloud services; with those, the project's description and pictures of the screen go to that service. The same holds
  for the agent you connect. Models come from Hugging Face, ready materials from the maker's cloud, only when you ask for them.
- It looks for a new version only when that menu item is pressed. Signing in at armorpaint.org is optional.

## The post against the repository

| The post says | Verdict | Why |
| --- | --- | --- |
| "paint your 3D car by hand, right on the model" | True | That is what it is made for |
| Free, from GitHub | Half | The source is free and may be used for anything; the finished program costs money or you build it |

## Fits with

- Before: `triposg-image-to-mesh`, `partcrafter-separate-parts`, `blender-mcp-agent-control` (UV map, clean model).
- Beside it: `material-maker-textures` for the materials you paint with. After: `filament-realtime-engine`, `babylonjs-game-engine`; smaller files: `open-world-3d-studio`.
- Which tool for which step: `open-world-3d-studio`.

## Before saying it is done

1. The picture of every step was looked at, and the model was turned once all the way round.
2. The project is saved, and the untouched copy still exists.
3. The exported pictures were put on the model in the target engine; relief goes outwards, not inwards.
4. Whoever ships the program itself has its licence text in the package.
