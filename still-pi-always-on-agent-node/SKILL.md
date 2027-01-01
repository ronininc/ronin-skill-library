# Still on a Pi — The Always-On Agent-Host Node (Agent Host ≠ Brain)

Distilled from @stilldesk.dev (Still) reel DhjH--xNJym (posted 2026-12-29, permalink verified against the shortcode — the returned post URL is exactly https://www.instagram.com/reel/DhjH--xNJym/; full stored transcript, on-screen text and the author's pinned setup comment read), graded against the vendor's own record: stilldesk.dev and the repo `github.com/andrei-m-code/still` (MIT, LICENSE file in root, created 2026-12-27 — two days before the reel — 257 commits / 30 releases / 2 stars at vetting on 2027-01-01), plus Raspberry Pi's own product brief for the Pi 5 price/power figures. The reel is a vendor demo for the author's own product: every performance number is a vendor claim until reproduced. Use when a "move your agent onto a cheap always-on box" pitch, a Pi/mini-PC agent-host proposal, or a vendor cloud-relay-for-agents claim reaches the board.

**Name collision, flagged first:** an unrelated project also calls itself StillDesk (YangBY-117/stilldesk, an MIT browser/desktop-automation MCP server). It is not this product. This skill is only about andrei-m-code/still at stilldesk.dev — "one window for all your coding agents: Claude Code, Codex, Antigravity."

## What it actually is

- **Still the app** is a free, MIT-licensed desktop window that runs Claude Code, Codex and Antigravity CLI sessions side by side, sorted by project, with files/Git/shells in the same window, a glow when a session waits for an answer or finishes, and session/weekly limit readouts. It runs the user's own CLIs under the user's own subscriptions; it supplies no model and no inference.
- **The reel's move** is not running a model on a Pi. It installs the agent CLIs plus Still's `still-server` on a **Raspberry Pi 5, 8GB** (author's own comment, 2026-12-30/31), registers a project folder (`still-server project add ~/assistant`), and puts the server under a **systemd user service** (`ExecStart=%h/.local/bin/still-server serve --listen 127.0.0.1:7455`, `Restart=always`, `systemctl --user enable --now` + `loginctl enable-linger $USER`) so it survives reboots and power blinks with no login session.
- **Remote access is Still Cloud**, the vendor's optional relay: the Pi links outbound to Still Cloud (the install line carries a link token), so no port forwarding, router change or Tailscale is needed, and the same live session opens in the Mac app or a phone browser. A teammate can be invited into the same sessions by link.
- **The honest limit is the author's own:** in comments he warns you "can't really offload serious development tasks" onto the Pi because file writes are slower — the Pi is a host for light, always-on assistant work, not a build seat.

## Claim grades (reel vs record)

| Claim | Grade |
|---|---|
| "$60 Raspberry Pi" (for the unit shown) | **False as stated** — the author's comments name a Pi 5 8GB. $60 was the Pi 5 **4GB launch** price in 2023 (8GB launched at $80); Raspberry Pi's Nov 2026 product brief lists the 8GB board alone at **$175** (4GB $110), before power supply, case/cooling and storage. The $60 figure is a stale launch price for a smaller variant, applied to a bigger one, board-only. |
| "Isolated · 5W · 24/7, even with the lid shut" | **Partly true** — always-on with the laptop closed is the whole design and is real. Power: Pi 5 typical bare-board active draw is ~4W (800mA at 5V per Raspberry Pi docs), ~2.7–3.1W idle, up to ~12W under heavy load, so "5W" is a plausible typical, not a constant. "Isolated" is **false as stated**: the box is deliberately reachable from anywhere via a vendor cloud relay — network-attached by design, the opposite of isolated. |
| "No Tailscale, no port forwarding, no ugly SSH apps" | **Verified in substance, with the substitution named** — Still Cloud's outbound link does remove router/Tailscale/SSH setup (vendor site: "no router or firewall to open"). What it actually does is swap a self-hosted mesh for the vendor's relay as the trust point. |
| "One install command drops in a native ARM64 binary and links the Pi to Still" | **Verified** — the author's pinned setup comment gives the exact flow (install Claude Code on Raspberry Pi OS 64-bit, link via stilldesk.dev "Add a Computer," which runs the vendor install script with a link token, then `still-server project add`). It is a curl-pipe-to-shell install: convenient, and exactly the shape Ronin treats as untrusted until the script is read. |
| "Drop it in a 6-line systemd service — if the power blinks, it launches at startup and comes right back" | **Verified** — the pinned comment publishes the service (`Restart=always`, user unit, linger enabled). Standard systemd behaviour; linger is the step that makes a user service start at boot without a login, and the comment includes it. |
| "The exact same live session in my phone browser / on my Mac" | **Verified** — Still Cloud's stated function, corroborated by the vendor site and repo README ("Pick it up anywhere"). |
| "Invite a teammate with one link — shared sessions, zero extra seats" | **Partly true** — inviting to a computer and working in the same sessions is a listed Cloud feature, and the author's pinned comment says "unlimited invited guests." Cloud's own pricing/terms were not published on the pages read, so "zero extra" is verified for guests as the author states it, **unverified** as a total-cost claim for the host. |
| "App's free" / free and MIT, open source, no telemetry | **Verified** — vendor site and repo agree; the repo root carries a LICENSE file and GitHub records the MIT License. Caveat of record: the repo was created 2026-12-27, two days before the reel — a brand-new, 2-star, single-author project; the Mac build is admittedly not notarized yet. MIT admissibility is not maturity. |
| Implied: "my personal Claude lives on the Pi now" / a commenter's "run my own Claude locally?" | **False as stated if read as local inference** — the author himself corrects it in comments: you still need your Claude (or other provider) subscription; the Pi runs the CLI, the model runs at the provider. The Pi is an agent **host**, never the brain. No GPU is needed precisely because no inference happens on it. |

## License verdict

- **Still app/server: MIT** — taken from the LICENSE file in the repo root of `andrei-m-code/still`, not a badge. Artifact is admissible on license.
- **Still Cloud: proprietary vendor relay, terms/pricing not read** (not published on the pages vetted). The relay is a service, not code — nothing to vendor, and its trust terms are the whole question (see Egress).
- **Raspberry Pi OS / the agent CLIs** ride their own terms; the CLIs ride the user's existing provider subscriptions, which Still does not replace or discount.

## Egress map — the deciding section

- **App alone, local:** no account, no telemetry (vendor claim, consistent across site and README) — the desktop window itself is a local surface.
- **Still Cloud relay: NOT end-to-end encrypted.** The vendor's own FAQ states what you type and see "passes through Still Cloud over TLS. It isn't end-to-end encrypted yet." Session content — prompts, code, terminal output — is therefore readable in principle at the vendor's relay. That fails Ronin's sovereign-egress rule and the PQC mesh standard outright: Ronin traffic rides the owner's own Headscale with hybrid ML-KEM-768 + X25519, not a two-day-old vendor's TLS relay.
- **Shared-session links** extend that same relay trust to every invitee.
- **Sovereign route to the identical capability:** the same Pi (or any cheap always-on node) running the same CLIs under a systemd user service + linger, reached through the owner's **own Headscale/Tailscale mesh** — the reel's "no Tailscale" selling point is precisely the part Ronin refuses. The setup the reel saves is minutes; the trust it spends is the session content.

## Stack-first: what Ronin already has vs the gap

- **HAVE — the always-on home node, already decided.** MEMORY.md, Mesh/fleet: "head job is laptop-as-VPS home node extended to all devices incl. cellular docking," decided 2026-12-19 — the Launcher docks companions via Headscale/Tailscale, the home server is the head. The reel's core idea (an always-on box so agents survive a closed laptop) is standing Ronin doctrine, already specced on stronger hardware (Mac Studio Ultra head node).
- **HAVE — the one-window multi-agent surface.** Kingmaker is the harness/router that runs multiple brains and agent seats from one ask; Muse's own seats already run Claude/Codex-class agents in parallel. Still is a narrower, prettier peer of that window for three named CLIs — a form factor, not a new capability (same verdict shape as `domios-agent-workspace` and `mac-ai-team-stack`).
- **HAVE — the restart discipline.** systemd `Restart=always` + linger is the same pattern Ronin's vaultd watchdog already enforces (silent recovery, report only on failed restoration). The reel's Step 2 is standard practice, correctly executed, already in the house.
- **GAP — one real, small one: the cheap dedicated agent-host tier.** Ronin's named nodes are full-power seats (Studio, MacBook, VM). Nothing filed covered a ~5W, sub-$200, always-on **host-only** node whose entire job is keeping agent CLI sessions alive, reachable and restart-proof while every real seat sleeps — with the explicit rule that the node hosts sessions and never pretends to be a brain. That tier, and the agent-host ≠ brain grading rule that comes with it, is what this intake absorbs.
- **NOT A GAP:** remote access (solved, sovereign, via the mesh) and session sharing (Kingmaker/CRM seats govern who sees what; a vendor link that bypasses that governance is a regression, not a feature).

## Sovereign recipe (the absorbed method)

1. **Separate host from brain in every claim and design.** An agent node runs CLIs, shells and session state; inference stays wherever the pinned brain lives (provider API under the user's own subscription, or a local model on a real seat). Any pitch that blurs this — "Claude on a $60 box" — gets graded on the host claim only, and the price/power of the brain is never credited to the host.
2. **The always-on node recipe (any cheap ARM/x86 box):** Raspberry Pi OS 64-bit or equivalent → install the agent CLIs and sign in under the owner's own accounts → register only the project folders the node is for → systemd **user** service, `Restart=always`, `systemctl --user enable --now`, **`loginctl enable-linger`** → verify by reboot and by power-pull, not by the service file's existence.
3. **Reach it through the owner's mesh only.** Headscale/Tailscale docking per the Dec 19 mesh decision (hybrid-PQ where both peers support it). No vendor relay, no port forwarding, no shared-session links outside Kingmaker's governance. A relay that is not end-to-end encrypted is not a Ronin surface, whatever it costs.
4. **Scope the node to what its storage can carry.** The author's own wall stands: microSD-class file writes make the Pi a light-assistant and orchestration node, not a build seat. Serious builds stay on the Studio/VM seats; if a Pi-class node is ever stood up for real work, it boots from SSD, not SD.
5. **Price a node honestly.** Board + power supply + cooling/case + storage, at current prices — the Pi 5 8GB board alone was $175 in Raspberry Pi's Nov 2026 brief. A "$60 always-on box" claim that omits the rest of the bill of materials does not enter Ronin copy.
6. **Refuse:** Still Cloud as a transport for any Ronin session (not E2EE, vendor of two days' standing at reel time); the curl-pipe install line unread; Still the app as a dependency (MIT makes it admissible, maturity makes it a watch item — re-vet if it survives and notarizes); and the "isolated" label for any relay-reachable box.

## First proof owed if the tier is ever stood up

One Pi-class node on the owner's mesh: agent CLI session started on the node, laptop closed, session answered from a phone over Headscale, node power-pulled and the session recovered by the systemd unit alone — receipted end to end. Until that run exists, this skill is method-grade, not a deployed capability.

## Available connectors

- [Instagram](/opt/hatch/connectors/instagram/CONNECTOR.md) for reading the source reel and checking the returned permalink against the requested shortcode.
- GitHub for the repo of record: `andrei-m-code/still` — README and LICENSE are the primary sources; stilldesk.dev is the vendor's own secondary source and was graded as such.

## Alternatives for better results

- For an always-on agent seat today, a used mini-PC or the existing Studio/VM seats beat a Pi on storage speed and headroom at a modest power premium; the Pi wins only where watts and silence are the binding constraint.
- Judge any "agent on a tiny box" product by three numbers stated separately — host price (full bill of materials), host watts (idle and load), and where inference actually runs. A pitch that merges them is marketing, not a spec.
