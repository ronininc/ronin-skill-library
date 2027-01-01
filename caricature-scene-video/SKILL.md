# Caricature Scene Video — Robbie/Hoid in any space, any context, any story

## Purpose

Place Robbie's visage (or his Hoid caricature) into a chosen space, under a chosen context, telling a chosen story, as a short video — one believable continuous scene where he talks to the camera, gestures at what's behind him, and lands a closing beat. Built from the ARTEX QUANTUM trailer session (2026-12-02), where every rule below was paid for with a failed render. Trigger when Robbie asks for a video of himself/his caricature in a place, reacting to or explaining something, for a post, trailer, or story beat.

## The one rule that outranks the rest: ONE TAKE

Generate the whole scene as **one single video generation**. Every defect in the session came from assembling:

- **Stitched segments change the character.** Resumed or fresh, each new clip drifts the face, hair, and build; one resume produced a completely different man in a t-shirt. One take = one character, guaranteed.
- **Segment ends cut speech.** Clips run their narration to the edge; fades and crossfades only mask the cut — the user hears the fade, hears himself talked over at crossfades, and hears lines die mid-sentence. If the script doesn't fit one take, **shorten the script**, never split the scene.
- **Joins shift the camera.** Segments come back at different framings and formats (one act even landed landscape in a portrait piece, which played as glitching). One take holds one framing.
- The generator makes ~10s pieces. A one-take script is ~30 slow words. Compress the argument to its beats; the user prefers a clean 10s over a broken 30s every time. (His own hand-made final cut of the ARTEX trailer ran 13s.)

## Scene construction (what worked)

