/* Shattered Crowns v0.73 — first real-3D city view (Three.js, MIT). Procedural, original art. */
export function startCity3D(THREE, host, opts = {}) {
const {Scene,PerspectiveCamera,WebGLRenderer,Color,Fog,Vector3,Vector2,Raycaster,Group,Mesh,BufferGeometry,Float32BufferAttribute,MeshStandardMaterial,MeshBasicMaterial,
 CanvasTexture,RepeatWrapping,SRGBColorSpace,DirectionalLight,HemisphereLight,PlaneGeometry,BoxGeometry,CylinderGeometry,ConeGeometry,IcosahedronGeometry,SphereGeometry,
 InstancedMesh,Matrix4,Quaternion,Euler,Object3D,PCFSoftShadowMap,ACESFilmicToneMapping,Clock,AdditiveBlending,Sprite,SpriteMaterial,MathUtils,DoubleSide} = THREE;

/* ---------- deterministic noise ---------- */
let seed = 1337; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
const hash = (x, y) => { let h = (x * 374761393 + y * 668265263) | 0; h = (h ^ (h >> 13)) * 1274126177 | 0; return ((h ^ (h >> 16)) >>> 0) / 4294967296; };
const smooth = t => t * t * (3 - 2 * t);
function vnoise(x, y) { const xi = Math.floor(x), yi = Math.floor(y), xf = smooth(x - xi), yf = smooth(y - yi);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf; }
const fbm = (x, y, o = 5) => { let s = 0, a = .5, f = 1; for (let i = 0; i < o; i++) { s += a * vnoise(x * f, y * f); a *= .5; f *= 2.03; } return s; };

/* ---------- world ---------- */
const SIZE = 300, HALF = SIZE / 2;
const riverX = z => -26 + Math.sin(z * .035) * 16 + Math.sin(z * .09) * 4; // river runs north-south west of the town
function heightRaw(x, z) {
  let h = (fbm(x * .012 + 4, z * .012 + 9) - .27) * 46;
  const dc = Math.hypot(x - 22, z + 4); h = h * Math.min(1, Math.max(0, (dc - 48) / 40)) + 1.2 * Math.max(0, 1 - dc / 90); // flat building ground
  const dr = Math.abs(x - riverX(z)); const rw = smooth(Math.max(0, Math.min(1, 1.25 - dr / 9))); h = h * (1 - rw) + (-3.2) * rw; // river valley (always below water level)
  const edge = Math.max(0, (z - 70) / 70); h -= edge * edge * 12;                      // sea to the south
  return h;
}
const WATER = -1.1;
const H = (x, z) => heightRaw(x, z);

/* ---------- procedural textures ---------- */
function tex(draw, size = 256, repeat = 1) { const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d'); draw(g, size);
  const t = new CanvasTexture(c); t.wrapS = t.wrapT = RepeatWrapping; t.colorSpace = SRGBColorSpace; t.anisotropy = 8; t.repeat.set(repeat, repeat); return t; }
const speckle = (g, s, n, a) => { for (let i = 0; i < n; i++) { const v = Math.random() * 255 | 0; g.fillStyle = `rgba(${v},${v},${v},${a})`; g.fillRect(Math.random() * s, Math.random() * s, 2, 2); } };
const T = {
  plaster: tex((g, s) => { g.fillStyle = '#e7dcc4'; g.fillRect(0, 0, s, s); speckle(g, s, 2500, .06); g.strokeStyle = 'rgba(120,100,70,.05)'; for (let i = 0; i < 30; i++) { g.beginPath(); g.moveTo(Math.random() * s, Math.random() * s); g.lineTo(Math.random() * s, Math.random() * s); g.stroke(); } }),
  stone: tex((g, s) => { g.fillStyle = '#8d8a80'; g.fillRect(0, 0, s, s); const rows = 8, h = s / rows; for (let r = 0; r < rows; r++) { let x = (r % 2) * 20; while (x < s) { const w = 34 + Math.random() * 36; const v = 110 + Math.random() * 60 | 0; g.fillStyle = `rgb(${v},${v - 3},${v - 12})`; g.fillRect(x + 1.5, r * h + 1.5, w - 3, h - 3); x += w; } } speckle(g, s, 1500, .08); }),
  wood: tex((g, s) => { g.fillStyle = '#6b4a2f'; g.fillRect(0, 0, s, s); for (let i = 0; i < 12; i++) { const v = 70 + Math.random() * 40 | 0; g.fillStyle = `rgb(${v + 30},${v},${v - 28})`; g.fillRect(0, i * s / 12 + 1, s, s / 12 - 2); } g.strokeStyle = 'rgba(30,15,5,.3)'; for (let i = 0; i < 80; i++) { const y = Math.random() * s, x = Math.random() * s; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 40 + Math.random() * 60, y + (Math.random() - .5) * 2); g.stroke(); } }),
  tile: tex((g, s) => { g.fillStyle = '#7a3523'; g.fillRect(0, 0, s, s); const rows = 8, h = s / rows; for (let r = 0; r < rows; r++) for (let x = -(r % 2) * 16; x < s; x += 32) { const v = Math.random() * 40 | 0; g.fillStyle = `rgb(${150 + v},${64 + v / 2},${40 + v / 3})`; g.beginPath(); g.roundRect(x + 1, r * h + 1, 30, h + 4, 5); g.fill(); g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(x + 1, r * h + h - 3, 30, 3); } }),
  slate: tex((g, s) => { g.fillStyle = '#4b5057'; g.fillRect(0, 0, s, s); const rows = 10, h = s / rows; for (let r = 0; r < rows; r++) for (let x = -(r % 2) * 14; x < s; x += 28) { const v = Math.random() * 30 | 0; g.fillStyle = `rgb(${72 + v},${78 + v},${86 + v})`; g.fillRect(x + 1, r * h + 1, 26, h - 1); } }),
  thatch: tex((g, s) => { g.fillStyle = '#a8864a'; g.fillRect(0, 0, s, s); for (let i = 0; i < 900; i++) { const v = Math.random() * 60 | 0; g.strokeStyle = `rgba(${140 + v},${110 + v / 1.5},${50 + v / 3},.55)`; g.beginPath(); const x = Math.random() * s, y = Math.random() * s; g.moveTo(x, y); g.lineTo(x + (Math.random() - .5) * 6, y + 14 + Math.random() * 14); g.stroke(); } }),
  grass: tex((g, s) => { g.fillStyle = '#7f9a52'; g.fillRect(0, 0, s, s); for (let i = 0; i < 5000; i++) { const v = Math.random() * 60 | 0; g.fillStyle = `rgba(${70 + v},${110 + v},${40 + v / 2},.35)`; g.fillRect(Math.random() * s, Math.random() * s, 2, 4); } }, 256, 70),
  road: tex((g, s) => { g.fillStyle = '#a58f6a'; g.fillRect(0, 0, s, s); speckle(g, s, 4000, .16); for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(70,55,35,.18)'; g.beginPath(); g.ellipse(Math.random() * s, Math.random() * s, 8 + Math.random() * 14, 3, 0, 0, 6.3); g.fill(); } }, 256, 1),
  cloth: n => tex((g, s) => { const cols = ['#b23a2f', '#e8dfc5', '#2f5f8f', '#e8dfc5']; for (let i = 0; i < 8; i++) { g.fillStyle = cols[(i + n) % 2 ? 1 : 0]; g.fillRect(i * s / 8, 0, s / 8, s); } }, 128),
  field: tex((g, s) => { g.fillStyle = '#b9a45a'; g.fillRect(0, 0, s, s); for (let i = 0; i < 32; i++) { g.fillStyle = i % 2 ? 'rgba(90,120,40,.45)' : 'rgba(150,130,60,.3)'; g.fillRect(0, i * s / 32, s, s / 64 * 1.2); } }, 128),
};
const M = (map, o = {}) => new MeshStandardMaterial({ map, roughness: .9, metalness: 0, bumpMap: map, bumpScale: 1.2, side: DoubleSide, ...o });
const MAT = {
  plaster: M(T.plaster), stone: M(T.stone), wood: M(T.wood), tile: M(T.tile), slate: M(T.slate), thatch: M(T.thatch),
  dark: new MeshStandardMaterial({ color: 0x3a2a1e, roughness: .95 }), glass: new MeshStandardMaterial({ color: 0x2a3a4a, roughness: .2, metalness: .3, emissive: 0x111a22 }),
  gold: new MeshStandardMaterial({ color: 0xd8b24a, roughness: .35, metalness: .7 }), field: M(T.field), cloth1: M(T.cloth(0), { side: DoubleSide }),
  red: new MeshStandardMaterial({ color: 0xa8332a, roughness: .8, side: DoubleSide }), blue: new MeshStandardMaterial({ color: 0x2f5f8f, roughness: .8, side: DoubleSide }),
  white: new MeshStandardMaterial({ color: 0xece3cf, roughness: .85 }), foliage: new MeshStandardMaterial({ vertexColors: true, roughness: .95, flatShading: true }),
  fire: new MeshBasicMaterial({ color: 0xffa347 }),
};

/* ---------- geometry merging helper ---------- */
class Parts { constructor() { this.m = new Map(); }
  add(mat, geo, x = 0, y = 0, z = 0, ry = 0, sx = 1, sy = 1, sz = 1, rx = 0, rz = 0) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone(); const mt = new Matrix4().compose(new Vector3(x, y, z), new Quaternion().setFromEuler(new Euler(rx, ry, rz)), new Vector3(sx, sy, sz));
    g.applyMatrix4(mt); if (!this.m.has(mat)) this.m.set(mat, []); this.m.get(mat).push(g); return this; }
  build(shadow = true) { const grp = new Group(); for (const [mat, gs] of this.m) { let n = 0; for (const g of gs) n += g.attributes.position.count; const P = new Float32Array(n * 3), N = new Float32Array(n * 3), U = new Float32Array(n * 2), C = gs[0].attributes.color ? new Float32Array(n * 3) : null; let o = 0;
      for (const g of gs) { const c = g.attributes.position.count; P.set(g.attributes.position.array, o * 3); N.set(g.attributes.normal.array, o * 3); if (g.attributes.uv) U.set(g.attributes.uv.array, o * 2); if (C && g.attributes.color) C.set(g.attributes.color.array, o * 3); o += c; g.dispose(); }
      const bg = new BufferGeometry(); bg.setAttribute('position', new Float32BufferAttribute(P, 3)); bg.setAttribute('normal', new Float32BufferAttribute(N, 3)); bg.setAttribute('uv', new Float32BufferAttribute(U, 2)); if (C) bg.setAttribute('color', new Float32BufferAttribute(C, 3));
      const mesh = new Mesh(bg, mat); mesh.castShadow = shadow; mesh.receiveShadow = true; grp.add(mesh); } return grp; } }
/* box with world-scaled UVs so textures keep a constant texel size */
function boxG(w, h, d, tile = 3) { const g = new BoxGeometry(w, h, d); const uv = g.attributes.uv, dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let i = 0; i < 4; i++) { const k = f * 4 + i; uv.setXY(k, uv.getX(k) * dims[f][0] / tile, uv.getY(k) * dims[f][1] / tile); } return g; }
/* gabled roof: ridge along X; width w (x), depth d (z), rise r, overhang o */
function roofG(w, d, r, o = .35, tile = 3) { const hw = w / 2 + o, hd = d / 2 + o; const L = Math.hypot(hd, r);
  const p = [-hw, 0, -hd, hw, 0, -hd, hw, r, 0, -hw, r, 0,  -hw, 0, hd, hw, 0, hd], pos = [], uvs = [];
  const tri = (a, b, c, ua, ub, uc) => { for (const i of [a, b, c]) pos.push(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]); uvs.push(...ua, ...ub, ...uc); };
  // back slope + front slope (quads), double-sided via material
  const q = (a, b, c, d) => { tri(a, b, c, [0, 0], [w / tile, 0], [w / tile, L / tile]); tri(a, c, d, [0, 0], [w / tile, L / tile], [0, L / tile]); };
  q(0, 1, 2, 3); q(5, 4, 3, 2);
  const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new Float32BufferAttribute(uvs, 2)); g.computeVertexNormals();
  // gable ends (triangles) as separate cheap geometry using plaster handled by caller
  return g; }
