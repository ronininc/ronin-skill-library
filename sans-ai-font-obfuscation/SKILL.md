# Sans AI Font Obfuscation — Glyph-Substitution Anti-Scrape Text, Graded

Distilled from @ariacodez (Aria Keshmiri / AriaCodez) reel DhbYL41x9s5 (2026-12-26, permalink verified against the shortcode, full stored transcript + on-screen text read) plus primary-source vetting 2027-01-01: Chrome Web Store listing (v6.2.0, updated 2026-12-21), Campaign Brief launch release (2026-12-02), designboom, The Register (2026-12-04), and the aifeed.cc decode of extension v4.5.8 (2026-12-07).

## What it is

Sans AI is a machine-resistant typeface + free Chrome extension. You write normally, highlight, right-click → "Obscure with Sans AI," and publish. Sighted readers see normal text; a text-layer scraper extracts scrambled codes instead of words. Modes: Web (HTML/embed snippet with the font built in), PDF (drop in a PDF/Word file, get a protected PDF back; Courier-matched spacing so screenplay page counts hold), Social (plain-text platforms, look-alike-letter scramble underneath).

Provenance, corrected from the reel: launched by TBWA\Melbourne with RMIT University's School of Media and Communication and the Australian Writers' Guild; typeface designed by Eino Korkala and Daniel Coull of Public Letters (Helsinki); technical collaborator dotdotdash. 395 characters, Courier-width, includes character support for Pitjantjatjara, Yankunytjatjara and Yolŋu Matha.

## Mechanism (from the aifeed.cc unpack of the extension's own code)

Three layers:
1. **Random code per character** — each of ~76 characters is swapped for a random code in Unicode's Private Use Area (U+E000–U+F8FF), normally fresh per document. A one-off embedded font draws the correct glyph at each code.
2. **Scrambled order** — text is cut into 2–4 character chunks, each stored backwards inside right-to-left override marks, with 1–3 invisible zero-width characters between letters. (A 68-character sentence becomes 238 stored characters.)
3. **Wobbled outlines** — glyph outlines nudged up to 2/1000 units, curves split, contours shuffled, so a letter cannot be matched by exact fingerprint.

## Claim grades

- "Looks totally normal to you and me" — **verified** (the demo, the store listing, and every independent write-up agree; PDF mode preserves layout/page breaks).
- "AI scrapers get gibberish / literally can't read it / can't train on it" — **partly true**. A passive bulk text-extractor gets PUA gibberish, which is how most training data is collected — that deterrent is real. As an absolute it is **false as stated**: the decoding font is embedded in the same HTML as the scrambled text (the key ships with the lock), and Måns Grebäck / aifeed.cc recovered 5 of 5 test sentences from saved HTML alone — no OCR, no AI — by rendering each PUA glyph from the embedded font and pixel-matching against the template fonts shipped inside the public extension (~0.2 s/page, extension v4.5.8, Dec 2026).
- "A screenshot can still beat it" (caption's own caveat) — **verified**; RMIT and the store listing state the same: vision/OCR reads visually legible text. The reel is honest here and the caption is more honest than its hook.
- "Researchers at RMIT University created it" — **partly true** (RMIT is a launch partner and presenter; creation was TBWA\Melbourne + Public Letters + dotdotdash + the Writers' Guild — see Provenance).
- "Highlight, right-click, obscure; works on websites and PDFs" — **verified** (store listing workflow; PDF/Word converter confirmed).
- "Completely free, no sign-up" — **verified** (Chrome Web Store; everything runs on the user's own computer, no accounts, no servers, no tracking per the listing and The Register; uninstalling removes saved data).
- "One single font is driving AI companies crazy right now" — **unverified vendor claim**, ad hyperbole; no AI company response is documented anywhere checked.
- Funnel flagged: comment "FONT" for the link — a keyword funnel for a free public store listing. The link was never needed; the extension is on the Chrome Web Store.

## Costs RMIT itself discloses (carry these into any use)

- Not currently compatible with screen readers — scrambling the underlying text breaks accessibility tools.
- Can break copy, in-page search, and automatic translation on protected text.
- Protects nothing already scraped or archived.
- Threat model is passive mass bots only, by its makers' own statement: "a deterrent, not a lock."

## Stack-first verdict

Ronin already holds the consent-signaling layer: the AI-exclusion rider on all five PolyForm repos + `robots.txt` ai-train=no in source (deploy pending, per MEMORY.md 2026-12-20), and the agent tollbooth (fixture-grade, not deployed). No filed skill covered glyph-level obfuscation — that mechanism is the new piece absorbed here.

But the use case is narrow for Ronin specifically: ronininc.org is a proof catalog engineered to rank in AI search answers (local-ai-search-ranking). Obfuscating public Ronin copy would defeat that strategy and break accessibility on the owner's own site. **Never apply to Ronin's public catalog, blog, or funnel pages.** Legitimate Ronin uses: client manuscripts/drafts a client asks to publish readably-but-not-bulk-scrapeably, member-gated document previews, and teacher/client document handouts — always with the deterrent-not-a-lock warning attached.

## Sovereign recipe (method absorbed, artifact not adopted as a dependency)

The pattern is reproducible locally with open parts, no Chrome extension required:
- Per-document random PUA substitution map + a subset font (fonttools) whose glyphs draw the true letters at the PUA codes; embed that one-off font in the page/PDF.
- Chunk-reversal + zero-width padding is optional garnish; the substitution + one-off font is the load-bearing layer.
- Local-only by construction: generation on the owner's machine, no upload, no account — matching the extension's own (verified) privacy posture.
- Gate before any real use: run the aifeed test against your own output — render the embedded font's PUA glyphs and pixel-match against the base template. If it decodes (it will, against a public base font), report the piece as deterrent-grade, never as protected/encrypted. Using a non-public base typeface raises the matching cost; it does not change the verdict class.

## Refused

- The "AI can't read it" headline as a claim Ronin repeats to any client — decoded in public within days of launch.
- Any use that trades away screen-reader accessibility without telling the owner of the text.
- The comment-keyword funnel as a distribution model for a free public artifact.

## Walls

- Key-ships-with-the-lock is structural: any renderer must receive the font, so any scraper that saves the page saves the decoder.
- OCR/vision and a human photographing the page bypass it entirely.
- Accessibility, search, and translation breakage are inherent to scrambling the text layer, not bugs a version update removes.
