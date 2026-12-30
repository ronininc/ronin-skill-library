// Puts movements onto a rigged character, also when its bones rest at other angles than the movement's. Draws nothing.
//
//   npm install @gltf-transform/core @gltf-transform/extensions meshoptimizer gl-matrix fflate
//   node move-character.mjs character.glb out.glb movement [movement ...]
//
// movement: a GLB clip from Mesh2Motion (people and animals), or a .npz from Kimodo's SOMA models (people).
// Same skeleton as the clip: its turns are copied, and the path of the hips is scaled to the character's height.
// Another skeleton: people only, with the bone names pelvis, spine_01, upperarm_l, thigh_l ... of Mesh2Motion, MPFB2's
// game rig and Unreal. Arms and legs then point where they point in the movement; feet stand on the character's floor.
import { readFileSync } from "node:fs";
import { basename, dirname, extname } from "node:path";
import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { unzipSync } from "fflate";
import { mat3, mat4, quat, vec3 } from "gl-matrix";
import { MeshoptDecoder, MeshoptEncoder } from "meshoptimizer";

const FPS = 30;
const PEOPLE = /^(pelvis|spine_0\d|neck_01|head|(clavicle|upperarm|lowerarm|hand|thigh|calf|foot|ball|(thumb|index|middle|ring|pinky)_0\d)_[lr])$/;
const LIMB = { upperarm: "lowerarm", lowerarm: "hand", thigh: "calf", calf: "foot" };
const SOMA = ["pelvis", "spine_01", "spine_02", "spine_03", "neck_01", "head", ..."lr".split("").flatMap((side) =>
  ["clavicle", "upperarm", "lowerarm", "hand", "thigh", "calf", "foot", "ball"].map((bone) => `${bone}_${side}`))];
const JOINT = {                                         // the joint number of each SOMA bone above, by joints in the file
  30: [0, 1, 2, 3, 4, 6, 10, 11, 12, 13, 22, 23, 24, 25, 16, 17, 18, 19, 26, 27, 28, 29],
  77: [0, 1, 2, 3, 4, 6, 11, 12, 13, 14, 67, 68, 69, 70, 39, 40, 41, 42, 72, 73, 74, 75],
};

const times = (a, b) => quat.multiply(quat.create(), a, b), back = (q) => quat.conjugate(quat.create(), q);
const minus = (a, b) => vec3.subtract(vec3.create(), a, b), middle = (a, b) => vec3.lerp(vec3.create(), a, b, 0.5);
const turnedBy = (v, q) => vec3.transformQuat(vec3.create(), v, q), unit = (v) => vec3.normalize(vec3.create(), v);
const place = (m) => mat4.getTranslation(vec3.create(), m);
const facing = (m) => {                                 // the turn in a matrix, without its size
  const size = mat4.getScaling(vec3.create(), m), plain = mat4.scale(mat4.create(), m, vec3.inverse(vec3.create(), size));
  return quat.normalize(quat.create(), quat.fromMat3(quat.create(), mat3.fromMat4(mat3.create(), plain)));
};
const above = (node) => node.listParents().find((p) => p.propertyType === "Node");

function pose(nodes, moved = () => null) {              // bone name -> where it stands in the world
  const world = new Map(), stand = (node) => {
    if (world.has(node)) return world.get(node);
    const own = mat4.fromRotationTranslationScale(mat4.create(), moved(node, "rotation") ?? node.getRotation(),
      moved(node, "translation") ?? node.getTranslation(), moved(node, "scale") ?? node.getScale());
    const up = above(node);
    world.set(node, up ? mat4.multiply(own, stand(up), own) : own);
    return world.get(node);
  };
  return new Map(nodes.map((node) => [node.getName(), stand(node)]));
}

function at(sampler, second) {                          // the value of a track at a moment
  const input = sampler.getInput(), output = sampler.getOutput(), kind = sampler.getInterpolation(), last = input.getCount() - 1;
  const value = (i) => output.getElement(kind === "CUBICSPLINE" ? 3 * i + 1 : i, []);
  let i = 0; while (i < last - 1 && input.getScalar(i + 1) <= second) i++;
  if (last < 1) return value(0);
  const from = input.getScalar(i), k = Math.min(1, Math.max(0, (second - from) / (input.getScalar(i + 1) - from)));
  if (kind === "STEP") return value(k < 1 ? i : i + 1);
  return output.getType() === "VEC4" ? quat.slerp(quat.create(), value(i), value(i + 1), k) : vec3.lerp(vec3.create(), value(i), value(i + 1), k);
}

