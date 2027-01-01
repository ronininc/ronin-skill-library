---
name: nats-agent-bus
description: NATS server as an agent-to-agent messaging fabric — vetted at the source 2026-12-18. The software is genuinely Apache-2.0 and CNCF-graduated, but it is a transport bus, not an orchestrator: no agent runtime, no task semantics, no governance, and no post-quantum crypto anywhere in its own stack. Ronin verdict: admissible ONLY as a dumb pipe inside the WireGuard + Rosenpass mesh, under Kingmaker, with accounts mapped to tenant isolation and JetStream carrying receipts — never as the control plane, never on Synadia Cloud, never carrying credentials or personal data off-mesh. Use when any agent-messaging, event-bus, or multi-brain comms decision lands in the local stack — and read the governance history (Synadia's 2025 BSL attempt) before pinning a version.
---

# NATS Agent Bus — Distilled Skillset

Distilled 2026-12-18 from @sina.growthtech (Sina)
reel DhGaiCLTwLG (posted 2026-12-18; shortcode
verified by the parent at intake), cross-checked the
same day against primary sources: nats.io /
docs.nats.io (security concepts, getting started,
ecosystem pages read in full), the CNCF–Synadia
settlement announcement of 2025-05-01, The Register's
and The New Stack's reporting of the 2025 dispute,
and CNCF project records. Nothing was installed or
run. The reel is educational, not a sales funnel —
no comment-keyword DM trap — but its framing
("agents collaborate without human intervention")
is graded like any other claim, because for Ronin
this is a live architectural question, not trivia.

## What NATS actually is (vetted 2026-12-18)

- **A messaging system, full stop.** `nats-server`
  is a single static Go binary (no runtime
  dependencies) that routes messages between clients
  over **subjects** — dot-delimited token strings
  (`orders.created.us-east`) with `*` and `>`
  wildcards. Core NATS offers publish/subscribe,
  request-reply, and queue groups (load-balanced
  delivery to one member of a named group). Core
  delivery is **at-most-once, fire-and-forget**: a
  message published to an offline subscriber is
  gone.
- **JetStream** is the built-in persistence layer on
  the same binary: streams capture subjects and
  retain them under a policy; durable consumers give
  at-least-once delivery with acknowledgements
  (plus publish deduplication); it also provides a
  KV store and an object store. Replication is Raft
  (odd replica counts, 1/3/5). Streams can be
  encrypted at rest (AES or ChaCha20-Poly1305).
- **Topology:** servers cluster via routes;
  clusters join into superclusters via gateways;
  **leaf nodes** are remote servers that dial
  *outbound* into a hub, bind local accounts to hub
  accounts, and can run their own JetStream domain —
  local streams keep working while the link is down
  and mirror/source across domains when it returns.
  This is the edge story, and it is real.
- **Security model (three pillars, all classical):**
  - **Accounts** are the multi-tenancy primitive: a
    hard isolation boundary. Each account has its
    own subject space, users, and JetStream limits;
    cross-account traffic flows ONLY through
    explicit service/stream exports and imports.
  - **Authentication:** config-file users, tokens,
    **NKeys** (Ed25519 keypairs), TLS client certs,
    or **decentralized operator mode** — an operator
    NKey signs account JWTs, accounts sign user JWTs
    (via the `nsc` tool), and servers trust only the
    operator public key, holding no user list. Auth
    callouts delegate the decision to a NATS service
    of your own. **Auth is OFF by default** — an
    unconfigured server accepts anyone.
  - **Authorization:** per-user subject-level
    publish/subscribe allow/deny lists, in config or
    embedded in the user's JWT.
  - **Encryption in transit:** TLS per connection
    type (client, route, leaf, gateway), with mTLS
    and certificate pinning.
- **Clients:** official Tier-1 clients maintained in
  the `nats-io` org for Go, JavaScript/TypeScript,
  Python, Java, Rust, C#/.NET, and C; Tier 2 (may
  lag) for Zig, Swift, Ruby, Elixir; 30+ community
  clients beyond that. The `nats` CLI and `nsc`
  ship alongside.
- **Current state:** server line is 2.15.x
  (2.15.0 released 2026-09-17; 2.15.3 / 2.14.10
  patched 2026-11-11). ~21k GitHub stars. The same
  binary also carries MQTT and WebSocket bridges —
  attack surface you get whether you use them or
  not (see Walls).
