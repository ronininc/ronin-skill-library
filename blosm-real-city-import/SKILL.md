---
name: blosm-real-city-import
description: >-
  Brings a real place into Blender as 3D: buildings with roofs, roads and water from OpenStreetMap, terrain, aerial
  pictures, and photo-real city tiles from Google. The tool is Blosm (once "blender-osm", by Vladimir Elistratov),
  GPL-3.0, a free base edition and a paid Pro edition, for Blender 4.5 or newer. Use WHENEVER someone says "put my
  real city in the game", "import my neighborhood into Blender", "Google 3D tiles in Blender", "OpenStreetMap to 3D",
  "real street layout", or an open world should stand on a true map instead of an invented one. Says what may be sold
  (map data yes, with credit; Google tiles no), and has a tested script for import without a window. Complements
  osm-building-massing-layer and geospatial-scene-projector, which do the same for web scenes without Blender: take
  those when no Blender is involved.
---

# Blosm: a real city in Blender

Choose an area on the map and Blosm builds it: one block per building with the height the map gives, a roof shape when
the map knows it, roads as bands whose width follows the road class, water, forests, terrain. For an open world it answers the
hardest first question, the street plan. It does not make the city pretty: that is the next step.

- **Source:** https://github.com/vvoovv/blosm, code read in the branch `release` at commit `152cdd2` (2026-12-08), version 2.9.0. Checked 2026-12-30.
- **Licence:** GPL-3.0-or-later for the add-on; every map source has its own terms · **Runs on:** Blender 4.5 or newer, no special graphics card
- **An agent drives it by:** Blender Python, `bpy.ops.blosm.import_data()`, with the settings on the scene
- **Tried here:** Blender 5.3.1 without a window, base features only, an invented map file with ten buildings, two roads and a pond. All came in at the right size (the import took 0.03 seconds) and went out as a 20 KB GLB. Downloading real places, terrain, aerial pictures, Google tiles and the Pro edition were not tried, and no picture was rendered here.

## Pick it when

- The world should follow a real street plan, or a real skyline should stand in the distance.
- The person models in Blender anyway and wants each building as its own object.
- Take `osm-building-massing-layer` instead when the buildings are only drawn live on a web map.
- Take `infinigen-procedural-worlds` for wild nature, and `blender-mcp-agent-control` with a small kit for an invented city.

## Licence: what you may do

| Part | Licence | Sell a game made with it | Ship it inside your product |
| --- | --- | --- | --- |
| The add-on, both editions | GPL-3.0-or-later | Yes. The licence is about the program | Only under GPL terms |
| OpenStreetMap buildings, roads, water | ODbL | Yes, with the credit "© OpenStreetMap contributors" | Yes, with the credit; a copy of the data itself stays ODbL |
| Google 3D tiles | Google Maps Platform terms, own key | **No** baking into a game | **No** |
| 3D tiles published by a city | That city's licence | Read it first | Read it first |
| Aerial pictures (ArcGIS, Mapbox) | Their terms, own key | Read them first | Read them first |
| Terrain heights (Amazon S3) | Public data of many countries | Yes, with the credits listed in github.com/tilezen/joerd, `docs/attribution.md` | Same |

- **Google tiles are for looking, not for keeping.** Google's Map Tiles policy, as quoted by a web search on 2026-12-30, forbids storing, offline use, and building own models by tracing the tiles. Read the live page before any use: developers.google.com/maps/documentation/tile/policies.
- Some cities publish their own tiles. Blosm reads any address with the source `custom`; its test files use Helsinki, Aarhus and Strasbourg.
- Leave map tags and numbers out of the shipped file (export without extras): with them it comes closer to a copy of the map database. `aaa-render-sources` explains the ODbL line.

## What it needs

- Blender 4.5 or newer, and a folder for downloaded data. Without that folder every map import stops, even from a local file. The command `blender` below is `/Applications/Blender.app/Contents/MacOS/Blender` on a Mac, `blender.exe` in its program folder on Windows.
- Internet access allowed in Blender's settings for anything but local files.
- For Google tiles a Google or Cesium ion key, for aerial pictures an ArcGIS or Mapbox key. Base OpenStreetMap import needs none.
- With a billing address in the European Economic Area Google's own key gets error 403 for these tiles (by a web search on 2026-12-30); take the Cesium one. Its free plan is for personal projects and trials; business work needs the paid one.

## Install

1. Get the base edition (free, a price is optional) or Pro from the links in the project's README. The maker asks everybody but developers to use these packages.
2. Blender: Edit, Preferences, Get Extensions, Install from Disk, choose the zip.
3. In the add-on's preferences set the data folder.

Pro adds, by its README, pictures on walls with lit windows, 3D trees and forests, pictures laid on terrain, and baking for 3D tiles. The import below needs only the base edition.

## The working loop

