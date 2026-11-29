---
name: "ai-clip-studio"
description: "House method for generating video clips with open AI models - ComfyUI workflows, Wan 2.1 and 2.2, HunyuanVideo, LTX-Video and LTX-2.5. Checks the machine first, picks the model, writes the shot prompt, checks the license, and conforms clips into a finished MP4. Use for any text-to-video, image-to-video, b-roll, animate-this-photo or AI video request, even when no model is named."
---

# AI Clip Studio

Source: "16 free GitHub repos" thread by Dumble (@Y0urDumble, X, Nov 28 2026), AI VIDEO group, distilled from the repos' own READMEs and license files. Checked 2026-11-29. Nothing in this skill was generated during that check (no GPU there): commands and memory figures are the repos' own, quoted with their source model. This field changes monthly, so read the repo's README again before a real job.

Sister skills: `code-video-studio` (titles, captions, edit, FFmpeg), `web-3d-studio` (3D). Real footage of a real business comes from `site-media-fetch`, not from here.

## What the four repos are today

| Repo | State | Code license | Model license and limits |
| --- | --- | --- | --- |
| Comfy-Org/ComfyUI (v0.46.0) | Active. The runner: one install loads all the models below as node graphs | GPL-3.0 | Each model keeps its own license. Partner nodes call paid outside models. |
| Wan-Video/Wan2.1 | Last commit March 2026. Successor: Wan-Video/Wan2.2 | Apache-2.0 | Apache-2.0. The README adds that you answer for what you make with it. |
| Tencent-Hunyuan/HunyuanVideo | Original 13B model. Successor: Tencent-Hunyuan/HunyuanVideo-1.5 (Nov 2025) | Tencent Hunyuan Community License | Does not apply in the EU, UK or South Korea, and outputs may not be used there. Products over 100 million monthly users need a separate license. Has an acceptable-use policy. |
| Lightricks/LTX-Video | Marked legacy (v0.9.x only). Current model LTX-2.5 lives in Lightricks/LTX-2 (Aug 2026) | Apache-2.0 | Weights are licensed separately. LTX-2.x Community License: a company with $10M or more annual revenue needs a paid license. |

So "Wan 2.1, HunyuanVideo, LTX-Video" from the thread mean, for new work: Wan 2.2 (or 2.1 for the small model), HunyuanVideo-1.5, LTX-2.5.

Before a commercial job, name the model's license to the person in one line, and for a client in the EU, UK or South Korea do not use a Hunyuan model.

## Check the machine first

Ask or find out what will run the model before promising anything. Figures are GPU memory from each README, on NVIDIA cards.

| Model | Needs | What you get |
| --- | --- | --- |
| Wan 2.1 T2V-1.3B | 8.19 GB | 480p, about 5 s (81 frames at 16 fps). About 4 minutes per clip on an RTX 4090. |
| Wan 2.2 TI2V-5B | 24 GB with offload flags | 720p at 24 fps, text or image to video |
| Wan 2.1 / 2.2 14B models | Wan 2.2 README: 80 GB for its single-GPU 14B commands. Wan 2.1 14B runs on one GPU with `--offload_model True`; its per-card table is an image in the README, so read it for your card | 480p and 720p, text, image, first-and-last-frame, VACE editing, speech-to-video, character animation |
| HunyuanVideo-1.5 (8.3B) | 14 GB minimum with model offloading | 480p or 720p, upscaler to 1080p; a step-distilled 480p image-to-video model runs in 8 or 12 steps |
| HunyuanVideo (original) | 45 GB at 544x960, 60 GB at 720x1280, 80 GB recommended | 129 frames, cinematic look |
| LTX-2.5 (22B distilled) | About 66 GiB of files; `--quantization fp8-cast --offload cpu` when memory is short | Video with synchronized audio, fast for its size |
| LTX-Video legacy (2B / 13B 0.9.x) | No memory figure in the README; has distilled and fp8 variants, and is the only one of the four whose README reports a macOS (MPS) test | Short clips, older quality |

By machine:

