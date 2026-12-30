---
name: triposg-image-to-mesh
description: >-
  TripoSG turns one picture, or a rough drawing plus a few words, into one clean 3D shape on an NVIDIA card with 8 GB.
  Code and models are MIT, and after one small change nothing in the chain forbids business use, which makes it the safe
  choice for a game that is sold. The shape is bare: no colour, no UV map. Comes with a tested Blender script that gives it
  its real height, stands it on the ground and unwraps it for painting. Use WHENEVER someone says "image to 3D for
  commercial use", "picture to mesh", "sketch to 3D", "3D model from a drawing", "shape without texture", "STL from a
  photo", or when the licence of another generator is in the way. Pairs with armorpaint-model-painting and
  material-maker-textures for the surface, trellis2-image-to-3d when colour must come along.
---

# TripoSG: one picture in, one bare shape out

TripoSG makes the form and nothing else. That sounds like less than its neighbours, but it is the generator here whose
whole chain can be used in a product that earns money, and paint is something you want to control anyway.

- **Source:** https://github.com/VAST-AI-Research/TripoSG, read at commit `a2fce33` (2026-12-23), no numbered release; models https://huggingface.co/VAST-AI/TripoSG and https://huggingface.co/VAST-AI/TripoSG-scribble. Checked 2026-12-30.
- **Licence:** MIT for code and models; one helper forbids business use, see below · **Runs on:** a computer with an NVIDIA card of at least 8 GB
- **An agent drives it by:** one command per picture, then the Blender script below
- **Tried here:** the project's own run script with a stand-in for the model, because there was no graphics card, and the
  Blender script on Blender 5.3.1. **The model itself did not run**, so nothing here says how good its shapes are.

## Pick it when

- The result will be sold and the licence has to be clean.
- You paint the object yourself, or it gets a plain material: metal, stone, plastic.
- You have only a drawing: the scribble version takes a sketch and a sentence.
- Not for parts that move (`partcrafter-separate-parts`), not for colour out of the picture (`trellis2-image-to-3d`).

## Licence: what you may do

| Part | Licence | Sell a game made with it | Ship it inside your product |
| --- | --- | --- | --- |
| Code and both models | MIT, some files Apache-2.0 | Yes | Yes, keep LICENSE and NOTICE |
| DINOv2, reads the picture | Apache-2.0 | Yes | Yes, keep the notice |
| RMBG-1.4, cuts away the background | bria's non-commercial licence | **No**, take it out as shown below | No |
| "Flash" decoder, off by default | Tencent's FlashVDM terms (not for the EU, the UK or South Korea) plus diso, CC BY-NC 4.0 | Leave it off | No |
| pymeshlab, used by `--faces` | GPL-3.0 | Yes, results are yours | Only under the GPL |

- The project says so itself in its README: swap the background remover before business use.
- A brand's car stays the brand's design, whoever generated the model.

## What it needs

- An NVIDIA card with 8 GB or more, conda from [Miniforge](https://github.com/conda-forge/miniforge) (a fresh Miniconda or Anaconda stops
  at the `conda create` line until the owner has accepted its terms), **Python 3.10**: the list asks for `numpy==1.22.3`, which has no ready-made
  package for Python 3.11 and newer.
- 8 GB for the picture model, 5 GB for the drawing model. No account, no key.
- Blender 4.1 or newer for step 3. The command `blender` there is `/Applications/Blender.app/Contents/MacOS/Blender` on a Mac, `blender.exe` in its program folder on Windows.
- On Windows type the commands in Git Bash, which comes with git (once before that: `conda init bash` in the Miniforge Prompt).
  PowerShell and the command prompt have no `sed`, and without that line the non-commercial background remover stays in.

## Install

```bash
git clone https://github.com/VAST-AI-Research/TripoSG.git && cd TripoSG
conda create -n tripoSG python=3.10 -y && conda activate tripoSG
pip install torch torchvision --index-url https://download.pytorch.org/whl/cu128
pip install -r requirements.txt
sed -i '/RMBG-1.4/d;/BriaRMBG/d;/rmbg_net.eval/d;s/rmbg_net=rmbg_net,$/rmbg_net=None,/' scripts/inference_triposg.py
```

The address with `cu128` fits RTX 20 to RTX 50 cards; a GTX 10 card needs `cu126` in its place.
The last line takes the non-commercial background remover out. Tried here: the changed script asks for the MIT model only,
crops a transparent picture and puts it on white; a picture without transparency stops it with an error, which is what
you want.

## The working loop

