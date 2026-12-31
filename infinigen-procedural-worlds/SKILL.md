---
name: infinigen-procedural-worlds
description: >-
  Makes 3D things from rules and a number (the seed), with no AI model and no picture to start from: furniture, rooms,
  whole houses, plants, boulders, mountains, canyons, and materials such as brick, scratched metal or flaked paint. The
  tool is Infinigen by Princeton, BSD-3-Clause, built on Blender; needs Python 3.11 and about 2 GB of disk, no graphics
  card for the shapes. Use WHENEVER someone says "generate a landscape", "make me fifty different chairs", "procedural
  world", "random rooms for my game", "endless variations of a prop", "synthetic training data", or wants a prop set
  whose licence is clean because nothing was trained. An agent runs all of it from the command line. Its scenes are far
  too heavy for a game as they come, and it has no city generator. For a real city take blosm-real-city-import, for
  building by hand in an open Blender blender-mcp-agent-control, for a grey test level hearthwick-detailed-greybox.
---

# Infinigen: props, rooms and landscapes from rules

You name a generator and a seed, Infinigen builds the thing in Blender: `chair_dining_rand` with seed 1 is always the
same chair, seed 2 is another one. For an open world it is a source of props, building interiors and rock and mountain
shapes. It was made for training robots and cameras, not for games, so everything has to be made lighter afterwards.

- **Source:** https://github.com/princeton-vl/infinigen, read at commit `3a33ea7` (2026-12-09), package version 1.27.0. Checked 2026-12-30.
- **Licence:** BSD-3-Clause · **Runs on:** Linux and Mac (Windows is called experimental), Python 3.11 only
- **An agent drives it by:** the command line (`infinigen <generator> …`) or Python
- **Tried here:** version 1.27.0 on Linux with no graphics card. A dining chair, a flower, a plant, a brick material, a living room and an unfurnished house were written as Blender files in 1 to 17 seconds each. Boulder, rock and mountain failed (reason under Pitfalls). Textures were not baked and no picture was rendered here.

## Pick it when

- Many different versions of one prop are needed: chairs, lamps, doors, windows, shelves, vases, plants.
- Rooms that nobody will visit twice need furniture that does not repeat.
- The rights must be simple: nothing comes from a trained model or from somebody's asset shop.
- Take `trellis2-image-to-3d` or `triposg-image-to-mesh` when there is a picture of the exact thing wanted.
- Take `material-maker-textures` when only a tiling texture is needed: that is all it does.

## Licence: what you may do

| Part | Licence | Sell a game made with it | Ship it inside your product |
| --- | --- | --- | --- |
| Infinigen and its helper library `procfunc` | BSD-3-Clause | Yes | Yes, with the copyright notice; do not advertise with Princeton's name |
| Blender's Python module `bpy` 4.2.0, which it installs | GPL, as Blender | Yes, it stays on your computer | Only under GPL terms |
| Extra fast parts, folder `infinigen_gpl`, off by default | GPL-2.0-or-later | Yes | Only under GPL terms |

- The licence speaks about the code; the repository sets no conditions for what you generate.
- Some material code comes from the internet under CC0; the files say so in comments.

## What it needs

- Python 3.11 exactly, and `uv` or pip. On Linux the finished folder took 2.2 GB, most of it Blender itself. No separate Blender is needed.
- No graphics card for shapes. Baking textures and making pictures use Blender's Cycles engine and are slow without one.
- Whole wild landscapes with trees, grass and water still come from the older generator, version 1. It needs the source code, a compiler and, by its guide, about 16 GB of memory and 10 minutes for the small demo scene.

## Install

```bash
uv venv --python 3.11
uv pip install infinigen==1.27.0
source .venv/bin/activate
infinigen --list
infinigen --list Object
```

Keep the version number: names change between versions until 2.0.0. The list has 258 entries in 1.27.0; instead of `Object` it also takes Scene, Material, Exporter, Displacement, Mask, Cameras …

The older generator is a second install from a clone with submodules; the steps are in `docs/source/Installation.md`.

## The working loop

1. Find the name with `--list`. Then make a few seeds and keep each as a Blender file:

```bash
for s in 1 2 3; do
  infinigen chair_dining_rand --seed $s --save_blend --output out/chair_$s --quiet
done
```

   The line `Requested passes were not produced: rgb` is harmless here: no picture was asked for.
