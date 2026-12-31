---
name: hunyuanworld-scene-generator
description: >-
  Tencent's HunyuanWorld family turns photos, one picture or a sentence into a whole 3D place. Read the licence first:
  neither the tool nor anything it made may be used or shown in the European Union, the United Kingdom or South Korea,
  which rules out most games on the open web, and several helpers it loads forbid business use. This skill says which
  version does what, which one runs on a single NVIDIA card, how to start it, and what to take instead. Use WHENEVER
  someone says "HunyuanWorld", "HY-World", "generate a 3D world from a picture", "text to 3D world", "turn my photos
  into a 3D place", "Gaussian splat of a street", "360 panorama to 3D". Pairs with babylonjs-game-engine to show the
  result; for a town without these limits take blosm-real-city-import or infinigen-procedural-worlds.
---

# HunyuanWorld: photos, a picture or a sentence become a place

The other generators in this group make one object. This family makes the surroundings: a street, a valley, a hall. It is
impressive and it has the narrowest licence of all the tools here, so the licence comes before the installation.

- **Source:** https://github.com/Tencent-Hunyuan/HY-World-2.0, read at commit `df9988e` (2026-08-13), and
  https://github.com/Tencent-Hunyuan/HunyuanWorld-1.0, read at commit `57fa9f3` (2026-04-16); no numbered releases. Checked 2026-12-30.
- **Licence:** Tencent's own community licence, with countries left out, see below · **Runs on:** Linux with NVIDIA cards, from one to eight
- **An agent drives it by:** command lines on that machine
- **Not run here:** there was no graphics card. Commands come from the project's own files, licences and downloads were checked at their source.

## Pick it when

| You have | Take | You get | Machine |
| --- | --- | --- | --- |
| Photos or a short video of a real place | WorldMirror 2.0, inside HY-World-2.0 | A cloud of soft coloured spots (Gaussian splats) and a point cloud | One NVIDIA card; how much memory is not stated |
| One picture or a sentence, and you need surfaces | HunyuanWorld-1.0 | A 360-degree picture, then layers of real mesh: ground, objects, sky | One card; the light mode fits an RTX 4090 |
| One picture, and people should walk far | HY-World-2.0: first its 360-degree step (HY-Pano), then the five steps | A large splat world, or a mesh | Four or more data-centre cards |

- Only for work that never reaches the three excluded regions, or for private experiments.
- Not for a town where houses are separate things that you place, change and enter.

## Licence: what you may do

| Part | Licence | Sell a game made with it | Ship it inside your product |
| --- | --- | --- | --- |
| Tencent's code and models | Tencent's community licence | Only where nobody in the EU, the UK or South Korea can see it | Same limit, with the agreement and a notice file |
| FLUX.1-dev and FLUX.1-Fill (1.0) | Black Forest Labs, non-commercial | Pictures yes, but running the model for a business needs their paid licence | No |
| ZIM, cuts out objects (1.0 and the five steps) | CC BY-NC 4.0 for the code | **No** | No |
| MoGe-2, guesses depth (the five steps) | CC BY-NC-SA 4.0 since 2026-12-11 | **No** | No |
| WorldMirror 2.0's sky mask | MIT | Yes | Yes, keep the notice |

- **"Output or results" are included.** Section 5(c) forbids using, distributing or displaying them outside the allowed
  territory. A public web page is seen in Paris, London and Seoul. Either block those regions or do not use it.
- More than one million users a month across your products: ask Tencent for a licence first.
- The results may not be used to improve any other AI model.
- Anyone offering a service with it must say who runs it and that Tencent has nothing to do with it.
- Whoever shows the result in public must say clearly that a machine made it.
- So the only road without a non-commercial helper is WorldMirror 2.0, and the country limit still applies there.

## What it needs

- **WorldMirror 2.0:** Linux, CUDA toolkit 12.8, Python 3.11, 5 GB for the model. No account. On Ubuntu 26.04 first
  `sudo apt install g++-13` and `export CC=/usr/bin/gcc-13 CXX=g++-13`: CUDA refuses its compiler.
- **HunyuanWorld-1.0:** CUDA 12.4 (no RTX 50 cards), Python 3.10, about 40 GB of models (72 GB when it starts from a sentence), and a Hugging Face account that
  has accepted the form of FLUX.1-Fill-dev and, for sentences, that of FLUX.1-dev too. **The owner accepts them**, not an agent.
- **The five steps:** the model folder is 175 GB, 169 of them for the 360-degree step, WorldStereo another 68 GB, plus a language model with eyes running beside it
  and Meta's SAM 3, which is given out by hand after a form.

## Install

