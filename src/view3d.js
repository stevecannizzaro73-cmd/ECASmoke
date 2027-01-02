// Vue 3D. Affichage seul : elle lit l’exercice et l’instantané du moteur, sans jamais les modifier.
// three.js est embarqué par src/vendor/three.js. L’interface vers l’application est l’objet `api` de View3D (app.js).
var ECASmoke3D = (() => {
const T = ECASmokeThree, { OrbitControls, mergeGeometries } = T;

const LOW = 0.25, CUT = 1.1, EXT = 0.24, INT = 0.12, SHEETS = 20;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const mat = (color, extra) => new T.MeshStandardMaterial({ color, roughness: 0.92, metalness: 0, ...extra });
const M = {
  wall: mat("#eceef0"), cap: new T.MeshBasicMaterial({ color: "#25282d" }),
  ghost: new T.MeshBasicMaterial({ color: "#8fa0b2", transparent: true, opacity: 0.1, depthWrite: false, side: T.DoubleSide }),
  edge: new T.LineBasicMaterial({ color: "#59616b", transparent: true, opacity: 0.55 }),
  stair: mat("#cfd2d6"), pit: mat("#5b6068", { side: T.BackSide }), well: mat("#8a9097", { side: T.DoubleSide }), ramp: mat("#c4c8cd", { side: T.DoubleSide }), hole: new T.MeshBasicMaterial({ colorWrite: false }), slab: mat("#c9cdd2"), body: mat("#f6f5f2"), soft: mat("#dcdcd8"), wood: mat("#d8c7ad"), dark: mat("#4a4e55"),
  white: mat("#ffffff"), rug: mat("#e5e3de"), leaf: mat("#7d9a6c"), line: new T.LineBasicMaterial({ color: "#a4a9b0" }),
  paint: mat("#fbfbf8", { side: T.DoubleSide }),
  glass: new T.MeshStandardMaterial({ color: "#a9cfe6", transparent: true, opacity: 0.45, roughness: 0.15, depthWrite: false }),
  pick: new T.MeshBasicMaterial({ visible: false }),
  steel: mat("#8d949c", { metalness: 0.3, roughness: 0.5 }), fan: mat("#216ba5"), red: mat("#da1b28"), yellow: mat("#f2b705"),
  carPaint: mat("#9aa6b2", { metalness: 0.25, roughness: 0.38, side: T.DoubleSide }), carGlass: mat("#1f262e", { metalness: 0.1, roughness: 0.12, side: T.DoubleSide }),
  carTrim: mat("#22262b"), carRim: mat("#c3c8ce", { metalness: 0.35, roughness: 0.35 }), carLamp: mat("#f4f7fa", { roughness: 0.15 }), carTail: mat("#b5141f", { roughness: 0.25 }),
  carSeam: new T.LineBasicMaterial({ color: "#4b545e" }), tyre: mat("#1b1d20"),
  figure: mat("#2c3a4d"), skin: mat("#c9ab90"), sleeve: mat("#e8b23a", { side: T.DoubleSide }),
  flameOut: new T.MeshBasicMaterial({ color: "#f0641e", transparent: true, opacity: 0.8, depthWrite: false }),
  flameIn: new T.MeshBasicMaterial({ color: "#ffd25e", transparent: true, opacity: 0.95, depthWrite: false }),
  select: new T.LineBasicMaterial({ color: "#da1b28" }), outline: new T.LineBasicMaterial({ color: "#da1b28", depthTest: false }),
};
const flat = {};
const coloured = c => flat[c] ??= mat(c);
const arrowMat = { natural: new T.MeshBasicMaterial({ color: "#15734a" }), fan: new T.MeshBasicMaterial({ color: "#216ba5" }) };

function floorTexture(kind) {
  const c = document.createElement("canvas"); c.width = c.height = 256;
  const g = c.getContext("2d");
  g.fillStyle = { tile: "#eef1f3", wood: "#efe7da", concrete: "#e6e7e8" }[kind]; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = { tile: "#d2d8dd", wood: "#dccfbb", concrete: "#dfe0e2" }[kind]; g.lineWidth = 1.5;
  g.beginPath();
  if (kind === "tile") for (let i = 0; i <= 256; i += 64) { g.moveTo(i, 0); g.lineTo(i, 256); g.moveTo(0, i); g.lineTo(256, i); }
  if (kind === "wood") for (let r = 0; r < 8; r++) {
    g.moveTo(0, r * 32); g.lineTo(256, r * 32);
    for (const x of [(r * 97) % 256]) { g.moveTo(x, r * 32); g.lineTo(x, r * 32 + 32); }
  }
  g.stroke();
  const t = new T.CanvasTexture(c);
  t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
  return mat("#ffffff", { map: t, side: T.DoubleSide });
}
function puffTexture() {
  const c = document.createElement("canvas"); c.width = c.height = 64;
  const g = c.getContext("2d"), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.5, "rgba(255,255,255,.45)"); r.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  return new T.CanvasTexture(c);
}

// Open steel grating, 5 cm mesh.
function gratingTexture() {
  const c = document.createElement("canvas"); c.width = c.height = 128;
  const g = c.getContext("2d"); g.fillStyle = "#fff";
  for (let i = 0; i < 128; i += 32) { g.fillRect(i, 0, 9, 128); g.fillRect(0, i, 128, 9); }
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8;
  return t;
}
M.grating = mat("#a3abb3", { map: gratingTexture(), transparent: true, depthWrite: false, side: T.DoubleSide });

function triangles(outline, holes = []) {
  const points = list => list.map(([x, y]) => new T.Vector2(x, y));
  return T.ShapeUtils.triangulateShape(points(outline), holes.map(points)).flat();
}
function polygon(contour, y, scale = 0.5, holes = []) {
  const g = new T.BufferGeometry(), outline = [contour, ...holes].flat();
  g.setAttribute("position", new T.Float32BufferAttribute(outline.flatMap(([a, b]) => [a, y, b]), 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(outline.flatMap(([a, b]) => [a * scale, b * scale]), 2));
  g.setAttribute("normal", new T.Float32BufferAttribute(outline.flatMap(() => [0, 1, 0]), 3));
  // The renderer flips the normal of back faces, so wind every triangle upwards.
  const index = triangles(contour, holes);
  for (let i = 0; i < index.length; i += 3) {
    const [a, b, c] = [outline[index[i]], outline[index[i + 1]], outline[index[i + 2]]];
    if ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0) [index[i + 1], index[i + 2]] = [index[i + 2], index[i + 1]];
  }
  g.setIndex(index);
  return g;
}
const box = (w, h, d, x, y, z, m) => {
  const mesh = new T.Mesh(new T.BoxGeometry(w, h, d), m);
  mesh.position.set(x, y, z); mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
};

// A five-door car, front towards -z. Two lofted skins (body, cabin) carry the paint, the glass and the
// seams; lamps, wheels and trim are added on top. Built once for each type, then cloned.
const carModels = {};
function car(vehicle) {
  return (carModels[vehicle] ??= buildCar(vehicle === "electric")).clone();
}
function buildCar(electric) {
  const g = new T.Group();
  const curve = points => z => { // smooth between the given stations
    let i = 0; while (i < points.length - 2 && z > points[i + 1][0]) i++;
    const [a, b] = [points[i], points[i + 1]], t = clamp((z - a[0]) / (b[0] - a[0]), 0, 1);
    return a[1] + (b[1] - a[1]) * t * t * (3 - 2 * t);
  };
  const line = points => z => {
    let i = 0; while (i < points.length - 2 && z > points[i + 1][0]) i++;
    const [a, b] = [points[i], points[i + 1]];
    return a[1] + (b[1] - a[1]) * clamp((z - a[0]) / (b[0] - a[0]), 0, 1);
  };
  // rows[i][j] are points of the skin. Shared normals keep the surface smooth across materials.
  const skin = (rows, materialOf) => {
    const n = rows[0].length, out = rows.flat(2), faces = new Map();
    for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < n - 1; j++) {
      const m = materialOf(i, j), a = i * n + j, list = faces.get(m) ?? faces.set(m, []).get(m);
      list.push(a, a + 1, a + n, a + 1, a + n + 1, a + n);
    }
    const whole = new T.BufferGeometry(); whole.setAttribute("position", new T.Float32BufferAttribute(out, 3));
    whole.setIndex([...faces.values()].flat()); whole.computeVertexNormals();
    for (const [material, index] of faces) {
      const part = new T.BufferGeometry(); part.setAttribute("position", whole.attributes.position); part.setAttribute("normal", whole.attributes.normal); part.setIndex(index);
      const mesh = new T.Mesh(part, material); mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
    }
  };
  const mirrored = half => [...half.map(([x, y, z]) => [x, y, z]), ...half.slice(0, -1).reverse().map(([x, y, z]) => [-x, y, z])];
  const stations = (from, to, step, extra) => [...new Set([...Array.from({ length: Math.round((to - from) / step) + 1 }, (_, i) => +(from + i * step).toFixed(3)), ...extra])].sort((a, b) => a - b);

  const axles = [-1.34, 1.3], arch = 0.385, radius = 0.325;
  const half = curve([[-2.15, 0.66], [-1.95, 0.81], [-1.55, 0.885], [-0.6, 0.9], [1.3, 0.9], [1.85, 0.85], [2.15, 0.72]]);
  const top = curve([[-2.15, 0.66], [-2.0, 0.755], [-1.5, 0.86], [-0.9, 0.94], [0.6, 0.95], [1.7, 0.98], [2.05, 0.97], [2.15, 0.88]]);
  const floor = line([[-2.15, 0.27], [-1.8, 0.2], [1.8, 0.2], [2.15, 0.3]]);
  const sill = z => axles.reduce((low, axle) => Math.abs(z - axle) < arch ? Math.max(low, 0.32 + Math.sqrt(arch ** 2 - (z - axle) ** 2)) : low, floor(z));
  const section = z => {
    const w = half(z), h = top(z), b = sill(z), y = t => b + (h - b) * t;
    return [[w * 0.95, b, z], [w * 0.985, y(0.16), z], [w, y(0.42), z], [w * 0.985, y(0.66), z], [w * 0.955, y(0.84), z], [w * 0.9, y(0.95), z], [w * 0.8, h, z], [w * 0.45, h + 0.022, z], [0, h + 0.03, z]];
  };
  const zs = stations(-2.15, 2.15, 0.05, axles.flatMap(a => [a - arch, a - arch + 0.006, a - arch + 0.025, a + arch - 0.025, a + arch - 0.006, a + arch]));
  const nose = (z, out) => mirrored(section(z).map(([x, y]) => [x * 0.5, 0.25 * 0.5 + y * 0.75 - 0.01, out]));
  skin([nose(-2.15, -2.2), ...zs.map(z => mirrored(section(z))), nose(2.15, 2.19)], () => M.carPaint);
  for (const [z, out] of [[-2.15, -2.2], [2.15, 2.19]]) { // closes both bumpers
    const rim = nose(z, out), mid = rim.map(([, y, d]) => [0, y, d]);
    skin(z < 0 ? [mid, rim] : [rim, mid], () => M.carPaint);
  }

  const roof = curve([[-0.98, 0.93], [-0.62, 1.16], [-0.16, 1.4], [0.45, 1.475], [1.2, 1.425], [1.5, 1.33], [1.98, 0.97]]);
  const cabin = z => {
    const h = roof(z), b = 0.9, y = t => b + (h - b) * t, w = v => 0.815 - Math.max(0, v - 0.92) * 0.42 - 0.1 * clamp((z - 1.1) / 0.9, 0, 1) ** 2;
    const lip = h - Math.min(0.05, (h - b) * 0.3), side = t => [w(b + (lip - b) * t), b + (lip - b) * t, z];
    return [side(0), side(0.12), side(0.55), side(1), [w(h) - 0.035, h - 0.012, z], [w(h) - 0.09, h, z], [w(h) * 0.45, h + 0.018, z], [0, h + 0.024, z]];
  };
  const posts = [-0.72, 0.36, 0.43, 1.18, 1.25, 1.62, -0.9, -0.2, 1.42, 1.84];
  const cs = stations(-0.98, 1.98, 0.06, posts).filter(z => z <= 1.98);
  const between = (z, a, b) => z > a && z < b;
  skin(cs.map(z => mirrored(cabin(z))), (i, j) => {
    const z = (cs[i] + cs[i + 1]) / 2, k = Math.min(j, 13 - j);
    if (k === 1 || k === 2) return between(z, -0.72, 0.36) || between(z, 0.43, 1.18) || between(z, 1.25, 1.62) ? M.carGlass : between(z, 0.3, 1.3) ? M.carTrim : M.carPaint;
    if (k >= 5) return between(z, -0.9, -0.2) || between(z, 1.42, 1.84) ? M.carGlass : M.carPaint;
    return k === 0 && between(z, -0.72, 1.62) ? M.carTrim : M.carPaint;
  });

  // Seams of the doors, the bonnet and the tailgate, drawn just above the skin.
  const onSide = (z, t) => { const rows = section(z), y = sill(z) + (top(z) - sill(z)) * t; let i = 0; while (i < 5 && y > rows[i + 1][1]) i++;
    const [a, b] = [rows[i], rows[i + 1]]; return [a[0] + (b[0] - a[0]) * clamp((y - a[1]) / (b[1] - a[1]), 0, 1) + 0.004, y, z]; };
  const seam = points => { for (const s of [-1, 1]) g.add(new T.Line(new T.BufferGeometry().setFromPoints(points.map(([x, y, z]) => new T.Vector3(s * x, y, z))), M.carSeam)); };
  const steps = [0.06, 0.2, 0.35, 0.5, 0.65, 0.8, 0.94];
  seam(steps.map(t => onSide(-0.82, t))); seam(steps.map(t => onSide(0.4, t))); seam([0.5, 0.65, 0.8, 0.94].map(t => onSide(1.28, t)));
  seam(Array.from({ length: 15 }, (_, i) => onSide(-0.82 + i * 0.12, 0.06)));
  seam(Array.from({ length: 9 }, (_, i) => { const z = -2.02 + i * 0.13; return [half(z) * 0.8, top(z) + 0.006, z]; }));

  const add = (w, h, d, x, y, z, m, turn = 0) => { const b = box(w, h, d, x, y, z, m); b.rotation.y = turn; b.castShadow = false; g.add(b); return b; };
  for (const s of [-1, 1]) {
    const lamp = new T.Mesh(new T.SphereGeometry(1, 20, 12), M.carLamp); lamp.scale.set(0.2, 0.062, 0.1); lamp.position.set(s * 0.58, 0.665, -2.1); lamp.rotation.y = s * -0.35; g.add(lamp);
    const tail = new T.Mesh(new T.SphereGeometry(1, 20, 12), M.carTail); tail.scale.set(0.17, 0.085, 0.08); tail.position.set(s * 0.62, 0.8, 2.12); tail.rotation.y = s * 0.35; g.add(tail);
    const mirror = new T.Mesh(new T.SphereGeometry(1, 16, 12), M.carPaint); mirror.scale.set(0.1, 0.07, 0.075); mirror.position.set(s * 0.95, 1.0, -0.62); mirror.castShadow = true; g.add(mirror);
    add(0.1, 0.025, 0.04, s * 0.87, 0.965, -0.62, M.carTrim);
    for (const z of [0.2, 1.08]) add(0.02, 0.025, 0.16, s * (onSide(z, 0.74)[0] + 0.006), onSide(z, 0.74)[1], z, M.carTrim);
    add(0.04, 0.07, 1.75, s * 0.85, 0.215, -0.02, M.carTrim);
    for (const z of axles) {
      const wheel = new T.Group(); wheel.position.set(s * 0.775, radius, z); g.add(wheel);
      const round = (r, w, x, m, sides = 32) => { const c = new T.Mesh(new T.CylinderGeometry(r, r, w, sides), m); c.rotation.z = Math.PI / 2; c.position.x = s * x; wheel.add(c); return c; };
      round(radius, 0.19, 0, M.tyre).castShadow = true; round(0.235, 0.012, 0.093, M.carRim); round(0.205, 0.008, 0.099, M.tyre);
      for (let i = 0; i < 5; i++) { const spoke = new T.Group(); spoke.rotation.x = i * Math.PI * 2 / 5; spoke.add(box(0.016, 0.2, 0.05, s * 0.1, 0.105, 0, M.carRim)); wheel.add(spoke); }
      round(0.045, 0.024, 0.1, M.carRim, 16);
    }
  }
  add(1.4, 0.42, 3.7, 0, 0.46, 0, M.carTrim); // dark underbody seen through the wheel arches
  add(0.78, 0.085, 0.03, 0, 0.36, -2.19, M.carTrim);
  if (!electric) { add(0.62, 0.1, 0.03, 0, 0.55, -2.195, M.carTrim); add(0.09, 0.045, 0.06, 0.5, 0.27, 2.17, M.carRim); }
  add(0.52, 0.11, 0.015, 0, electric ? 0.49 : 0.455, -2.21, M.white); add(0.52, 0.11, 0.015, 0, 0.6, 2.2, M.white);
  add(0.9, 0.09, 0.03, 0, 0.36, 2.18, M.carTrim);
  return g;
}

