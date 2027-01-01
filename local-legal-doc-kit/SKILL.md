# Legal Doc Kit

## Purpose

Turn General Legal's open-sourced legal template library into Ronin Inc's governed document pipeline. The library (https://github.com/General-Legal/legal-templates, verified live 2026-10-04) is 12 attorney-drafted templates under **CC0 1.0 Universal** — public domain, free to use, modify, and distribute for any purpose without attribution. Each template ships as LLM-optimized markdown where `<mark>` tags indicate the exact fields to customize, plus the original .docx. (Source: @keeran.ai reel https://www.instagram.com/reel/DeFjXe4AboQ/, 2026-10-04; repo found and verified by Muse, not handed over by the creator's "comment LEGAL" funnel.)

Not a software remake — a content library. Nothing to reverse-engineer; CC0 allows full import. The governance is in how documents get *generated*: fixed template + marked fields + version pinning + approval before anything is used.

## The 12 templates (verified 2026-10-04)

| Template | Ronin use |
|---|---|
| mutual-nda, one-way-nda | Client onboarding, partner/vendor conversations, deal discussions |
| master-services-agreement | Client engagements — the bespoke software and website work he sells |
| advisor-agreement | Advisors, equity compensation, IP assignment |
| privacy-policy-us, privacy-policy-gdpr | ronininc.org, the Ronin Supply store, CRM/PWA surfaces |
| terms-of-use | ronininc.org and store |
| cookie-notice | Site compliance alongside the privacy policy |
| dpa-us, dpa-global | Client data-processing terms when his systems touch customer data |
| business-associate-agreement | If any health-adjacent client work ever touches PHI |
| employee-offer-letter | California exempt hires (template is CA-specific) |

## How governance lays on top

The pipeline is deterministic by construction:

1. **Template is the fixed source of truth.** Imported into the CRM pinned to the repo version. Template text is never edited by generation — it changes only when Robbie approves a new pinned version.
2. **Solomon fills marked fields only.** The `<mark>` tags are the complete list of what varies (names, dates, amounts, jurisdictions). Generation = template + field values from CRM data. No invented clauses, no novel legal language, ever.
3. **Every document is an audited artifact.** Template name + pinned version + filled field values + who approved + timestamp, committed to the evidence trail (Intent → Evidence → Governance → Decision → Authorization → Audit).
4. **Nothing that creates obligation moves without his tap.** A generated NDA/MSA/offer letter is a draft until Robbie approves it. Anything he actually signs or sends to a client gets his real attorney's eyes first — the standing rule for anything that creates legal obligation.

## Client-facing product angle

Agency clients need exactly these documents when they buy bespoke software: an MSA for the engagement, an NDA before discovery, a privacy policy and terms for the thing he builds them. Governed document generation becomes part of client onboarding — template-driven, versioned, auditable — instead of a $3,000 law-firm line item. The sellable edge is the audit trail: the client can see exactly which template version their agreement came from.

## Operating rules

1. **Templates are attorney-drafted starting points, not legal advice.** Muse is not his lawyer and never plays one. Anything signed, sent to a client, or relied on in a dispute gets his actual attorney's review. Say this plainly when it matters.
2. Never generate legal language outside the template's marked fields. A clause the template doesn't have is a clause that needs his attorney, not a clever completion.
3. Template versions are pinned on import. A repo update does not silently change his documents — new versions get his tap before adoption.
4. CC0 means the credit footnote is a request, not a requirement — but keep it anyway. It's their ask, it costs nothing, and it sources the document.
5. Privacy policy / cookie notice / terms of use for his own sites get his tap before publishing, same as any public-facing content.
6. The templates are US-oriented (the offer letter is California-specific). Non-US use gets flagged, not assumed.
7. Standing rules ride along: sourced claims, publish toggles his, no outreach changes, $0 new spend.

## Available connectors

Use `muse.connector_search` to find the current connector docs before following recovered instructions.
