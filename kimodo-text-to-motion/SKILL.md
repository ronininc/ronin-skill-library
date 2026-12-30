---
name: kimodo-text-to-motion
description: >-
  Turns a sentence such as "A person dances happily" into the movement of a human skeleton, up to 10 seconds per
  sentence, from NVIDIA's research group. Code Apache-2.0, main models free for commercial use, and what comes out is
  yours. It gives a movement, not a figure: the last step puts it onto a character. Needs a graphics card, plus a free
  account and Meta's permission for the language model that reads the sentence. Use WHENEVER someone says "type dance
  and my character dances", "text to animation", "AI motion capture", "make him limp like a zombie", "free alternative
  to motion capture". Pairs with mesh2motion-rig-and-animate (its script puts the result onto a character, and it has
  342 ready movements, so look there first) and mpfb2-human-generator. Not for animals, faces or fingers.
---

# Kimodo: write a sentence, get a movement

Ready-made libraries have a walk and a dance. They rarely have "an old man looks around, then sits down slowly".
Kimodo makes such a movement from the sentence. It learned from 700 hours of recorded actors.

- **Source:** https://github.com/nv-tlabs/kimodo, read at commit `e1c219c` (2026-10-15), one commit after tag v1.2. Checked 2026-12-30.
- **Licence:** code Apache-2.0, main models NVIDIA Open Model License · **Runs on:** Linux with an NVIDIA card; Windows best through Docker, with an RTX 50 card through WSL (the Docker image is older than those cards)
- **An agent drives it by:** the command line (`kimodo_gen`) or Python
- **Not run here:** the model needs Meta's permission, which only a person can ask for, and its own converter needs PyTorch, which could not be downloaded here. **What was tried:** four sample movements from the repository were put onto five figures, three of them made with MPFB2. A second engine (Babylon.js, without a screen) found every arm and leg pointing as in the sample, to a hundredth of a degree. No picture was rendered.

## Pick it when

- No ready movement fits, or many variations of one action are needed.
- The action is everyday life: walking, gestures, handling things, dancing, game fighting, moods (tired, angry, drunk, old).
- Hands or feet must be at a given place at a given moment, or the way along the floor is fixed.
- Take `mesh2motion-rig-and-animate` for animals, loops such as "walk", and when there is no graphics card.

## Licence: what you may do

| Part | Licence | Sell a game made with it | Ship it inside your product |
| --- | --- | --- | --- |
| Code | Apache-2.0 | Yes | Yes, with licence and notices |
| Models `Kimodo-SOMA-…` (people) and `Kimodo-G1-…` (robot) | NVIDIA Open Model License | Yes. NVIDIA claims no rights in what comes out | Yes, with that licence. It ends for whoever sues over the model |
| Model `Kimodo-SMPLX-RP-v1` | NVIDIA research licence | No, leave it | No |
| Text reader, Llama 3 8B from Meta | Llama 3 Community License | Yes; above 700 million users a month ask Meta | Yes, with a copy of that licence, a "Notice" text file with the sentence from its section 1.b, and "Built with Meta Llama 3" clearly shown on the website, in the product or in its documentation |

The last row matters when the generator itself is part of your app or service. A game that only holds finished movements
contains no language model. Meta's terms also forbid using its results to improve another language model.

## What it needs

- A graphics card with about 17 GB of memory, or under 3 GB when the text reader works on the processor. Then its 16 GB must fit
  into the computer's ordinary memory: plan for 32 GB.
