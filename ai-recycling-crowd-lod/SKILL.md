# AI Recycling — Crowd LOD: 10,000 NPCs on 40 Real AIs

Distilled from @leonardomoreira (Leonardo Moreira, founder @flytsim, ex-Microsoft Flight Simulator) reel DgbP2kOgZuB (2026-12-01), a Portuguese-language technical breakdown of how Ubisoft put 10,000 NPCs on screen in Assassin's Creed Unity with only 40 complete AIs. Unusual for the format: **the reel is accurate**. Every number in it traces to Ubisoft's own GDC 2015 talk, "Massive Crowd on Assassin's Creed Unity: AI Recycling" (François Cournoyer) — the thresholds, the polygon counts, the "puppet" state name, the 40-AI cap. The fine print the reel drops: 10,000 was the peak scene (the king's beheading; typical dense scenes ran ~5,000), and there was a second cap it never mentions — 120 high-resolution models. There is no product here, no weights, no funnel beyond a follow ask: this is a published engineering pattern, and the pattern is the absorbable thing. It matters to Ronin twice — once for any crowd/mass-character work in the 3D lanes, and once, more importantly, as the **tiered-fidelity discipline for agent fleets**: full brains are the scarce slot, everything else is a puppet with state.

## What it actually is (from the primary source, not the reel)

Ubisoft's system is called the **Bulk system**. Each crowd member is a "bulk" — a lightweight record held by a **shepherd** container (designer-placed, holds all AI data for its bulks, tracks state, computes bulk logic, memory allocated once, ~30 MB typical). A bulk exists in one of three states, chosen by distance to the player — LOD applied to the AI and the entity, not just the mesh:

| State | Distance | What it is | Cost |
|---|---|---|---|
| **Low-res bulk** | > 40 m | No entity at all. Cheap mesh (~2,000 polygons, 29 mesh variants, 300,000-polygon total budget) with **all animation bones** and a basic reaction system. Thousands of these. | ~25 µs CPU |
| **Puppet bulk** | 12–40 m | Real NPC visual mesh (up to 20,000 polygons) as an entity, but most components OFF; behaves with low-res logic. High visual quality, cheap brain. | ~150 µs CPU |
| **Autonomous bulk** | < 12 m | Full NPC entity, all components ON, full Havok physics, still owned by its shepherd. **Hard cap: 40.** | Costly — the ~100:1 cost factor against low-res is the whole design |

- **The caps are the design:** 40 real AIs and 120 high-resolution models, total, supporting scenes of 10,000 crowd NPCs. Legacy Assassin's Creed constraints were ~100 NPCs / 20 civilians; Unity's typical dense scenes ran ~5,000, peaking at 10,000 for the king's beheading set piece.
- **Recycling = pooling + swapping.** Full NPC entities and high-res meshes are pooled, never created/destroyed per transition. When a bulk crosses into autonomous range, the system finds the best-matching pooled entity, reapplies color, teleports it to the low-res bulk's position, and matches hats and props — the swap is invisible because the low-res mesh kept **all animation bones**, so pose continuity survives the exchange. On the way out, modified variables are reset and the entity returns to the pool for the next bulk.
- **Physics is tiered too:** only autonomous bulks run Havok. Puppets and low-res bulks collide via a cheap 2D partition map.
- **Shepherds own the state, entities are interchangeable.** The persistent identity (position, appearance tags, behavior state, path) lives in the shepherd's bulk record; the expensive entity is a rented body. That inversion — state cheap and permanent, fidelity scarce and recycled — is the transferable idea.

## Claim grades (reel vs record)

| Reel claim | Grade |
|---|---|
| Ubisoft put 10,000 NPCs on screen simultaneously in AC Unity | **Verified, with fine print** — Ubisoft's own figure, but it was the peak set piece (king's beheading); typical dense missions ran ~5,000. The reel states the peak flat, as if it were the norm. |
| Using only 40 complete AIs | **Verified** — the autonomous cap is exactly 40 in Cournoyer's slides ("Max of 40"). The reel omits the second cap: 120 high-resolution models. |
| The technique is called "AI Recycling" | **Verified** — it is the literal title of Ubisoft's GDC 2015 talk. The system itself is the Bulk system; "AI recycling" names the pooling/swap discipline. |
| Three complexity levels by distance | **Verified** — Low-res / Puppet / Autonomous, thresholds >40 m / 12–40 m / <12 m, exactly as stated. |
| Above 40 m: ~2,000-polygon models, simplified behaviors | **Verified** — ~2,000 polygons (up to 1,700 per the metrics slide), basic reaction system, no entity. |
| Above 40 m: "skeletons with only the bones" | **Partly true, glossed wrong** — the low-res mesh keeps **all animation bones**; that full bone set is precisely what makes the swap to a full entity pose-continuous. The simplification is in the mesh and the logic, not the rig. |
| 12–40 m: higher-resolution models, some components disabled, called "Puppet" | **Verified** — real NPC visual mesh, most components OFF, low-res behavior; "puppet" is Ubisoft's own term. |
| Below 12 m: full AI + Havok physics | **Verified** — autonomous bulks run full Havok; the lower tiers use a 2D partition map instead. |
| Transitions via Object Pooling, reusing pre-instantiated entities, preserving position and visual characteristics | **Verified** — pooling plus best-match swap: reapply color, teleport to position, match hats/props. |
| Caption: "Bone Remapping" as a named component | **Partly true** — pose continuity across the swap is real and load-bearing, but "bone remapping" is the creator's label, not a term in Cournoyer's deck; the documented mechanism is the full-bone low-res rig plus entity matching. |
| Follow for more game engineering | **Mild funnel, flagged** — a plain follow CTA, no comment-keyword bait, no gated sequel; the reel delivers the complete explanation it promises. The primary source (GDC talk) is public and is where this skillset takes the numbers from. |