- NVIDIA desktop, 8 to 12 GB: Wan 2.1 T2V-1.3B, legacy LTX distilled models.
- NVIDIA 16 to 24 GB: HunyuanVideo-1.5, Wan 2.2 TI2V-5B.
- Rented or cloud GPU, 48 to 80 GB: the 14B Wan models, original HunyuanVideo, LTX-2.5 at full quality.
- Apple Silicon laptop: ComfyUI installs on macOS, and its README claims large models run in as little as 4 GB of video memory through weight streaming, but none of the model repos publish Mac timings. Treat it as drafts of small models, expect minutes per second of video and a hot machine, and send real jobs to Comfy Cloud or a rented GPU. Say this before starting, not after an hour of waiting.
- Phone, or a chat session with no GPU: nothing can be generated there. Deliver the shot list, the prompts and the workflow settings, and say where they will be run.

## Default route: ComfyUI

One install runs every model family here, a workflow is a JSON file that reproduces the result, and it has a local API.

- Install: Comfy Desktop (Windows, macOS) is the easy path. Or `pip install comfy-cli && comfy install`. Or by hand: clone the repo, `pip install -r requirements.txt`, `python main.py`. It serves on `http://127.0.0.1:8188`.
- Start from the maintained workflow templates (comfy.org/workflows) for the chosen model instead of wiring nodes from memory. The template names the exact model files and the folders they go in (`models/diffusion_models`, `models/text_encoders`, `models/vae`, `models/loras`).
- Any image or video made by ComfyUI carries its workflow: drop it on the canvas to get the graph and seed back.
- `--offline` keeps it from calling paid partner nodes or the internet.
- Custom nodes are other people's code running on the machine. Install only the ones the template needs, from known authors. When something breaks, start with `--disable-all-custom-nodes`.
- ComfyUI's own speed advice: current PyTorch (cu130 or newer on NVIDIA), no extra command-line flags, and its native quantized formats rather than GGUF nodes.

Run a saved workflow from code (export it with "Export (API)" first; that format is a map of node ids, not the canvas save):

```python
# comfy_run.py - python comfy_run.py workflow_api.json
import json, sys, time, urllib.request, urllib.parse
HOST = "http://127.0.0.1:8188"
workflow = json.load(open(sys.argv[1]))
req = urllib.request.Request(HOST + "/prompt", data=json.dumps({"prompt": workflow}).encode(), headers={"Content-Type": "application/json"})
prompt_id = json.load(urllib.request.urlopen(req))["prompt_id"]
while True:
    history = json.load(urllib.request.urlopen(f"{HOST}/history/{prompt_id}"))
    if prompt_id in history:
        break
    time.sleep(3)
for node in history[prompt_id]["outputs"].values():
    for items in node.values():
        if not isinstance(items, list):
            continue
        for item in items:
            if isinstance(item, dict) and "filename" in item:
                q = urllib.parse.urlencode({"filename": item["filename"], "subfolder": item.get("subfolder", ""), "type": item.get("type", "output")})
                urllib.request.urlretrieve(f"{HOST}/view?{q}", item["filename"])
                print("saved", item["filename"])
```

To change the prompt or seed per shot, edit the matching node's `inputs` in the loaded JSON before posting. Find the node ids by reading the exported file; they differ per workflow. Upload a start image with `POST /upload/image`.

## Without ComfyUI: the repos' own commands

```bash
# Wan 2.1, small model, 480p text-to-video (torch >= 2.4.0)
python generate.py --task t2v-1.3B --size 832*480 --ckpt_dir ./Wan2.1-T2V-1.3B --offload_model True --t5_cpu --sample_shift 8 --sample_guide_scale 6 --prompt "..."
# Wan 2.1 image-to-video, 720p
python generate.py --task i2v-14B --size 1280*720 --ckpt_dir ./Wan2.1-I2V-14B-720P --image start.jpg --prompt "..."
# Wan 2.1 first and last frame
python generate.py --task flf2v-14B --size 1280*720 --ckpt_dir ./Wan2.1-FLF2V-14B-720P --first_frame a.png --last_frame b.png --prompt "..."
# Wan 2.2, 5B model on a 24 GB card
python generate.py --task ti2v-5B --size 1280*704 --ckpt_dir ./Wan2.2-TI2V-5B --offload_model True --convert_model_dtype --t5_cpu --prompt "..."
# HunyuanVideo (original)
python3 sample_video.py --video-size 720 1280 --video-length 129 --infer-steps 50 --prompt "..." --flow-reverse --use-cpu-offload --save-path ./results
# LTX-Video legacy, image-to-video
python inference.py --prompt "..." --conditioning_media_paths start.jpg --conditioning_start_frames 0 --height 704 --width 1216 --num_frames 121 --seed 42 --pipeline_config configs/ltxv-13b-0.9.8-distilled.yaml
```

