---
name: moonray-film-renderer
description: >-
  MoonRay turns a finished 3D scene into film-quality still pictures by following light rays: it is the renderer that
  DreamWorks uses for its animated films, open source under Apache-2.0. It is for trailers, key art and reference
  pictures. It is NOT part of a running game: it works on one picture until that picture is clean. No ready program was
  found in the project; it is built from source on Rocky Linux 9 or a Mac with Apple silicon. Use WHENEVER someone
  says "movie lighting", "DreamWorks renderer", "MoonRay", "film-quality trailer shot of my world", "render my USD
  scene", or asks whether a film renderer can make a game look better. Says honestly when Blender's own Cycles is the
  better choice (nearly always for a small team). Complements blender-blockout-keyframe-video and happwan-previz-to-final;
  for light inside the game use three-geospatial-sky, filament-realtime-engine or babylonjs-game-engine.
---

# MoonRay: film pictures from a finished scene

MoonRay is a program with one job: scene in, picture out. It follows light as it bounces through the scene (path
tracing), the way animated films are made, and it takes its time. In an open-world project it belongs to the marketing side: a trailer,
a poster, or a reference picture that shows how the light in the game should feel.

- **Source:** https://github.com/OpenMoonRay/openmoonray, read at commit `4d9c3df` (2026-12-23); the newest version tag, v2026.51.0, is another commit. The code itself sits in about twenty linked repositories. Checked 2026-12-30.
- **Licence:** Apache-2.0 · **Runs on:** Rocky Linux 9 (x86_64) or macOS 14 and newer on Apple silicon; a graphics card is optional
- **An agent drives it by:** the command line: `moonray` for its own scene files, `usdrecord -r Moonray` for USD
- **Not run here:** it has to be built from source first, and pictures are the only thing it makes. No picture was rendered here. Everything below comes from the build guides, the test scripts and the source code.

## Pick it when

- A few pictures or a short film must look like a feature film, and somebody can keep a Linux or Mac build alive.
- The team already works in USD (the scene format of film studios) or in Houdini, for which there is an official plug-in.
- Take Blender's Cycles instead when the scene is in Blender and the team is small. It is installed already and needs no detour.
- Never pick it for the light inside the game. Use `three-geospatial-sky` for sky and sun, `filament-realtime-engine` or `babylonjs-game-engine` for materials.

## Licence: what you may do

| Part | Licence | Sell a game made with it | Ship it inside your product |
| --- | --- | --- | --- |
| MoonRay | Apache-2.0 | Yes; the licence sets no conditions for pictures | Yes, with licence and notices |
| Parts taken from others | Listed in `THIRD-PARTY.md`, for example Embree (Apache-2.0) | Yes | Yes, keep that file |
| About 30 libraries the build downloads | Each its own, most of them not named in that file. libmicrohttpd (built without HTTPS, as here) is LGPL or eCos, as you choose | Yes | Read them first: libmicrohttpd's own source code has to be offered with it |
| OptiX SDK, only for NVIDIA cards | NVIDIA's terms, needs an NVIDIA developer login | Yes | **No**, it may not be passed on |
| Houdini, only for that plug-in | Commercial | As your Houdini licence says | No |

- The Apache licence gives no right to the names DreamWorks or MoonRay. "Lit with MoonRay" is a fact; a DreamWorks logo is not yours.

## What it needs

- Linux: the guide covers Rocky Linux 9 with GCC 11 or 14. For an NVIDIA card also CUDA 12.8, driver 570 or newer and the OptiX 7.6 headers.
- Mac: Apple silicon, macOS 14 or newer, the full Xcode (the small command-line tools are not enough), CMake 3.24 or newer, Git LFS. Metal support is built in.
- Time and disk: the first build also builds every library it depends on, USD included. The project's own ready-made build image, `aswf/ci-moonray`, is a 4 to 5 GB download and holds the tools, not a finished MoonRay.

## Install

On a Mac, from the project's guide (line 2 from Xcode 26 on):

```bash
sudo xcode-select --switch /Applications/Xcode.app/Contents/Developer
xcodebuild -downloadComponent MetalToolchain
brew install cmake git-lfs
git lfs install
git clone --recurse-submodules https://github.com/OpenMoonRay/openmoonray.git
cd openmoonray
export MOONRAY_WORK_ROOT="$HOME/moonray-work"
profile=macos-vfx2026
cmake -S building --preset "$profile" -B "$MOONRAY_WORK_ROOT/build/$profile" -DMOONRAY_WORK_ROOT="$MOONRAY_WORK_ROOT"
cmake --build "$MOONRAY_WORK_ROOT/build/$profile" --target moonray
source "$MOONRAY_WORK_ROOT/install/${profile}-moonray-release/scripts/setup.sh"
```

The last line is needed again in every new shell, after the `export` and the `profile` line.

On Rocky Linux 9 `sudo dnf install -y git git-lfs` takes the place of the first three lines. After `cd openmoonray` run `sudo bash building/scripts/install-rocky9-prerequisites.sh`, choose the compiler as `building/Rocky9/README.md` says, again in every shell that builds, and set `profile=rocky9-vfx2026`. To use an NVIDIA card take `rocky9-vfx2026-xpu`; the first `cmake` line then also needs `-DOPTIX_ROOT=<folder of the OptiX SDK>`. A build that was interrupted goes on with the same command.

