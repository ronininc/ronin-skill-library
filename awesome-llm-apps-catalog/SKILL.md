# Awesome LLM Apps — The 149K-Star Template Catalog (Cherry-Pick Source, Not a Payload)

Distilled from @mrfaisalamin.ai (Faisal Amin | AI Automation) reel DhWIiEqOIfE (2026-12-24), a screen-share pitch for **Shubhamsaboo/awesome-llm-apps** — GitHub's giant catalog of 100+ AI agent templates, agent skills and RAG apps. The reel's numbers are unusually honest: the star count and the catalog contents check out almost exactly against the live repo. What the reel sells past the numbers is the usual shape — the code is free, but running nearly all of it means handing your business data to metered cloud APIs, and the "free install guide" is gated behind a comment funnel for a repo that is public and one search away. The catalog's real value to Ronin is two distribution mechanisms (one-command skill install, a CI eval gate on skills) and a handful of genuinely novel micro-skills worth cherry-picking through the belt — never a bulk import. Companion to the whole intake series: Ronin's skill library is the vetted, local-first version of what this catalog is the unvetted, cloud-first version of.

## What it actually is (from the primary source, not the reel)

- **The repo:** `Shubhamsaboo/awesome-llm-apps` (maintainer Shubham Saboo), created 2024-04-29, Python, actively pushed (2026-12-24). **149,310 stars and 22,055 forks** at vetting (GitHub API, 2026-12-25). **Apache-2.0.** No releases or tags — it's a living template tree, not a versioned product.
- **The catalog:** 100+ projects across starter AI agents, advanced/multi-agent teams, voice agents, MCP agents, generative-UI agents, game-playing agents, RAG tutorials, framework crash courses — plus two newer lines the reel leans on: **Agent Skills** (Project Graveyard, First Reader, Scope Creep Detector, Commit Archaeologist, Dependency Doctor, Notary, Shift Brief, ~11 listed) and **Coding Agent Plugins** (Open Capture). Featured projects on the README — ExcaliFlow Live, Insurance Claim Agent Team, Open Capture — match the reel's screen-share exactly.
- **The two install shapes, which the reel blurs into one:** (1) the **agent skills** genuinely are one-command — `npx skills add <repo path>` drops a skill into Claude Code / Codex / Cursor, and the README states every skill "ships real code and passes a security + eval CI gate" (the repo does carry `skill-evals.yml` and a large `app-ci.yml` workflow — the gate exists as CI; its depth was not independently audited). (2) The **100+ apps** are per-project templates: `git clone` → `pip install -r requirements.txt` → enter your API keys → `streamlit run`. There is no one install for the collection.
- **The cost fine print is in the repo's own quick start:** "Enter your OpenAI and SerpAPI keys in the app. API usage may cost money." The dominant template pattern is a Streamlit shell wired to hosted model APIs (Gemini, OpenAI GPT, Claude, Grok, DeepSeek) plus metered data APIs (SerpAPI, Yahoo Finance). A minority of apps are explicitly "(Local & Cloud)" with local-model paths (AI Legal Agent Team, AI Travel Agent). The agent skills run inside the user's coding agent — cloud by default.
- **The pitch layer:** the reel re-aims a developer catalog at business owners — competitor research, sales intelligence, data analysis, customer support are real catalog entries (AI Competitor Intelligence Agent Team, AI Sales Intelligence Agent Team, AI Data Analysis Agent, Customer Support Voice Agent) — wrapped in unmeasured outcome claims (cost savings, reduced admin, more sales capacity) and the creator's own funnel: comment "APPS" for the install guide + repo link, follow for more. The repo is public; the README quick start is the entire install story. The gate is engagement, not access.

## Claim grades (reel vs record)