async function fromClips(file) {
  const root = (await io.read(file)).getRoot(), all = root.listNodes(), joints = root.listSkins().flatMap((skin) => skin.listJoints());
  const rest = pose(all), resting = new Map([...rest].map(([b, m]) => [b, facing(m)])), names = [...new Set((joints.length ? joints : all).map((n) => n.getName()))];
  return root.listAnimations().map((animation) => {
    const tracks = new Map(animation.listChannels().map((c) => [`${c.getTargetNode().getName()} ${c.getTargetPath()}`, c.getSampler()]));
    const seconds = Math.max(...animation.listSamplers().map((s) => s.getInput().getScalar(s.getInput().getCount() - 1)));
    const poses = Array.from({ length: Math.round(seconds * FPS) + 1 }, (_, f) => pose(all, (node, path) => {
      const track = tracks.get(`${node.getName()} ${path}`); return track && at(track, Math.min(f / FPS, seconds)); }));
    return { name: animation.getName(), frames: poses.length, bones: names, tracks, seconds, rest,
      where: (bone, f) => place(poses[f].get(bone)), turn: (bone, f) => times(facing(poses[f].get(bone)), back(resting.get(bone))),
      ankle: place(rest.get("foot_l") ?? mat4.create())[1] };
  });
}

function fromKimodo(file) {
  const zip = unzipSync(readFileSync(file)), array = (name) => {
    const b = Buffer.from(zip[`${name}.npy`]), start = b[6] === 1 ? 10 + b.readUInt16LE(8) : 12 + b.readUInt32LE(8), head = b.toString("latin1", 0, start);
    const kind = head.match(/'descr': '(.+?)'/)[1], shape = head.match(/\(([\d, ]+)\)/)[1].split(",").map(Number);
    const read = { "<f4": (i) => b.readFloatLE(start + 4 * i), "<f8": (i) => b.readDoubleLE(start + 8 * i),
      "|b1": (i) => b[start + i] }[kind];
    if (!read || head.includes("'fortran_order': True")) throw new Error(`${name} is stored as ${kind}, which is not read here`);
    return { shape, read };
  };
  const points = array("posed_joints"), turns = array("global_rot_mats"), touching = array("foot_contacts"), [frames, joints] = points.shape;
  if (!JOINT[joints]) throw new Error(`${joints} joints: only files from the SOMA models are read here`);
  const number = (bone, f) => f * joints + JOINT[joints][SOMA.indexOf(bone)];
  const where = (bone, f) => vec3.fromValues(...[0, 1, 2].map((k) => points.read(3 * number(bone, f) + k)));
  const turn = (bone, f) => { const m = (row, column) => turns.read(9 * number(bone, f) + 3 * row + column);
    return quat.normalize(quat.create(), quat.fromMat3(quat.create(), mat3.fromValues(m(0, 0), m(1, 0), m(2, 0), m(0, 1), m(1, 1), m(2, 1), m(0, 2), m(1, 2), m(2, 2)))); };
  const flat = [];                                      // how high the ankle is while heel and toes both touch the floor
  for (let f = 0; f < frames; f++) for (const [bone, heel] of [["foot_l", 0], ["foot_r", 2]])
    if (touching.read(4 * f + heel) && touching.read(4 * f + heel + 1)) flat.push(where(bone, f)[1]);
  const ankle = flat.length ? flat.reduce((a, b) => a + b) / flat.length : 0.1, own = basename(file, ".npz");
  const name = own === "motion" ? basename(dirname(file)) : own;      // Kimodo's examples are all called motion.npz
  return [{ name, frames, bones: SOMA, where, turn, ankle }];
}

await MeshoptDecoder.ready; await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ "meshopt.decoder": MeshoptDecoder, "meshopt.encoder": MeshoptEncoder });
const [character, out, ...files] = process.argv.slice(2);
if (!files.length) throw new Error("use: node move-character.mjs character.glb out.glb movement [movement ...]");
const doc = await io.read(character), nodes = doc.getRoot().listNodes(), rest = pose(nodes), bones = new Map(nodes.map((n) => [n.getName(), n]));
const store = (type, values) => doc.createAccessor().setType(type).setArray(new Float32Array(values)).setBuffer(doc.getRoot().listBuffers()[0]);

