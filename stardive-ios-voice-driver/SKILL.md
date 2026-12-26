# Stardive — On-iPhone Voice Driver (iCTRL Runner Pattern, Cloud Brains Refused)

Distilled from @itstundeanthony (Tunde Alao) reel DhV7VRKIcSL (2026-12-24), a "Fact or Hype?" test of **Stardive** (DanielOu1208/stardive, Apache-2.0) — an open-source voice agent that operates an iPhone from the phone itself: you talk, a self-signed XCUITest runner reads the screen and taps, types and swipes across apps. It is the open-source answer to **OpenAI's Skydive** (the $100/mo ChatGPT desktop computer-use agent, which only reaches an iPhone through iPhone Mirroring on a Mac). The tester's verdict was "100% hype," and his own footage plus the project's own README agree on the failure modes — echo loops, stuck turns, fumbled text entry — while also showing the core mechanism working. The durable value is the **driver pattern**: an Apache-2.0 on-device UI runner is exactly the missing proven piece under Kingmaker's Hands of Horus. The shipped configuration — Soniox cloud speech-to-text and cloud brains via OpenRouter, with a screenshot leaving the phone every turn — is refused. Companion to `hands-of-horus`. Use when a Hands of Horus phone seat, an iOS device-control proof, or any "AI controls your phone" claim needs a grounded reference.

## What it actually is (from the primary sources, not the reel)

