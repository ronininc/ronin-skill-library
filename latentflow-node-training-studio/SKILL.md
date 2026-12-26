# LatentFlow — Node-Based Training Studio: Pipelines as Wirable Graphs, Driven by an Agent over MCP

Distilled from Broski Talk Podcast reel Dh8GTOwBmVq (2026-12-24), a 26-second clip of host Mark Santos presenting **LatentFlow** (Alisson Anjos, GitHub `alisson-anjos/LatentFlow`): a free, MIT-licensed, node-based studio for training AI models by wiring boxes together instead of writing training code. The reel's claims hold up unusually well against the repo — nearly every one is verified — and the artifact itself is one of the rare intake finds that is **permissive-licensed and locally runnable**. Its wall is not license or egress but **seat**: it is NVIDIA/CUDA-only, with no Apple Silicon path, and it is a three-week-old, single-developer, early-preview project whose release cadence is near-daily. Absorb the pattern — training pipelines as versioned graph files an agent can assemble, validate and launch over MCP — and treat the artifact as a pinned-version candidate for an NVIDIA seat, never a Studio tool and never a cloud pod for Robbie's material.

## What it actually is (from the repo, not the reel)

- **A single-port web app:** FastAPI + ReactFlow + SQLite on `:8000`. You build a training pipeline as a typed-port node graph on a canvas; workflows save and export as `.json`. 139 nodes at vetting (dataset loaders, captioning, trainers, optimizers, loss mixers, control-flow nodes, a from-scratch Model Architect) and a built-in template library.
- **A pure-PyTorch training engine:** the repo's stated architecture is its own training code across all diffusion architectures — **no diffusers or peft wrappers** — so every model implementation stays readable and editable. (Vendor-documented; not code-audited in this intake.) Adapters: LoRA / DoRA, LyCORIS (LoHa, LoKr, GLoRA, OFT), Flow-GRPO reinforcement learning with a VLM reward judge, custom losses, and from-scratch architecture building. Language workflows (corpus splitting, BPE training, text PPO) arrived as templates 49–51 in v1.0.52 — recent additions, not the core.
- **The domain is diffusion, image and video:** FLUX.2 Klein (4B/9B), Qwen-Image-2.1, MOSS-Image, MiniMax-H3 (image & video), LTX-2.5 (22B video+audio), Z-Image / Z-Image-Turbo, Ideogram 4 / 4.6 dev. "Train your own AI models" in the reel means, in substance, train LoRAs and adapters for these families — character/style LoRAs are the center of gravity.
- **Multi-GPU, natively:** two single-process pure-PyTorch modes on the Trainer Engine node — `pytorch_block_parallel` (split transformer blocks across GPUs, for big DiTs) and `pytorch_data_parallel` (native DDP) — with a published verification matrix measured on 2× NVIDIA A40. Low-VRAM engineering is real: FLUX.2 Klein 4B templates for 12, 8 and 6 GB cards, plus DynamicVRAM async block-swapping.
- **An MCP server:** an agent (Claude Code, Cursor, Codex per the docs) connects to the running instance — local at `127.0.0.1:8000`, or a cloud pod with password protection — and can inspect, build, validate and push workflows to the canvas and start training runs. This is the feature that makes the tool harness-shaped rather than just a GUI.
- **An in-app assistant:** a chat that builds and explains workflows, finds data, reads errors and can research papers; **the user approves what it changes**. Backends are configurable: OpenAI / Claude APIs, or local Ollama / LM Studio / on-box Qwen models.
- **Project state:** repo created 2026-12-03; 173 commits, 36 stars, 5 forks at vetting; releases v1.0.49 → v1.0.55 landed across Dec 22–24 alone. The README's own headline calls it an **early preview**. The churn is the rough edge the podcast mentions.

## Claim grades (reel vs record)