- CMake and a C++ compiler (Ubuntu: `sudo apt install cmake build-essential`), because the install builds one small part itself.
- conda from [Miniforge](https://github.com/conda-forge/miniforge) (a fresh Miniconda or Anaconda first wants its own terms accepted, which only the owner may do).
- Python 3.10, as in its own instructions, and PyTorch 2.4 or newer (its page says 2.0, but the text reader's package refuses
  anything older than 2.4). Download: 1.1 GB for the movement model, about 16 GB for the text reader.
- A Hugging Face account that Meta has let in to `meta-llama/Meta-Llama-3-8B-Instruct`. **The person asks for this and
  accepts the terms, not the agent.** Until the yes comes, nothing can be generated.

## Install

```bash
conda create -n kimodo python=3.10 -y
conda activate kimodo
pip install torch --index-url https://download.pytorch.org/whl/cu128
pip install git+https://github.com/nv-tlabs/kimodo.git
hf auth login
```

The address with `cu128` fits RTX 20 to RTX 50 cards; a GTX 10 card needs `cu126` in its place. The newest PyTorch no longer takes
Python 3.10. `hf auth login` is for the person, who enters the access key.

Add the page with a timeline: `pip install "kimodo[all] @ git+https://github.com/nv-tlabs/kimodo.git"`.

## The working loop

1. **Try the last step first.** Samples lie in the repository and need no model, no account and no graphics card:

```bash
git clone --depth 1 --filter=blob:none --sparse https://github.com/nv-tlabs/kimodo
git -C kimodo sparse-checkout set kimodo/assets/demo/examples/kimodo-soma-rp
E=kimodo/kimodo/assets/demo/examples/kimodo-soma-rp
node move-character.mjs my_person.glb zombie.glb $E/08_stylized_text/motion.npz
```

   `move-character.mjs` lies in `scripts/` of the skill `mesh2motion-rig-and-animate`. Copy it here and run the `npm install` line
   at its top first. The person needs the bone names `pelvis`,
   `spine_01`, `upperarm_l`, `thigh_l` and so on; people from `mpfb2-human-generator` (rig "game_engine") have them.

2. **Generate.** Several tries at once, because the first is seldom the best. On a small graphics card run
   `export TEXT_ENCODER_DEVICE=cpu` before it:

```bash
kimodo_gen "A tired old person walks slowly forward and looks around." --duration 6 --num_samples 4 --seed 7 --output looks
kimodo_gen "A person walks forward. A person walking forward slows down and waves." --duration "4.0 5.0" --output waves
```

   Four samples land in the folder `looks/` as `looks_00.npz` and so on, one sample as `waves.npz`. Many sentences in a
   row: start `GRADIO_SERVER_NAME=127.0.0.1 kimodo_textencoder` in a second window (`conda activate kimodo` first; on a small card write `TEXT_ENCODER_DEVICE=cpu` in front there too), so the text reader stays loaded.

3. **Choose.** `SERVER_NAME=127.0.0.1 kimodo_demo` opens a page at http://127.0.0.1:7860 with a timeline, where a person watches, sets key poses and draws a path.
   Without the words in front, this page and the text reader are open to the whole network.
4. **Put it onto the character** with the command from step 1. For Blender add `--bvh --bvh_standard_tpose` and import the BVH with scale 0.01 and "Update Scene FPS" on: it is written in centimetres and at 30 frames a second, a new Blender scene has 24.

## How to write the sentence

- Begin with "A person …" or "An old person …", "A drunk person …". Every sentence stands alone: "Then he stops" fails.
- One action, two at most. "A person walks." is too little, a list of every limb is too much.
- Only what it learned. The makers' own example of a bad request is a baseball swing.

## Pitfalls

- **Ten seconds** is the limit per sentence. A second sentence starts with a change-over that eats into its time.
- **Not a loop.** The figure travels through the room and does not end as it began. Use it for single acts, and a ready-made walk for walking.
- **Fingers rest.** The model moves the body only. Grips and pointing are added by hand.
- **Sliding feet.** The clean-up step is on by default; leave it on. In the eight samples for people, measured here from frame to frame, the toes move along the floor while they count as standing: 2 to 9 cm a second on average, for single frames up to 42, with key poses or a fixed path up to 87.
- **Too many rules.** Stay below 20 key poses per kind, and do not contradict the sentence.
- **Two joint counts.** Files from the command line hold 77 joints, the samples 30. The script reads both.
- **Old recipes.** Before 2026-03-19 the output had another skeleton.

## What leaves the computer

Generating runs on your own machine. The first start downloads the models from Hugging Face with your access key. No
sentence is sent to NVIDIA in the source read here.

## The post against the repository

| The post says | Verdict | Why |
| --- | --- | --- |
| "type "dance" and your character dances" | Half true | One word is too little. A sentence gives a moving skeleton; the character dances after the last step above, which the post leaves out |
| Free | Yes, with a gate | No price, but an account, Meta's permission and a graphics card |

## Fits with

- Before: `mpfb2-human-generator`, `humanoit-character-editor` (people).
- After: `mesh2motion-rig-and-animate` (script and ready movements), `babylonjs-game-engine` (play it), `ai-recycling-crowd-lod` (many people).
- A movement from a video instead of a sentence: `actionmesh-video-to-4d`, research use only.

## Before saying it is done

1. The movement was watched on the real character, from two sides, not only as a skeleton.
2. The feet stand on the floor and hands do not go through the body.
3. Sentence, seed, model name and version are written down, so that the movement can be made again.
4. The SMPL-X model was not used for anything that is sold.
