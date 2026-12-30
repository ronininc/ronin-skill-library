---
name: mpfb2-human-generator
description: >-
  Makes rigged 3D people inside Blender from numbers: gender, age, build, height, one by one or a whole random crowd by
  script, each with a game skeleton and ready for GLB export. The tool is MPFB2 (MakeHuman's Blender add-on), code
  GPL-3.0, its own assets CC0, and nothing claimed on the people it makes, so they may be sold in a game. Use WHENEVER
  someone says "fill the streets with people", "make me some NPCs", "free 3D humans", "MakeHuman in Blender", "a crowd
  of different bodies", "a rigged person for my game", or an open world needs background characters without a paid
  service or a graphics card. Has a tested script and the traps: no eyes and no clothes without the asset pack,
  children in the default age range, 26,000 triangles per body. For one good-looking hero with hair and outfit in the
  browser take humanoit-character-editor; for movement add mesh2motion-rig-and-animate or kimodo-text-to-motion.
---

# MPFB2: people for the streets, made by numbers

MPFB2 brings the old MakeHuman project into Blender. A person is one clean body mesh plus a few numbers. The same mesh
serves every body, so clothes, skeletons and face shapes fit all of them.

- **Source:** https://github.com/makehumancommunity/mpfb2, read at commit `33c2ef9` (2026-12-29), version 2.0.18. Checked 2026-12-30.
- **Licence:** code GPL-3.0-or-later, bundled assets CC0, results free to use · **Runs on:** Blender 4.2 or newer on any computer, no graphics card needed
- **An agent drives it by:** Blender Python, through the add-on's own services; works without a window
- **Tried here:** Blender 5.3.1 without a window. Single people from numbers with the 53-bone game skeleton went out as GLB files of 0.9 MB, half a second each, a stand-in garment included. The crowd command made 12 different people in 13 seconds, all adults, and the same ones again from the same seed. With stand-ins under the names of the system pack, 29 of 40 people got no suit as it comes; with the settings below all got one made for their sex. The real asset packs were not installed, and no picture was rendered here.

## Pick it when

- Many different bodies are needed, repeatable, offline and free to sell.
- The person has no strong graphics card and no wish for a paid generator.
- Take `humanoit-character-editor` for a main character with hair, face and outfit made by hand in the browser.
- Take `trellis2-image-to-3d` for creatures and robots from a picture; those come without a skeleton.

## Licence: what you may do

| Part | Licence | Sell a game made with it | Ship it inside your product |
| --- | --- | --- | --- |
| The add-on's code | GPL-3.0-or-later | Yes. The licence is about the program | Only under GPL terms |
| Bundled body, targets, skeletons | CC0 | Yes, no credit needed | Yes |
| The people you make | The project makes no claim on output | Yes | Yes |
| System asset pack (eyes, teeth, low-detail bodies) | CC0, by the project's asset page | Yes | Yes |
| Other packs and community assets | Each its own, some CC-BY | Yes, CC-BY needs the credit | Yes, with the credit |

The last two rows come from the project's asset pages as quoted by a web search, not from the repository. Note the
licence of every pack you use.

## What it needs

- Blender 4.2 or newer. About 100 MB for the add-on, more for asset packs. The command `blender` below is `/Applications/Blender.app/Contents/MacOS/Blender` on a Mac, `blender.exe` in its program folder on Windows.
- For anything with eyes, hair or clothes: at least the "MakeHuman system assets" pack.

## Install

1. In Blender: Edit, Preferences, Get Extensions, search for MPFB, install. (That copy can be older than the repository; the crowd command below needs 2.0.17 or newer.)
2. Download "MakeHuman system assets" from https://static.makehumancommunity.org/assets/assetpacks/makehuman_system_assets.html (all packs: https://static.makehumancommunity.org/assets/assetpacks.html). Load the zip, still packed, in the MPFB panel: Apply assets, Library Settings, "Load pack from zip file". Safari unpacks zips by itself; switch that off first.
3. Keep a copy of the packs you use. By its home page (web search) the project closed its old forum and asset server in October 2026; the packs stayed online.

## The working loop

1. One person by hand first, to see the panel and the asset pack work.
2. Then by script. This makes two people and writes one GLB each. They stay bare, even with the asset pack (the lines for skin, eyes, hair and clothes are in the project's `script_samples/10_complete_character_export_fbx.py`):

```python
# blender -b --python-exit-code 1 -P people.py -- output_folder
import bpy, importlib, os, sys
out = sys.argv[sys.argv.index("--") + 1]
ext = next(a.module for a in bpy.context.preferences.addons if a.module.endswith(".mpfb"))   # finds the installed name
def load(module, cls):
    return getattr(importlib.import_module(f"{ext}.services.{module}"), cls)
Human, Target = load("humanservice", "HumanService"), load("targetservice", "TargetService")
Export, Objects = load("exportservice", "ExportService"), load("objectservice", "ObjectService")

def export(rig, name):
    root = Export.create_character_copy(rig, name_suffix="_game")   # the original stays editable
    root.location.x = root.location.y = root.rotation_euler.z = 0   # a crowd stands spread out and turned at random
    mesh = Objects.find_object_of_type_amongst_nearest_relatives(root)
    Target.bake_targets(mesh)                                    # fix the shape
    Export.bake_modifiers_remove_helpers(mesh, bake_masks=True, bake_subdiv=False, remove_helpers=True)
    if Objects.find_object_of_type_amongst_nearest_relatives(root, "Proxymeshes"):
        Objects.delete_object(mesh)                              # a low-detail body replaces the full one
    bpy.ops.object.select_all(action="DESELECT")
    for o in (root, *root.children_recursive):                   # body, eyes, hair and clothes
        o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=os.path.join(out, name + ".glb"), export_format="GLB", use_selection=True)

people = {                                         # every number runs from 0 to 1
    "old_man":    dict(gender=1.0, age=0.85, muscle=0.4, weight=0.55, height=0.45),
    "tall_woman": dict(gender=0.0, age=0.5, muscle=0.6, weight=0.45, height=0.8),
}
for name, numbers in people.items():
    macro = Target.get_default_macro_info_dict()
    macro.update(numbers)
    body = Human.create_human(macro_detail_dict=macro)
    export(Human.add_builtin_rig(body, "game_engine"), name)     # 53 bones
```

3. A whole crowd in one call. With the asset pack, skin, eyes, hair and clothes come by themselves. The settings stand on
   the scene. This goes on in the same file:

```python
s = bpy.context.scene
s.MPFB_RAND_batch_count, s.MPFB_RAND_seed, s.MPFB_RAND_add_rig = 12, 7, "game_engine"
s.MPFB_RAND_discrete_age = True                    # pick from the ages allowed below
s.MPFB_RAND_age_allow_baby = s.MPFB_RAND_age_allow_child = False
s.MPFB_RAND_skin_type = s.MPFB_RAND_asset_material_type = s.MPFB_RAND_eyes_material_type = "GAMEENGINE"   # materials made for export
suits = dict(chance=100, include_any="", include_female="female", include_male="worksuit,suit03,suit04,suit05,suit06")
for key, value in suits.items():                   # for the system pack: it has only whole suits, so by default most people get nothing but shoes
    setattr(s, "MPFB_RAND_clothes_full_body_" + key, value)
bpy.ops.mpfb.create_random_human_batch()           # new collection "Random humans"
for rig in [o for o in bpy.data.collections["Random humans"].objects if o.type == "ARMATURE" and not o.parent]:
    export(rig, rig.name)
```

4. Lower the detail, add movement.

## Pitfalls

- **No eyes, teeth, lashes, hair, clothes or skin colour from the bare add-on.** The body in the repository has only placeholders for them, and the export removes those: the face has empty sockets and the GLB has no material. Load the asset pack before showing anybody a person.
- **The default crowd contains children.** Heights from 1.30 m came out of the trial. Set the ages as above when only adults are wanted.
- **26,756 triangles per body** is fine for ten people and too much for two hundred. Use a low-detail body from the pack ("Topologies library"), or simplify far-away copies.
- **Numbers are not years.** 0 is a baby, 0.1875 a child, 0.5 a young adult, 0.75 middle age, 1 very old.
- **"More than 4 joint vertex influences"** at export is a warning: the exporter keeps the four strongest per point. Look at shoulders and hips once in motion.
- **`import mpfb` fails** when it is installed as an extension. Its real name begins with `bl_ext.`; the script above looks it up.
- **`rigify.human` needs Blender's Rigify add-on switched on.** For games use `game_engine`, for Mixamo movements `mixamo`.
- **Safe mode of `blender-mcp-agent-control` refuses this script**, because it loads another add-on's modules. Run it in a background Blender.

## What leaves the computer

Nothing, as far as the code shows. One optional connection goes to a MakeHuman program on the same computer. Asset packs are downloaded by hand.

## The post against the repository

| The post says | Verdict | Why |
| --- | --- | --- |
| "fill your streets with free 3D people" | True | Free, CC0, and a crowd command exists. They stand still and are undressed until assets and movement are added |
| "open-source" | True | GPL code, CC0 assets |

## Fits with

- Movement: `mesh2motion-rig-and-animate`, `kimodo-text-to-motion`, `limbkit-blender-limbs`.
- Behaviour: `ai-recycling-crowd-lod` (many people with few brains), `belief-state-npc-perception` (people who notice).
- Out: GLB, made small as in `open-world-3d-studio`, to `babylonjs-game-engine`.

## Before saying it is done

1. Every exported person has eyes, a skin material and clothes.
2. The skeleton moves: one walk was played on the tallest and on the shortest person.
3. Triangles times people on screen was counted and fits the target device.
4. The licence of each asset pack is noted, credits included. No body or face copies a real person without consent.
