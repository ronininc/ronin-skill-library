# TinyASR — Tiny Per-Language On-Device Speech Recognition

Distilled from @asharasjad reel DhWMs1zyP_Z (2026-12-24), a 57-second "OPEN MODEL ALERT" presenting Telegram's **TinyASR**: a set of INT4-quantized speech-recognition models so small (~30–38 MiB per downloadable pack) that a phone transcribes locally with nothing sent to a server. The artifact is real and the reel is unusually honest — its own caption concedes "speed and accuracy figures come from its makers," and its two headline numbers trace exactly to the makers' published card. The catch the reel never mentions is the license: **the code and the model weights are both GPL-3.0**, which under Ronin's permissive-only doctrine makes TinyASR a pattern to absorb and an artifact to refuse for anything that ships. Companion to `transcribe-recordings` (the chunked transcription workflow) and the Solomon voice provision (whisper.cpp). Use when a Kingmaker voice front-end, a Launcher seat, or a customer device needs dictation-grade ASR at phone scale — and reach for a permissive engine to build it.

## What it actually is (from the primary sources, not the reel)

- **The artifact:** `tinyasr` — a zero-dependency, multi-threaded **Rust library** (C API in `include/tinyasr.h`, plus WebAssembly) and a collection of quantized **INT4 Zipformer/Zapformer** transducer models, published by Telegram: models on Hugging Face as `TelegramMessenger/TinyASR`, code at `github.com/dkaraush/tinyasr` (repo created 2026-11-09; 551 stars at vetting). Telegram Android is the makers' named integration reference (live dictation, captioning, language ID).
- **The packaging is the idea:** instead of one giant multilingual model, ASR ships as **38 downloadable packs (`.tzf.gz`)**, each ~30–38 MiB gzipped (~40–46 MB loaded in RAM, weights kept INT4-quantized in memory), grouped by language family — one 31.9 MiB pack covers English/Russian/Ukrainian, another covers en-es-it-pt, and so on — spanning **75 languages and script variants** (74 language codes on the model card, plus Serbian Latin/Cyrillic, three Uzbek scripts, three Japanese scripts). A device downloads only the pack(s) it needs.
- **The full voice front-end in one library:** streaming recognition with live partials for the open sentence, plus a higher-accuracy full-context **second pass** (beam=4) over finished recordings; punctuation, capitalization and word timestamps built in; paragraph splitting for long text via a 700 KB `tinypar`; built-in **Silero VAD** (MIT); **end-of-turn detection**; and `tinylid`, a ~4 MiB spoken-language identifier (78 languages, 4-bit Whisper-tiny encoder) that only listens to segments the VAD marks as speech. SIMD kernels for ARM (i8mm/dotprod/NEON), x86_64 (AVX-512 VNNI down to AVX) and WASM.
- **The makers' numbers, as published:** ~39× realtime on a Samsung Galaxy Z Fold7 per the HF card (the GitHub README now says ~48× — the figure moved after the reel), ~120–155× on Apple Silicon M5 Pro, ~60–90× in Chrome — all in second-pass mode, all maker-measured, none independently reproduced at vetting time. English accuracy: **FLEURS WER 7.8%** but **Common Voice 17 WER 13.5%**, and Apple Speech beats TinyASR on English in both benchmarks (7.4 / 11.7). Accuracy is strongly language-dependent: Russian FLEURS 5.1 and Arabic 5.0 are excellent; Telugu 21.2, Tamil 25.0, Kurdish (Kurmanji) 34.8 are not dictation-grade.
- **Provenance:** models trained primarily on **YODAS v3** (CC BY 3.0 — a corpus of Creative Commons-licensed YouTube audio; per-source attribution rides along). Float32 checkpoints and full training/fine-tuning recipes are published alongside the INT4 packs.

## Claim grades (reel vs record)