for (const file of files) for (const clip of extname(file) === ".npz" ? fromKimodo(file) : await fromClips(file)) {
  const animation = doc.createAnimation(clip.name), missing = clip.bones.filter((b) => !bones.has(b));
  const track = (bone, path, input, values, kind = "LINEAR") => {
    const sampler = doc.createAnimationSampler().setInput(input).setOutput(store(path === "rotation" ? "VEC4" : "VEC3", values)).setInterpolation(kind);
    animation.addSampler(sampler).addChannel(doc.createAnimationChannel().setTargetNode(bones.get(bone)).setTargetPath(path).setSampler(sampler));
  };
  if (!missing.length && clip.tracks) {                 // made for this skeleton: turns as they are, and only the hips travel
    const hips = ["pelvis", "hips", "head"].find((b) => bones.has(b)), size = place(rest.get(hips))[1] / place(clip.rest.get(hips))[1];
    for (const [key, sampler] of clip.tracks) {
      const [bone, path] = key.split(" "), travels = path === "translation" && (bone === hips || (bone === "root" && [clip.name, basename(file, ".glb")].some((n) => /[-_ ]rm$/i.test(n))));
      if (!clip.bones.includes(bone) || (path !== "rotation" && !travels)) continue;
      const list = (track) => Array.from({ length: track.getCount() }, (_, i) => track.getElement(i, [])).flat(), values = list(sampler.getOutput());
      track(bone, path, store("SCALAR", list(sampler.getInput())), travels ? values.map((v) => v * size) : values, sampler.getInterpolation());
    }
    console.log(`${clip.name}: ${clip.seconds.toFixed(2)} s, same skeleton, hips path x ${size.toFixed(2)}`);
    continue;
  }
  const moved = clip.bones.filter((b) => bones.has(b) && PEOPLE.test(b));
  const lost = ["pelvis", "thigh_l", "calf_l", "foot_l", "thigh_r", "upperarm_l"].find((b) => !moved.includes(b));
  if (lost) throw new Error(`${clip.name}: no bone ${lost} in both files, this movement does not fit this character`);
  const stand = (b) => place(rest.get(b)), leg = (at) => vec3.distance(at("thigh_l"), at("calf_l")) + vec3.distance(at("calf_l"), at("foot_l"));
  const size = leg(stand) / leg((b) => clip.where(b, 0)), lift = stand("foot_l")[1] - size * clip.ankle;
  const fix = new Map(moved.map((bone) => {             // arms and legs may rest at another angle: point them the same way first
    const [, name, side] = bone.match(/^(.*?)(_[lr])?$/), hand = /^(hand|thumb|index|middle|ring|pinky)/.test(name);
    const limb = hand ? "lowerarm" : name, next = LIMB[limb] && LIMB[limb] + side, from = limb + side;
    if (!next) return [bone, quat.create()];
    const there = turnedBy(minus(clip.where(next, 0), clip.where(from, 0)), back(clip.turn(from, 0)));
    return [bone, quat.rotationTo(quat.create(), unit(minus(stand(next), stand(from))), unit(there))];
  }));
  const hipsOverPelvis = minus(middle(stand("thigh_l"), stand("thigh_r")), stand("pelvis")), holder = above(bones.get("pelvis"));
  const into = holder ? mat4.invert(mat4.create(), rest.get(holder.getName())) : mat4.create();
  const values = new Map(moved.map((b) => [b, []])), path = [];
  for (let f = 0; f < clip.frames; f++) {
    const world = new Map(), face = (node) => {
      if (!node) return quat.create();
      const bone = node.getName();
      if (!world.has(node)) world.set(node, values.has(bone) ? times(times(clip.turn(bone, f), fix.get(bone)), facing(rest.get(bone)))
        : times(face(above(node)), node.getRotation()));
      return world.get(node);
    };
    for (const [bone, list] of values) {
      const q = times(back(face(above(bones.get(bone)))), face(bones.get(bone))), before = list.slice(-4);
      if (before.length && quat.dot(before, q) < 0) quat.scale(q, q, -1);      // the short way round between two frames
      list.push(...q);
    }
    const hips = vec3.scale(vec3.create(), middle(clip.where("thigh_l", f), clip.where("thigh_r", f)), size); hips[1] += lift;
    path.push(...vec3.transformMat4(vec3.create(), minus(hips, turnedBy(hipsOverPelvis, clip.turn("pelvis", f))), into));
  }
  const input = store("SCALAR", Array.from({ length: clip.frames }, (_, f) => f / FPS));
  for (const [bone, list] of values) track(bone, "rotation", input, list);
  track("pelvis", "translation", input, path);
  console.log(`${clip.name}: ${((clip.frames - 1) / FPS).toFixed(2)} s, ${moved.length} bones converted, size x ${size.toFixed(2)}`);
}
await io.write(out, doc);
