# Liquid Distortion

Back to [SKILL.md](../SKILL.md).

## What the visitor sees and does

A photograph sits flat on the page. The visitor drags the pointer across it and the image behaves like the surface of water — it bulges and ripples along the drag path, trailing the cursor, then the disturbance decays and the photo settles back to perfectly flat. Fast drags throw bigger waves; a still cursor leaves a still image.

## Interaction mechanics

- Pointer velocity injects energy into a displacement field over the image. The field behaves like a damped wave surface: disturbances propagate a short distance and decay over a second or two.
- The rendered image is the source photo sampled through the displacement field, so highlights shear and stretch the way light does on disturbed water.
- On release, no new energy enters; the field rings down to zero and the photo is pixel-perfect again.

## Implementation approach

- WebGL fragment shader is the standard route: one texture (the photo), one simulation texture (or a small uniform array of ripple sources).
- Simple version: keep a list of recent pointer positions with timestamps; in the shader, sum each point's contribution as an expanding, fading ring and offset the UV lookup by the gradient.
- Fuller version: ping-pong two framebuffers running a wave-equation update (each texel averages its neighbors minus its previous value), splat pointer velocity into the field on drag, and sample the field's gradient as UV distortion in the final pass.
- Drive everything from the render loop only while the field has energy; stop rendering when it settles to save battery.

## Performance and mobile cautions

- Run the simulation at half or quarter resolution and upscale — the eye can't tell, the GPU can.
- Touch drags also scroll the page; only claim the gesture over the image (`touch-action: none` on the canvas) if the page design can afford it, and keep the area modest.
- Fallback: static photo with no canvas at all for reduced-motion and low-power devices.

## When to use it

Single striking photographs — fashion, product, portrait work — where playfulness is on brand. It is a texture, not a navigation device: never put text or controls inside the rippling surface, and don't use it on images the visitor needs to inspect closely (the distortion fights legibility by design).