| Reel claim | Grade |
|---|---|
| Telegram has published free TinyASR models on its Hugging Face page | **Verified** — `TelegramMessenger/TinyASR` on HF (card license gpl-3.0, last modified 2026-12-23) and `dkaraush/tinyasr` on GitHub. "Free" needs the license footnote below — $0 yes, obligation-free no. |
| Covers over 75 languages | **Verified as stated** — the makers' own count is "75 languages and script variants": 74 language codes on the card plus script variants (Serbian ×2, Uzbek ×3, Japanese ×3), shipped as 38 packs. |
| Each language file is about 30–38 MB / under 40 MB | **Verified, with a packaging nuance** — the makers' benchmark table lists the INT4 runtime packs at 28.7–37.9 MiB gzipped. It is per *pack*, not strictly per language: related languages share one pack (en/ru/uk = one 31.9 MiB download). Loaded RAM is ~40–46 MB. The float32 checkpoints are much larger but are training artifacts, not the runtime download. |
| Transcription happens locally on your device; no audio goes to a company's server | **Verified** — that is the architecture: a zero-dependency on-device Rust library; inference has no network leg. (The hosted browser demo is client-side WASM by construction — see Egress.) |
| On a recent Samsung foldable, ~39 seconds of speech transcribed per second, with punctuation | **Verified as the makers' figure** — matches the HF card word-for-word (~39× realtime, Galaxy Z Fold7, full-context second pass, beam=4); the GitHub README has since raised it to ~48×. Maker-measured either way, no independent reproduction. Punctuation/capitalization are documented built-in features. |
| In their English test, roughly 1 word in 13 came out wrong | **Partly true** — 1-in-13 is exactly the makers' FLEURS English WER (7.8%). The makers' *other* English benchmark, Common Voice 17 — closer to real-world dictation — is 13.5%, roughly 1 word in 7, and Apple Speech beats TinyASR on English in both. The reel quotes the friendlier number without naming the benchmark. |
| "This speech AI is smaller than a short video" | **Verified, trivially** — a 30–38 MiB pack against typical short-video file sizes. A framing line, true on its face. |
| It's made for developers; there's nothing to install yet | **Partly true** — it is a library + models + training recipes with no consumer app of its own; but a live browser demo exists, and Telegram Android is the named integration reference, so "nothing exists to use" overstates it slightly. |
| Comment "SPEECH" and I'll send you the link | **Funnel, flagged** — comment-keyword engagement bait for a link that is public on HF and GitHub. Refused as a source; this skillset takes the artifact from the primary repos. (Credit where due: the caption itself discloses that speed/accuracy figures are the makers'.) |

## License verdict

- **Code (Rust library, C API, WASM build): GPL-3.0-or-later.** Not permissive.
- **Weights (the INT4 `.tzf.gz` packs AND the float32 checkpoints): GPL-3.0.** The HF card declares `license: gpl-3.0`, and the GitHub README states it in plain words: "tinyasr, including the model files in `models/`, is licensed under the GNU General Public License v3.0 or later. If you distribute the app with this library or models, either for non-commercial or commercial use, please contribute to open source and release source code of your app."
- **Bundled pieces:** Silero VAD is MIT; the training corpus YODAS v3 is CC BY 3.0 (attribution obligations for the training data, noted for completeness).
- **Verdict for Ronin: the artifact is refused for any shipped payload.** Ronin's standing policy is permissive-only for absorbed artifacts (the distiller stopped on MPL-2.0; GPL-3.0 is stronger copyleft than that). Distributing Kingmaker, Solomon, Armor or a Launcher seat with this library or these weights inside obliges releasing the containing app's source under GPL-3.0 — a non-starter for Solomon's closed payload and an unwanted encumbrance anywhere else. Running it purely internally, with no distribution, is lawful under the GPL, but it builds a taint trap: anything wired around it inherits the problem the day it ships. Do not pin it in the Brain Library; do not bundle a pack "just for the owner's machine" inside an app that later goes out.

## Egress map