function gableG(w, d, r, tile = 3) { const hw = w / 2, hd = d / 2, pos = [-hw, 0, -hd, -hw, 0, hd, -hw, r, 0,  hw, 0, hd, hw, 0, -hd, hw, r, 0]; const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new Float32BufferAttribute([0, 0, d / tile, 0, d / 2 / tile, r / tile, 0, 0, d / tile, 0, d / 2 / tile, r / tile], 2)); g.computeVertexNormals(); return g; }
const cyl = (rt, rb, h, s = 12) => new CylinderGeometry(rt, rb, h, s);


/* ---------- minimal GLB loader (single static mesh, base colour + optional normal map) ---------- */
const GLB = {};
function parseGLB(buf) {
  const dv = new DataView(buf); let o = 12, json = null, bin = null;
  while (o < buf.byteLength) { const l = dv.getUint32(o, true), t = dv.getUint32(o + 4, true); const chunk = buf.slice(o + 8, o + 8 + l); if (t === 0x4E4F534A) json = JSON.parse(new TextDecoder().decode(chunk)); else if (t === 0x004E4942) bin = chunk; o += 8 + l; }
  const acc = i => { const a = json.accessors[i], v = json.bufferViews[a.bufferView], n = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 }[a.type]; const C = { 5126: Float32Array, 5123: Uint16Array, 5125: Uint32Array, 5121: Uint8Array }[a.componentType];
    return new C(bin, (v.byteOffset || 0) + (a.byteOffset || 0), a.count * n); };
  const prim = json.meshes[0].primitives[0], g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(acc(prim.attributes.POSITION), 3)); if (prim.attributes.NORMAL) g.setAttribute('normal', new Float32BufferAttribute(acc(prim.attributes.NORMAL), 3)); g.setAttribute('uv', new Float32BufferAttribute(acc(prim.attributes.TEXCOORD_0), 2));
  g.setIndex(new THREE.BufferAttribute(acc(prim.indices), 1)); if (!prim.attributes.NORMAL) g.computeVertexNormals();
  const m = json.materials[0], tl = new THREE.TextureLoader(); const texOf = (ti, srgb) => { const im = json.images[json.textures[ti].source], v = json.bufferViews[im.bufferView]; const url = URL.createObjectURL(new Blob([new Uint8Array(bin, v.byteOffset || 0, v.byteLength)], { type: im.mimeType })); const t = tl.load(url); t.flipY = false; t.wrapS = t.wrapT = RepeatWrapping; t.anisotropy = 8; if (srgb) t.colorSpace = SRGBColorSpace; return t; };
  const mat = new MeshStandardMaterial({ roughness: .85, metalness: 0, side: DoubleSide }); const pbr = m.pbrMetallicRoughness || {};
  if (pbr.baseColorTexture) mat.map = texOf(pbr.baseColorTexture.index, true); if (m.normalTexture) { mat.normalMap = texOf(m.normalTexture.index, false); mat.normalScale.set(.8, .8); }
  return { geometry: g, material: mat };
}
function registerGLB(name, buf, width) { const { geometry, material } = parseGLB(buf); geometry.computeBoundingBox(); const b = geometry.boundingBox, w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z), sc = width / w;
  geometry.translate(-(b.max.x + b.min.x) / 2, -b.min.y, -(b.max.z + b.min.z) / 2); geometry.scale(sc, sc, sc); GLB[name] = new Mesh(geometry, material); GLB[name].castShadow = true; GLB[name].receiveShadow = true; GLB[name].userData.r = width * .62; }