- **Two pieces, both self-signed with your own Apple account:** the Stardive voice app, and **iCTRLUITests-Runner** — an XCUITest runner (vendored **iCTRL by OpenMinis**, also Apache-2.0, one method added for fast grouped taps) that reads the screen and performs taps, typing and swipes. That runner is the whole trick: iOS gives a UI-test runner cross-app reach that a normal app never gets, at the price of Developer Mode and developer signing.
- **The loop:** speech streams to **Soniox** for recognition; a turn starts **two words into the sentence** (safe steps begin before you finish speaking; risky ones are held behind a **3-second countdown**); the runner supplies a **screenshot plus a numbered list of on-screen elements**; the recognized text + screenshot + on-screen text go through **OpenRouter** to a vision model, which picks the actions; the runner executes them. Dynamic Island shows what it heard and what it's doing.
- **Default brains (repo `Presets.swift`):** **DeepSeek V4.1 Flash** for actions, **GPT-6.1 Terra** as fallback. Keys (OpenRouter; Soniox optional — OpenRouter can also take voice input) live in the iPhone Keychain. There is **no Stardive account and no Stardive server**.
- **The setup the pitch omits:** a **Mac with Xcode 27** to build/sign (or sign the prebuilt IPAs — a route the project's own guide says is **not fully tested on a real phone**), an **iPhone on iOS 27** with Developer Mode on, cabled and trusting the Mac. **The runner is started from the Mac and stops when the phone restarts.** Execution is genuinely on-phone with no screen mirroring — but "no Mac" is true only inside a running session.
- **The vendor's own safety text (README):** a model decides the taps and **can be misled by on-screen text**; the countdown is **"a check on control names, not a guarantee"**; **everything the microphone hears is an instruction**, so nearby conversation interrupts it; a locked phone isn't handled; don't leave it unattended; a paired key gives its holder full runner control of the phone.
- **Status:** experimental beta — repo created 2026-12-16, first release v0.1.0-beta.2 on 2026-12-18, ~800 stars in its first week. The code is free; **running it is metered** (your OpenRouter + Soniox usage — the reel's own setup screen shows a $4.87 OpenRouter balance).
- **The namesake:** OpenAI's Skydive launched 2026-12-14 in the ChatGPT desktop app (GPT-6.1 Terra), $100/mo tier ($20 tier: 1 hr/week trial through Jan 2), live-video desktop control, iPhone only via Mirroring. It has already taken a public safety hit — the **Acoustic Cascade** demonstration (Virginia Tech et al.): audio played over a video call made Skydive act with no command from the owner. That is the standing warning for every always-listening phone agent, this one included.

## Claim grades (reel vs record)

| Claim | Grade |
|---|---|
| "Someone just open sourced the version of Skydive that can run on your iPhone — it's called Stardive" | **Partly true** — Stardive is real, open source, and built to be exactly that: an on-iPhone alternative to OpenAI's Skydive. But it is an independent project by Daniel Ou, not a version of OpenAI's product, and it shares no code or affiliation with it. |
| "…and it's completely free" | **False as stated** — the code is free (Apache-2.0); running it is not. It needs your own metered OpenRouter and Soniox API usage (the reel itself shows a $4.87 OpenRouter credit balance), a Mac with Xcode 27, and an iOS 27 iPhone. Software $0, operation pay-as-you-go. |
| Daniel's tweet: "the video is not sped up and it runs on the iphone, no mac, no screen mirroring" | **Partly true** — the agent loop and the touches execute on the phone itself; no mirroring is involved, and that is a genuine architectural difference from OpenAI's Skydive. But a Mac is required to build, sign and install it, and **to start the runner** (which dies on phone restart). "No Mac" holds only mid-session. |
| Daniel's tweet: "using soniox for stt and deepseek 1214 for actions" | **Partly true / superseded** — Soniox streaming STT verified as the default speech path. The action brain is a cloud model via OpenRouter, but the repo's current presets name **DeepSeek V4.1 Flash** (GPT-6.1 Terra fallback), not a "1214" checkpoint — the tweet describes a launch-day configuration. |
| Live test: Calculator opens and computes (96−27=69, 5×3=15), fast | **Verified as demonstrated** — his own footage, consistent with the architecture (simple single-app tasks are the driver's best case). Single device, single session, beta build. |
| Live test: Messages types "Merry Christmas" but repeats/echoes; Notes builds a list but duplicates entries and gets stuck; Safari URL entry fails repeatedly | **Verified as demonstrated** — and the failure modes are the README's own stated limits surfacing on camera: everything heard is an instruction (echo re-triggers turns), the model misreads/mistypes, and there is no recovery once a turn loops. |
| His verdict: "100% hype… completely useless… one of the worst things I've tested" | **Opinion, overstated against his own footage** — two of four tasks completed (calculator cleanly; the message text got typed), one partially (notes), one failed (browser). The reliability complaint is corroborated by the vendor's own warnings; "completely useless" is a hotter grade than his demo supports. The honest grade is his segment's middle box: works, unreliably, beta. |
| On-screen "NOW FREE" + "Apache-2.0 license" | **Apache-2.0 verified** (repo LICENSE, GitHub license field; vendored iCTRL likewise Apache-2.0). "Now free" is **unverified marketing** — the repo was created 2026-12-16 and was free from its first commit on the public record. |

## License verdict

- **Stardive code: Apache-2.0 — clean.** Commercial use, modification, shipping in payloads: all permitted. The vendored driver, **iCTRL (OpenMinis), is also Apache-2.0**. This is the adoptable artifact.
- **No weights ship.** The brains are third-party cloud services reached by API key — DeepSeek V4.1 Flash / GPT-6.1 Terra via OpenRouter, Soniox STT (proprietary cloud). Nothing to pin; the model choice is a preset file, not an architecture. Their terms are the providers', and the data terms are the problem (see Egress), not the code license.
- **OpenAI Skydive itself: proprietary subscription product** ($100/mo tier) — not an artifact, not admissible as a dependency; only its concept and its public failure record are usable.

## Egress map

The README states it plainly, and it is the disqualifying part:

- **Speech audio streams to Soniox** (cloud STT) as you talk.
- **Every turn, your words + a screenshot of the phone + the on-screen text go through OpenRouter to the model provider.** The screenshot is whatever is on screen — any app, any content, including messages and other people's text.
- **No Stardive server, no account; API keys sit in the iPhone Keychain.** The developer takes nothing — the providers take everything the loop touches.
- **The runner pairing is a standing control surface:** whoever holds a paired key holds full runner control of the phone.
- Under Ronin doctrine this configuration is refused outright: screen contents and voice leaving the device to third-party clouds on every turn is precisely the line. The driver is absorbable; the cloud loop it ships with is not.

## Hardware / seat constraints

- **iOS only, and narrowly:** iPhone on **iOS 27**, Developer Mode on, plus a **Mac with Xcode 27** for build/sign/install and every runner start. No App Store route — source build or self-signed IPAs. Runner stops on phone restart; locked phone not handled; iOS shows an Automation Running banner and dims the screen while it drives.
- **Android: nothing.** The XCUITest-runner mechanism is iOS-specific. Robbie's phone is a Pixel (Android) — Stardive cannot run on it; the Android equivalent is a different driver (accessibility / UIAutomator class) that would have to be built or vetted separately.
- **Cost shape:** free code, metered brains — OpenRouter + Soniox per-use charges, plus the standing Apple developer-signing requirement.

## What Ronin already has vs the gap

- **HAVE — Hands of Horus as doctrine:** Kingmaker's device-control layer — permissions already granted, target behavior is notice → offer takeover → execute → finished work + receipt. It is, on the record, **claimed-ready, not proven-ready**: no on-phone driver has been proven end to end under it.
- **HAVE — the local brain stack to drive with:** Kingmaker-pinned local models and on-device speech (the Solomon provision already builds whisper.cpp-class local STT) — everything Stardive rents from clouds, Ronin already insists on owning.
- **GAP (real, and this is the fill):** a **proven on-phone UI driver**. Stardive demonstrates, in Apache-2.0 code, the working iOS shape: self-signed XCUITest runner (iCTRL) reading screenshot + numbered accessibility elements and executing tap/type/swipe/launch, with an agent loop whose input contract (instruction text + screenshot + element list) is model-agnostic. That pattern — not the app — is the missing Hands of Horus phone leg for iOS seats.
- **NOT A GAP:** an iPhone driver for Robbie's own phone (his is a Pixel), and any part of the cloud configuration. Nor is OpenAI's Skydive a gap — it is the $100/mo cloud counterexample the local stack exists to answer.

## Sovereign recipe

1. **Absorb the driver pattern, read-first.** iCTRL-style XCUITest runner as the Hands of Horus iOS driver candidate: screen read = screenshot + numbered element list; action vocabulary = tap / type / swipe / launch / home. Both code layers are Apache-2.0, so the code is admissible — after a full read, because a runner holds full control of the phone it sits on; nothing this privileged runs unreviewed.
2. **Re-point the brains before any seat.** Soniox → local STT (whisper.cpp-class, on-device or on the home node). OpenRouter/DeepSeek → a Kingmaker-pinned local brain through the same input contract. If a screenshot has to leave the phone for a seat to work, that seat's design is wrong — shrink the model or move the compute, never ship the screen out.
3. **Fix the safety posture the demo exposed.** Never everything-heard-is-instruction: wake-gated or push-to-talk listening. A name-check countdown is not a gate — send / purchase / delete class actions take a real confirmation, per Hands of Horus' notice-and-takeover rule. Per-app exclusions (banking, messages to real people) and a one-touch session kill are part of the driver, not options. The Acoustic Cascade result against OpenAI's Skydive is the standing exhibit for why.
4. **Grade reliability by the house standard, not by reels.** One tester's four tasks — pass or fail — are an anecdote in both directions. A Hands of Horus phone proof is a named task set run end to end on the real device, pass/fail per task, receipt attached; beta-grade until that table says otherwise.
5. **Refuse:** Stardive as configured (cloud STT + cloud brains + per-turn screenshot egress); OpenAI Skydive as a dependency (proprietary, subscription, mirroring-based, presents to websites as the user rather than as a declared agent); the "completely free" framing anywhere near Ronin copy (code free, usage metered, hardware-gated — say all three or say none).

## Available connectors

- [Instagram](/opt/hatch/connectors/instagram/CONNECTOR.md) for reading the source reel and checking the returned permalink against the requested shortcode.
- GitHub — DanielOu1208/stardive (README, LICENSE, `Presets.swift`, `vendor/VENDORED.md`) and OpenMinis iCTRL for the driver pattern; OpenAI Skydive coverage (WIRED hands-on, Dec 2026) for the namesake's record. Read the repo's own Privacy and safety section before any reuse — it is unusually honest and it is the spec of what to fix.

## Alternatives for better results

- For an Android seat (Robbie's Pixel), vet an accessibility-service driver against the same contract — screenshot + element list in, tap/type/swipe out, local brain — instead of porting assumptions from the iOS runner.
- Any phone-control claim (ours or a vendor's) gets the four-task test from this reel as a floor — calculator, message, note, browser URL — run on the real device with the receipt shown, before a single capability word is written about it.
