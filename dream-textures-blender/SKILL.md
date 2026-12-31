---
name: dream-textures-blender
description: >-
  Dream Textures puts Stable Diffusion inside Blender: type words and get a picture that tiles without a seam, or lay a
  picture over a whole scene from the direction you are looking. Free (GPL-3.0), runs on your own graphics card. It is an
  older add-on: the last release is from August 2024, it does not fit Blender 5.1 or newer, and the model addresses in its
  own guide are dead. This skill gives the addresses, versions and settings that still fit together. Use WHENEVER someone
  says "Dream Textures", "Stable Diffusion in Blender", "texture from a text prompt", "make my scene look like clay or
  anime", "project a texture onto a model", or gets "Invalid username or password" for stable-diffusion-2-depth. For
  metal, stone and rust with real depth take material-maker-textures, for a model coloured from all sides
  trellis2-image-to-3d.
---

# Dream Textures: words become a surface, inside Blender

Two jobs are worth it: a small picture that repeats without a seam, and a quick new look for a scene seen from one side.
Everything it makes is colour only. It was good early on and has hardly moved since, so check the versions before you start.

- **Source:** https://github.com/carson-katri/dream-textures, read at commit `5895fcb` (2026-09-17), version 0.4.1 (2024-08-25). Checked 2026-12-30.
- **Licence:** GPL-3.0-or-later; the models have their own, see below · **Runs on:** Windows with an NVIDIA or DirectX 12 card, Mac with Apple chip, Linux from source; **Blender 3.1 to 5.0**
- **An agent drives it by:** Blender's Python in an open Blender, for example through `blender-mcp-agent-control`
- **Tried here:** the add-on's own code in Blender 5.3.1, without a graphics card and without its big packages. It switches
  on, recognises all four models named below by their description files, and accepts the settings of step 3. **No model was
  loaded and no picture made.**

## Pick it when

- You want many quick ideas for a surface or a style, and colour alone is enough.
- A background or a film shot is seen from one side only.
- Not for a surface from words with a current model: the block *Text to Image* in `armorpaint-model-painting` does that, with a
  model under Apache-2.0. Not for a car or a character seen from everywhere: paint it there, or take `trellis2-image-to-3d`.
- Not when you are on Blender 5.1 or newer and do not want a second Blender next to it.

## Licence: what you may do