| Reel claim | Grade |
|---|---|
| "A free, open-source tool for training your own AI models" | **Verified** — public repo, **MIT license**, no paid tier anywhere in the repo or docs. |
| "By wiring boxes together instead of writing training code" | **Verified** — ReactFlow node canvas with typed ports and tensor-contract validation; pipelines are graphs you rewire and export as JSON. |
| "Train your own AI models" (as a general claim) | **Partly true as stated** — true and deep for diffusion image/video models (LoRA/DoRA/LyCORIS/GRPO, from-scratch Model Architect); LLM training is a late, thin addition (BPE + text PPO templates in v1.0.52). The reel's generality outruns the tool's center of gravity. |
| "There are 42 starter templates" | **Verified at launch, already stale** — 42 was the launch-post figure (and v1.0.49 coverage repeats it); the README now says **47 built-in workflow templates** and release notes reference templates up to 53. The vendor's own counts disagree across surfaces and move weekly — quote no count as settled. |
| "It even has an MCP server — use it with Claude Code and Codex to build and start training your own models" | **Verified** — README section "MCP Server — Control LatentFlow from AI Agents" plus a dedicated MCP doc; agents inspect, build, validate, push workflows and kick off runs against a local or password-protected pod instance. |
| "It's an early preview with rough edges" | **Verified** — the README headline says "early preview" verbatim; three weeks old, one developer, near-daily releases. |
| "Built for people who want control, not a beginner tool" | **Verified as the vendor's own positioning** — and the substance backs it: a no-wrapper pure-PyTorch engine exists precisely so the training code stays readable and editable rather than hidden behind diffusers/peft abstractions. |
| "You can run it locally or in the cloud" | **Verified** — local installs (Windows, Linux/WSL2, Docker) and official 1-click RunPod and Vast.ai templates. The two routes have opposite egress postures — see the map below. |
| "There's even a built-in system that helps you out" | **Verified** — the in-app assistant chat (builds/explains workflows, reads errors, user approves changes), with local-model backends available. |
| Pure-PyTorch, no diffusers/peft (from the launch post shown on screen) | **Verified as the repo's documented architecture** — stated in the README and repo description; not independently code-audited in this intake. |
| Telemetry & Loss Curve Explorer (shown in the UI screenshots) | **Verified as a feature class** — per-node history and `node_metrics.jsonl`, live Engine Console; the panel appears in the reel's own screenshots. |

## License verdict

- **The tool: MIT — clean.** Code is free for commercial use, payload shipping and customer seats. This is the adoptable-artifact case, on license.
- **The tool ships no weights.** The base models it trains are separate artifacts with separate terms: several are **gated Hugging Face repositories** (FLUX.2 9B, DINOv3, LTX-2.5, Ideogram 4.6 dev) that require an HF token and accepting the upstream license. **A LoRA trained in an MIT tool is not an MIT LoRA** — the base model's license governs the output artifact. Vet each base model before any trained adapter ships.
- **Dependencies are ordinary open-source stack** (PyTorch, FastAPI, ReactFlow) — no wrapper-layer license surprises of the kind the no-diffusers/peft design is avoiding.

## Egress map

