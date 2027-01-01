# Hermes Agent Spend-Capped Fan-Out — v1.1.1 Governance Features, Graded

Distilled from @aicoachtyshane (Ty Shane | AI Coach | AI Agent Team Integrator) reel DhmaNLBTpq4 (posted 2026-12-30 20:52:24, permalink verified against the shortcode before anything was read — returned url `https://www.instagram.com/reel/DhmaNLBTpq4/` matches exactly). 63.8s talking-to-camera reel, 522 plays / 1 like / 1 comment at intake. Caption, full stored transcript and on-screen text read via media-understanding; video file not downloaded. This is a creator funnel reel about a real upstream release — the release itself grades clean, the framing around it does not.

## Claim grades

- Hermes Agent v1.1.1 exists, by Nous Research, as a patch release rolling up 45 merged PRs, 275 non-merge commits, 604 changed files, +46,447 / −4,354 lines, 30 closed issues since v1.1.0: **verified** — NousResearch/hermes-agent GitHub release v1.1.1 (released 2026-12-24, measured at commit 4f19896848cf), corroborated by independent release trackers.
- (1) Rolling-window subagent queues with a hard spend ceiling: **verified** — the release window includes queued subagent fan-outs (`delegation.max_tasks_per_call` may list more tasks than run at once, slots capped by `max_concurrent_children`, tasks may carry a `key`, a spend ceiling stops starting queued work, `fail_fast` cancels the rest of a group after a failure).
- (2) Real browser + logged-in profile picker for real-profile browsing: **verified** — Settings → Browser lists installed browsers and their profiles; `browser.real_profile_browser` / `browser.real_profile_pin` fix the choice in config; `hermes browser profiles` prints the same list.
- (3) Desktop prompt-cache miss view showing where tokens leak and why: **verified** — `/context` and the Desktop cache pill open a drilldown built from the request the provider actually received: what changed, which scope/upstream was involved, where a counter was simply not reported.
- (4) Video and audio attachments stay available across later turns: **verified** — the newest message's clip is re-sent from the kept copy on later turns, after `--resume` and across gateway restarts; models that accept video get the real file rather than still frames.
- (5) Gateway mobile sign-in fix restoring iOS and Android with no phone app update: **verified** — this is the release's stated reason to exist. v1.1.0's gateway put the login id in the sign-in/refresh response body, where the already-shipped apps could not read it (Android failed at sign-in, iOS stuck after its first token expired); PR #175946 moves it to a response header. Updating the gateway alone restores the installed apps.
- "Run `hermes update`" / grab the latest build on GitHub, across Desktop, CLI, Docker and Cloud: **verified** as the vendor's upgrade route for that tag — with the supersession wall below.
- Advertisement / funnel flag: **this is a lead funnel, not a neutral news post.** The reel ends "Comment HERMES and I will send you the release link and the v1.1.1 update checklist" (on-screen text adds a "secret kit"). The release link is a public GitHub page; nothing in it needs a comment to reach. The author's business is AI-coach lead generation ("Replace Your First Employees with AI In Less Than 7 Days — Click Link In Bio"). The funnel is flagged and refused; the underlying release claims were graded against Nous's own record, not the creator's word, and they held.

## The method — what is actually transferable

1. **Spend ceiling as a queue gate, not a post-hoc bill.** A fan-out call may name more subagent tasks than may run at once. Tasks queue in a rolling window under `max_concurrent_children`; each task may carry a key; a hard spend ceiling stops *starting* queued work when hit — the bill stops before it spikes because unstarted work never spends. `fail_fast` cancels the rest of a group on first failure instead of letting siblings burn to completion.
2. **Cache misses must explain themselves.** A cache hit/miss counter alone is a leak you can see but not fix. The inspector is built from the request the provider actually received and names the miss reason (e.g. prompt prefix changed) — the rule: never report a token-waste number without the mechanism that caused it.
3. **Attachments persist across turns.** Media handed to an agent in turn 1 stays addressable in later turns, across resume and gateway restart, and reaches video-capable models as the real file, not still-frame substitutes.
4. **Gateway-side fixes beat app-update fixes.** When a shipped client breaks against a new gateway, prefer the fix that restores the installed clients (here: move one field from body to header) over forcing every user through an app update.

