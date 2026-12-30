---
name: partcrafter-separate-parts
description: >-
  PartCrafter turns one picture into a 3D object that already comes apart: wheels, doors, lids and legs as separate
  meshes, 1 to 16 of them, on an NVIDIA card with 8 GB. Code and model are MIT; its background remover is not free for
  business and one decoder not for every country, and this skill takes both out. Comes with a tested script that turns the loose parts into one GLB in
  which every part has a name and turns around its own middle. Use WHENEVER someone says "separate parts", "car with
  wheels that turn", "door that opens", "split the model into pieces", "exploded view", "image to 3D with parts", or when
  a generated model came out as one lump and something on it has to move. Pairs with trellis2-image-to-3d (one solid,
  coloured object) and triposg-image-to-mesh (one solid shape, free for business).
---

# PartCrafter: a picture becomes an object that comes apart

Most generators hand back one solid lump, and then the wheels of the car cannot turn. PartCrafter was trained to build an
object out of parts. It is the one to take when something has to roll, open or come off.

- **Source:** https://github.com/wgsxm/PartCrafter, read at commit `3d773bf` (2026-04-17), no numbered release; models https://huggingface.co/wgsxm/PartCrafter and https://huggingface.co/wgsxm/PartCrafter-Scene. Checked 2026-12-30.
- **Licence:** MIT for code and models; two parts inside have narrower terms, see below · **Runs on:** Linux with an NVIDIA card of at least 8 GB
- **An agent drives it by:** one command per picture, then the script below
- **Tried here:** the project's own run script with a stand-in for the model, because there was no graphics card: how it
  handles the picture, which models it downloads, which files it writes; and the script below on those files. **The model
  itself did not run**, so nothing here says how good its shapes are.

## Pick it when

- Something on the object moves: wheels, doors, a lid, a crane arm, a drawer.
- Parts should get different materials, or a buyer should be able to swap them.
- You need an exploded view.
- Not when colour should come from the picture: the parts have no colour and no UV map.

## Licence: what you may do

| Part | Licence | Sell a game made with it | Ship it inside your product |
| --- | --- | --- | --- |
| Code and both models | MIT, see the first note | Yes | Yes, keep the notices |
| DINOv2, reads the picture | Apache-2.0 | Yes | Yes, keep the notice |
| RMBG-1.4, cuts away the background | bria's non-commercial licence | **No**, take it out as shown below | No |
| "Flash" decoder, **always on**, whatever its switch says | From Tencent's FlashVDM (not for the EU, the UK or South Korea, results included); the repository does not mention that licence | **No**, take it out as shown below | No |

- The main model file still prints Tencent's HunyuanDiT licence (not for the EU, results included). TripoSG, where the file
  comes from, called that a mistake in December 2026 and put Apache-2.0 there; PartCrafter has not yet. If you sell in the EU,
  ask its makers to confirm.
- The start script downloads RMBG-1.4 every time, even when it is not needed.
- A brand's car stays the brand's design, whoever generated the model.

## What it needs