| Part | Licence | Sell a game made with it | Ship it inside your product |
| --- | --- | --- | --- |
| The add-on | GPL-3.0-or-later | Yes, pictures are not covered by it | Only under the GPL |
| Stable Diffusion 2 and the 4x upscaler | CreativeML Open RAIL++-M | Yes, except for the uses it forbids | Yes, pass those limits on |
| Picture readers inside the helper package `controlnet-aux`: every processor with "OpenPose", "PidiNet", "Pidsafe" or "LeRes" in its name | Research or non-commercial use only (Carnegie Mellon, PidiNet's author, Adobe) | **No**, leave these processors alone | No |
| Any other model you load | its own | Read it first | Read it first |

- The model's maker claims no rights in the pictures; you answer for what is in them.
- Shops ask about AI-made content: `steam-ai-disclosure-provenance`.

## What it needs

- More than 4 GB of memory on the graphics card, says the project. About 3 GB of disk for each model. The
  add-on itself unpacks to 1.1 GB on a Mac and 2.5 GB in the DirectX version; with NVIDIA it is more.
- The Python inside Blender decides: 3.10 up to Blender 4.0, 3.11 from 4.1 to 5.0, 3.13 from 5.1. The add-on needs PyTorch
  2.3.1, and that does not exist for 3.13.
- NVIDIA cards of the RTX 50 series do not work with the NVIDIA package: they need PyTorch 2.7 or newer. On Windows the
  DirectX package may run on them (not tried); otherwise take `armorpaint-model-painting`.

## Install

Take the ready-made package from the release 0.4.1; `-4-1` in the name means Blender 4.1 and newer:

| Computer | File at `…/releases/download/0.4.1/` |
| --- | --- |
| Windows, NVIDIA | `dream_textures-windows-cuda-4-1.7z` (1.8 GB; unpack once, then install the zip inside) |
| Windows, other card | `dream_textures-windows-directml-4-1.zip` |
| Mac, Apple chip | `dream_textures-macos-arm-4-1.zip` |

Blender: Edit → Preferences → Add-ons → Install from Disk. There is no package for **Linux**. There you clone it into your
own add-on folder (a folder `addons` beside the program is not read) and install the packages yourself. The project's own
list no longer works, because the newest `huggingface_hub` has lost a function it needs. These are the versions from the
ready-made package:

```bash
mkdir -p ~/.config/blender/5.0/scripts/addons && cd ~/.config/blender/5.0/scripts/addons
git clone https://github.com/carson-katri/dream-textures.git dream_textures && cd dream_textures
printf '%s\n' torch==2.3.1 diffusers==0.27.2 huggingface_hub==0.24.6 transformers==4.44.2 numpy==1.26.4 \
  controlnet-aux==0.0.7 opencolorio==2.3.2 invisible-watermark accelerate pytorch-lightning tensorboard omegaconf scipy matplotlib > pins.txt
<blender folder>/5.0/python/bin/python3.11 -m pip install -r pins.txt --target .python_dependencies
```

That these fit together was looked up for Linux and Python 3.11; the full set was not installed here. For an AMD card run
this before the `pip` line: `echo "--extra-index-url https://download.pytorch.org/whl/rocm6.0" >> pins.txt`. The project's own
AMD list names rocm6.1, for which PyTorch lists no 2.3.1. Not tried.

If macOS blocks parts of the add-on, run this once in Terminal, with your Blender version in the path:

```bash
xattr -r -d com.apple.quarantine ~/Library/Application\ Support/Blender/5.0/scripts/addons/dream_textures/.python_dependencies
```

## The working loop

1. **Load the models.** Preferences → Dream Textures → search. The names in the project's guide (`stabilityai/stable-diffusion-2-…`)
   are gone. A mirror that has nothing to do with the maker keeps them, open to everyone:

| For | Name to search | Half precision |
| --- | --- | --- |
| Pictures from words | `sd2-community/stable-diffusion-2-1-base` | 2.6 GB |
| Covering a scene | `sd2-community/stable-diffusion-2-depth` | 2.8 GB |
| Repairing and extending a picture | `sd2-community/stable-diffusion-2-inpainting` | 2.6 GB |
| Four times larger | `stabilityai/stable-diffusion-x4-upscaler`, still there | 1.7 GB |

2. **Say what light you want.** Shadows in the picture stay on the object for ever. Write "flat even light, no shadows".
3. **A surface without a seam**, by hand in the image editor (press N, tab "Dream") or by script:

```python
import bpy
p = bpy.context.scene.dream_textures_prompt
p.model = "sd2-community/stable-diffusion-2-1-base"
p.prompt_structure, p.prompt_structure_token_subject = "texture", "rusty steel plate, flat even light"   # adds the word "texture"
p.seamless_axes, p.random_seed, p.seed = "xy", False, "7"
p.use_size, p.width, p.height = True, 512, 512
bpy.ops.shade.dream_texture()        # comes back at once; the picture follows
```

   The result is an image inside Blender named after the words and the seed, here `rusty steel plate, flat even light (7)`.
   **Save it to a file**, otherwise it is gone with the session.
4. **Cover a scene:** select the objects, go to edit mode, select the faces, look at them from the direction that counts,
   then sidebar → "Dream" → depth model → words → *Project Dream Texture*. Give large flat faces more divisions first.
   This needs the real window; a script without one cannot do it.
5. **Add what is missing.** You get colour. Roughness, metal and relief come from `material-maker-textures`, where the
   picture can go in through the block `image`.

## Pitfalls

- **"Invalid username or password"** while loading a model: the address no longer exists. No account helps; use the table.
- **"Bake" gives a black picture** in 0.4.1. Repaired in the repository afterwards: replace `operators/project.py` in the
  installed add-on with the file from there.
- **DreamStudio, the paid cloud way,** is still in the readme. The code for it is gone, only the field for the key is left.
- **The back stays empty or smeared.** The picture comes from one direction like from a projector.
- **Larger than 512 pixels** and the motif starts to repeat. Make 512 and enlarge it afterwards.
- **No filter against indecent pictures:** the code switches it off. Look at every picture before others see it.

## What leaves the computer

- At start it asks GitHub for the newest version. Searching and loading models goes to Hugging Face. Words and pictures stay here.

## The post against the repository

| The post says | Verdict | Why |
| --- | --- | --- |
| "type a style and your 3D scene wears it" | True from one side | The picture is laid on from where you look, colour only |
| Part of a current studio | Not true any more | Last release August 2024, not for Blender 5.1 and newer, models from 2022 |

## Fits with

- Before: `blosm-real-city-import`, `triposg-image-to-mesh` (needs a UV map for baking). Steering it: `blender-mcp-agent-control`.
- Instead: `material-maker-textures`, `trellis2-image-to-3d`, `armorpaint-model-painting`.
- Which tool for which step: `open-world-3d-studio`.

## Before saying it is done

1. Four tiles side by side show no seam.
2. The scene was turned: it is known from which directions it looks wrong.
3. Every picture is saved as a file, with words, seed and model name.
4. Roughness and relief were added, or somebody decided that colour is enough.
