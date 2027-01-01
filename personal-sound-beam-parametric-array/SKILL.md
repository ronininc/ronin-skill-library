# Personal Sound Beam — Parametric Array + Acoustic-Contrast Zone (SoundBubble, SB 1)

Distilled from @eevretika (EEvretika) reel DeMzNEnqQjZ (posted 2026-10-07, permalink verified against the shortcode before anything was read; caption, stored transcript and on-screen text read in full). A 23-second comedic dorm-room skit presenting "SoundBubble™" / "SB 1": a personal sound beam built, in the narration's own words, from destructive interference + ultrasonic modulation + precise phase control, after "weeks of simulation" by "three engineering students." 1,323,648 plays, 70,534 likes, 294 comments at intake, from a 3,060-follower Cal Poly EE account (#engineering #ee #calpoly). No product, price, link, repo or comment-keyword funnel in the reel; the funnel is series/self-promotion only ("SB 1", bio "Follow for updates on our projects"). Use when a directional / private audio claim reaches the board, or when a Ronin surface needs voice or audio delivered to one listener without headphones and without filling the room.

## What was actually demonstrated, and what was only claimed

- Demonstrated on screen: a listener reacts to sound he appears to hear on stepping into a spot ("woah — how does that work?"), an animated out-of-phase sine explanation, and handwritten SoundBubble sketches. That is a skit demo, not a measurement.
- Not shown: the transducer array itself in any inspectable detail, any SPL reading inside vs outside the zone, frequency response, beam width, working distance, distortion, or a second listener confirming silence outside. No repo, paper, parts list or follow-up specification was found for this project in web search at intake (2027-01-01); the name "SoundBubble" collides with at least three unrelated efforts (University of Washington programmable sound-bubble headphones, CMU's CHI 2026 SoundBubble finger-bound virtual microphone, and a Livermore CA audio brand) — none of them is this project.

## Claim grades

| Claim | Grade |
|---|---|
| "When two sound waves are perfectly out of phase they cancel" (destructive interference) | **Verified** — elementary acoustics; 180° phase opposition cancels at the point/zone where amplitude and phase actually match. The reel's simplification: cancellation is local and frequency-dependent, not a room-wide eraser. |
| Ultrasonic modulation produces audible sound only along a beam ("personal sound beam") | **Verified as a mechanism** — the parametric array: Westervelt (1963), an amplitude-modulated ~40 kHz carrier self-demodulates in air through its quadratic nonlinearity, the audible signal proportional to d²E²/dt²; practical broadband audio from Yoneyama et al. (1983) and Pompei's Audio Spotlight (1998). A compact emitter gets a narrow beam because directivity follows the ultrasonic wavelength, not the audible one. |
| Precise phase control across an array can create a bright zone and a quiet (dark) zone — a personal sound zone | **Partly true** — acoustic contrast control / multizone reproduction is real research: KAIST's sound-focused personal audio work reported >20 dB SPL difference between listening and un-listening zones over 800 Hz–5 kHz in a controlled 9-speaker rig; Poletti & Fazi (Univ. of Southampton / Callaghan Innovation, 2015) give the theory for zones of silence. Walls the reel omits: contrast collapses with reflections, listener movement, and at low frequencies; sidelobes leak — exactly the objections technically literate commenters raised under the reel. |
| Combining the two gives this team's working "SoundBubble" personal bubble, as shown | **Unverified creator claim** — the two mechanisms are compatible in principle (a focused parametric array patent, US App. 20050195985, already claims in-phase audible zone / out-of-phase quiet zone along one beam), but this device's performance is evidenced only by the skit. No measurements, no specs, no independent reproduction. |
| "Weeks of simulation" / "three engineering students with nothing better to do" | **Unverified** — plausible self-report consistent with the Cal Poly EE hashtags; nothing checkable was published with the reel. |
| "SoundBubble™" | **Unverified as a trademark, name collision flagged** — see above; do not treat the ™ styling in a student skit as a cleared mark, and never confuse this project with the UW or CMU SoundBubbles in a receipt. |
| Any implied "only you can hear it, nobody else can" privacy | **False as stated if read absolutely** — parametric beams leak by sidelobes, by reflection off surfaces in the beam path (the beam audibly "radiates" from a struck surface), and by demodulation along the whole beam path, not only at the listener. Privacy is a measured contrast ratio, never a binary. |

## The method — two mechanisms, kept separate

The reel's central teaching error is blending two different systems into one phrase. Keep them apart in any build or grade:

1. **Parametric beam (directionality).** Modulate the audio onto an ultrasonic carrier (~40 kHz class), with the pre-distortion the square-law demodulator demands (the audible output follows the second derivative of the squared envelope — plain AM demodulates with severe harmonic distortion, >30% THD at moderate depth if uncorrected). Radiate from an array of ultrasonic transducers at high SPL (commercial systems run ~100–110 dB SPL in the beam). Air does the demodulating; the audible beam inherits the ultrasound's narrow angle.
2. **Acoustic-contrast zone (quiet elsewhere).** Phase/delay control across multiple emitters, solved as an optimisation: maximise acoustic energy in the bright zone, minimise it in the dark zone(s), per frequency band. This is a control problem with a measured contrast number, re-solved when the listener or the room changes — not a property of a single beam.
3. **Calibration is the product.** Simulate the array geometry first (the reel's "weeks of simulation" is, in substance, this step), then measure: a microphone grid, on-axis vs off-axis SPL by frequency, inside-zone vs outside-zone contrast in dB, THD, and ultrasonic SPL at the listener position.
4. **Safety gate, before any demo to a person.** Intense ultrasound is not free because it is inaudible: keep ultrasonic exposure at the ear inside recognised occupational/public limits for high-frequency sound, cap drive level in hardware, and never aim a high-SPL ultrasonic beam at a listener at close range to win a contrast number.

## Proof gates (no claim without these numbers)

- Beam: audible SPL at 1 m / 2 m / 3 m on axis, and at 15° / 30° / 45° off axis, by octave band.
- Zone: bright-zone vs dark-zone contrast (dB) with the listener seated, standing, and moved 0.5 m.
- Quality: THD at conversational level; speech intelligibility inside the zone.
- Leakage: SPL at a reflective surface struck by the beam, and behind the listener.
- Safety: ultrasonic SPL at the listener's ear position, stated next to every demo.

A demo video with a surprised friend is marketing. The grid above is the proof — the same fixture-vs-real discipline as every other Ronin lane.

## Stack-first verdict

Ronin's audio library is input- and content-heavy, output-thin: TinyASR (on-device speech input), the DeepWork background-audio spec in rabbit-hole-scout-and-deepwork-audio, spoken-audio delivery, and the speaker-token voice lanes. Nothing filed covers directional or private audio *output* — no parametric array, no sound-zone / contrast-control method, no private-listening surface for a Kingmaker / Solomon voice that should reach one person in a shared room without headphones. That gap is real, and it is the only thing absorbed here. The composition it would join: local brain + local voice synthesis + a local beam = a voice surface with zero network egress by construction (the medium is air in the room).

## Sovereign recipe

Commodity 40 kHz-class ultrasonic transducer array + a local DSP/driver stage (pre-distortion, per-element phase control) + a measurement mic, all driven from the local stack; no cloud, no account, no subscription — the capability is physics and parts, not a service. First Ronin use that would prove it: Solomon / Kingmaker voice answers beamed to the owner's seat in a shared room, graded on the proof grid above (contrast and intelligibility measured, ultrasonic exposure stated). Until that bench proof exists, this skill is a method and a grading ruler, not a shipped capability.

## Refused / walls

- The artifact itself: nothing to vendor — no repo, no design files, no license; a clean-room bench build from the published parametric-array and contrast-control literature is the only route.
- Hardware-bound: transducers, high-voltage/high-SPL drive, and a measurement rig are seat purchases and bench work; no software-only version of this capability exists.
- Room-bound: reflections, sidelobes and listener movement cap the contrast any honest build can claim; a "bubble" that survives an untreated dorm room at speech frequencies is a claim to measure, not to repeat.
- Never market absolute privacy or silence outside the zone; publish the measured contrast or say nothing.