// Models made with Blender (src/models3d.js): furniture, openings and stairs, fitted to the sizes of the plan.
// A batch gathers the models of a storey by material, so that a detailed building needs few draw calls.
const Models = {
  // The RAMA containers keep their own look.
  covers: (scenario, api) => !scenario.building.rooms.some(room => api.pieces(scenario, room).some(piece => piece.kind === "spiral" || piece.kind === "flight")),
  // The closest size of the same piece, or none beyond 15 %. Same rule as nearest() in models.py.
  find(piece) {
    const [w, d] = piece.rotated ? [piece.depth, piece.width] : [piece.width, piece.depth];
    let best = null;
    for (const name of Object.keys(ECASmokeModels.index)) {
      const [kind, a, b] = name.split(" "); if (kind !== piece.kind || !b) continue;
      const sx = w / a, sz = d / b, gap = Math.abs(Math.log(sx)) + Math.abs(Math.log(sz));
      if ([sx, sz].every(q => q >= 0.87 && q <= 1.15) && (!best || gap < best.gap)) best = { name, sx, sz, gap };
    }
    return best;
  },
  bytes: null, parts: {}, materials: {},
  part(name) {
    Models.bytes ??= Uint8Array.from(atob(ECASmokeModels.data), c => c.charCodeAt(0)).buffer;
    return Models.parts[name] ??= ECASmokeModels.index[name].map(([material, at, n, t]) => ({ material,
      position: new Int16Array(Models.bytes, at, n * 3), index: new Uint16Array(Models.bytes, at + n * 6, t),
      normal: new Int8Array(Models.bytes, at + n * 6 + t * 2, n * 3), shade: new Uint8Array(Models.bytes, at + n * 9 + t * 2, n) }));
  },
  material(name) {
    if (name === "glass") return M.glass;
    const [kind, tint] = name.split(" "), [colour, roughness] = ECASmokeModels.colours[kind];
    return Models.materials[name] ??= mat(tint ?? colour, { roughness, metalness: kind === "steel" ? 0.3 : 0, vertexColors: true });
  },
};
class Batch {
  constructor() { this.groups = new Map(); }
  add(name, matrix, tint, fit) { // fit moves the edges of an opening without stretching its joinery
    for (const part of Models.part(name)) {
      const key = part.material === "state" ? "state " + tint : part.material;
      (this.groups.get(key) ?? this.groups.set(key, []).get(key)).push({ part, matrix, fit });
    }
  }
  build(parent) {
    for (const [key, list] of this.groups) {
      const n = list.reduce((sum, { part }) => sum + part.shade.length, 0), position = new Float32Array(n * 3), normal = new Float32Array(n * 3), color = new Float32Array(n * 3), index = [];
      const v = new T.Vector3(); let at = 0;
      for (const { part, matrix, fit } of list) {
        const turned = matrix.determinant() < 0;
        for (let i = 0; i < part.shade.length; i++) {
          v.fromArray(part.position, i * 3).divideScalar(2000); fit?.(v); v.applyMatrix4(matrix).toArray(position, (at + i) * 3);
          v.fromArray(part.normal, i * 3).transformDirection(matrix).toArray(normal, (at + i) * 3);
          const shade = (part.shade[i] / 255) ** 1.4; // the state colours stay easy to read
          color.fill(part.material === "state" ? 0.65 + 0.35 * shade : shade, (at + i) * 3, (at + i) * 3 + 3);
        }
        for (let i = 0; i < part.index.length; i += 3) index.push(at + part.index[i], at + part.index[i + (turned ? 2 : 1)], at + part.index[i + (turned ? 1 : 2)]);
        at += part.shade.length;
      }
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(position, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(normal, 3)); g.setAttribute("color", new T.Float32BufferAttribute(color, 3)); g.setIndex(index);
      const mesh = new T.Mesh(g, Models.material(key)); mesh.castShadow = mesh.receiveShadow = key !== "glass"; parent.add(mesh);
    }
  }
}
// Same position, rotation and mirroring as furniture().
function pieceMatrix(piece, lift, sx = 1, sz = 1) {
  const m = new T.Matrix4().makeTranslation(piece.x + piece.width / 2, lift, piece.y + piece.depth / 2);
  if (piece.mirrored) m.multiply(new T.Matrix4().makeScale(-1, 1, 1));
  return m.multiply(new T.Matrix4().makeRotationY(-((piece.rotated ? Math.PI / 2 : 0) + (piece.flipped ? Math.PI : 0)))).multiply(new T.Matrix4().makeScale(sx, 1, sz));
}
// Painted parking bays, 10 cm wide.
function bays(pieces, y) {
  const P = [], quad = (x, z, w, d) => P.push(x, y, z, x, y, z + d, x + w, y, z + d, x, y, z, x + w, y, z + d, x + w, y, z), t = 0.1;
  for (const { x, y: z, width: w, depth: d } of pieces) { quad(x - t / 2, z - t / 2, t, d + t); quad(x + w - t / 2, z - t / 2, t, d + t); quad(x, z - t / 2, w, t); quad(x, z + d - t / 2, w, t); }
  const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(P, 3)); g.computeVertexNormals();
  const mesh = new T.Mesh(g, M.paint); mesh.receiveShadow = true; return mesh;
}
// Soft shadow where walls and furniture meet the floor, painted once for each level.
function contactShadow(plan, pieces, [x, z, w, d]) {
  const scale = Math.min(20, 1400 / Math.max(w, d)), c = document.createElement("canvas"); c.width = Math.ceil(w * scale); c.height = Math.ceil(d * scale);
  const g = c.getContext("2d"), away = 4 * (c.width + c.height); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
  // The shape itself is drawn off the picture, so that only its blurred shadow remains.
  const shade = (reach, alpha, draw) => { g.save(); g.shadowColor = `rgba(20,24,30,${alpha})`; g.shadowBlur = reach * scale; g.shadowOffsetX = away; g.setTransform(scale, 0, 0, scale, -x * scale - away, -z * scale); g.strokeStyle = g.fillStyle = "#000"; g.beginPath(); draw(); g.restore(); };
  const walls = () => {
    for (const wall of plan.building.walls) {
      const dx = wall.end.x - wall.start.x, dy = wall.end.y - wall.start.y, l = Math.hypot(dx, dy); if (!l) continue;
      const gaps = plan.building.openings.filter(p => p.wallId === wall.id && p.sill < 0.1).map(p => { const at = ((p.center.x - wall.start.x) * dx + (p.center.y - wall.start.y) * dy) / l; return [at - p.width / 2, at + p.width / 2]; }).sort((a, b) => a[0] - b[0]);
      let from = 0;
      for (const [a, b] of [...gaps, [l, l]]) { if (a > from) { g.moveTo(wall.start.x + dx * from / l, wall.start.y + dy * from / l); g.lineTo(wall.start.x + dx * a / l, wall.start.y + dy * a / l); } from = Math.max(from, b); }
    }
    g.lineWidth = 0.16; g.stroke();
  };
  shade(1.5, 0.5, walls); shade(0.4, 0.45, walls);
  const solid = pieces.filter(p => !["rug", "stall", "ramp", "halfturn", "lamp"].includes(p.kind));
  shade(0.35, 0.6, () => { for (const p of solid) { const e = p.kind === "table" || p.kind === "chair" || p.kind === "plant" ? 0.1 : 0; g.rect(p.x + e, p.y + e, p.width - 2 * e, p.depth - 2 * e); } g.fill(); });
  const t = new T.CanvasTexture(c); t.flipY = false; t.repeat.set(2 / w, 2 / d); t.offset.set(-x / w, -z / d); t.anisotropy = 4;
  return t;
}
// Finer floors for these buildings: boards of several tones, or tiles with their joints. 2 m per picture.
function fineFloor(kind) {
  const c = document.createElement("canvas"); c.width = c.height = 1024;
  const g = c.getContext("2d"); let seed = 7;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  if (kind === "wood") for (let r = 0; r < 16; r++) {
    const from = Math.floor(random() * 512);
    for (let k = 0; k < 2; k++) for (const x of [from + k * 512, from + k * 512 - 1024]) {
      if (x > 1023 || x < -511) continue;
      const tone = ((r * 5 + k * 3) % 7 - 3) * 2.2;
      g.fillStyle = `hsl(33 38% ${72 + tone}%)`; g.fillRect(x, r * 64, 512, 64);
      g.strokeStyle = "hsl(30 32% 58% / .28)"; g.lineWidth = 1;
      for (let i = 0; i < 7; i++) { const y = r * 64 + 5 + i * 9 + (k * 3 + r) % 4; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 170, y + (i % 3 - 1) * 5, x + 340, y - (i % 2) * 6, x + 512, y); g.stroke(); }
      g.strokeStyle = "hsl(28 30% 42% / .6)"; g.lineWidth = 2; g.strokeRect(x, r * 64, 512, 64);
    }
  } else if (kind === "slab") { // trowelled concrete, seamless from one picture to the next
    g.fillStyle = "#b7bbbe"; g.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 260; i++) {
      const x = random() * 1024, y = random() * 1024, r = 40 + random() * 120, tone = random() > 0.5 ? "255,255,255" : "120,126,132";
      for (const dx of [-1024, 0, 1024]) for (const dy of [-1024, 0, 1024]) {
        if (x + dx + r < 0 || x + dx - r > 1024 || y + dy + r < 0 || y + dy - r > 1024) continue;
        const k = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r); k.addColorStop(0, `rgba(${tone},.045)`); k.addColorStop(1, `rgba(${tone},0)`);
        g.fillStyle = k; g.fillRect(x + dx - r, y + dy - r, 2 * r, 2 * r);
      }
    }
  } else {
    g.fillStyle = "#b9bfc4"; g.fillRect(0, 0, 1024, 1024);
    const s = kind === "tile" ? 128 : 256;
    for (let x = 0; x < 1024; x += s) for (let y = 0; y < 1024; y += s) { g.fillStyle = `hsl(205 8% ${(kind === "tile" ? 90 : 82) + random() * 3}%)`; g.fillRect(x + 2, y + 2, s - 4, s - 4); }
  }
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
  if (kind === "slab") t.repeat.set(0.16, 0.16); // 12.5 m, so that the pattern is not seen repeating
  return t;
}