- **What NATS is not:** there is no agent runtime,
  no task model, no scheduler, no policy engine, no
  notion of a "job," a "receipt," or a "permission
  denial." Synadia in 2026 shipped an **Agents SDK**
  on a draft "NATS Agent Protocol" (v0.3.0) — that
  is Synadia's commercial layer, NOT part of the
  CNCF project, and the draft spec itself marks
  guaranteed delivery as future work. Core NATS, the
  thing the reel describes, is a bus. Anything that
  looks like orchestration in a NATS demo lives in
  the agents at the ends of the wire.

## Claims graded (reel vs source)

- **"Free, open-source" — VERIFIED.** Server,
  official clients, CLI and `nsc` are Apache-2.0,
  free for any use including commercial. The
  project is a CNCF project (incubating 2018-03-15;
  graduated November 2026). The license file in
  `nats-server` is Apache-2.0 today. (The near-miss
  that almost changed this is the governance story
  below — read it before treating "Apache-2.0
  forever" as a law of nature.)
- **"Lightweight" — VERIFIED.** One static Go
  binary, no dependencies, no external database
  (JetStream stores to local disk), small idle
  footprint, runs credibly on laptops and edge
  devices — which is exactly why leaf nodes exist.
- **"One connective fabric that scales" — PARTLY
  TRUE.** The subject fabric genuinely spans
  machines, clusters, superclusters and leaf-node
  edges under one addressing scheme, and the
  throughput record is long and real. "Scales" has
  edges the reel skips: JetStream replication wants
  odd node counts and Raft quorum; a single server
  is a single point of failure; and the fabric
  scales *messages*, not *meaning* — every consumer
  still has to agree on payload schemas out of band.
- **"Agents subscribe to subjects; a post wakes
  another agent" — VERIFIED as mechanism, with the
  fine print.** A subscribed, running agent receives
  the message — that part is exactly how pub/sub and
  queue groups work. But core NATS wakes nobody who
  is *offline*: fire-and-forget means the message is
  lost unless the design uses JetStream durable
  consumers, and nothing in NATS starts a stopped
  process. "Wake" = "deliver to a live subscriber,
  or hold durably if you built it that way."
- **"Claude on one machine, Codex on another, an
  open-source agent on a desktop, all on one server"
  — VERIFIED as possible, trivially.** Any process
  that can open a TCP connection and speak the
  client protocol is a citizen; the client list
  (below) covers every plausible agent runtime.
  Nothing about the agents is NATS's business — it
  neither knows nor checks what is at either end,
  which is both the point and the risk (see Rules).
- **"Official clients for Go / Rust / Python /
  JavaScript / Java / C#" — VERIFIED.** All six are
  Tier-1 official clients in the `nats-io` org; the
  reel's list is exact but incomplete — C is also
  Tier-1, and Tier-2/community clients widen it
  further.
- **"Collaborate on projects without human
  intervention" — PARTLY TRUE, and the false half
  is the load-bearing one.** The bus removes the
  human *courier*: agents can hand work to each
  other at machine speed with no one relaying
  messages. It provides nothing that makes that
  collaboration *governed*: no approval gates, no
  permission model beyond subject allow/deny, no
  receipts, no audit semantics, no kill switch, no
  concept of Robbie's NEVER list. Ungoverned agents
  on a fast bus don't collaborate under Ronin
  doctrine — they just act faster. The intervention
  NATS removes is the one Kingmaker exists to keep.

## License & governance verdict

- **License: Apache-2.0 — clean today, with a
  scar.** In April 2025 Synadia (the company founded
  by NATS's creator, and still its dominant
  contributor) notified the CNCF of intent to
  withdraw NATS from the foundation and move future
  server releases to the **Business Source License
  (BSL)**. The CNCF contested the trademark. The
  2025-05-01 settlement: Synadia assigned its two
  NATS trademark registrations to the **Linux
  Foundation**; the nats.io domain and the GitHub
  organisation stay with the **CNCF**; the code
  remains Apache-2.0; and Synadia is expressly free
  to fork the Apache code into a proprietary
  offering **under a new name**.
- **What that means for Ronin:** the rug-pull path
  that exists for vendor-owned projects is largely
  closed here — the steward, the marks, and the
  repos are foundation-held, and the project has
  since graduated. The residual risks are slower
  ones: (1) maintainer gravity — most core commits
  still come from one company's engineers, so a
  Synadia fork-under-a-new-name could drain momentum
  from the CNCF line over years; (2) the commercial
  gravity well — Synadia Cloud and the Synadia
  Platform are where the vendor's features and
  attention monetize, and the agent-layer work
  (Agents SDK, draft Agent Protocol) is happening
  on Synadia's side of the fence, not the CNCF's.
- **Posture:** pin an exact server version from the
  CNCF line, build from the `nats-io` org only,
  re-check the LICENSE file at every upgrade, and
  treat any future "agent protocol" dependency as a
  separate vetting job — it does not inherit this
  verdict.

## Egress map

- **Self-hosted core NATS: zero egress by design.**
  A `nats-server` on your own machines talks only
  where you point it: client listeners, route peers,
  gateway links, leaf-node uplinks. No telemetry
  phone-home, no license server, no account. This is
  the only configuration Ronin may run.
- **Synadia Cloud (NGS): the hosted global NATS —
  a SaaS control and data plane.** Every message
  transits Synadia infrastructure. **Never for
  Ronin** — it is precisely the rented-cloud fabric
  the local stack exists to refuse.
- **The bus carries what you publish.** NATS itself
  imposes no content discipline: if an agent
  publishes a credential, a personal file, or a
  client record to a subject, the fabric will
  faithfully deliver it to every authorized
  subscriber and, if JetStream is capturing the
  subject, *store* it. Egress discipline is a
  subject-design and permissions problem, not a
  NATS feature (see Rules).
- **Leaf-node links are egress-shaped.** A leaf
  dials out to its hub; whatever its account is
  permitted to export crosses that link. On the
  Ronin mesh the hub is Robbie's own node, so the
  link stays inside the fence — but a leaf pointed
  at any external hub is an open door with a
  protocol on it.

## Grading against the Ronin mesh doctrine

The head-node grading (2026-12-18) set the bar:
device is server, PQC traffic, tenant isolation,
node-loss clean degrade, no SaaS control plane.
NATS graded as the *payload* that would ride the
winning stack (WireGuard + Rosenpass + coturn,
compiler as control plane):

- **Device is server — PASS.** A `nats-server` runs
  on the laptop/Studio like anything else; leaf
  nodes make every device a first-class edge of the
  fabric. NATS needs no hosted anything.
- **PQC traffic — FAIL on its own; satisfied only
  by the tunnel.** NATS specifies no post-quantum
  crypto anywhere: NKey identities and JWT signing
  are **Ed25519** (classical), optional message
  encryption keys are Curve25519 (classical), and
  transport confidentiality is TLS with classical
  key exchange as configured. Harvest-now-decrypt-
  later applies to anything NATS carries over an
  untrusted network, and its identity layer has no
  PQ migration story at all. Carried **inside** the
  WireGuard + Rosenpass mesh, the wire gets real PQ
  key exchange (Rosenpass injecting a fresh PQ PSK
  ~every 2 minutes) — that fixes *transport
  confidentiality* against a recording adversary.
  It does **not** fix: the Ed25519 identity layer
  (a future quantum adversary forges identities,
  not just reads traffic), nor JetStream data at
  rest (protected by classical AES/ChaCha keys), nor
  anything published to a subject that later leaves
  the mesh. Verdict: **NATS inherits the mesh's PQC
  row; it contributes nothing to it and must never
  be the reason a leg leaves the tunnel.**
- **Tenant isolation — PASS, and it is the strongest
  part of the fit.** Accounts are hard boundaries
  with separate subject spaces and JetStream limits;
  cross-account flow requires explicit export/import
  pairs. That maps directly onto the doctrine's
  tenant row and complements the head-node design
  (where isolation is compiled into AllowedIPs):
  WireGuard decides who can *reach* the bus; NATS
  accounts decide who can *hear* what on it. Two
  independent fences, both compiled from spec.
- **Node-loss clean degrade — PARTIAL PASS.** A leaf
  node with its own JetStream domain keeps working
  locally while its uplink is down and syncs on
  return — that is clean degrade at the edge. A
  single hub server is not: lose the laptop and the
  fabric is down (store-and-forward covers the gap
  only for JetStream subjects, only after reconnect,
  and only if the consumers were durable). A 3-node
  JetStream cluster fixes it properly but spends
  three always-on seats the fleet may not have.
  Grade the topology you actually deploy, not the
  brochure one.
- **No SaaS control plane — PASS in the only
  allowed configuration.** Self-hosted, operator-mode
  JWTs are issued locally with `nsc`; no external
  service participates in auth or routing. (Synadia
  Cloud fails this row by definition and is banned
  above.)
- **Egress is the boundary — NEUTRAL, operator's
  burden.** NATS neither leaks nor protects content.
  It will route a secret as happily as a status
  ping. The doctrine's boundary has to be enforced
  in subject design, account permissions, and
  Kingmaker's gates — see the recipe.

## Sovereign recipe (Ronin posture)

- **Slot: transport under Kingmaker, never beside
  it.** Kingmaker remains the router, the governance
  layer, and the only brain-facing control plane.
  NATS is a dumb pipe Kingmaker owns: it carries
  envelopes between governed agents; it decides
  nothing. Routing doctrine is unchanged — Kingmaker
  tries its own skills first, Hermes helps under
  review, OpenBot is last line only — NATS just
  replaces ad-hoc handoffs (files, polls, side
  channels) with one addressed, permissioned fabric
  underneath that order.
- **Topology on the head-node mesh:** one
  `nats-server` on the home node (the laptop-as-VPS),
  reached only over WireGuard addresses — the bus
  never listens on a LAN or public interface. The
  Studio runs a leaf node into the home hub; the
  phone's agents connect as clients over the tunnel
  (cellular docking rides coturn like everything
  else). All NATS TLS stays ON as defense in depth,
  but the security claim of record is the tunnel's.
- **Accounts = tenants and trust classes, compiled
  like AllowedIPs:** one account per tenant, and
  inside Robbie's own tenancy, one account per brain
  class so a compromised low-trust agent hears only
  its own traffic:
  - `KM` — Kingmaker only. Publishes dispatch,
    subscribes receipts and escalations.
  - `HERMES` — helper lane under review; exports a
    narrow service import to `KM`, nothing else.
  - `OPENBOT` — swarm lane, last line; the most
    restricted account, no exports except a
    results service `KM` explicitly imports.
  - `MUSE` — the phone→Kingmaker intermediary lane.
  - Client tenants get their own accounts with NO
    imports into any Ronin brain account — a client's
    skills are scanned by the mesh, never Robbie's
    CRM (standing doctrine), and the bus mirrors
    that: no subject path from a tenant account into
    `KM` except a Kingmaker-defined service export.
- **Subject taxonomy (sketch — the naming IS the
  permission model):**
  - `km.dispatch.<lane>.<job-id>` — Kingmaker →
    lane; the only publish right lanes hold is none:
    lanes subscribe, Kingmaker publishes.
  - `lane.<name>.receipt.<job-id>` — lane →
    Kingmaker; every firing receipts, per doctrine,
    and receipts are JetStream-captured (below).
  - `lane.<name>.heartbeat` — liveness, core NATS,
    lossy by design.
  - `lane.<name>.escalate` — damage/decision
    escalation; outranks dispatch, per the job-board
    rules.
  - `$SYS.>` stays the server's own; no agent user
    gets `$SYS` or `$JS.API` rights except the
    operator tooling Kingmaker governs.
- **JetStream carries the durable truth:** one
  `RECEIPTS` stream capturing `*.receipt.>` and
  `*.escalate.>` with file storage and long
  retention — the bus-side twin of the receipt rule;
  one `JOBS` stream for dispatch state so a lane
  that was asleep gets its work on reconnect
  (durable consumers, explicit acks — a job is done
  when its receipt lands, not when its message was
  read). KV holds small shared state (job status,
  watermarks) where a file would otherwise be
  passed hand to hand.
- **Identity:** operator mode, one Ronin operator;
  account JWTs per lane; per-agent user JWTs with
  subject permissions cut to the taxonomy above
  (Hermes' user can publish receipts and escalations
  for its own lane and nothing else). `nsc` runs
  under the compiler lane's governance like every
  other tool: pinned, receipted, no hand-issued
  credentials. NKey seeds live where WireGuard keys
  live — on-device, never in a spec, never on the
  bus.
- **What NATS must NEVER carry:** credentials or
  seeds of any kind (WireGuard, Rosenpass, NKey
  seeds, API keys); personal data destined off-mesh;
  client CRM contents; unsealed Armor material;
  raw personal footage or its derivatives. If a job
  needs a secret at the far end, the secret moves by
  an existing governed path — the bus carries a
  *reference* ("job 412 needs the vault item"), and
  Kingmaker's gates decide the rest. And no subject,
  account, or leaf may ever point at Synadia Cloud
  or any external hub: the moment a route leaves the
  mesh, the PQC row and the egress row both fail.
- **First proof gate (only on Robbie's order):**
  pinned `nats-server` (exact version + hash
  recorded) on the home node and one leaf on the
  Studio, inside the tunnel, operator mode on;
  fixture job end-to-end: Kingmaker dispatches to a
  Hermes user that is *cryptographically unable* to
  publish outside its lane (prove the denial, not
  just the delivery), receipt lands in the
  `RECEIPTS` stream, hub killed mid-job → leaf keeps
  its local state and the job completes on reconnect
  with no duplicate firing. Receipt the run;
  fixture-grade until then.

## Components (each independently callable)

- `bus-vs-brain-check` — for any proposed agent
  comms tool: name the transport, name the governor.
  If the same product claims both, grade the
  governor half separately — it is always the thin
  half (cf. Synadia's draft Agent Protocol).
- `account-isolation-map` — translate a tenant/
  trust-class list into NATS accounts + export/
  import pairs, mirroring the head-node AllowedIPs
  matrix; two fences, one spec.
- `subject-taxonomy-cut` — design a subject tree
  where the names themselves are the permission
  boundaries, then cut per-user JWT permissions to
  match, narrowest first.
- `receipt-stream-design` — JetStream stream +
  durable-consumer pattern that turns "every firing
  receipts" into stored, replayable fact instead of
  a logging hope.
- `pq-tunnel-grade` — grade any classical-crypto
  service riding the Rosenpass mesh: what the tunnel
  fixes (transport confidentiality), what it does
  not (identity signatures, data at rest, anything
  that leaves the mesh).

## Rules

- **Bus ≠ governance, ever.** NATS delivers messages
  between authenticated users within their subject
  permissions. It does not know what a job is, what
  approval means, or what must never happen. Any
  design that lets a bus message *directly* trigger
  a NEVER-list action (third-party sends, deploys,
  payments, owner-data deletion, permission changes)
  is a doctrine violation with extra steps —
  Kingmaker's gates sit between the bus and every
  consequential act, and a permission denial at that
  gate is a stop, not a retry.
- **A compromised agent can publish.** Anything a
  lane's user key is permitted to say, a compromised
  agent wearing that key can say. Mitigation is
  blast radius, not trust: narrowest subject
  permissions, per-agent (not per-lane) users,
  short-lived JWTs where the flow allows, and
  receipts that make bad firings visible after the
  fact. Never widen a permission to make a demo
  pass.
- **Auth off by default means auth on by checklist.**
  No NATS server runs in the stack without operator
  mode (or at minimum config auth + TLS) verified
  in the same run that starts it — an open bus on
  the mesh is still an open bus to everything on
  the mesh.
- **Disable what you don't use.** The single binary
  also serves MQTT and WebSocket gateways; the 2026
  advisory stream ran heavily through exactly those
  edges and the leaf/auth code (one third-party
  review counted 27 advisories in 2026, 12 high,
  including pre-auth crashes). Pin versions, turn
  off unused listeners, and treat server upgrades
  as security work, not housekeeping.
- **Cloud agents stay in their sandbox.** A cloud
  agent reaches the bus, if at all, through the
  `MUSE`-class intermediary pattern and an account
  with no path to the finished product — isolated
  work trees only, local stack in charge, per
  Robbie's standing ruling. The bus does not get to
  become the hole in that wall.
- **Personal data stays home.** The bus lives inside
  the mesh; subjects are for envelopes, references,
  and receipts — not for moving personal content
  between machines that a governed local path
  should carry instead.

## Walls / unverified

- Nothing installed or run by Ronin — every
  capability statement is docs/source-grade until
  the proof gate above receipts a real two-node run
  inside the tunnel, including the permission-denial
  and hub-kill legs.
- **No PQC in NATS, and no roadmap promise to
  grade.** The identity layer is Ed25519 with no PQ
  successor specified; if the mesh's PQ posture ever
  needs to extend to *identity*, NATS is the wrong
  layer to wait on.
- **Synadia gravity is a standing watch item, not a
  settled fact.** The 2025 settlement holds today;
  the fork-under-a-new-name right and the vendor's
  agent-layer ambitions are live facts to re-check
  at every version pin.
- The Synadia **Agent Protocol / Agents SDK** was
  NOT vetted here beyond its existence and draft
  status — it is a separate intake if Robbie ever
  wants it graded, and it inherits none of this
  skill's pass marks.
- Head-node turn-up itself is still seat-blocked
  (installs, on-device keys, reachable relay address
  are Robbie's calls — see `~/workspace/head-node/
  TURN-UP-WALLS.md`); the bus topology in the recipe
  inherits every one of those walls.

## Registration

Ronin library: `~/workspace/custom-skills/nats-agent-bus/`
(indexed in `~/workspace/custom-skills/INDEX.md`).
CRM methods registration queued — see
`~/workspace/custom-skills/REGISTRATION-QUEUE.md`; this file
is the distilled source of truth until the CRM entry lands
and points back here.
