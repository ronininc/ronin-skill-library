# USBvalve BadUSB Gate — Pre-Host HID / Mass-Storage Classification

Distilled from @709lab reel DhnK7W6hnaL (2026-12-31, permalink verified against the shortcode; full stored transcript, caption and on-screen text read) plus the upstream repo cecio/USBvalve read on GitHub (main, commit 4c5cee8807902e8de48c156f03961132623a33d7, 1,348 stars, LICENSE file present).

## What it is

USBvalve (by cecio / Cesare Pizzi) is an RP2040 interposer that sits between an untrusted USB device and any host that matters. It never lets the suspect device touch the host first.

Two modes, both in the repo:

1. **USB device mode (fake-filesystem monitor)** — USBvalve presents itself to a host as a storage device with a fake filesystem and reports on its OLED whether that filesystem is read, written or accessed in ways a normal mount would not.
2. **USB host mode (BadUSB detection, firmware ≥0.8.0)** — USBvalve acts as the host for the suspect device on a second USB port (Pico-PIO-USB). It enumerates the device's descriptors and watches live behaviour: a device declaring itself HID / keyboard, or emitting keystroke events, is flagged on screen (`[!] HID Device`) versus a normal mass-storage device (`[++] Mass Device`). A serial BADUSB debugger is also available.

The reel demonstrates only mode 2. Mode 1 is the older, equally real half — do not grade the tool from the reel alone.

## Claim grades

- **BadUSB = a stick that is really a keyboard, with no file for antivirus to scan — verified.** HID keystroke injection is the documented FIN7 / Rubber Ducky class; the host trusts a keyboard by design.
- **FIN7 mailed such devices to US companies in 2021 with fake Amazon letters — verified.** FBI FLASH MU-000160-MW (2022-01-06): since August 2021, transportation/insurance, and from November 2021 defense, received LilyGO "BadUSB / Bad Beetle" devices in packages imitating Amazon (fraudulent thank-you letter + counterfeit gift card) or HHS (COVID-19 letters); on plug-in the device registered as an HID keyboard (VID 0x2341 / PID 0x8037) and injected keystrokes to download a payload toward REvil/BlackMatter ransomware.
- **Mr. Robot S1E6 parking-lot USB drop, antivirus stops it in the show — verified as the reel's framing of the episode's drop scene; the contrast (file-scan vs HID) is the correct technical point.**
- **Parts list (Pico 1 or 2 / other RP2040 board, SSD1306 I2C OLED 128x64 or 128x32, USB-A host port/breakout or USBvalve PCB v1.2, 8 wires on the breadboard route) — verified** against the repo README part list and pin map (OLED on GP pins via pins 6/7, host D+/D− on pins 19/20, VBUS pin 40 to host VCC). Caption's "0.96 inch OLED" is a common SSD1306 size, consistent.
- **"Under $20 in parts" — partly true.** Plausible for Pico + OLED + breakout sourced cheaply (independent write-ups put builds at $10–$20); no receipts in the reel, price varies by source/region. Treat as an estimate, not a quote.
- **"Free and open source on GitHub" — verified.** Repo public, LICENSE file is MIT. Firmware ships pre-built UF2s in `firmware/`; flashing is BOOTSEL → mount `RPI-RP2` → copy the UF2 matching board/OLED — the reel's "drag one file onto the Pico" is accurate.
- **On-screen firmware "USBvalve - 1.0.2" — verified as shown;** repo documents 1.0.0 as a complete rewrite to the Pi Pico SDK (from Arduino), with more robust low-speed host support.
- **"It won't catch every trick" — verified, and the reel states its own walls honestly:** a device can behave as mass storage first and turn HID later, a genuine flash drive can still carry a malicious file (mode 2 does not scan files), and — repo SAFETY WARNING, not in the reel — USBvalve has **no insulation against USB-killer devices; never test a suspected killer on it.**

No paid promotion, no comment-keyword funnel in this reel. Close is a follow CTA for 709 Lab only. The repo is public and its URL is named in the caption — nothing is gated.

## Stack-first verdict

No filed skill, and nothing in `~/MEMORY.md`, covers a hardware pre-host USB gate: Armor is a software scanner suite (default-on PQC / firewall / gate scanners, digital-twin finding runs), the Colosseum holds software tools, and the only BadUSB-adjacent record is a 2026-11-19 roster note listing P4wnP1 A.L.O.A. (an *offensive* Pi BadUSB) in a physical-engagement-kit purchase bucket. The defensive intake gate was the unfiled gap. This skill fills it as method + vetted artifact; it does not claim Armor already does this.

## The Ronin method (sovereign recipe)

1. **No unknown stick touches a Ronin host first.** Any found, mailed, client-supplied or conference USB device goes into a USBvalve-class gate first, powered from a sacrificial source / power bank, never from the machine under protection.
2. **Read the classification before anything else:** mass-storage only = proceed to step 3; any HID descriptor, composite HID+storage, or keystroke event = stop — treat as BadUSB, quarantine the device, log descriptors (VID/PID, descriptor strings, HID event count via serial `h`) as evidence.
3. **A mass-storage pass is not a clean bill.** The gate clears the *keyboard* trick only. File-borne malware is Armor's job: image/scan the device's contents in the twin/sandbox lane before any host mount for use.
4. **Delayed-behaviour pass:** leave the device on the gate long enough for a delayed HID turn (the reel's own caveat); a first-seconds clean read is a first-seconds read, graded as such.
5. **Never gate a suspected USB-killer on USBvalve** — no isolation. Suspected killer = do not plug into anything valued; escalate as a physical-safety item.
6. **Build from the pinned repo, not a re-upload:** cecio/USBvalve, MIT, pre-built UF2 per board/OLED variant, or build with the Pico SDK / provided Dockerfile. Customise the anti-detection IDs in `usb_config.h` only when rebuilding for a red-team-adjacent test, and record the change.

## Walls

- Descriptor/behaviour classification only — no file scanning, no payload detonation, no guarantee against composite or delayed-turn devices.
- Low-speed/full-speed host coverage is the proven lane; exotic devices may not enumerate on the gate at all — a non-enumeration is an unknown, not a pass.
- Hardware must be built and seat-tested before any claim it protects a Ronin engagement; this intake read the repo and the reel, it did not build or run a unit. First proof owed: one gate built, one known-good flash drive classified Mass, one known HID emulator classified HID, receipts filed.
- Egress: none — the device is offline by construction; the serial debugger connects only to the operator's own machine.

## License / absorption verdict

- Artifact: **admissible** — MIT (LICENSE file read via GitHub repo header), public, actively released (33 releases). Vendor it as a build recipe, not as Ronin IP; keep cecio's copyright/license notices.
- Absorbed: the pre-host classification gate as a standing step in Armor-adjacent intake procedure, the two-mode model (fake-FS monitor + host-mode HID watch), and the honest-walls list above.
- Refused: nothing in the source. The follow-CTA is the creator's channel growth, not a funnel into a gated asset.

CRM registration queued (see `~/workspace/custom-skills/REGISTRATION-QUEUE.md`). No GitHub push.