LTX-2.5 runs as `uv run python -m ltx_pipelines.distilled` with five model file paths; copy the exact command from the Lightricks/LTX-2 README, since the file names change with each release.

Settings that the READMEs give:

- Wan 2.1 1.3B: guide scale 6, shift 8 to 12. Out of memory: add `--offload_model True --t5_cpu`. The 1.3B model can do 720p but is less stable there; stay at 480p.
- LTX legacy: width and height divisible by 32, frame count of the form 8n+1 (97, 121, 257), best under 720x1280 and under 257 frames, guidance 3 to 3.5, 20 to 30 steps for speed and 40 or more for quality.
- HunyuanVideo: FP8 weights save about 10 GB.

## Writing the shot prompt

One paragraph, under 200 words, literal, in the order a camera operator would describe it:

1. The main action, in one sentence.
2. How things move: speed, direction, gestures.
3. What the subject looks like: materials, colors, clothing.
4. Where it is: background, time of day.
5. The camera: shot size, angle, and one move (slow push-in, orbit left, locked off).
6. Light and color.
7. Anything that changes during the shot.

- One action and one camera move per clip. Models hold about five seconds together; two ideas in one clip produce morphing.
- For image-to-video, describe the motion and the camera, not what is already in the picture.
- Do not ask for readable text, logos, prices or UI. Models garble them. Add them afterwards in code.
- Wan offers prompt extension (`--use_prompt_extend`) that rewrites a short prompt into a detailed one; LTX legacy has `enhance_prompt=True`. Read the rewritten prompt before trusting it.

## The production loop

1. Shot list first: each shot gets a purpose, subject, action, camera, length (3 to 6 s) and aspect ratio. Get a yes on the list before spending GPU time.
2. Start frames: for each shot pick or make a still, then use image-to-video. It gives far more control and consistency than text-to-video. Use text-to-video for abstract backgrounds and mood shots.
3. Draft small: low resolution, few steps, fixed seed. Change one thing per try. Move to final settings only for the take that works.
4. Log every take in `shots.json`: model and version, seed, steps, guidance, size, frame count, prompt, start image. Without the seed a good take cannot be remade.
5. Review each clip on a contact sheet before using it: hands, faces, flicker, objects that melt or multiply, anything that looks like text.
6. Conform: bring every clip to the edit's frame rate and size, then join.

```bash
ffmpeg -i clip.mp4 -vf "fps=30,scale=1920:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1920:1080" -c:v libx264 -crf 18 -pix_fmt yuv420p -an clip_1080p30.mp4
ffmpeg -i clip_1080p30.mp4 -vf "fps=2,scale=320:-1,tile=5x2" -frames:v 1 sheet.jpg
```

   Wan clips are 16 fps; `fps=30` repeats frames. For smoother motion use a frame-interpolation node in ComfyUI before conforming.
7. Titles, logo, captions, music and voice go on in `code-video-studio`. Of these models only LTX-2.x makes sound; the rest are silent.

## House rules

- Generated footage never stands in for a real thing. A restaurant's food, storefront, staff or a client's product are shown with their own photos and video (`site-media-fetch`, or a CLIENT-UPLOAD slot). AI clips are for backgrounds, mood, transitions and clearly illustrative shots.
- No real person's face or voice without that person's say-so.
- One client's start frames, style and footage are never reused for another client.
- In the delivery note, list which shots are AI-generated and with which model, so the person can disclose it where a platform or client asks.
- Do not report a clip as generated until the file exists and `ffprobe` shows the expected size, frame rate and length.