| Reel claim | Grade |
|---|---|
| "Awesome LLM Apps, nearly 150,000 GitHub stars" (caption: "over 149,000 stars") | **Verified** — GitHub API at vetting: 149,310 stars, 22,055 forks. The repo's own banner rounds it to "150K." One of the rare reels whose headline number is exact. |
| "Over 100 open source AI projects" / "100+ AI apps" | **Verified** — the repo's own description and README catalog: 100+ projects across agents, skills, RAG, MCP, voice and more; every category the reel scrolls past (starter agents, featured projects, the named skills) matches the README verbatim. |
| "Completely free" / on-screen "100% free and open source. Clone it, ship it, sell it." | **Partly true** — the line is the README's own, and the license position is real: Apache-2.0 code, free to clone, ship and sell. But "completely free" dies at runtime: most templates require paid cloud API keys and metered usage — the repo's own quick start concedes "API usage may cost money." Code free ≠ run free. |
| "One command, one install, and it'll give every single skill real code" | **Partly true** — one-command install (`npx skills add`) is real for the ~11 Agent Skills only. The 100+ apps are per-project clone + pip + keys + Streamlit. The reel generalizes the skills line's best property across the whole catalog. |
| Skills "pass through security and eval" | **Verified as the repo's own claim, with CI behind it** — README states it verbatim; `skill-evals.yml` + `app-ci.yml` workflows exist in the repo. Gate depth and coverage were not independently audited, and the reel repeats a maintainer self-description as if it were a third-party certification. |
| The business categories exist (competitor research, sales intelligence, data analysis, customer support) | **Verified as catalog entries** — all four map to named projects in the README. Existence is all that is verified; nothing measures whether they do the job well. |
| Business outcomes: less repetitive work, lower costs, more sales capacity, "scale without increasing headcount" | **Unverified** — marketing outcomes with no measurements, case studies, or benchmarks anywhere in the reel or the repo. |
| "This open-sourced 100+ AI apps is being slept on" / business owners don't know about it | **False as stated (framing)** — at ~149K stars and 22K forks it is one of the most visible AI repositories on GitHub. It is many things; undiscovered is not one of them. |
| "The most powerful GitHub open source skill that I have seen" | **Opinion, plus a category slip** — it's a template collection, not a skill; the superlative is the creator's pitch, not a finding. |
| Creator's standing claims (bio: "£5M Saved In Operating Costs", "AI Revenue Employees") | **Unverified** — his own marketing; nothing checkable offered. Not repo claims and not graded as such. |
| Comment "APPS" and he'll send "the free install guide and repo" | **Funnel, flagged** — the repo is public and free; the README quick start is the whole install. The comment gate buys him engagement, not the viewer access. Refused as a source route: this skillset takes everything from the repo directly. |

## License verdict

- **The collection's own code: Apache-2.0 — clean.** Commercial use, modification, shipping and selling are all permitted. This is what makes cherry-picking individual items through the belt legal as well as sensible.
- **No weights ship.** It is a code/template library; there is nothing to pin. The models are reached through APIs at runtime.
- **Per-item fine print still applies:** each template drags its own dependency stack and framework terms, and the hosted services the templates call (OpenAI, Gemini, Claude, xAI, SerpAPI…) are metered commercial APIs under their own terms. "Sell it" is licensed for the code — a business built on the default templates is a cloud-API cost structure wearing a free-code headline. Any single item absorbed into Ronin gets its own license read at intake, as always.

## Egress map

- **The catalog itself: none.** It is source you clone and read; nothing phones home.
- **The templates' default posture: total cloud egress.** The standard app takes the user's keys and sends the working data — CSVs and spreadsheets (data analysis), documents (RAG), customer questions (support), competitor targets (research) — to hosted model and data APIs. That is precisely the data the reel tells business owners to feed it, and precisely the flow Ronin doctrine refuses: business data leaves the machine to a third-party API by design.
- **The exceptions are the minority:** a few "(Local & Cloud)" apps carry local-model paths, and a template's endpoint is just a line of code — the Streamlit shell, tool wiring and prompt pattern survive re-pointing at a pinned local brain. The shipped default does not run local; the pattern can.
- **The agent skills' egress is the host agent's:** installed into Claude Code / Codex / Cursor, they run wherever that agent runs — cloud by default.
- **No hosted demo is involved, and no Robbie material goes anywhere near this:** the funnel (comment "APPS", follow) is refused as a source; the repo is public and was read directly.

## Hardware / seat constraints

