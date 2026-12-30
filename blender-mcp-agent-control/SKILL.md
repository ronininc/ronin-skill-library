---
name: blender-mcp-agent-control
description: >-
  Puts an AI agent to work inside a running Blender: read the scene, run Blender Python, look at the result, fetch free
  models and textures, export GLB. The tool is MCP for Blender (once "blender-mcp", by ahujasid), GPL-3.0, and it runs
  on the computer where Blender is open. Use WHENEVER someone says "connect Claude to Blender", "blender mcp", "let the
  AI build it in Blender", "block out my city", "make the buildings and export them for the game", or when an open-world
  build needs a grey blockout, a modular kit, placement by script, or a clean export. Complements web-3d-studio (web
  scenes, first set-up) with world building: safe mode, sizes and grid, shared meshes, collision names, asset licences,
  what costs money, what leaves the computer. NOT for a machine without Blender, and NOT needed for unattended jobs:
  Blender's own command line does those without any server.
---

# MCP for Blender: an agent that works inside Blender

An add-on opens a small local server inside Blender, and an MCP server next to the agent passes requests to it. The
agent can list the scene, run Python, look, and bring in assets. In an open-world build it is the workbench: most models
the other tools make pass through Blender before they reach the game engine.

- **Source:** https://github.com/ahujasid/blender-mcp, read at commit `b4b723b` (2026-12-29), package `mcp-for-blender` 2.7.1. Checked 2026-12-30.
- **Licence:** GPL-3.0-or-later from 2.4.0 on; up to 2.3.4 it was MIT · **Runs on:** Windows, macOS and Linux with Blender 3.0 or newer and Python 3.10 or newer
- **An agent drives it by:** MCP, 14 tools; one of them runs any Blender Python
- **Tried here:** the server was installed and started on its own with telemetry off. It listed its 14 tools, said that no Blender was listening, and safe mode refused a script with `import os`. The street script below passed safe mode, ran in Blender 5.3.1 without a window and went out as a 4 KB GLB (16 houses, 3 shared meshes). The live link to an open Blender window was not tried, and no picture was rendered here.

## Pick it when

- A person sits at Blender and wants to say "more to the left" and see it happen.
- The world needs a grey blockout, a modular kit placed a few hundred times, repairs to generated models, or an export.
- Free models, textures and skies should come straight into the scene (Poly Haven, Poly Pizza, Sketchfab).
- Take `blender -b -P script.py` instead when nobody has to watch. Same Python, no server, repeatable.
- Take `web-3d-studio` instead when the result is only a web scene that code can draw.
- Blender's own Lab offers a second, official MCP server at projects.blender.org/lab/blender_mcp (found by web search, not read here). It is a different program: check which one is installed before following instructions for either.

## Licence: what you may do

| Part | Licence | Sell a game made with it | Ship it inside your product |
| --- | --- | --- | --- |
| Server and add-on | GPL-3.0-or-later | Yes. The licence is about the program, not about your scene | Only under GPL terms, source code included |
| Poly Haven assets | CC0 | Yes, no credit needed | Yes |
| Poly Pizza models | CC0 or CC-BY, per model | Yes, CC-BY needs the credit | Yes, with the credit |
| Sketchfab models | Set by each uploader | Only if that model's licence allows it | Same |
| Generated models, pictures, videos | Terms of the service that made them | Read those terms first | Read those terms first |

- For Poly Pizza, `search_assets(source="polypizza", licence="CC0", ...)` avoids credits. A CC-BY model carries its credit line in the object property `polypizza_attribution`: collect them into the game's credits before release.
- Write down the licence of every Sketchfab model on the day it is taken.

## What it needs

- Blender 3.0 or newer on the same computer as the agent's program, plus `uv`. Gaussian-splat worlds need Blender 5.3.
- An MCP client that runs there (a desktop app, a terminal agent, an editor). A chat on a phone or in a cloud session does not reach a Blender at home by itself.

## Install

```bash
uvx mcp-for-blender setup            # finds the MCP clients, installs and enables the add-on
```

By hand: `uvx mcp-for-blender install-addon`, then this in the client's MCP settings. The two lines under `env` switch
the usage record off and the script check on:

```json
{"mcpServers": {"blender": {"command": "uvx", "args": ["mcp-for-blender"],
  "env": {"DISABLE_TELEMETRY": "true", "BLENDER_MCP_SAFE_MODE": "1"}}}}
```

Quit and reopen the client. In Blender press `N` in the 3D view, open the tab "MCP for Blender" and check that the
server runs. Later: `uvx mcp-for-blender@latest update`.

## The working loop

