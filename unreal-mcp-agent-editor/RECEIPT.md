# RECEIPT — Unreal MCP intake (reel Dg_IXEMOpWw)

- **Source reel:** Instagram reel Dg_IXEMOpWw by @lizthedeveloper ("Future Infinitive"), uploaded 2026-12-15, 28 s, ~97,254 plays / 2,470 likes / 173 comments at fetch. Shortcode verified upstream (returned URL matches Dg_IXEMOpWw). Caption: "Oh yeah I am still running a game jam well y'all can come too I guess" — an aside; the video never mentions the jam.
- **Deliverable:** `~/workspace/custom-skills/unreal-mcp-agent-editor/SKILL.md` (this receipt beside it). INDEX.md and REGISTRATION-QUEUE.md NOT touched — main serializes those.
- **Suggested index line:** **unreal-mcp-agent-editor** — UE 5.9's first-party Unreal MCP graded (reel Dg_IXEMOpWw, @lizthedeveloper): Epic's own MCP server in the editor (arrived 5.8, on-by-default and auto-starting in 5.9, localhost:8000, no auth, Experimental), toolsets for Blueprints/materials/Sequencer/PCG/Niagara/levels/profiling/Fab, Unreal Assistant running Claude Code/Codex/Cursor in-editor; "holy grail" hype graded partly true, "AI cinematics" prediction unverified, the caption's game jam unverifiable (no format anywhere). Artifact seat-walled (no Unreal seat); absorbed: the five-part vendor tool-wiring test and the operating cautions (unauthenticated local surface, serialized calls, money-adjacent Fab tools behind approval).

## Transcription route — RECOVERED IN FULL

- **yt-dlp worked this time** (unlike the two intakes immediately before this one): `~/.local/bin/yt-dlp -j` on the reel URL returned full metadata, DASH audio/video formats, thumbnails, and 12 sampled comments — no login, no empty-response block. Media downloaded (540×960 video + audio, merged MP4, 4.6 MB).
- **ASR:** faster-whisper, installed into a throwaway venv (system pip is PEP-668-locked; the first venv attempt died on the 512 MB /tmp tmpfs filling — moved to `~/workspace/.scratch-reel-liz/`, since removed). Audio resampled to 16 kHz mono; `small.en` model, VAD on. Two route faults fixed en route: a PyAV API incompatibility (fed the model a NumPy array instead of a filename) and a 44.1 kHz first pass that produced one hallucinated segment (discarded; the 16 kHz pass is the transcript of record).
- **Cross-check:** the reel's burned-in word-by-word captions were read from extracted frames at 1 s intervals (frames at 1, 2, 4, 6, 8, 11, 15, 17, 21, 24, 27 s) and match the ASR, including the closing line. Transcript of record (~28 s):

  > "Unreal Engine 5.9 has first-party MCP support. Y'all. For those of you who have been in game dev and doing stuff with agents, you know that this is it. This is the holy grail. We're gonna see some full — like, oh man. AI cinematics are gonna go insane with this. Uh… cancel all my meetings, Claude."

  (ASR heard "Cancel on my meetings"; the burned-in caption and sense settle it as "cancel all my meetings, Claude" — she is addressing her agent. One ASR/caption ambiguity, disclosed, immaterial to every grade.)
- **What the reel actually is:** a 28-second talking-head news reaction — no tool demo, no screen capture, no jam content. The capability is **Unreal MCP**, Epic's first-party MCP server for the Unreal Editor. The game jam exists only in the caption.

## Sources used (primary first)

- Epic, "Unreal Engine 5.9 is now available" (unrealengine.com/news) — Unreal MCP auto-launch, persistent sessions, viewport screenshots, expanded toolsets, FabToolset, Unreal Assistant with Claude Code/Codex/Cursor/OpenCode, expanded Python APIs, MetaHuman Animator automation, GaiA/Kimodo.
- Epic, "Unreal Engine 5.9 Released" (forums.unrealengine.com) — same feature set; new GitHub repo under the updated EULA of 10 Dec 2026 permitting source distribution.
- Independent teardowns read against Epic's docs (both accessed 2026-12-26): better-design.com/blog/unreal-mcp (5.8 arrival 23 June 2026, Experimental warning, 127.0.0.1:8000/mcp, All Toolsets requirement, Generate Client Config flow, "ships with the engine at no extra charge, under the normal Unreal Engine license"; ue-mcp and EngineWire MIT) and blendedboris.com's Unreal MCP setup post (on-by-default in 5.9, no login, one-call-at-a-time and not-for-remote-use per iRender's teardown of the same docs).
- The reel's own comments (12 sampled via yt-dlp): corroborate community reception (MCP-in-Unreal discussion, an unanswered "Where can I find out about this game jam?", a user asking about hooking a home AI box into "5.9 unreal") — used only as reception evidence, never as fact sources.

## Verified vs unverified

- **Verified against Epic's own publications:** UE 5.9 exists (released 10 Dec 2026); Unreal MCP is Epic's first-party plugin; it arrived in UE 5.8 and in 5.9 is on by default, auto-starts, persists sessions; toolset scope (actors, Blueprints, materials, MetaSounds, PCG, Niagara, Sequencer, levels, profiling, gameplay test, viewport screenshots, FabToolset, Movie Render Graph jobs); Unreal Assistant runs external agents in-editor; localhost:8000/mcp with no authentication; Experimental status with Epic's API-drift warning; no extra charge under the standard UE EULA.
- **Partly true:** "the holy grail" — broadest first-party agent surface in a major engine, graded down for Experimental status, serialized tool calls, and the unauthenticated local surface.
- **Unverified:** "AI cinematics are gonna go insane" (prediction; substrate real, no shipped result of record found); the game jam (no name/dates/rules/link recoverable from the video, caption, or sampled comments — graded as no-content, and no jam method was invented to fill the gap).
- **Stack facts relied on:** "no Unreal seat" is recorded in the INDEX entries for `belief-state-npc-perception` and `motion-matching-animation-selection`; the MetaHuman EULA caution in the latter was not re-litigated here (not this reel's subject).

## Walls hit

- /tmp tmpfs (512 MB) filled during the first venv install — recovered by moving scratch to ~/workspace and cleaning up after.
- PyAV/faster-whisper version friction and one sample-rate ASR failure — both fixed in-route; the failed pass was discarded, not graded from.
- No security/execution-risk notices were drawn by any step in this intake; the contingency did not trigger.