- Linux (tested by its makers on Debian 12), an NVIDIA card with 8 GB or more, conda from [Miniforge](https://github.com/conda-forge/miniforge) (a fresh Miniconda or Anaconda stops at the first line until the owner has accepted its terms), administrator rights for system packages (without them: `conda install -c conda-forge libegl libglu pyopengl`). On Ubuntu 24.04 the setup's last line stops, because `libegl1-mesa` is gone there: run `sudo apt-get install -y libegl1 libgl1-mesa-dev` instead.
- **RTX 50 cards stop with the PyTorch below.** For them the second line is `pip install torch==2.7.1 torchvision==0.22.1 torchaudio==2.7.1 --index-url https://download.pytorch.org/whl/cu128`,
  and before `bash settings/setup.sh` comes `sed -i 's/torch-2.5.1+cu124/torch-2.7.0+cu128/' settings/setup.sh` (looked up, not run).
- 4 GB for the model, another 4 GB for the version that builds rooms.
- No account, no key, unless you use the two Google options below.

## Install

```bash
conda create -n partcrafter python=3.11.13 -y && conda activate partcrafter
pip install torch==2.5.1 torchvision==0.20.1 torchaudio==2.5.1 --index-url https://download.pytorch.org/whl/cu124
git clone https://github.com/wgsxm/PartCrafter.git && cd PartCrafter
pip install "diffusers==0.36.0" "transformers==4.57.6" "accelerate==1.12.0" "peft==0.18.1"
bash settings/setup.sh
sed -i '/RMBG-1.4/d;/BriaRMBG/d;/rmbg_net.eval/d;s/rmbg_net=rmbg_net,$/rmbg_net=None,/' scripts/inference_partcrafter.py
sed -i '/self.vae.set_flash_decoder()/d' src/pipelines/pipeline_partcrafter.py
```

The four versions come before `settings/setup.sh`, or that one replaces PyTorch.
The first `sed` takes the non-commercial background remover out. Tried here: the changed script asks for the MIT model only
and hands over a transparent picture exactly like the original. The second takes the Tencent decoder out; the ordinary one
does the work. Not run with the model.

## The working loop

1. **Cut the object out yourself** and save a PNG with a transparent background. Drawn or rendered pictures work better
   than photos, because the model learned from rendered ones.
2. **Count the parts that must move**, then ask for that many plus the body: a car is 5.

```bash
PYTHONPATH=. python scripts/inference_partcrafter.py --image_path car.png --num_parts 5 --tag car --rmbg --seed 0
```

   Without `PYTHONPATH=.` it stops with "No module named 'src'". Keep `--rmbg`. Without it the picture goes in uncropped and still transparent.
3. **Look at `results/car/`:** `part_00.glb` and so on, `object.glb` with every part in a random colour, and `manifest.json`.
   Try other seeds and other counts until each wheel is a part of its own.
4. **Make it usable.** Save this as `parts.py` and run `python parts.py results/car car.glb`:

```python
# parts.py: one GLB with a named node per part, each turning around its own middle
import json, sys
from pathlib import Path
import trimesh
from trimesh.transformations import translation_matrix

folder, out = Path(sys.argv[1]), sys.argv[2]
scene, empty = trimesh.Scene(), []
for part in json.loads((folder / "manifest.json").read_text())["parts"]:
    mesh = trimesh.load(folder / part["file"], force="mesh")
    if len(mesh.faces) < 4:                      # a part that failed is saved as a single point
        empty.append(part["file"])
        continue
    middle = mesh.bounds.mean(axis=0)
    mesh.apply_translation(-middle)
    name = f"part_{part['index']:02}"
    scene.add_geometry(mesh, node_name=name, geom_name=name, transform=translation_matrix(middle))
    print(name, "size", mesh.extents.round(2), "middle", middle.round(2), "triangles", len(mesh.faces))
scene.export(out)
print("empty parts:", empty or "none")
```

   The list it prints tells you which part is which: four parts of equal size low at the corners are the wheels.
5. **Turn a wheel** in the engine by turning its node. For a door, move the node's middle to the hinge first.
6. **Triangles, colour and size:** first reduce each part in Blender (Decimate); the program has no switch for it. Then UV map,
   `material-maker-textures` or `armorpaint-model-painting`; scale to metres.

## Pitfalls

- **A part can fail without a word.** The program saves it as a file with one point. The script above names such files.
- **Raw parts turn around the middle of the whole object**, so a wheel flies off in a circle. The script moves that point.
- **More parts need more memory.** Lower `--num_tokens` (1024) or the number of parts when the card is full.
- **Inside faces:** parts are closed bodies that may overlap. Look into the open door before you promise an interior.
- **No versions in its package list.** On 2026-12-30 the newest diffusers no longer fits this code, the newest transformers switches
  PyTorch 2.5.1 off, and the newest accelerate puts PyTorch 2.16 in its place, so the install above names four (looked up, not run). Once it works, keep `pip freeze`.
- `scripts/inference_partcrafter_scene.py` splits a picture of a room into furniture (start it with `PYTHONPATH=.` too). It learned from living rooms, not streets.

## What leaves the computer

- Normally only the downloads.
- **`--part_suggest` and `--style_transfer` send the picture to Google** (`GEMINI_API_KEY`). Leave both off for a client's unpublished design.

## The post against the repository

| The post says | Verdict | Why |
| --- | --- | --- |
| "Create cars & 3D assets" | True for the shape | The parts are bare: no paint, no glass, no engine |
| "Everything you need" | No | It wants an NVIDIA card, and materials from another tool |
| An AI assistant builds it | Mostly | One command and one script; choosing the right seed needs someone who looks |

## Fits with

- Same step: `trellis2-image-to-3d` (colour included), `triposg-image-to-mesh` (one shape, no parts).
- Afterwards: `blender-mcp-agent-control` for hinges and UV maps, `open-world-3d-studio` for smaller files, `babylonjs-game-engine` for wheels on a physics car.
- Which tool for which step: `open-world-3d-studio`.

## Before saying it is done

1. "empty parts: none", and the number of parts is what was asked for.
2. Each moving part was turned in the real engine and stayed in its place.
3. The model was seen from below and from behind.
4. Seed, number of parts and the picture's source are kept with the file.
