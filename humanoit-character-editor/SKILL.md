---
name: humanoit-character-editor
description: >-
  A free editor in the browser for one detailed 3D person: body, face, strands of hair, sewn clothes, poses, and export
  as GLB, VRM or OBJ. It brings its own MCP server, so an agent can shape the character while the user watches. The code
  is MIT, but the body inside every export comes from Epic's MetaHuman data and stays under Epic's terms, which the
  owner has to read and accept personally. Use WHENEVER someone says "make my hero", "design the main character",
  "hair and clothes for my 3D person", "MetaHuman alternative", "character for Unity or Godot", "VRM avatar". For the
  one figure people look at closely. Take mpfb2-human-generator for streets full of people, for a script without a
  person at the screen, and when the figures must be free of Epic's terms.
---

# Humanoit: one hero, made with care

An open world needs one figure that is looked at from close by. This editor joins what otherwise takes three paid
programs: shaping the face, combing hair, and sewing clothes from flat patterns.

- **Source:** https://github.com/azakhary/humanoit, read at commit `c4ebe88` (2026-12-29); `package.json` says 1.5.0, the newest tag is v1.1. Checked 2026-12-30.
- **Licence:** code MIT; the character itself is Epic's MetaHuman data · **Runs on:** desktop Chrome or Edge on Mac, Windows and Linux
- **An agent drives it by:** its own local MCP server, after a person has opened the editor, paired it and given three permissions
- **Not run here:** the character files (83 MB) come only after somebody has accepted Epic's terms, and an agent must not do that for the owner. The program parts were installed, the editor was never opened. Everything below was read in the project's own documents and source at the commit above.

## Pick it when

- One main figure needs a face, hair and clothes of its own.
- A person sits at the screen and wants to watch, correct and approve.
- The figure must come out with a skeleton for Unity, Unreal, Godot or the web.
- Not for crowds, not for a server without a screen, not for animals.

## Licence: what you may do

| Part | Licence | Sell a game made with it | Ship it inside your product |
| --- | --- | --- | --- |
| Code, documents and three "Soft Porcelain" skin maps | MIT | Yes | Yes, keep the notice |
| Body shape, skeleton and skin in every export | Epic's Unreal Engine terms | Yes, in other engines too. **Before a game that earns money is given out, the owner must send Epic its release form (unrealengine.com/release), also when nothing is due.** Payment generally starts at 10 million dollars a year for the company, or 1 million for one product (then 5 percent) | Ask a lawyer first |
| Library: Lexi, Sora 05, Shadow Blonde, Footsie 2 | Their own content terms | Read them first | Read them first |
| Built-in faces, clothes, looks and jewellery | None named; the MIT licence "excludes models, data, artwork and media" | Not settled, ask the author first | Not settled, ask the author first |
| Hair made from a portrait photo (SAFE-Hair) | Research only | No | No |
| Fine structure for stockings | Rights still under review | Leave it | Leave it |

- Epic's terms name AI agents: whoever downloads through one is bound as well. The owner reads and agrees, nobody else.
- The VRM export writes "only the author, not commercial, no passing on" into the file.
- No real person's face without that person's consent, also when a photo is only the starting point.

## What it needs