1. **Identity anchors first.** Pass the speaker photo first, then the front close-up reference, then any evidence/source images, then the request text. State explicitly in Context: the photos supply **only the man and his outfit** — never their background.
2. **Name the space, hold the space.** Describe the set in the prompt (e.g. Hoid's office: desk, big wall screen, dark wood, warm light) and state it is the setting **from the first frame**. Anything the scene needs (desk, chair, screen) must be named, or it vanishes mid-take.
3. **Locked camera.** Say it plainly: one static wide shot, same framing first frame to last, no zooms, no push-ins, no close-ups, no angle changes. Movement comes from him, not the lens.
4. **The wall is a screen.** Sources/evidence "flash on the full back wall as if the wall itself turns into a screen"; he points at them while he talks. This is the house format: him talking to camera + evidence behind him.
5. **Script discipline.** Few words, spoken slowly, deadpan. Write the actual beats into the prompt (who did what, in his framing — e.g. "Anthropic is *saying* they cracked it" ≠ "we cracked it"; attribution errors are content errors). Every line must finish completely inside the take, followed by a beat of silence.
6. **Closing beat.** A physical punctuation he owns: the chair spin — for the final line he spins slowly in the desk chair in front of the screen, looking up at the sky, both hands up in a shrug, finishes the last word, then silence while the spin settles on the end screen. End screens: title in its special font + the subheader clean, fully readable, nothing layered over it, held to the last frame.

## Appearance locks (state all of them, every time)

- Hair: short textured crop, **straight** reddish-brown — NOT curly. (Curly drift is the generator's favorite failure; it recurred in render after render.)
- Clean-shaven, no facial hair at any point (it "grew" across segments once).
- His glasses, his face, one man, never a different person, never a costume change mid-scene.
- Voice: American accent from Arizona, SLOW, calm, deadpan, sardonic. Never fast/manic ("Willy Wonka" was the rejection), never British, no laughing, **no sighs or breath sounds**.

## Gestures

Natural speaking gestures and pointing at the wall only. The middle finger is **out** — Robbie removed it himself (2026-12-02) after the generator kept mangling it; do not reintroduce obscene gestures unless he explicitly orders them for that piece.

## Hard bans

- **No death's-head skulls on anything of his.** He is not a member; the imagery is not his to use. This includes screens, decor, end cards.
- The "81" red-and-white gothic style is **lettering only**, and only where he names it (the ARTEX QUANTUM screen title). Never restyle a room, office, or outfit with it; the word "Club" appears nowhere unless he puts it there.
- His own footage/photos are motion reference only for public pieces (standing footage rule); the speaker here is generated from his supplied stills, not cut from his real videos.

## Verification protocol (before anything is presented)

1. ffprobe every file: dimensions and fps must match across anything being combined; duration as expected.
2. Frame-grab at ~6 timestamps spanning the take (start, each beat, the closer, the last second) and **read every frame**: same man, hair straight, clean-shaven, set pieces present in ALL frames (desk test), framing unchanged, screen text legible, no skulls, end subheader clean.
3. Map the audio: RMS per 0.5s (ffmpeg → s16le → python) plus silencedetect. Confirm speech ends before the file does and the tail is quiet. RMS alone cannot tell a sigh from a word — if the user flags a sound, do not guess-cut the tail (that once amputated his closing line); locate it against the script's known word timing or regenerate the take.
4. Report defects you find **before he does**, by name, with the fix as a one-tap choice. Never present a render you haven't frame-checked.

## Companion techniques from the same session

- **Font transplant on a still:** edit a supplied photo changing ONLY the title lettering (e.g. ARTEX QUANTUM into red gothic with white outline, 81 style) — everything else in the photo byte-identical in composition. Verify by reading the result.
- **Metadata strip for his portraits:** full pixel re-encode (PIL, JPEG q96, subsampling 1, no EXIF/XMP/ICC) removes the `trainedAlgorithmicMedia` XMP marker Instagram reads; verify with a byte-scan for c2pa/JUMBF/digitalSourceType/Exif/XMP strings. Caveat owed to him: Instagram can still flag from image detection, which no file edit controls.
- **Audio tail surgery is a last resort** and only against a verified timestamp (see verification 3). A mute placed by envelope-guessing cut his closer once; the correct fix for a bad sound is usually a regenerated take with "no sigh/breath sounds" in Context.

## Provenance

- Method proven 2026-12-02 across ~15 generations for the ARTEX QUANTUM trailer; the accepted architecture (single locked take + chair-spin closer) is Robbie's own correction path, and his hand-finished 13.28s cut is the reference result.
- Key session artifacts (VM): `~/workspace/imagine_media/media-generation-artex-one-take-final-0-*.mp4` (the near-perfect one-take), `media-generation-artex-ending-chair-spin-0-*.mp4` (the closer as its own piece).

## Byte-for-byte composite method (2026-12-02, proven)
- NEVER trust a generative "edit" to keep Robbie's likeness: even a background-swap edit re-renders the person (tighter crop, smoothed skin). Robbie catches it every time.
- TRUE method: rembg cutout of his ORIGINAL photo (u2netp model, mask computed on a downscaled copy, applied to the full-res original so RGB pixels are his own) composited with PIL over a generated empty-office plate. Tooling: `~/workspace/.tools/rembg-venv` (rembg + onnxruntime + pillow). NOTE: default u2net model OOMs this box — use u2netp, OMP_NUM_THREADS=1, and keep the venv OUT of /tmp (tmpfs 512M fills; overlay has 7.5G).
- Wall graphics go on the same way: flat PIL-drawn graphics perspective-warped into the screen quad of the plate (screen corners on the 1120x2240 plate: TL ~(250,700), TR ~(810,695), BR ~(815,1245), BL ~(245,1245)) — never touching the person.
- Animating his real photo into a speaking video is NOT available: the video tool will generate a fresh invented man but will not animate his actual photo. Speaking video of Robbie = Robbie films it himself (ARTEX precedent). Do not keep re-asking the tool.
- Canonical refs: the two photos Robbie re-sent 2026-12-02 16:03 (close-up + seated black suit). Base frame: `~/workspace/your_files/robbie-office-true-composite.jpg`.