for (const [name, v] of Object.entries(opts.glb || {})) { try { registerGLB(name, v.buf, v.width); } catch (e) { console.error('GLB', name, e); } }

/* ---------- buildings ---------- */
const RoofMat = new Map();
const BUILD = {};
function houseParts(P, w, d, hgt, opt = {}) {
  const {roof = MAT.tile, base = MAT.stone, wall = MAT.plaster, beams = true, chimney = true, floors = 1} = opt;
  const bh = .9; P.add(base, boxG(w + .15, bh, d + .15), 0, bh / 2, 0);
  P.add(wall, boxG(w, hgt, d), 0, bh + hgt / 2, 0);
  if (beams) { for (let i = -1; i <= 1; i++) { P.add(MAT.dark, boxG(.18, hgt, d + .08), i * w / 2.2, bh + hgt / 2, 0); } P.add(MAT.dark, boxG(w + .08, .16, d + .08), 0, bh + hgt, 0); if (floors > 1) P.add(MAT.dark, boxG(w + .08, .16, d + .08), 0, bh + hgt / 2, 0);
    for (let i = -1; i <= 1; i += 2) P.add(MAT.dark, boxG(.14, hgt, .12), i * w / 2, bh + hgt / 2, d / 2 + .04); }
  const r = Math.min(w, d) * .55 + .6; P.add(roof, roofG(w, d, r), 0, bh + hgt, 0); P.add(wall, gableG(w, d, r), 0, bh + hgt, 0);
  P.add(MAT.dark, boxG(w + .9, .16, .16), 0, bh + hgt + r + .02, 0);
  P.add(MAT.dark, boxG(.9, 1.5, .1), w > 4.2 ? 0 : -w * .22, bh + .75, d / 2 + .06);            // door
  for (const wx of (w > 4.2 ? [-w * .3, w * .3] : [w * .26])) { P.add(MAT.glass, boxG(.7, .8, .08), wx, bh + hgt * .62, d / 2 + .05); P.add(MAT.dark, boxG(.9, .12, .12), wx, bh + hgt * .62 - .45, d / 2 + .08); }
  if (chimney) { P.add(MAT.stone, boxG(.7, r + 1.1, .7), w * .28, bh + hgt + (r + 1.1) / 2 - .2, -d * .2); }
  return { chimney: chimney ? new Vector3(w * .28, bh + hgt + r + .9, -d * .2) : null, top: bh + hgt + r };
}
BUILD.house = P => { const w = 3.4 + rnd() * 1.4, d = 3.2 + rnd() * .8; const roofs = [MAT.tile, MAT.tile, MAT.thatch, MAT.slate]; const o = houseParts(P, w, d, 2.1 + rnd() * .5, { roof: roofs[(rnd() * 4) | 0], floors: rnd() > .5 ? 2 : 1 }); return { smoke: o.chimney, name: 'House', r: 3.4 }; };
BUILD.house_b = P => { if (!GLB.house_b) return BUILD.house(P); return { name: 'Stone cottage (Meshy 3D)', r: GLB.house_b.userData.r, glb: 'house_b' }; };
BUILD.house_a = P => { if (!GLB.house_a) return BUILD.house(P); return { name: 'House (Meshy 3D)', r: GLB.house_a.userData.r, glb: 'house_a' }; };
BUILD.cottage = P => { const o = houseParts(P, 3, 2.8, 1.8, { roof: MAT.thatch, beams: false, wall: MAT.stone, base: MAT.stone }); return { smoke: o.chimney, name: 'Cottage', r: 3 }; };
BUILD.longhouse = P => { const o = houseParts(P, 7.4, 3.6, 2.4, { roof: MAT.tile, floors: 2 }); return { smoke: o.chimney, name: 'Longhouse', r: 5 }; };
BUILD.bakery = P => { const o = houseParts(P, 4.4, 3.6, 2.3, { roof: MAT.tile }); P.add(MAT.stone, cyl(.9, 1.1, 1.4, 10), -2.5, .7, -.8); P.add(MAT.dark, cyl(.45, .6, 2, 8), -2.5, 2.3, -.8); P.add(MAT.red, boxG(2.2, .12, 1.2), 1.4, 2.0, 2.1, 0, 1, 1, 1, .5); return { smoke: new Vector3(-2.5, 3.5, -.8), name: 'Bakery', r: 4 }; };
BUILD.granary = P => { P.add(MAT.stone, boxG(6.5, .8, 5), 0, .4, 0); P.add(MAT.wood, boxG(6, 3, 4.5), 0, 2.3, 0); const r = 2.4; P.add(MAT.slate, roofG(6, 4.5, r, .5), 0, 3.8, 0); P.add(MAT.wood, gableG(6, 4.5, r), 0, 3.8, 0); P.add(MAT.dark, boxG(1.8, 2.2, .1), 0, 1.9, 2.3); P.add(MAT.dark, boxG(2.2, .2, .2), 0, 3.1, 2.4); return { name: 'Granary', r: 5 }; };
BUILD.workshop = P => { houseParts(P, 5.4, 4, 2.3, { roof: MAT.slate, wall: MAT.wood, beams: false, chimney: false }); P.add(MAT.wood, boxG(.25, 3, .25), 3.6, 1.5, 2); P.add(MAT.wood, boxG(.25, 3, .25), 3.6, 1.5, -2); P.add(MAT.wood, boxG(.2, .2, 4.2), 3.6, 3, 0); P.add(MAT.wood, boxG(1.8, .8, 3), 4.6, .6, 0); for (let i = 0; i < 4; i++) P.add(MAT.wood, cyl(.3, .3, 3, 8), -3.4, .3 + i * .55, -1.3 + (i % 2) * 1.3, 0, 1, 1, 1, 0, Math.PI / 2); return { smoke: null, name: 'Workshop', r: 5 }; };
BUILD.lumberyard = P => { houseParts(P, 4.8, 3.6, 2, { roof: MAT.thatch, wall: MAT.wood, beams: false, chimney: false }); for (let r = 0; r < 3; r++) for (let i = 0; i < 4 - r; i++) P.add(MAT.wood, cyl(.38, .38, 3.2, 8), 3.8 + r * .4, .4 + r * .65, -2.2 + i * .78 + r * .4, 0, 1, 1, 1, Math.PI / 2, 0); P.add(MAT.stone, cyl(1.1, 1.1, .25, 12), -3, .2, 1.8); P.add(MAT.wood, boxG(.18, 1.6, .18), -3.8, 1, 1.8); return { name: 'Lumber yard', r: 5.5 }; };
BUILD.well = P => { P.add(MAT.stone, cyl(1, 1.15, 1, 14), 0, .5, 0); P.add(MAT.dark, cyl(.78, .78, .1, 14), 0, 1.02, 0); P.add(MAT.wood, boxG(.18, 2.3, .18), -.95, 1.9, 0); P.add(MAT.wood, boxG(.18, 2.3, .18), .95, 1.9, 0); P.add(MAT.tile, roofG(2.6, 1.4, .9, .15), 0, 3, 0, Math.PI / 2); P.add(MAT.wood, boxG(.12, .12, 2), 0, 2.2, 0, Math.PI / 2); return { name: 'Well', r: 1.6 }; };
BUILD.market = P => { P.add(MAT.stone, boxG(11, .25, 9), 0, .12, 0); const cols = [MAT.red, MAT.blue, MAT.white, MAT.red];
  [[-3.6, -2.4], [0, -2.4], [3.6, -2.4], [-3.6, 2.4], [3.6, 2.4]].forEach(([x, z], i) => { P.add(MAT.wood, boxG(.14, 2.3, .14), x - 1.2, 1.4, z - 1); P.add(MAT.wood, boxG(.14, 2.3, .14), x + 1.2, 1.4, z - 1); P.add(MAT.wood, boxG(.14, 1.6, .14), x - 1.2, 1.05, z + 1); P.add(MAT.wood, boxG(.14, 1.6, .14), x + 1.2, 1.05, z + 1);
    P.add(cols[i % 4], boxG(2.8, .06, 2.4), x, 2.2, z, 0, 1, 1, 1, .22); P.add(MAT.wood, boxG(2.4, .7, .9), x, .75, z + .1); P.add(MAT.gold, SphereGeometryLow(.28), x - .6, 1.3, z + .1); P.add(MAT.red, SphereGeometryLow(.25), x + .1, 1.28, z + .1); P.add(MAT.plaster, boxG(.5, .3, .4), x + .7, 1.2, z + .05); });
  P.add(MAT.stone, cyl(.9, 1.1, .9, 14), 0, .7, 2.2); P.add(MAT.blue, cyl(.6, .6, .05, 14), 0, 1.2, 2.2); return { name: 'Market', r: 6.5 }; };