// One geometry per room: sheets stacked inside the layer, a few below it, and the outer skin.
const smokeVertex = `
  attribute float aS; attribute float aKind;
  uniform float uSpread, uH, uBase;
  varying float vD; varying float vKind; varying vec3 vP;
  void main(){
    vKind=aKind;
    vD = aKind<.5 ? aS*uSpread : aKind<1.5 ? mix(uSpread,1.,aS) : aS;
    vec4 w = modelMatrix*vec4(position.x, uBase+uH*(1.-vD), position.z, 1.);
    vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w;
  }`;
const smokeFragment = `
  uniform float uSpread,uOpacity,uFloor,uH,uTime,uK;
  varying float vD; varying float vKind; varying vec3 vP;
  float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
  float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
    return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
      mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
  void main(){
    vec3 q=vP*1.25+vec3(uTime*.05,-uTime*.03,uTime*.035);
    float cloud=.62*n(q)+.38*n(q*2.3);
    // Same vertical profile as the section view.
    float density = vD<uSpread*.62 ? mix(1.,.92,vD/(uSpread*.62)) :
      vD<uSpread ? mix(.92,max(uFloor,.3),(vD-uSpread*.62)/(uSpread*.38)) : uFloor;
    density*=.55+.9*cloud;
    float tau = vKind<.5 ? uK*uSpread/${SHEETS}. : vKind<1.5 ? uK*(1.-uSpread)/5. : .5;
    float a=1.-exp(-tau*density*uOpacity*(vKind>1.5?1.5:1.));
    vec3 tint=mix(vec3(.36,.37,.39),vec3(.13,.135,.15),uOpacity*.75+.25*(1.-cloud));
    if(a<.003)discard;
    gl_FragColor=vec4(tint,a);
  }`;
function smokeGeometry(outline) {
  const P = [], S = [], K = [], I = [], tri = triangles(outline), n = outline.length;
  const sheet = (s, kind) => {
    const at = P.length / 3;
    for (const [x, y] of outline) { P.push(x, 0, y); S.push(s); K.push(kind); }
    for (const i of tri) I.push(at + i);
  };
  // Bottom to top, the blending order of a camera placed above.
  for (let i = 4; i >= 0; i--) sheet((i + 1) / 5, 1);
  for (let i = SHEETS - 1; i >= 0; i--) sheet((i + 1) / SHEETS, 0);
  for (let i = 0; i < n; i++) {
    const a = outline[i], b = outline[(i + 1) % n], at = P.length / 3;
    for (const [p, s] of [[a, 0], [b, 0], [b, 1], [a, 1]]) { P.push(p[0], 0, p[1]); S.push(s); K.push(2); }
    I.push(at, at + 1, at + 2, at, at + 2, at + 3);
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(P, 3));
  g.setAttribute("aS", new T.Float32BufferAttribute(S, 1));
  g.setAttribute("aKind", new T.Float32BufferAttribute(K, 1));
  g.setIndex(I);
  return g;
}

function furniture(piece) {
  const g = new T.Group();
  const w = piece.rotated ? piece.depth : piece.width, d = piece.rotated ? piece.width : piece.depth;
  const add = (x, z, sx, sz, y0, h, m = M.body) => g.add(box(sx, h, sz, x + sx / 2 - w / 2, y0 + h / 2, z + sz / 2 - d / 2, m));
  const legs = (h, m) => { for (const x of [0.04, w - 0.09]) for (const z of [0.04, d - 0.09]) add(x, z, 0.05, 0.05, 0, h, m); };
  switch (piece.kind) {
    case "rug": add(0, 0, w, d, 0, 0.012, M.rug); break;
    case "bed":
      add(0, 0, w, d, 0.08, 0.24, M.wood); add(0.04, 0.05, w - 0.08, d - 0.08, 0.32, 0.16, M.white);
      add(0, 0, w, 0.06, 0, 0.95, M.wood); add(0.04, d * 0.34, w - 0.08, d * 0.64, 0.46, 0.05, M.soft);
      for (const x of w > 1.2 ? [0.08, w / 2 + 0.03] : [0.1]) add(x, 0.1, w > 1.2 ? w / 2 - 0.11 : w - 0.2, 0.34, 0.47, 0.1, M.white);
      break;
    case "sofa": case "sectional":
      add(0, 0, w, Math.min(d, 0.85), 0.06, 0.36, M.soft); add(0, 0, w, 0.18, 0.4, 0.38, M.soft);
      add(0, 0, 0.16, Math.min(d, 0.85), 0.4, 0.18, M.soft); add(w - 0.16, 0, 0.16, Math.min(d, 0.85), 0.4, 0.18, M.soft);
      if (piece.kind === "sectional") add(0, 0.6, Math.min(0.85, w * 0.4), d - 0.6, 0.06, 0.36, M.soft);
      break;
    case "armchair": add(0, 0, w, d, 0.06, 0.34, M.soft); add(0, 0, w, 0.16, 0.4, 0.38, M.soft);
      add(0, 0, 0.12, d, 0.4, 0.18, M.soft); add(w - 0.12, 0, 0.12, d, 0.4, 0.18, M.soft); break;
    case "counter": add(0, 0, w, d, 0, 0.86); add(0, 0, w, d, 0.86, 0.04, M.soft);
      add(0.16, d * 0.2, 0.48, d * 0.6, 0.895, 0.012, M.steel); add(w * 0.53 - 0.26, d * 0.12, 0.52, d * 0.76, 0.895, 0.014, M.dark);
      add(w - 0.53, 0, 0.53, d, 0.9, 0.95); break;
    case "wardrobe": add(0, 0, w, d, 0, w > 2 ? 0.75 : 2); break; // the long ones are living-room sideboards
    case "table": add(0, 0, w, d, 0.7, 0.05, M.wood); legs(0.7, M.wood); break;
    case "coffee": add(0, 0, w, d, 0.36, 0.05, M.wood); legs(0.36, M.wood); break;
    case "chair": add(0, 0, w, d, 0.42, 0.04, M.soft); legs(0.42, M.wood); add(0, 0, w, 0.04, 0.46, 0.42, M.soft); break;
    case "tv": case "console": add(0, 0, w, d, 0, 0.45, M.wood); add(w * 0.14, d * 0.42, w * 0.72, 0.05, 0.5, 0.58, M.dark); break;
    case "nightstand": add(0, 0, w, d, 0, 0.5, M.wood); break;
    case "shower": add(0, 0, w, d, 0, 0.06, M.white); add(w - 0.02, 0, 0.02, d, 0.06, 1.9, M.glass); break;
    case "wc": add(w * 0.1, 0, w * 0.8, d * 0.3, 0, 0.8, M.white); add(w * 0.16, d * 0.3, w * 0.68, d * 0.66, 0, 0.42, M.white); break;
    case "sink": add(0, 0, w, d, 0.72, 0.14, M.white); add(w * 0.1, d * 0.1, w * 0.8, d * 0.7, 0, 0.72); break;
    case "lamp": add(w / 2 - 0.015, d / 2 - 0.015, 0.03, 0.03, 0, 1.4, M.dark); add(w * 0.15, d * 0.15, w * 0.7, d * 0.7, 1.35, 0.25, M.white); break;
    case "plant": {
      const r = Math.min(w, d) / 2;
      const pot = new T.Mesh(new T.CylinderGeometry(r * 0.55, r * 0.42, 0.3, 14), M.soft); pot.position.y = 0.15; g.add(pot);
      const leaf = new T.Mesh(new T.IcosahedronGeometry(r, 1), M.leaf); leaf.position.y = 0.3 + r * 0.9; leaf.castShadow = true; g.add(leaf); break;
    }
  }
  const spin = (piece.rotated ? Math.PI / 2 : 0) + (piece.flipped ? Math.PI : 0);
  g.rotation.y = -spin;
  const holder = new T.Group();
  holder.add(g);
  if (piece.mirrored) holder.scale.x = -1;
  holder.position.set(piece.x + piece.width / 2, 0, piece.y + piece.depth / 2);
  return holder;
}
const bar = (a, b, r, m) => { // round bar between two points
  const A = new T.Vector3(...a), d = new T.Vector3(...b).sub(A), c = new T.Mesh(new T.CylinderGeometry(r, r, d.length(), 8), m);
  c.position.copy(A).addScaledVector(d, 0.5); c.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); c.castShadow = true;
  return c;
};
// Posts, mid rail and hand rail along a line of points.
function guard(g, points) {
  points.forEach(([x, y, z], i) => {
    g.add(bar([x, y, z], [x, y + 1, z], 0.016, M.dark));
    if (i) for (const h of [0.5, 1]) { const [a, b, c] = points[i - 1]; g.add(bar([a, b + h, c], [x, y + h, z], h === 1 ? 0.022 : 0.012, M.dark)); }
  });
}
function grating(g, outline, y) {
  const top = new T.Mesh(polygon(outline, y, 5), M.grating); top.renderOrder = 1; g.add(top);
  outline.forEach(([x, z], i) => { const [a, b] = outline[(i + 1) % outline.length]; g.add(bar([x, y - 0.015, z], [a, y - 0.015, b], 0.012, M.steel)); });
}
const SPIRAL = { from: 2.6, turn: 4.76, steps: 13 };
const arrives = p => p.arrival || (p.kind === "halfturn" || p.kind === "ramp") && p.down;
const rampOutline = ({ path }, to) => [...path.left.slice(0, to + 1), ...path.right.slice(0, to + 1).reverse()];
// Opening left in the floor where a stair arrives.
function arrivalHole(p) {
  if (p.kind === "ramp") return rampOutline(p, p.path.open);
  if (p.kind !== "spiral") return [[p.x, p.y], [p.x + p.width, p.y], [p.x + p.width, p.y + p.depth], [p.x, p.y + p.depth]];
  const r = p.width / 2;
  return [[p.x + r, p.y + r], ...Array.from({ length: 33 }, (_, i) => {
    const a = SPIRAL.from + SPIRAL.turn * i / 32;
    return [p.x + r + r * Math.cos(a), p.y + r + r * Math.sin(a)];
  })];
}
// RAMA stairs: open steel gratings on a light frame. On the storey of arrival only the opening,
// the last steps below it and the guard rail are shown.
function steelStairs(p, below) {
  const g = new T.Group(), base = p.arrival ? -p.rise : 0, shown = !p.arrival || below;
  if (p.kind === "spiral") {
    const r = p.width / 2, cx = p.x + r, cz = p.y + r, { from, turn, steps } = SPIRAL, rise = p.rise / (steps + 1);
    const at = (radius, a) => [cx + radius * Math.cos(a), cz + radius * Math.sin(a)], rail = [];
    for (let k = 0; k < steps; k++) {
      const a = from + turn * k / steps, b = from + turn * (k + 1) / steps, y = base + (k + 1) * rise, [x, z] = at(r - 0.02, (a + b) / 2);
      rail.push([x, y, z]);
      if (shown) grating(g, [at(0.07, a), at(r, a), at(r, (a + b) / 2), at(r, b), at(0.07, b)], y);
    }
    if (shown) guard(g, rail);
    g.add(bar([cx, shown ? base : 0, cz], [cx, p.arrival ? 1 : p.rise, cz], 0.055, M.steel));
    // Guard around the opening, open where the last step arrives.
    if (p.arrival) guard(g, [[cx, 0, cz], ...Array.from({ length: 13 }, (_, i) => { const [x, z] = at(r + 0.03, from + turn * i / 12 * 0.96); return [x, 0, z]; })]);
    return g;
  }
  const n = 11, run = p.width / n, rise = p.rise / (n + 1), near = p.y + p.depth;
  if (shown) {
    for (let k = 0; k < n; k++) {
      const x = p.x + p.width - (k + 1) * run;
      grating(g, [[x, p.y + 0.03], [x + run + 0.02, p.y + 0.03], [x + run + 0.02, near - 0.03], [x, near - 0.03]], base + (k + 1) * rise);
    }
    for (const z of [p.y + 0.015, near - 0.015]) g.add(bar([p.x + p.width, base + rise - 0.04, z], [p.x, base + n * rise + rise - 0.04, z], 0.03, M.steel));
    guard(g, [0, 0.25, 0.5, 0.75, 1].map(t => [p.x + p.width * (1 - t), base + rise + (n - 1) * rise * t, near - 0.015]));
  }
  // The flight arrives on the west side. The north side is the wall.
  if (p.arrival) guard(g, [...[0, 0.25, 0.5, 0.75, 1].map(t => [p.x + p.width * t, 0, near + 0.03]), [p.x + p.width + 0.03, 0, p.y]]);
  return g;
}
function stairs(piece, height) {
  const g = new T.Group();
  const run = piece.depth, n = 9;
  const rise = Math.min(height, n * 0.19);
  for (let k = 0; k < n; k++) {
    const h = (k + 1) * rise / n, at = run * (1 - (k + 0.5) / n);
    g.add(box(piece.width, h, run / n, piece.x + piece.width / 2, h / 2, piece.y + at, M.soft));
  }
  return g;
}

