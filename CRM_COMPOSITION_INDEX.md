# The operator Skill Composition Index

_The mix-and-match map: pick a recipe → get the skill stack + build order. Grows automatically via the `skill-harvest` skill. See `skill-catalog.json` for the current count._

## The six-layer "full CRM" bar
A CRM template missing ANY layer is the "trash CRM" failure mode. `crm-build-standard` is measured against all six before it ships:
- **A · Platform spine** (per-tenant isolation): `commerce-spine` + `d1-image-store`/R2 + PWA assets + `cf-deploy` — 1 Worker + 1 D1 + 1 R2 per client, on the client's OWN Cloudflare account. Never share a bucket/DB across tenants.
- **B · Security** (fail-closed): `cf-identity` + `clearance-rbac` (unmapped routes default-DENY) + sameOrigin CSRF + `field-encryption-at-rest` + `worker-media-headers` + `idempotent-public-submission`.
- **C · Core CRM + custom fields**: `crm-build-standard` records/pipeline/activities/intake + `custom-fields-engine` (vertical = config/data, never schema code) + `self-schedule-booking` (first-party booking).
- **D · Data lifecycle & sustainability** *(the layer shallow CRMs skip)*: `logical-backup-ndjson-r2` + `r2-upload-budget-guard` + `export-before-delete-reclaim` + `sovereign-store-zip-writer`.
- **E · Presentation** (agnostic): `website-build-standard` + SEO baseline + real photos (`site-media-fetch`) + `universal-i18n-runtime` + a versioned network-first PWA. Editorial, not card-grid slop.
- **F · Engineering discipline**: `d1-proof-harness` + TSC-clean, prove-standalone, browser-verify, no-fake-PASS.
_Trash tells: vertical hardcoded in schema; no auth/clearance/CSRF; blind delete w/o backup; unbounded R2; shared bucket/DB across tenants; plaintext PII; card-grid slop._

## Foundation — almost every build starts here
`cf-identity` → `cf-abuse-guard` → `clearance-rbac` (auth + roles) · `d1-migration-recipes` + `d1-proof-harness` (schema + proof) · `feature-activation-gate` + `append-only-audit-log` (monetization switch + trail) · `vanilla-spa-shell` + `portal-design-system` (UI) · `cf-deploy` (ship) · `video-walkthrough` (deliver the demo).
_Harden it:_ `two-keystore-password-integrity` (tamper-evident hashes + session-epoch logout) · `last-usable-owner-guard` (never lock out the last admin) · `totp-mfa` + `scoped-bearer-token` · `field-encryption-at-rest` (PII columns) · `idempotent-public-submission` (public POSTs).

---

## Recipes (pick one, add packs)

### 1 · Local-business site + CRM  *(restaurant, salon, shop, contractor)*
`website-build-standard` → `local-seo-location-pages` (a page per location/city when multi-site) → `commerce-spine` → `d1-image-store` (free-tier product photos) → `crm-build-standard` → `custom-fields-engine` (per-vertical fields at runtime, no schema fork) → `cf-forms` (capture) → `quick-capture-inbox` (jot leads/photos from the phone) → `governed-email-outreach` + `outbound-compliance-gate` → `self-schedule-booking` (bookings) → `geo-directory-prospecting` (fill the pipeline) → `white-label-branding` → `cf-deploy` → `video-walkthrough`.

### 2 · Lead-gen / appointment-setting engine  
`crm-build-standard` (dialer + scoring ML) → `d1-work-queue` + `attack-list-priority-queue` (claim + priority) → `hfp-dialer-companion` + `device-presence-gate` (own-phone dialing) → dialer pack: `predictive-dialer-pacing` (FTC-safe over-dial) + `local-presence-did-pool` + `pluggable-voice-carrier` → compliance: `outbound-compliance-gate` + `tcpa-consent-capture` → source: `geo-directory-prospecting` + `open-data-signal-discovery` + `github-lead-mining` + `meta-lead-ads-connector` (inbound lead ads) → enrich: `contact-enrichment-deliverability` + `decision-maker-email-extractor` → score/fit: `lead-qualifier` + `sovereign-edge-scorer` → reach: `governed-email-outreach` + `text-campaign-platform` + `send-once-idempotent-email` → paywall/sell the lead: `feature-activation-gate` + `lead-marketplace-auto-match` + `exclusive-lead-claim-desk` → `rotating-leadgen-scheduler` (cadence).