- Desktop Chrome or Edge; Node.js 22.12 or newer; 83 MB of character files.
- The helper "Companion" (`npm run companion`, part of the project) for connecting an agent and for clothes that fall and fold.
  The clothes need a second setup too: install `uv` (Mac: also Apple's Command Line Tools, Windows: also Git), then run
  `npm run setup:cloth` on a Mac or `node companion/windows/setup.mjs` on Windows. The documents name no way for Linux; a note in
  the editor names the Mac's command, with Git and C++ build tools. Clothes sewn from patterns do not work on an Intel Mac. All of it lies in `~/Humanoit`.

## Install

Only to look first: https://humanoit.dev is the same editor without installing. Epic's terms count there too, so the owner
opens it. For work with an agent, install it:

```bash
git clone https://github.com/azakhary/humanoit
cd humanoit
npm ci
npm run setup:local
npm run dev
```

The owner runs `setup:local` in person: it asks for a folder outside the project, shows Epic's terms and downloads the
figures. After `npm run dev` the editor is at http://localhost:5848. `--accept-terms` answers the question about Epic's
terms in advance. An agent does not set it on its own.

## The working loop

1. **A person starts:** New Project, "Petite", choose a folder for projects.
2. **Connect the agent.** Entry for any MCP client on the same computer:

```json
{ "mcpServers": { "humanoit": { "command": "node",
  "args": ["/absolute/path/to/humanoit/mcp/server.mjs", "http://localhost:5848"] } } }
```

   First start the helper "Companion" in a second terminal, in the project's folder, and leave it running: `npm run companion`.
   Then in the editor: Settings, Integrations, "AI assistant (MCP)", "Enable MCP". If it asks, press "Connect" and, in the small
   window, "Allow connection". Copy the instructions and close Settings: while it is open, the agent can look but not change.
   The instructions hold a code that lives five minutes. The agent answers with `humanoit_pair`. Three permissions are given one by one: control,
   pictures of the view, project files.
3. **Look before touching:** `humanoit_inspect` and `humanoit_list_controls` say what is open and which controls exist.
4. **Shape in this order:** body, face, hair (`humanoit_design_hair`, then `humanoit_apply_hair_design`), clothes
   (`humanoit_wear_garment`, `humanoit_list_outfit`), pose. After every step the person looks at it.
5. **Save** with `humanoit_save_project` before every bigger change. One agent and one editor tab at a time.
6. **Export** for a game:

```json
{ "preset": "game", "name": "hero_01", "boneNames": "ue5" }
```

   as arguments of `humanoit_export`. The file has a skeleton and normal glTF materials. `boneNames` also knows
   `mixamo`, `plain` (Mixamo without the colon) and `godot`. Take `ue5` when the movements come from
   `mesh2motion-rig-and-animate`: its script looks for exactly those names (not tried with a Humanoit file).

The guided way, "Open wizard", starts with pictures and asks for approval at each stage. It can use paid services, see below.
The project's folder `skills/` explains hair, face, hands, clothes and fitting in detail; read the one you need.

## Pitfalls

- **The picture freezes or stays blank:** tick "Safe graphics" in the launcher before choosing a project. The view is then plain
  and hides some hair; the project keeps its materials. Judge the look in the exported file.
- **White hair in Godot.** Hair colour sits in the vertex colours, which Godot 4.7.2 leaves switched off. `docs/game-engines.md` has the import script.
- **Dents instead of bumps in Unreal.** Flip the green channel of the normal map.
- **Bald or without brows.** "None · Geometry only" leaves out everything drawn by a picture. Use `"hair":"shell","cards":"solid"`.
- **The cloth does not move in the game.** Falling fabric lives in the editor. The export holds the fitted shape.
- **The anime face** is a preview in the editor. The GLB holds the normal head.
- **A cloud assistant cannot connect.** The server runs on the same computer as the browser.
- **A tab was reloaded:** compare file name, clothes and values with the last state before going on.
- **Eye exports made before 22 December 2026** should be made again: the file format of the iris changed.

## What leaves the computer

- Nano Banana (Google), Meshy and Tripo are paid services on the owner's account. Switching them on allows paid requests, and
  approving the ten fitting views can start one. Ask before every switch.
- Pictures of the view go to whatever model the assistant uses.
- Movement from a sentence needs a separate program that you run yourself.
- Projects stay in the folder that was chosen.

## The post against the repository

| The post says | Verdict | Why |
| --- | --- | --- |
| "make your hero: face, hair and clothes" | True | All three are in the editor |
| Free and open | Half true | The code is. The body belongs to Epic's terms, and hair from a photo is for research only |
| One AI product builds it alone | Not so | Any MCP client works, but a person opens, pairs, permits and approves |

## Fits with

- Everybody else in the street: `mpfb2-human-generator`. Hands and claws in another style: `limbkit-blender-limbs`.
- Movement: `mesh2motion-rig-and-animate`, `kimodo-text-to-motion`.
- Talking face from a recorded one: `video-texture-facial-animation`.
- Into the world: `babylonjs-game-engine`; loading any GLB safely: `gltf-draco-model-normalizer`.

## Before saying it is done

1. The owner has accepted Epic's terms personally and sent the release form before the first sale. The credits line of those terms
   is in the game's credits, and the game's user terms exclude warranty and liability for Epic's part.
2. The export was opened in the real engine: hair colour, eyes, skin and clothes were looked at from close by.
3. One walk and one sitting pose were tried; the clothes do not go through the body.
4. The editable `.humanoit` file is saved next to the GLB.
