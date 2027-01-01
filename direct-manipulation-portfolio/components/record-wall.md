# Record Wall

Back to [SKILL.md](../SKILL.md).

## What the visitor sees and does

A shelf of vinyl records in their sleeves, spines and covers facing out like a crate-digger's wall. Hovering over a record lifts it off the shelf — it rises, tilts toward the visitor, casts a deeper shadow. Clicking it slides the black vinyl disc partway out of the sleeve, label showing. Clicking again (or moving away) slides the disc home and the record settles back onto the shelf.

## Interaction mechanics

- Three states per record: shelved, lifted (hover), open (clicked, disc out). Transitions between them are springy and slightly overshoot — the record feels like card stock and weight, not a fading div.
- The lift is a translate + slight rotate toward the viewer with a shadow that grows and softens as it "leaves" the shelf.
- The disc slide is a separate, slower motion with its own ease — heavy things move differently than light ones.

## Implementation approach

- Plain DOM and CSS 3D transforms handle this well; no canvas needed. Each record is an element with two children: sleeve (cover art) and disc (a circular element with a label, parked inside the sleeve with overflow hidden).
- State changes are class toggles; transitions use custom cubic-bezier curves approximating a spring (or a tiny JS spring integrator if the overshoot needs to feel exact).
- Z-index discipline: the lifted/open record rises above its neighbors; neighbors can nudge a few pixels apart on lift to sell the physical space.
- Keyboard and touch: focus does what hover does, tap does what click does — wire both from the start.

## Performance and mobile cautions

- This is one of the cheap components — transforms and shadows only. Keep shadow blur modest and artwork images right-sized; a wall of full-resolution covers is the real cost.
- On touch there is no hover: first tap lifts, second tap opens. Make sure the lifted state is reachable and reversible by tap alone.
- Fallback: for reduced motion, drop the spring to a short fade and let the disc slide be instant or omitted — cover and title remain readable as a simple grid.

## When to use it

Music portfolios, discographies, and any "collection of works" where each piece is an album-like artifact. Also adapts to books, game cases, or product boxes — anything that lives on a shelf and comes in a sleeve. Wrong for content that needs a dense list; this is browsing, not scanning.
