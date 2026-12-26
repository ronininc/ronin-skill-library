# LimbKit — Parametric Hands, Feet, Paws and Claws in Blender (Geometry Nodes)

Distilled from @simplifyinai (Simplifying AI) carousel DhPyY2aGfeA (2026-12-22), promoting **LimbKit** — a Geometry Nodes tool by Jörg Grubmüller that sews ready-made digits onto a palm or base mesh and merges them into one clean, fully parametric limb. The tool is real, genuinely useful for the 3D character lane, and free at €0+ on Gumroad — but the carousel oversells it ("just killed 3D artists forever"), presents a ~9-month-old release as fresh, and the product ships with **no published license text at all**, which is the actual wall: use it locally as intended, never redistribute it or ship it inside anything. Companion to `agent-blender-scene-builder` and `sculta-headless-3d` (headless Blender lanes) and `humanoid-3d-character` (character construction). Use when a character build stalls on hands/feet — the classic weak point — or when a parametric digit-sewing pattern is proposed for Ronin's own Blender tooling.

## What it actually is (from the primary sources, not the carousel)

- **Author / provenance:** Jörg Grubmüller, 3D artist and motion designer (formerly Senior 3D Character Modeler at animation/VFX studio arx anima). Released ~March 2026 (creator's release post 2026-03-06; CG Channel coverage 2026-03-13). Store: Gumroad (`joergsla.gumroad.com/l/limbkit`), also listed free on Blender Market/Superhive. Rated 4.9/5 across 99 Gumroad reviews at vetting time. **Name collision:** an unrelated student nonprofit also called "LimbKit" makes 3D-printed prosthetics — not this product.
- **The mechanism — the part worth absorbing:** a **digit-sewing contract**. You take a master digit mesh and mark it with two vertex groups — `phalanx_tip` and `phalanx_center` — and mark an `anchor` vertex group (one vertex per open edge) on both the digit and the palm/base mesh. The Geometry Nodes group then places up to five digits with gizmos, bends each phalanx along its declared main/bend axes, and **sews and merges the digits into the palm automatically** — no manual bridging or sculpting. Everything stays a live GN modifier: finger length, spacing, orientation, per-phalanx position/rotation/scale/bend all remain editable, non-destructively, at any time.
- **What ships in the download:** the GN tool plus a collection of premade hands and feet (including realistically proportioned base models, a bird's foot, and a range of claws). The same system covers hands, feet, paws, claws and stylized limbs; the creator's own positioning is stylized characters, creatures, illustration and animation blockout, with manual refinement expected afterward.
- **Requirements:** Blender 4.5 or newer. Nothing else — no GPU requirement, no account, no cloud component. It runs anywhere Blender 4.5 runs, including Apple Silicon (the Studio Ultra seat is fine — no NVIDIA wall here, unlike ActionMeshV2).

## Claim grades (carousel vs record)

| Carousel claim | Grade |
|---|---|
| "This Blender add-on just killed 3D artists forever" | **False as stated** — it is a blockout tool for one body-part category. CG Channel and the creator both position it for stylized work and rapid blocking-out, with hand refinement after; the caption itself ends "then refine the base model by hand." Hands still get modeled, rigged, textured and art-directed by artists. |
| "100% free setup" / "Free on Gumroad" | **Partly true** — the Gumroad price is verified €0+ (pay-what-you-want, €0.00 tier real). But the creator's own release words are "for now, the tool is free for everyone to test" — a for-now testing price, not a permanent license grant, and no license text is published anywhere on the product page. Free to download today ≠ licensed forever. |
| "Drop ready-made fingers onto a palm and it builds the hand with Geometry Nodes" | **Verified** — that is the documented workflow (Gumroad + CG Channel). One omission: it is not zero-setup — you first mark the `anchor`, `phalanx_tip` and `phalanx_center` vertex groups per the product's own instructions. |
| "The same system does feet, paws and claws" | **Verified** — Gumroad key features and CG Channel both confirm feet, paws, claws, plus a readymade bird's-foot mesh. |
| "Tune every digit, then refine the base model by hand" | **Verified** — per-phalanx position/rotation/scale/bend controls in the viewport; realistically proportioned base models included for manual refinement. |
| Builds hands "in seconds" (vs hours of sculpting) | **Partly true** — the product page itself says "create clean, adjustable limbs in seconds," and a parametric blockout once the digit contract is set up is plausibly seconds-to-minutes. First-use setup (vertex-group marking) and final-quality refinement are not seconds. Blockout speed: real. Finished-hand speed: marketing. |
| "Works in Blender 4.5 and newer" | **Verified** — stated identically on the Gumroad page and by CG Channel. |
| Freshness framing (a just-dropped discovery) | **Misleading** — LimbKit released ~March 2026 and had 99 Gumroad reviews by vetting time. The carousel (2026-12-22) recycles a nine-month-old tool with no hint of that. |
| "Comment 'AI' and we'll DM you the free add-on" | **Funnel, flagged** — a comment-keyword lead funnel for Simplifying AI's own list (the final slide pushes "daily AI guides and 150+ premium resources" via DM). The add-on sits directly on the creator's Gumroad; no comment is needed to get it. Not followed. |

## License verdict — the quiet wall

**No published license text.** The Gumroad product page states no license, no usage terms, no redistribution terms. Consequences, plainly:

- **Using it locally, as intended** — downloading at €0 and building your own character meshes with it — is the use the creator is plainly offering ("free for everyone to test," feedback requested). Meshes you author with a tool are your work product; nothing in the record restricts output.
- **Redistributing the artifact** — the node group, the premade hand/foot meshes, or a repackaged copy — is **not granted by any text**. Absence of a license is not a license. Do not vendor it into Kingmaker/Launcher payloads, do not re-upload it, do not ship it to clients.
- **"For now" pricing:** the creator reserves the obvious right to charge later. A €0 download today is a receipt, not a perpetual grant — archive the download locally if the lane adopts it.
- (For contrast: this is the inverse of the FLiTo/ActionMesh wall — there the license text affirmatively bars commercial use; here nothing bars *use*, and nothing grants *distribution*. Different wall, same discipline: pattern yes, artifact stays home.)

## Egress map

- **None in the tool.** LimbKit is a local .blend / Geometry Nodes asset that runs inside a local Blender install. No telemetry, no phone-home, no auto-download, no hosted demo, no account.
- **The only network touch is the purchase itself:** Gumroad checkout (email address at checkout) or the Superhive listing. That is a store transaction, not tool egress — and no Robbie footage or client material is involved in a modeling-asset download.

## What Ronin already has vs the gap

- **HAVE — `agent-blender-scene-builder`, `sculta-headless-3d`:** headless Blender scene construction and mesh lanes. Neither constructs articulated limbs parametrically.
- **HAVE — `humanoid-3d-character`:** character editing via the Humanoit/MetaHuman route — its photoreal body comes from a user-supplied Epic pack under the Unreal EULA, and it is a sculpting editor, not a parametric part builder.
- **HAVE — `caricature-scene-video`, fight-reanimation doctrine:** the Hoid character on screen is caricature art; hands are the classic failure point of generated character imagery and video, and the Blender/dojo lane is where a 3D Hoid would be built.
- **GAP (real, small):** parametric limb construction — no Ronin lane can currently block out a tunable hand/foot/paw/claw in Blender without hand-sculpting. LimbKit's digit-sewing contract (anchor + tip/center vertex groups, GN sew-and-merge, per-phalanx bend axes) is exactly the missing pattern, and it is seat-compatible (Apple Silicon fine) and egress-free.
- **No seat gap, no weights, no funnel dependency:** the upstream store page is the source; the comment-"AI" DM funnel is bypassed entirely.

## Sovereign recipe

1. **Absorb the digit-sewing contract, not the artifact.** The transferable design: (a) a master digit mesh marked with `phalanx_tip` / `phalanx_center` vertex groups, (b) an `anchor` vertex group pairing digit edge to base-mesh edge, (c) a Geometry Nodes group that instances, bends per phalanx along declared axes, sews and merges. This contract is documented in the product's own public instructions and is a standard GN pattern — clean-room our own node group in the agent-blender lane from that contract, with Ronin-authored digit/palm base meshes. Ours ships; his doesn't need to.
2. **Local evaluation is admissible as-is:** the €0 Gumroad download may be fetched and used locally to grade the pattern (blockout minutes per hand vs hand-sculpting, topology cleanliness after merge, bend quality per phalanx) and as a reference while building the clean-room version — that is the creator's offered use. It never enters a payload, a client delivery, or a re-upload.
3. **Refuse:** the comment-"AI" funnel (go to the creator's Gumroad); the "killed 3D artists" framing (blockout tool, refinement still manual); any redistribution of the node group or premade meshes (no license text grants it); any claim that "free" is a permanent license (the creator said "for now… to test").

## Available connectors

- [Instagram](/opt/hatch/connectors/instagram/CONNECTOR.md) for reading the source carousel and checking the returned permalink against the requested shortcode.
- Gumroad / Superhive public product pages and CG Channel for the product record — read the product page itself, never the carousel's summary of it.

## Alternatives for better results

- Grade the pattern on a timed local blockout (one stylized hand, one paw) against hand-sculpting in the existing Blender lane; cleanup minutes and post-merge topology decide whether the clean-room build is worth it.
- If the clean-room group is built, file its digit contract (group names, axis conventions) beside this skillset so future character lanes share one limb convention.