## Stack-first check

- Hermes is already Ronin's own stack, not a discovery: stack law (2026-12-20) makes Kingmaker + Hermes agent + OpenBot the preconfigured base in the Launcher, Hermes as helper under Kingmaker review, OpenBot swarm last line only. The Studio runs Hermes + OpenBot today. Credit what exists: this reel teaches Ronin nothing about *whether* to use Hermes.
- What was unfiled is the v1.1.1 governance surface as an operating method for that existing seat: no library entry carried the spend-ceiling/rolling-queue pattern, the cache-miss-reason inspector discipline, or a Hermes version-update checklist. Token discipline and billing-integrity are standing owner doctrine (Dec 19/26) but were filed as conduct rules, not as a callable Hermes configuration method. That configuration method is the gap this skill fills.
- Cross-reference — real-profile browsing is already graded: ego-lite-shared-browser refused session inheritance as a default (credential-equivalent access, no allowlist/approval gate/ledger) and ruled per-site per-task grants only, on a dedicated profile. Hermes's profile picker is the same surface in a different artifact and inherits that verdict unchanged; the picker existing is not permission to browse from the owner's daily logged-in profile by default.
- No prior intake of @aicoachtyshane or of Hermes Agent v1.1.1 exists in the library, memory, or workspace (searched by handle, product and version before grading). Muse Glimmer 1.5 was filed as a candidate Kingmaker/Hermes *brain* (muse-glimmer-1-5-local-brain) — a different layer from this harness release.

## Sovereign recipe — applying this in the Ronin stack

- Hermes stays where stack law puts it: helper under Kingmaker review, never the governance head. Kingmaker sets the ceiling; Hermes's queue enforces it locally.
- On any Hermes seat that fans out subagents: set `max_concurrent_children` deliberately (not the default by inertia), give every fan-out task a `key`, set the spend ceiling before the run starts, and use `fail_fast` for groups whose siblings are worthless after a first failure. A fan-out with no ceiling set is an ungoverned run — report it as such.
- Use the cache inspector as the first stop on any token-waste complaint on a Hermes seat: read the miss reason from the provider-received request before changing prompts, models, or pins.
- Real-profile browsing only under the ego-lite rule: per-site, per-task grant, dedicated profile, never the owner's daily profile as a standing default.
- First proof owed: one Hermes seat on the Studio updated (see Walls — to the current stable, not to v1.1.1), a bounded fan-out run with ceiling + keys + fail_fast set, and the queue pausing at the ceiling on receipt — plus one cache-inspector drilldown naming a real miss reason. Fixture or config-read proof is fixture-grade.

## Refused

- The comment-"HERMES" funnel and the "secret kit": a public GitHub release does not get gated behind a creator's DM list, and Ronin does not route its own stack updates through a third party's lead magnet.
- Real-profile / logged-in-session browsing as a default posture (see ego-lite verdict above).
- Treating a creator reel as a release source: grades here rest on NousResearch's own release record; the reel is the pointer, never the evidence.

## Walls

- **Already superseded at intake.** v1.1.2 shipped 2026-12-27 — three days *before* this reel was posted — rolling up 343 PRs since v1.1.1. Anyone following the reel literally installs a stale patch. The update order is: go to the current stable, and read v1.1.1 only as the window that introduced these features.
- **Curated notes deferred.** Nous states full curated release notes for the v1.1.0→v1.1.1 window ship with v1.2.0; the per-feature grading above rests on the release body plus the individual PRs, not on a finished vendor changelog.
- **Ceiling stops starts, not spends in flight.** The spend ceiling prevents queued work from starting; tasks already running when the ceiling hits are not retroactively free. Size the rolling window accordingly.
- Hermes is a third-party harness (Nous Research) that Ronin runs, not a Ronin artifact: its release cadence, defaults and egress are the vendor's until a seat-local run proves otherwise.