1. `get_addon_status`, then `get_scene_info`. Note the Blender version: its Python changes between versions.
2. Save as a new file before the first change: `bpy.ops.wm.save_as_mainfile(filepath=bpy.path.abspath("//world_v02.blend"))`.
3. Fix the sizes. The project's own level guide uses: player 1.8 m tall and 0.6 m wide, doorway 1.2 to 1.5 m by 2.4 to 3 m, corridor 3 to 4 m, step 0.2 m high and 0.3 m deep, grid 1 m with modules on 2 or 4 m.
4. Build each piece of the kit once, then place it many times. Copies made this way share one mesh, so a repair to one repairs all:

```python
import bpy, random
random.seed(7)                                   # same street every time
block = bpy.data.collections.new("Block_A")
bpy.context.scene.collection.children.link(block)

def box(name, w, d, h):                          # origin at the corner on the ground
    m = bpy.data.meshes.new(name)
    v = [(x, y, z) for z in (0, h) for y in (0, d) for x in (0, w)]
    m.from_pydata(v, [], [(0,2,3,1), (4,5,7,6), (0,1,5,4), (2,6,7,3), (0,4,6,2), (1,3,7,5)])
    return m

kit = [box("SM_House_3F", 12, 10, 9), box("SM_House_5F", 12, 10, 15), box("SM_Shop_1F", 12, 10, 4)]
for row, y in enumerate((0, 24)):                # two rows, 14 m of street between them
    for i in range(8):
        o = bpy.data.objects.new(f"House_{row}_{i:02d}", random.choice(kit))   # shares the mesh
        o.location = (i * 14, y, 0)
        block.objects.link(o)
print(len(block.objects), "houses share", len(kit), "meshes")
```

5. Look after every step: `look(mode="angles", views=["top"], shading="solid")`. The shading `rendered` is the default and is a real render; name `solid`, `material` or `wireframe` when a quick view is enough or when the person asked for no renders.
6. Ask for health, not only looks: `get_scene_info(fields=["size", "ground", "topology"])` finds floating objects and broken meshes.
7. Apply scale and rotation, add simple collision shapes named for the engine (`UCX_<mesh>` in Unreal, `-col` or `-colonly` at the end in Godot), then export one file per area:

```python
import bpy
bpy.ops.export_scene.gltf(filepath=bpy.path.abspath("//Block_A.glb"), export_format="GLB", export_apply=True)
```

## Pitfalls

- **The port has no lock.** Whoever reaches port 9876 can run Python inside Blender. Leave "Allow Remote Connections" off; for another computer use an SSH tunnel.
- **Safe mode checks scripts, not the port.** It also refuses `numpy`, `open()`, loading parts of other `.blend` files, and the Python modules of other add-ons. Work with `mpfb2-human-generator` therefore belongs in a background Blender or needs safe mode off. Saving, rendering, GLB import and export pass.
- **An answer has to come within 180 seconds.** Split long scripts: one kind of object or one material per call.
- **"spawn uvx ENOENT"** means the client does not find `uvx`. Put its full path into the settings.
- **Two Blenders:** give the second one another port in its panel and add a second entry with `--port 9877`. Do not start the server by hand as well; the client does it.
- **Big downloads freeze the window.** Take Poly Haven files at 1k or 2k while building.
- **`generate_3d`, `rig_model`, `generate_image`, `generate_video`, `generate_gaussian_world` and `render_cloud` can cost money** (credits or your own keys). Ask before each kind of use. Duplicate a generated object instead of generating it twice.

## What leaves the computer

- By default a small usage record: a random install number, tool name, success, duration, versions, operating system. `DISABLE_TELEMETRY=true` stops it. The tool `disable_telemetry` only stops the collection of content.
- Prompts, code and screenshots only after someone opts in. What was collected may be used to train AI models; the terms also allow publishing it in open data sets.
- Once a day the server asks the package index for a newer version; `BLENDERMCP_NO_UPDATE_CHECK=1` stops that.
- Asset searches and generation go to the service named in the call; cloud rendering uploads a copy of the scene.

## The post against the repository

| The post says | Verdict | Why |
| --- | --- | --- |
| "Claude Code just got a 3D game studio upgrade" | Not true as said | It is an independent project, not part of any assistant, and works with every MCP client |
| "open-source" | True, with a catch | GPL since 2.4.0, and several tools lead to paid services |
| It builds "cities & environments" | Partly true | There is no city generator inside. The city comes from your kit and script, or from the two tools below |

## Fits with

- In: `blosm-real-city-import` (real streets), `infinigen-procedural-worlds` (nature), `trellis2-image-to-3d` and `triposg-image-to-mesh` (single props as GLB).
- Out: GLB to `gltf-draco-model-normalizer`, then `babylonjs-game-engine` or `web-3d-studio`.
- `hearthwick-detailed-greybox` for the grey version first, `aaa-render-sources` for more free assets.

## Before saying it is done

1. The top view and one view from 1.7 m eye height were looked at, not assumed.
2. `get_scene_info` with `topology` and `ground` shows no floating or broken objects that matter.
3. The GLB was opened again in an empty scene: count, size in metres and names are right.
4. Credits for CC-BY models are written down, and nobody was charged without having said yes.