function SphereGeometryLow(r) { return new SphereGeometry(r, 8, 6); }
BUILD.farm = P => { P.add(MAT.field, boxG(11, .12, 9, 4), 0, .06, 0); houseParts(P, 4, 3.4, 2, { roof: MAT.thatch, beams: true, chimney: true }); /* moved to side */ return { name: 'Farm', r: 7, shift: [-5.5, 4.2], field: true }; };
BUILD.windmill = P => { P.add(MAT.stone, cyl(1.9, 2.6, 1.6, 14), 0, .8, 0); P.add(MAT.plaster, cyl(1.5, 2.2, 5.5, 14), 0, 4.3, 0); P.add(MAT.thatch, ConeGeometryLow(2.1, 2.2), 0, 8.1, 0); P.add(MAT.dark, boxG(1, 1.7, .1), 0, 2.4, 2.3); return { name: 'Windmill', r: 3.4, sails: new Vector3(0, 6.4, 2.2) }; };
function ConeGeometryLow(r, h) { return new ConeGeometry(r, h, 14); }
BUILD.tower = P => { P.add(MAT.stone, cyl(2.2, 2.6, 8, 14), 0, 4, 0); P.add(MAT.stone, cyl(2.7, 2.7, .6, 14), 0, 8.3, 0); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; P.add(MAT.stone, boxG(.8, .9, .8), Math.cos(a) * 2.4, 9.05, Math.sin(a) * 2.4, -a); }
  P.add(MAT.slate, ConeGeometryLow(2.4, 3.2), 0, 11, 0); P.add(MAT.dark, boxG(.5, 1.1, .1), 0, 5, 2.6); P.add(MAT.wood, boxG(.06, 2.5, .06), 0, 13.5, 0); P.add(MAT.red, boxG(1.4, .9, .04), .8, 14.2, 0); return { name: 'Watch tower', r: 3, flag: new Vector3(.8, 14.2, 0) }; };
BUILD.chapel = P => { P.add(MAT.stone, boxG(5, 4.2, 9), 0, 2.1, 0); const r = 2.6; P.add(MAT.slate, roofG(9, 5, r, .4), 0, 4.2, 0, Math.PI / 2); P.add(MAT.stone, gableG(5, 9, r).rotateY(0), 0, 4.2, 0, Math.PI / 2);
  P.add(MAT.stone, boxG(2.4, 8.5, 2.4), 0, 4.25, -4.8); P.add(MAT.slate, ConeGeometryLow(1.9, 4), 0, 10.6, -4.8); P.add(MAT.gold, boxG(.12, 1, .12), 0, 13.1, -4.8); P.add(MAT.gold, boxG(.6, .12, .12), 0, 13.1, -4.8);
  for (let i = -1; i <= 1; i += 2) for (let k = -1; k <= 1; k++) P.add(MAT.glass, boxG(.08, 1.7, .6), i * 2.52, 2.5, k * 2.4); P.add(MAT.dark, boxG(1.2, 2, .1), 0, 1.05, 4.55); return { name: 'Chapel', r: 6 }; };
BUILD.keep = P => { P.add(MAT.stone, boxG(12, 5, 9), 0, 2.5, 0); P.add(MAT.stone, boxG(12.6, .5, 9.6), 0, 5.2, 0); for (let i = -5; i <= 5; i += 1.6) { P.add(MAT.stone, boxG(.9, .8, .9), i, 5.8, 4.5); P.add(MAT.stone, boxG(.9, .8, .9), i, 5.8, -4.5); } P.add(MAT.stone, boxG(5, 3, 4), 0, 7, 0); P.add(MAT.slate, roofG(5, 4, 1.8, .3), 0, 8.5, 0);
  for (const [x, z] of [[-6, -4.5], [6, -4.5], [-6, 4.5], [6, 4.5]]) { P.add(MAT.stone, cyl(1.9, 2.2, 8.5, 14), x, 4.25, z); P.add(MAT.slate, ConeGeometryLow(2.2, 3.4), x, 10.1, z); P.add(MAT.dark, boxG(.4, 1.1, .1), x, 5.5, z + 2.1); }
  P.add(MAT.dark, boxG(2.4, 3.2, .2), 0, 1.7, 4.55); P.add(MAT.stone, cyl(1.2, 1.2, .4, 14), 0, 3.4, 4.55, 0, 1, 1, 1, Math.PI / 2); P.add(MAT.wood, boxG(.06, 3, .06), 0, 11, 0); P.add(MAT.red, boxG(2, 1.2, .04), 1, 11.9, 0); return { name: 'Keep (town hall)', r: 8, flag: new Vector3(1, 11.9, 0) }; };
