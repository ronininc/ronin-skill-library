# Direct-Manipulation Portfolio

## Purpose

A library of ten tactile, physics-feeling interface components for portfolio and marketing sites, drawn from Charles Liu's reel "10 portfolio components that hit different" (posted 2026-12-02). Reach for this skill when building or upgrading a portfolio or marketing site section where the visitor should *touch* the work — grab it, drag it, hover it off a shelf, scroll it apart — instead of just reading about it. Each component lives in its own reference file under `components/` with interaction mechanics, an implementation approach, and performance cautions.

## The principle: direct manipulation

Every component in this set runs on one idea, named by the creator: **direct manipulation**. The visitor grabs, drags, hovers, and scrolls the interface itself, and the interface responds physically — things lift, ripple, scatter, tear, flip, and settle as if they had mass and texture. The rules that make it work:

- **The pointer is a hand, not a cursor.** Hover is contact, drag is grip, release is letting go. Effects track the pointer's position and velocity, not just its clicks.
- **Motion has physics.** Elements ease, overshoot, and settle. Nothing teleports; transitions carry momentum so the visitor feels weight.
- **The content is the interface.** The photo ripples, the record slides out of its sleeve, the headline's flowers scatter. There is no separate "interactive widget" chrome — the portfolio pieces themselves are what moves.
- **Scroll is a force.** Scrolling drives morphs, tears, and camera moves; the page responds to scroll velocity and position the way it responds to the pointer.
- **Restraint sells it.** One or two direct-manipulation moments per page outperform ten. Pick the component that matches the content (records for music work, books for writing, a walkthrough for spaces) and let the rest of the page stay quiet.

## The components

1. [Dot-Matrix Reveal](components/dot-matrix-reveal.md) — a hero image resolves out of a field of glowing dots, like a picture developing in particles.
2. [Liquid Distortion](components/liquid-distortion.md) — drag across a photo and it behaves like liquid, rippling under the cursor and settling back flat.
3. [Particle Morph](components/particle-morph.md) — a sculpture built from particles bursts apart on scroll and reforms into a new shape.
4. [Record Wall](components/record-wall.md) — a shelf of records; hovering lifts one off the shelf, clicking slides the vinyl out of its sleeve.
5. [Rift Transition](components/rift-transition.md) — scrolling collapses the current section into thin cracks of pixels that tear open into the next page.
6. [Floral Scramble](components/floral-scramble.md) — flowers layered over a headline scatter away from the cursor as it approaches.
7. [Grid Collage](components/grid-collage.md) — a portrait cut into a grid of tiles that keep flipping to reveal other designs behind it.
8. [Book Flip](components/book-flip.md) — hovering pulls a book off a shelf; clicking flips it open into a full readable page.
9. [Warped Grid](components/warped-grid.md) — a wireframe grid behind the hero bends into a gravity well around the cursor and pulses.
10. [Walkthrough Zoom](components/walkthrough-zoom.md) — the camera flies through a window into a house; each control walks the visitor into the next room.

## How to use a component

- Read the component's reference file before building; it covers what the visitor sees and does, the mechanics, an implementation approach, and when the component earns its place.
- Build the smallest version that produces the physical feeling, then tune the physics (stiffness, damping, settle time) by hand — the feel is the feature.
- Ship the fallback with the effect, never after it (see cautions).

## Standing cautions (Robbie's rules — apply every time)

- **External JS only on ronininc.org.** The site serves `script-src 'self'` with no `'unsafe-inline'`, so any behavior written as an inline `<script>` block is silently refused by browsers — the code looks perfect and never runs. Every one of these effects must live in an external `.js` file loaded from the site itself. Verification of any interactive change is a live browser click test against the served page and its headers, not a source-code read.
- **Heavy effects need a low-power exit.** These are GPU- and CPU-hungry effects, and mobile performance is their known weak point (the reel's own comments raise it). Every component ships with a reduced-motion / low-power fallback: honor `prefers-reduced-motion`, detect weak devices and small viewports, and degrade to a static image, a simple fade, or a plain link rather than a janky animation. A visitor on a phone should get a clean, fast page — never a stuttering one.

## Available connectors

- Related skills: `muse.skill_search`. Site work on ronininc.org also follows the local AI search ranking skill's page rules where the section is a public marketing page.
