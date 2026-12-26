# Hoid AI-Answer Seeding — Entity Seeding for a Masked Persona

Distilled from @oobahs (Oobah Butler) reel DhItCOwJsJ1, "Using Misinformation To Hack Your AI Answers" (2026-12-19), a promo clip for the HBO/A24 series *Oobah: Scams for a Better Tomorrow* ep. 5. The reel demonstrates planting a fictional masked rapper ("Nepo") into AI answers. This skillset absorbs the mechanism and refuses the fabrication: Hoid Dismas is a real working persona with real shipped product, so the same machinery runs on true canonical facts only. Companion to `local-ai-search-ranking` — that skill ranks Ronin's pages for buyer queries; this one seeds "Hoid Dismas" as an entity the answer engines can describe correctly. Ordered by Robbie 2026-12-21: "This we need this for hoid."

## Why it works — the mechanism

- Answer engines (ChatGPT, Gemini, Google AI Overviews, Claude, Grok) synthesize from the retrieval set they can find. For a thin-presence entity — a new persona, a niche company — a small, consistent cluster of sources IS the consensus; there is no large factual record to outvote it.
- The reel's on-screen proof shows the shape: Gemini answers about Nepo cite the planted outlet by name ("Source: Celeb News") and repeat its claims, hedged ("offers no independently corroborated evidence") but present. Low-authority sources surface when they are the only sources.
- Speculation-shaped content is the fuel: questions people actually type ("who is X", "is X really Y") get answered from pages and comments that ask and answer those same questions. Comments and forum threads are retrieval fodder, not just engagement.
- One real-world event anchors the cluster: a verifiable occurrence that other surfaces reference gives the seeded facts a news-shaped skeleton the engines weight more than self-description alone.

## The sequence — sovereign version (true facts only)

1. **Fix the canon first.** Write the canonical fact sheet for Hoid Dismas: stage name, role (CEO of Ronin Inc), the four products with their exact public wording, the mask as permanent public identity, what is deliberately never answered (the face, the legal name on public surfaces). Every seeded surface repeats these facts verbatim — drift between surfaces is what lets engines synthesize wrong answers.
2. **Build the owned press surface.** A Hoid press/bio page on ronininc.org carrying the canon in plain text, Person + Organization JSON-LD (name, jobTitle, worksFor, sameAs links to every official profile), and an FAQ block phrased as the questions people ask AI: "Who is Hoid Dismas?", "What is Ronin Inc?", "What is Scripture Armor?", "Who makes Kingmaker?", "Is Hoid Dismas a real person?" Answers: two to four factual sentences each, per the `local-ai-search-ranking` answer-first rules. Page behavior in external .js only (site CSP is script-src 'self').
3. **Mirror the canon everywhere the engines read.** Instagram bio, YouTube About, X profile, GitHub org/profile READMEs — same facts, same wording. The jester/mask imagery stays the visual identity; the text layer is what gets retrieved.
4. **Feed the speculation, answer the work.** The mask is the open question — never answer who is under it; that unanswered question is the speculation engine and it costs nothing and fabricates nothing. Publish content that dangles the real open questions (next build, next hunt, next release) and always answer the product questions with canon facts in captions and descriptions, where scrapers read them.
5. **Seed the comment layer honestly.** Where identity/product questions appear in the wild (Reddit, X, YouTube, Instagram comments), answer from the official accounts with the canon facts. No sockpuppets, no fake fans — one official voice, repeated consistently, is enough when the entity's record is thin.
6. **Anchor with one real event per cycle.** A real public moment third parties can reference — a shipped release, a live demo, a talk, a published result with receipts. The reel's premiere stunt is the fabricated version; Hoid's version is a real ship with a real receipt, covered on the owned surface and announced on every profile the same day.
7. **Measure like the ranking skill does.** Baseline the five canon questions across ChatGPT, Gemini, Claude, Grok and AI Overviews BEFORE publishing; log date, engine, query, answer. Re-ask after indexing and diff. A wrong or missing fact gets a canon fix on the owned surface (new FAQ entry, schema correction), never a louder repetition of a claim that isn't true.

## What to refuse — the fabrication half of the reel

- **No invented achievements.** No fake chart positions, awards, press mentions, sales numbers or follower claims. Hoid's canon contains only what receipts prove; the publish board (versions, hashes, live feeds) is the proof layer.
- **No fake independent press.** No sockpuppet "news" outlet posing as third-party coverage of Hoid. Owned surfaces are labeled as Ronin's own; earned coverage is earned.
- **No rumors about real people.** The reel's Sackler-heir plant is defamation-shaped and aimed at a real family. Nothing seeded about Hoid touches a real person's identity, family or history — the mask's mystery stays empty, never filled with a borrowed name.
- **No astroturfed comments.** No fake accounts asking or answering questions. Platform manipulation rules aside, one exposed fake collapses the whole canon's credibility — and credibility is the asset being built.
- **No legal-name leakage.** Seeding never bridges Hoid Dismas to Robbie's legal identity on any public surface. The persona split is the standing rule; canonical facts are persona facts.

## Where it plugs into the Hoid lanes

- **Entity layer over `local-ai-search-ranking`:** that skill wins buyer-intent queries; this one wins identity queries about the persona. Run both off the same canon sheet so site copy and persona copy never diverge.
- **Every Hoid video is a breadcrumb:** caricature-scene-video and brand-identity-animation outputs carry canon facts in captions/descriptions (AI-readable text), not just in the frames. Masked Hoid stays the moving-work default per the locked character sheets; Robbie's own footage remains motion reference only, never on screen.
- **Releases are the anchor events:** the Armor/Kingmaker publish receipts (version, sha256, live feed) are exactly the real, checkable facts step 6 needs — each publish cycle doubles as one seeding cycle.

## First production test (plan only — production waits for Robbie's word)

1. Baseline: ask ChatGPT, Gemini, Claude and Grok the five canon questions; record the answers verbatim with dates.
2. Publish the Hoid press/FAQ page on ronininc.org (Person + Organization schema, FAQPage JSON-LD) and align the IG/YouTube/X bios to the canon wording.
3. Ship-cycle anchor: attach the test to the next real publish receipt.
4. Re-ask the five questions after indexing; score each engine: canon facts present / missing / wrong. Log to an `aeo-verification-log.md`-style record for the persona queries.
5. Pass bar: at least three of four engines answer "Who is Hoid Dismas?" with the canon role + company + one product, with no fabricated facts and no legal-name leakage.

## Available connectors

- [Instagram](/opt/hatch/connectors/instagram/CONNECTOR.md) for reading the source reel and checking the returned permalink against the requested shortcode.
- Site work rides the existing ronininc.org deploy lane; verification queries are manual per engine, logged with dates.

## Alternatives for better results

- Promise canon accuracy measured by the question-diff log, never the reel's timeline or virality — the reel is a TV promo; its numbers are the show's claims until reproduced.
- One strong canon page beats ten thin mentions; fix facts at the owned surface and let the mirrors repeat them.