### 3 · Agency / services CRM
`crm-build-standard` → `opportunity-markets-bid-desk` (inbound RFPs) → `services-delivery-lifecycle` (projects/retainers) → `crew-job-scheduler` (dispatch the work) → `crm-workforce-productivity` (who's actually working) → invoicing: `service-invoice-ledger` + `printable-invoice-document` + `wire-payment-collect-reconcile` → `content-studio-publisher` + `auto-blog-network` (marketing) → `self-schedule-booking` → `partner-referral-program` → operator layer: `governed-operator-console` + `crm-mcp-server` + `private-operator-companion-pwa`.

### 4 · Investor / fund portal  
`cf-identity` → `clearance-rbac` → `d1-tenancy-wall` (isolation) → `fail-closed-onboarding-gate` (KYC/AML) → `valuation-pof-engine` (proof-of-funds) → dashboard: `portal-design-system` + `vanilla-spa-shell` + `vanilla-svg-charts` → `governed-email-outreach` → `crm-build-standard` dialer → `cinematic-evidence-walkthrough` (the tour).

### 5 · Dropship / e-commerce store
`commerce-spine` → `order-pnl-fund-gate-fulfillment` (per-order P&L + fund-gate) → find winners: `dropship-opportunity-scorer` + `cj-dropshipping-connector` → products: `mystery-box-balancer` + `digital-product-kit` → images: `d1-image-store` (free tier) → loyalty/price: `member-spend-unlock` + `sales-history-price-learning` + `prepaid-wallet-ledger` → docs: `printable-invoice-document` → trust: `risk-classified-review-queue` → safety: `capital-leak-breaker` + `money-feed-health-monitor` + `dormant-event-alert-router` (alerts) → `shopify-order-bridge` (import) → `installment-financing-intent` → `content-studio-publisher` → `white-label-branding`.

### 6 · Team / crew portal  *(field teams, sales floor, dispatch)*
`cf-identity` → `clearance-rbac` + `last-usable-owner-guard` → `crew-job-scheduler` (jobs) → `team-messaging-board` (comms) → `crm-workforce-productivity` (real-time who's-working, activity-derived) → `device-presence-gate` → `private-operator-companion-pwa` (the phone command app) → `dormant-event-alert-router` (page the operator).

---

## Add-on packs — bolt onto any recipe
- **Autopilot & governance:** `pipeline-autopilot` + `graduated-autonomy-tiers` + `reply-intent-triage` + `governed-operator-console` + `crm-mcp-server` + `governance-diode` + `append-only-audit-log` + `non-blocking-dissent-record` + `contribution-credit-canon` + `daemon-fleet-switchboard` (ONE panel arming every background daemon, safety-tiered: safe/sends/publishes — "arm all safe" never turns on money/outbound).
- **Sovereign intelligence (zero-egress ML):** `sovereign-edge-scorer` (0/1 propensity) + `segment-shrinkage-estimator` (numeric estimate) + `ledger-demand-forecast` (time-series demand) + `blended-score-trust-gate` (fuse + gate) + `vectorize-semantic-layer` (semantic search) + `reference-intel-matcher` (match).
- **Content & social growth:** `content-studio-publisher` + `auto-blog-network` + `pluggable-publisher-backend` + `pluggable-draft-brain` + `social-dm-inbox` + `dormant-reactivation`.
- **Operator surfaces:** `governed-operator-console` + `private-operator-companion-pwa` + `crm-workforce-productivity` + `dormant-event-alert-router` + `team-messaging-board` + `quick-capture-inbox`.
- **Data intake:** `agnostic-import-parser` + `chunked-uploader` + `data-feed-intake` + `admin-search-export` + `single-source-data-embed`.
- **Storage / media:** `worker-media-headers` + `chunked-uploader` + `d1-image-store` (free-tier images in D1).
- **Data lifecycle & sustainability (six-layer "D"):** `logical-backup-ndjson-r2` (gzip-NDJSON backups → private R2, keep-N, documented restore) + `r2-upload-budget-guard` (account-wide 10 GB budget REFUSAL + usage readout + Cache-API edge-cache) + `export-before-delete-reclaim` (archive the ZIP before any purge) + `sovereign-store-zip-writer` (dependency-free STORE zip). The layer shallow CRMs skip — bolt onto any `commerce-spine` / `crm-build-standard` node.
- **Vertical-agnostic fields:** `custom-fields-engine` (admin defines fields, staff set values; a dentist vs salon vs contractor differ only in config/data, never schema code) + `collision-safe-identifier-derivation` (safe label→key at the seam).
- **Immersive / 3D web:** `web-effects-catalog` + `resilient-hero-video-sequence` + `scroll-scrub-video` + `webgl-product-turntable-studio` + `gltf-draco-model-normalizer` + `parametric-3d-model-builder`.
- **Local SEO reach:** `local-seo-location-pages` (a page per location/city) + `website-need-scorer` (prospect scoring).
- **Real-estate deal desk:** `confirmed-inputs-decision-gate` + `buy-box-matcher` + `az-cash-buyer-finder` + `valuation-pof-engine` + `county-records-comps-arv` (free county GIS comps → proposed As-Is/ARV, operator-confirmed — unblocks underwriting stuck at "sourced"). Contract side: `assignment-contract-review` (licensing gate → enforceability → closing mechanics + redline library for vehicle/RE assignment contracts; NOT attorney-reviewed).
- **Telephony:** `predictive-dialer-pacing` + `local-presence-did-pool` + `pluggable-voice-carrier` + `hfp-dialer-companion` + `device-presence-gate`.
- **MFA / hardening:** `totp-mfa` + `scoped-bearer-token` + `signed-webhook-intake` + `two-keystore-password-integrity` + `last-usable-owner-guard` + `field-encryption-at-rest` + `idempotent-public-submission`.
- **Federation / multi-node:** `federation-inbound-sandbox` + `non-blocking-dissent-record` + `contribution-credit-canon`.
- **Site families:** `sports-website-standard` + `clover-connector` (POS) + `shopify-order-bridge` + `ebay-marketplace-connector` (sell-side marketplace: OAuth + pure provable pricing math + a gated executor that only enqueues exact-body actions, sends after human Approve re-checking a money ceiling) + `comp-priced-digital-pack` (manufacture a passive digital product + price it from REAL marketplace-API comps — no comps → STOP, never invent).
- **Connector hardening (outbound):** `ssrf-safe-egress-transport` (safe fetch of an attacker-influenced URL) + `connector-egress-circuit-breaker` (total timeout + trip on a flapping provider) — wrap any `clover-connector` / `google-oauth-connector` / `cj-dropshipping-connector` / remote fetch; pairs with `signed-webhook-intake` (inbound).
- **Knowledge & memory:** `sqlite-fts5-knowledge-base` (offline lexical/FTS5 search) + `vectorize-semantic-layer` (semantic embeddings) + `fact-preference-memory` (learned-vs-stated preferences) + `data-feed-intake`.
- **AI plumbing:** `local-first-inference-ladder` (local→overflow→premium, egress-gated) + `pluggable-draft-brain` (draft try-order) + `pluggable-publisher-backend`.
- **Prompt→app generation:** `spec-contract-scaffold-pipeline` (spec-as-contract + deterministic floor) + `collision-safe-identifier-derivation` (safe DB keys from names) + `untrusted-preview-sandbox` (render the generated artifact safely) + `profile-to-editorial-site` (company profile → whole single-file editorial website, the App-Forge site render engine) + `pluggable-draft-brain`.
- **Deliverables / output:** `drive-rich-doc-generator` (HTML→Google Doc, CSV→formula Sheet) + `printable-invoice-document` + `cinematic-evidence-walkthrough` + `video-walkthrough`.
- **Localization:** `universal-i18n-runtime` (detect + swap strings, any language, RTL) + `spanish-regional-localization` (regional copy style).
- **Creative media (generate + finish):** `svg-marketing-asset-generator` (intent → SVG poster/logo/flyer) + `media-generation-dispatch` (parse intent → swappable cloud-gen engine) + `webgpu-image-finish-pass` (in-browser cinematic grade/filter) + `vanilla-svg-charts`.
- **AAA render & promo:** `aaa-render-sources` (licence-vetted CC0 / CC-BY / public-domain textures, HDRIs, scans, models + real USGS/NOAA terrain, one fetcher that logs every licence) + `brag-reel` (render or screen recording → 9:16 / 16:9 / 1:1 ad with real footage) + OpenMontage (external AGPL tool, run locally: long-form/narrated video, open-footage montage; outputs ours, code never copied in) + `gltf-draco-model-normalizer` + `webgpu-image-finish-pass` + `osm-building-massing-layer` (real city blocks).
- **Code video, motion & 3D:** `code-video-studio` (router: picks the animation library and the renderer, FFmpeg finishing) + `solomon-hyperframes` (HTML → MP4, proof-gated, telemetry held for the operator) + `solomon-remotion` (React video, proof-gated, license tier held for the operator) + `solomon-web-motion` (GSAP + Motion on live sites, proof-gated) + `web-3d-studio` (Three.js / React Three Fiber / Babylon.js / Blender MCP, filmed to MP4) + `ai-clip-studio` (open video models through ComfyUI; machine and license check first).
- **Geo & mapping:** `overpass-query-hardening` (safe OSM Overpass calls) + `offline-osm-basemap-map` (dark branded OSM map, no paid SDK) + `osm-building-massing-layer` (real 3D building footprints) + `geospatial-scene-projector` (GeoJSON → engine-agnostic 3D scene) + `geo-directory-prospecting` (POI leads).
- **Agent tool safety:** `governed-mcp-tool-actuator` (safely let an agent drive an external MCP/tool server — verb-classified, confirm-gated) — the client-side inverse of `crm-mcp-server` + `least-privilege-mcp-connector` (expose the CRM to an UNTRUSTED third-party AI — Meta AI etc. — via a hard field allowlist + aggregate-only + at-most-one-note write; the starved sibling of `crm-mcp-server`).
- **OSINT & enrichment (public sources, candidate-not-verified):** `multi-source-identity-resolver` (one handle → cross-platform dossier, authority-aware, collisions flagged) + `public-relationship-graph` (board/ownership/exec ties → warm-intro path; brand→parent escalation) + `grounded-llm-extraction` (LLM-over-search that refuses ungrounded answers — anti-hallucination guard on free/rotating search) + `sovereign-image-geolocation` (local vision reads a photo's background → geocoded map pin, never identifies a person) + `decision-maker-email-extractor` + `contact-enrichment-deliverability` + `reference-intel-matcher` + `open-data-signal-discovery`. Everything PROPOSED; confirm before any outreach.
- **Local-sovereign media & recovery (nothing leaves the box):** `local-media-transcription-pipeline` (ffmpeg → whisper.cpp Metal batch, resumable, private STT) + `desktop-app-cache-media-recovery` (pull the ORIGINAL voice notes/full-res photos from a messaging app's on-disk cache when all you got was a screen recording) + `screen-recording-ocr-text-recovery` (OCR the text that scrolled past in a screencap video) + `site-media-fetch` (public media via yt-dlp) + `brag-reel`. Guardrail: whisper mangles proper nouns → fuzzy-match + keep the raw quote as evidence.
- **Sovereign runtime & relay (defeat edge limits from home):** `residential-edge-relay` (a home-IP box does the fetch/compute a Cloudflare Worker is 429/IP-blocked from — or can't run a browser/local model for — and PUSHES results into the Worker's cache/queue over a scoped token, behind an operator arm-gate; PUSH + CLAIM shapes) + `local-message-store-crm-relay` (the Mac Messages chat.db → CRM timeline, READ-ONLY, salted-hash contact filter so only known contacts' texts ever leave the machine) + `local-first-inference-ladder`.
- **Cold outreach (vetted OSS stack):** `cold-email-stack` (which OSS repo does what + licence posture + the non-negotiables: verify every mailbox before send, bounces <2-3% w/ breaker at 8%, authenticate the domain, warm senders, never send what the operator hasn't released) + `governed-email-outreach` + `outbound-compliance-gate` + `send-once-idempotent-email` + `contact-enrichment-deliverability`.
- **Money-engine floor (operations station):** `station-engine-floor` (belt→desk→capability-gear conveyor where every gated stage HALTS on an exact-bytes sha256 approval + a live WebSocket event hub — the layer above a daemon toggle) + `truthful-money-ledger` (hash-chained append-only P&L: revenue only on a real payment received, paper income forbidden, corrections are reversals, `verifyLedger()`) + `revenue-readiness-report` (PII-free "why are the money engines idle" blocker diagnostic an AI reads before proposing) + `hands-free-daily-shift` (START/STOP that snapshots+restores exactly what was running, DST-exact cron, never overrides the owner's kill switch) + `paper-trading-copy-desk` (money-never-auto for trading: PAPER-only, no keys/no network, red line enforced in code, paper P&L kept out of the real ledger). Composes `daemon-fleet-switchboard` + `graduated-autonomy-tiers` + `governed-operator-console`.

---

## Build order (any recipe)
1. **Foundation** — auth + schema + proof harness (+ hardening pack for anything with admin roles or PII).
2. **Spine** — the core CRM / commerce node.
3. **Engines** — the recipe-specific pieces.
4. **Outreach + compliance** — always behind `outbound-compliance-gate` (+ `tcpa-consent-capture` for phone).
5. **Add-on packs.**
6. **Branding + deploy + walkthrough.**
7. **`skill-harvest`** — run it at the end; any net-new capability re-enters the library and this index.

## How this grows
Never hand-maintained. `skill-harvest` adds new skills at the end of a build; regenerate this index to slot them into the recipes above. Every skill that enters the library is written client-agnostic: patterns only, with no client names, private paths, contacts or credentials.
