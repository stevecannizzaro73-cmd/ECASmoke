// ECASMOKE · essai graphique de la vue 3D. Affichage seul, aucun calcul de fumée.
import * as T from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

const LOW = 0.25, CUT = 1.1, EXT = 0.24, INT = 0.12, SHEETS = 20;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const mat = (color, extra) => new T.MeshStandardMaterial({ color, roughness: 0.92, metalness: 0, ...extra });
const M = {
  wall: mat("#eceef0"), cap: new T.MeshBasicMaterial({ color: "#25282d" }),
  ghost: new T.MeshBasicMaterial({ color: "#8fa0b2", transparent: true, opacity: 0.1, depthWrite: false, side: T.DoubleSide }),
  edge: new T.LineBasicMaterial({ color: "#59616b", transparent: true, opacity: 0.55 }),
  stair: mat("#cfd2d6"), pit: mat("#5b6068", { side: T.BackSide }), hole: new T.MeshBasicMaterial({ colorWrite: false }), slab: mat("#c9cdd2"), body: mat("#f6f5f2"), soft: mat("#dcdcd8"), wood: mat("#d8c7ad"), dark: mat("#4a4e55"),
  white: mat("#ffffff"), rug: mat("#e5e3de"), leaf: mat("#7d9a6c"), line: new T.LineBasicMaterial({ color: "#a4a9b0" }),
  glass: new T.MeshStandardMaterial({ color: "#a9cfe6", transparent: true, opacity: 0.45, roughness: 0.15, depthWrite: false }),
  pick: new T.MeshBasicMaterial({ visible: false }),
  steel: mat("#8d949c", { metalness: 0.3, roughness: 0.5 }), fan: mat("#216ba5"), red: mat("#da1b28"), yellow: mat("#f2b705"),
  figure: mat("#2c3a4d"), skin: mat("#c9ab90"), sleeve: mat("#e8b23a", { side: T.DoubleSide }),
  flameOut: new T.MeshBasicMaterial({ color: "#f0641e", transparent: true, opacity: 0.8, depthWrite: false }),
  flameIn: new T.MeshBasicMaterial({ color: "#ffd25e", transparent: true, opacity: 0.95, depthWrite: false }),
  select: new T.LineBasicMaterial({ color: "#da1b28" }),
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

function triangles(outline) {
  return T.ShapeUtils.triangulateShape(outline.map(([x, y]) => new T.Vector2(x, y)), []).flat();
}
function polygon(outline, y, scale = 0.5) {
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(outline.flatMap(([a, b]) => [a, y, b]), 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(outline.flatMap(([a, b]) => [a * scale, b * scale]), 2));
  g.setAttribute("normal", new T.Float32BufferAttribute(outline.flatMap(() => [0, 1, 0]), 3));
  // The renderer flips the normal of back faces, so wind every triangle upwards.
  const index = triangles(outline);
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
  uniform float uSpread,uOpacity,uFloor,uH,uTime,uLine,uK;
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
    if(vKind>1.5){
      float away=abs(vD-uSpread)*uH;
      float line=(1.-smoothstep(.016,.03,away))*uLine;
      tint=mix(tint,vec3(.93,.42,.05),line); a=max(a,line*.95);
    }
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
function stairs(piece, height) {
  const g = new T.Group();
  if (piece.kind === "spiral") {
    const r = piece.width / 2;
    for (let k = 0; k < 13; k++) {
      const a = 2.6 + 4.76 * (k + 0.5) / 13, step = box(r * 0.72, 0.05, 0.42 * r, 0, 0, 0, M.soft);
      step.position.set(piece.x + r + Math.cos(a) * r * 0.62, (k + 1) * height / 13, piece.y + r + Math.sin(a) * r * 0.62);
      step.rotation.y = -a; g.add(step);
    }
    return g;
  }
  const alongX = piece.kind === "flight", run = alongX ? piece.width : piece.depth, n = alongX ? 11 : 9;
  const rise = Math.min(height, n * 0.19);
  for (let k = 0; k < n; k++) {
    const h = (k + 1) * rise / n, at = run * (1 - (k + 0.5) / n);
    g.add(alongX ? box(run / n, h, piece.depth, piece.x + at, h / 2, piece.y + piece.depth / 2, M.soft)
      : box(piece.width, h, run / n, piece.x + piece.width / 2, h / 2, piece.y + at, M.soft));
  }
  return g;
}

// Half-turn stair: first flight to the half landing on the facade, second flight back to the upper floor.
function halfTurn(p, pit) {
  const g = new T.Group(), HALF = 1.5, land = 1.06, w = p.width / 2 - 0.1, steps = 8, run = (p.depth - land) / steps, rise = HALF / (steps + 1);
  const west = p.x + w / 2, east = p.x + p.width - w / 2, north = p.y + land;
  const tread = (x, z, top) => g.add(box(w, 0.06, run + 0.03, x, top - 0.03, z, M.stair), box(w, rise, 0.03, x, top - rise / 2, z + run / 2 * (x === west ? 1 : -1), M.stair));
  const rail = (x, a, b, za, zb) => {
    const A = new T.Vector3(x, a + 0.95, za), B = new T.Vector3(x, b + 0.95, zb), c = new T.Mesh(new T.CylinderGeometry(0.022, 0.022, A.distanceTo(B), 8), M.dark);
    c.position.copy(A).add(B).multiplyScalar(0.5); c.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), B.clone().sub(A).normalize()); g.add(c);
    for (let i = 0; i <= 4; i++) { const k = i / 4; g.add(box(0.02, 0.95, 0.02, x, a + (b - a) * k + 0.475, za + (zb - za) * k, M.dark)); }
  };
  const flights = base => {
    for (let i = 0; i < steps; i++) {
      tread(west, p.y + p.depth - (i + 0.5) * run, base + (i + 1) * rise);
      tread(east, north + (i + 0.5) * run, base + HALF + (i + 1) * rise);
    }
    g.add(box(p.width, 0.14, land, p.x + p.width / 2, base + HALF - 0.07, p.y + land / 2, M.stair));
    rail(west + w / 2 + 0.03, base + rise, base + HALF, p.y + p.depth, north); rail(east - w / 2 - 0.03, base + HALF + rise, base + 2 * HALF, north, p.y + p.depth);
  };
  if (p.up) flights(0);
  if (p.down && pit) flights(-2 * HALF);
  if (p.down && !p.up) { // guard rail of the last floor, open where the flight arrives
    rail(west, 0, 0, p.y + p.depth, p.y + p.depth);
    const bar = box(w, 0.04, 0.04, west, 0.95, p.y + p.depth, M.dark); g.add(bar);
    for (let i = 0; i <= 8; i++) g.add(box(0.02, 0.95, 0.02, west - w / 2 + w * i / 8, 0.475, p.y + p.depth, M.dark));
  }
  return g;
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

// Splits a wall where it stops facing the outside. Shared with the 2D plan.
export function wallRuns(wall, outlines) {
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

export function supported() {
  try { return Boolean(document.createElement("canvas").getContext("webgl2")); } catch { return false; }
}

export function create(host, api, on) {
  const renderer = new T.WebGLRenderer({ antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: false });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const canvas = renderer.domElement;
  canvas.className = "view3d-canvas"; canvas.setAttribute("role", "img"); canvas.tabIndex = 0;
  host.prepend(canvas);
  const labels = document.createElement("div"); labels.className = "view3d-labels"; labels.setAttribute("aria-hidden", "true"); canvas.after(labels);
  const scene = new T.Scene(); scene.background = new T.Color("#f2f4f6");
  const camera = new T.PerspectiveCamera(30, 1, 0.3, 600);
  scene.add(new T.HemisphereLight("#ffffff", "#cfd3d8", 2.1));
  const sun = new T.DirectionalLight("#fff8ee", 2); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; sun.shadow.radius = 4;
  scene.add(sun, sun.target);
  const floors = { tile: floorTexture("tile"), wood: floorTexture("wood"), concrete: floorTexture("concrete") }, puff = puffTexture();
  const fixed = new T.Group(), moving = new T.Group(), live = new T.Group();
  scene.add(fixed, moving, live);

  const handlers = { down: null };
  // Registered before the orbit controls, so that an item can be grabbed without turning the view.
  canvas.addEventListener("pointerdown", event => handlers.down?.(event));
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = false; controls.maxPolarAngle = Math.PI / 2 - 0.03; controls.minDistance = 2; controls.maxDistance = 200;
  controls.touches = { ONE: T.TOUCH.ROTATE, TWO: T.TOUCH.DOLLY_PAN };

  let props, levels = [], rooms = new Map(), walls = [], picks = [], staticKey, dynamicKey, size = { w: 0, h: 0 }, dirty = true, frame = 0;
  let bounds = { x0: 0, x1: 1, y0: 0, y1: 1, z1: 3 }, touched = false, preset = "iso", lastTime = -1, flames = [], blades = [], labelNodes = new Map();
  const render = () => { dirty = true; };
  controls.addEventListener("change", render);
  controls.addEventListener("start", () => { touched = true; });

  function clear(group) {
    group.traverse(o => { o.geometry?.dispose(); if (o.userData.own) o.material.dispose(); });
    group.clear();
  }
  const angles = { iso: [-0.62, 0.86], low: [-0.5, 1.32], top: [0, 0.02] };
  function fit(azimuth, polar) {
    const { x0, x1, y0, y1, z1 } = bounds, target = new T.Vector3((x0 + x1) / 2, z1 * 0.35, (y0 + y1) / 2);
    const dir = new T.Vector3().setFromSphericalCoords(1, polar, azimuth), corners = [];
    for (const x of [x0, x1]) for (const y of [0, z1]) for (const z of [y0, y1]) corners.push(new T.Vector3(x, y, z));
    camera.aspect = size.w / Math.max(1, size.h); camera.updateProjectionMatrix();
    let near = 1, far = 400;
    for (let i = 0; i < 24; i++) {
      const d = (near + far) / 2;
      camera.position.copy(target).addScaledVector(dir, d); camera.lookAt(target); camera.updateMatrixWorld();
      const ok = corners.every(c => { const p = c.clone().project(camera); return p.z < 1 && Math.abs(p.x) < 0.88 && Math.abs(p.y) < 0.84; });
      if (ok) far = d; else near = d;
    }
    camera.position.copy(target).addScaledVector(dir, far);
    controls.target.copy(target); controls.update(); render();
  }
  const azimuth = () => controls.getAzimuthalAngle(), polar = () => controls.getPolarAngle();

  function buildLevel(level) {
    const { plan, y, floor } = level, group = new T.Group(); group.position.y = y; fixed.add(group);
    const outlines = plan.building.rooms.map(api.roomOutline), base = level.base;
    const wall = new Map();
    const bucket = (side, key) => {
      if (!wall.has(side)) wall.set(side, { low: [], mid: [], up: [], capLow: [], capCut: [], capTop: [], edges: [] });
      return wall.get(side)[key];
    };
    const ports = plan.building.openings.filter(p => p.wallId && !api.overhead(p));
    for (const w of plan.building.walls) {
      const { ux, uy, length, runs } = api.ECA.wallRuns(w, outlines);
      const near = plan.building.rooms.filter((r, i) => edgeDistance(outlines[i], (w.start.x + w.end.x) / 2, (w.start.y + w.end.y) / 2) < 0.2);
      const height = w.height ?? Math.max(1, ...(near.length ? near : plan.building.rooms).map(r => api.roomBase(r) - base + r.height));
      const holes = ports.filter(p => p.wallId === w.id).map(p => {
        const at = (p.center.x - w.start.x) * ux + (p.center.y - w.start.y) * uy;
        return { from: at - p.width / 2, to: at + p.width / 2, y0: p.sill, y1: p.sill + p.height };
      });
      runs.forEach((run, i) => {
        const thick = run.side ? EXT : INT;
        const nx = -uy * run.side, ny = ux * run.side;
        const side = run.side ? "e" + Math.round(Math.atan2(ny, nx) / (Math.PI / 4)) : "i";
        const from = i ? run.from : run.from - thick / 2, to = i < runs.length - 1 ? run.to : run.to + thick / 2;
        const cuts = [...new Set([from, to, ...holes.flatMap(h => [h.from, h.to])].filter(s => s >= from && s <= to))].sort((a, b) => a - b);
        const piece = (a, b, y0, y1, key) => {
          if (y1 - y0 < 1e-4 || b - a < 1e-4) return;
          const g = new T.BoxGeometry(b - a, y1 - y0, thick), m = new T.Matrix4().makeRotationY(-Math.atan2(uy, ux));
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
      for (const key of ["low", "mid", "up", "capLow", "capCut", "capTop"]) {
        if (!parts[key].length) continue;
        const merged = mergeGeometries(parts[key]); parts[key].forEach(g => g.dispose());
        const mesh = new T.Mesh(merged, key.startsWith("cap") ? M.cap : M.wall);
        mesh.receiveShadow = !key.startsWith("cap"); mesh.castShadow = key === "low" || key === "mid";
        entry.mesh[key] = mesh; group.add(mesh);
      }
      const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(parts.edges, 3));
      entry.mesh.edges = new T.LineSegments(g, M.edge); group.add(entry.mesh.edges);
      walls.push(entry);
    }
    plan.building.rooms.forEach((room, i) => {
      const outline = outlines[i], lift = api.roomBase(room) - base, name = room.name.toLocaleLowerCase("fr");
      const kind = /cuisine|eau|bain|wc|buander/.test(name) ? "tile" : /chambre|séjour|salon|couloir|hall|entrée|bureau/.test(name) && room.role !== "parking" ? "wood" : "concrete";
      const pieces = api.pieces(props.scenario, room), well = pieces.find(p => p.kind === "halfturn" && p.down);
      // The floor stops at the stairwell.
      const ground = well ? outline.map(([x, z]) => [x, Math.max(z, well.y + well.depth)]) : outline;
      const tile = new T.Mesh(polygon(ground, lift), floors[kind]); tile.receiveShadow = true; group.add(tile);
      const target = new T.Mesh(polygon(outline, lift), M.pick); target.userData = { type: "room", id: room.id, floor }; group.add(target); picks.push(target);
      const slab = new T.Mesh(polygon(ground, -0.16), M.slab); group.add(slab);
      if (well && !props.allLevels) {
        const shell = new T.Mesh(new T.BoxGeometry(well.width + 0.06, 3.1, well.depth + 0.06), M.pit);
        shell.position.set(well.x + well.width / 2, lift - 1.56, well.y + well.depth / 2); shell.receiveShadow = true;
        const index = Array.from(shell.geometry.index.array); shell.geometry.setIndex(index.filter((_, i) => i < 12 || i >= 18)); // no lid
        group.add(shell);
      }
      for (const piece of pieces) {
        if (piece.kind === "stall") {
          const { x, y: z, width: w, depth: d } = piece, pts = [[x, z], [x + w, z], [x + w, z + d], [x, z + d]];
          const g = new T.BufferGeometry().setFromPoints(pts.map(([a, b]) => new T.Vector3(a, lift + 0.01, b)));
          group.add(new T.LineLoop(g, M.line)); continue;
        }
        const item = piece.kind === "halfturn" ? halfTurn(piece, !props.allLevels) : ["stairs", "flight", "spiral"].includes(piece.kind) ? stairs(piece, room.height) : furniture(piece);
        item.position.y += lift; group.add(item);
      }
      const cx = room.x + room.width / 2, cz = room.y + room.depth / 2;
      let anchor = [cx, cz], best = -1, spot = null, near = Infinity;
      for (let a = 0.5; a < 20; a++) for (let b = 0.5; b < 20; b++) {
        const x = room.x + a * room.width / 20, z = room.y + b * room.depth / 20;
        if (!inside(outline, x, z)) continue;
        const d = edgeDistance(outline, x, z), score = Math.min(d, 1.2) - 0.05 * Math.hypot(x - cx, z - cz);
        if (score > best) { best = score; anchor = [x, z]; }
        const clear = pieces.every(p => p.kind === "rug" || p.kind === "stall" || x < p.x - 0.3 || x > p.x + p.width + 0.3 || z < p.y - 0.3 || z > p.y + p.depth + 0.3);
        if (clear && d > 0.45 && Math.hypot(x - cx, z - cz) < near) { near = Math.hypot(x - cx, z - cz); spot = [x, z]; }
      }
      const uniforms = { uSpread: { value: 0.12 }, uOpacity: { value: 0 }, uFloor: { value: 0 }, uH: { value: room.height - 0.02 },
        uBase: { value: lift + 0.01 }, uTime: { value: 0 }, uLine: { value: 0 }, uK: { value: 3.4 } };
      const shrunk = outline.map(([x, z]) => [x + (cx - x) * 0.002, z + (cz - z) * 0.002]);
      const smoke = new T.Mesh(smokeGeometry(shrunk.map(([x, z]) => [x - anchor[0], z - anchor[1]])),
        new T.ShaderMaterial({ uniforms, vertexShader: smokeVertex, fragmentShader: smokeFragment, transparent: true, depthWrite: false, side: T.DoubleSide }));
      smoke.position.set(anchor[0], 0, anchor[1]); smoke.renderOrder = 5; smoke.frustumCulled = false; smoke.visible = false; smoke.userData.own = true;
      group.add(smoke);
      rooms.set(room.id, { room, outline, anchor, spot: spot ?? anchor, lift, y, smoke, uniforms, target: null, level });
    });
    const marks = api.marks(props.scenario, floor);
    for (const { kind, points } of marks ?? []) {
      if (kind === "label") continue;
      const g = new T.BufferGeometry().setFromPoints(points.map(([a, b]) => new T.Vector3(a, 0.012, b)));
      group.add(kind === "green" || kind === "vent" ? new T.LineLoop(g, M.line) : new T.Line(g, M.line));
    }
  }

  function buildFixed() {
    clear(fixed); rooms = new Map(); walls = []; picks = []; labels.replaceChildren(); labelNodes = new Map();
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
    const well = !props.allLevels && list.flatMap(r => api.pieces(props.scenario, r)).find(p => p.kind === "halfturn" && p.down);
    if (well) { // Depth only: what lies under the floor shows through the stairwell and nowhere else.
      const S = span * 15, sheet = new T.Shape([[cx - S, cz - S], [cx + S, cz - S], [cx + S, cz + S], [cx - S, cz + S]].map(([x, z]) => new T.Vector2(x, z)));
      const { x, y: z, width: w, depth: d } = well; sheet.holes.push(new T.Path([[x, z], [x + w, z], [x + w, z + d], [x, z + d]].map(([a, b]) => new T.Vector2(a, b))));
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
    for (const { plan, y, base, floor } of levels) {
      for (const p of plan.building.openings) {
        if (p.route) continue;
        const room = plan.building.rooms.find(r => r.id === p.a) ?? plan.building.rooms.find(r => r.id === p.b);
        const lift = y + (room ? api.roomBase(room) - base : 0), data = { type: "opening", id: p.id, floor };
        const open = api.permanentlyOpen(p) ? 1 : p.fraction, colour = coloured(api.hasColour(p) ? api.colour(p) : "#77777a");
        const at = api.point(p), selected = props.selected.type === "opening" && props.selected.id === p.id;
        if (api.overhead(p)) {
          if (p.kind === "vertical") {
            if (room?.role !== "stair") {
              const g = new T.EdgesGeometry(new T.BoxGeometry(Math.min(p.width, 5), 0.02, p.width));
              const hole = new T.LineSegments(g, M.edge); hole.position.set(at.x, lift + 0.03, at.y); moving.add(hole);
            }
            continue;
          }
          const roof = p.kind === "roof", s = clamp(Math.sqrt(p.width * p.height) || p.width, 0.5, 2), h = roof ? lift + (room?.height ?? 2.5) : lift + p.sill;
          const frame = new T.Group(); frame.position.set(at.x, h, at.y);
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
          for (let x = -w / 2 + 0.06; x < w / 2; x += 0.16) g.add(box(0.05, h, 0.03, x, h / 2, 0, M.wood));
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
          leaf.position.x = w / 2 - 0.05; leaf.rotation.y = open * Math.PI / 2 * (toA ? 1 : -1);
          const a = panel(w - 0.1, colour); a.position.x = -(w - 0.1) / 2; leaf.add(a);
        }
        if (p.smokeStop !== undefined) g.add(box(w - 0.08, h * p.smokeStop, 0.07, 0, h - h * p.smokeStop / 2, 0.1, M.red));
      }
    }
    const lift = (item) => {
      const level = levelOf(api.floorOf(item));
      if (!level) return null;
      const room = level.plan.building.rooms.find(r => r.id === item.roomId) ?? [...rooms.values()].find(r => r.level === level && inside(r.outline, item.position.x, item.position.y))?.room;
      return { level, y: level.y + (room ? api.roomBase(room) - level.base : 0), room };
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
      if (fire.vehicle) { g.add(box(1.75, 0.6, 4.2, 0, 0.5, 0, M.steel), box(1.55, 0.5, 2.1, 0, 1.05, 0.1, M.dark)); top = 0.9; }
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
      flames.push({ fire, flame, light, plume, top, height: at.room?.height ?? 2.5 });
      pickBox({ type: "fire", id: fire.id, floor: at.level.floor }, 0.9, 1.1, 0.9, x, at.y + 0.5, z); ring("fire", fire, x, at.y, z, 0.62);
    }
    for (const item of shown("detectors")) {
      const at = lift(item); if (!at) continue;
      const { x, y: z } = item.position;
      moving.add(box(0.03, 1.1, 0.03, x, at.y + 0.55, z, M.dark), box(0.15, 0.24, 0.08, x, at.y + 1.2, z, M.yellow), box(0.1, 0.08, 0.085, x, at.y + 1.24, z, M.dark));
      pickBox({ type: "detector", id: item.id, floor: at.level.floor }, 0.5, 1.5, 0.5, x, at.y + 0.75, z); ring("detector", item, x, at.y, z, 0.35);
    }
    buildScale();
    renderer.shadowMap.needsUpdate = true;
  }
  const scaleRoom = () => rooms.get(props.selected.type === "room" ? props.selected.id : props.scaleRoomId) ?? rooms.values().next().value;
  // Graduated staff, 0.5 m bands, and a 1.75 m figure in the selected room.
  function buildScale() {
    const entry = scaleRoom(); if (!entry) return;
    const { spot, lift, y, room, outline } = entry, g = new T.Group();
    g.position.set(spot[0], y + lift, spot[1]); moving.add(g);
    if (props.selected.type === "room") {
      const pts = outline.map(([a, b]) => new T.Vector3(a, y + lift + 0.02, b));
      for (const s of [0.965, 0.975]) {
        const c = new T.Vector3(entry.anchor[0], y + lift + 0.02, entry.anchor[1]);
        moving.add(new T.LineLoop(new T.BufferGeometry().setFromPoints(pts.map(p => p.clone().sub(c).multiplyScalar(s).add(c))), M.select));
      }
    }
    for (let h = 0, i = 0; h < room.height - 0.01; h += 0.5, i++) { const e = Math.min(0.5, room.height - h); g.add(box(0.07, e, 0.07, 0.42, h + e / 2, 0, i % 2 ? M.white : M.red)); }
    const part = (r, l, x, py, m, tilt = 0) => { const c = new T.Mesh(new T.CapsuleGeometry(r, l, 6, 14), m); c.position.set(x, py, 0); c.rotation.z = tilt; c.castShadow = true; g.add(c); };
    part(0.085, 0.66, -0.1, 0.43, M.figure); part(0.085, 0.66, 0.1, 0.43, M.figure); part(0.18, 0.36, 0, 1.12, M.figure);
    part(0.06, 0.5, -0.25, 1.08, M.figure, -0.12); part(0.06, 0.5, 0.25, 1.08, M.figure, 0.12);
    const head = new T.Mesh(new T.SphereGeometry(0.105, 18, 14), M.skin); head.position.y = 1.57; g.add(head);
    const helmet = new T.Mesh(new T.SphereGeometry(0.135, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), M.white); helmet.position.y = 1.615; g.add(helmet);
    entry.staff = { x: spot[0] + 0.42, z: spot[1] };
  }

  const shaft = new T.CylinderGeometry(0.035, 0.035, 1, 10).translate(0, 0.5, 0), cone = new T.ConeGeometry(0.11, 0.24, 14);
  function arrow(x, y, z, dir, length, m) {
    const g = new T.Group(), s = new T.Mesh(shaft, m), c = new T.Mesh(cone, m);
    s.scale.y = length; c.position.y = length; g.add(s, c);
    g.position.set(x, y, z); g.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dir); s.renderOrder = c.renderOrder = 7; live.add(g);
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
        const up = plume.rises, top = up ? lift + (room?.height ?? 2.5) + 0.2 : lift + p.sill + p.height * 0.8;
        const list = up && plume.puffs.length === 1 ? Array.from({ length: 6 }, (_, i) => ({ ...plume.puffs[0], radius: plume.puffs[0].radius * (0.7 + i * 0.16), opacity: plume.puffs[0].opacity * (1 - i / 6.5) })) : plume.puffs;
        list.forEach((q, i) => {
          const s = new T.Sprite(new T.SpriteMaterial({ map: puff, color: "#4a4c51", transparent: true, depthWrite: false, opacity: clamp(q.opacity * 1.25, 0, 0.85) }));
          const wob = Math.sin(state.time * 1.7 + i * 1.9) * 0.08; s.userData.own = true; s.renderOrder = 6;
          s.position.set(q.x + wob, top + i * (up ? 0.42 : 0.14 + i * 0.015), q.y + wob); s.scale.setScalar(q.radius * 1.9); live.add(s);
        });
      }
    }
    for (const spin of blades) spin.rotation.z = state.time * 9;
    for (const { fire, flame, light, plume, top, height } of flames) {
      const reading = state.combustion.fires[fire.id], power = reading?.powerKW ?? 0;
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
      const want = [layer.spread, on ? layer.opacity : 0, layer.base, on ? 1 : 0];
      entry.free = entry.room.height * (1 - layer.spread); entry.smoky = on; entry.full = layer.full;
      const keys = ["uSpread", "uOpacity", "uFloor", "uLine"];
      keys.forEach((key, i) => {
        const u = entry.uniforms[key], gap = want[i] - u.value;
        if (snap || Math.abs(gap) < 0.002) u.value = want[i]; else { u.value += gap * 0.2; moved = true; }
      });
      entry.uniforms.uTime.value = props.state.time; entry.smoke.visible = entry.uniforms.uOpacity.value > 0.004;
    }
    return moved;
  }
  const one = v => v.toLocaleString("fr-CH", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  function placeLabels() {
    const placed = [], v = new T.Vector3(), chosen = scaleRoom();
    const overlays = [...host.querySelectorAll(".plan-readouts,.north,.view3d-tools,.view3d-key")].map(n => n.getBoundingClientRect()), hostBox = host.getBoundingClientRect();
    for (const r of overlays) placed.push([r.left - hostBox.left, r.top - hostBox.top, r.right - hostBox.left, r.bottom - hostBox.top]);
    const list = [...rooms.values()].filter(e => !e.room.unlabelled).sort((a, b) => (b === chosen) - (a === chosen) || b.room.width * b.room.depth - a.room.width * a.room.depth);
    const project = (x, y, z) => { v.set(x, y, z).project(camera); return [(v.x + 1) * size.w / 2, (1 - v.y) * size.h / 2, v.z]; };
    for (const entry of list) {
      let node = labelNodes.get(entry.room.id);
      if (!node) { node = document.createElement("div"); node.className = "view3d-label"; node.append(document.createElement("b"), document.createElement("span")); labels.append(node); labelNodes.set(entry.room.id, node); }
      const text = !entry.smoky ? "" : entry.full ? "enfumé" : entry.free < 0.15 ? "fumée au sol" : "libre " + one(entry.free) + " m";
      node.firstChild.textContent = entry.room.name; node.lastChild.textContent = text; node.lastChild.hidden = !text;
      node.dataset.level = !text ? "clear" : entry.free >= 1.75 ? "high" : entry.free >= 1 ? "mid" : "low"; node.dataset.selected = entry === chosen;
      const [x, y, z] = project(entry.anchor[0], entry.y + entry.lift + entry.room.height + 0.1, entry.anchor[1]);
      const w = Math.max(entry.room.name.length * 6.1, text.length * 6.3) + 18, h = text ? 36 : 20;
      const rect = [x - w / 2, y - h, x + w / 2, y];
      const show = z < 1 && rect[0] > 2 && rect[2] < size.w - 2 && rect[1] > 2 && rect[3] < size.h && !placed.some(p => p[0] < rect[2] && p[2] > rect[0] && p[1] < rect[3] && p[3] > rect[1]);
      node.style.display = show ? "" : "none";
      if (show) { placed.push(rect); node.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px) translate(-50%,-100%)`; }
    }
    // Staff graduations.
    for (const h of [1, 2]) {
      const id = "staff" + h; let node = labelNodes.get(id);
      if (!node) { node = document.createElement("div"); node.className = "view3d-tick"; node.textContent = h + " m"; labels.append(node); labelNodes.set(id, node); }
      const s = chosen?.staff, [x, y] = s ? project(s.x, chosen.y + chosen.lift + h, s.z) : [0, 0];
      node.style.display = s && h < chosen.room.height && !placed.some(p => p[0] < x + 36 && p[2] > x && p[1] < y + 8 && p[3] > y - 8) ? "" : "none"; node.style.transform = `translate(${Math.round(x + 7)}px,${Math.round(y)}px) translate(0,-50%)`;
    }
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
    renderer.setSize(size.w, size.h); camera.aspect = size.w / size.h; camera.updateProjectionMatrix();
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
      if (event.target === canvas && event.pointerType === "mouse") { const { target } = hitTest(event); canvas.style.cursor = target && target.type !== "room" ? "pointer" : ""; on.hover(target); }
      return;
    }
    if (Math.hypot(event.clientX - press.x, event.clientY - press.y) > 5) press.moved = true;
    if (press.drag && press.moved) { aim(event); const p = ground(press.hit.floor); if (p) on.drag(press.hit.target, p); }
  };
  const up = event => {
    if (!press) return; const { hit, moved, button } = press; press = null; controls.enabled = true;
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
      const before = props; props = next; canvas.setAttribute("aria-label", next.label);
      const fixedKey = api.signature(next.scenario) + "|" + next.floor + "|" + next.planBuilding + "|" + next.allLevels + "|" + next.revision;
      const rebuilt = fixedKey !== staticKey;
      if (rebuilt) { staticKey = fixedKey; buildFixed(); }
      else if (before.scenario !== next.scenario) for (const l of levels) l.plan = api.plan(next.scenario, l.floor, next.allLevels ? "" : next.planBuilding);
      const sel = next.selected.type + next.selected.id + next.scaleRoomId;
      if (rebuilt || before.scenario !== next.scenario || sel !== dynamicKey) { dynamicKey = sel; buildMoving(); }
      buildLive();
      const jump = rebuilt || next.state.time < lastTime || next.state.time - lastTime > 4; lastTime = next.state.time;
      if (jump) smokeTargets(true);
      if (rebuilt && size.w) { touched = false; fit(...(preset === "iso" ? angles.iso : angles[preset])); }
      render();
    },
    // Animation of the flames and the smoke only.
    tick(time) { if (!props) return; props.state.time = lastTime = time; buildLive(); render(); },
    turn, preset(name) { preset = name; touched = false; fit(...angles[name]); },
    zoom(f) { touched = true; camera.position.sub(controls.target).multiplyScalar(f).add(controls.target); controls.update(); render(); },
    image() { smokeTargets(true); cutaway(); renderer.render(scene, camera); const c = document.createElement("canvas"); c.width = canvas.width; c.height = canvas.height; c.getContext("2d").drawImage(canvas, 0, 0); return c; },
    dispose() {
      cancelAnimationFrame(frame); resize.disconnect(); controls.dispose(); clear(fixed); clear(moving); live.clear();
      window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up);
      for (const m of Object.values(floors)) { m.map.dispose(); m.dispose(); } puff.dispose(); renderer.dispose(); renderer.forceContextLoss(); canvas.remove(); labels.remove();
    },
  };
}