BUILD.garden = P => { P.add(MAT.field, boxG(5, .12, 5, 3), 0, .06, 0); for (let i = -1; i <= 1; i++) for (let k = -1; k <= 1; k++) if ((i + k) % 2 === 0) P.add(MAT.foliage, bushG(), i * 1.4, .35, k * 1.4); return { name: 'Garden', r: 3 }; };
BUILD.plaza = P => { P.add(MAT.stone, cyl(5, 5.3, .3, 24), 0, .15, 0); P.add(MAT.stone, cyl(1.6, 1.8, .9, 18), 0, .75, 0); P.add(MAT.dark, cyl(1.25, 1.25, .05, 18), 0, 1.2, 0); P.add(MAT.stone, cyl(.3, .4, 2.4, 10), 0, 1.8, 0); P.add(MAT.stone, cyl(.9, .5, .3, 12), 0, 3, 0); return { name: 'Plaza fountain', r: 5.3, fountain: new Vector3(0, 3.3, 0) }; };
function bushG() { const g = new IcosahedronGeometry(.7, 0); const c = []; for (let i = 0; i < g.attributes.position.count; i++) c.push(.2 + rnd() * .1, .42 + rnd() * .15, .16); g.setAttribute('color', new Float32BufferAttribute(c, 3)); return g; }
BUILD.wallseg = P => { P.add(MAT.stone, boxG(8, 4, 1.6), 0, 2, 0); P.add(MAT.stone, boxG(8.2, .4, 2), 0, 4.2, 0); for (let i = -3.4; i <= 3.5; i += 1.7) P.add(MAT.stone, boxG(.9, .7, 1.8), i, 4.75, 0); return { name: 'Wall', r: 4 }; };
BUILD.dock = P => { P.add(MAT.wood, boxG(3, .3, 12), 0, .5, 0); for (let i = -5; i <= 5; i += 2.5) { P.add(MAT.wood, cyl(.2, .2, 2.5, 6), -1.4, -.3, i); P.add(MAT.wood, cyl(.2, .2, 2.5, 6), 1.4, -.3, i); }
  P.add(MAT.wood, boxG(2.6, .5, 6), 4.8, .1, 3, .2); P.add(MAT.wood, boxG(.12, 5, .12), 4.8, 3, 3); P.add(MAT.white, boxG(.04, 3, 2.4), 4.8, 3.2, 3.9, 0, 1, 1, 1, 0, 0); return { name: 'Harbour dock', r: 5 }; };
BUILD.camp = P => { for (const [x, z, c] of [[-2, 0, MAT.plaster], [2, 1, MAT.red]]) { P.add(c, roofG(3, 3, 2, .1), x, .01, z); P.add(MAT.dark, gableG(3, 3, 2), x, .01, z); } P.add(MAT.stone, cyl(.6, .7, .3, 8), 0, .15, -2); return { name: 'Camp', r: 4 }; };

/* ---------- scene ---------- */
const scene = new Scene(); scene.background = new Color(0xbcd4e6); scene.fog = new Fog(0xc8d9e4, 180, 420);
const renderer = new WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFSoftShadowMap; renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05; renderer.outputColorSpace = SRGBColorSpace;
host.appendChild(renderer.domElement); renderer.domElement.style.cssText = 'display:block;width:100%;height:100%;touch-action:none';
const camera = new PerspectiveCamera(42, 1, .5, 900);
const sun = new DirectionalLight(0xfff0d6, 3.1); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -.0004; sun.shadow.normalBias = .04; const sc = sun.shadow.camera; sc.left = -95; sc.right = 95; sc.top = 95; sc.bottom = -95; sc.near = 10; sc.far = 400;
scene.add(sun, sun.target); const hemi = new HemisphereLight(0xcfe6ff, 0x6b7a4a, 1.05); scene.add(hemi);

/* terrain */
(function terrain() { const seg = 220, g = new PlaneGeometry(SIZE, SIZE, seg, seg); g.rotateX(-Math.PI / 2); const pos = g.attributes.position, col = new Float32Array(pos.count * 3), uv = g.attributes.uv;
  for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), z = pos.getZ(i), h = H(x, z); pos.setY(i, h); }
  g.computeVertexNormals(); const nrm = g.attributes.normal;
  for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), z = pos.getZ(i), h = pos.getY(i), slope = 1 - nrm.getY(i); const n = fbm(x * .08, z * .08, 3);
    let c = [.42 + n * .14, .6 + n * .16, .26 + n * .05]; if (h > 9) { const t = Math.min(1, (h - 9) / 10); c = c.map((v, k) => v * (1 - t) + [.5, .47, .42][k] * t); }
    if (slope > .22) { const t = Math.min(1, (slope - .22) * 4); c = c.map((v, k) => v * (1 - t) + [.48, .44, .4][k] * t); }
    if (h < WATER + 1.2) { const t = Math.min(1, (WATER + 1.2 - h) / 1.4); c = c.map((v, k) => v * (1 - t) + [.78, .7, .5][k] * t); }
    const dc = Math.hypot(x - 22, z + 4); if (dc < 46) { const t = Math.max(0, 1 - dc / 46) * .35; c = c.map((v, k) => v * (1 - t) + [.7, .62, .4][k] * t); }
    col[i * 3] = c[0]; col[i * 3 + 1] = c[1]; col[i * 3 + 2] = c[2]; uv.setXY(i, uv.getX(i), uv.getY(i)); }
  g.setAttribute('color', new Float32BufferAttribute(col, 3)); const m = new MeshStandardMaterial({ map: T.grass, vertexColors: true, roughness: 1 }); const mesh = new Mesh(g, m); mesh.receiveShadow = true; scene.add(mesh); })();
/* water */
const waterMat = new MeshStandardMaterial({ color: 0x2f7f98, roughness: .12, metalness: .1, transparent: true, opacity: .86 });
const waterGeo = new PlaneGeometry(SIZE * 1.6, SIZE * 1.6, 90, 90); waterGeo.rotateX(-Math.PI / 2); const water = new Mesh(waterGeo, waterMat); water.position.y = WATER; water.receiveShadow = true; scene.add(water);
const waterBase = Float32Array.from(waterGeo.attributes.position.array);
/* sky dome */
const sky = new Mesh(new SphereGeometry(600, 24, 12), new MeshBasicMaterial({ side: THREE.BackSide, vertexColors: true, fog: false })); (function () { const p = sky.geometry.attributes.position, c = []; for (let i = 0; i < p.count; i++) { const t = Math.max(0, p.getY(i) / 600); c.push(.78 - t * .32, .86 - t * .26, .93 - t * .1); } sky.geometry.setAttribute('color', new Float32BufferAttribute(c, 3)); })(); scene.add(sky);

/* ---------- roads (draped ribbons) ---------- */
const road = (pts, w = 2.4) => { const pos = [], uv = [], idx = []; let acc = 0; const n = pts.length; for (let i = 0; i < n; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)]; let dx = b[0] - a[0], dz = b[1] - a[1]; const L = Math.hypot(dx, dz) || 1; dx /= L; dz /= L; const px = -dz * w / 2, pz = dx * w / 2; const [x, z] = pts[i]; if (i) acc += Math.hypot(x - pts[i - 1][0], z - pts[i - 1][1]);
    pos.push(x + px, H(x + px, z + pz) + .09, z + pz, x - px, H(x - px, z - pz) + .09, z - pz); uv.push(0, acc / 5, 1, acc / 5); if (i) { const k = i * 2; idx.push(k - 2, k - 1, k, k - 1, k + 1, k); } }
  const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const m = new Mesh(g, roadMat); m.receiveShadow = true; scene.add(m); };
