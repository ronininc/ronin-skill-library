# The Skill Palace

All 251 skills, arranged as a building you can walk through. Each room holds one kind of job and has one odd picture to remember it by. Every skill sits in exactly one room.

**To find a skill:** choose the job in the floor plan, open that room, then open the skill.

This is a map only. The skill folders have not moved. For full descriptions, see the [skill index](README.md#skill-index).

## Floor plan

**Ground floor: where visitors arrive**

| Room | What you find there | Skills |
|---|---|---|
| [1. The Gatehouse](#1-the-gatehouse) | Sign-up, login and who may enter | 11 |
| [2. The Great Hall](#2-the-great-hall) | Websites and how they look | 8 |
| [3. The Hall of Moving Mirrors](#3-the-hall-of-moving-mirrors) | Motion and effects on the page | 6 |
| [4. The Tower of Voices](#4-the-tower-of-voices) | Being found and being understood | 6 |
| [5. The Map Room](#5-the-map-room) | Maps and places | 6 |

**Second floor: where customers are won**

| Room | What you find there | Skills |
|---|---|---|
| [6. The Front Office](#6-the-front-office) | CRM foundations | 9 |
| [7. The Hunting Lodge](#7-the-hunting-lodge) | Finding leads | 10 |
| [8. The Weighing Room](#8-the-weighing-room) | Scoring and choosing leads | 7 |
| [9. The Switchboard](#9-the-switchboard) | Calls, texts, email and DMs | 14 |
| [10. The Clockwork Gallery](#10-the-clockwork-gallery) | Pipelines that follow up by themselves | 7 |
| [11. The Deal Parlor](#11-the-deal-parlor) | Property and contract deals | 4 |

**Third floor: where money is kept**

| Room | What you find there | Skills |
|---|---|---|
| [12. The Market Hall](#12-the-market-hall) | Selling products | 9 |
| [13. The Treasury](#13-the-treasury) | Tracking and protecting money | 11 |
| [14. The Counting Desk](#14-the-counting-desk) | Invoices, jobs and bookings | 6 |
| [15. The Harbor](#15-the-harbor) | Connections to other services | 12 |

**Fourth floor: where things are made**

| Room | What you find there | Skills |
|---|---|---|
| [16. The Theater](#16-the-theater) | Making video | 15 |
| [17. The Sculpture Studio](#17-the-sculpture-studio) | 3D and games | 14 |
| [18. The Print Room](#18-the-print-room) | Images and social posting | 6 |
| [19. The Archive](#19-the-archive) | Collecting and recovering media | 4 |
| [27. The Backlot](#27-the-backlot) | Open worlds: places, light and engines | 9 |
| [28. The Prop and Costume Shop](#28-the-prop-and-costume-shop) | Things, paint, people and movement for them | 10 |

**Basement: what keeps the palace running**

| Room | What you find there | Skills |
|---|---|---|
| [20. The Boiler Room](#20-the-boiler-room) | Hosting, databases and storage | 13 |
| [21. The Vaults](#21-the-vaults) | Data in, data out, backups | 8 |
| [22. The Thinking Room](#22-the-thinking-room) | AI and MCP | 16 |

**The roof: where you keep watch**

| Room | What you find there | Skills |
|---|---|---|
| [23. The Council Chamber](#23-the-council-chamber) | Who decides, and what needs approval | 7 |
| [24. The Watchtower](#24-the-watchtower) | Running daily operations | 4 |
| [25. The Armory](#25-the-armory) | Security and records | 10 |
| [26. The Master Workshop](#26-the-master-workshop) | Skills that make skills and apps | 9 |

## Ground floor: where visitors arrive

### 1. The Gatehouse

**Sign-up, login and who may enter.** *Picture this: a guard checks a wax-sealed letter before the drawbridge drops.*

- [cf-identity](cf-identity/): Logins and sessions without a paid auth service
- [email-code-onboarding](email-code-onboarding/): Email code, password setup, illustrated welcome
- [signup-approval-gate](signup-approval-gate/): Anyone can sign up, but a person approves
- [fail-closed-onboarding-gate](fail-closed-onboarding-gate/): Nobody goes active until every check clears
- [totp-mfa](totp-mfa/): Authenticator-app second factor
- [device-presence-gate](device-presence-gate/): Opens only when a registered Bluetooth device is near
- [clearance-rbac](clearance-rbac/): Editable roles and permissions
- [scoped-bearer-token](scoped-bearer-token/): API keys you can limit and revoke
- [last-usable-owner-guard](last-usable-owner-guard/): You can never lock out the last owner
- [two-keystore-password-integrity](two-keystore-password-integrity/): Catches tampered password hashes
- [cf-abuse-guard](cf-abuse-guard/): Slows and blocks login attackers

[Back to the floor plan](#floor-plan)

### 2. The Great Hall

**Websites and how they look.** *Picture this: a painter repaints the walls while guests walk through.*

- [website-build-standard](website-build-standard/): The house way to build a client site
- [sports-website-standard](sports-website-standard/): The house way to build a team site
- [profile-to-editorial-site](profile-to-editorial-site/): Company profile in, editorial site out
- [portal-design-system](portal-design-system/): Dark fintech look in one style block
- [white-label-branding](white-label-branding/): Rebrand an app without redeploying
- [vanilla-spa-shell](vanilla-spa-shell/): One-file app shell for portals
- [vanilla-svg-charts](vanilla-svg-charts/): Dashboard charts with no library
- [private-operator-companion-pwa](private-operator-companion-pwa/): Installable phone app for the operator

[Back to the floor plan](#floor-plan)

### 3. The Hall of Moving Mirrors

**Motion and effects on the page.** *Picture this: every mirror ripples as you scroll past it.*

- [web-effects-catalog](web-effects-catalog/): Mix-and-match web effects
- [solomon-web-motion](solomon-web-motion/): GSAP and Motion, house rules
- [scroll-scrub-video](scroll-scrub-video/): Scrolling plays the video
- [resilient-hero-video-sequence](resilient-hero-video-sequence/): Hero video that never shows a blank box
- [megabrowser-neural-rendering-pass](megabrowser-neural-rendering-pass/): Neural rendering pass for the browser
- [s-tier-web-stack](s-tier-web-stack/): The top-shelf web animation stack

[Back to the floor plan](#floor-plan)

### 4. The Tower of Voices

**Being found and being understood.** *Picture this: parrots repeat every sentence in a new language.*

- [ai-search-ranking](ai-search-ranking/): Rank in ChatGPT, Gemini and AI Overviews
- [local-seo-location-pages](local-seo-location-pages/): One page per city, from one list
- [auto-blog-network](auto-blog-network/): Self-running niche blogs
- [universal-i18n-runtime](universal-i18n-runtime/): Show a site in the visitor's language
- [spanish-regional-localization](spanish-regional-localization/): Spanish that sounds local to the region
- [hoid-ai-answer-seeding](hoid-ai-answer-seeding/): Helps AI answers find the real Hoid

[Back to the floor plan](#floor-plan)

### 5. The Map Room

**Maps and places.** *Picture this: a glowing globe with buildings rising out of it.*

- [map-explorer](map-explorer/): Find places and see them on a map
- [offline-osm-basemap-map](offline-osm-basemap-map/): Status map with no paid map service
- [osm-building-massing-layer](osm-building-massing-layer/): Real 3D buildings for any area
- [geospatial-scene-projector](geospatial-scene-projector/): Map data into a 3D scene
- [overpass-query-hardening](overpass-query-hardening/): Query OpenStreetMap without getting blocked
- [sovereign-image-geolocation](sovereign-image-geolocation/): Work out where a photo was taken

[Back to the floor plan](#floor-plan)

## Second floor: where customers are won

### 6. The Front Office

**CRM foundations.** *Picture this: a clerk with a hundred drawers, each one labelled.*

- [crm-build-standard](crm-build-standard/): The house way to build a CRM
- [custom-fields-engine](custom-fields-engine/): Admins add their own fields
- [agnostic-import-parser](agnostic-import-parser/): Upload any customer list
- [admin-search-export](admin-search-export/): Search everything, export to CSV
- [quick-capture-inbox](quick-capture-inbox/): Snap a note now, sort it later
- [fact-preference-memory](fact-preference-memory/): Remembers what customers told you
- [notion-intake-crm-cloner](notion-intake-crm-cloner/): A CRM inside the client's Notion
- [crm-workforce-productivity](crm-workforce-productivity/): See who is working right now
- [team-messaging-board](team-messaging-board/): Internal chat for the crew

[Back to the floor plan](#floor-plan)

### 7. The Hunting Lodge

**Finding leads.** *Picture this: hounds point at glowing footprints on the floor.*

- [geo-directory-prospecting](geo-directory-prospecting/): Daily leads from OpenStreetMap
- [github-lead-mining](github-lead-mining/): Business leads from GitHub's API
- [open-data-signal-discovery](open-data-signal-discovery/): Buying signals in public records
- [opportunity-markets-bid-desk](opportunity-markets-bid-desk/): RFPs and gigs in one inbox
- [rotating-leadgen-scheduler](rotating-leadgen-scheduler/): Keeps the lead pipeline topped up
- [decision-maker-email-extractor](decision-maker-email-extractor/): Finds the owner's email, not info@
- [contact-enrichment-deliverability](contact-enrichment-deliverability/): Website in, verified contacts out
- [multi-source-identity-resolver](multi-source-identity-resolver/): One handle into a full profile
- [public-relationship-graph](public-relationship-graph/): Who knows whom, from public data
- [stealth-rollup-domain-radar](stealth-rollup-domain-radar/): New domains hint at deals forming

[Back to the floor plan](#floor-plan)

### 8. The Weighing Room

**Scoring and choosing leads.** *Picture this: a brass scale tips toward the heavier gold coin.*

- [lead-qualifier](lead-qualifier/): Checks each lead one at a time against public info
- [website-need-scorer](website-need-scorer/): How badly a business needs a new site
- [attack-list-priority-queue](attack-list-priority-queue/): Who to call first today
- [blended-score-trust-gate](blended-score-trust-gate/): Blends learned and rule-based scores
- [sovereign-edge-scorer](sovereign-edge-scorer/): Explainable odds, no outside service
- [segment-shrinkage-estimator](segment-shrinkage-estimator/): Predicts a number and shows why
- [reference-intel-matcher](reference-intel-matcher/): Spots known high-value names

[Back to the floor plan](#floor-plan)

### 9. The Switchboard

**Calls, texts, email and DMs.** *Picture this: an operator with eight arms plugs in every cable.*

- [predictive-dialer-pacing](predictive-dialer-pacing/): How many lines to dial at once
- [hfp-dialer-companion](hfp-dialer-companion/): Dials from your own phone by Bluetooth
- [local-presence-did-pool](local-presence-did-pool/): Looks after caller-ID reputation
- [pluggable-voice-carrier](pluggable-voice-carrier/): Swap phone carriers freely
- [text-campaign-platform](text-campaign-platform/): Text campaigns and replies
- [local-message-store-crm-relay](local-message-store-crm-relay/): Your own texts on the CRM timeline
- [social-dm-inbox](social-dm-inbox/): Social DMs into the CRM
- [cold-email-stack](cold-email-stack/): Cold email tools and house rules
- [governed-email-outreach](governed-email-outreach/): Email campaigns with opt-outs built in
- [send-once-idempotent-email](send-once-idempotent-email/): Never sends the same email twice
- [email-provider-honest-degrade](email-provider-honest-degrade/): Swap email providers, honest when it's off
- [reply-intent-triage](reply-intent-triage/): Sorts replies by interest
- [tcpa-consent-capture](tcpa-consent-capture/): Proof that a lead agreed to contact
- [outbound-compliance-gate](outbound-compliance-gate/): Blocks outreach that isn't allowed

[Back to the floor plan](#floor-plan)

### 10. The Clockwork Gallery

**Pipelines that follow up by themselves.** *Picture this: brass figures shake hands on the hour, unattended.*

- [pipeline-autopilot](pipeline-autopilot/): The funnel that runs itself
- [dormant-reactivation](dormant-reactivation/): Wins back quiet customers
- [dormant-event-alert-router](dormant-event-alert-router/): Alerts so leads don't go cold
- [sales-force-roster-distribution](sales-force-roster-distribution/): Daily leads shared out to reps
- [lead-marketplace-auto-match](lead-marketplace-auto-match/): Pushes a lead to the best buyer
- [exclusive-lead-claim-desk](exclusive-lead-claim-desk/): Buyers claim leads themselves
- [buy-box-matcher](buy-box-matcher/): Matches items to saved wants

[Back to the floor plan](#floor-plan)

### 11. The Deal Parlor

**Property and contract deals.** *Picture this: two rivals sign a deed with one enormous quill.*

- [wholesale-close-playbook](wholesale-close-playbook/): How top wholesalers close
- [az-cash-buyer-finder](az-cash-buyer-finder/): Arizona investors from public records
- [county-records-comps-arv](county-records-comps-arv/): Property value from county records
- [assignment-contract-review](assignment-contract-review/): Checks flip and assignment contracts

[Back to the floor plan](#floor-plan)

## Third floor: where money is kept

### 12. The Market Hall

**Selling products.** *Picture this: a merchant juggles glowing boxes with price tags.*

- [commerce-spine](commerce-spine/): The house way to add a store
- [dropship-opportunity-scorer](dropship-opportunity-scorer/): Which products are worth selling
- [mystery-box-balancer](mystery-box-balancer/): Fills blind boxes without losing money
- [digital-product-kit](digital-product-kit/): Sell and deliver digital goods
- [comp-priced-digital-pack](comp-priced-digital-pack/): Make an icon pack, price it from rivals
- [sales-history-price-learning](sales-history-price-learning/): Price suggestions from past sales
- [installment-financing-intent](installment-financing-intent/): Offer pay-over-time
- [member-spend-unlock](member-spend-unlock/): Spend more, unlock a tier
- [partner-referral-program](partner-referral-program/): Referrals and affiliates

[Back to the floor plan](#floor-plan)

### 13. The Treasury

**Tracking and protecting money.** *Picture this: a dragon counts coins and writes each in a chained book.*

- [truthful-money-ledger](truthful-money-ledger/): Profit ledger that can't be quietly edited
- [order-pnl-fund-gate-fulfillment](order-pnl-fund-gate-fulfillment/): Profit per order, funded before shipping
- [prepaid-wallet-ledger](prepaid-wallet-ledger/): Prepaid balance with auto-reload
- [shop-wallet](shop-wallet/): Shopify Shop wallet commands
- [money-feed-health-monitor](money-feed-health-monitor/): Order money at a glance
- [capital-leak-breaker](capital-leak-breaker/): Trips when money is leaking
- [revenue-readiness-report](revenue-readiness-report/): Why the money engines are idle
- [ledger-demand-forecast](ledger-demand-forecast/): When stock will run out
- [ventures-portfolio-rollup](ventures-portfolio-rollup/): All ventures in one view
- [valuation-pof-engine](valuation-pof-engine/): Holdings value and proof of funds
- [paper-trading-copy-desk](paper-trading-copy-desk/): Practice trading, no real money

[Back to the floor plan](#floor-plan)

### 14. The Counting Desk

**Invoices, jobs and bookings.** *Picture this: a stamp slams PAID on a bill as long as a carpet.*

- [service-invoice-ledger](service-invoice-ledger/): Invoices for each job
- [printable-invoice-document](printable-invoice-document/): Print-ready invoice
- [wire-payment-collect-reconcile](wire-payment-collect-reconcile/): Collect and match bank wires
- [services-delivery-lifecycle](services-delivery-lifecycle/): Proposal through to delivery
- [crew-job-scheduler](crew-job-scheduler/): Schedule crews and jobs
- [self-schedule-booking](self-schedule-booking/): Clients book their own time

[Back to the floor plan](#floor-plan)

### 15. The Harbor

**Connections to other services.** *Picture this: ships from every nation dock at numbered piers.*

- [clover-connector](clover-connector/): Clover point of sale
- [shopify-order-bridge](shopify-order-bridge/): Shopify orders into the CRM
- [ebay-marketplace-connector](ebay-marketplace-connector/): List and reprice on eBay
- [etsy](etsy/): Etsy listings and orders
- [cj-dropshipping-connector](cj-dropshipping-connector/): CJ Dropshipping fulfilment
- [aftership](aftership/): Package tracking
- [meta-lead-ads-connector](meta-lead-ads-connector/): Facebook and Instagram lead ads
- [google-oauth-connector](google-oauth-connector/): Google Drive and Calendar sign-in
- [drive-rich-doc-generator](drive-rich-doc-generator/): Create documents in Google Drive
- [signed-webhook-intake](signed-webhook-intake/): Accept only genuine webhooks
- [connector-egress-circuit-breaker](connector-egress-circuit-breaker/): Cuts off a failing outside service
- [instaaddict-self-healing-ui-driver](instaaddict-self-healing-ui-driver/): App-driving pattern that survives UI changes

[Back to the floor plan](#floor-plan)

## Fourth floor: where things are made

### 16. The Theater

**Making video.** *Picture this: a projector throws a film that edits itself.*

- [code-video-studio](code-video-studio/): Video built from code
- [solomon-hyperframes](solomon-hyperframes/): HTML into MP4, house rules
- [solomon-remotion](solomon-remotion/): React into MP4, house rules
- [ai-clip-studio](ai-clip-studio/): AI-generated video clips
- [brag-reel](brag-reel/): Short social ad from recordings
- [founder-metric-reel](founder-metric-reel/): Founder explainer with a big number
- [briefing-animation](briefing-animation/): Animated character briefings
- [video-walkthrough](video-walkthrough/): Recorded tour of an app
- [cinematic-evidence-walkthrough](cinematic-evidence-walkthrough/): Full-screen video tour player
- [blender-blockout-keyframe-video](blender-blockout-keyframe-video/): Block the shot in 3D first
- [happwan-previz-to-final](happwan-previz-to-final/): Rough preview first, final matches it
- [hybrid-video-code-pass](hybrid-video-code-pass/): Code draws the details film can't
- [oiioii-ps2-character-shorts](oiioii-ps2-character-shorts/): Storyboard-first retro character shorts
- [show-the-build-proof-reel](show-the-build-proof-reel/): Film the build working, end to end
- [video-texture-facial-animation](video-texture-facial-animation/): Faces performed from real video

[Back to the floor plan](#floor-plan)

### 17. The Sculpture Studio

**3D and games.** *Picture this: a statue slowly turns itself under a spotlight.*

- [web-3d-studio](web-3d-studio/): 3D for the web and Blender
- [webgl-product-turntable-studio](webgl-product-turntable-studio/): Product on a spinning turntable
- [parametric-3d-model-builder](parametric-3d-model-builder/): 3D products from a small recipe
- [gltf-draco-model-normalizer](gltf-draco-model-normalizer/): Makes any 3D model load properly
- [aaa-render-sources](aaa-render-sources/): Open assets for high-end renders
- [universal-modder](universal-modder/): Mod PC games you own
- [actionmesh-video-to-4d](actionmesh-video-to-4d/): One video becomes an animated 3D scene
- [ai-recycling-crowd-lod](ai-recycling-crowd-lod/): Ten thousand extras, forty real minds
- [angelo-blender-fork-agent](angelo-blender-fork-agent/): An agent drives its own Blender
- [belief-state-npc-perception](belief-state-npc-perception/): Characters notice, doubt and remember
- [blender-anything-video-to-scene](blender-anything-video-to-scene/): Phone video becomes a measured 3D scene
- [hearthwick-detailed-greybox](hearthwick-detailed-greybox/): Build the grey version nearly finished
- [limbkit-blender-limbs](limbkit-blender-limbs/): Hands and feet from adjustable parts
- [single-style-raymarching-engine](single-style-raymarching-engine/): One small renderer for one look

[Back to the floor plan](#floor-plan)

### 18. The Print Room

**Images and social posting.** *Picture this: posters peel off the press already framed.*

- [svg-marketing-asset-generator](svg-marketing-asset-generator/): Posters, logos and flyers
- [webgpu-image-finish-pass](webgpu-image-finish-pass/): Cinematic finish for photos
- [local-media-generation-stack](local-media-generation-stack/): Free image and video AI on your hardware
- [media-generation-dispatch](media-generation-dispatch/): One request, routed to the right maker
- [content-studio-publisher](content-studio-publisher/): Schedule and post to social
- [pluggable-publisher-backend](pluggable-publisher-backend/): Swap the posting service

[Back to the floor plan](#floor-plan)

### 19. The Archive

**Collecting and recovering media.** *Picture this: a diver surfaces with lost photographs, still dry.*

- [site-media-fetch](site-media-fetch/): Download a business's real videos
- [desktop-app-cache-media-recovery](desktop-app-cache-media-recovery/): Recover media from desktop chat apps
- [screen-recording-ocr-text-recovery](screen-recording-ocr-text-recovery/): Text out of a screen recording
- [local-media-transcription-pipeline](local-media-transcription-pipeline/): Transcripts made on your machine

[Back to the floor plan](#floor-plan)

### 27. The Backlot

**Open worlds: places, light and engines.** *Picture this: a whole street of house fronts waits for somebody to switch on the sun.*

- [open-world-3d-studio](open-world-3d-studio/): Start here: which tool does which step
- [blender-mcp-agent-control](blender-mcp-agent-control/): An agent works inside your open Blender
- [blosm-real-city-import](blosm-real-city-import/): Real streets and houses from the map
- [infinigen-procedural-worlds](infinigen-procedural-worlds/): Rooms, furniture and nature made by rules
- [hunyuanworld-scene-generator](hunyuanworld-scene-generator/): A photo or a sentence becomes a place
- [three-geospatial-sky](three-geospatial-sky/): Real sky, sun and clouds for Three.js
- [filament-realtime-engine](filament-realtime-engine/): Shiny cars and wet roads inside an app
- [babylonjs-game-engine](babylonjs-game-engine/): Walk through it in the browser
- [moonray-film-renderer](moonray-film-renderer/): Film light for trailer and poster

[Back to the floor plan](#floor-plan)

### 28. The Prop and Costume Shop

**Things, paint, people and movement for them.** *Picture this: a suit of armour picks its own colour, stretches, and walks out of the door.*

- [material-maker-textures](material-maker-textures/): Rust, stone and metal without a seam
- [armorpaint-model-painting](armorpaint-model-painting/): Paint straight onto the model
- [dream-textures-blender](dream-textures-blender/): Words become a surface, in older Blender
- [triposg-image-to-mesh](triposg-image-to-mesh/): One picture, one clean grey shape
- [partcrafter-separate-parts](partcrafter-separate-parts/): One picture, wheels and doors apart
- [trellis2-image-to-3d](trellis2-image-to-3d/): One picture, shape and colour, not for sale
- [mpfb2-human-generator](mpfb2-human-generator/): People for the streets, by numbers
- [humanoit-character-editor](humanoit-character-editor/): The one hero: face, hair and clothes
- [mesh2motion-rig-and-animate](mesh2motion-rig-and-animate/): Bones and 342 movements
- [kimodo-text-to-motion](kimodo-text-to-motion/): Write a sentence, get a movement

[Back to the floor plan](#floor-plan)

## Basement: what keeps the palace running

### 20. The Boiler Room

**Hosting, databases and storage.** *Picture this: pipes labelled D1 and R2 hiss orange steam.*

- [cf-deploy](cf-deploy/): Preview a site and put it live
- [cf-functions](cf-functions/): Add a backend to a static site
- [cf-forms](cf-forms/): Save form submissions
- [idempotent-public-submission](idempotent-public-submission/): A double-click counts once
- [d1-migration-recipes](d1-migration-recipes/): Change a live database safely
- [d1-proof-harness](d1-proof-harness/): Proves each feature really works
- [d1-tenancy-wall](d1-tenancy-wall/): Keeps each customer's data apart
- [d1-work-queue](d1-work-queue/): Shared queue, no double work
- [d1-image-store](d1-image-store/): Images in the database, no storage bill
- [chunked-uploader](chunked-uploader/): Upload files of any size
- [r2-upload-budget-guard](r2-upload-budget-guard/): Stay inside free storage
- [worker-media-headers](worker-media-headers/): Media headers done right
- [residential-edge-relay](residential-edge-relay/): Home relay for blocked data sources

[Back to the floor plan](#floor-plan)

### 21. The Vaults

**Data in, data out, backups.** *Picture this: every crate has an identical twin beside it.*

- [data-feed-intake](data-feed-intake/): Connect any data source
- [single-source-data-embed](single-source-data-embed/): One dataset, used everywhere
- [collision-safe-identifier-derivation](collision-safe-identifier-derivation/): Safe unique IDs from names
- [logical-backup-ndjson-r2](logical-backup-ndjson-r2/): Daily database backup
- [export-before-delete-reclaim](export-before-delete-reclaim/): Archive before you delete
- [sovereign-store-zip-writer](sovereign-store-zip-writer/): Build ZIP files in a Worker
- [sqlite-fts5-knowledge-base](sqlite-fts5-knowledge-base/): Offline full-text search
- [vectorize-semantic-layer](vectorize-semantic-layer/): Search by meaning

[Back to the floor plan](#floor-plan)

### 22. The Thinking Room

**AI and MCP.** *Picture this: a brass brain hums and pulls its own levers.*

- [local-first-inference-ladder](local-first-inference-ladder/): Tries local AI first, then steps up
- [pluggable-draft-brain](pluggable-draft-brain/): AI drafts text and never acts
- [grounded-llm-extraction](grounded-llm-extraction/): AI facts checked against the source
- [augment](augment/): Hands bulk work to a local model
- [open-harness](open-harness/): Agent work on free models
- [crm-mcp-server](crm-mcp-server/): Lets an AI drive your CRM
- [least-privilege-mcp-connector](least-privilege-mcp-connector/): A narrow door for outside AIs
- [governed-mcp-tool-actuator](governed-mcp-tool-actuator/): Lets AI use outside tools safely
- [hardwired-model-asic](hardwired-model-asic/): A model frozen into a chip
- [latentflow-node-training-studio](latentflow-node-training-studio/): Training pipelines as wired diagrams
- [loyal-puli-ternary-30b](loyal-puli-ternary-30b/): A 30B model squeezed to 7 GB
- [moe-expert-offloading](moe-expert-offloading/): Big models on small graphics cards
- [muse-glimmer-1-5-local-brain](muse-glimmer-1-5-local-brain/): A 30B local brain, honestly graded
- [neural-engine-prefill-offload](neural-engine-prefill-offload/): The idle neural chip reads prompts
- [stardive-ios-voice-driver](stardive-ios-voice-driver/): Voice drives the phone, hands free
- [tinyasr-on-device-asr](tinyasr-on-device-asr/): Tiny speech recognition on the device

[Back to the floor plan](#floor-plan)

## The roof: where you keep watch

### 23. The Council Chamber

**Who decides, and what needs approval.** *Picture this: a judge won't bang the gavel until you nod.*

- [confirmed-inputs-decision-gate](confirmed-inputs-decision-gate/): AI proposes, you confirm
- [graduated-autonomy-tiers](graduated-autonomy-tiers/): Set how much runs by itself
- [risk-classified-review-queue](risk-classified-review-queue/): Risky requests wait for review
- [governed-operator-console](governed-operator-console/): Chat that can only propose changes
- [non-blocking-dissent-record](non-blocking-dissent-record/): Records a partner's objection
- [contribution-credit-canon](contribution-credit-canon/): Credits who built what
- [feature-activation-gate](feature-activation-gate/): Ship it dark, switch it on later

[Back to the floor plan](#floor-plan)

### 24. The Watchtower

**Running daily operations.** *Picture this: an owl with a lantern sees every machine at once.*

- [ops-console](ops-console/): Simple status screen
- [daemon-fleet-switchboard](daemon-fleet-switchboard/): Every background job in one panel
- [station-engine-floor](station-engine-floor/): Work moving along named lines
- [hands-free-daily-shift](hands-free-daily-shift/): Start and stop the business day

[Back to the floor plan](#floor-plan)

### 25. The Armory

**Security and records.** *Picture this: shields snap shut the moment a stranger knocks.*

- [append-only-audit-log](append-only-audit-log/): Permanent record of actions
- [field-encryption-at-rest](field-encryption-at-rest/): Encrypts sensitive fields
- [ssrf-safe-egress-transport](ssrf-safe-egress-transport/): Safe outbound web requests
- [untrusted-preview-sandbox](untrusted-preview-sandbox/): Preview unsafe HTML safely
- [sandbox-sdk](sandbox-sdk/): Run untrusted code in isolation
- [governance-diode](governance-diode/): Reports flow one way only
- [federation-inbound-sandbox](federation-inbound-sandbox/): Treats incoming reports as hostile
- [garak-llm-vulnerability-scanner](garak-llm-vulnerability-scanner/): Attack a model before others do
- [per-bug-report](per-bug-report/): One bounty report per root cause
- [steam-ai-disclosure-provenance](steam-ai-disclosure-provenance/): Say exactly where AI helped

[Back to the floor plan](#floor-plan)

### 26. The Master Workshop

**Skills that make skills and apps.** *Picture this: a blacksmith forges the tools that forge tools.*

- [skill-harvest](skill-harvest/): Turn finished builds into skills
- [skill-matchmaker](skill-matchmaker/): Which skills does this project need?
- [app-remake-belt](app-remake-belt/): Rebuild a tool's abilities as your own
- [spec-contract-scaffold-pipeline](spec-contract-scaffold-pipeline/): A description into a running app
- [awesome-llm-apps-catalog](awesome-llm-apps-catalog/): 149K-star app templates, cherry-picked
- [freecomputeruse-teach-replay](freecomputeruse-teach-replay/): Show it once, it replays alone
- [mac-ai-team-stack](mac-ai-team-stack/): A whole AI team on one Mac
- [recursive-agent-harnessing](recursive-agent-harnessing/): The harness that improves itself
- [sharp-builder-agent-ops](sharp-builder-agent-ops/): Five habits of a sharp builder

[Back to the floor plan](#floor-plan)

## Adding a skill

Put it in the one room that matches its main job, add a one-line plain description, and update the counts in the floor plan. If a room grows past about 15 skills, split it.