## The working loop

1. Prove the build before any own scene. This makes four or more small test pictures:

```bash
bash building/scripts/smoke-test.sh "$MOONRAY_WORK_ROOT/install/${profile}-moonray-release" "renders/$profile" scalar vectorized auto
```

2. Bring the scene over as USD. In Blender: File, Export, Universal Scene Description. Lights and camera go along; untick "World Dome Light" unless the sky is a picture: MoonRay turns a one-colour sky into pink light. Blender's Principled material becomes a "USD Preview Surface", a type that MoonRay's own tests use. Other material nodes get lost: in a trial with Blender 5.3.1 a material made of one Glass node arrived empty.
3. Make a small picture first. MoonRay refuses plain PNG and JPG (such surfaces turn white); the first line turns those of a Blender export into `.tx`, in a fresh copy:

```bash
rm -rf tx-copy; mkdir tx-copy; cp -R scene.usd textures tx-copy; usd_mipmap_images tx-copy/scene.usd
USDIMAGINGGL_ENGINE_ENABLE_SCENE_INDEX=1 HDMOONRAY_EXEC_MODE=auto \
  usdrecord -r Moonray --camera Camera --disableGpu --disableCameraLight -c medium -w 480 tx-copy/scene.usd test.png
```

   `--camera` is the camera's name in the USD file. Blender takes it from the camera's data, normally `Camera`. The tool prints a line `Camera: …`; with nothing behind it, it found none and invents a view of its own.
   `-w` is the width; `-c` is how finely curved surfaces are split. A file without any lamp gets a plain white sky.
4. Look at it. Fix light and camera in the source scene, export again. Raise size and quality only when the picture is right.
5. `usdrecord` has no option for quality, `moonray` has. `HDMOONRAY_RDLA_OUTPUT=shot.rdla` before `usdrecord` in step 3 also writes the scene in MoonRay's own format. `-res 4` quarters width and height:

```bash
moonray -in shot.rdla -out shot.exr -size 1920 1080 -res 4 -info
moonray -in shot.rdla -out shot.exr -size 1920 1080 -scene_var "pixel_samples" "12" -stats shot.csv
```

   `pixel_samples` is a square root: 8, the default, means 64 rays for each point of the picture, 12 means 144. Double the number and the work grows fourfold.

6. A film is a row of numbered pictures, joined with FFmpeg at the end (`blender-blockout-keyframe-video` shows how).

## Pitfalls

- **It is not a game engine.** It makes pictures, not something to walk through. It does have a camera for baking (`BakeCamera`: one object, seen through its texture layout), which was not tried; Blender's own baking is the shorter way for a game.
- **One picture, one value.** Roughness and metal packed into one picture (usual in games) are both read as the mean of red, green and blue, and leaves cut out by a picture become glass panes. Bake one grey picture per value, use real leaf shapes.
- **Black behind the scene?** A sky picture gives light but stays unseen. `-scene_var "lights_visible_in_camera" "true"` on the `moonray` line shows it and the lamps.
- **No Windows guide and no finished download** were found in the repository. Plan the build as its own task, on a machine with room.
- **Blender has no official plug-in here.** The official plug-in folder holds Houdini only. The way from Blender is a USD file.
- **The graphics card must be asked for:** `-exec_mode xpu`, or `HDMOONRAY_EXEC_MODE=xpu` in step 3, on a build with graphics card support. `auto` starts with `vectorized` and falls back to `scalar`, the mode that supports every feature.
- **Old addresses.** The project moved from the `dreamworksanimation` account to `OpenMoonRay`. Old guides also describe old build steps.
- **Houdini on Rocky Linux 9** is marked as experimental and not tested in use.

## What leaves the computer

- The build downloads source code of the libraries. Rendering needs no network.
- The USD plug-in sends its log lines also to the log service of the same computer (localhost), a leftover of the studio's own log server. `moonray` itself sends its statistics there only when built with `MOONRAY_ENABLE_ATHENA_LOGGING`, which is off by default. Render farms are possible, but only when hosts are set. The code was not searched further for network use.

## The post against the repository

| The post says | Verdict | Why |
| --- | --- | --- |
| "the light from DreamWorks movies, now free" | True for films | DreamWorks opened its own renderer, and it is in use there |
| It turns on the light in your open world | Not true | It makes still pictures. A game needs 30 or more pictures every second |
| It is an upgrade for a coding agent | Partly true | An agent can run it, once somebody has built it on Linux or a Mac |

## Fits with

- In: USD from `blender-mcp-agent-control`, `infinigen-procedural-worlds` or `blosm-real-city-import` (through Blender).
- Beside: `aaa-render-sources` for free surroundings and textures, `happwan-previz-to-final` for finishing a film by AI.
- Out: numbered pictures for `blender-blockout-keyframe-video`, or a reference picture for `three-geospatial-sky`.

## Before saying it is done

1. The project's own test pictures were made on this machine and looked at.
2. The final picture was opened, not only its file size checked.
3. Nobody was promised that the game itself will look like it.
4. The time for one picture was measured, and the time for the whole film was worked out from it.
