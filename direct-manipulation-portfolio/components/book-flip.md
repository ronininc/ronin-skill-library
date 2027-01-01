# Book Flip

Back to [SKILL.md](../SKILL.md).

## What the visitor sees and does

Books stand on a shelf, spines out, like a library wall. Hovering pulls one book off the shelf — it leans out and turns so its cover faces the visitor. Clicking flips the book open: the cover swings wide and the book unfolds into a full open page — the actual content (a story, a case study, a chapter) laid out to read. Closing returns it to the shelf. It is the record wall's literary sibling: browsing physical objects that open into reading.

## Interaction mechanics

- Three states: shelved, presented (hover — pulled out, cover forward, slight tilt and shadow), open (clicked — cover rotated open, pages revealed, book scaled up to reading size).
- The open is the showpiece: the cover rotates on its spine hinge in 3D while the whole book grows and centers, ending as a flat readable spread.
- Pages inside can turn with their own hinge flips if the content has multiple spreads.

## Implementation approach

- DOM + CSS 3D transforms: the book is a preserve-3d structure — spine, front cover (hinged with `transform-origin` on its left edge), page block, and back cover.
- State changes are class toggles with staged transitions: pull-out first, then hinge, then scale — sequencing the phases is what sells the physicality. A tiny JS state machine keeps the phases honest.
- The open "page" content is real HTML inside the page face, so text stays selectable and accessible once open; before opening, keep it out of the tab order.
- Close on a visible close control, on Escape, and on clicking outside the book.

## Performance and mobile cautions

- Cheap to render (transforms on a handful of elements); the cost is content weight — don't load every book's full text until it's opened.
- On touch: first tap presents, second tap opens — same two-step pattern as the record wall.
- Fallback: for reduced-motion visitors, skip the hinge — clicking a book simply shows its page as a normal article panel below the shelf. The reading must never depend on the animation.

## When to use it

Writers, publishers, studios with case studies, and any portfolio where each piece is a *story to be read* rather than an image to be seen. Pairs naturally with the record wall on the same site (music shelf + book shelf), but don't run both on one page. Wrong for short-form content — a book that opens onto two sentences breaks the promise.