// Ramp with a quarter turn. The lane going down hangs in the opening of the floor, the one going up stands above.
// On a single storey, the part of the upper lane above an opening is only outlined, so that the way down stays visible.
function turningRamp(p, pit) {
  const g = new T.Group(), { left, right, fall, open, covered } = p.path, thick = 0.18, last = left.length - 1;
  const lane = (base, solid) => {
    const point = ([x, z], i, drop = 0) => [x, base + p.rise * (1 - fall[i]) - drop, z], out = [];
    const quad = (a, b, c, d) => out.push(...a, ...b, ...c, ...a, ...c, ...d);
    for (let i = solid + 1; i <= last; i++) {
      const j = i - 1, l0 = point(left[j], j), l1 = point(left[i], i), r0 = point(right[j], j), r1 = point(right[i], i);
      const L0 = point(left[j], j, thick), L1 = point(left[i], i, thick), R0 = point(right[j], j, thick), R1 = point(right[i], i, thick);
      quad(l0, r0, r1, l1); quad(L0, L1, R1, R0); quad(l0, l1, L1, L0); quad(r0, R0, R1, r1);
    }
    const shape = new T.BufferGeometry(); shape.setAttribute("position", new T.Float32BufferAttribute(out, 3)); shape.computeVertexNormals();
    const mesh = new T.Mesh(shape, M.ramp); mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
    const edges = [];
    for (const side of [left, right]) for (let i = 1; i <= last; i++) edges.push(...point(side[i - 1], i - 1, -0.01), ...point(side[i], i, -0.01));
    for (const i of [0, solid]) edges.push(...point(left[i], i, -0.01), ...point(right[i], i, -0.01));
    const line = new T.BufferGeometry(); line.setAttribute("position", new T.Float32BufferAttribute(edges, 3)); g.add(new T.LineSegments(line, M.edge));
  };
  if (p.up) lane(0, covered && pit && p.down ? open : 0);
  if (p.down) {
    if (pit) lane(-p.rise, 0);
    const rail = side => side.slice(0, open + 1).filter((_, i) => i % 2 === 0 || i === open).map(([x, z]) => [x, 0, z]);
    // Open on the aisle, and where the upper ramp arrives.
    if (p.up) { guard(g, rail(left)); guard(g, rail(right)); } else guard(g, [...rail(left), ...rail(right).reverse()]);
    if (covered) { // edge of the slab above the turn
      const [a, z] = left[open], [b] = right[open];
      g.add(box(b - a, 0.4, 0.06, (a + b) / 2, -0.2, z - 0.03, M.slab));
    }
  }
  return g;
}
// Half-turn stair: first flight to the half landing on the facade, second flight back to the upper floor.
function halfTurn(piece, pit, model) {
  // Built with the landing on the north side, then turned by quarters.
  const turn = piece.turn ?? 0, holder = new T.Group(), g = new T.Group(); holder.add(g);
  holder.position.set(piece.x + piece.width / 2, 0, piece.y + piece.depth / 2); g.rotation.y = -turn * Math.PI / 2;
  const [width, depth] = turn % 2 ? [piece.depth, piece.width] : [piece.width, piece.depth];
  const p = { x: -width / 2, y: -depth / 2, width, depth, up: piece.up, down: piece.down };
  const HALF = 1.5, land = depth * 1.06 / 3.06, w = p.width / 2 - 0.1, steps = 8, run = (p.depth - land) / steps, rise = HALF / (steps + 1);
  // The climb starts on the right-hand flight and arrives on the left-hand one.
  const second = p.x + w / 2, first = p.x + p.width - w / 2, north = p.y + land;
  const tread = (x, z, top) => g.add(box(w, 0.06, run + 0.03, x, top - 0.03, z, M.stair), box(w, rise, 0.03, x, top - rise / 2, z + run / 2 * (x === first ? 1 : -1), M.stair));
  const rail = (x, a, b, za, zb) => {
    const A = new T.Vector3(x, a + 0.95, za), B = new T.Vector3(x, b + 0.95, zb), c = new T.Mesh(new T.CylinderGeometry(0.022, 0.022, A.distanceTo(B), 8), M.dark);
    c.position.copy(A).add(B).multiplyScalar(0.5); c.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), B.clone().sub(A).normalize()); g.add(c);
    for (let i = 0; i <= 4; i++) { const k = i / 4; g.add(box(0.02, 0.95, 0.02, x, a + (b - a) * k + 0.475, za + (zb - za) * k, M.dark)); }
  };
  const flights = base => {
    if (model) return model(base);
    for (let i = 0; i < steps; i++) {
      tread(first, p.y + p.depth - (i + 0.5) * run, base + (i + 1) * rise);
      tread(second, north + (i + 0.5) * run, base + HALF + (i + 1) * rise);
    }
    g.add(box(p.width, 0.14, land, p.x + p.width / 2, base + HALF - 0.07, p.y + land / 2, M.stair));
    rail(first - w / 2 - 0.03, base + rise, base + HALF, p.y + p.depth, north); rail(second + w / 2 + 0.03, base + HALF + rise, base + 2 * HALF, north, p.y + p.depth);
  };
  if (p.up) flights(0);
  if (p.down && pit) flights(-2 * HALF);
  if (p.down && !p.up) { // guard rail of the last floor, open where the flight arrives
    rail(first, 0, 0, p.y + p.depth, p.y + p.depth);
    const bar = box(w, 0.04, 0.04, first, 0.95, p.y + p.depth, M.dark); g.add(bar);
    for (let i = 0; i <= 8; i++) g.add(box(0.02, 0.95, 0.02, first - w / 2 + w * i / 8, 0.475, p.y + p.depth, M.dark));
  }
  return holder;
}

const inside = (outline, x, y) => {
  let hit = false;
  for (let i = 0, j = outline.length - 1; i < outline.length; j = i++) {
    const [a, b] = outline[i], [c, d] = outline[j];
    if ((b > y) !== (d > y) && x < (c - a) * (y - b) / (d - b) + a) hit = !hit;
  }
  return hit;
};
const edgeDistance = (outline, x, y) => Math.min(...outline.map(([a, b], i) => {
  const [c, d] = outline[(i + 1) % outline.length], l = (c - a) ** 2 + (d - b) ** 2 || 1;
  const t = clamp(((x - a) * (c - a) + (y - b) * (d - b)) / l, 0, 1);
  return Math.hypot(x - a - t * (c - a), y - b - t * (d - b));
}));

// Splits a wall where it stops facing the outside.
function wallRuns(wall, outlines) {
  const dx = wall.end.x - wall.start.x, dy = wall.end.y - wall.start.y, length = Math.hypot(dx, dy);
  const ux = dx / length, uy = dy / length, runs = [], count = Math.max(1, Math.round(length / 0.2));
  for (let i = 0; i < count; i++) {
    const s = (i + 0.5) * length / count, x = wall.start.x + ux * s, y = wall.start.y + uy * s;
    const left = outlines.some(o => inside(o, x - uy * 0.06, y + ux * 0.06));
    const right = outlines.some(o => inside(o, x + uy * 0.06, y - ux * 0.06));
    const side = left === right ? 0 : left ? -1 : 1; // outward normal = side * (-uy, ux)
    const last = runs[runs.length - 1];
    if (last?.side === side) last.to = (i + 1) * length / count;
    else runs.push({ side, from: i * length / count, to: (i + 1) * length / count });
  }
  return { ux, uy, length, runs };
}

function supported() {
  try { return Boolean(document.createElement("canvas").getContext("webgl2")); } catch { return false; }
}

