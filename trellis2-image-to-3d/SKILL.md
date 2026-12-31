---
name: trellis2-image-to-3d
description: >-
  Microsoft's TRELLIS.2 turns one picture into one finished 3D object with colour, metal, roughness and see-through
  parts, in seconds, on an NVIDIA card with 24 GB. Model and code are MIT, but four helpers it loads by default are not
  free for business: two that write the GLB, the background remover and the preview. This skill says which, how to do
  without two of them, and what to do about the two in the GLB step before a game earns money. Use WHENEVER someone
  says "picture to 3D model", "generate a car, lamp or bench for my game", "image to GLB", "3D asset from concept art",
  "texture this model from a picture", or is about to sell something made with TRELLIS. Pairs with triposg-image-to-mesh
  (free for business, shape only) and partcrafter-separate-parts (separate wheels and doors).
---

# TRELLIS.2: one picture in, one textured object out

Street lamps, benches, crates, cars seen from the pavement: a town needs hundreds of them. This model makes each from a
single picture, with the material values a game engine wants. The result is one solid piece, so nothing on it moves.

- **Source:** https://github.com/microsoft/TRELLIS.2, read at commit `75fbf01` (2026-06-05), no numbered release; model https://huggingface.co/microsoft/TRELLIS.2-4B. Checked 2026-12-30.
- **Licence:** MIT for code and model, with helpers that forbid business use, see below · **Runs on:** Linux with an NVIDIA card of at least 24 GB
- **An agent drives it by:** a short Python script on that machine
- **Not run here:** there was no graphics card. The commands come from the project's own files. Only the change to its settings file was tried here.

## Pick it when

- The object is seen from outside and stays in one piece: props, street furniture, statues, parked cars, plants.
- Colour and material should come from the picture as well.
- You own a grey model and want it coloured after a picture: copy `example_texturing.py`, replace `microsoft/TRELLIS.2-4B` by
  your changed folder `TRELLIS.2-4B`, put in your picture and your model (a GLB as `trimesh.load("model.glb", force="mesh")`, or it stops), take out `extension_webp=True`. NVIDIA's limit below holds here too.
- Not for people who walk, not for wheels that turn, not for a machine without an NVIDIA card.

## Licence: what you may do

| Part | Licence | Sell a game made with it | Ship it inside your product |
| --- | --- | --- | --- |
| Code and the 4B model | MIT | Yes | Yes, keep the notice |
| nvdiffrast 0.4.0: writes the texture into the GLB | NVIDIA, for research and evaluation only | **No**, unless NVIDIA agrees | No |
| cuBVH, inside CuMesh: carries shape and colour over to the GLB | NVIDIA, for research and evaluation only (its file `LICENSE_NVIDIA`) | **No**, unless NVIDIA agrees | No |
| RMBG-2.0: cuts away the background | CC BY-NC 4.0 | **No**, swap it as shown below | No |
| nvdiffrec: lights the preview film | NVIDIA, for research and evaluation only | No, leave the film out | No |
| DINOv3: reads the picture | Meta's DINOv3 licence | Yes, but nothing military and no weapons | Yes, with the licence text |

- **The badge says MIT, the export does not.** `to_glb` cannot run without nvdiffrast and cuBVH. For a game that earns money, ask
  NVIDIA about both (cuBVH holds code from its instant-ngp) through the form in nvdiffrast's README, or take `triposg-image-to-mesh` and paint the shape yourself.
- The picture needs rights too. A brand's car stays the brand's design, whoever generated the model.
- Some shops ask whether AI made the art: `steam-ai-disclosure-provenance`.

## What it needs

