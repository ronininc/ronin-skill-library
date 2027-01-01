# Single-Screen Drop Site — One Screen, Themed Gate, Everything in Overlay Panels

Distilled from @dimensions.fm (Dimensions FM) reel DhgaxzOqz82 (posted 2026-12-28, permalink verified against the shortcode before anything was read — returned url `https://www.instagram.com/reel/DhgaxzOqz82/` matches exactly). Full stored transcript and on-screen text read via media-understanding. A 35-second vendor demo: a presenter walks a screen recording of a concept album site for Don Toliver's *NITROUS*, then pitches the reusable template behind it. 116,602 plays, 5,286 likes, 3,422 comments at intake — the comment count is the funnel working, not organic discussion.

## Claim grades

- *NITROUS* is Don Toliver's album: **verified**. Sixth studio album, released 4 December 2026 on Cactus Jack / Donnway & Co / Atlantic, 16 tracks (Wikipedia, Apple Music, Hypebeast, all independent of the reel).
- "We built Don Toliver a custom site from scratch": **false as stated**. The caption itself carries the correction the speech omits: "Concept page. Not affiliated with Don Toliver." Toliver's official site (dontoliver.com) is operated by TITOL Retail, LLC per its own terms; no source shows Toliver commissioned or runs a Dimensions build. This is a speculative concept redesign presented in the grammar of a client case study — the headline claim is the ad, the disclaimer is the truth.
- The site design as shown (launch-control speedometer gate counting to ~211 MPH before entry, whole site one screen, visualizer playing behind the title, title flipping colour as the car moves under it on scroll, one menu holding Music / Videos / Shop / Tour / Texts / Links, vinyl sliding out of the cover in Music, videos one tap away, shop bag filling without leaving the page, Texts collecting fan phone numbers for SMS drop alerts): **verified as demonstrated** — all of it is on screen in the recording, not merely narrated. Whether Toliver's live official site behaves this way was not checked and is not claimed; independent coverage does corroborate a racing-game element on the official site in substance.
- "Turned it into a template anyone can use," named "Poppa" in the stored narrative (insert your own video and album title): **partly true / unverified vendor claim**. Dimensions is a real paid website builder for musicians (own site: Pro $10/mo or $75/yr, no free plan, custom domain, email + SMS, 50+ sections/widgets). Its public template list at vetting names nine full-site templates — Spotlight, Tabs, Horizon, Cover, Pop up, Gallery, iPod, Studio, Lyric Video — and none is named Poppa. The closest public match is **Pop up**: "One full-screen photo. Music, videos, shop and tour open on top" — i.e. the single-screen pattern itself is a real, shippable Dimensions template; the Poppa name and its exact availability are unconfirmed.
- Dimensions' own "Trusted by 10,000+ artists": **unverified vendor claim** — the vendor's site is the only source.
- Advertisement flag: **this is an ad**. Vendor demo for Dimensions FM ending in a comment-keyword funnel ("Comment SITE and I'll send you the link"). Every number in it is a vendor claim until reproduced.

## The method — the drop-site architecture

The transferable system is a site architecture for a single release / drop, not a page layout:

1. **Themed gate, not a loading spinner.** Entry is a short, on-theme ritual that performs the release's concept before any content: here a launch-control rev counter redlining to ~211 MPH. Rules: the gate is the concept in miniature (speed for a racing-themed album), it is brief, it ends by dropping the visitor straight into the work, and it must be skippable / reduced-motion safe — a gate that traps a returning fan is a wall, not a ritual.
2. **One screen is the whole site.** No page navigation. The hero (visualizer / video loop) plays full-screen behind the release title the entire visit; everything else is an overlay panel opened from one menu. The visitor never leaves the atmosphere to reach a sub-page.
3. **Scroll moves the hero, not the page.** Scroll drives the hero element (the car) under the fixed title, and the title flips colour as it passes — scroll as a force acting on the scene, with the typography reacting to what passes beneath it.
4. **One menu, six doors.** Music, Videos, Shop, Tour, Texts, Links — every job the release site has, named in the artist's vocabulary, all opening in place.
5. **Music panel with a physical object.** Opening the album slides the vinyl out of its sleeve — the catalogue presented as a thing handled, not a list of links.
6. **Commerce without exit.** Shop items (signed vinyl, CDs) add to a bag that fills on the same screen; checkout intent never breaks the one-screen spell.
7. **Capture is a panel, not a pop-up.** Texts: the fan gives a phone number inside the same menu system, in exchange for drop notifications — the list-building is a named destination the fan chooses, not an interruption.
8. **Templatise by substitution.** The build becomes reusable when exactly two things are swappable — the hero video and the album title — and everything else (gate, menu, panels, bag, capture) is fixed structure. A template with twenty knobs is a builder; a template with two is a drop machine.

## Stack-first check

- Ronin already sells website creation / maintenance hosting (product 4 of four), and ronininc.org is its proof catalog — the *business* is not new.
- The component mechanics are already filed: direct-manipulation-portfolio carries scroll-as-a-force, the record wall (hover lifts a record, click slides the vinyl out of its sleeve — the same physical-object move as step 5), and the walkthrough zoom. Brand-identity-animation and s-tier-web-stack cover adjacent site craft. None of those files the *architecture*: a gated, single-screen, overlay-panel drop site as one composed system. That composition is the gap this skill fills.
- No prior intake of Dimensions FM, the Poppa template, or Don Toliver exists in the library, memory, or workspace (searched by name and handle before grading).
- Ronin doctrine that binds any build: on ronininc.org all behaviour lives in external .js files (CSP `script-src 'self'`, no unsafe-inline), and heavy motion ships with a reduced-motion / low-power fallback from the start.

## Sovereign recipe

Build the same capability as a static, self-hosted Ronin template — no SaaS builder, no per-month rent, no fan data on a vendor's platform:

- One static page + external JS: themed gate (skippable, `prefers-reduced-motion` honoured), full-screen local video/visualizer hero, fixed title with a scroll-driven colour flip, one menu opening overlay panels for Music / Videos / Shop / Tour / Texts / Links.
- Music panel reuses the filed record-wall mechanics; shop panel links out to Ronin's own rails at checkout (the in-page bag is a cart state, not a payment surface); Texts/Links capture goes to the owner's own list (Resend / CRM lane), never a builder vendor's contacts silo — fan phone numbers are the artist's asset and do not live on rented ground.
- Swap surface for reuse: hero video + release title + palette only, per step 8.
- First proof owed: one Ronin release page (a Hoid / Ronin product drop) built on this architecture, live-browser click-tested against the served page and its CSP headers, gate timed, panels and bag walked end to end.

## Refused

- The Dimensions platform as a dependency: a rented builder holding the site, the domain surface, and the fan contact list is the lock-in Ronin's website product exists to replace.
- The case-study grammar: presenting a concept redesign of a famous artist's site as work built for that artist, with the "not affiliated" correction buried in the caption. Ronin proof pages show Ronin's own shipped work only.
- The comment-keyword funnel as a Ronin distribution method (filed as a funnel pattern in other intakes; Ronin's funnel endpoint is a conversation, not a keyword DM).

## Walls

- One-screen architecture serves one release, not a catalogue: an artist (or company) with deep archives outgrows six panels fast. This is a drop machine, not a general website.
- The gate is a first-visit device: repeat visitors need the skip / remembered-entry path or the ritual becomes friction.
- Full-screen video hero + scroll-driven motion is the heaviest class of page: mobile performance and the low-power fallback decide whether it ships, per the direct-manipulation cautions.
- SMS capture carries consent and messaging-law obligations the reel never mentions; a Texts panel is a compliance surface, not just a form.
