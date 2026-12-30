---
name: three-geospatial-sky
description: >-
  A true sky for Three.js worlds in the browser: air that turns blue, orange and dark by itself from a place, a date and
  a time, volumetric clouds, haze over distance, sun, moon and stars. The packages are
  @takram/three-atmosphere and @takram/three-clouds by Takram / Shota Matsuda, MIT. Need a WebGL 2 graphics card and
  Three.js below 0.188; clouds are heavy on phones. Use WHENEVER someone says "real sunset in my game", "volumetric
  clouds", "day and night cycle", "the sky looks fake", "atmosphere for a big outdoor scene", or shows a 3D city or
  landscape on the web that looks flat. Has a short example that passed a type check and a bundler. Complements
  web-3d-studio (the Three.js basics) and geospatial-scene-projector (a real town as the ground). Take a plain sky
  picture instead when the sun never moves, and babylonjs-game-engine when the game is not built on Three.js.
---

# Three Geospatial: sky, sun and clouds for Three.js

Give it a place on Earth and a time, and it works out where the sun stands and what the air does to its light. The same
code makes noon, sunset and night, and the same light falls on the buildings and tints everything far away.

- **Source:** https://github.com/takram-design-engineering/three-geospatial, read at commit `b012ad0` (2026-05-27); packages three-clouds 0.7.6, three-atmosphere 0.19.1, three-geospatial 0.9.1. Checked 2026-12-30.
- **Licence:** MIT, with parts under BSD-3-Clause and Apache-2.0 · **Runs on:** browsers with WebGL 2 and a real graphics card
- **An agent drives it by:** JavaScript or TypeScript, with React Three Fiber or plain Three.js
- **Tried here:** the example below, its shadows and its running clock passed the type check. The example was bundled with Vite (448 KB compressed, Three.js and React included). Sunset times for Paris, Tokyo and Sydney agreed to the minute with the astronomy package it builds on. Not opened in a browser: nothing was rendered.

## Pick it when

- The world is outdoors, large, and the time of day matters.
- The player can look far: haze and light over distance are its strongest part.
- Take a sky picture (HDRI, free ones in `aaa-render-sources`) when the sun stands still. It costs almost nothing.
- On phones leave the clouds out.

## Licence: what you may do

| Part | Licence | Sell a game made with it | Ship it inside your product |
| --- | --- | --- | --- |
| The packages | MIT | Yes | Yes, with the licence text |
| Air calculation from Eric Bruneton and INRIA, inside three-atmosphere | BSD-3-Clause | Yes | Yes, with their notice as well |
| Two shadow parts from Intel and Sony, inside three-atmosphere and three-geospatial | Apache-2.0 | Yes | Yes, with the licence text |
| Its cloud files | In the same repository, no other terms found | Yes | Yes |
| Its noise file `stbn.bin`, loaded by default | **NVIDIA's**, for research only (or take its RTX SDKs licence) | **No**, make your own (below) | **No** |

- **The npm packages come without their licence file.** Copy `packages/<name>/LICENSE` from the repository into your
  credits: it holds the notices of the other authors.
- Google's 3D city tiles in its demo pages have terms of their own: see `blosm-real-city-import`.

## What it needs

- Three.js 0.170 to 0.187. The current 0.188 is refused by `postprocessing` 6.39.6, which draws the effects.
- With React: React 19, `@react-three/fiber` 9, `@react-three/postprocessing` 3.
- A strong graphics card for clouds. The author's own table (version 0.0.1): iPhone 13 36 to 53 pictures a second at quality "low", iPad Pro M4 60 at "medium", MacBook Pro M3 Max 92 to 95 at "high" in 4K.

## Install

```bash
npm install three@0.187 postprocessing @takram/three-atmosphere @takram/three-clouds @takram/three-geospatial
npm install react react-dom @react-three/fiber @react-three/postprocessing @react-three/drei
mkdir -p public/sky && cp node_modules/@takram/three-clouds/assets/* node_modules/@takram/three-atmosphere/assets/stars.bin public/sky/
node -e 'let r=[...Array(16384)].map(Math.random),b=Buffer.alloc(1<<20);for(let i=0;i<1<<20;i++)b[i]=256*((r[i%16384]+(i>>14)*.618034)%1);fs.writeFileSync("public/sky/stbn.bin",b)'
```