2. Look at them and choose. Write the chosen seed down: name, seed and version bring the same thing back.
3. For a file with textures, chain an exporter behind the generator:

```bash
infinigen chair_dining_rand export_usd --seed 2 --output out/chair_2_usd
```

   `export_fbx` and `export_obj` work the same way. Infinigen's materials are formulas inside Blender. A game cannot read them, so these exporters bake them to pictures first. That step runs Blender's render engine.
4. Scenes work the same way: `room_livingroom_rand`, `room_kitchen_rand`, `house_furnished_rand`, `house_unfurnished_rand`.
5. Make it light: open the export in Blender (an FBX with File, Import, FBX), reduce the triangles, join what never moves, export GLB. For USD Infinigen has its own import, which restores more of the materials. It is Python and runs in the same environment (not run here): `from infinigen2 import clear_default_scene`, `from infinigen2.exporters.usd import import_usd`, `clear_default_scene()` (else Blender's start cube, lamp and camera stay in the file), `import_usd("out/chair_2_usd/scene.usdc")`, then save as `.blend`.
6. Shapes only, for a grey level, need no baking. Run this with the Python of the same environment:

```python
# python shape.py out/chair_2/scene.blend chair_2.glb     (full paths)
import bpy, os, sys
bpy.ops.wm.open_mainfile(filepath=sys.argv[1])
# use_renderable: rooms and houses carry an invisible helper block in every doorway; without this it comes out solid
bpy.ops.export_scene.gltf(filepath=sys.argv[2], export_format="GLB", export_apply=True, export_materials="NONE", use_renderable=True)
os._exit(0)      # bpy 4.2 crashed while closing in the trial, after the file was complete
```

## Pitfalls

- **Far too many triangles.** The living room of seed 1 had 80 objects and 1.45 million triangles, the empty house 118 objects and 0.99 million. Single props are fine: chair 1,128, flower 6,032, plant 9,608.
- **"Failed to install addon='antlandscape'".** Boulders, rocks and every `landscape_…` generator load the add-on ANT Landscape from `extensions.blender.org` when first used. Open that address for the job, or leave those generators out.
- **No city.** There is no generator for streets or street fronts; the houses belong to the indoor part.
- **Version 2 is a preview.** Its guide says it covers indoor materials, some indoor objects and simple rooms. Tutorials that call `generate_nature` or `generate_indoors` mean version 1.
- **Version 1 does not always repeat.** Its guide warns that one command can give different scenes on different computers. In version 2 the same seed gave the same chair twice in the trial.
- **Whole version 1 landscapes leave only as USDC.** Other formats would copy every leaf and pebble as a mesh of its own.
- **Baking is a copy, not the original.** Version 1 keeps only colour, roughness, bumps (normal map) and metal; by its guide glass, water and skin come out wrong, and moving creatures are not supported. Version 2 bakes more, glass among it, with textures up to 4096 pixels.

## What leaves the computer

- The install loads from PyPI. The landscape generators load their add-on from Blender's extension site.
- No usage tracking and no web calls were found in the version 2 code. Version 1 has a downloader for ready-made data and an optional link to the logging service `wandb`; both only run when asked for.

## The post against the repository

| The post says | Verdict | Why |
| --- | --- | --- |
| It builds "cities & environments" | Half true | Environments yes: rooms, houses, terrain and, with version 1, wild nature. Cities no |
| "Everything you need to build an open world" | Not true alone | The output is training data. It must be made lighter, cut into pieces and given collision shapes first |
| An upgrade for one AI product | Not true | It is a separate command-line program. Any agent, or a person, can run it |

## Fits with

- Before: `hearthwick-detailed-greybox` decides which props a place really needs.
- Next: `blender-mcp-agent-control` to place and simplify, `open-world-3d-studio` to shrink the GLB.
- Beside: `material-maker-textures` for tiling surfaces, `mpfb2-human-generator` for the people in the rooms.
- Out: GLB for `babylonjs-game-engine` or `web-3d-studio`, USD for `moonray-film-renderer`. The command line writes USD for NVIDIA's renderer, with a weaker sun and a turned sky; for MoonRay open the saved `.blend` in Python and call `export_usd(output_folder="…", target="usd_general")`.

## Before saying it is done

1. Generator name, seed and package version of every kept item are written down.
2. Each game file was opened again and its triangles counted against the budget for the place.
3. The colours are in the exported file, not only in the `.blend`.
4. The list of failed generators was reported, not silently skipped.