1. Take a small piece first: a few blocks. In the window: sidebar (`N`), tab Blosm, choose the area, import.
2. For a repeatable import save the area as an `.osm` file (the Export page of openstreetmap.org makes one) and run this without a window:

```python
# blender -b --python-exit-code 1 -P import_block.py -- block.osm data_folder block.glb     (full paths)
import bpy, random, sys
osm, data_dir, out = sys.argv[sys.argv.index("--") + 1:]
for o in list(bpy.data.objects):                     # the start cube, camera and light
    bpy.data.objects.remove(o, do_unlink=True)
name = "bl_ext.user_default.blosm"
bpy.ops.preferences.addon_enable(module=name)
bpy.context.preferences.addons[name].preferences.dataDir = data_dir   # must exist, even for a local file
s = bpy.context.scene.blosm
s.dataType, s.osmSource, s.osmFilepath = "osm", "file", osm
s.mode = "3Dsimple"              # walls and roofs without pictures: the base edition
s.progressiveImport = False      # the default needs an open window
s.singleObject = False           # one object per building instead of one for all
s.loadMissingMembers = False     # do not fetch missing parts from the network
random.seed(7)                   # heights missing in the map are drawn at random
# Several files? Give all of them one middle, a point of your town, or they lie on top of each other:
# bpy.context.scene["lat"], bpy.context.scene["lon"] = 37.8, -122.3
bpy.ops.blosm.import_data()
# extras = the map tags: True while you check heights, False for the file you ship
bpy.ops.export_scene.gltf(filepath=out, export_format="GLB", export_apply=True, export_extras=True)
```

3. For a download by script set `osmSource = "server"` and `minLat`, `maxLat`, `minLon`, `maxLon`. For large areas use `"extracts"`: it loads a whole region from Geofabrik once and cuts pieces from it. Above 1 GB, or when the size is unknown, Blosm asks first, and without a window the import stops there. Do that first download in an open Blender; afterwards the script uses the stored file, if you give it the same data folder.
4. Check heights (below), then replace the plain blocks that the player comes close to with better houses. Keep the rest as skyline.
5. Export one file per neighbourhood, so the game can load and drop them. Each run puts the middle of its own map at zero; switch on
   the line with `lat` and `lon` in the script, with the same point in every run, and the pieces fit together.

## Pitfalls

- **Heights are partly invented.** A building with a `height` tag came in exactly right. With only `building:levels` the storey height is drawn at random around 3 m: the same three-storey house was 10.31 m with seed 7 and 9.36 m with seed 8. With neither tag even the number of storeys is a guess. Set the seed, and do not call the result measured.
- **One object for everything** is the default (`singleObject`). Then no building can be hidden, swapped or loaded alone.
- **Roads float.** In the trial roads lay 0.3 m and water 0.2 m above the ground, so that surfaces do not flicker. Lower them before adding collision.
- **"Progressive import requires an interactive Blender window"**: set `progressiveImport = False`.
- **"A valid directory for data in the addon preferences isn't set"**: the data folder is missing or does not exist.
- **The second import lands next to the first**, measured from the first one's centre. That is right for a neighbouring block; for another city begin with a new file.
- **Walls are flat boxes** with one wall and one roof material. No doors, no windows, no collision shapes, and **no UV map:** a brick picture stays one flat colour until you lay one (`material-maker-textures`, step 6).
- **Public map servers are shared.** Ask for small areas, one after the other; a refused request usually means too large.

## What leaves the computer

- The coordinates of the area go to the server used: `overpass-api.de` for map data (or Geofabrik for whole regions), Amazon S3 for terrain, Google or Cesium for tiles, ArcGIS or Mapbox for aerial pictures. A local file needs no network.
- Keys are kept in Blender's preferences. Do not pass that settings folder on.
- No usage tracking was found in the code.

## The post against the repository

| The post says | Verdict | Why |
| --- | --- | --- |
| "open-source" | True | Both editions are GPL. The ready Pro package costs money, the base one does not |
| It builds "cities & environments" | Partly true | It rebuilds real places from map data as plain blocks. Textured walls and trees belong to Pro |
| "Everything you need to build an open world" | Not true for the photo-real tiles | Google's rules do not let you put them into a game you ship |

## Fits with

- In: `overpass-query-hardening` for polite map requests, `aaa-render-sources` for free terrain and wall textures.
- Next: `blender-mcp-agent-control` to clean up and add houses, `material-maker-textures` for walls.
- Out: GLB, made small as in `open-world-3d-studio`, to `babylonjs-game-engine` or `three-geospatial-sky` for the light of the true place and time.

## Before saying it is done

1. The number of buildings fits the map, and three heights were compared with the `height` tags.
2. The size was measured: a known street length is right in metres.
3. The credit lines for OpenStreetMap, and for the terrain if it was used, stand in the game and in its store page.
4. No Google tile, and nothing traced from one, is inside the shipped files.
