/* Shattered Crowns v0.73 — shared 3D kit (generated from city3d.js; Three.js MIT). */
export function makeKit(THREE, opts = {}) {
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
function trimBaseDisc(g) { /* Meshy trees come standing on a small dirt disc: drop the flat base triangles but keep the trunk */
  const pos = g.attributes.position, idx = g.index.array, h = g.boundingBox.max.y - g.boundingBox.min.y, yCut = h * .11; let R = 0;
  for (let i = 0; i < pos.count; i++) { const y = pos.getY(i) - g.boundingBox.min.y; if (y >= yCut && y <= yCut * 2.2) R = Math.max(R, Math.hypot(pos.getX(i), pos.getZ(i))); }
  if (!R) return; const keep = [];
  for (let t = 0; t < idx.length; t += 3) { let my = -1e9, mr = 0; for (let k = 0; k < 3; k++) { const v = idx[t + k]; my = Math.max(my, pos.getY(v) - g.boundingBox.min.y); mr = Math.max(mr, Math.hypot(pos.getX(v), pos.getZ(v))); } if (my < yCut && mr > R * 1.25) continue; keep.push(idx[t], idx[t + 1], idx[t + 2]); }
  g.setIndex(keep);
}
function registerGLB(name, buf, width) { const { geometry, material } = parseGLB(buf); geometry.computeBoundingBox(); if (/^tree_/.test(name)) { const c = geometry.boundingBox; geometry.translate(-(c.max.x + c.min.x) / 2, 0, -(c.max.z + c.min.z) / 2); geometry.computeBoundingBox(); trimBaseDisc(geometry); geometry.computeBoundingBox(); } const b = geometry.boundingBox, w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z), sc = width / w;
  geometry.translate(-(b.max.x + b.min.x) / 2, -b.min.y, -(b.max.z + b.min.z) / 2); geometry.scale(sc, sc, sc); GLB[name] = new Mesh(geometry, material); GLB[name].castShadow = true; GLB[name].receiveShadow = true; GLB[name].userData.r = width * .62; if (name === 'garden') { const d = new Mesh(new CylinderGeometry(width * .47, width * .47, .12, 28), new MeshStandardMaterial({ color: 0x6b4a2c, roughness: 1 })); d.position.y = .05; d.receiveShadow = true; GLB[name].add(d); } /* Meshy's garden ground patch has small gaps: fill it with a dirt disc */ }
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
BUILD.gate = P => { for (const sx of [-3.2, 3.2]) { P.add(MAT.stone, boxG(2, 5.4, 2.4), sx, 2.7, 0); P.add(MAT.stone, boxG(2.4, .4, 2.8), sx, 5.6, 0); for (const mx of [-.7, 0, .7]) P.add(MAT.stone, boxG(.5, .6, .6), sx + mx, 6.1, 0); }
  P.add(MAT.stone, boxG(4.6, 1.6, 2), 0, 4.2, 0); P.add(MAT.stone, boxG(4.8, .4, 2.2), 0, 5.2, 0); for (let i = -1.8; i <= 1.9; i += 1.2) P.add(MAT.stone, boxG(.7, .6, 1.8), i, 5.7, 0); return { name: 'Gate', r: 4 }; };
BUILD.dock = P => { P.add(MAT.wood, boxG(3, .3, 12), 0, .5, 0); for (let i = -5; i <= 5; i += 2.5) { P.add(MAT.wood, cyl(.2, .2, 2.5, 6), -1.4, -.3, i); P.add(MAT.wood, cyl(.2, .2, 2.5, 6), 1.4, -.3, i); }
  P.add(MAT.wood, boxG(2.6, .5, 6), 4.8, .1, 3, .2); P.add(MAT.wood, boxG(.12, 5, .12), 4.8, 3, 3); P.add(MAT.white, boxG(.04, 3, 2.4), 4.8, 3.2, 3.9, 0, 1, 1, 1, 0, 0); return { name: 'Harbour dock', r: 5 }; };
BUILD.camp = P => { for (const [x, z, c] of [[-2, 0, MAT.plaster], [2, 1, MAT.red]]) { P.add(c, roofG(3, 3, 2, .1), x, .01, z); P.add(MAT.dark, gableG(3, 3, 2), x, .01, z); } P.add(MAT.stone, cyl(.6, .7, .3, 8), 0, .15, -2); return { name: 'Camp', r: 4 }; };

function treeGeo(kind) { const P = new Parts(), tint = (g, r, gg, b, v = .08) => { const c = []; for (let i = 0; i < g.attributes.position.count; i++) c.push(r + (rnd() - .5) * v, gg + (rnd() - .5) * v, b + (rnd() - .5) * v / 2); g.setAttribute('color', new Float32BufferAttribute(c, 3)); return g; };
  const trunk = tint(cyl(.25, .4, 2.4, 6), .32, .22, .13, .04); P.add(MAT.foliage, trunk, 0, 1.2, 0);
  if (kind === 'pine') for (let i = 0; i < 4; i++) P.add(MAT.foliage, tint(new ConeGeometry(2 - i * .4, 2.6, 7), .09, .27, .15), 0, 2.4 + i * 1.3, 0);
  else for (const [x, y, z, s] of [[0, 3.8, 0, 2], [1, 3.2, .4, 1.4], [-1, 3.3, -.3, 1.5], [.2, 5, .2, 1.3]]) P.add(MAT.foliage, tint(new IcosahedronGeometry(s, 1), kind === 'birch' ? .42 : .17, kind === 'birch' ? .55 : .36, .12), x, y, z);
  const grp = P.build(); const geos = []; grp.children.forEach(m => geos.push(m.geometry)); return geos[0]; }

return { MAT, Parts, BUILD, GLB, registerGLB, treeGeo, cyl, boxG, roofG, gableG, tex, T, rnd, hash, fbm };
}