const roadMat = new MeshStandardMaterial({ map: T.road, roughness: 1, side: DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
const CX = 22, CZ = -4; const spokes = [];
for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2 + .3; const pts = []; for (let r = 0; r <= 62; r += 3) pts.push([CX + Math.cos(a + Math.sin(r * .05 + k) * .08) * r, CZ + Math.sin(a + Math.sin(r * .05 + k) * .08) * r]); spokes.push(pts); road(pts, 2.6); }
{ const ring = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2; ring.push([CX + Math.cos(a) * 24, CZ + Math.sin(a) * 24]); } road(ring, 2.2); }
road([[-26, -120], [-20, -60], [-14, 0], [-6, 10], [CX - 40, CZ + 8]], 2.4);

/* ---------- placement ---------- */
const objects = []; const colliders = []; const buildingsGroup = new Group(); scene.add(buildingsGroup);
const animated = { smokes: [], sails: [], flags: [], fountains: [] };
function place(type, x, z, ry = 0) { const P = new Parts(); const info = BUILD[type](P); const grp = P.build(); if (info.glb) grp.add(GLB[info.glb].clone()); if (info.shift) { grp.children.forEach(m => { m.position.x += 0; }); }
  const root = new Group(); root.add(grp); const y = H(x, z); root.position.set(x, y, z); root.rotation.y = ry; // sink foundation a little on slopes
  let minY = y; for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) minY = Math.min(minY, H(x + dx * info.r * .7, z + dz * info.r * .7)); grp.position.y = -(y - minY) - .05;
  root.userData = { type, name: info.name, r: info.r }; buildingsGroup.add(root); colliders.push({ x, z, r: info.r }); objects.push(root);
  if (info.smoke) animated.smokes.push({ root, p: info.smoke.clone(), t: rnd() * 5 });
  if (info.sails) { const s = new Group(); for (let i = 0; i < 4; i++) { const arm = new Mesh(new BoxGeometry(.25, 4.6, .08), MAT.wood); arm.position.y = 2.3; arm.castShadow = true; const cloth = new Mesh(new BoxGeometry(1.1, 3.4, .04), MAT.white); cloth.position.set(.65, 2.6, 0); cloth.castShadow = true; const a = new Group(); a.add(arm, cloth); a.rotation.z = i * Math.PI / 2; s.add(a); } s.position.copy(info.sails); root.add(s); animated.sails.push(s); }
  if (info.flag) { const f = new Mesh(new BoxGeometry(1.5, .9, .05), MAT.red); f.position.copy(info.flag); f.castShadow = true; root.add(f); animated.flags.push({ m: f, base: info.flag.clone(), o: rnd() * 6 }); }
  return root; }
const free = (x, z, r) => { if (H(x, z) < WATER + .9) return false; if (Math.abs(x - riverX(z)) < 13) return false; for (const c of colliders) if (Math.hypot(c.x - x, c.z - z) < c.r + r + .6) return false; return true; };

function layoutTown() {
  place('keep', CX, CZ - 22, Math.PI); place('plaza', CX, CZ + 2); place('market', CX + 17, CZ + 2, 0); place('chapel', CX - 17, CZ - 4, Math.PI / 2);
  place('well', CX + 7, CZ + 9); place('bakery', CX - 9, CZ + 12, 0); place('granary', CX + 12, CZ - 12, Math.PI); place('workshop', CX + 33, CZ - 10, -Math.PI / 2); place('lumberyard', CX + 36, CZ + 12, -Math.PI / 2);
  place('windmill', CX + 12, CZ + 52, 0); place('windmill', CX - 22, CZ + 54, 0); place('tower', CX + 42, CZ - 36); place('tower', CX - 38, CZ - 34); place('tower', CX + 52, CZ + 6); place('dock', 1, 82, 0);
  place('camp', CX + 60, CZ + 40);
  // wall arc to the north
  for (let i = -4; i <= 4; i++) { const a = -Math.PI / 2 + i * .15; const x = CX + Math.cos(a) * 54, z = CZ + Math.sin(a) * 54 - 4; place('wallseg', x, z, -a - Math.PI / 2); }
  // houses along the spokes and ring
  const types = ['house', 'house', 'cottage', 'house', 'longhouse', 'cottage'];
  for (const pts of spokes) for (let i = 4; i < pts.length - 4; i++) { if (i % 2) continue; const [x, z] = pts[i], [x2, z2] = pts[i + 1]; const ang = Math.atan2(z2 - z, x2 - x); for (const side of [-1, 1]) { const off = 5.6 + rnd() * 1.4; const hx = x - Math.sin(ang) * off * side, hz = z + Math.cos(ang) * off * side; let t = types[(rnd() * types.length) | 0]; if (t === 'house' && GLB.house_a && rnd() > .3) t = 'house_a'; if (!free(hx, hz, t === 'longhouse' ? 5 : 3.6)) continue; place(t, hx, hz, -ang + (side > 0 ? 0 : Math.PI) + Math.PI / 2 * 0 + Math.PI * .5 * 0 + (side > 0 ? Math.PI : 0)); } }
  // farms and gardens in the outer ring
  for (let i = 0; i < 9; i++) { const a = rnd() * Math.PI * 2, r = 62 + rnd() * 22; const x = CX + Math.cos(a) * r, z = CZ + Math.sin(a) * r; if (z > 70 || !free(x, z, 8)) continue; place(rnd() > .35 ? 'farm' : 'garden', x, z, rnd() * 6.28); }
}
layoutTown();

/* ---------- trees & rocks (instanced) ---------- */
function treeGeo(kind) { const P = new Parts(), tint = (g, r, gg, b, v = .08) => { const c = []; for (let i = 0; i < g.attributes.position.count; i++) c.push(r + (rnd() - .5) * v, gg + (rnd() - .5) * v, b + (rnd() - .5) * v / 2); g.setAttribute('color', new Float32BufferAttribute(c, 3)); return g; };
  const trunk = tint(cyl(.25, .4, 2.4, 6), .32, .22, .13, .04); P.add(MAT.foliage, trunk, 0, 1.2, 0);
  if (kind === 'pine') for (let i = 0; i < 4; i++) P.add(MAT.foliage, tint(new ConeGeometry(2 - i * .4, 2.6, 7), .09, .27, .15), 0, 2.4 + i * 1.3, 0);
  else for (const [x, y, z, s] of [[0, 3.8, 0, 2], [1, 3.2, .4, 1.4], [-1, 3.3, -.3, 1.5], [.2, 5, .2, 1.3]]) P.add(MAT.foliage, tint(new IcosahedronGeometry(s, 1), kind === 'birch' ? .42 : .17, kind === 'birch' ? .55 : .36, .12), x, y, z);
  const grp = P.build(); const geos = []; grp.children.forEach(m => geos.push(m.geometry)); return geos[0]; }
function scatter(kind, count, accept) { const g = treeGeo(kind); const im = new InstancedMesh(g, MAT.foliage, count); im.castShadow = true; im.receiveShadow = true; const o = new Object3D(); let n = 0, tries = 0;
  while (n < count && tries++ < count * 30) { const x = (rnd() - .5) * SIZE * .95, z = (rnd() - .5) * SIZE * .95, h = H(x, z); if (h < WATER + 1.2 || !accept(x, z, h)) continue; if (Math.abs(x - riverX(z)) < 10) continue; let bad = false; for (const c of colliders) if (Math.hypot(c.x - x, c.z - z) < c.r + 1.5) { bad = true; break; } if (bad) continue;
    const s = .5 + rnd() * .55; o.position.set(x, h - .2, z); o.rotation.set(0, rnd() * 6.28, 0); o.scale.set(s, s * (.9 + rnd() * .4), s); o.updateMatrix(); im.setMatrixAt(n++, o.matrix); }
  im.count = n; scene.add(im); }
