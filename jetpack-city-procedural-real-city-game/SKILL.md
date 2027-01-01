---
name: jetpack-city-procedural-real-city-game
description: Jetpack City (dannomayernotabot/jetpack-city, MIT) — a browser game that streams OpenStreetMap/Overture tiles and procedurally builds a traversable real city (bike/scooter/jetpack, Three.js/WebGL2) while you ride, plus its one-prompt agent workflow for adding a hand-finished city (landmarks modelled, sights checked against photos/open data, two clean verification rounds, PR). Distilled from @keeran.ai reel Dha4W_PxIfO (2026-12-26, permalink verified, full transcript + on-screen text read, repo README vetted 2027-01-01). Use when building a real-place browser scene, a map-data digital-twin playground, or an agent-add-a-place pipeline for Ronin surfaces.
---

# Jetpack City — Procedural Real-City Browser Game

## Source

Distilled 2027-01-01 from @keeran.ai (Keeran Jagadesan) reel
Dha4W_PxIfO — permalink verified: the CLI returned one post whose
`url` is exactly `https://www.instagram.com/reel/Dha4W_PxIfO/`.
Posted 2026-12-26 09:23, 25 s, 6,544 plays / 114 likes / 53 comments
at fetch. Full stored transcript and on-screen text read; the repo
itself (dannomayernotabot/jetpack-city) was read on GitHub the same
day — that repo read, not the reel, is the authority for the grades
below. Prior @keeran.ai intakes in the record (legal-templates,
World Monitor) are different projects; this is a new encounter.

Caption (paraphrased): comment "GTA" for the sender to send the
project; the poster flew a jetpack over Baltimore and rode a bike
through Seattle; the code is open so you can give it to Claude and
build on it; getting friends into the same map is what he would try
next. Map data credited to OpenStreetMap contributors and Overture
Maps — that credit matches the repo.

## Claim grades

- **"Claude just turned the entire map of the United States into
  GTA" — false as stated.** The repo is Jetpack City: ride a bike or
  scooter, or fly a jetpack, through a real city in the browser.
  There is no GTA gameplay (no cars to steal, missions, police,
  weapons) and no prebuilt entire-US map. What exists: Seattle and
  Steamboat Springs, CO hand-finished; New York and Detroit early
  versions; everywhere else the game procedurally builds streets,
  hills and buildings from open map data while you ride, and any
  city/address is searchable. The mechanism (any US place,
  generated on the fly) is real; the headline compresses it past
  truth. Authorship is also compressed: commits shown on screen are
  by dannomayernotabot with Claude as co-author — a human-led,
  agent-assisted project, not "Claude turned…".
- **Jetpack over Baltimore / bike through Seattle — verified in
  substance.** Both modes and both places are in the reel footage;
  Seattle is the repo's flagship detailed city (Space Needle, Pike
  Place, Lumen Field, Ballard Locks). Baltimore would be a generic
  procedurally generated city, not a hand-finished one — the reel
  does not say that.
- **Open source, MIT license — verified.** GitHub repo is public,
  LICENSE is MIT, code is TypeScript / Three.js / WebGL 2. Map and
  asset data keep their own licenses (OSM/Overture ODbL, USGS
  public domain, Poly Haven / ambientCG CC0, Microsoft Rocketbox
  MIT, and more, all listed in the README).
- **"Only three stars, and I'm one of the three" — verified at
  reel time, stale now.** 3 stars was plausible on 2026-12-26 (repo
  created 2026-12-23); at vetting on 2027-01-01 the repo showed
  6–8 stars and 4–8 forks across crawls, 1,165 commits, no releases.
  A three-day-old repo, single named author — early, not established.
- **"Give it to Claude and build whatever you want" / add your own
  city with one prompt — verified, and broader than stated.** The
  README's add-a-city flow is one copied prompt to *any* AI coding
  agent (Codex, Cursor, Claude Code, Gemini CLI, Copilot named);
  a plain chat cannot do it. The agent clones the repo, follows
  `cities/README.md`, models landmarks, checks sights and ordinary
  streets against real photos and open data, keeps fixing until
  two fresh rounds find no obvious flaws, shows the user pictures,
  asks for their OK, and opens a PR. Claude-only framing is the
  reel's, not the project's.
- **"Use this to make it multiplayer and play with your friends" —
  unverified / speculative.** No multiplayer exists in the repo or
  README; it is the poster's suggestion for what a builder could
  attempt, presented in the reel with the same confidence as the
  shipped features. Do not file it as a capability.
