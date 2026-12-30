---
name: filament-realtime-engine
description: >-
  Google's small, fast 3D drawing engine for native apps: Android first, then iOS, Windows, macOS, Linux and the web.
  Draws GLB models with believable paint, metal, glass, wet ground, soft shadows and sky light on a phone, and is
  Apache-2.0. It only draws: physics, sound, controls and game rules come from elsewhere. Use WHENEVER someone says "3D
  inside my Android app", "show the car in the app", "product viewer on the phone", "Filament", "shiny car paint", "wet
  road", or needs native 3D without the size of Unity or Unreal. Has a short Android viewer and a wet-road material that
  were compiled against version 1.82.0, and tells where the current web build hides, because the npm package is from
  2024. Complements web-3d-studio (3D in a web page) and open-world-3d-studio (which tool for which step). Take
  babylonjs-game-engine when a whole game is wanted, with physics and controls.
---

# Filament: Google's 3D engine for phones and native apps

Filament takes a model, a sky picture and a camera and draws them the way light works in a photo studio. It is meant to
be small: one processor type of the Android libraries needs about 6.7 MB. An agent writes the app code in Kotlin, Swift,
C++ or JavaScript, and the materials as short text files.

- **Source:** https://github.com/google/filament, read at commit `4ba9a34` (2026-12-29); release 1.82.0. Checked 2026-12-30.
- **Licence:** Apache-2.0 · **Runs on:** Android 5 and newer, iOS 11 and newer, Windows, macOS, Linux, browsers with WebGL 2
- **An agent drives it by:** Kotlin or Java, Swift through C++, C++, JavaScript; command-line tools for materials and light
- **Tried here:** the wet road below and a car paint were compiled with the release's own `matc` in about a second each (a copy with a typing mistake was refused), and the Android example compiled against the 1.82.0 libraries. Nothing was started on a phone and no picture was rendered here.

## Pick it when

- An app needs one good 3D view: a car, a product, a room, a figure.
- The app is native and must stay small.
- The team wants its own materials but not its own engine.
- Not for a whole open world on its own. There is no physics, no sound, no level streaming, no editor. Take `babylonjs-game-engine`, or an engine such as Godot or Unreal, and use Filament where only drawing is missing.

## Licence: what you may do

| Part | Licence | Sell a game made with it | Ship it inside your product |
| --- | --- | --- | --- |
| Filament, its tools and Android libraries | Apache-2.0 | Yes | Yes, with the licence text |
| Bundled helpers (`third_party/`) | Free licences of their own, each in its folder | Yes | Yes, with their notices |
| Sample models (`third_party/models/`) | Each its own; **BusterDrone, DamagedHelmet, lucy: not for business** | Not those three; Fox and TransmissionRoughnessTest with credit | Same |
| The two sky lights in the release | CC0, by the files beside their originals in `third_party/environments/` | Yes | Yes |

- The name and logo of Google are not part of the licence.

## What it needs

- **Android:** `minSdk` 21, **`compileSdk` 37** (the 1.82.0 libraries refuse less, and so far the coming 1.83.0 too; a later one drops this) and **Kotlin 2.3 or newer**. The example below compiled with Kotlin 2.3.0; with 2.2.21 and 2.0.21 the compiler refused version 1.82.0 ("compiled with an incompatible version of Kotlin").
- **Tools on Linux:** a very new system. The ready-made `matc` and `cmgen` want glibc 2.43 (Ubuntu 26.04 has it). On anything older they do not start; use the Mac or Windows package, or a container.
- **Models:** GLB or glTF. **Light:** a sky picture (`.hdr`), turned into two `.ktx` files by `cmgen`.

## Install

Android, in `build.gradle.kts`:

```kotlin
dependencies {
    val filament = "1.82.0"
    implementation("com.google.android.filament:filament-android:$filament")
    implementation("com.google.android.filament:gltfio-android:$filament")         // reads GLB
    implementation("com.google.android.filament:filament-utils-android:$filament") // ready viewer
}
```

iOS (CocoaPods' own list ends at 1.72.0): `pod 'Filament', :podspec => 'https://raw.githubusercontent.com/google/filament/v1.82.0/ios/CocoaPods/Filament.podspec'`. The tools for the Mac (in place of `mac` also `linux`, or `windows` with 874 MB) and the current web build (`filament.js`,
`filament.wasm`, `filament.d.ts`) come from the release page:

```bash
V=1.82.0; BASE=https://github.com/google/filament/releases/download/v$V
curl -LO $BASE/filament-v$V-mac.tgz
curl -LO $BASE/filament-v$V-web.tgz
```

## The working loop

1. **Make the light first.** `cmgen -x evening --format=ktx --size=256 --extract-blur=0.1 evening.hdr` writes `evening/evening_ibl.ktx` (light) and `evening/evening_skybox.ktx` (what is seen).
2. **Show the model.** This activity compiled (its package and import lines are left out here); put `car.glb` and the two `.ktx` files in `assets/`:

```kotlin
class MainActivity : Activity(), Choreographer.FrameCallback {
    companion object { init { Utils.init() } }          // loads the native parts, once
    private lateinit var viewer: ModelViewer

    override fun onCreate(state: Bundle?) {
        super.onCreate(state)
        val surface = SurfaceView(this)
        setContentView(surface)
        viewer = ModelViewer(surface)
        surface.setOnTouchListener(viewer)               // drag to turn, pinch to come closer
        viewer.loadModelGlb(asset("car.glb"))
        viewer.transformToUnitCube()

        val sky = KTX1Loader.createIndirectLight(viewer.engine, asset("evening_ibl.ktx")).indirectLight
        sky?.intensity = 30_000f
        viewer.scene.indirectLight = sky
        viewer.scene.skybox = KTX1Loader.createSkybox(viewer.engine, asset("evening_skybox.ktx")).skybox

        viewer.view.apply {
            antiAliasing = View.AntiAliasing.FXAA
            bloomOptions = bloomOptions.apply { enabled = true }
            screenSpaceReflectionsOptions = screenSpaceReflectionsOptions.apply { enabled = true }   // wet roads
            dynamicResolutionOptions = dynamicResolutionOptions.apply { enabled = true }             // slow phones
        }
    }

    override fun doFrame(nanos: Long) {
        Choreographer.getInstance().postFrameCallback(this)
        viewer.render(nanos)
    }

    override fun onResume() { super.onResume(); Choreographer.getInstance().postFrameCallback(this) }
    override fun onPause() { super.onPause(); Choreographer.getInstance().removeFrameCallback(this) }
    private fun asset(name: String): ByteBuffer = ByteBuffer.wrap(assets.open(name).use { it.readBytes() })
}
```

3. **Paint** comes from the model: metal and roughness from the GLB, and the lacquer of a car from its clear-coat setting.
4. **Own materials** are text. A road that gets wet with one number:

```text
material {
    name : WetRoad,
    shadingModel : lit,
    reflections : screenspace,        // without this line the road mirrors only the sky
    requires : [ uv0 ],
    parameters : [ { type : sampler2d, name : baseColor }, { type : float, name : wetness } ]
}
fragment {
    void material(inout MaterialInputs material) {
        prepareMaterial(material);
        vec3 dry = texture(materialParams_baseColor, getUV0()).rgb;
        material.baseColor.rgb = dry * mix(1.0, 0.45, materialParams.wetness);   // wet asphalt is darker
        material.roughness = mix(0.9, 0.08, materialParams.wetness);             // and smoother
        material.reflectance = 0.35;
    }
}
```

   `matc -a opengl -a vulkan -p mobile -o wet_road.filamat wet_road.mat` builds it. Mistakes come back with a line number.
   In the app: `Material.Builder().payload(buffer, buffer.remaining()).build(viewer.engine)`, then `createInstance()`. Set `baseColor`
   (texture and `TextureSampler`) and `wetness` with `setParameter`. Find the road with `viewer.asset!!.getFirstEntityByName("Road")` and give
   it the material with `viewer.engine.renderableManager.run { setMaterialInstanceAt(getInstance(road), 0, instance) }`. The folder
   `android/samples/sample-textured-object` in the repository shows the loading.
5. **Look at it on a real, cheap phone** and measure before adding effects.

## Pitfalls

- **Library and tools must have the same version.** A material built by another release's `matc` is refused; after an update build all of them again. The release notes mark such versions.
- **The npm package `filament` is 1.53.4 from August 2024.** The web build in the GitHub release is current. In the old one WebGPU and dynamic resolution are missing.
- **Black model:** no sky light was set. The viewer brings only one sun.
- **Mirror-like roads show gaps at the edge of the screen:** these reflections know only what is on the screen.
- **The ready viewer shows one model at a time.** For a scene use `AssetLoader` and `Scene` directly.
- **An agent changing Filament itself** follows the repository's own `AGENTS.md` and `skills/` folder.

## What leaves the computer

- Nothing was found that reports home. The engine draws and reads local files.
- `RemoteServer` in the utilities opens a small web page on port 8082 for tuning. Leave it out of a shipped app.
- The old npm package's `filament-viewer.js` loads a helper from unpkg.com.

## The post against the repository

| The post says | Verdict | Why |
| --- | --- | --- |
| "shiny cars" | True | Clear coat, metal and sheen are built in |
| "wet roads" | True, with work | Reflections are built in; the wet look is a material you write, see above |
| "made by Google" | True | Google's own repository; the last change read here is from 2026-12-29 |
| Part of a kit for an open world | Half | It draws the world. Moving through it is up to you |

## Fits with

- In: cars and props from `trellis2-image-to-3d` (not for sale), made small as in `open-world-3d-studio`.
- Beside: `aaa-render-sources` for free sky pictures and materials.
- Instead: `three-geospatial-sky` and `web-3d-studio` for web pages, `moonray-film-renderer` for film pictures.

## Before saying it is done

1. The app ran on a real phone, and the model turned under a finger.
2. Frames per second were measured on the cheapest promised phone.
3. Materials and libraries come from the same release number.
4. The licence texts are reachable inside the app.