WorldMirror 2.0, the part worth starting with. Take conda from [Miniforge](https://github.com/conda-forge/miniforge); Anaconda's own stops
here until the owner accepts its terms:

```bash
git clone https://github.com/Tencent-Hunyuan/HY-World-2.0 && cd HY-World-2.0
conda create -n hyworld2 python=3.11.15 -y && conda activate hyworld2
pip install torch==2.7.1 torchvision==0.22.1 --index-url https://download.pytorch.org/whl/cu128
grep -v -e zim_anything -e cupy requirements.txt > wm.txt && pip install -r wm.txt onnxruntime
pip install ninja && pip install --no-build-isolation git+https://github.com/nerfstudio-project/gsplat.git
pip install --no-build-isolation --no-cache-dir flash-attn
sed -i 's/None\]\.detach/None].logit(1e-4).detach/' hyworld2/worldrecon/hyworldmirror/utils/save_utils.py
```

- Line 3 is there because the list alone brings a PyTorch that stops on RTX 50 cards.
- Line 4 leaves out ZIM (non-commercial) and CuPy (it would be compiled first); WorldMirror uses neither.
- Without `--no-build-isolation` pip builds the two helpers for another PyTorch and stops. `--no-cache-dir` helps where `/tmp` is a disk of its own.
- The last line changes how the solidity of each spot is written. Without it engines draw invisible spots half solid (tried with the
  project's own writer and Babylon.js's reader, not with the model).

HunyuanWorld-1.0. On 2026-12-30 its package list no longer installs: `av` 14.3.0 is gone from PyPI, and today's MoGe asks for a
newer numpy than the list allows. The `sed` line repairs both (looked up, not run):

```bash
git clone https://github.com/Tencent-Hunyuan/HunyuanWorld-1.0 && cd HunyuanWorld-1.0
sed -i 's/av==14.3.0/av==14.2.0/; s#microsoft/MoGe.git#&@0286b495230a074aadf1c76cc5c679e943e5d1c6#' docker/HunyuanWorld.yaml
conda env create -f docker/HunyuanWorld.yaml && conda activate HunyuanWorld
```

Then Real-ESRGAN, ZIM and `huggingface-cli login` as its README lists them.

## The working loop

**From photos (WorldMirror 2.0):**

1. Take up to 30 overlapping photos while walking around the place, all in the same light. No people, no number plates.
   **Always hold the phone sideways:** one upright photo can end the run without any result. `.JPG` (rename to `.jpg`) and `.HEIC` (save
   as JPEG) are not seen.
2. Run it:

```bash
python -m hyworld2.worldrecon.pipeline --input_path photos --output_path out --no_interactive
```

3. In `out/<name>/<time>/` lie `gaussians.ply` for showing, `points.ply` for the shape and `camera_params.json`. The unit is not stated and
   the axes follow the first photo: turn it upright and scale it by something you know (a door is about 2 m) before you measure.
4. Load `gaussians.ply` in the engine. Babylon.js reads `.ply`, `.splat`, `.spz` and `.sog`.
5. **Give it a floor and walls.** Splats are only looks: a player falls through. Lay plain invisible boxes and a ground under them.

**From one picture (HunyuanWorld-1.0):**

```bash
python3 demo_panogen.py --prompt "" --image_path street.png --output_path street_1 --fp8_gemm --fp8_attention
python3 demo_scenegen.py --image_path street_1/panorama.png --labels_fg1 cars --labels_fg2 trees --classes outdoor --output_path street_1 --fp8_gemm --fp8_attention
```

Check the 360-degree picture `panorama.png` before the second command; its faults end up in the world. The labels name what
should stand free in front. The result is `mesh_layer0.ply` and further layers of up to 14 million triangles, too many for a game. Before the second command
`sed -i 's/_mesh_res: int = .*/_mesh_res: int = 1920,/' hy3dworld/models/world_composer.py` makes a quarter of them, half as sharp.

## Pitfalls

- **The command never returns.** Without `--no_interactive` it waits for the next folder. An agent hangs there for ever.
- **The five steps stop at "Ruicheng/moge-2-vitl-normal".** That address was emptied on 2026-12-11; the model lives at
  `microsoft/moge-2-vitl-normal` now, for non-commercial use only. Four files in `hyworld2/worldgen` carry the old name.
- **HunyuanWorld-1.0 mixes places.** Its second command reuses old files it finds in `--output_path`: take a new folder (`street_2` and so on) for every picture and every try.
- **The light is baked in.** Sun and shadows of the photo stay. A sunset from `three-geospatial-sky` will not change the houses.
- **One standing point.** A world made from one 360-degree picture looks right from its middle and thins out as you walk away.
- **Example commands open a server to the whole network** (`--host 0.0.0.0`). Use `127.0.0.1`.
- Other names in the family: Voyager and WorldPlay make video, WorldMirror 1.1 is the older photo version. "HY World 2.1" is a
  product on Tencent's site, without published code.

## What leaves the computer

- On your own cards: nothing but the downloads. On Tencent's site or in a public demo: your photos, with every face and number plate on them.

## The post against the repository

| The post says | Verdict | Why |
| --- | --- | --- |
| HunyuanWorld and Babylon.js make the open world | Partly | It makes a place to look at; streets, doors, traffic and rules are still your work |
| "verified GitHub repos" | Incomplete | The post names no repository, there are several, and they differ a lot |
| "Everything you need" | Not on the open web | Three regions are excluded, results included |

## Fits with

- Without these limits: `blosm-real-city-import` for real streets, `infinigen-procedural-worlds` for nature.
- Shows the result: `babylonjs-game-engine`. Single objects: `trellis2-image-to-3d`, `triposg-image-to-mesh`.
- Which tool for which step: `open-world-3d-studio`.

## Before saying it is done

1. The owner knows in writing that the EU, the UK and South Korea are excluded, and said how they are kept out.
2. It is written down which helpers were loaded and that none of them is non-commercial, if money is involved.
3. Someone walked through the place in the engine and did not fall through the floor.
4. Agreement and notice file lie beside the files that are passed on.