- **Local install, local assistant backend:** datasets, workflows, captions and training all stay on the machine. The app binds `127.0.0.1:8000` locally. This is the only route consistent with Ronin doctrine for Robbie's material.
- **Auth warning (from the README itself):** authentication is a setting, not a default posture — before binding to `0.0.0.0` you must set `LATENTFLOW_AUTH_ENABLED=true` and a password. An unauthenticated LAN-exposed instance lets anyone on the network drive training and browse datasets. Never expose it unauthenticated.
- **MCP route:** the controlling agent sees workflow graphs, node parameters and canvas state — with a cloud agent (Claude Code / Codex) that content transits the agent's provider. Dataset files stay on the box unless the agent pulls them, but treat everything the agent can inspect as sent. A local-brain MCP host keeps this leg on-box.
- **In-app assistant:** with OpenAI/Claude configured, prompts, workflow contents and error text go to that provider (the vendor's own testing was "with OpenAI + local"). Ollama / LM Studio / local Qwen backends keep the leg local — the sovereign configuration.
- **Cloud pods (RunPod / Vast.ai 1-click):** the full training dataset uploads to a third-party GPU cloud. That is total egress of the training set. The README discloses the RunPod template link is a referral link supporting the developer. **Refused for Robbie's datasets and likeness material** — his footage and photos are motion-reference only and never become a third party's hosted training set.
- **Downloads:** base weights pull from Hugging Face (a download, not an upload); gated repos need `HF_TOKEN`. The built-in captioner/curator can be a local Qwen3-VL or an API — choose local. The GRPO reward judge likewise: local VLM or OpenAI — choose local.

## Hardware / seat constraints

- **NVIDIA GPU + CUDA 12.8 driver is the documented seat.** Prerequisites: Python 3.12, Node.js 22 (Windows PowerShell or Linux/WSL2), or the prebuilt CUDA 12.8 Docker image. FFmpeg/ffprobe on PATH for video workflows.
- **No macOS / Apple Silicon install path.** MPS appears only as a field in the hardware-diagnostics API (`mps_available`) — there is no documented way to seat this on the Studio Ultra. It belongs on an NVIDIA box or nowhere; do not plan a Studio trial.
- **Small-GPU routes exist:** FLUX.2 Klein 4B templates for 6/8/12 GB cards and DynamicVRAM block-swapping; multi-GPU verified on 2× A40 (46 GB). The trainer refuses silent CPU fallback when an NVIDIA GPU is present — failures surface instead of degrading quietly, which is the honest posture.
- **Version discipline:** with releases landing near-daily, pin exactly one release and its hash; never chase HEAD. Early-preview churn means today's template count, node list and even model matrix are next week's old news.

## What Ronin already has vs the gap

- **HAVE — file-shaped harness doctrine:** Kingmaker's method files, skills and briefs are already "pipelines as versioned files." LatentFlow's graph-as-JSON is the same idea applied to training runs — a workflow file a harness can diff, version and re-run.
- **HAVE — agent lanes that would drive it:** the MCP control surface matches how Kingmaker is supposed to acquire capability (use their tools through a governed surface) far better than a human clicking a canvas does.
- **HAVE — LoRA consumers:** the character/video lanes (caricature scenes, fight reanimation, Blender lanes) consume exactly the artifact class this tool produces — character and style adapters for image/video diffusion models.
- **GAP (real, specific):** no Ronin method file covers **training-pipeline construction as a rewirable graph with a template library and agent control** — training setups are hand-scripted per job, so each new LoRA starts from a blank script (the exact pain the builder says he built this to kill). The template-library-as-starter-method-files pattern and the telemetry/loss-curve oversight pattern are also unfiled.
- **NOT A GAP:** a Studio seat (impossible — CUDA-only), LLM fine-tuning depth (its language templates are new and thin), and any hosted training route (refused on egress regardless of tooling).

## Sovereign recipe

1. **Absorb the pattern as the training method file.** Training pipelines are graphs, exported as JSON, versioned like method files; a template library is the starter set; an agent assembles and validates the graph over a governed control surface (MCP), a human approves, the run starts, telemetry and loss curves are the oversight record. That contract — not the canvas — is the capability.
2. **The artifact is admissible, seat-walled.** MIT + a genuine local route means LatentFlow itself may be trialed — on an **NVIDIA seat only**, at **one pinned release**, bound to localhost, auth enabled before any wider exposure, local assistant/captioner/judge backends selected. It cannot run on the Studio; do not promise it there.
3. **Vet outputs, not just the tool.** Every base model gets its own license read before a trained adapter is used anywhere near a deliverable; gated-repo terms (FLUX.2, Ideogram, LTX, DINOv3) travel with the LoRA.
4. **Refuse:** the RunPod/Vast 1-click route for Robbie's datasets, photos or footage (third-party cloud holding his training set — the referral link in the template is disclosed and still refused); cloud assistant backends for workflow content when a local backend exists; quoting the template count (42/47/53) as a settled fact; chasing release HEAD on a three-week-old preview.

## Available connectors

- [Instagram](/opt/hatch/connectors/instagram/CONNECTOR.md) for reading the source reel and checking the returned permalink against the requested shortcode.
- GitHub (`alisson-anjos/LatentFlow` — README, LICENSE, releases, MCP docs) as the primary source for features, license and seat requirements; the Broski Talk podcast's full episode is context only, never a source.

## Alternatives for better results

- Rest any adoption decision on a pinned-release local trial on an NVIDIA seat with one real template run end to end — never on the launch-post numbers, which were stale within days.
- For Apple Silicon seats, the honest options remain the existing local lanes; a CUDA-only training studio does not become a Studio tool by enthusiasm.