- **Local run, pack pre-downloaded:** audio and transcripts never leave the device. Zero-dependency Rust; the inference path has no network leg. This is the entire point of the artifact and the only route consistent with Ronin doctrine.
- **First pull:** the pack downloads from Hugging Face or the GitHub repo — a download, not an upload. Pull once, hash-pin the `.tzf.gz`, run offline after.
- **Hosted web demo (dkaraush.github.io/tinyasr):** the page and model load from GitHub Pages; inference is WebAssembly in the browser, so audio stays client-side *by construction* — but the demo surface itself is hosted and was not independently audited in this intake. Rule: never dictate real recordings (Robbie's voice, client audio, anything personal) into someone else's demo page when the same library runs locally. Robbie's footage/audio is reference material, never an upload.
- **The funnel** (comment "SPEECH" for the link) is audience marketing on Instagram's surface, refused as a source route — the repos are public and complete.

## Hardware / seat constraints

- **Almost none — that is the artifact's whole pitch.** ~40–46 MB RAM loaded, no GPU required, CPU SIMD only; maker figures span a Samsung foldable, Apple Silicon and a browser tab. A per-language footprint of ~32 MB against Whisper-class models at hundreds of MB to GBs changes what a modest seat can carry.
- **The real constraint is legal, not technical:** GPL-3.0 code + weights (see License verdict). Any seat plan that names TinyASR as the engine is a plan that can't ship.
- **Accuracy is a seat constraint too:** English dictation at 13.5% WER (Common Voice) is note-grade, not record-grade; several languages are far worse. Grade any ASR seat by a local WER measurement on the actual user's voice and language, per the PP/TG-style honesty rule in `local-llm-pp-tg-benchmark` — never by the friendliest benchmark row.

## What Ronin already has vs the gap

- **HAVE — local ASR already:** the Solomon provision runs **whisper.cpp (MIT)** with voice models; `transcribe-recordings` covers chunked transcription of recordings; local-first voice is standing doctrine (Robbie's orders are vocal; Muse is the phone→Kingmaker intermediary).
- **HAVE — the pin discipline:** the Brain Library pulls, hash-pins and behaviorally scores local models (the Open Jev merge is the standing example). A 32 MB per-language pack would fit that machinery mechanically — it is the license, not the plumbing, that bars it.
- **GAP (real, specific):** no Ronin method file records the **tiny per-language voice front-end contract** — the shape TinyASR proves out: (1) download only the language pack(s) the seat needs, at tens of MB, not a monolith model; (2) **streaming partials for the open sentence + a full-context second pass** on the finished utterance; (3) VAD-gated language ID, end-of-turn detection, punctuation and word timestamps delivered as one bundled front-end, not five integrations. Kingmaker's voice interaction (spoken orders, turn-taking) wants exactly this contract, and the incumbent Whisper path does not specify it.
- **NOT A GAP:** TinyASR itself. Between the GPL and the Common Voice numbers, it is a proof of the pattern, not a missing Ronin capability.

## Sovereign recipe

1. **Absorb the contract, not the code.** File the voice front-end spec — per-language pack sizing (~30–40 MB budget), streaming partials + second-pass final, VAD → LID → ASR ordering, end-of-turn as a first-class signal, punctuated word-timestamped output — as the standard any Ronin voice seat is built and graded against.
2. **Build it on permissive engines.** whisper.cpp (MIT) is already provisioned and stays the ASR core; where a smaller per-language footprint is needed, evaluate permissively-licensed small-model routes (e.g. Apache-2.0 runtimes in the sherpa-onnx class) against the contract in (1) — license file read first, badge never.
3. **Grade voice seats on the owner's voice.** Any ASR claim in Ronin material comes from a local measurement: Robbie's (or the customer's) actual speech, the actual language, WER stated with the test set named. The reel's 1-in-13 vs the makers' own 1-in-7 on the harder set is the standing example of benchmark shopping.
4. **Refuse:** TinyASR code or weights in any distributed artifact (GPL-3.0 copyleft on both); the comment-keyword funnel as a source; the hosted demo for any real recording; "free" as a license description in Ronin copy — say the license or say nothing.

## Available connectors

- [Instagram](/opt/hatch/connectors/instagram/CONNECTOR.md) for reading the source reel and checking the returned permalink against the requested shortcode.
- Hugging Face `TelegramMessenger/TinyASR` (model card, file list, license field) and `github.com/dkaraush/tinyasr` (README benchmark table, LICENSE, C API headers) — read the license file itself, never the badge.

## Alternatives for better results

- For record-grade English transcription today, the provisioned whisper.cpp path with a larger model beats a 32 MB INT4 pack on accuracy; spend TinyASR's lesson on *packaging and contract*, not on swapping the engine.
- If a future seat truly needs per-language micro-packs, quantization of a permissively-licensed small ASR model to INT4 is a buildable in-house route — the makers published their QAT/export recipe, and the *recipe's shape* (not their GPL code) is the reference.