const forest = (x, z, h) => (fbm(x * .03 + 20, z * .03) > .5 || h > 12) && Math.hypot(x - CX, z - CZ) > 58;
scatter('pine', 900, (x, z, h) => h > 7 || forest(x, z, h));
scatter('oak', 700, (x, z, h) => forest(x, z, h) && h < 12);
scatter('birch', 200, (x, z, h) => forest(x, z, h));
scatter('oak', 60, (x, z) => Math.hypot(x - CX, z - CZ) > 34 && Math.hypot(x - CX, z - CZ) < 90); // scattered trees around the town
{ const g = new IcosahedronGeometry(1.2, 0); const c = []; for (let i = 0; i < g.attributes.position.count; i++) c.push(.45, .43, .4); g.setAttribute('color', new Float32BufferAttribute(c, 3)); const im = new InstancedMesh(g, MAT.foliage, 140); im.castShadow = true; const o = new Object3D(); let n = 0; for (let t = 0; t < 4000 && n < 140; t++) { const x = (rnd() - .5) * SIZE * .9, z = (rnd() - .5) * SIZE * .9, h = H(x, z); if (h < 6 || Math.hypot(x - CX, z - CZ) < 40) continue; const s = .5 + rnd() * 1.6; o.position.set(x, h + .1, z); o.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3); o.scale.set(s, s * .7, s); o.updateMatrix(); im.setMatrixAt(n++, o.matrix); } im.count = n; scene.add(im); }

/* ---------- villagers walking the roads ---------- */
const people = []; { const body = new CylinderGeometry(.22, .3, .9, 6), head = new SphereGeometry(.2, 8, 6); const colors = [0x8a5a3c, 0x4b6f8c, 0x9c3f33, 0x6e7f4c, 0xd2c39a]; const mats = colors.map(c => new MeshStandardMaterial({ color: c, roughness: .9 })); const skin = new MeshStandardMaterial({ color: 0xe0b48f, roughness: .8 });
  for (let i = 0; i < 46; i++) { const grp = new Group(); const b = new Mesh(body, mats[i % 5]); b.position.y = .55; b.castShadow = true; const h = new Mesh(head, skin); h.position.y = 1.18; h.castShadow = true; grp.add(b, h); scene.add(grp); const sp = spokes[i % spokes.length]; people.push({ grp, pts: sp, t: rnd() * sp.length, dir: i % 2 ? 1 : -1, v: .5 + rnd() * .5 }); } }
function updatePeople(dt) { for (const p of people) { p.t += p.dir * p.v * dt * .35; if (p.t < 0 || p.t > p.pts.length - 1.01) { p.dir *= -1; p.t = Math.max(0, Math.min(p.pts.length - 1.01, p.t)); } const i = Math.floor(p.t), f = p.t - i; const a = p.pts[i], b = p.pts[i + 1]; const x = a[0] + (b[0] - a[0]) * f + Math.sin(p.t * 3) * .4, z = a[1] + (b[1] - a[1]) * f; p.grp.position.set(x, H(x, z) + Math.abs(Math.sin(performance.now() * .008 * p.v + p.t)) * .06, z); p.grp.rotation.y = Math.atan2(b[0] - a[0], b[1] - a[1]) * 1 + (p.dir < 0 ? Math.PI : 0); } }

/* ---------- smoke / fountain particles ---------- */
const puffTex = tex((g, s) => { const gr = g.createRadialGradient(s / 2, s / 2, 2, s / 2, s / 2, s / 2); gr.addColorStop(0, 'rgba(255,255,255,.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, s, s); }, 64);
const puffs = []; for (let i = 0; i < 120; i++) { const sp = new Sprite(new SpriteMaterial({ map: puffTex, transparent: true, opacity: 0, depthWrite: false, color: 0xd7d3cc })); sp.visible = false; scene.add(sp); puffs.push({ sp, life: rnd(), src: null }); }
function updateSmoke(dt, t) { puffs.forEach((p, i) => { const s = animated.smokes[i % Math.max(1, animated.smokes.length)]; if (!s) return; p.life += dt * .35; if (p.life > 1) { p.life = 0; } const l = p.life; const w = new Vector3().copy(s.p).applyMatrix4(s.root.matrixWorld); p.sp.visible = true; p.sp.position.set(w.x + l * 2.2 + Math.sin(t + i) * l, w.y + l * 5, w.z + Math.cos(t * .8 + i) * l * .6); const sz = .6 + l * 2.2; p.sp.scale.set(sz, sz, 1); p.sp.material.opacity = (1 - l) * .42 * Math.min(1, l * 8); }); }

/* ---------- camera rig ---------- */
const rig = { target: new Vector3(CX, 0, CZ + 8), yaw: .55, pitch: .62, dist: 105 }; const goal = { ...rig, target: rig.target.clone() };
function applyCam() { const cp = Math.cos(rig.pitch), x = rig.target.x + Math.sin(rig.yaw) * cp * rig.dist, z = rig.target.z + Math.cos(rig.yaw) * cp * rig.dist, y = rig.target.y + Math.sin(rig.pitch) * rig.dist; camera.position.set(x, Math.max(y, H(x, z) + 3), z); camera.lookAt(rig.target); }
const keys = {}; addEventListener('keydown', e => { keys[e.code] = true; }); addEventListener('keyup', e => { keys[e.code] = false; });
const dom = renderer.domElement; let drag = null, moved = 0;
dom.addEventListener('contextmenu', e => e.preventDefault());
dom.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, btn: e.button }; moved = 0; dom.setPointerCapture(e.pointerId); });
dom.addEventListener('pointermove', e => { mouse.set(e.clientX, e.clientY); if (!drag) { hoverPick(e); return; } const dx = e.clientX - drag.x, dy = e.clientY - drag.y; moved += Math.abs(dx) + Math.abs(dy); drag.x = e.clientX; drag.y = e.clientY;
  if (drag.btn === 2 || e.shiftKey) { goal.yaw -= dx * .006; goal.pitch = Math.max(.12, Math.min(1.45, goal.pitch + dy * .005)); } else { const k = goal.dist * .0016; const fx = Math.sin(goal.yaw), fz = Math.cos(goal.yaw); goal.target.x += (-dx * fz + -dy * fx * 0) * k * -1 + (dy * -fx) * k * -1 * 0; goal.target.x -= (dx * fz - dy * fx) * k * -1 * 0; moveTarget(dx, dy, k); } });
function moveTarget(dx, dy, k) { const rx = Math.cos(goal.yaw), rz = -Math.sin(goal.yaw), fx = -Math.sin(goal.yaw), fz = -Math.cos(goal.yaw); goal.target.x = clamp(goal.target.x - (dx * rx + -dy * fx * -1) * k + 0, -HALF, HALF); goal.target.z = clamp(goal.target.z - (dx * rz + -dy * fz * -1) * k, -HALF, HALF); }
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
dom.addEventListener('pointerup', e => { if (drag && moved < 6 && drag.btn === 0) pickClick(e); drag = null; });
dom.addEventListener('wheel', e => { e.preventDefault(); goal.dist = clamp(goal.dist * (1 + Math.sign(e.deltaY) * .12), 14, 260); }, { passive: false });

