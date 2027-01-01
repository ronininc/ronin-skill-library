# Character reel render

## Lock the character and the spec before rendering

- Use the saved character the user names, never a generated stand-in or a reference set the user already rejected. When reference images are rough renders of that character, treat them as scene and pose reference and rebuild the character to the saved design in every shot.

- Write the full shot list from the user's spec before generating anything. Carry every named beat, camera position, transition, spoken line and closing shot into the list, and treat a correction to any beat as replacing the earlier version of that beat everywhere it appears.

- Keep talking shots as the camera focused on the character in the scene, with the setting visible behind them. Never render an isolated talking head, and never put the camera in the character's hand unless the user asks for a held camera.

## Render speech and mouth in one pass

- Generate each spoken shot in a single pass where the model performs the line and the voice together, the way the user's other character reels are made. Do not lay a separate narration track over a moving mouth and call the result lip sync.

- Check every delivered cut by watching the mouth against the words. Mouth movement that does not register the actual speech is a failed cut, however good the rest of the shot looks, so regenerate that shot instead of presenting it as corrected.

- Name any remaining sync imperfection plainly when a cut is shown. Never label a cut final while its mouth and words still disagree.

## Render cycles as one continuous piece

- Build a multi-scene piece as cycles of one continuous explanation, with the same character, wardrobe and visual language carrying through each scene. Each clip must feel like the next moment of the same piece, never a disconnected clip in a new style.

- Check scene logic across the whole sequence before assembling. Geography, cause and effect, entrances and exits, and transition devices must agree beat to beat, so a portal entered in open air is exited the same way and a fall lands where the fall was headed.

- Stage action the way the spec describes it in space. A jump off a roof into a floating portal starts in open air, a chase stays behind the runner, and a landing height reads as the height named, checked against the assembled sequence rather than assumed from the prompt.

## Present the cut with its imperfections named

- Show the finished cut itself with a short note on what was checked. Name any beat that still misses the spec instead of letting the user find it.

- Keep a corrected cut from superseding a working one until it passes the same checks. A new render that fixes one beat and breaks speech, character or continuity is not an improvement to present as done.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Regenerate the single failed shot against the locked character and shot list instead of re-rendering the whole piece, then recheck the joins so the replacement still reads as part of the same cycles.
