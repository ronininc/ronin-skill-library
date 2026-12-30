---
name: material-maker-textures
description: >-
  Material Maker is a free program (MIT, made with the Godot engine) that builds surfaces out of connected blocks: rust,
  metal, stone, brick, wood. It writes finished picture sets for web engines, Blender, Godot, Unity and Unreal, up to
  8192 pixels, one by one or as a batch from the command line. Its files are plain text, so an agent can read, change and
  check a material without opening the program; a tested script for that is included. Making the pictures needs a graphics
  card. Use WHENEVER someone says "rust texture", "make metal look real", "stone wall material", "seamless texture",
  "procedural material", "PBR textures", "free alternative to Substance Designer", or wants thirty variations of one
  surface. For painting one particular object take armorpaint-model-painting, for ready photographed surfaces
  aaa-render-sources.
---

# Material Maker: surfaces from building blocks

A material here is a small network: noise goes into a colour ramp, the ramp into the metal, the metal into roughness.
Nothing is a photograph, so every number can be changed later, and one file gives as many different walls as you like.

- **Source:** https://github.com/RodZill4/material-maker, read at commit `bc8ed14` (2026-12-24), version 1.8 (2026-10-25). Checked 2026-12-30.
- **Licence:** MIT · **Runs on:** Windows, macOS, Linux, with a graphics card and a screen
- **An agent drives it by:** editing `.ptex` files as text, then one export command
- **Tried here:** the script `scripts/ptex.py` next to this file, against version 1.8 for Linux: all 43 example materials
  and all 52 building blocks that are networks themselves pass, eight files broken on purpose are noticed. **No texture
  was made:** on this computer without graphics card and screen the program crashed at start, also with `--headless`.

## Pick it when

- A surface repeats over something large: walls, ground, roads, roofs, sheet metal.
- You need the same material new, worn and rusted, or thirty brick walls that differ.
- An agent should do it in a batch and the result must be repeatable.
- Not for one car with a scratch in one place: `armorpaint-model-painting`. Not when a scanned surface already exists:
  `aaa-render-sources`.

## Licence: what you may do

| Part | Licence | Sell a game made with it | Ship it inside your product |
| --- | --- | --- | --- |
| Program, blocks, example materials | MIT; code in `skewed_bricks` and `skewed_uneven_bricks` CC BY-SA 3.0, in `denoiser` and `hbao` BSD-2-Clause | Yes | Yes, keep the notices; the CC BY-SA code keeps its licence |
| Pictures you export | yours, nothing in the project claims them | Yes | Yes |
| Materials from the sharing website | **each has its own licence**, chosen by whoever uploaded it | Read it first | Read it first |

## What it needs

- A graphics card; the export computes on it. A server without one is the wrong place for this step.
- About 170 MB on disk. Python 3 for the script (on Mac and Linux type `python3`), nothing else.

## Install

- **Mac:** `brew install material-maker`
- **Windows:** `choco install material-maker`, or with Scoop in PowerShell `scoop bucket add extras; scoop install material-maker`
- **Linux** (the program is then `material_maker.x86_64`):

```bash
curl -LO https://github.com/RodZill4/material-maker/releases/download/1.8/material_maker_1_8_linux.tar.gz
tar -xzf material_maker_1_8_linux.tar.gz
```

In the commands below `material_maker` stands for the program and `NODES` for its folder
`nodes`. `nodes` and `examples` lie beside the program; in the repository `nodes` is `addons/material_maker/nodes`. On
a Mac all of it is inside the app: `"/Applications/Material Maker.app/Contents/MacOS/Material Maker"` is the program and
`"/Applications/Material Maker.app/Contents/MacOS/nodes"` the folder.

## The working loop

1. **Start from an example**, not from nothing. The folder `examples` holds `rusted_metal`, `metal_pattern`, `stone_wall`,
   `rock`, `bricks`, `marble`, `dry_earth`, `wooden_floor` and more. Copy one into your project.
2. **Look inside, change, check**, all as text:

```bash
python scripts/ptex.py show  rusted_metal.ptex
python scripts/ptex.py find  NODES scratch normal_map2
python scripts/ptex.py set   rusted_metal.ptex rust_fine.ptex perlin_1.scale_x=8 perlin_1.scale_y=8 blend_0.amount=0.6
python scripts/ptex.py check NODES rust_fine.ptex
```

   `show` lists blocks, settings and connections. `find` tells what a block takes, gives and can be set to. `check` ends with
   an error code when something is wrong.

3. **Add a block** with a few lines of Python. The rust example has no relief at all; this gives it some:

```python
import json
m = json.load(open("rusted_metal.ptex"))
m["nodes"].append({"name": "bumps", "type": "normal_map2", "node_position": {"x": 900, "y": 300},
                   "parameters": {"buffer": 1, "param2": 0, "size": 11, "strength": 0.4}})
m["connections"] += [{"from": "blend_1", "from_port": 0, "to": "bumps", "to_port": 0},
                     {"from": "bumps", "from_port": 0, "to": "Material", "to_port": 4}]
json.dump(m, open("rust_bumpy.ptex", "w"), indent="\t")
```

   The inputs of the block `Material`: 0 colour, 1 metal, 2 roughness, 3 glow, 4 relief (normal map), 5 corners in shadow,
   6 depth (white lies deep: send a height picture through the block `invert` first), 7 opacity (white is solid), 8 light
   going through. Sizes in the file are powers of two: 11 means 2048.