- **Example prompt shown on screen ("Start a Seahawks game at
  Lumen Field when the rider comes near") — verified as an example
  of the agent-commit pattern** (a commit co-authored by Claude);
  it demonstrates scripted place-triggered events, not a shipped
  game mode.
- **Funnel flagged.** Follow + comment "GTA" to receive the project
  by DM, for a project that is public on GitHub with its URL on
  screen in the reel itself. The gate is engagement, not access.

## The system, distilled

1. **Streamed open-data city generation.** The world is not
   modelled or shipped: vector map tiles (OpenStreetMap via
   OpenMapTiles/OpenFreeMap), building outlines/heights/uses from
   Overture Maps, terrain heights (Terrain Tiles / Mapterhorn),
   and local open-data packs (trees, transit, walls, freeway lanes
   for Seattle) are fetched as the rider moves and extruded into
   Three.js geometry — streets, hills, buildings — at ride time.
   Fallback is explicit: if Overture is unreachable, the street
   map alone has to do.
2. **Two fidelity tiers.** Generic generation gets you anywhere;
   a hand-finished city pack gets you landmarks, measured houses,
   signs and place-triggered events. The gap between the tiers is
   named honestly in the README ("only a few feel like the real
   place").
3. **Traversal as the interface.** Bike, scooter (15 mph, Shift
   lifts the limit), jetpack (J toggles, Space climbs, Q sinks),
   on foot controls reduced to WASD/arrows plus landmark list (L),
   city switch (C), time/weather (T), first/third person (V), a
   searchable large map, and a link button that copies a link to
   exactly where you are — the share/deep-link primitive.
4. **One-prompt agent city-addition.** The contribution unit is a
   prompt, not a PR description: clone, follow the city README,
   verify against photos + open data, iterate to two clean fresh
   rounds, show pictures, get the owner's OK, open the PR. The
   project's scarce resource is named plainly: agent tokens —
   contributors are asked to spend theirs on a city they love.
5. **Privacy posture worth copying.** No cookies, no ads,
   aggregate-only visit counting (GoatCounter), search and ride
   locations never counted, local notes never leave the device —
   and a plain-language list of exactly which third-party services
   see your IP / map tiles / search text (Photon search, Wikipedia
   landmark suggestions, tile hosts). Egress is disclosed per
   service, not waved at.

## Egress map (if Ronin runs or forks it)

- Browser talks directly to tile, terrain, search (Photon) and
  Wikipedia services: they see the user's IP and which map parts /
  search text are requested. That is the design, disclosed in the
  README's Privacy section.
- A self-hosted copy with heavy traffic is expected to host its
  own tiles — the README says so. A Ronin deployment that skips
  that step leaks visitor geography to free shared services.
- No account, no sign-in, no cookies in the stock build.

## Stack-first check (Ronin)

- **Already filed, adjacent:** small-model-3d-scene-gen (text →
  self-contained Three.js scene), blender-anything-video-to-scene
  (phone video → measured Blender scene), agent-blender-scene-builder,
  sculta-headless-3d, reality-view-3d-scene, local-map-explorer.
  None of them streams real map data into a traversable city at
  runtime, and none carries an agent-add-a-place contribution
  workflow. This intake fills that gap; it does not duplicate them.
- **Composition match:** Kingmaker's doctrine — one plain-language
  ask, the agent does the work, proof rounds before the owner's
  OK, PR as the delivery — is exactly this repo's add-a-city flow,
  independently implemented. Outside validation of the pattern,
  not a missing Kingmaker piece.
- **Genuinely new to the library:** (1) the OSM/Overture →
  Three.js streaming generation recipe with its named fallbacks;
  (2) the two-tier fidelity model (generate anywhere, hand-finish
  where it matters); (3) the two-fresh-clean-rounds verification
  gate for agent-built places; (4) the per-service egress
  disclosure as a README section.

## Sovereign recipe

- Fork under MIT (code only; respect the ODbL data licenses and
  the per-asset terms in the repo's licenses file) or rebuild
  clean-room: OpenFreeMap/OpenMapTiles vector tiles + Overture
  buildings + a terrain source → Three.js extrusion, all static,
  no account, no backend.
- First Ronin use that would prove it: a Phoenix / Mesa traversable
  block pack — generate the city, hand-finish the few landmarks a
  Ronin proof reel needs, run the two-clean-rounds gate, and use
  the ride-through as a site/proof surface. That is a set built
  from public data on the visitor's own machine, not a render.
- Self-host the tiles before any public Ronin surface uses it;
  keep the per-service egress list in the page's privacy note.
- Refused: the reel's "GTA" framing in any Ronin copy (it is not
  GTA, and the name is Rockstar's), the comment-keyword gate for a
  public link, and filing multiplayer as planned work — it is an
  unbuilt suggestion, costed nowhere.

## Proof gates for any Ronin build on this

- [ ] City generates and is traversable in a current browser
      (WebGL 2), desktop and phone, from a cold load
- [ ] Landmark pack checked against real photos + open data,
      two fresh rounds with no obvious flaws, receipts kept
- [ ] Tiles self-hosted or egress list published per service
- [ ] Data-license attributions present (OSM, Overture, USGS,
      asset sources)
- [ ] No "GTA", no vendor/agent names in public copy