- **Trivial compute, real token bills.** Python/Streamlit templates run on any seat; the cost center is per-call API metering, not hardware. Local-model variants inherit the usual seat rules (RAM/VRAM budget, PP/TG grading) from `local-llm-pp-tg-benchmark` and `moe-expert-offloading`.
- **Key sprawl is the operational constraint:** each app wants its own set of provider keys (OpenAI + SerpAPI in the quick start alone). A business running ten templates is managing ten metered vendor relationships — the opposite of the Launcher's one-install, preconfigured shape.

## What Ronin already has vs the gap

- **HAVE — the vetted version of this exact idea:** Ronin's own skill library (this intake series) — distilled skillsets, each with claim grades, a license verdict, an egress map and a sovereign recipe, registered in INDEX.md with a registration queue. The catalog has scale and zero per-item vetting; the library has vetting and no public catalog surface. They are the same shape at opposite discipline ends.
- **HAVE — the business surface the reel pitches:** competitor research, sales intelligence, data analysis and customer support are Ronin Inc's actual product territory (CRM, Armor, the local stack), built local-first. The reel is selling Ronin's customers a cloud version of Ronin's own shelf.
- **HAVE — the catalog-as-proof pattern:** public repos as a browsable showcase is already Ronin doctrine for its own repos.
- **GAP (real, small, two mechanisms):** (1) **One-command skill install** — `npx skills add`-style installation of a skill into an agent is a distribution mechanism Ronin's library doesn't have; registration is still a manual index/queue step. (2) **A CI eval gate on skills** — their `skill-evals.yml` runs skills against evals in CI before they land; Ronin's gate is the intake vetting itself, done once by hand. A CI gate is the scalable form of the same discipline.
- **GAP (cherry-picks, not a system):** a few catalog skills name micro-jobs with no Ronin counterpart — **Commit Archaeologist** (reconstruct why a code region exists from its commit history), **Scope Creep Detector** (diff-vs-stated-intent check), **Notary** (a checkable receipt for every number an agent reports — adjacent to Ronin's receipt discipline, productized as a skill), **Dependency Doctor** (manifest hygiene checks). Each is a candidate for its own belt intake if dropped; none justifies importing the catalog.
- **NOT A GAP:** the 100+ apps. Cloud-key templates aimed at the hosted posture are not missing Ronin capability — they are the thing the stack exists to replace.

## Sovereign recipe

1. **Absorb the distribution pattern, not the catalog.** The borrowable upgrades for Ronin's skill library: a one-command install path for Kingmaker skills, and a CI eval gate on registration modeled on their `skill-evals.yml` — the scalable form of the vetting this intake series does by hand.
2. **Cherry-pick by belt, never bulk-import.** Individual catalog items (Commit Archaeologist, Scope Creep Detector, Notary, Dependency Doctor are the named candidates) enter only as individual intakes: license read, egress map, local re-point, claim grades — Apache-2.0 makes it legal; the belt makes it safe.
3. **Re-point or refuse.** Any template whose default endpoint is a hosted API gets its endpoint swapped to a pinned local brain before it touches Ronin or customer data. Templates that cannot run local stay references, never payload.
4. **Refuse:** the "completely free" framing in any Ronin copy (code free ≠ run free — say which meter is running); the comment-gated funnel as a source route (the repo is public; go direct); the business-outcome claims (unmeasured); and the "slept on" discovery framing for a 149K-star repo.

## Available connectors

- [Instagram](/opt/hatch/connectors/instagram/CONNECTOR.md) for reading the source reel and checking the returned permalink against the requested shortcode.
- The GitHub repo itself — `Shubhamsaboo/awesome-llm-apps` (README, LICENSE, `.github/workflows/`) and the GitHub API repo record for stars/forks/license — read the license file and the API record, never the badge or the banner.

## Alternatives for better results

- Judge any single catalog item by running it locally against a pinned local brain with the endpoint swapped — never by its README placement or the maintainer's "featured" ordering.
- For the two mechanism gaps (one-command install, CI eval gate), spec from the workflow files in the repo rather than from any creator's walkthrough of them.