## License verdict

- **No artifact to license.** This is a published conference technique (GDC 2015), not a tool, model, or asset pack. Ubisoft's implementation and assets are proprietary and are not touched; the pattern — distance-tiered AI states, pooled full-fidelity entities, shepherd-owned state — is general engineering knowledge, free to reimplement clean-room.
- **No code, no weights, no download.** Nothing to pin, hash, or vet. The only obligation is honesty in attribution when the numbers are cited (Ubisoft / Cournoyer, GDC 2015) and never presenting 10,000 as a typical figure.

## Egress map

- **Nothing leaves the machine.** No hosted demo, no service, no telemetry — the technique is local simulation architecture. The reel itself is the only network object, and it was read, not uploaded to.
- **Funnel:** a follow CTA only. Refused as a source in favor of the GDC deck; nothing gated.

## Hardware / seat constraints

- The system was built for 2014 consoles (PS4/Xbox One, 900p/30 fps target) — the budget numbers (~25 µs low-res, ~150 µs puppet, ~30 MB per shepherd, crowd ≈ 5% of RAM) are a floor, not a ceiling, for any modern seat.
- The binding constraint is never the cheap tiers; it is the **full-fidelity cap** (40 autonomous). Any Ronin implementation sizes the cap from measured per-entity cost on the target seat, the same way the 40/120 pair was sized — never from the headline crowd count.

## What Ronin already has vs the gap

- **HAVE — the 3D/character lanes:** `agent-blender-scene-builder`, `bob-rattle-3d-engine`, `humanoid-3d-character`, `limbkit-blender-limbs`, `video-to-mocap-rig`, `scene-as-code-vfx`. Characters can be built, rigged, and animated locally; none of them addresses *thousands* of characters at once.
- **HAVE — the agent-fleet architecture:** Kingmaker routing over Hermes/OpenBot, brain pinning per level, the swarm as last line. The fleet already tiers by capability — but the tiering is by task routing, not by a recycled full-fidelity slot with cheap stateful puppets underneath.
- **GAP (real):** no Ronin method file records **mass-agent LOD** — neither for crowd characters in the 3D lanes (a Hoid scene with a living crowd is currently 10,000 full characters or nothing) nor, more valuably, for the agent fleet: a discipline where a fixed pool of full brains is recycled onto whichever sub-agents are currently "near the player" (in the user's focus, holding a live task), while the thousands of background watchers/monitors run as puppets — stateful, scripted, near-free — under a shepherd that owns their state. The watch crons and lane checkers already behave like puppets; nobody has written the rule that says so, sized the autonomous cap, or defined the swap.
- **NOT A GAP:** Ubisoft's implementation, assets, or the AC Unity numbers themselves. The pattern is the capability; the numbers are a 2014 console budget to re-measure, not inherit.

## Sovereign recipe

1. **Absorb the tiering pattern as the mass-agent standard.** Any Ronin system with many agents/characters defines three states up front: **autonomous** (full brain/entity, hard cap sized by measurement), **puppet** (full presentation, cheap scripted behavior, most components off), **low-res** (state record only, basic reactions, no entity). Distance is whatever "near the player" means in that system — meters in a scene, focus/recency/task-liveness in a fleet.
2. **State lives in the shepherd, fidelity is rented.** The persistent record (identity, position/task, appearance/context tags, history) is cheap and permanent; the expensive body — full NPC entity or full LLM brain session — is pooled and swapped onto whichever record crosses into autonomous range, with continuity carried by the record (pose in a scene; context summary + task state in a fleet), never by the body.
3. **Size caps from measured cost, publish the ratio.** The 40/120 pair came from a ~100:1 cost factor. Every Ronin implementation measures per-tier cost on its seat and states its caps the same way — "N full, M presentational, unbounded state-only" — and never advertises the low-res count as if it were full agents. 10,000 was the peak; say peak when it's peak.
4. **Keep the full skeleton on the cheap tier.** The low-res bulk's all-bones rig is what made swaps invisible. The fleet analog: puppet records carry the complete state schema (same fields, same IDs) as autonomous ones, so promotion is a swap, not a migration.
5. **Refuse:** citing 10,000 as typical; the "only the bones" gloss (the rig is complete — that's the trick); any implementation that creates/destroys full entities per transition instead of pooling; and treating the follow-CTA reel as the source when the GDC deck is public.

## Available connectors

- [Instagram](/opt/hatch/connectors/instagram/CONNECTOR.md) for reading the source reel and checking the returned permalink against the requested shortcode.
- Primary source: François Cournoyer, "Massive Crowd on Assassin's Creed Unity: AI Recycling," GDC 2015 (deck text via archive.org; talk in the GDC Vault). Cite the deck for numbers, never the reel.

## Alternatives for better results

- For crowd *movement* quality (lanes, flocking, stuck-escape) rather than crowd *scale*, tiering alone is not enough — pair this with behavior rules for the cheap tiers; the puppet/low-res logic is where a crowd looks alive or looks like furniture.
- Before building a fleet-tiering implementation, measure what a "full brain" slot actually costs per concurrent task on the target seat — the autonomous cap is an empirical number, and inheriting Ubisoft's 40 would be exactly the unmeasured-claim failure this library exists to prevent.