/* ---------- picking / placement ---------- */
const ray = new Raycaster(), mouse = new Vector2(); const ground = []; scene.traverse(o => { }); let selected = null, mode = null, ghost = null;
const hl = new MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: .22, depthWrite: false });
const ring = new Mesh(new THREE.RingGeometry(1, 1.12, 40).rotateX(-Math.PI / 2), new MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: .9, depthTest: false })); ring.renderOrder = 10; ring.visible = false; scene.add(ring);
function ndc(e) { const r = dom.getBoundingClientRect(); return new Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); }
function groundPoint(e) { ray.setFromCamera(ndc(e), camera); const o = ray.ray.origin, d = ray.ray.direction; let t = 0; for (let i = 0; i < 400; i++) { const x = o.x + d.x * t, y = o.y + d.y * t, z = o.z + d.z * t; if (y <= H(x, z)) return new Vector3(x, H(x, z), z); t += Math.max(.6, (y - H(x, z)) * .5); if (t > 1200) break; } return null; }
function hoverPick(e) { if (mode) { const p = groundPoint(e); if (p) { ring.visible = true; ring.position.set(p.x, p.y + .2, p.z); const r = BUILD_R[mode] || 3; ring.scale.set(r, 1, r); ring.material.color.set(free(p.x, p.z, r) ? 0x9cff8a : 0xff6a5a); } } }
const BUILD_R = { house_b: 3.4, house_a: 3.4, house: 3.6, cottage: 3, longhouse: 5, bakery: 4, granary: 5, workshop: 5, lumberyard: 5.5, well: 1.6, market: 6.5, farm: 7, windmill: 3.4, tower: 3, chapel: 6, garden: 3 };
function pickClick(e) { if (mode) { const p = groundPoint(e); if (!p) return; const r = BUILD_R[mode] || 3; if (!free(p.x, p.z, r)) { toast('Not enough space here'); return; } const b = place(mode, p.x, p.z, rnd() * Math.PI * 2); b.scale.setScalar(.01); b.userData.pop = 0; toast('Built: ' + b.userData.name); return; }
  ray.setFromCamera(ndc(e), camera); const hits = ray.intersectObjects(buildingsGroup.children, true); if (hits.length) { let o = hits[0].object; while (o && !o.userData.name) o = o.parent; select(o); } else select(null); }
function select(o) { selected = o; if (!o) { ring.visible = false; opts.onSelect?.(null); return; } ring.visible = true; ring.position.set(o.position.x, o.position.y + .25, o.position.z); ring.scale.set(o.userData.r * 1.05, 1, o.userData.r * 1.05); opts.onSelect?.(o.userData); }
function toast(s) { opts.onToast?.(s); }

/* ---------- time of day ---------- */
let tod = 0.30; // 0 dawn .. .5 noon .. 1 dusk
function setTime(v) { tod = v; const a = Math.PI * (.12 + v * .76); const el = Math.sin(a); sun.position.set(CX + Math.cos(a) * 150, 40 + el * 130, CZ + 70); sun.target.position.set(CX, 0, CZ); const warm = Math.pow(1 - Math.sin(a), 2.2);
  sun.color.setRGB(1, .93 - warm * .35, .8 - warm * .55); sun.intensity = 1.2 + el * 2.4; hemi.intensity = .55 + el * .7; const sk = new Color().setRGB(.74 - warm * .1, .84 - warm * .35, .93 - warm * .55); scene.background = sk; scene.fog.color.copy(sk).lerp(new Color(0xd6c3a6), warm * .4); waterMat.color.setRGB(.18 + warm * .08, .5 - warm * .2, .6 - warm * .25); renderer.toneMappingExposure = 1.05 + warm * .1; sky.visible = false; }
setTime(tod);

/* ---------- loop ---------- */
function resize() { const w = host.clientWidth || innerWidth, h = host.clientHeight || innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();
const clock = new Clock(); let frames = 0, fpsT = 0;
function frame() { const dt = Math.min(.05, clock.getDelta()), t = clock.elapsedTime;
  const sp = goal.dist * .55 * dt; const fx = -Math.sin(goal.yaw), fz = -Math.cos(goal.yaw), rx = Math.cos(goal.yaw), rz = -Math.sin(goal.yaw);
  if (keys.KeyW || keys.ArrowUp) { goal.target.x += fx * sp; goal.target.z += fz * sp; } if (keys.KeyS || keys.ArrowDown) { goal.target.x -= fx * sp; goal.target.z -= fz * sp; } if (keys.KeyD || keys.ArrowRight) { goal.target.x += rx * sp; goal.target.z += rz * sp; } if (keys.KeyA || keys.ArrowLeft) { goal.target.x -= rx * sp; goal.target.z -= rz * sp; }
  if (keys.KeyQ) goal.yaw += dt * 1.1; if (keys.KeyE) goal.yaw -= dt * 1.1; if (keys.KeyR) goal.pitch = Math.min(1.45, goal.pitch + dt * .8); if (keys.KeyF) goal.pitch = Math.max(.12, goal.pitch - dt * .8);
  goal.target.x = clamp(goal.target.x, -HALF, HALF); goal.target.z = clamp(goal.target.z, -HALF, HALF); goal.target.y = H(goal.target.x, goal.target.z);
  const k = 1 - Math.pow(.0005, dt); rig.target.lerp(goal.target, k); rig.yaw += (goal.yaw - rig.yaw) * k; rig.pitch += (goal.pitch - rig.pitch) * k; rig.dist += (goal.dist - rig.dist) * k; applyCam();
  const wp = waterGeo.attributes.position; for (let i = 0; i < wp.count; i++) { const x = waterBase[i * 3], z = waterBase[i * 3 + 2]; wp.setY(i, Math.sin(x * .09 + t * .9) * .12 + Math.cos(z * .11 + t * .7) * .1); } wp.needsUpdate = true; waterGeo.computeVertexNormals();
  animated.sails.forEach(s => { s.rotation.z += dt * .6; }); animated.flags.forEach(f => { f.m.rotation.y = Math.sin(t * 3 + f.o) * .25; f.m.position.x = f.base.x + Math.sin(t * 3 + f.o) * .05; });
  for (const o of objects) if (o.userData.pop !== undefined && o.userData.pop < 1) { o.userData.pop = Math.min(1, o.userData.pop + dt * 2.5); const s = 1 + Math.sin(o.userData.pop * Math.PI) * .12; o.scale.setScalar(Math.max(.01, o.userData.pop * s)); }
  updatePeople(dt); updateSmoke(dt, t);
  sun.position.x = CX + Math.cos(Math.PI * (.12 + tod * .76)) * 150; renderer.render(scene, camera); frames++; fpsT += dt; if (fpsT > 1) { opts.onFps?.(Math.round(frames / fpsT)); frames = 0; fpsT = 0; } requestAnimationFrame(frame); }
applyCam(); frame();
return { setTime, setMode(m) { mode = m; ring.visible = !!m; if (!m) select(selected); }, get count() { return objects.length; }, types: Object.keys(BUILD_R), focus(x, z) { goal.target.set(x, 0, z); } };
}