- Linux, an NVIDIA card with 24 GB (the makers used A100 and H100), CUDA toolkit 12.4, conda from [Miniforge](https://github.com/conda-forge/miniforge)
  (a fresh Miniconda or Anaconda first wants its own terms accepted, which only the owner may do), administrator rights for one
  system package. The setup asks once for a yes and may ask for the password.
- **RTX 50 cards need a newer PyTorch**, the one from the setup stops on them. Take CUDA toolkit 12.8, run this line before the setup and
  leave `--new-env` out (looked up, not run): `conda create -n trellis2 python=3.10 -y && conda activate trellis2 && pip install torch==2.7.1 torchvision==0.22.1 --index-url https://download.pytorch.org/whl/cu128`
- **Ubuntu 26.04 brings a compiler that CUDA refuses:** GCC 13 is the newest that 12.4 takes. First `sudo apt install g++-13`, then
  `export CC=/usr/bin/gcc-13 CXX=g++-13` in the window where you install (looked up, not run). Ubuntu 22.04 and 24.04 are fine.
- 16 GB for the model, about 2 GB more for its helpers.
- An account at Hugging Face. DINOv3 and RMBG-2.0 sit behind forms that ask for name and employer, Meta's also for the date
  of birth. **The owner fills them in**, not an agent. After the swap below only DINOv3's form is needed.

## Install

```bash
git clone -b main --recursive https://github.com/microsoft/TRELLIS.2 && cd TRELLIS.2
. ./setup.sh --new-env --basic --nvdiffrast --cumesh --o-voxel --flexgemm
pip install psutil && pip install --no-build-isolation --no-cache-dir flash-attn==2.7.3
pip install "transformers==4.57.6"
hf auth login
hf download microsoft/TRELLIS.2-4B --local-dir TRELLIS.2-4B
sed -i 's#briaai/RMBG-2.0#ZhengPeng7/BiRefNet#' TRELLIS.2-4B/pipeline.json TRELLIS.2-4B/texturing_pipeline.json
```

Line 3 brings FlashAttention by hand, because the setup's own line for it fails with pip 25.3 and newer; `--no-cache-dir`
helps where `/tmp` is a disk of its own. Newer versions of `transformers` moved a part this program reaches into.
`hf auth login` is for the owner, who enters the access key once Meta has let the account in to DINOv3.

The last line swaps the background remover for BiRefNet, which is MIT and the project's own default in the code. It was
tried on the real files: only that name changes. `--nvdiffrec` is left out on purpose; it only serves the preview.

## The working loop

1. **One object, whole, on a transparent background.** A slightly raised view from the front corner shows the most.
   With real transparency the background remover is skipped.
2. **Generate.** Save as `make_prop.py` in the project's folder, then run `python make_prop.py lamp.png lamp.glb`:

```python
import os, sys
os.environ["PYTORCH_CUDA_ALLOC_CONF"] = "expandable_segments:True"
from PIL import Image
from trellis2.pipelines import Trellis2ImageTo3DPipeline
import o_voxel

picture, out = sys.argv[1:3]
pipe = Trellis2ImageTo3DPipeline.from_pretrained("TRELLIS.2-4B")
pipe.cuda()
mesh = pipe.run(Image.open(picture), seed=42, pipeline_type="1024_cascade")[0]
mesh.simplify(16777216)                              # the most the next step can take
glb = o_voxel.postprocess.to_glb(
    vertices=mesh.vertices, faces=mesh.faces, attr_volume=mesh.attrs, coords=mesh.coords,
    attr_layout=mesh.layout, voxel_size=mesh.voxel_size, aabb=[[-0.5] * 3, [0.5] * 3],
    decimation_target=100_000, texture_size=2048, remesh=True, remesh_band=1, remesh_project=0)
glb.export(out)
```

3. **Try three seeds** at `pipeline_type="512"`, choose, then repeat the winner at `1024_cascade` or `1536_cascade`.
4. **Bring it down to game size.** 100,000 triangles is the smallest the demo offers, not the smallest possible. For a bench
   set `decimation_target=10_000` or less and make it again: the texture is written onto the reduced shape. Look at the result.
5. **Give it its real size.** Every object comes out about one unit big, whether cup or lorry.

## Pitfalls

- **"Access denied" at the very start.** DINOv3 is always needed: wait for Meta's yes and sign in. RMBG-2.0 is loaded even when
  the picture needs none: swap it as above.
- **Glass looks solid.** The GLB is marked opaque. The transparency is stored in the picture's alpha channel: switch the material to blending.
- **Textures missing in an engine.** The project's example exports WebP pictures. Leave `extension_webp=True` out, as above.
- **Small holes** are a known weakness. Check from behind and below before printing or using it for collisions.
- **The back is invented.** One picture shows one side.
- The background remover runs code from its model page (`trust_remote_code`). Fix the version once it works.

## What leaves the computer

- On your own card: nothing but the downloads. In the public demo at Hugging Face, or on a rented machine: your picture.

## The post against the repository

| The post says | Verdict | Why |
| --- | --- | --- |
| "Create cars & 3D assets" | True for things that stand still | One solid piece per picture; wheels and doors do not come apart |
| "verified GitHub repos" | The repository is real | But its licence badge covers only its own part |
| An AI assistant builds it | Half | It writes and starts the script; the work happens on a 24 GB card |

## Fits with

- Same step, other strengths: `triposg-image-to-mesh`, `partcrafter-separate-parts`.
- Afterwards: `armorpaint-model-painting`, `babylonjs-game-engine`; smaller files: `open-world-3d-studio`.
- Which tool for which step: `open-world-3d-studio`.

## Before saying it is done

1. Written down for this project: does it earn money, and if so, what did NVIDIA answer?
2. The model was looked at from behind, below and close by, in the real engine.
3. Triangles, texture size and file size are stated; height in metres is right.
4. The picture's source and the seed are kept with the file.
