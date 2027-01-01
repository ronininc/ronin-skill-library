# Open UI Interaction Reference — Proven App Interactions as Agent-Readable DESIGN.md Guides

Distilled from @alassafi.ai (Ahmed Alassafi | AI Automation) reel DhlCX5mKI-Q (posted 2026-12-30, permalink verified against the shortcode before anything was read; full stored transcript and on-screen text read). The reel presents 21ar/open-ui ("Open UI"), a public GitHub library of recorded UI interactions from major consumer apps, each shipped with a DESIGN.md guide written for AI agents, plus an AI.md that prescribes how an agent should use the collection. The repo itself was vetted directly (GitHub API + file reads, 2027-01-01), not taken from the reel.

## Claim grades

- Repo exists at github.com/21ar/open-ui, created 2026-12-21, public, LICENSE file present: **verified**. License is **MIT** (GitHub API license field + LICENSE file in the tree).
- "Over 5,900 stars": **verified, now understated** — 7,059 stars and 775 forks at vetting (2027-01-01). The reel's number was accurate at filming.
- "2,400+ UI interactions from 500+ apps": **partly true** — the figure is the repo's own (README headline, APPS.md catalog of 671 lines, library/by-app tree, guides/references tree all consistent with a catalog of that shape), but the exact counts were not independently enumerated entry by entry; treat them as the maintainer's stated counts with structure corroborating.
- "Every interaction comes with a guide that tells the agent what you tap, what moves, and what changes": **verified in substance**. A sampled per-interaction DESIGN.md (Bevel personality picker, guides/references/1641945550/DESIGN.md) carries a Behavior section (trigger, gesture, what animates, in what order), a tag line (gestures, patterns, effects), and a Video observations table (sampled timestamps, mean brightness, sampled colors, which interval to review first). AI.md prescribes the agent workflow: find a reference by app or tag, read the app guide, read the entry guide, inspect the actual frames, adapt to the target's own components and tokens, test touch, keyboard and reduced motion.
- "#1 in UI & design systems": **unverified vendor claim** — the badge is an Upstar (upstar.dev) ranking card embedded in the README, a third-party ranking service's placement, not an independent award.
- "The open-source version of Mobbin": **partly true** — a fair functional analogy (Mobbin is the paid UI-pattern reference library designers study; this is a free MIT-licensed pattern library with recordings), not a literal equivalence: coverage, search and curation depth were not benchmarked against Mobbin.
- "Trusted by teams at Pentagram, Airbnb, and Spotify" (site copy in the reel): **unverified vendor claim** — no evidence offered or found; standard social-proof copy.
- Site copy "Over 600,000 shipped screens" (on-screen in the reel): **unverified vendor claim**, and internally inconsistent with the 2,400-interaction headline — screens and interactions are different units, and the site copy inflates. Flagged as the reel's internal inconsistency.
- "Give the agent the repo and it builds that exact same mechanism into your app": **partly true** — the agent workflow is real and the guides are genuinely agent-shaped, but the reel demonstrates browsing and guide-reading only; no end-to-end build is shown, and output quality depends on the agent and the target codebase. "Exact same" is creator hype; the repo's own AI.md says *adapt* the pattern to existing components and design tokens.
- The caption's comment-"REPO" keyword funnel (comment for a DM'd "guide"): **ad mechanism, flagged and refused**. The repo is free and public; nothing about using it requires the funnel. The reel is creator self-promotion for a free artifact, not a paid product ad.
- "Steal the design of the world's biggest apps": **false as stated as a license**. MIT covers the repo's own code, guides and recordings as a collection; the depicted apps' designs, assets, branding and copy remain those companies' IP. Interaction *patterns and mechanics* (a drag that settles with spring resistance, a success state that pulses) are ideas to adapt; wholesale cloning of a named app's screens is not licensed by this repo.

## The method — reference-first interaction building

1. **Start from the interaction, not the blank canvas.** Name the moment being built (a save confirmation, an onboarding picker, a like, a drag-to-set value) before writing any UI code.
2. **Pull two references.** One close match for the interaction, one that handles a different constraint (per AI.md). Prefer the same input method (touch vs pointer vs keyboard) and surface size as the target.
3. **Read the DESIGN.md anatomy.** For each reference extract: the trigger, what stays anchored, what moves, the gesture grammar (drag / tap / scrub / slide), the pattern tags (mascot, success state, gamification), the settle behavior, and the sampled timing/color observations — review the interval the guide flags as having the largest change first.
4. **Watch the recording, don't just read the guide.** Scrub it; estimate start, peak and settle times. The guide is an index into the recording, not a substitute for it.
5. **Adapt, never transplant.** Rebuild the mechanism in the target's own components and design tokens. The borrowed thing is the *behavior* — timing, easing, anchoring, state change — not the source app's assets, copy or branding.
6. **Test the three input lanes.** Touch, keyboard, and reduced-motion. A pattern that only works with a pointer, or that ignores reduced motion, is not adapted yet. (This is AI.md's own closing gate, and it matches Ronin's standing reduced-motion fallback rule for site work.)
7. **Show what changed and cite the references used** — AI.md requires linking the examples; keep that receipt with the build.

## Stack-first verdict

Ronin already files the component side: **direct-manipulation-portfolio** holds ten built tactile components, and **s-tier-web-stack** grades web tooling. What no filed skill held was the *reference corpus* side — a vetted, agent-readable library of how proven apps actually move, consulted before building. That is the gap this fills, for the website/CRM product line, the Launcher and Kingmaker surfaces, and any client UI work. The repo is also a live instance of Ronin's own tool-wiring doctrine run by someone else: a capability (interaction design knowledge) packaged as files an agent reads natively (AI.md + per-item DESIGN.md + a JSON index), which is the shape Kingmaker skills already take.

## Sovereign recipe

Clone the repo locally (MIT; ~5.25 GB with recordings — budget the disk, or sparse-checkout `guides/`, `browse/` and `AI.md`/`APPS.md` and pull recordings per reference). Zero runtime egress: it is a static file library, no service, no account, no phone-home. Wire it as a Kingmaker reference source for UI tasks: the agent reads AI.md's workflow, pulls references by tag from guides/index.json, and adapts under step 5's rule. On ronininc.org surfaces, all behavior still ships as external .js under the CSP `script-src 'self'` rule with a reduced-motion / low-power fallback — the reference informs the motion design; it does not change the delivery law. First proof that would count: one Ronin surface interaction (e.g. a Launcher or site success state) rebuilt from a named reference, with the reference cited and the touch/keyboard/reduced-motion gate passed.

## Refused

- The comment-"REPO" funnel and the creator's gated "guide" — the artifact is public; take it from the repo.
- The "steal" framing as practice: no Ronin surface clones a named app's screens, assets or branding from these recordings. Patterns and mechanics only.
- The vendor numbers (600,000 screens, trusted-by logos, #1 badge) — none of them ride into Ronin copy.

## Walls

- Counts are maintainer-stated; the catalog was structurally corroborated, not census-counted.
- Recordings are other companies' shipping apps: reference use is the lane; IP in depicted designs is not cleared by the repo's MIT license.
- The repo was nine days old at the reel's posting (created 2026-12-21) — young, single-owner-shaped; pin a commit if a build depends on a specific guide, because the catalog is moving fast (pushed 2026-12-28).
- A reference library improves taste and timing; it does not prove the adapted result is good. The proof gate is the built surface passing step 6, not the citation.