function create(host, api, on) {
  const renderer = new T.WebGLRenderer({ antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: false });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const canvas = renderer.domElement;
  canvas.className = "view3d-canvas"; canvas.setAttribute("role", "img"); canvas.tabIndex = 0;
  host.prepend(canvas);
  const labels = document.createElement("div"); labels.className = "view3d-labels"; labels.setAttribute("aria-hidden", "true"); canvas.after(labels);
  const labelNode = document.createElement("div"); labelNode.className = "view3d-label"; labelNode.hidden = true;
  labelNode.append(...["b", "i", "span"].map(tag => document.createElement(tag))); labels.append(labelNode);
  const scene = new T.Scene(); scene.background = new T.Color("#f2f4f6");
  const camera = new T.PerspectiveCamera(30, 1, 0.3, 600);
  const sky = new T.HemisphereLight("#ffffff", "#cfd3d8", 2.1); scene.add(sky);
  const sun = new T.DirectionalLight("#fff8ee", 2); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; sun.shadow.radius = 4;
  scene.add(sun, sun.target);
  const floors = { tile: floorTexture("tile"), wood: floorTexture("wood"), concrete: floorTexture("concrete") }, puff = puffTexture();
  const fine = {}; // floors, kept from one building to the next
  let detailed = false, contacts = [];
  const fixed = new T.Group(), moving = new T.Group(), live = new T.Group();
  scene.add(fixed, moving, live);

  let disposed = false;
  const handlers = { down: null };
  // Registered before the orbit controls, so that an item can be grabbed without turning the view.
  canvas.addEventListener("pointerdown", event => handlers.down?.(event));
  canvas.addEventListener("webglcontextlost", event => { event.preventDefault(); if (!disposed) on.lost(); });
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = false; controls.maxPolarAngle = Math.PI / 2 - 0.03; controls.minDistance = 2; controls.maxDistance = 200;
  controls.touches = { ONE: T.TOUCH.ROTATE, TWO: T.TOUCH.DOLLY_PAN };

  let props, levels = [], rooms = new Map(), walls = [], picks = [], staticKey, dynamicKey, storeys = [], size = { w: 0, h: 0 }, dirty = true, frame = 0;
  let bounds = { x0: 0, x1: 1, y0: 0, y1: 1, z1: 3 }, touched = false, preset = "iso", lastTime = -1, flames = [], blades = [];
  const render = () => { dirty = true; };
  controls.addEventListener("change", render);
  controls.addEventListener("start", () => { touched = true; });

  function clear(group) {
    group.traverse(o => { o.geometry?.dispose(); if (o.userData.own) o.material.dispose(); });
    group.clear();
  }
  const angles = { iso: [-0.62, 0.86], low: [-0.5, 1.32], top: [0, 0.02] };
  // On a narrow screen, the buttons cover the bottom of the view and the smoke gauge its top.
  // The building is centred in the height left free between them.
  function frameCamera() {
    const { w } = size, h = Math.max(1, size.h);
    let top = 0, bottom = 0;
    if (w < 560) {
      const frame = host.getBoundingClientRect();
      const covers = [...(host.parentElement?.querySelectorAll(".view3d-tools,.view3d-caption") ?? [])].map(item => item.getBoundingClientRect().top);
      top = 84; bottom = covers.length ? clamp(frame.bottom - Math.min(...covers), 0, h) : 0;
      if (h - top - bottom < h * 0.3) top = bottom = 0;
    }
    camera.aspect = w / h;
    camera.setViewOffset(w, h, 0, (bottom - top) / 2, w, h);
    return top || bottom ? { x: 0.92, low: -1 + 2 * (bottom + 6) / h, high: 1 - 2 * (top + 6) / h } : { x: 0.88, low: -0.84, high: 0.84 };
  }
  function fit(azimuth, polar) {
    const { x0, x1, y0, y1, z1 } = bounds, target = new T.Vector3((x0 + x1) / 2, z1 * 0.35, (y0 + y1) / 2);
    const dir = new T.Vector3().setFromSphericalCoords(1, polar, azimuth), corners = [];
    for (const x of [x0, x1]) for (const y of [0, z1]) for (const z of [y0, y1]) corners.push(new T.Vector3(x, y, z));
    const free = frameCamera();
    let near = 1, far = 560;
    for (let i = 0; i < 24; i++) {
      const d = (near + far) / 2;
      camera.position.copy(target).addScaledVector(dir, d); camera.lookAt(target); camera.updateMatrixWorld();
      const ok = corners.every(c => { const p = c.clone().project(camera); return p.z < 1 && Math.abs(p.x) < free.x && p.y > free.low && p.y < free.high; });
      if (ok) far = d; else near = d;
    }
    camera.position.copy(target).addScaledVector(dir, far);
    controls.maxDistance = Math.min(580, Math.max(200, far * 1.25)); // the largest building needs more than 200 m on a phone
    controls.target.copy(target); controls.update(); render();
  }
  const azimuth = () => controls.getAzimuthalAngle(), polar = () => controls.getPolarAngle();

  function buildLevel(level) {
    const { plan, y, floor } = level, group = new T.Group(); group.position.y = y; fixed.add(group);
    const outlines = plan.building.rooms.map(room => api.roomOutline(room)), base = level.base;
    const labelled = new Map(api.volumes(plan.building).map(entry => [entry.room.id, entry]));
    const wall = new Map();
    const bucket = (side, key) => {
      if (!wall.has(side)) wall.set(side, { low: [], mid: [], up: [], skirt: [], capLow: [], capCut: [], capTop: [], edges: [] });
      return wall.get(side)[key];
    };
    const ports = plan.building.openings.filter(p => p.wallId && !api.overhead(p));
    for (const w of plan.building.walls) {
      const { ux, uy, length, runs } = wallRuns(w, outlines);
      const near = plan.building.rooms.filter((r, i) => edgeDistance(outlines[i], (w.start.x + w.end.x) / 2, (w.start.y + w.end.y) / 2) < 0.2);
      const height = w.height ?? Math.max(1, ...(near.length ? near : plan.building.rooms).map(r => api.roomBase(r) - base + r.height));
      const holes = ports.filter(p => p.wallId === w.id).map(p => {
        const at = (p.center.x - w.start.x) * ux + (p.center.y - w.start.y) * uy;
        // A sill is measured from the floor of its room, which can be raised above the level.
        const room = plan.building.rooms.find(r => r.id === p.a) ?? plan.building.rooms.find(r => r.id === p.b);
        const sill = p.sill + (room ? api.roomBase(room) - base : 0);
        return { from: at - p.width / 2, to: at + p.width / 2, y0: sill, y1: sill + p.height };
      });
      runs.forEach((run, i) => {
        const thick = run.side ? EXT : INT;
        const nx = -uy * run.side, ny = ux * run.side;
        const side = run.side ? "e" + Math.round(Math.atan2(ny, nx) / (Math.PI / 4)) : "i";
        const from = i ? run.from : run.from - thick / 2, to = i < runs.length - 1 ? run.to : run.to + thick / 2;
        const cuts = [...new Set([from, to, ...holes.flatMap(h => [h.from, h.to])].filter(s => s >= from && s <= to))].sort((a, b) => a - b);
        const piece = (a, b, y0, y1, key, more = 0) => {
          if (y1 - y0 < 1e-4 || b - a < 1e-4) return;
          const g = new T.BoxGeometry(b - a, y1 - y0, thick + more), m = new T.Matrix4().makeRotationY(-Math.atan2(uy, ux));
          m.setPosition(w.start.x + ux * (a + b) / 2, (y0 + y1) / 2, w.start.y + uy * (a + b) / 2);
          bucket(side, key).push(g.applyMatrix4(m));
        };
        for (let c = 1; c < cuts.length; c++) {
          const a = cuts[c - 1], b = cuts[c], hole = holes.find(h => h.from < (a + b) / 2 && h.to > (a + b) / 2);
          const solid = hole ? [[0, hole.y0], [hole.y1, height]] : [[0, height]];
          for (const [s, e] of solid) {
            for (const [key, lo, hi, cap] of [["low", 0, LOW, "capLow"], ["mid", LOW, CUT, "capCut"], ["up", CUT, 99, "capTop"]]) {
              const y0 = Math.max(s, lo), y1 = Math.min(e, hi);
              piece(a, b, y0, y1, key);
              if (detailed && key === "low" && y1 > 0.09 && !s) piece(a, b, 0, 0.08, "skirt", 0.03);
              if (y1 > y0 && y1 === Math.min(hi, height)) piece(a, b, y1, y1 + 0.012, cap);
            }
          }
        }
        for (const off of [-thick / 2, thick / 2]) {
          const p = s => [w.start.x + ux * s - uy * off, height, w.start.y + uy * s + ux * off];
          bucket(side, "edges").push(...p(from), ...p(to));
        }
      });
    }
    for (const [side, parts] of wall) {
      const angle = side === "i" ? null : Number(side.slice(1)) * Math.PI / 4;
      const entry = { normal: angle === null ? null : new T.Vector3(Math.cos(angle), 0, Math.sin(angle)), mesh: {} };
      for (const key of ["low", "mid", "up", "skirt", "capLow", "capCut", "capTop"]) {
        if (!parts[key].length) continue;
        const merged = mergeGeometries(parts[key]); parts[key].forEach(g => g.dispose());
        const mesh = new T.Mesh(merged, key.startsWith("cap") ? M.cap : key === "skirt" ? M.white : M.wall);
        mesh.receiveShadow = !key.startsWith("cap"); mesh.castShadow = key === "low" || key === "mid";
        entry.mesh[key] = mesh; group.add(mesh);
      }
      const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(parts.edges, 3));
      entry.mesh.edges = new T.LineSegments(g, M.edge); group.add(entry.mesh.edges);
      walls.push(entry);
    }
    const storey = new Batch(), furnished = plan.building.rooms.map(room => api.pieces(props.scenario, room)); // one batch for the whole level
    let shadow = null;
    if (detailed) {
      const all = outlines.flat(), x = Math.min(...all.map(p => p[0])), z = Math.min(...all.map(p => p[1]));
      contacts.push(shadow = contactShadow(plan, furnished.flat(), [x, z, Math.max(...all.map(p => p[0])) - x, Math.max(...all.map(p => p[1])) - z]));
    }
    const fineMaterial = kind => mat("#ffffff", { map: fine[kind] ??= fineFloor(kind), aoMap: shadow, aoMapIntensity: 1.15, side: T.DoubleSide, roughness: 0.75 });
    plan.building.rooms.forEach((room, i) => {
      const outline = outlines[i], lift = api.roomBase(room) - base, name = room.name.toLocaleLowerCase("fr");
      const kind = api.wet(room) ? "tile" : /chambre|séjour|salon|couloir|hall|entrée|bureau/.test(name) && room.role !== "parking" ? "wood" : "concrete";
      const pieces = furnished[i], bare = room.role === "parking" || room.role === "ramp" || /cellar|shaft|technical/.test(room.role ?? "") || /^(local|locaux|gaine|conduit|cave|rampe|ascenseur)/.test(name);
      // The floor is open where a stair comes up.
      const arrivals = pieces.filter(arrives), holes = arrivals.map(arrivalHole);
      if (lift > 0.01) group.add(box(room.width - INT, lift - 0.01, room.depth - INT, room.x + room.width / 2, lift / 2 - 0.005, room.y + room.depth / 2, M.steel));
      const tile = new T.Mesh(polygon(outline, lift, 0.5, holes), detailed ? fineMaterial(kind === "concrete" ? bare ? "slab" : "stone" : kind) : floors[kind]); tile.userData.own = detailed; tile.receiveShadow = true; group.add(tile);
      const target = new T.Mesh(polygon(outline, lift), M.pick); target.userData = { type: "room", id: room.id, floor }; group.add(target); picks.push(target);
      const slab = new T.Mesh(polygon(outline, -0.16, 0.5, holes), M.slab); group.add(slab);
      if (!props.allLevels) for (const p of arrivals) {
        if (p.kind === "ramp") { // walls and floor of the storey below, along the opening
          const hole = rampOutline(p, p.path.left.length - 1), deep = p.rise, out = [];
          const row = i => i < p.path.left.length ? i : hole.length - 1 - i;
          hole.forEach(([x, z], i) => { const j = (i + 1) % hole.length, [a, b] = hole[j], under = Math.min(row(i), row(j)) >= p.path.open;
            const t = lift - (under ? 0.3 : 0.01), u = lift - deep; // below the slab where it covers the ramp
            out.push(x, t, z, a, t, b, a, u, b, x, t, z, a, u, b, x, u, z); });
          const shape = new T.BufferGeometry(); shape.setAttribute("position", new T.Float32BufferAttribute(out, 3)); shape.computeVertexNormals();
          group.add(new T.Mesh(shape, M.well), new T.Mesh(polygon(hole, lift - deep), M.well)); continue;
        }
        const round = p.kind === "spiral", r = p.width / 2, deep = p.rise ?? 3.1;
        const shaft = round ? new T.CylinderGeometry(r, r, deep, 40) : new T.BoxGeometry(p.width, deep, p.depth);
        const lid = shaft.groups[round ? 1 : 2], index = Array.from(shaft.index.array); // open at the top
        shaft.setIndex(index.filter((_, i) => i < lid.start || i >= lid.start + lid.count)); shaft.clearGroups();
        const shell = new T.Mesh(shaft, M.pit); shell.position.set(p.x + p.width / 2, lift - deep / 2 - 0.01, p.y + p.depth / 2); shell.receiveShadow = true; group.add(shell);
      }
      for (const piece of pieces) {
        if (piece.kind === "stall") {
          if (detailed) continue;
          const { x, y: z, width: w, depth: d } = piece, pts = [[x, z], [x + w, z], [x + w, z + d], [x, z + d]];
          const g = new T.BufferGeometry().setFromPoints(pts.map(([a, b]) => new T.Vector3(a, lift + 0.01, b)));
          group.add(new T.LineLoop(g, M.line)); continue;
        }
        const found = detailed && Models.find(piece);
        if (found) { storey.add(found.name, pieceMatrix(piece, lift, found.sx, found.sz)); continue; }
        if (detailed && piece.kind === "stairs" && piece.width <= 6) { // both sides move apart, the steps keep their size
          const wider = (piece.width - 4) / 2;
          storey.add("stairs", pieceMatrix(piece, lift, 1, piece.depth / 2), undefined, v => { v.x += Math.sign(v.x) * wider; v.y *= Math.min(1, room.height / 1.71); }); continue;
        }
        const turned = (piece.turn ?? 0) % 2, flight = detailed ? base => storey.add("halfturn", new T.Matrix4().makeTranslation(piece.x + piece.width / 2, lift + base, piece.y + piece.depth / 2)
          .multiply(new T.Matrix4().makeRotationY(-(piece.turn ?? 0) * Math.PI / 2)).multiply(new T.Matrix4().makeScale((turned ? piece.depth : piece.width) / 2.88, 1, (turned ? piece.width : piece.depth) / 3.06))) : null;
        const item = piece.kind === "ramp" ? turningRamp(piece, !props.allLevels) : piece.kind === "halfturn" ? halfTurn(piece, !props.allLevels, flight) : piece.rise ? steelStairs(piece, !props.allLevels) : piece.kind === "stairs" ? stairs(piece, room.height) : furniture(piece);
        item.position.y += lift; group.add(item);
      }
      const stalls = detailed ? pieces.filter(piece => piece.kind === "stall") : [];
      if (stalls.length) group.add(bays(stalls, lift + 0.008));
      const cx = room.x + room.width / 2, cz = room.y + room.depth / 2;
      if (props.allLevels) { // the full volume, so that a click on a facade finds its storey
        const volume = new T.Mesh(new T.BoxGeometry(room.width, room.height, room.depth), M.pick);
        volume.position.set(cx, lift + room.height / 2, cz); volume.userData = target.userData; group.add(volume); storeys.push(volume);
      }
      let anchor = [cx, cz], best = -1;
      for (let a = 0.5; a < 20; a++) for (let b = 0.5; b < 20; b++) {
        const x = room.x + a * room.width / 20, z = room.y + b * room.depth / 20;
        if (!inside(outline, x, z)) continue;
        const d = edgeDistance(outline, x, z), score = Math.min(d, 1.2) - 0.05 * Math.hypot(x - cx, z - cz);
        if (score > best) { best = score; anchor = [x, z]; }
      }
      const uniforms = { uSpread: { value: 0.12 }, uOpacity: { value: 0 }, uFloor: { value: 0 }, uH: { value: room.height - 0.02 },
        uBase: { value: lift + 0.01 }, uTime: { value: 0 }, uK: { value: 3.4 } };
      const shrunk = outline.map(([x, z]) => [x + (cx - x) * 0.002, z + (cz - z) * 0.002]);
      const smoke = new T.Mesh(smokeGeometry(shrunk.map(([x, z]) => [x - anchor[0], z - anchor[1]])),
        new T.ShaderMaterial({ uniforms, vertexShader: smokeVertex, fragmentShader: smokeFragment, transparent: true, depthWrite: false, side: T.DoubleSide }));
      smoke.position.set(anchor[0], 0, anchor[1]); smoke.renderOrder = 5; smoke.frustumCulled = false; smoke.visible = false; smoke.userData.own = true;
      group.add(smoke);
      rooms.set(room.id, { room, label: labelled.get(room.id), outline, anchor, lift, y, smoke, uniforms, target: null, level });
    });
    storey.build(group);
    const marks = api.marks(props.scenario, floor);
    for (const { kind, points } of marks ?? []) {
      if (kind === "label") continue;
      const g = new T.BufferGeometry().setFromPoints(points.map(([a, b]) => new T.Vector3(a, 0.012, b)));
      group.add(kind === "green" || kind === "vent" ? new T.LineLoop(g, M.line) : new T.Line(g, M.line));
    }
  }

  function buildFixed() {
    detailed = Models.covers(props.scenario, api);
    sky.intensity = detailed ? 2 : 2.1; sun.intensity = detailed ? 2.3 : 2;
    for (const shadow of contacts.splice(0)) shadow.dispose();
    clear(fixed); rooms = new Map(); walls = []; picks = []; storeys = [];
    const all = props.allLevels;
    const numbers = all ? [...new Set(props.scenario.building.rooms.map(api.floorOf))].sort((a, b) => a - b) : [props.floor];
    levels = numbers.map((floor, i) => {
      const plan = api.plan(props.scenario, floor, all ? "" : props.planBuilding);
      const base = Math.min(...plan.building.rooms.map(api.roomBase));
      return { floor, plan, base, y: 0 };
    });
    // Storeys are pulled apart so that each smoke layer stays readable.
    levels.forEach((level, i) => { level.y = i ? level.base - levels[0].base + i * 1.6 : 0; });
    const list = levels.flatMap(level => level.plan.building.rooms);
    bounds = { x0: Math.min(...list.map(r => r.x)) - 0.2, x1: Math.max(...list.map(r => r.x + r.width)) + 0.2,
      y0: Math.min(...list.map(r => r.y)) - 0.2, y1: Math.max(...list.map(r => r.y + r.depth)) + 0.2,
      z1: Math.max(...levels.map(l => l.y + Math.max(...l.plan.building.rooms.map(r => api.roomBase(r) - l.base + r.height)))) };
    levels.forEach(buildLevel);
    const span = Math.max(bounds.x1 - bounds.x0, bounds.y1 - bounds.y0), cx = (bounds.x0 + bounds.x1) / 2, cz = (bounds.y0 + bounds.y1) / 2;
    const wells = props.allLevels ? [] : list.flatMap(r => api.pieces(props.scenario, r)).filter(arrives);
    if (wells.length) { // Depth only: what lies under the floor shows through the stairwell and nowhere else.
      const S = span * 15, sheet = new T.Shape([[cx - S, cz - S], [cx + S, cz - S], [cx + S, cz + S], [cx - S, cz + S]].map(([x, z]) => new T.Vector2(x, z)));
      for (const p of wells) sheet.holes.push(new T.Path(arrivalHole(p).map(([a, b]) => new T.Vector2(a, b))));
      const mask = new T.Mesh(new T.ShapeGeometry(sheet), M.hole); M.hole.side = T.DoubleSide; mask.rotation.x = Math.PI / 2; mask.position.y = -0.2; mask.renderOrder = -2; fixed.add(mask);
    }
    const ground = new T.Mesh(new T.PlaneGeometry(span * 30, span * 30), new T.ShadowMaterial({ opacity: 0.16 })); ground.userData.own = true;
    ground.rotation.x = -Math.PI / 2; ground.position.set(cx, -0.17, cz); ground.receiveShadow = true; fixed.add(ground);
    sun.position.set(cx - span * 0.5, span * 1.2 + bounds.z1, cz - span * 0.35); sun.target.position.set(cx, 0, cz);
    Object.assign(sun.shadow.camera, { left: -span, right: span, top: span, bottom: -span, near: 0.1, far: span * 4 + bounds.z1 });
    sun.shadow.camera.updateProjectionMatrix();
    scene.fog = new T.Fog("#f2f4f6", span * 6, span * 16);
  }

  const levelOf = floor => levels.find(l => l.floor === floor);
  function pickBox(data, w, h, d, x, y, z, angle = 0) {
    const mesh = new T.Mesh(new T.BoxGeometry(w, h, d), M.pick);
    mesh.position.set(x, y, z); mesh.rotation.y = angle; mesh.userData = data; moving.add(mesh);
  }
  function buildMoving() {
    clear(moving); flames = []; blades = [];
    const batch = new Batch(), local = o => { o.updateMatrix(); return o.matrix.clone(); };
    for (const { plan, y, base, floor } of levels) {
      for (const p of plan.building.openings) {
        if (p.route) continue;
        const room = plan.building.rooms.find(r => r.id === p.a) ?? plan.building.rooms.find(r => r.id === p.b);
        const lift = y + (room ? api.roomBase(room) - base : 0), data = { type: "opening", id: p.id, floor };
        const open = api.permanentlyOpen(p) ? 1 : p.fraction, colour = coloured(api.hasColour(p) ? api.colour(p) : "#77777a");
        const at = api.point(p), selected = props.selected.type === "opening" && props.selected.id === p.id;
        if (api.overhead(p)) {
          if (p.kind === "vertical") {
            if (room?.role !== "stair" && !api.turningRamp(p)) {
              const g = new T.EdgesGeometry(new T.BoxGeometry(Math.min(p.width, 5), 0.02, p.width));
              const hole = new T.LineSegments(g, M.edge); hole.position.set(at.x, lift + 0.03, at.y); moving.add(hole);
            }
            continue;
          }
          const roof = p.kind === "roof", s = clamp(Math.sqrt(p.width * p.height) || p.width, 0.5, 2), h = roof ? lift + (room?.height ?? 2.5) : lift + p.sill;
          const domed = detailed && roof; // the model is 1 m wide, the real width only scales it flat
          if (domed) {
            const frame = new T.Matrix4().makeTranslation(at.x, h, at.y).multiply(new T.Matrix4().makeScale(s, 1, s)), tint = "#" + colour.color.getHexString();
            batch.add("skyframe", frame, tint);
            batch.add("skylid", frame.clone().multiply(new T.Matrix4().makeTranslation(-0.5, 0.2, 0)).multiply(new T.Matrix4().makeRotationZ(open * 1.2)), tint);
          }
          const frame = new T.Group(); frame.position.set(at.x, h, at.y); frame.visible = !domed;
          for (const [w, d, x, z] of [[s, 0.07, 0, -s / 2], [s, 0.07, 0, s / 2], [0.07, s, -s / 2, 0], [0.07, s, s / 2, 0]]) frame.add(box(w, 0.18, d, x, 0.09, z, colour));
          const lid = new T.Group(); lid.position.set(-s / 2, 0.19, 0); lid.rotation.z = open * 1.2;
          const pane = box(s, 0.05, s, s / 2, 0, 0, M.glass); pane.castShadow = false; lid.add(pane); frame.add(lid); moving.add(frame);
          pickBox(data, s + 0.3, 0.9, s + 0.3, at.x, h + 0.2, at.y);
          if (selected) { const e = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(s + 0.25, 0.5, s + 0.25)), M.select); e.position.set(at.x, h + 0.2, at.y); moving.add(e); }
          continue;
        }
        // Local frame: X along the wall, Z along the opening normal.
        const g = new T.Group(); g.position.set(at.x, lift + p.sill, at.y); g.rotation.y = Math.atan2(p.normal.x, p.normal.y); moving.add(g);
        const w = p.width, h = p.height, angle = g.rotation.y;
        pickBox(data, w + 0.1, h, 0.5, at.x, lift + p.sill + h / 2, at.y, angle);
        if (selected) { const e = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(w + 0.16, h + 0.1, 0.4)), M.select); e.position.y = h / 2; g.add(e); }
        if (p.kind === "partition") {
          if (detailed) {
            const own = local(g), n = Math.max(1, Math.round(w / 0.12)), at = (x, y, sx, sy) => own.clone().multiply(new T.Matrix4().makeTranslation(x, y, 0)).multiply(new T.Matrix4().makeScale(sx, sy, 1));
            for (let i = 0; i < n; i++) batch.add("slat", at(-w / 2 + (i + 0.5) * w / n, 0, 1, h / 2));
            for (const y of [0.25, h - 0.3]) batch.add("slatrail", at(0, y, w, 1));
            continue;
          }
          for (let x = -w / 2 + 0.06; x < w / 2; x += 0.16) g.add(box(0.05, h, 0.03, x, h / 2, 0, M.wood));
          continue;
        }
        if (detailed) {
          const own = local(g), tint = "#" + colour.color.getHexString(), leaf = new T.Group(), part = (x, y) => { leaf.position.set(x, y, 0); return own.clone().multiply(local(leaf)); };
          if (p.kind === "window") {
            const wide = (w - 1.6) / 2, tall = h - 1.2, up = v => { if (v.y > 0.6) v.y += tall; };
            batch.add("windowframe", own, tint, v => { v.x += Math.sign(v.x) * wide; up(v); });
            for (const s of [-1, 1]) {
              leaf.rotation.y = s * open * 1.35 * (p.a === null ? -1 : 1); leaf.scale.x = -s;
              batch.add("window", part(s * (w / 2 - 0.05), 0), tint, v => { if (v.x > 0.37) v.x += wide; up(v); });
            }
            continue;
          }
          const wall = (p.a === null || p.b === null ? EXT : INT) - INT, tall = h - 2.1;
          batch.add("doorframe", own, tint, v => { v.x += Math.sign(v.x) * (w - 0.9) / 2; v.z += Math.sign(v.z) * wall / 2; if (v.y > 1) v.y += tall; });
          if (!p.permanentlyOpen) {
            if (api.garage(p)) {
              leaf.scale.set(w - 0.1, (h - 0.05) * (1 - open), 1); if (open < 1) batch.add("garage", part(0, h - 0.05), tint);
            } else if (p.sliding) {
              leaf.scale.set((w - 0.1) * (1 - open), h / 2, 1); if (open < 1) batch.add("slide", part(-(w - 0.1) * open / 2, 0), tint);
            } else {
              const toA = p.b === null || (p.a !== null && p.swingInto === p.a);
              leaf.rotation.y = open * Math.PI / 2 * (toA ? -1 : 1);
              batch.add("door", part(w / 2 - 0.05, 0), tint, v => { if (v.x < -0.4) v.x -= w - 0.9; if (v.y > 1.5) v.y += tall; });
            }
            if (p.smokeStop !== undefined) g.add(box(w - 0.08, h * p.smokeStop, 0.07, 0, h - h * p.smokeStop / 2, 0.1, M.red));
          }
          continue;
        }
        for (const x of [-w / 2 + 0.025, w / 2 - 0.025]) g.add(box(0.05, h, 0.15, x, h / 2, 0, colour));
        g.add(box(w, 0.05, 0.15, 0, h - 0.025, 0, colour));
        if (p.kind === "window") g.add(box(w, 0.05, 0.15, 0, 0.025, 0, colour));
        if (p.permanentlyOpen) continue;
        const leaf = new T.Group(); g.add(leaf);
        const panel = (width, m) => { const b = box(width, h - 0.08, 0.045, 0, h / 2, 0, m); b.castShadow = m !== M.glass; return b; };
        if (p.kind === "window") {
          for (const s of [-1, 1]) {
            const pivot = new T.Group(); pivot.position.x = s * (w / 2 - 0.05); pivot.rotation.y = s * open * 1.35 * (p.a === null ? -1 : 1);
            const pane = panel(w / 2 - 0.06, M.glass); pane.position.x = -s * (w / 4 - 0.03); pivot.add(pane);
            pivot.add(box(0.035, h - 0.08, 0.05, -s * (w / 2 - 0.07), h / 2, 0, colour)); leaf.add(pivot);
          }
        } else if (api.garage(p)) {
          if (open < 1) g.add(box(w - 0.1, (h - 0.05) * (1 - open), 0.05, 0, h - 0.05 - (h - 0.05) * (1 - open) / 2, 0, colour));
        } else if (p.sliding) {
          if (open < 1) { const a = panel((w - 0.1) * (1 - open), colour); a.position.x = -(w - 0.1) * open / 2; g.add(a); }
        } else {
          const toA = p.b === null || (p.a !== null && p.swingInto === p.a);
          leaf.position.x = w / 2 - 0.05; leaf.rotation.y = open * Math.PI / 2 * (toA ? -1 : 1);
          const a = panel(w - 0.1, colour); a.position.x = -(w - 0.1) / 2; leaf.add(a);
        }
        if (p.smokeStop !== undefined) g.add(box(w - 0.08, h * p.smokeStop, 0.07, 0, h - h * p.smokeStop / 2, 0.1, M.red));
      }
    }
    batch.build(moving);
    const lift = (item) => {
      const level = levelOf(api.floorOf(item));
      if (!level) return null;
      const room = level.plan.building.rooms.find(r => r.id === item.roomId) ?? [...rooms.values()].find(r => r.level === level && inside(r.outline, item.position.x, item.position.y))?.room;
      return { level, y: level.y + (room ? api.roomBase(room) - level.base : 0), room, height: room?.height ?? 2.5 };
    };
    const ring = (type, item, x, y, z, r) => {
      if (props.selected.type !== type || props.selected.id !== item.id) return;
      const pts = Array.from({ length: 48 }, (_, i) => new T.Vector3(x + r * Math.cos(i * Math.PI / 24), y + 0.03, z + r * Math.sin(i * Math.PI / 24)));
      moving.add(new T.LineLoop(new T.BufferGeometry().setFromPoints(pts), M.select));
    };
    const shown = key => props.allLevels ? props.scenario[key] ?? [] : levels[0].plan[key] ?? [];
    for (const fan of shown("fans")) {
      const at = lift(fan); if (!at) continue;
      const { x, y: z } = fan.position, g = new T.Group(); g.position.set(x, at.y, z);
      g.rotation.y = -(fan.angle * Math.PI / 180) + Math.PI / 2; moving.add(g);
      const tube = new T.Mesh(new T.CylinderGeometry(0.34, 0.34, 0.26, 28, 1, true), fan.active ? M.fan : M.steel);
      tube.material.side = T.DoubleSide; tube.rotation.x = Math.PI / 2; tube.position.y = 0.45; tube.castShadow = true; g.add(tube);
      const spin = new T.Group(); spin.position.y = 0.45; g.add(spin); if (fan.active) blades.push(spin);
      for (let i = 0; i < 5; i++) { const b = box(0.1, 0.3, 0.02, 0, 0.16, 0, M.dark); const p = new T.Group(); p.rotation.z = i * Math.PI * 2 / 5; p.add(b); spin.add(p); }
      for (const s of [-1, 1]) g.add(box(0.05, 0.14, 0.5, s * 0.25, 0.07, 0, M.dark));
      pickBox({ type: "fan", id: fan.id, floor: at.level.floor }, 0.9, 1, 0.9, x, at.y + 0.45, z); ring("fan", fan, x, at.y, z, 0.6);
      if (fan.duct) {
        const points = api.ductPoints(fan).flatMap(p => { const l = levelOf(p.floor); return l ? [new T.Vector3(p.outlet.x, l.y + 0.42, p.outlet.y)] : []; });
        for (let i = 1; i < points.length; i++) {
          const a = points[i - 1], b = points[i], r = (api.diameter(fan) ?? 0.45) / 2;
          if (a.distanceTo(b) < 0.05) continue;
          const tubeMesh = new T.Mesh(new T.CylinderGeometry(r, r, a.distanceTo(b), 20, 1, true), M.sleeve);
          tubeMesh.position.copy(a).add(b).multiplyScalar(0.5); tubeMesh.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), b.clone().sub(a).normalize());
          tubeMesh.castShadow = true; moving.add(tubeMesh);
        }
      }
    }
    for (const fire of shown("fires")) {
      const at = lift(fire); if (!at) continue;
      const { x, y: z } = fire.position, g = new T.Group(); g.position.set(x, at.y, z); moving.add(g);
      let top = 0.3;
      if (fire.vehicle) { const model = car(fire.vehicle); model.rotation.y = -api.carHeading(props.scenario, fire); g.add(model); top = 1.45; }
      else if (fire.rama) { g.add(box(0.8, 0.3, 0.8, 0, 0.15, 0, M.wood)); }
      else g.add(box(0.6, 0.3, 0.6, 0, 0.15, 0, M.dark));
      const flame = new T.Group(); flame.position.y = top; flame.visible = false;
      for (let i = 0; i < 5; i++) {
        const c = new T.Mesh(new T.ConeGeometry(i ? 0.17 : 0.24, 1, 12, 1, true), i > 2 ? M.flameIn : M.flameOut);
        c.geometry.translate(0, 0.5, 0); c.position.set(Math.cos(i * 2.4) * 0.14 * Boolean(i), 0, Math.sin(i * 2.4) * 0.14 * Boolean(i)); c.renderOrder = 4; flame.add(c);
      }
      g.add(flame);
      const light = new T.PointLight("#ff8a3c", 0, 9, 1.6); light.position.y = top + 0.8; g.add(light);
      const plume = Array.from({ length: 7 }, () => {
        const s = new T.Sprite(new T.SpriteMaterial({ map: puff, color: "#3c3e43", transparent: true, depthWrite: false, opacity: 0 }));
        s.userData.own = true; s.renderOrder = 6; g.add(s); return s;
      });
      flames.push({ fire, flame, light, plume, top, height: at.height });
      const reach = fire.vehicle ? 1.9 : 0.9;
      pickBox({ type: "fire", id: fire.id, floor: at.level.floor }, reach, fire.vehicle ? 1.5 : 1.1, reach, x, at.y + 0.5, z); ring("fire", fire, x, at.y, z, fire.vehicle ? 2.45 : 0.62);
    }
    for (const item of shown("detectors")) {
      const at = lift(item); if (!at) continue;
      const { x, y: z } = item.position;
      firefighter(x, at.y, z);
      pickBox({ type: "detector", id: item.id, floor: at.level.floor }, 0.6, 1.8, 0.7, x, at.y + 0.9, z + 0.1); ring("detector", item, x, at.y, z, 0.45);
    }
    outlineRoom();
    renderer.shadowMap.needsUpdate = true;
  }
  // The selected volume is outlined in red, from floor to ceiling.
  function outlineRoom() {
    const entry = props.selected.type === "room" && rooms.get(props.selected.id); if (!entry) return;
    const { lift, y, room, outline, anchor } = entry, low = y + lift + 0.02, high = y + lift + room.height - 0.02;
    for (const s of [0.975, 0.985]) {
      const at = ([a, b], h) => new T.Vector3(anchor[0] + (a - anchor[0]) * s, h, anchor[1] + (b - anchor[1]) * s), pts = [];
      outline.forEach((p, i) => {
        const q = outline[(i + 1) % outline.length];
        pts.push(at(p, low), at(q, low), at(p, high), at(q, high), at(p, low), at(p, high));
      });
      const lines = new T.LineSegments(new T.BufferGeometry().setFromPoints(pts), M.outline); lines.renderOrder = 8; moving.add(lines);
    }
  }
  // A 1.75 m firefighter holds the gas detector in front of the chest.
  function firefighter(x, y, z) {
    const g = new T.Group(); g.position.set(x, y, z); moving.add(g);
    const limb = (r, from, to, m) => {
      const a = new T.Vector3(...from), b = new T.Vector3(...to), d = b.clone().sub(a);
      const c = new T.Mesh(new T.CapsuleGeometry(r, d.length(), 6, 14), m);
      c.position.copy(a).addScaledVector(d, 0.5); c.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); c.castShadow = true; g.add(c);
    };
    for (const s of [-1, 1]) {
      limb(0.085, [s * 0.1, 0.1, 0], [s * 0.1, 0.76, 0], M.figure);
      limb(0.06, [s * 0.24, 1.32, 0], [s * 0.25, 1.06, 0.1], M.figure); limb(0.055, [s * 0.25, 1.06, 0.1], [s * 0.1, 1.14, 0.35], M.figure);
      const hand = new T.Mesh(new T.SphereGeometry(0.055, 14, 10), M.skin); hand.position.set(s * 0.09, 1.15, 0.39); g.add(hand);
    }
    limb(0.18, [0, 0.94, 0], [0, 1.3, 0], M.figure);
    const head = new T.Mesh(new T.SphereGeometry(0.105, 18, 14), M.skin); head.position.y = 1.57; g.add(head);
    const helmet = new T.Mesh(new T.SphereGeometry(0.135, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), M.white); helmet.position.y = 1.615; g.add(helmet);
    const device = new T.Group(); device.position.set(0, 1.2, 0.42); device.rotation.x = -0.5; g.add(device);
    device.add(box(0.16, 0.25, 0.08, 0, 0, 0, M.yellow), box(0.11, 0.09, 0.02, 0, 0.05, -0.045, M.dark), box(0.11, 0.09, 0.02, 0, 0.05, 0.045, M.dark));
  }

  const shaft = new T.CylinderGeometry(0.035, 0.035, 1, 10).translate(0, 0.5, 0), cone = new T.ConeGeometry(0.11, 0.24, 14);
  function arrow(x, y, z, dir, length, m) {
    const g = new T.Group(), s = new T.Mesh(shaft, m), c = new T.Mesh(cone, m);
    s.scale.y = length; c.position.y = length; g.add(s, c);
    g.position.set(x, y, z); g.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dir); s.renderOrder = c.renderOrder = 7; live.add(g);
  }
  function drawPlume({ rises, puffs }, top) {
    const list = rises && puffs.length === 1 ? Array.from({ length: 6 }, (_, i) => ({ ...puffs[0], radius: puffs[0].radius * (0.7 + i * 0.16), opacity: puffs[0].opacity * (1 - i / 6.5) })) : puffs;
    list.forEach((q, i) => {
      const s = new T.Sprite(new T.SpriteMaterial({ map: puff, color: "#4a4c51", transparent: true, depthWrite: false, opacity: clamp(q.opacity * 1.25, 0, 0.85) }));
      const wob = Math.sin(props.state.time * 1.7 + i * 1.9) * 0.08; s.userData.own = true; s.renderOrder = 6;
      s.position.set(q.x + wob, top + i * (rises ? 0.42 : 0.14 + i * 0.015), q.y + wob); s.scale.setScalar(q.radius * 1.9); live.add(s);
    });
  }
  function buildLive() {
    live.traverse(o => { if (o.userData.own) o.material.dispose(); }); live.clear();
    const { state, scenario } = props, flows = new Map(state.flows.map(f => [f.id, f]));
    for (const { plan, y, base } of levels) for (const p of plan.building.openings) {
      const flow = flows.get(p.id); if (!flow) continue;
      const room = plan.building.rooms.find(r => r.id === p.a) ?? plan.building.rooms.find(r => r.id === p.b);
      const lift = y + (room ? api.roomBase(room) - base : 0), at = api.point(p), open = api.permanentlyOpen(p) ? 1 : p.fraction;
      const ab = flow.actualAB ?? 0, ba = flow.actualBA ?? 0, both = ab > 0.005 && ba > 0.005;
      if (props.flux && (open > 0 || p.kind === "partition") && !p.route) {
        const heat = id => state.rooms[id]?.temperatureC ?? scenario.environment.temperatureC;
        for (const [rate, sign] of [[ab, 1], [ba, -1]]) {
          if (rate <= 0.005) continue;
          const length = 0.35 + 0.75 * Math.min(1, Math.sqrt(rate / 4)), shift = ((state.time * 0.9) % 1) * 0.3 - 0.15, m = flow.mechanical ? arrowMat.fan : arrowMat.natural;
          if (api.overhead(p)) {
            const h = p.kind === "vertical" ? (plan.building.rooms.some(r => r.id === p.a) ? room.height - 0.5 : 0.2) : room?.height ?? 2.5;
            arrow(at.x + (both ? sign * 0.25 : 0), lift + h + shift - (sign < 0 ? -length : 0), at.y, new T.Vector3(0, sign, 0), length, m);
          } else {
            // Counterflow: the warmer room feeds the upper half of the opening.
            const hot = sign > 0 ? heat(p.a) >= heat(p.b) : heat(p.b) > heat(p.a);
            const h = lift + p.sill + p.height * (both ? (hot ? 0.78 : 0.24) : 0.5), n = new T.Vector3(p.normal.x * sign, 0, p.normal.y * sign);
            arrow(at.x + n.x * (shift - length / 2), h, at.y + n.z * (shift - length / 2), n, length, m);
          }
        }
      }
      if (props.smoke && (p.a === null) !== (p.b === null)) {
        const plume = api.plume(p, flow, state.rooms, scenario.environment); if (!plume) continue;
        const up = plume.rises;
        drawPlume(plume, up ? lift + (room?.height ?? 2.5) + 0.2 : lift + p.sill + p.height * 0.8);
      }
    }
    if (props.smoke) for (const fan of scenario.fans) {
      const level = fan.duct && levelOf(fan.duct.floor ?? 0), plume = level && api.ductPlume(fan, flows.get("duct-" + fan.id), state.rooms, scenario.environment);
      if (plume) drawPlume(plume, level.y + 0.6);
    }
    for (const spin of blades) spin.rotation.z = state.time * 9;
    for (const { fire, flame, light, plume, top, height } of flames) {
      const reading = state.combustion?.fires[fire.id], power = reading?.powerKW ?? 0;
      const lit = power > 0 && !reading.embers || (fire.rama && api.ramaFlame(fire, state));
      flame.visible = lit;
      // Heskestad flame height for a 0.6 m source, capped under the ceiling.
      const h = clamp(0.235 * Math.max(power, 40) ** 0.4 - 0.6, 0.45, height - top);
      flame.children.forEach((c, i) => { const f = 0.8 + 0.2 * Math.sin(state.time * (7 + i) + i * 2); c.scale.set(0.9 + h * 0.35, h * f * (i > 2 ? 0.55 : i ? 0.72 : 1), 0.9 + h * 0.35); });
      light.intensity = lit ? 8 + h * 9 : 0;
      const smoking = props.smoke && (reading?.roomSmokeGPS ?? 0) > 0;
      plume.forEach((s, i) => {
        const t = ((state.time * 0.35 + i / plume.length) % 1);
        s.material.opacity = smoking ? 0.5 * Math.sin(Math.PI * clamp(t + 0.1, 0, 1)) : 0;
        s.position.set(Math.sin(i * 2.1 + state.time) * 0.08, top + h * 0.6 + t * Math.max(0.1, height - top - h * 0.6 - 0.15), 0); s.scale.setScalar(0.5 + t * 0.8);
      });
    }
  }
  function smokeTargets(snap) {
    let moved = false;
    for (const entry of rooms.values()) {
      const layer = api.layer(entry.room, props.state.rooms[entry.room.id]), on = props.smoke && layer.opacity > 0;
      const want = [layer.spread, on ? layer.opacity : 0, layer.base];
      const keys = ["uSpread", "uOpacity", "uFloor"];
      keys.forEach((key, i) => {
        const u = entry.uniforms[key], gap = want[i] - u.value;
        if (snap || Math.abs(gap) < 0.002) u.value = want[i]; else { u.value += gap * 0.2; moved = true; }
      });
      entry.uniforms.uTime.value = props.state.time; entry.smoke.visible = entry.uniforms.uOpacity.value > 0.004;
    }
    return moved;
  }
  // Name, area and smoke of the selected room only, kept inside the picture.
  function placeLabels() {
    const { selected } = props;
    const entry = selected.type === "room" && [...rooms.values()].find(e => e.label?.members.some(room => room.id === selected.id));
    labelNode.hidden = !entry;
    if (!entry) return;
    const [name, area, smoke] = labelNode.children, text = props.smoke ? api.smokeText(entry.label, props.state) : "";
    name.textContent = entry.label.name; area.textContent = entry.label.area; smoke.textContent = text; smoke.hidden = !text;
    const at = new T.Vector3(entry.anchor[0], entry.y + entry.lift + entry.room.height + 0.1, entry.anchor[1]).project(camera);
    labelNode.hidden = at.z >= 1;
    const w = labelNode.offsetWidth / 2 + 4, h = labelNode.offsetHeight + 4;
    const x = clamp((at.x + 1) * size.w / 2, w, size.w - w), y = clamp((1 - at.y) * size.h / 2, h, size.h - 4);
    labelNode.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px) translate(-50%,-100%)`;
  }
  const view = new T.Vector3();
  function cutaway() {
    camera.getWorldDirection(view); const flatView = Math.hypot(view.x, view.z);
    for (const { normal, mesh } of walls) {
      const facing = normal && flatView > 0.05 && (normal.x * view.x + normal.z * view.z) / flatView < 0.12;
      const mode = !normal ? "cut" : facing || flatView < 0.3 ? "low" : "full";
      const set = (key, solid) => { const m = mesh[key]; if (!m) return; m.material = solid ? M.wall : M.ghost; m.renderOrder = solid ? 0 : 8; };
      const cap = (key, on) => { if (mesh[key]) mesh[key].visible = on; };
      set("mid", mode !== "low"); set("up", mode === "full");
      cap("capLow", mode === "low"); cap("capCut", mode === "cut"); cap("capTop", mode === "full");
    }
  }

  let smoothing = false;
  function loop() {
    frame = requestAnimationFrame(loop);
    if (!props || !size.w || (!dirty && !smoothing)) return;
    dirty = false; smoothing = smokeTargets(false);
    cutaway(); renderer.render(scene, camera); placeLabels();
  }
  const resize = new ResizeObserver(([entry]) => {
    size = { w: entry.contentRect.width, h: entry.contentRect.height }; if (!size.w || !size.h) return;
    renderer.setSize(size.w, size.h); frameCamera();
    if (props && !touched) fit(...angles[preset]); render();
  });
  resize.observe(host);

  const ray = new T.Raycaster(), mouse = new T.Vector2();
  function aim(event) {
    const r = canvas.getBoundingClientRect(); mouse.set((event.clientX - r.left) / r.width * 2 - 1, 1 - (event.clientY - r.top) / r.height * 2); ray.setFromCamera(mouse, camera);
  }
  const plane = new T.Plane(new T.Vector3(0, 1, 0), 0), spot = new T.Vector3();
  function ground(floor) { plane.constant = -(levelOf(floor)?.y ?? 0); return ray.ray.intersectPlane(plane, spot) ? { x: spot.x, y: spot.z } : null; }
  function hitTest(event) {
    aim(event);
    if (props.allLevels) {
      const storey = ray.intersectObjects(storeys, false)[0]?.object.userData;
      const room = storey && ray.intersectObjects(picks.filter(o => o.userData.floor === storey.floor), false)[0];
      return { target: room?.object.userData ?? storey ?? null, floor: storey?.floor ?? props.floor, point: null };
    }
    const items = moving.children.filter(o => o.userData.type), hit = ray.intersectObjects(items, false);
    const equipment = hit.find(h => h.object.userData.type !== "opening") ?? hit[0];
    const room = ray.intersectObjects(picks, false)[0];
    // A door standing behind the clicked floor is not the target.
    const best = equipment && !(room && room.distance < equipment.distance - 0.3) ? equipment : room;
    const floor = room?.object.userData.floor ?? best?.object.userData.floor ?? props.floor;
    return { target: best?.object.userData ?? null, floor, point: room ? { x: room.point.x, y: room.point.z } : ground(floor) };
  }
  let press = null;
  handlers.down = event => {
    const hit = hitTest(event); press = { x: event.clientX, y: event.clientY, hit, moved: false, button: event.button };
    const movable = props.tool === "select" && event.button === 0 && ["fan", "fire", "detector"].includes(hit.target?.type) && hit.target.floor === props.floor;
    controls.enabled = !movable; press.drag = movable; canvas.focus({ preventScroll: true });
  };
  const move = event => {
    if (!press) {
      if (event.target === canvas && event.pointerType === "mouse") { const { target } = hitTest(event); canvas.style.cursor = target && (props.allLevels || target.type !== "room") ? "pointer" : ""; on.hover(target); }
      return;
    }
    if (Math.hypot(event.clientX - press.x, event.clientY - press.y) > 5) press.moved = true;
    if (press.drag && press.moved) { aim(event); const p = ground(press.hit.floor); if (p) { press.at = p; on.drag(press.hit.target, p); } }
  };
  const up = event => {
    if (!press) return; const { hit, moved, button, drag, at } = press; press = null; controls.enabled = true;
    if (drag && at && event.type === "pointerup") on.drop(hit.target, at);
    if (!moved && button === 0 && event.type === "pointerup") on.click(hit);
  };
  const leave = () => on.hover(null);
  const keys = event => {
    const step = { ArrowLeft: [-0.15, 0], ArrowRight: [0.15, 0], ArrowUp: [0, -0.1], ArrowDown: [0, 0.1] }[event.key];
    if (step) { event.preventDefault(); event.stopPropagation(); turn(...step); }
  };
  window.addEventListener("pointermove", move); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
  canvas.addEventListener("pointerleave", leave); canvas.addEventListener("keydown", keys);
  function turn(a, p = 0) {
    touched = true; const s = new T.Spherical().setFromVector3(camera.position.clone().sub(controls.target));
    s.theta += a; s.phi = clamp(s.phi + p, 0.02, controls.maxPolarAngle); camera.position.setFromSpherical(s).add(controls.target); controls.update(); render();
  }
  loop();

  return {
    canvas,
    update(next) {
      const before = props; props = next; controls.mouseButtons.LEFT = next.tool === "pan" ? T.MOUSE.PAN : T.MOUSE.ROTATE; canvas.setAttribute("aria-label", next.label);
      const fixedKey = api.signature(next.scenario) + "|" + (next.allLevels ? "all" : next.floor + "|" + next.planBuilding) + "|" + next.revision;
      const rebuilt = fixedKey !== staticKey;
      if (rebuilt) { staticKey = fixedKey; buildFixed(); }
      else if (before.scenario !== next.scenario) for (const l of levels) l.plan = api.plan(next.scenario, l.floor, next.allLevels ? "" : next.planBuilding);
      const sel = next.selected.type + next.selected.id;
      if (rebuilt || before.scenario !== next.scenario || sel !== dynamicKey) { dynamicKey = sel; buildMoving(); }
      buildLive();
      const jump = rebuilt || next.state.time < lastTime || next.state.time - lastTime > 4; lastTime = next.state.time;
      if (jump) smokeTargets(true);
      if (rebuilt && size.w) { touched = false; fit(...(preset === "iso" ? angles.iso : angles[preset])); }
      render();
    },
    turn, preset(name) { preset = name; touched = false; fit(...angles[name]); },
    zoom(f) { touched = true; camera.position.sub(controls.target).multiplyScalar(f).add(controls.target); controls.update(); render(); },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame); resize.disconnect(); controls.dispose(); clear(fixed); clear(moving); live.clear();
      window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up);
      for (const m of Object.values(floors)) { m.map.dispose(); m.dispose(); } for (const t of [...Object.values(fine), ...contacts]) t.dispose(); puff.dispose(); renderer.dispose(); renderer.forceContextLoss(); canvas.remove(); labels.remove();
    },
  };
}
return { supported, create, wallRuns };
})();