Line 2 is only for React. The last two put clouds, stars and noise of your own (4 MB together, the noise a little grainier than NVIDIA's) next to the game.

## The working loop

1. Start with one white box at a real place and a real time:

```tsx
import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { EffectComposer, ToneMapping } from "@react-three/postprocessing";
import { AerialPerspective, Atmosphere, Sky, SkyLight, Stars, SunLight, type AtmosphereApi } from "@takram/three-atmosphere/r3f";
import { Clouds } from "@takram/three-clouds/r3f";
import { Ellipsoid, Geodetic, radians } from "@takram/three-geospatial";
import { ToneMappingMode } from "postprocessing";
import { useCallback } from "react";

const place = new Geodetic(radians(2.2945), radians(48.8584), 300).toECEF();  // longitude, latitude, metres
const date = new Date("2026-06-21T19:30:00Z");  // half an hour before sunset there

export function World() {
  const stand = useCallback((sky: AtmosphereApi | null) => {
    // the origin of the scene is that place: x north, y up, z east, one unit is one metre
    if (sky) Ellipsoid.WGS84.getNorthUpEastFrame(place, sky.worldToECEFMatrix);
  }, []);
  return (
    <Canvas gl={{ depth: false, toneMappingExposure: 10 }} camera={{ position: [20, 3, 20], near: 1, far: 1e5 }}>
      <OrbitControls target={[0, 2, 0]} />
      <mesh position={[0, 2, 0]}>
        <boxGeometry args={[4, 4, 4]} />
        <meshStandardMaterial color="white" />
      </mesh>
      <Atmosphere ref={stand} date={date}>
        <Sky />
        <Stars data="/sky/stars.bin" />
        <SkyLight />
        <SunLight />
        <EffectComposer multisampling={0}>
          <Clouds qualityPreset="low" coverage={0.4} localWeatherTexture="/sky/local_weather.png"
            shapeTexture="/sky/shape.bin" shapeDetailTexture="/sky/shape_detail.bin"
            turbulenceTexture="/sky/turbulence.png" stbnTexture="/sky/stbn.bin" />
          <AerialPerspective stbnTexture="/sky/stbn.bin" />
          <ToneMapping mode={ToneMappingMode.AGX} />
        </EffectComposer>
      </Atmosphere>
    </Canvas>
  );
}
```

2. Look at it in a browser. Change only `date` until the light is right, then `coverage` (0 clear, 1 covered).
3. Swap the box for the town (GLB, in metres) and give it `rotation-y={-Math.PI / 2}`: its x is east, not north.
   Shadows need `shadows` on `Canvas`,
   `town.traverse((o) => { o.castShadow = o.receiveShadow = true; })` on the loaded model, and this light, which covers 300 m:

```tsx
<SunLight castShadow distance={300} shadow-normalBias={0.1} shadow-mapSize={[2048, 2048]}>
  <orthographicCamera attach="shadow-camera" args={[-150, 150, 150, -150, 0, 600]} />
</SunLight>
```

   Check that shadows and sun agree. Shadows of clouds on the ground: see the first pitfall.
4. For a running clock keep `sky` in a `useRef` inside `stand` (`live.current = sky`). In a small component of its own inside
   `Canvas`, call `live.current?.updateByDate(new Date(...))` in `useFrame`, and leave the `date` prop out.
5. Measure on the weakest device you promise to support. First turn: `qualityPreset`; then `resolutionScale={0.5}`; then no clouds.
6. Without React: `Atmosphere-Vanilla.tsx` (lit as above) and `Clouds-Vanilla.tsx` (clouds, lit the second way) in the project's `storybook/src/`. There z is up: `town.rotation.x = Math.PI / 2` instead. Both also need `@takram/three-geospatial-effects`.

## Pitfalls

- **Two ways to light, never both.** Either normal materials with `SunLight` and `SkyLight` (above; right for a town), or unlit `MeshBasicMaterial` with `<AerialPerspective sunLight skyLight />` and `enableNormalPass` (right for whole regions; only here do clouds shade the ground). Mixed, everything is lit twice.
- **Almost black or burnt white:** the light is in real units. The project's examples use an exposure of 10 and tone mapping as the last effect.
- **The world lies on its side or in the dark:** the scene still sits at the centre of the Earth. The `worldToECEFMatrix` line is missing.
- **Clouds too low in high country:** their height counts from sea level. Raise the layers (`CloudLayer altitude`, at most four).
- **Smearing when the camera turns fast** is a known weakness of the cloud smoothing.
- **Only Earth.** Other planets are out of reach, and buildings do not block the sunlight in the haze.
- **WebGPU is a different, unfinished interface** (`@takram/three-atmosphere/webgpu`, Three.js 0.182 or newer). It has no clouds yet and will not fit the old one.

## What leaves the computer

- By default the player's browser loads clouds, noise and stars from `media.githubusercontent.com`. With your own copies, as above, nothing.
- The air tables are computed on the player's graphics card, without a download.
- No tracking was found in the packages. The place and the time stay on the device.

## The post against the repository

| The post says | Verdict | Why |
| --- | --- | --- |
| "clouds and sunsets so good you'll stop the car" | Taste | Sun position and colours follow a published model of the air, not a painted picture |
| "npm install @takram/three-clouds real sky, clouds and sunsets" | True | The command also brings the atmosphere package. `three` and `postprocessing` must fit, see above |
| It is for "one three.js scene" | True | Only with Three.js. The maker calls clouds and atmosphere beta |

## Fits with

- In: a town from `blosm-real-city-import` or `geospatial-scene-projector`, made small as in `open-world-3d-studio`.
- Beside: `web-3d-studio` for the Three.js rules, `webgpu-image-finish-pass` for a last colour grade.
- Instead: in Babylon.js and Filament a sky picture does it (`open-world-3d-studio`, `filament-realtime-engine`).

## Before saying it is done

1. The page was opened and looked at for noon, sunset and night.
2. The sun stands where it should: compare one time with a sun calculator for that town.
3. Pictures per second were measured on the weakest promised phone, clouds on.
4. The network list of the browser shows no file from GitHub.