4. **Variations:** each block may carry `"seed_int"`, a whole number from 0 to 4294967295. Spread the numbers over the whole
   range: 1, 2 and 3 give the same picture. Without it the seed comes from the block's position, so moving a block changes the
   picture. `ptex.py set` cannot write it; thirty walls that differ:

```python
import json, random
m = json.load(open("bricks.ptex"))
random.seed(7)                                           # the same thirty every time
for n in range(30):
    for block in m["nodes"]:
        block["seed_int"] = random.randrange(2**32)
    json.dump(m, open(f"bricks_{n:02}.ptex", "w"), indent="\t")
```

5. **Export:**

```bash
material_maker --export-material --target "GLTF/Plane" --size 2048 -o "$PWD/textures" "$PWD/rust_fine.ptex" "$PWD/rust_bumpy.ptex"
```

| Target (`--target`) | What it writes besides `_albedo.png` |
| --- | --- |
| `GLTF/Plane`, for web engines | `_orm.png` (shadow, roughness, metal in red, green, blue), `_normal.png`, `_emission.png`, a `.gltf`. For glow add `"emissiveFactor": [1, 1, 1]` to its material |
| `Blender` | `_rough.exr`, `_metal.exr`, `_normal.png`, `_displace.exr`, `_occlusion.exr` |
| `Godot/Godot 4 ORM` or `Godot/Godot 4 Standard` | `_orm.png`, `_normal.png`, `_heightmap.png` and the finished `.tres` |
| `Unity/URP`, `Unity/HDRP`, `Unity/3D` | metal and smoothness in one picture, `_normal.png`, `_height.png`, `.mat` |
| `Unreal/Unreal Engine 5` | `_orm.png`, `_normal.png` with green turned round, `_height.png`, a Python script for the import |

6. **Look at it in the engine, in its real size and light.** Decide how many metres one tile covers, for example 2 m for a
   brick wall, and set the repeat from that. Houses from `blosm-real-city-import` and plain kit blocks have no UV map yet, so any picture
   stays one flat colour on them. In Blender select them, Tab, A, menu UV, Cube Projection, with Cube Size = metres per tile; the
   repeat stays 1. Measured on ten such houses: exact, and upright on every wall (walls that stand at 45 degrees get it 1.4 times wider).

## Pitfalls

- **The export never reports an error.** It always ends normally. Count the files afterwards.
- **Write `--target`, not `-t`, and give full paths.** The Godot engine keeps `-t` for itself, and you get the Godot files without
  a warning. Short paths are looked for in the program's own folder. (Read in the source, not run.)
- **A misspelled target is not refused:** the most similar one is taken, with one line in the output.
- **A picture appears only if its input is connected.** No `_normal.png` means no relief in the network.
- **Unreal needs its own target.** Its relief picture has the green channel turned round; with any other target the bumps
  look like dents there. In Unreal switch on the "Python Editor Script Plugin", then run the import script in its
  Python prompt, on the same computer. It loads all four pictures: connect the inputs 0, 2, 4 and 6, or it breaks off. On Windows
  write `-o` with forward slashes (`C:/game/textures`, not `$PWD`): backslashes break the script. (Read in the source, not run.)
- **A misspelled setting is ignored without a word.** `ptex.py check` lists such settings. In older files it also lists
  harmless leftovers from earlier versions.
- **Everything looks the same everywhere:** break it up with a second, much larger pattern, or paint dirt by hand on top.
- **A second export under the same name keeps the old `.gltf`, `.tres`, `.mat` and `.png.meta`.** Delete these first.

## What leaves the computer

- Nothing by itself, as far as the code shows. Loading from or sharing to www.materialmaker.org goes online; sharing needs an
  account, and user names there are public.
- `website:123` in place of a file name downloads that shared material and exports it.

## The post against the repository

| The post says | Verdict | Why |
| --- | --- | --- |
| "make rust, stone and metal that look real" | True, with work | Examples for all three are included; how real they look depends on your settings and light. Not judged here |
| "give everything paint and texture" | Partly | It makes the material. Where a car is dirty, a paint program decides |
| An AI assistant can do it | True for the files | They are text. Someone still has to look at the picture |

## Fits with

- Models without a surface: `triposg-image-to-mesh`, `partcrafter-separate-parts`; buildings: `blosm-real-city-import`.
- By hand on top: `armorpaint-model-painting`. From words instead of blocks: `dream-textures-blender`.
- Where the pictures go: `babylonjs-game-engine`, `web-3d-studio`, `filament-realtime-engine`, `blender-mcp-agent-control`.
- Which tool for which step: `open-world-3d-studio`.

## Before saying it is done

1. `ptex.py check` ends with "ok" and lists no setting you just changed.
2. The expected pictures exist and have the size you asked for.
3. Four tiles next to each other show no seam and no eye-catching spot that repeats.
4. It was looked at on the real object, near and far, in the light of the scene.
5. A material taken from the website has its licence and author written down.