1. **Cut the object out** and save a PNG with a transparent background. Show it whole, a little from above, from a front corner.
   A drawing is the exception: dark lines on plain white, no transparency, on a **square** sheet with a tenth of free space on
   every side. The program only looks at the middle square: a tall lamp on an upright sheet loses its head and its foot.
2. **Generate:**

```bash
python -m scripts.inference_triposg --image-input lamp.png --output-path raw.glb --seed 42 --faces 20000
python -m scripts.inference_triposg_scribble --image-input sketch.png --prompt "a street lamp with two arms" --scribble-conf 0.3 --output-path raw.glb
```

   `--faces` reduces the triangles; without it the file is very large. Only the first command has it: reduce a shape made from a
   drawing in Blender (Decimate) before step 3. Try three seeds and keep the best.
3. **Make it ready for paint.** Save this as `ready.py`. The last number is the height in metres:

```python
# ready.py: blender -b --factory-startup -P ready.py -- raw.glb ready.glb 1.45
import bpy, sys
from math import radians
from mathutils import Matrix, Vector

raw, out, height = sys.argv[sys.argv.index("--") + 1:][:3]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=raw)
parts = [o for o in bpy.data.objects if o.type == "MESH"]
for o in bpy.data.objects:
    o.select_set(o in parts)
bpy.context.view_layer.objects.active = parts[0]
bpy.ops.object.parent_clear(type="CLEAR_KEEP_TRANSFORM")
bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)

corners = [o.matrix_world @ Vector(c) for o in parts for c in o.bound_box]
low = Vector([min(c[i] for c in corners) for i in range(3)])
high = Vector([max(c[i] for c in corners) for i in range(3)])
size = float(height) / (high.z - low.z)
ground = Vector(((low.x + high.x) / 2, (low.y + high.y) / 2, low.z))
for o in parts:                                     # real size, standing on the ground, middle at zero
    o.data.transform(Matrix.Scale(size, 4))
    o.location = (o.location - ground) * size

bpy.ops.object.mode_set(mode="EDIT")                # all parts share one UV map without overlaps
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.uv.smart_project(angle_limit=radians(66), island_margin=0.003)
bpy.ops.object.mode_set(mode="OBJECT")
bpy.ops.object.shade_smooth_by_angle(angle=radians(40))
bpy.ops.export_scene.gltf(filepath=out, export_format="GLB", use_selection=True)
print("ready:", [o.name for o in parts], "scaled by", round(size, 3))
```

   Measured here on a 5,000-triangle ball and on a car body with four loose wheels: the height is exact, the lowest point is
   0, every wheel still turns around its own middle, and no two surfaces share a spot on the UV map.
4. **Give it a surface:** `armorpaint-model-painting` by hand, `material-maker-textures` for metal, stone and rust.
5. **For a real-time game** give the number to `--faces` in step 2 already, before unwrapping and painting: 2,000 to 10,000 for a
   street object. The project's own example uses 5000.

## Pitfalls

- **The unchanged script is not free for business**, even with a transparent picture: it downloads and loads RMBG-1.4 every time.
- **`numpy` fails to install:** wrong Python version. Use 3.10.
- **No versions in its package list.** On 2026-12-30 it brings diffusers 0.41.0 and transformers 5.20.2, and those still have every
  name this code asks for (looked up, not run). Once it works, keep `pip freeze`.
- **The back is invented.** One picture shows one side.
- **Flat, thin things** such as fences, leaves and cloth become thick. Model those by hand.
- **UV seams are everywhere** after an automatic unwrap. Good for painting on the model, bad for hand-drawn texture sheets.
- `--faces` merges points and simplifies by shape. Lettering and thin lines go first.

## What leaves the computer

- On your own card: nothing but the downloads. In the public demo at Hugging Face, or on a rented machine: your picture.

## The post against the repository

| The post says | Verdict | Why |
| --- | --- | --- |
| "Create cars & 3D assets" | The shape, yes | A grey body in one piece: no paint, no glass, no wheels that turn |
| "Everything you need" | No | It wants an NVIDIA card, Blender and a painting tool after it |
| An AI assistant builds it | Mostly | Two commands; choosing the best seed needs someone who looks |

## Fits with

- Same step: `trellis2-image-to-3d` (colour included, research-only export step), `partcrafter-separate-parts` (loose parts).
- Afterwards: `armorpaint-model-painting`, `material-maker-textures`, `babylonjs-game-engine`.
- Which tool for which step: `open-world-3d-studio`.

## Before saying it is done

1. The folder `pretrained_weights/` holds no `RMBG-1.4`.
2. The height is right next to a person of 1.75 m, and the object stands on the ground.
3. It was seen from behind and from below.
4. Triangles, seed and the picture's source are kept with the file.
