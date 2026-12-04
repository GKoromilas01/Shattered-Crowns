/* Shattered Crowns v0.74 — real 3D world for the live game (Three.js, MIT).
   World: X = game x, Z = game y (1 unit = 1 game pixel), Y = height. Real terrain, river valley, sea, hills and a free
   perspective camera (rotate / tilt / zoom / pan). The game itself is untouched: pointer events on #field are turned
   into game coordinates by ray-casting, and the game's own 2D overlays (build previews, ranges, selection box) are
   projected onto the terrain as a texture. Health bars, flags and progress labels are drawn on a screen overlay. */
import { makeKit } from './kit.js';
export function startGame3D(THREE, o) {
  const { viewport, field, W, H } = o;
  const texIn = (o.glb && o.glb._tex) || null; if (o.glb) delete o.glb._tex;
  const kit = makeKit(THREE, { glb: o.glb });
  const { MAT, Parts, BUILD, GLB, treeGeo, cyl, boxG } = kit;
  for (const k of Object.keys(GLB)) if (!/^house_|^tree_/.test(k)) BUILD[k] = () => ({ name: k, r: GLB[k].userData.r, glb: k }); // a Meshy model named after a kit type replaces it
  const { WebGLRenderer, Scene, Vector3, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, ShadowMaterial, PlaneGeometry, CanvasTexture,
    SRGBColorSpace, DirectionalLight, HemisphereLight, PCFSoftShadowMap, ACESFilmicToneMapping, IcosahedronGeometry, SphereGeometry, ConeGeometry, Box3, DoubleSide } = THREE;
  const SIN = 1; // world Z = game y
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0, 0); renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFSoftShadowMap;
  renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0; renderer.outputColorSpace = SRGBColorSpace;
  const cv = renderer.domElement; cv.id = 'sc73Gl'; cv.style.cssText = 'position:fixed;pointer-events:none;z-index:0;display:block;background:transparent';
  viewport.insertBefore(cv, viewport.firstChild); const fp = field.parentElement; fp.style.position = 'relative'; fp.style.zIndex = '1'; fp.style.background = 'transparent'; field.style.background = 'transparent';
  const scene = new Scene();
  const hemi = new HemisphereLight(0xdfeaff, 0x7a7a52, 1.0), sun = new DirectionalLight(0xfff1d8, 2.7);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0005; sun.shadow.normalBias = .6; if ('intensity' in sun.shadow) sun.shadow.intensity = .62; scene.add(hemi, sun, sun.target);
  let zoomF = 2.7; const FOV = 40, CLOSE = .55, cam = new THREE.PerspectiveCamera(FOV, 1, 20, 14000);
  scene.fog = new THREE.Fog(0xc9dbe6, 3800, 9500);
  { const c = document.createElement('canvas'); c.width = 4; c.height = 256; const g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#5f93c8'); gr.addColorStop(.6, '#abcbe3'); gr.addColorStop(1, '#d0e1e9'); g.fillStyle = gr; g.fillRect(0, 0, 4, 256); const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; scene.background = t; }
  const vp = viewport; // <main>: the scrolling map window; its scroll position is the camera target, as in the 2D game

  /* ---------- terrain: height grid (river valley + sea read from the game's own painted ground), skirt of hills ---------- */
  const gcv = document.createElement('canvas'); gcv.width = W; gcv.height = H; const gtex = new CanvasTexture(gcv); gtex.colorSpace = SRGBColorSpace; gtex.anisotropy = 8;
  const NX = 245, NZ = 160, CW = W / NX, CH = H / NZ, SEA = -16, WL = -6;
  const hg = new Float32Array((NX + 1) * (NZ + 1)); let heightsKey = '';
  const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const land = (x, z) => 7 * (1 + (Math.sin(x * .0061 + 1.3) * Math.cos(z * .0072) + .5 * Math.sin(x * .017 + z * .011)) / 1.5) * Math.min(sm(0, 90, x), sm(0, 90, W - x), sm(0, 90, z)); // gentle rolling land, never below the waterline
  const inner = (x, z) => { const fx = Math.max(0, Math.min(NX - 1e-4, x / CW)), fz = Math.max(0, Math.min(NZ - 1e-4, z / CH)), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, w = NX + 1; return (hg[j * w + i] * (1 - u) + hg[j * w + i + 1] * u) * (1 - v) + (hg[(j + 1) * w + i] * (1 - u) + hg[(j + 1) * w + i + 1] * u) * v; };
  const riverSrc = []; // v0.78: where a narrow river leaves the map edge, a snow-capped mountain rises beyond it
  const skirtH = (x, z) => { const cx = Math.max(0, Math.min(W, x)), cz = Math.max(0, Math.min(H, z)), e = inner(cx, cz), d = Math.hypot(x - cx, z - cz), landness = sm(-10, -2, e);
    const rise = 420 * Math.pow(Math.min(d / 2200, 1.6), 1.7) * (1 + .3 * Math.sin(x * .0042 + 1) * Math.cos(z * .0035)) + 14 * Math.sin(x * .011 + z * .013) * sm(0, 200, d); let pk = 0; for (const r of riverSrc) { const dx = x - (r.x + r.nx * 1100), dz = z - (r.z + r.nz * 1100); pk += 360 * Math.exp(-(dx * dx + dz * dz) / (480 * 480)); } return e + landness * rise + pk; };
  const hAt = (x, z) => (x >= 0 && x <= W && z >= 0 && z <= H) ? inner(x, z) : skirtH(x, z);
  const tgeo = new PlaneGeometry(W, H, NX, NZ); tgeo.rotateX(-Math.PI / 2); tgeo.translate(W / 2, 0, H / 2);
  tgeo.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(tgeo.attributes.position.count * 3).fill(1), 3));
  /* v0.75: real 3D ground. Grass / rock / dirt textures are blended in a shader by slope and noise; roads come from a mask of the game's own road painting. */
  const px1 = () => { const t = new THREE.DataTexture(new Uint8Array([90, 120, 60, 255]), 1, 1); t.colorSpace = SRGBColorSpace; t.needsUpdate = true; return t; };
  const U = { tG: { value: px1() }, tR: { value: px1() }, tD: { value: px1() }, tM: { value: null }, hasM: { value: 0 }, wsz: { value: new THREE.Vector2(W, H) } };
  const loadTex = (src, u) => { if (!src) return; const img = new Image(); img.onload = () => { const t = new THREE.Texture(img); t.colorSpace = SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.needsUpdate = true; u.value = t; }; img.src = src; };
  loadTex(texIn && texIn.ground_grass_2048, U.tG); loadTex(texIn && texIn.ground_rock_2048, U.tR); loadTex(texIn && texIn.road_dirt_2048, U.tD);
  const tmat = new MeshStandardMaterial({ roughness: .95, metalness: 0 });
  tmat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;varying vec3 vN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;vN=normal;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vW;varying vec3 vN;uniform sampler2D tG;uniform sampler2D tR;uniform sampler2D tD;uniform sampler2D tM;uniform float hasM;uniform vec2 wsz;
float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
`).replace('#include <map_fragment>', `
vec2 wp=vW.xz;
vec3 g1=texture2D(tG,wp/150.).rgb,g2=texture2D(tG,wp/470.+.37).rgb;
float mac=vn(wp*.0035);
vec3 grass=mix(g1,g2,smoothstep(.3,.7,mac))*mix(.9,1.12,vn(wp*.009+4.));
vec3 rock=mix(texture2D(tR,wp/130.).rgb,texture2D(tR,wp/320.+.2).rgb,.5);
vec3 dirt=texture2D(tD,wp/170.).rgb;
float slope=1.-normalize(vN).y;
float rk=smoothstep(.16,.34,slope+(vn(wp*.015)-.5)*.12+max(0.,vW.y-95.)*.002);
float bare=smoothstep(.55,.8,vn(wp*.006+11.))*.4*(1.-rk);
vec3 base=mix(grass,dirt,bare);base=mix(base,rock,rk);
if(hasM>.5){vec4 m=texture2D(tM,wp/wsz);vec2 ru=vec2(wp.x/170.,wp.y/170.);vec3 rd=texture2D(tD,ru).rgb*1.02;base=mix(base,rd,m.a);}
float snow=smoothstep(130.,230.,vW.y+(vn(wp*.012)-.5)*55.)*(1.-rk*.35);base=mix(base,vec3(.92,.94,.97),snow);
diffuseColor.rgb=base;
`);
  };
  const terrain = new Mesh(tgeo, tmat); terrain.receiveShadow = true; scene.add(terrain);
  const shadowMesh = { visible: false }; // v0.75: the terrain itself receives shadows
  function buildHeights(s) {
    const key = s.biome + '|' + (window.sc26WorldRenderer?.ready?.() ? 1 : 0); if (key === heightsKey) return; heightsKey = key;
    const w = NX + 1, h2 = NZ + 1, img = gcv.getContext('2d').getImageData(0, 0, W, H).data; let m = new Float32Array(w * h2);
    for (let j = 0; j < h2; j++) for (let i = 0; i < w; i++) { const x = Math.min(W - 1, Math.round(i * CW)), z = Math.min(H - 1, Math.round(j * CH)), k = (z * W + x) * 4, r = img[k], g = img[k + 1], b = img[k + 2]; m[j * w + i] = (b > g + 6 && b > r + 26 && img[k + 3] > 200) ? 1 : 0; }
    if (window.scCampaign?.status?.().scenario === 'city') for (let j = 0; j < h2; j++) if (j * CH >= 805) for (let i = 0; i < w; i++) m[j * w + i] = 1; // v0.78: the game's own coast (docks, fishing, berth at y~840) is the south strip, so the visible sea starts there
    for (let p = 0; p < 9; p++) { const n = new Float32Array(w * h2); for (let j = 0; j < h2; j++) for (let i = 0; i < w; i++) { let a = 0, c = 0; for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= w || jj >= h2) continue; a += m[jj * w + ii]; c++; } n[j * w + i] = a / c; } m = n; }
    for (let j = 0; j < h2; j++) for (let i = 0; i < w; i++) { const x = i * CW, z = j * CH, wv = sm(.2, .5, m[j * w + i]); hg[j * w + i] = land(x, z) * (1 - wv) + SEA * wv; }
    riverSrc.length = 0; { const wet = (i, j) => hg[j * w + i] < SEA + 3, runs = (n, at, len, mk) => { let a = -1; for (let k = 0; k <= n; k++) { const on = k < n && at(k); if (on && a < 0) a = k; if (!on && a >= 0) { if ((k - a) * len < 520) mk((a + k - 1) / 2); a = -1; } } };
      runs(w, i => wet(i, 0), CW, i => riverSrc.push({ x: i * CW, z: 0, nx: 0, nz: -1 })); runs(w, i => wet(i, h2 - 1), CW, i => riverSrc.push({ x: i * CW, z: H, nx: 0, nz: 1 }));
      runs(h2, j => wet(0, j), CH, j => riverSrc.push({ x: 0, z: j * CH, nx: -1, nz: 0 })); runs(h2, j => wet(w - 1, j), CH, j => riverSrc.push({ x: W, z: j * CH, nx: 1, nz: 0 })); }
    const pos = tgeo.attributes.position, col = tgeo.attributes.color; for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), z = pos.getZ(i); pos.setY(i, inner(x, z)); }
    tgeo.computeVertexNormals(); const nrm = tgeo.attributes.normal, L = new THREE.Vector3(-.45, .8, .4).normalize();
    for (let i = 0; i < pos.count; i++) { const d = nrm.getX(i) * L.x + nrm.getY(i) * L.y + nrm.getZ(i) * L.z, c = .6 + .5 * Math.max(0, d); col.setXYZ(i, c, c, c); }
    pos.needsUpdate = true; col.needsUpdate = true; tgeo.computeBoundingSphere(); tgeo.computeBoundingBox();
  }
  /* skirt: hills around the playable map, rising with distance, sea continues where the map edge is sea */
  let skirtRef; { const ext = [0, 60, 160, 340, 640, 1100, 1800, 2800, 4200, 6500], sub = (L) => { const a = []; for (let v = 200; v < L - 100; v += 200) a.push(v); return a; }, xs = [...ext.slice(1).reverse().map(d => -d), 0, ...sub(W), W, ...ext.slice(1).map(d => W + d)], zs = [...ext.slice(1).reverse().map(d => -d), 0, ...sub(H), H, ...ext.slice(1).map(d => H + d)];
    const nx = xs.length, nz = zs.length, pos = [], col = [], idx = [];
    const skirt = { xs, zs, nx, nz, pos, col, idx }; skirt.build = () => {
      pos.length = 0; col.length = 0; idx.length = 0;
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const x = xs[i], z = zs[j], y = skirtH(x, z), t = Math.min(1, Math.max(0, y / 380)), n = .5 + .5 * Math.sin(x * .013 + z * .017) * Math.cos(z * .009);
        let r = .25 + n * .06, g = .36 + n * .08, b = .2; r = r * (1 - t) + .46 * t; g = g * (1 - t) + .42 * t; b = b * (1 - t) + .38 * t; if (y < -3) { r = .55; g = .5; b = .36; } pos.push(x, y, z); col.push(r, g, b); }
      for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { if (xs[i] >= 0 && xs[i + 1] <= W && zs[j] >= 0 && zs[j + 1] <= H) continue; const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1; idx.push(a, c, b, b, c, d); } };
    skirt.build(); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
    skirt.mesh = new Mesh(g, tmat); skirt.mesh.receiveShadow = true; scene.add(skirt.mesh); skirt.geo = g; skirtRef = skirt; }
  function refreshSkirt() { const k = skirtRef; k.build(); const g = k.geo; g.setAttribute('position', new THREE.Float32BufferAttribute(k.pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(k.col, 3)); g.computeVertexNormals(); }
  /* water */
  const waterMat = new MeshStandardMaterial({ color: 0x4f9fb3, roughness: .18, metalness: .05, transparent: true, opacity: .74, depthWrite: false });
  const wGeo = new PlaneGeometry(14000, 14000); wGeo.rotateX(-Math.PI / 2); const water = new Mesh(wGeo, waterMat); water.position.set(W / 2, WL, H / 2); water.renderOrder = 2; scene.add(water);
  if (texIn && texIn.water_river) { const img = new Image(); img.onload = () => { const t = new THREE.Texture(img); t.colorSpace = SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(14000 / 380, 14000 / 380); t.anisotropy = 8; t.needsUpdate = true; waterMat.map = t; waterMat.color.set(0xd5ecf2); waterMat.needsUpdate = true; }; img.src = texIn.water_river; }
  /* the game's own 2D overlays (build preview, ranges, selection box...) laid on the terrain */
  const OVS = .6, ovc = document.createElement('canvas'); ovc.width = Math.round(W * OVS); ovc.height = Math.round(H * OVS); const ovx = ovc.getContext('2d'), ovTex = new CanvasTexture(ovc); ovTex.colorSpace = SRGBColorSpace;
  const ovMesh = new Mesh(tgeo, new MeshBasicMaterial({ map: ovTex, transparent: true, depthWrite: false, toneMapped: false, fog: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })); ovMesh.renderOrder = 3; scene.add(ovMesh);
  let groundKey = '';
  const RS = .5, rc0 = document.createElement('canvas'), rc1 = document.createElement('canvas'), rmc = document.createElement('canvas'); rc0.width = rc1.width = rmc.width = Math.round(W * RS); rc0.height = rc1.height = rmc.height = Math.round(H * RS);
  const rmTex = new CanvasTexture(rmc); rmTex.colorSpace = THREE.NoColorSpace; rmTex.minFilter = THREE.LinearFilter; rmTex.generateMipmaps = false; rmTex.flipY = false; U.tM.value = rmTex; window.sc73dbg = () => ({ hasM: U.hasM.value, rdKey, groundKey, roadA: !!roadA, nz: roadA ? roadA.reduce((n, v, i) => n + ((i % 4 === 3 && v > 40) ? 1 : 0), 0) : -1 });
  let rdKey = ''; function captureGround(s, ctx) {
    const roads = s.buildings.filter(b => b.hp > 0 && b.type === 'road');
    const key = [s.biome, roads.length, roads.reduce((a, b) => a + b.x * 3 + b.y, 0) | 0, window.sc54Bridge?.ready?.() ? 1 : 0, window.sc47GrassReady ? 1 : 0, window.sc26WorldRenderer?.ready?.() ? 1 : 0].join('|');
    if (key === groundKey) return;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    const rd = b => window.sc26WorldRenderer.render(ctx, { W, H, buildings: b, nodes: [], units: [], sites: [], selected: [], inspected: null, visualTime: 0, running: false, biome: s.biome, labels: false, combat: false });
    const done = rd([]);
    if (done) {
      const g = gcv.getContext('2d'); g.clearRect(0, 0, W, H); g.drawImage(field, 0, 0); gtex.needsUpdate = true; // base ground: only read for the water mask
      if (roads.length) {
        const c0 = rc0.getContext('2d', { willReadFrequently: true }); c0.clearRect(0, 0, rc0.width, rc0.height); c0.drawImage(field, 0, 0, rc0.width, rc0.height);
        ctx.clearRect(0, 0, W, H); rd(roads); const c1 = rc1.getContext('2d', { willReadFrequently: true }); c1.clearRect(0, 0, rc1.width, rc1.height); c1.drawImage(field, 0, 0, rc1.width, rc1.height);
        const A = c0.getImageData(0, 0, rc0.width, rc0.height), B = c1.getImageData(0, 0, rc1.width, rc1.height), d = A.data, e = B.data, out = new ImageData(rc0.width, rc0.height), o = out.data;
        for (let i = 0; i < d.length; i += 4) { const df = Math.abs(d[i] - e[i]) + Math.abs(d[i + 1] - e[i + 1]) + Math.abs(d[i + 2] - e[i + 2]); o[i] = o[i + 1] = o[i + 2] = 255; o[i + 3] = Math.max(0, Math.min(255, (df - 14) * 6)); }
        const rctx = rmc.getContext('2d'); rctx.putImageData(out, 0, 0);
        /* v0.81: join neighbouring road tiles into a continuous path so a built road is clearly visible */
        rctx.save(); rctx.strokeStyle = '#fff'; rctx.lineCap = 'round'; rctx.lineWidth = 26 * RS; rctx.fillStyle = '#fff'; for (const r0 of roads) { rctx.beginPath(); rctx.arc(r0.x * RS, r0.y * RS, 14 * RS, 0, 6.2832); rctx.fill(); } rctx.beginPath();
        for (let i = 0; i < roads.length; i++) for (let j = i + 1; j < roads.length; j++) { const A2 = roads[i], B2 = roads[j]; if (Math.hypot(A2.x - B2.x, A2.y - B2.y) <= 46) { rctx.moveTo(A2.x * RS, A2.y * RS); rctx.lineTo(B2.x * RS, B2.y * RS); } }
        rctx.stroke(); rctx.restore();
        U.hasM.value = 1; roadA = rctx.getImageData(0, 0, rmc.width, rmc.height).data; roadW = rmc.width; decorT = 0;
      } else { rmc.getContext('2d').clearRect(0, 0, rmc.width, rmc.height); U.hasM.value = 0; roadA = null; decorT = 0; }
      rmTex.needsUpdate = true; groundKey = key;
    } else if (roads.length && rdKey !== key) { /* ground painter not ready: still show the roads the player built */
      const rctx = rmc.getContext('2d'); rctx.clearRect(0, 0, rmc.width, rmc.height); rctx.save(); rctx.strokeStyle = '#fff'; rctx.fillStyle = '#fff'; rctx.lineCap = 'round'; rctx.lineWidth = 26 * RS;
      for (const r0 of roads) { rctx.beginPath(); rctx.arc(r0.x * RS, r0.y * RS, 14 * RS, 0, 6.2832); rctx.fill(); }
      rctx.beginPath(); for (let i = 0; i < roads.length; i++) for (let j = i + 1; j < roads.length; j++) { const A2 = roads[i], B2 = roads[j]; if (Math.hypot(A2.x - B2.x, A2.y - B2.y) <= 46) { rctx.moveTo(A2.x * RS, A2.y * RS); rctx.lineTo(B2.x * RS, B2.y * RS); } }
      rctx.stroke(); rctx.restore(); U.hasM.value = 1; rmTex.needsUpdate = true; roadA = rctx.getImageData(0, 0, rmc.width, rmc.height).data; roadW = rmc.width; decorT = 0; rdKey = key;
    }
    ctx.clearRect(0, 0, W, H); ctx.restore();
  }

  /* ---------- sizes (screen pixels, same table as the 2D renderer) ---------- */
  const WIDTH = { keep: 115, house: 26, market: 82, wall: 74, fortress: 100, tower: 58, well: 28, garden: 40, plaza: 44, clinic: 48, bakery: 52, granary: 70, farm: 66, fishery: 66, lumberyard: 65, theater: 72, school: 66, chapel: 62, workshop: 64, loadingyard: 64, shipyard: 92 };
  const KIT = { keep: 'keep', fortress: 'fortress', house: 'house', market: 'market', wall: 'wallseg', tower: 'tower', well: 'well', garden: 'garden', plaza: 'plaza', clinic: 'clinic', bakery: 'bakery', granary: 'granary', farm: 'farm', fishery: 'fishery', lumberyard: 'lumberyard', theater: 'theater', school: 'school', chapel: 'chapel', workshop: 'workshop', loadingyard: 'granary', shipyard: 'dock' };
  for (const k of ['school', 'clinic', 'theater']) if (GLB[k]) KIT[k] = k; // own model when the owner's GLB exists
  const HOUSES = ['house', 'house_a', 'house_b'];
  const protoCache = new Map();
  function proto(kind) {
    let p = protoCache.get(kind); if (p) return p;
    const P = new Parts(), info = BUILD[kind](P), grp = P.build(); if (info.glb) grp.add(GLB[info.glb].clone());
    const box = new Box3().setFromObject(grp), size = box.getSize(new Vector3());
    p = { grp, nat: Math.max(size.x, size.z, 1), h: size.y, info }; protoCache.set(kind, p); return p;
  }
  const kitOf = b => b.type === 'wall' && b.gate ? 'gate' : b.type === 'house' ? (GLB.house_a || GLB.house_b ? HOUSES.filter(k => k === 'house' || GLB[k])[b.id % (1 + (GLB.house_a ? 1 : 0) + (GLB.house_b ? 1 : 0))] : 'house') : (KIT[b.type] || 'cottage');
  const px = b => b.type === 'keep' && b.team === 0 && b.max < 1500 && (window.scSmallKeep || window.scCampaign?.status().scenario === 'city') ? 150 : (WIDTH[b.type] || 52);

  /* construction stages */
  function siteModel(width, ratio, type) {
    const g = new Group(), w = width, d = width * .72;
    const slab = new Mesh(boxG(w * .9, 3, d * .9), MAT.stone); slab.position.y = 1.5; slab.receiveShadow = true; g.add(slab);
    if (ratio >= .25) {
      const h = 10 + 24 * Math.min(1, (ratio - .25) / .4), post = boxG(2.4, h, 2.4);
      for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const m = new Mesh(post, MAT.wood); m.position.set(x * w * .4, 3 + h / 2, z * d * .4); m.castShadow = true; g.add(m); }
      for (const y of [3 + h]) { const bm = new Mesh(boxG(w * .85, 2, 2.4), MAT.wood); bm.position.set(0, y, -d * .4); bm.castShadow = true; g.add(bm); const bm2 = bm.clone(); bm2.position.z = d * .4; g.add(bm2); }
    }
    return g;
  }

  /* ---------- trees, rocks, gold ---------- */
  const trees = ['oak', 'birch', 'pine'].map(k => treeGeo(k));
  const rockGeo = new IcosahedronGeometry(1, 1); { const p = rockGeo.attributes.position; for (let i = 0; i < p.count; i++) { const k = 0.82 + 0.3 * Math.abs(Math.sin(i * 12.9898)); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * .75, p.getZ(i) * k); } rockGeo.computeVertexNormals(); }
  const rockMat = new MeshStandardMaterial({ color: 0x9a9a94, roughness: .95, flatShading: true }), goldMat = new MeshStandardMaterial({ color: 0xe0b23c, roughness: .35, metalness: .7, emissive: 0x3a2a05, flatShading: true });
  const stumpGeo = new THREE.CylinderGeometry(4, 5, 4, 8);
  const jag = (geo, amt, seed) => { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 + amt * (Math.sin(i * 12.9898 + seed) * .5 + Math.sin(i * 78.233 + seed * 2) * .5); p.setXYZ(i, p.getX(i) * k, p.getY(i), p.getZ(i) * k); } geo.computeVertexNormals(); return geo; };
  const slabGeo = jag(new THREE.BoxGeometry(1, 1, 1, 3, 1, 3), .18, 3), spireGeo = jag(new THREE.ConeGeometry(1, 1, 6, 3), .22, 7);
  const rockMats = [rockMat, new MeshStandardMaterial({ color: 0x8d8478, roughness: 1, flatShading: true }), new MeshStandardMaterial({ color: 0x7a838d, roughness: .9, flatShading: true })];
  const goldMats = [goldMat, new MeshStandardMaterial({ color: 0xf2cc55, roughness: .3, metalness: .75, emissive: 0x4a3608, flatShading: true }), new MeshStandardMaterial({ color: 0xc98f2a, roughness: .4, metalness: .65, emissive: 0x2e1f04, flatShading: true })];
  function nodeObj(n) { const g = nodeObj0(n); if (n.type === 'gold' && n.amount > 0) g.add(goldGlow()); if (n.type === 'tree' && n.amount > 0) { const rg = new THREE.Mesh(new THREE.RingGeometry(10, 12.5, 28), new THREE.MeshBasicMaterial({ color: 0xf2dc8c, transparent: true, opacity: .6, depthWrite: false, side: THREE.DoubleSide })); rg.rotation.x = -Math.PI / 2; rg.position.y = .6; rg.renderOrder = 2; g.add(rg); } /* v0.82.3: ring marks the trees workers can cut; the rest of the forest is scenery */ return g; }
  let glowTex = null; function goldGlow() { if (!glowTex) { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 2, 32, 32, 30); gr.addColorStop(0, 'rgba(255,225,110,.95)'); gr.addColorStop(.35, 'rgba(255,200,60,.45)'); gr.addColorStop(1, 'rgba(255,190,40,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); glowTex = new CanvasTexture(c); glowTex.colorSpace = SRGBColorSpace; } const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); sp.scale.set(46, 46, 1); sp.position.y = 16; return sp; }
  function nodeObj0(n) {
    const g = new Group();
    if (n.amount <= 0) { const m = new Mesh(n.type === 'tree' ? stumpGeo : rockGeo, n.type === 'tree' ? MAT.wood : rockMat); if (n.type !== 'tree') m.scale.set(7, 4, 7); m.position.y = 2; m.castShadow = true; g.add(m); return g; }
    if (n.type === 'tree') {
      const ti = Math.abs(Math.round(n.x + n.y)) % 3, gl = GLB['tree_' + ['oak', 'birch', 'pine'][ti]]; const m = gl ? gl.clone() : new Mesh(trees[ti], MAT.foliage); const s = gl ? .9 + (Math.abs(Math.round(n.x * 7 + n.y)) % 5) * .05 : 8.5 + (Math.abs(Math.round(n.x * 7 + n.y)) % 5) * .5; m.scale.setScalar(s); m.rotation.y = n.x; m.castShadow = true; m.receiveShadow = true; g.add(m);
    } else {
      /* v0.93: four rock shapes x three tints x several sizes, three gold-vein layouts x three golds, chosen from the node position */
      const hv = Math.abs(Math.round(n.x * 13 + n.y * 7)), v = hv % 4, big = .8 + (hv % 7) * .09, rm = rockMats[(hv >> 2) % 3];
      const add = (geo, mat, sx, sy, sz, x, y, z, ry) => { const m = new Mesh(geo, mat); m.scale.set(sx * big, sy * big, sz * big); m.position.set(x * big, y * big, z * big); m.rotation.y = ry || 0; m.castShadow = true; m.receiveShadow = true; g.add(m); return m; };
      if (v === 0) { add(rockGeo, rm, 15, 12, 13, 0, 5, 0); add(rockGeo, rm, 8, 6, 8, 12, 2.5, 4); }
      else if (v === 1) { add(slabGeo, rm, 17, 7, 12, 0, 3.4, 0, hv); add(rockGeo, rm, 6, 5, 6, -13, 2.2, 5); add(rockGeo, rm, 5, 4, 5, 11, 2, -7); }
      else if (v === 2) { add(spireGeo, rm, 9, 22, 9, 0, 10, 0, hv); add(spireGeo, rm, 6, 13, 6, 10, 6, 5, hv + 1); add(rockGeo, rm, 7, 5, 7, -9, 2.4, 6); }
      else { add(rockGeo, rm, 12, 10, 12, -4, 4, 0); add(rockGeo, rm, 10, 8, 9, 9, 3.4, 5); add(rockGeo, rm, 7, 6, 7, 2, 2.6, -10); add(rockGeo, rm, 4, 3, 4, -14, 1.6, 7); }
      if (n.type === 'gold') { const gmat = goldMats[hv % 3], lay = [[[-4, 6, 4.2], [3, 8, 3.4], [-9, 1, 3], [5, -3, 3.6]], [[0, 7, 5.2], [8, 4, 3], [-8, 5, 2.6]], [[-6, 7, 3.2], [-1, 9, 3.8], [5, 7, 3], [9, 2, 2.6], [-10, 2, 2.4]]][(hv >> 1) % 3]; for (const [x, z, s] of lay) { const gm = new Mesh(rockGeo, gmat); gm.scale.set(s, s * .9, s); gm.position.set(x, 8 + z * .2, z); gm.castShadow = true; g.add(gm); } }
    }
    return g;
  }

  /* ---------- people ---------- */
  const skin = new MeshStandardMaterial({ color: 0xe0b48f, roughness: .8 }), steel = new MeshStandardMaterial({ color: 0x9aa0a8, roughness: .4, metalness: .6 }), strawMat = new MeshStandardMaterial({ color: 0xd8c27a, roughness: .9 });
  const tunic = {}; const T = (c) => tunic[c] || (tunic[c] = new MeshStandardMaterial({ color: c, roughness: .9 }));
  const peopleProto = {};
  function person(type, team, id) {
    const key = type + team + (type === 'worker' ? id % 4 : '');
    if (peopleProto[key]) return peopleProto[key].clone();
    const P = new Parts(); const soldier = type !== 'worker', col = soldier ? (team === 1 ? 0xa8392e : 0x2f5f9a) : [0x8a5a3c, 0x6e7f4c, 0x9c7a3c, 0x7a5f4c][id % 4];
    P.add(T(0x4a3a2c), cyl(.16, .16, .7, 6), -.14, .35, 0); P.add(T(0x4a3a2c), cyl(.16, .16, .7, 6), .14, .35, 0);
    P.add(T(col), cyl(.26, .34, .85, 8), 0, 1.1, 0); P.add(T(col), cyl(.1, .1, .65, 6), -.38, 1.1, 0, 0, 1, 1, 1, 0, .18); P.add(T(col), cyl(.1, .1, .65, 6), .38, 1.1, 0, 0, 1, 1, 1, 0, -.18);
    P.add(skin, new SphereGeometry(.22, 8, 6), 0, 1.7, 0);
    if (soldier) { P.add(steel, new SphereGeometry(.26, 8, 5, 0, Math.PI * 2, 0, Math.PI / 2), 0, 1.76, 0); P.add(steel, cyl(.32, .32, .06, 12), -.5, 1.15, .12, 0, 1, 1, 1, Math.PI / 2, 0); P.add(MAT.wood, cyl(.04, .04, 2.6, 5), .5, 1.4, .1); P.add(steel, new ConeGeometry(.09, .3, 5), .5, 2.8, .1); }
    else { P.add(strawMat, cyl(.42, .42, .05, 10), 0, 1.86, 0); P.add(strawMat, cyl(.2, .22, .16, 8), 0, 1.95, 0); P.add(MAT.wood, cyl(.04, .04, 1.5, 5), .5, .9, .1, 0, 1, 1, 1, 0, .35); }
    const g = P.build(); g.scale.setScalar(11); peopleProto[key] = g; return g.clone();
  }

  /* ---------- v0.77: rigged, animated Meshy characters (workers, woman, soldiers, archer, knight, enemy) ---------- */
  let lp = null, panT = 0; const keysDown = new Set(), edge = { x: 0, y: 0 };
  addEventListener('keydown', e => { const t = e.target && e.target.tagName; if (t === 'INPUT' || t === 'TEXTAREA' || t === 'SELECT' || e.ctrlKey || e.metaKey || e.altKey) return; const k = e.key.toLowerCase(); if ('wasd'.includes(k) && k.length === 1 || k.startsWith('arrow')) { keysDown.add(k); if (cv.style.display !== 'none') e.preventDefault(); } if (k === 'shift') keysDown.add(k); });
  addEventListener('keyup', e => keysDown.delete(e.key.toLowerCase())); addEventListener('blur', () => { keysDown.clear(); edge.x = edge.y = 0; });
  document.addEventListener('mouseleave', () => { edge.x = edge.y = 0; });
  let lastMix = 0; const PPL = {}; let pplReady = 0; const mixers = new Set(), rigStates = new Map();
  const PH = 21; // character height in world units (the keep is ~120 tall)
  const fillClips = () => { try { const w = PPL.worker_rigged; if (!w) return; const newest = PPL.woodland_worker_rigged; for (const m of Object.values(PPL)) { for (const n of ['chop', 'mine', 'Heavy_Hammer_Swing', 'Carry_Heavy_Object_Walk', 'Idle_02', 'shoot_bow', 'harvest_sickle', 'harvest_cut', 'harvest_crop']) { const source = newest?.clips[n] ? newest : w; if (m.clips[n] || !source.clips[n]) continue; const c = source.clips[n]; m.clips[n] = new THREE.AnimationClip(n, c.duration, c.tracks.filter(t => /\.quaternion$/.test(t.name)).map(t => t.clone())); } } } catch (e) { console.warn('clip share', e); } };
  if (o.people && o.people.glbs) {
    const ld = new o.people.GLTFLoader(); let left = Object.keys(o.people.glbs).length;
    for (const [k, buf] of Object.entries(o.people.glbs)) ld.parse(buf, '', gltf => {
      const box = new THREE.Box3().setFromObject(gltf.scene), h = Math.max(.01, box.max.y - box.min.y);
      gltf.scene.traverse(m => { if (m.isMesh || m.isSkinnedMesh) { m.castShadow = true; m.frustumCulled = false; if (m.material) m.material.roughness = Math.max(.7, m.material.roughness || 0); } });
      const clips = {}; for (const c of gltf.animations) { const clip=c.clone(); if(/carry|hammer|chop|mine|shoot_bow/i.test(c.name))for(const t of clip.tracks)if(/Hips\.position$/.test(t.name)){const x=t.values[0],z=t.values[2];for(let i=0;i<t.values.length;i+=3){t.values[i]=x;t.values[i+2]=z}}clips[c.name]=clip; }
      PPL[k] = { scene: gltf.scene, clips, sc: PH / h, foot: -box.min.y * PH / h }; if (--left === 0) { fillClips(); pplReady = 1; }
    }, err => { console.warn('character ' + k + ' failed', err); if (--left === 0) { fillClips(); pplReady = 1; } });
  }
  const pickModel = (type, team, id) => {
    if (type === 'worker') return [ 'worker_rigged', 'woman_rigged', PPL.woodland_worker_rigged ? 'woodland_worker_rigged' : 'worker_rigged_b' ][id % 3];
    if (type === 'archer') return 'archer_rigged';
    if (team === 1) return 'enemy_soldier_rigged';
    return id % 3 === 0 ? 'knight_rigged' : 'soldier_rigged';
  };
  function rigged(type, team, id, modelOverride) {
    const model = modelOverride || pickModel(type, team, id), m = PPL[model]; if (!m) return null;
    const holder = new Group(), body = o.people.SkeletonUtils.clone(m.scene); body.scale.setScalar(m.sc); body.position.y = m.foot; holder.add(body);
    const mixer = new THREE.AnimationMixer(body), act = {};
    for (const [n, c] of Object.entries(m.clips)) { act[n] = mixer.clipAction(c); }
    const timing = window.sc95WorkerAnimation?.variation(id) || {phase: Math.random(), rate: 1};
    const r = { holder, body, mixer, act, cur: null, model, phase: timing.phase, rate: timing.rate, tools: {} };
    body.traverse(obj => { if (/LeftHand$/.test(obj.name)) r.leftHand = obj; if (/RightHand$/.test(obj.name)) r.rightHand = obj; if (/Spine1$/.test(obj.name)) r.spine = obj; });
    mixers.add(mixer); rigStates.set(mixer, r);
    return r;
  }
  const has = (r, re) => Object.keys(r.act).find(n => re.test(n));
  function chooseClip(r, u, moving) {
    if (window.sc95WorkerAnimation) return window.sc95WorkerAnimation.chooseClip(Object.keys(r.act), u, {moving, hunting: hunts.some(h => h.u === u && !h.a.dead), now: performance.now()});
    const o2 = u.order, tt = o2 && o2.target && o2.target.type;
    if (u.hp <= 0) return has(r, /dead|fall/i);
    if (u._hit && performance.now() - u._hit < 650) return has(r, /chop|hammer|shoot|attack|slash|combo|hook/i) || has(r, /^idle/i);
    if (moving) return ((u.carry > 0 || u._meat) && has(r, /carry/i)) || has(r, /^Walking$/);
    if (o2 && o2.type === 'attack' && (u.cool > 0 || u.target)) return has(r, /shoot|attack|slash|combo|punch|hook/i);
    if (o2 && o2.type === 'build') return has(r, /hammer/i) || has(r, /^idle/i);
    if (o2 && o2.type === 'gather') return (tt === 'tree' ? has(r, /chop/i) : has(r, /mine/i)) || has(r, /hammer/i) || has(r, /^idle/i);
    return has(r, /^idle/i);
  }
  function playClip(r,name,shot=0){const shooting=/shoot_bow/i.test(name||''),restart=shooting&&shot!==r.shotAt;if(!name||r.cur===name&&!restart)return;const next=r.act[name];if(!next)return;next.reset().setEffectiveTimeScale(r.rate).fadeIn(.18).play();next.time=shooting?0:next.getClip().duration*r.phase;if(r.cur&&r.cur!==name&&r.act[r.cur])r.act[r.cur].fadeOut(.18);r.cur=name;if(shooting)r.shotAt=shot;}
  function disposeRig(r) { if (!r) return; r.mixer.stopAllAction(); r.mixer.uncacheRoot(r.body); mixers.delete(r.mixer); rigStates.delete(r.mixer); }

  // Tiny reusable hand tools; original worker mesh/materials are untouched.
  const toolTemplates = new Map();
  function toolTemplate(kind) {
    if (toolTemplates.has(kind)) return toolTemplates.get(kind);
    const group = new THREE.Group(), wood = new THREE.MeshStandardMaterial({color:0x765030,roughness:.95}), steel = new THREE.MeshStandardMaterial({color:0x8c9393,metalness:.5,roughness:.6});
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(.035,.045,.65,6),wood); handle.position.y=-.22;
    if (kind === 'bow') { const points=[]; for(let i=0;i<=16;i++){const a=-Math.PI*.45+i/16*Math.PI*.9;points.push(new THREE.Vector3(Math.cos(a)*.35-.08,Math.sin(a)*.65,0))} const curve=new THREE.CatmullRomCurve3(points);group.add(new THREE.Mesh(new THREE.TubeGeometry(curve,16,.025,4,false),wood));const ends=[points[0],points[points.length-1]],line=new THREE.BufferGeometry().setFromPoints(ends);group.add(new THREE.Line(line,new THREE.LineBasicMaterial({color:0xd9ccb1}))); }
    else if (kind === 'bundle') { const straw=new THREE.MeshStandardMaterial({color:0xc9a94f,roughness:1});for(let i=0;i<5;i++){const stalk=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.6,4),straw);stalk.position.set((i-2)*.055,-.15,(i%2)*.04);stalk.rotation.z=(i-2)*.07;group.add(stalk)} }
    else { group.add(handle); if(kind==='sickle'){const blade=new THREE.Mesh(new THREE.TorusGeometry(.24,.025,4,12,Math.PI*1.1),steel);blade.position.set(.13,-.52,0);blade.rotation.z=Math.PI*.5;group.add(blade)}else{const head=new THREE.Mesh(new THREE.BoxGeometry(kind==='pick'?.65:.35,.16,.13),steel);head.position.y=-.52;group.add(head)} }
    toolTemplates.set(kind,group);return group;
  }
  function setTool(r, kind) {
    if (r.model !== 'woodland_worker_rigged') return;
    for (const [name, obj] of Object.entries(r.tools)) obj.visible = name === kind;
    if (!kind || r.tools[kind]) return;
    const hand = kind === 'bow' ? r.leftHand : r.rightHand; if (!hand) return;
    r.holder.updateMatrixWorld(true); const scale=new THREE.Vector3();hand.getWorldScale(scale);
    const tool=toolTemplate(kind).clone();tool.scale.setScalar((kind==='bow'?7:4)/Math.max(.0001,Math.abs(scale.x)));hand.add(tool);r.tools[kind]=tool;
  }

  /* ---------- scene sync ---------- */
  const reg = { b: new Map(), n: new Map(), s: new Map(), u: new Map() };
  function sync(map, items, keyOf, make, update) {
    const seen = new Set();
    for (const it of items) { const k = keyOf(it); seen.add(k); let e = map.get(k); if (e && e.sig !== (e.sigOf ? e.sigOf(it) : e.sig)) { scene.remove(e.root); disposeRig(e.r); e = null; map.delete(k); } if (!e) { e = make(it); if (!e) continue; map.set(k, e); scene.add(e.root); } update(e, it); }
    for (const [k, e] of map) if (!seen.has(k)) { scene.remove(e.root); disposeRig(e.r); map.delete(k); }
  }
  const zOf = y => y;
  function mkBuilding(b) {
    const kind = kitOf(b), p = proto(kind), width = px(b), root = new Group(), inner = p.grp.clone(), s = width / p.nat; inner.scale.setScalar(s); root.add(inner); if (b.rot) root.rotation.y = Math.PI / 2;
    let port = null;
    if (b.gate) { port = new Group(); const pm = new MeshStandardMaterial({ color: 0x2c2a28, roughness: .6, metalness: .4 }); for (let i = -1.8; i <= 1.85; i += .6) { const m = new THREE.Mesh(new THREE.BoxGeometry(.22, 3.4, .3), pm); m.position.set(i, 1.7, 0); m.castShadow = true; port.add(m); } for (const y of [.7, 1.7, 2.7]) { const m = new THREE.Mesh(new THREE.BoxGeometry(4.4, .2, .3), pm); m.position.set(0, y, 0); port.add(m); } inner.add(port); }
    const e = { root, inner, port, open: 0, hPx: p.h * s, width, ratio: 1, sigOf: it => (it.type + kindKey(it)) }; e.sig = b.type + kindKey(b); e.smoke = p.info.smoke ? p.info.smoke.clone().multiplyScalar(s) : null; return e;
  }
  const kindKey = b => (b.gate ? 'G' : '') + (b.rot ? 'R' : '') + (b.type === 'keep' ? px(b) : '') + (b.type === 'house' ? kitOf(b) : '');
  let lastQual = '';
  const t0 = performance.now();
  let selectedRings = [];

  /* ---------- camera: scroll position of the map window = target, yaw/pitch = free rotation ---------- */
  const rig = { yaw: 34 * Math.PI / 180, pitch: 36 * Math.PI / 180 }, goal = { yaw: rig.yaw, pitch: rig.pitch };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const PMIN = 28 * Math.PI / 180, PMAX = 82 * Math.PI / 180;
  function view() {
    const rect = field.getBoundingClientRect(), vr = vp.getBoundingClientRect(), scale = rect.width / W, vw = vp.clientWidth, vh = vp.clientHeight;
    if (tx === null) { tx = (vp.scrollLeft + vw / 2) / scale; ty = (vp.scrollTop + vh / 2) / scale; }
    return { rect, vr, scale, vw, vh, cx: tx, cy: ty };
  }
  let tx = null, ty = null, lastSL = -1, lastST = -1, lastScale = 0, initUntil = 0;
  function pushScroll(v) { vp.scrollLeft = tx * v.scale - v.vw / 2; vp.scrollTop = ty * v.scale - v.vh / 2; lastSL = vp.scrollLeft; lastST = vp.scrollTop; lastScale = v.scale; } // keeps the game's own minimap rectangle in step with the 3D camera
  let dist = 900;
  function applyCam(v) {
    dist = (v.vh / v.scale) / (2 * Math.tan(FOV * Math.PI / 360)) * CLOSE * zoomF;
    const gy0 = hAt(clamp(v.cx, 0, W), clamp(v.cy, 0, H)), cp = Math.cos(rig.pitch);
    cam.aspect = v.vw / v.vh; cam.fov = FOV; cam.updateProjectionMatrix();
    cam.position.set(v.cx + Math.sin(rig.yaw) * cp * dist, gy0 + Math.sin(rig.pitch) * dist, v.cy + Math.cos(rig.yaw) * cp * dist);
    cam.lookAt(v.cx, gy0, v.cy); cam.updateMatrixWorld(true); cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
    return gy0;
  }
  const ray = new THREE.Raycaster();
  function groundAt(clientX, clientY, v) {
    ray.setFromCamera(new THREE.Vector2(((clientX - v.vr.left) / v.vw) * 2 - 1, -(((clientY - v.vr.top) / v.vh) * 2 - 1)), cam);
    const o = ray.ray.origin, d = ray.ray.direction; if (d.y > -1e-4) return null;
    let t = (WL * 0 - o.y) / d.y, x = 0, z = 0;
    for (let i = 0; i < 4; i++) { x = o.x + d.x * t; z = o.z + d.z * t; t = (hAt(x, z) - o.y) / d.y; }
    return { x: o.x + d.x * t, y: o.z + d.z * t };
  }

  /* ---------- screen overlay for bars, flags, rings ---------- */
  const ov = document.createElement('canvas'); ov.id = 'sc74Ov'; ov.style.cssText = 'position:fixed;pointer-events:none;z-index:2;display:block;background:transparent'; viewport.appendChild(ov); const hx = ov.getContext('2d');
  const tmp = new THREE.Vector3();
  function proj(x, y, z, v) { tmp.set(x, y, z).applyMatrix4(cam.matrixWorldInverse); const depth = -tmp.z; if (depth < 5) return null; const f = (v.vh / 2) / (Math.tan(FOV * Math.PI / 360) * depth); tmp.applyMatrix4(cam.projectionMatrix); return { x: (tmp.x * .5 + .5) * v.vw, y: (-tmp.y * .5 + .5) * v.vh, f, d: depth }; }
  /* v0.77.3: HUD marks (bars, %, rings) fade when a decorative tree stands between the camera and the mark */
  let occV = null;
  function occl(p) {
    if (!decor || !p) return false; const v = occV;
    for (const m of decor.meshes) { const n = Math.min(m.im.count, m.list.length); for (let i = 0; i < n; i++) { const it = m.list[i]; if (it.hid) continue; if (Math.abs(it.x - lastV.cx) > 900 || Math.abs(it.z - lastV.cy) > 900) continue; const q = proj(it.x, it.y, it.z, v); if (!q || q.d >= p.d - 6) continue; const hw = 21 * it.s * q.f; if (Math.abs(p.x - q.x) < hw && p.y < q.y + 4 && p.y > q.y - 70 * it.s * q.f) return true; } }
    return false;
  }
  function ring(x, z, r, v, col, lw) { const pc = proj(x, hAt(x, z) + 6, z, v), ringA = pc && occl(pc) ? .3 : 1; hx.beginPath(); let first = true; for (let i = 0; i <= 28; i++) { const a = i / 28 * Math.PI * 2, p = proj(x + Math.cos(a) * r, hAt(x, z) + 1.5, z + Math.sin(a) * r, v); if (!p) return; if (first) { hx.moveTo(p.x, p.y); first = false; } else hx.lineTo(p.x, p.y); } hx.globalAlpha = ringA; hx.strokeStyle = col; hx.lineWidth = lw; hx.stroke(); hx.globalAlpha = 1; }
  function drawHud(s, v, dpr) {
    if (ov.width !== Math.round(v.vw * dpr) || ov.height !== Math.round(v.vh * dpr)) { ov.width = Math.round(v.vw * dpr); ov.height = Math.round(v.vh * dpr); }
    ov.style.width = v.vw + 'px'; ov.style.height = v.vh + 'px'; ov.style.left = v.vr.left + 'px'; ov.style.top = v.vr.top + 'px';
    occV = v; const g = hx; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, v.vw, v.vh); window.__sc3dHud = performance.now(); try { deerBars(g, v); } catch (_) { }
    const bar = (b, wx, wy, wz, width) => { if (!(b.hp < b.max || s.combat || s.selected?.includes(b) || s.inspected === b)) return; const p = proj(wx, wy, wz, v); if (!p) return; g.globalAlpha = occl(p) ? .25 : 1; const w = Math.max(14, width * p.f), x = p.x - w / 2, y = p.y; g.fillStyle = '#382f2b'; g.fillRect(x - 1, y - 1, w + 2, 6); g.fillStyle = b.team === 1 ? '#d47964' : b.hp / b.max > .4 ? '#9fc97b' : '#e6b16f'; g.fillRect(x, y, w * Math.max(0, Math.min(1, b.hp / b.max)), 4); g.globalAlpha = 1; };
    const text = (str, x, y) => { g.font = '600 11px system-ui'; g.textAlign = 'center'; g.lineWidth = 3; g.strokeStyle = '#243d32'; g.strokeText(str, x, y); g.fillStyle = '#f6e7c8'; g.fillText(str, x, y); };
    for (const e of reg.b.values()) { const b = e.b; if (!b) continue; const gy = e.gy, top = gy + e.hPx + 8; bar(b, b.x, top, b.y + 8, Math.min(60, e.width));
      if (b.team === 1) { const p = proj(b.x + e.width * .3, top, b.y + 8, v); if (p) { const k = Math.max(.7, Math.min(1.6, p.f)); g.strokeStyle = '#b99864'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x, p.y - 16 * k); g.stroke(); g.fillStyle = '#c15f4d'; g.beginPath(); g.moveTo(p.x, p.y - 16 * k); g.lineTo(p.x + 11 * k, p.y - 12 * k); g.lineTo(p.x, p.y - 8 * k); g.fill(); } } }
    const labels = [];
    for (const e of reg.s.values()) { const b = e.site; if (!b) continue; const p = proj(b.x, hAt(b.x, b.y) + 4, b.y + 22, v); if (!p) continue; g.globalAlpha = occl(p) ? .25 : 1; const w = Math.max(30, 44 * p.f); g.fillStyle = '#253e31'; g.fillRect(p.x - w / 2, p.y, w, 4); g.fillStyle = '#d6bb7b'; g.fillRect(p.x - w / 2, p.y, w * e.ratio, 4); if (b.scLabel) labels.push({ x: p.x, y: p.y - 26, t: b.scLabel, a: g.globalAlpha }); else text(Math.floor(e.ratio * 100) + '%', p.x, p.y + 16); g.globalAlpha = 1; }
    { g.font = '700 12px system-ui'; g.textAlign = 'center'; const placed = []; labels.sort((a, b) => b.y - a.y);
      for (const l of labels) { const lw = g.measureText(l.t).width + 14; let ly = l.y, tries = 0; const hit = () => placed.some(q => Math.abs(q.x - l.x) < (q.w + lw) / 2 + 4 && Math.abs(q.y - ly) < 22); while (hit() && tries++ < 12) ly -= 22; placed.push({ x: l.x, y: ly, w: lw });
        g.globalAlpha = l.a; g.fillStyle = 'rgba(20,34,30,.92)'; g.fillRect(l.x - lw / 2, ly, lw, 19); g.strokeStyle = '#d9a93c'; g.lineWidth = 1; g.strokeRect(l.x - lw / 2, ly, lw, 19); g.fillStyle = '#f2dfae'; g.fillText(l.t, l.x, ly + 14); g.globalAlpha = 1; } }
    for (const u of s.units) { if (u.hp <= 0) continue; bar(u, u.x, hAt(u.x, u.y) + 54, u.y + 2, 28); if (u.team === 1) ring(u.x, u.y + 3, 8, v, '#d47964', 2); }
    for (const u of s.selected) ring(u.x, u.y + 3, u.radius + 5, v, '#ffe5a1', 2);
    if (s.inspected) ring(s.inspected.x, s.inspected.y + 8, s.inspected.radius + 6, v, '#ffe5a1', 2.5);
  }

  /* ---------- scene sync + render ---------- */
  const footY = (x, z, r) => Math.min(hAt(x, z), hAt(x - r, z - r), hAt(x + r, z - r), hAt(x - r, z + r), hAt(x + r, z + r));
  let lastV = null, pending = false, nframe = 0, centredOn = null, userMoved = false;
  function frame(ctx, s) {
    let v = view(); if (!v.vw || !v.vh) return false;
    const keep = s.buildings.find(b => b.team === 0 && b.type === 'keep' && b.hp > 0);
    if (keep && (keep.id !== centredOn)) { centredOn = keep.id; userMoved = false; }
    if (keep && !userMoved && (tx !== keep.x || ty !== keep.y)) { tx = keep.x; ty = keep.y; pushScroll(v); v = view(); } // start every settlement with the keep in view
    else if (vp.scrollLeft !== lastSL || vp.scrollTop !== lastST || v.scale !== lastScale) { pushScroll(v); v = view(); } // the 3D camera owns the view; the game's own scroll (minimap frame) just follows it
    captureGround(s, ctx); if (groundKey) buildHeights(s); if (groundKey && skirtRef && !skirtRef.done && heightsKey) { refreshSkirt(); skirtRef.done = true; }
    if (heightsKey && skirtRef && skirtRef.key !== heightsKey) { refreshSkirt(); skirtRef.key = heightsKey; }
    const qual = (window.sc71Effective && window.sc71Effective()) || 'high';
    const display = window.sc94Performance?.profile(qual) || {lite: false, shadows: true, pixelRatio: Math.min(window.devicePixelRatio || 1, 1.5) * ({high: 1, medium: .9, low: .8}[qual] || 1)};
    const displayKey = qual + ':' + display.lite;
    if (displayKey !== lastQual) { lastQual = displayKey; decorSetQ(display.lite ? 'low' : qual); renderer.shadowMap.enabled = display.shadows; sun.castShadow = display.shadows; terrain.receiveShadow = display.shadows; if (skirtRef) skirtRef.mesh.receiveShadow = display.shadows; const ms = qual === 'high' ? 4096 : 1024; sun.shadow.mapSize.set(ms, ms); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } cv.width = 0; }
    const dpr = display.pixelRatio, pw = Math.round(v.vw * dpr), ph = Math.round(v.vh * dpr);
    if (cv.width !== pw || cv.height !== ph) renderer.setSize(v.vw, v.vh, false), renderer.setPixelRatio(1), renderer.setSize(pw, ph, false);
    cv.style.width = v.vw + 'px'; cv.style.height = v.vh + 'px'; cv.style.left = v.vr.left + 'px'; cv.style.top = v.vr.top + 'px';
    rig.yaw += (goal.yaw - rig.yaw) * .25; rig.pitch += (goal.pitch - rig.pitch) * .25; if (Math.abs(goal.yaw - rig.yaw) < 1e-4) rig.yaw = goal.yaw;
    { const nowP = performance.now(), dtp = Math.min(.1, (nowP - (panT || nowP)) / 1000); panT = nowP;
      let ax = (keysDown.has('d') || keysDown.has('arrowright') ? 1 : 0) - (keysDown.has('a') || keysDown.has('arrowleft') ? 1 : 0), ay = (keysDown.has('w') || keysDown.has('arrowup') ? 1 : 0) - (keysDown.has('s') || keysDown.has('arrowdown') ? 1 : 0);
      if (edge.x || edge.y) { ax = ax || edge.x; ay = ay || edge.y; }
      if ((ax || ay) && tx !== null) { const sp = dist * (keysDown.has('shift') ? 1.8 : .9) * dtp, y = rig.yaw; userMoved = true; tx = clamp(tx + (ax * Math.cos(y) - ay * Math.sin(y)) * sp, 0, W); ty = clamp(ty + (-ax * Math.sin(y) - ay * Math.cos(y)) * sp, 0, H); pushScroll(v); v = view(); } }
    const tgy = applyCam(v); lastV = v;
    sun.position.set(v.cx - dist * .55, tgy + dist * 1.3, v.cy + dist * .45); sun.target.position.set(v.cx, tgy, v.cy); const sc = sun.shadow.camera, ext = Math.min(dist * 1.9, 4200); sc.left = -ext; sc.right = ext; sc.top = ext; sc.bottom = -ext; sc.near = 50; sc.far = dist * 5; sc.updateProjectionMatrix();
    const time = (performance.now() - t0) / 1000;
    sync(reg.b, s.buildings.filter(b => b.hp > 0 && b.type !== 'road'), b => b.id, mkBuilding, (e, b) => { e.gy = footY(b.x, b.y + 8, e.width * .35); e.root.position.set(b.x, e.gy - 1, b.y + 8); e.b = b;
      if (e.port) { /* v0.82.3: opens only for friendly units that are actually moving close by, and closes shortly after they pass */ const lp = e.lp || (e.lp = new Map()); let near = false; const nowG = performance.now(); for (const u of s.units) { if (u.team !== b.team || u.hp <= 0) continue; const d = Math.hypot(u.x - b.x, u.y - b.y); if (d < 70) { const q = lp.get(u.id); if (q && Math.hypot(u.x - q.x, u.y - q.y) > .15) near = d < 44; lp.set(u.id, { x: u.x, y: u.y }); } else lp.delete(u.id); } if (near) e.hold = nowG + 700; const want = (e.hold && nowG < e.hold) ? 1 : 0; e.open += (want - e.open) * .18; if (!want && e.open < .02) e.open = 0; e.port.position.y = e.open * 3.2; } });
    sync(reg.s, s.sites, b => b.id, b => { const width = WIDTH[b.type] || Math.max(43, b.radius * 2 + 15); return { root: new Group(), width, sig: 'x', ratio: -1 }; }, (e, b) => {
      const ratio = Math.max(0, Math.min(1, b.progress / b.required)), stage = ratio < .25 ? 0 : ratio < .65 ? 1 : 2;
      if (e.stage !== stage || (stage === 1 && Math.abs(e.ratio - ratio) > .04)) {
        e.root.clear(); e.stage = stage; e.ratio = ratio;
        if (stage < 2) e.root.add(siteModel(e.width, ratio, b.type));
        else { const kind = b.gate ? 'gate' : KIT[b.type] ? (b.type === 'house' ? 'house' : KIT[b.type]) : 'cottage', p = proto(kind), inner = p.grp.clone(), sc2 = e.width / p.nat; inner.scale.set(sc2, sc2 * (.45 + .55 * (ratio - .65) / .35), sc2); e.root.add(inner); e.root.add(siteModel(e.width, .5, b.type)); }
      } else if (stage === 2) { const inner = e.root.children[0]; if (inner) { const sc2 = inner.scale.x; inner.scale.y = sc2 * (.45 + .55 * (ratio - .65) / .35); } }
      e.root.rotation.y = b.rot ? Math.PI / 2 : 0; e.root.position.set(b.x, footY(b.x, b.y + 8, e.width * .35) - 1, b.y + 8); e.site = b; e.ratio = ratio;
    });
    sync(reg.n, s.nodes, n => s.nodes.indexOf(n), n => ({ root: nodeObj(n), sig: n.amount > 0 ? 'a' : 'd', sigOf: it => (it.amount > 0 ? 'a' : 'd') }), (e, n) => { e.root.position.set(n.x, hAt(n.x, n.y + 6) - .5, n.y + 6); });
    window.sc992WorkSlots?.spread(s.units,{paused:s.cityPaused,dt:Math.min(.1,(performance.now()-(frame.spreadAt||performance.now()))/1000),valid:(x,y)=>x>0&&y>0&&x<W&&y<H&&hAt(x,y)>WL+4});frame.spreadAt=performance.now();
    sync(reg.u, s.units.filter(u => u.hp > 0), u => u.id, u => { const r = pplReady ? rigged(u.type, u.team, u.id) : null; const g = r ? r.holder : person(u.type, u.team, u.id); const root = new Group(); root.add(g); return { root, g, r, px: u.x, py: u.y, sig: u.type + pplReady, sigOf: it => it.type + pplReady }; }, (e, u) => {
      const dx = u.x - e.px, dy = u.y - e.py; const moving = dx * dx + dy * dy > .01; if (moving) { e.heading = Math.atan2(dx, dy); e.walk = 1; e.still = 0; } else { e.walk = Math.max(0, (e.walk || 0) - .1); e.still = (e.still || 0) + 1; }
      e.px = u.x; e.py = u.y; if (e.heading !== undefined) e.g.rotation.y = e.heading;
      if (e.r) { playClip(e.r, chooseClip(e.r, u, moving || e.still < 6),u._shotAt||0); const hunting=hunts.some(h=>h.u===u&&!h.a.dead);setTool(e.r,hunting?'bow':u.order?.type==='build'?'hammer':u.order?.type==='gather'?(u.order.target?.type==='tree'?'axe':'pick'):null);e.root.position.set(u.x, hAt(u.x, u.y + 2), u.y + 2); }
      else e.root.position.set(u.x, hAt(u.x, u.y + 2) + (e.walk ? Math.abs(Math.sin(time * 11 + u.id)) * 2.2 : 0), u.y + 2);
    });
    harvestTick(s);
    if (waterMat.map) waterMat.map.offset.set((time * .004) % 1, (time * .002) % 1);
    if (mixers.size) { const dtm = Math.min(.1, Math.max(.001, (performance.now() - (lastMix || performance.now())) / 1000)); lastMix = performance.now(); for (const mx of mixers) {const r=rigStates.get(mx);if(r?.spineBase)r.spine.quaternion.copy(r.spineBase);mx.update(dtm);if(r?.farmer&&r.spine){r.spineBase=r.spine.quaternion.clone();if(r.cur==='harvest_sickle')r.spine.rotateX(.22);}} if (nframe % 90 === 0) for (const mx of [...mixers]) { let n = mx.getRoot(); while (n && n !== scene) n = n.parent; if (!n) {mixers.delete(mx);rigStates.delete(mx);} } }
    decorTick(); faunaTick(); shakeTick(s); huntTick(s.cityPaused); carryTick(s.cityPaused); puffTick(); renderer.render(scene, cam); drawHud(s, v, Math.min(window.devicePixelRatio || 1, 2)); nframe++;
    if (!pending) { pending = true; queueMicrotask(grabOverlay); } // the game paints its own overlays after this call returns: copy them for the next frame
    return true;
  }
  function grabOverlay() { pending = false; if (nframe % 2 === 0) { ovx.clearRect(0, 0, ovc.width, ovc.height); ovx.drawImage(field, 0, 0, ovc.width, ovc.height); ovTex.needsUpdate = true; } }

  /* ---------- input: pointer events on #field become game coordinates; middle = pan, right-drag = rotate/tilt ---------- */
  const origCapture = field.setPointerCapture.bind(field); field.setPointerCapture = id => { try { origCapture(id); } catch (e) { } };
  let busy = false, rot = null, pan = null, swallowUntil = 0, clickAt = null;
  // Controls remain in Help; startup no longer stacks an automatic tutorial toast.
  const mk = (e, cx, cy, type) => { const init = { bubbles: true, cancelable: true, composed: true, view: window, clientX: cx, clientY: cy, screenX: e.screenX, screenY: e.screenY, button: e.button, buttons: e.buttons, ctrlKey: e.ctrlKey, shiftKey: e.shiftKey, altKey: e.altKey, metaKey: e.metaKey, detail: e.detail };
    if (type.startsWith('pointer')) return new PointerEvent(type, Object.assign(init, { pointerId: e.pointerId, pointerType: e.pointerType, isPrimary: e.isPrimary, width: e.width, height: e.height, pressure: e.pressure })); return new MouseEvent(type, init); };
  function onEv(e) {
    if (busy || e.target !== field || cv.style.display === 'none') return;
    const t = e.type, v = view(); applyCam(v);
    if (t === 'pointerdown' && e.button === 0) clickAt = { x: e.clientX, y: e.clientY };
    // Plain clicks select/command only; camera movement requires drag, keys or explicit controls.
    const now = performance.now();
    if (e.button === 1 || ((t === 'pointermove' || t === 'mousemove') && (e.buttons & 4))) {
      e.stopImmediatePropagation(); e.preventDefault();
      if (t === 'pointerdown') { pan = { g: groundAt(e.clientX, e.clientY, v) }; try { origCapture(e.pointerId); } catch (_) { } }
      else if (t === 'pointermove' && pan && pan.g) { const g = groundAt(e.clientX, e.clientY, v); if (g) { userMoved = true; tx = clamp(tx + pan.g.x - g.x, 0, W); ty = clamp(ty + pan.g.y - g.y, 0, H); pushScroll(v); } }
      else if (t === 'pointerup') pan = null;
      return;
    }
    if (t === 'pointerdown' && e.button === 2 && fauna) { try { const sel = (window.scRTSSelected || []).filter(u => u.team === 0 && u.type === 'worker' && u.hp > 0); if (sel.length) { let best = null, bd = 46; for (const a of fauna.list) { if (a.k !== 'deer' || (a.dead && !(a.meat > 0))) continue; const sp = window.sc73Screen(a.x, a.z); if (!sp) continue; const dd = Math.hypot(sp.x - e.clientX, sp.y - 10 - e.clientY); if (dd < bd) { bd = dd; best = a; } } if (best) { e.stopImmediatePropagation(); e.preventDefault(); if (best.dead) { const sh = Math.max(1, Math.round(best.meat / Math.min(3, sel.length))); let k = 0; for (const w of sel.slice(0, 3)) { if (w._meat) continue; if (carryStart(w, best, sh)) k++; } try { window.scHuntMsg && window.scHuntMsg(k ? k + ' worker(s) are carrying the meat to storage.' : 'No Keep or Granary to deliver the meat to.'); } catch (_) { } } else huntStart(best, sel); return; } } } catch (_) { } }
    if (t === 'pointerdown' && decor && window.scSpawnNode) { try { const g0 = groundAt(e.clientX, e.clientY, v); if (g0) { let best = null, bd = 22; for (const m of decor.meshes) { const n = Math.min(m.im.count, m.list.length); for (let i = 0; i < n; i++) { const it = m.list[i]; if (it.hid) continue; const d = Math.hypot(it.x - g0.x, it.z - g0.y); if (d < bd) { bd = d; best = it; } } } /* v0.83.7: any forest tree you click becomes a real, choppable tree (smaller yield than the starting trees) */ if (best && window.scSpawnNode(best.x, best.z, 'tree', 140)) best.hid = true; } } catch (_) { } }
      { const nearOwn = t === 'pointerdown' && (() => { try { for (const u of window.sc73.last.units) { if (u.team !== 0 || !(u.hp > 0)) continue; const sp = window.sc73Screen(u.x, u.y); if (sp && Math.hypot(sp.x - e.clientX, sp.y - e.clientY) < 70) return true; } } catch (_) { } return false; })(); /* v0.83.7: left-drag on the ground always moves the map; a box starts on a person or with Shift */
      const canPan = keysDown.has(' ') || !nearOwn && !(window.scBuildArmed && window.scBuildArmed()) && !window.scBoxSelectionMode && !e.shiftKey; /* v0.86.1: left-drag pans the map; a drag that STARTS on/near your people (or with Shift) draws the selection rectangle */
      if (t === 'pointerdown' && e.button === 0 && canPan) { lp = { x: e.clientX, y: e.clientY, ev: e, g: groundAt(e.clientX, e.clientY, v), moved: false }; e.stopImmediatePropagation(); try { origCapture(e.pointerId); } catch (_) { } return; }
      if (lp && t === 'pointermove') { e.stopImmediatePropagation(); if (!lp.moved && Math.hypot(e.clientX - lp.x, e.clientY - lp.y) > 8) lp.moved = true; if (lp.moved && lp.g) { const g2 = groundAt(e.clientX, e.clientY, v); if (g2) { userMoved = true; tx = clamp(tx + lp.g.x - g2.x, 0, W); ty = clamp(ty + lp.g.y - g2.y, 0, H); pushScroll(v); } } return; }
      if (lp && t === 'pointerup' && e.button === 0) { const L = lp; lp = null; if (L.moved) { e.stopImmediatePropagation(); swallowUntil = now + 400; return; }
        const gd = groundAt(L.x, L.y, v); if (gd) { const cx0 = v.rect.left + gd.x * v.rect.width / W, cy0 = v.rect.top + gd.y * v.rect.height / H; busy = true; try { field.dispatchEvent(mk(L.ev, cx0, cy0, 'pointerdown')); } finally { busy = false; } } } }
    if (t === 'pointerdown' && e.button === 2) rot = { x: e.clientX, y: e.clientY, yaw: goal.yaw, pitch: goal.pitch, moved: false, alt: e.altKey, g: groundAt(e.clientX, e.clientY, v) };
    if (rot && (t === 'pointermove' || t === 'mousemove') && (e.buttons & 2)) {
      const dx = e.clientX - rot.x, dy = e.clientY - rot.y; if (!rot.moved && Math.hypot(dx, dy) > 7) rot.moved = true;
      if (false) { const g = groundAt(e.clientX, e.clientY, v); if (g && rot.g) { userMoved = true; tx = clamp(tx + rot.g.x - g.x, 0, W); ty = clamp(ty + rot.g.y - g.y, 0, H); pushScroll(v); } } else if (rot.moved && t === 'pointermove') { goal.yaw = rig.yaw = rot.yaw - dx * .006; goal.pitch = rig.pitch = clamp(rot.pitch + dy * .004, PMIN, PMAX); }
      e.stopImmediatePropagation(); return;
    }
    if (rot && t === 'pointerup' && e.button === 2) { const moved = rot.moved; rot = null; if (moved) { e.stopImmediatePropagation(); swallowUntil = now + 400; busy = true; try { field.dispatchEvent(new PointerEvent('pointercancel', { bubbles: true, pointerId: e.pointerId })); } finally { busy = false; } return; } }
    if (now < swallowUntil && (t === 'mouseup' || t === 'contextmenu' || t === 'auxclick' || t === 'click' || t === 'mousedown')) { e.stopImmediatePropagation(); e.preventDefault(); return; }
    const g = groundAt(e.clientX, e.clientY, v); e.stopImmediatePropagation(); if (!g) return;
    const cx = v.rect.left + g.x * v.rect.width / W, cy = v.rect.top + g.y * v.rect.height / H;
    busy = true; try { field.dispatchEvent(mk(e, cx, cy, t)); } finally { busy = false; }
  }
  const EVT = ['pointerdown', 'pointermove', 'pointerup', 'mousedown', 'mouseup', 'mousemove', 'click', 'dblclick', 'contextmenu', 'auxclick'];
  for (const t of EVT) vp.addEventListener(t, onEv, true);
  /* v0.76.2: mouse wheel = zoom the 3D camera (no Ctrl needed); Shift + wheel = tilt. The game's own 2D zoom stops at 155%. */
  vp.addEventListener('wheel', e => { if (e.ctrlKey || cv.style.display === 'none') return; e.preventDefault(); e.stopImmediatePropagation(); const k = Math.sign(e.deltaY); if (e.shiftKey) goal.pitch = clamp(goal.pitch + k * .06, PMIN, PMAX); else { const v = view(), g0 = groundAt(e.clientX, e.clientY, v); zoomF = clamp(zoomF * (1 + k * .12), .22, 4.2); applyCam(v); const g1 = groundAt(e.clientX, e.clientY, v); if (g0 && g1) { tx = clamp(tx + g0.x - g1.x, 0, W); ty = clamp(ty + g0.y - g1.y, 0, H); userMoved = true; } } }, { capture: true, passive: false });

  /* camera buttons */
  const ui = document.createElement('div'); ui.id = 'sc74Cam'; ui.style.cssText = 'position:fixed;right:10px;bottom:112px;z-index:2147479000;display:flex;gap:4px;font:700 15px system-ui';
  for (const [txt, tip, fn] of [['↺', 'Rotate left', () => goal.yaw -= Math.PI / 12], ['↻', 'Rotate right', () => goal.yaw += Math.PI / 12], ['▲', 'Tilt up (more top-down)', () => goal.pitch = clamp(goal.pitch + .12, PMIN, PMAX)], ['▼', 'Tilt down (lower view)', () => goal.pitch = clamp(goal.pitch - .12, PMIN, PMAX)], ['N', 'Reset view', () => { goal.yaw = 0; goal.pitch = 55 * Math.PI / 180; }]]) {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = txt; b.title = tip; b.style.cssText = 'width:32px;height:32px;border:1px solid #c5a36a;border-radius:8px;background:#243b38;color:#f5dc9c;font:inherit;cursor:pointer'; b.addEventListener('click', e => { e.stopPropagation(); fn(); }); ui.appendChild(b);
  }
  document.body.appendChild(ui);
  const syncUi = () => { const vg = document.getElementById('sc47Vignette'); if (vg) vg.style.setProperty('display', cv.style.display !== 'none' ? 'none' : '', 'important'); ui.style.display = (cv.style.display !== 'none' && vp.getClientRects().length > 0 && vp.clientWidth > 0) ? 'none' : 'none'; }; /* v0.77.2: camera buttons removed; left-drag pans, right-drag rotates */ const uiTimer = setInterval(syncUi, 500);
  field.style.opacity = '0';

  /* ---------- v0.76 decorative forest: instanced real tree models, cosmetic only (hidden near buildings, sites, resource nodes and roads) ---------- */
  let decor = null, decorT = 0, decorFrac = 1, roadA = null, roadW = 0, decorTry = 0;
  const DQ = { high: .55, medium: .4, low: .25 };
  window.sc73DecorSample = () => { try { const m = decor && decor.meshes[0]; if (!m) return null; const n = Math.min(m.im.count, m.list.length); for (let i = 0; i < n; i++) { const it = m.list[i]; if (!it.hid) return { x: it.x, y: it.z }; } } catch (_) { } return null; };
  function decorSetQ(q) { decorFrac = DQ[q] || 1; if (decor) for (const m of decor.meshes) m.im.count = Math.ceil(m.n * decorFrac); }
  function decorBuild() {
    const kinds = ['tree_oak', 'tree_birch', 'tree_pine'].filter(k => GLB[k]); if (!kinds.length || !reg.b.size) return;
    let cx = 0, cz = 0, c = 0; for (const e of reg.b.values()) { cx += e.root.position.x; cz += e.root.position.z; c++; } cx /= c; cz /= c;
    const hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
    const items = [];
    for (let x = 30; x < W - 30; x += 42) for (let z = 30; z < H - 30; z += 42) {
      const jx = x + (hash(x, z) - .5) * 40, jz = z + (hash(z, x) - .5) * 40;
      const f = Math.sin(jx * .0034 + 1.7) * Math.sin(jz * .0046 + .3) + .5 * Math.sin(jx * .009 + jz * .0023) + .35 * Math.sin(jz * .013 - jx * .004);
      if (f < .12 || hash(jx * .7, jz * 1.3) > .72) continue;
      if (Math.hypot(jx - cx, jz - cz) < 300) continue;
      const y = hAt(jx, jz); if (y < WL + 4) continue;
      items.push({ x: jx, z: jz, y, r: hash(jx, jz) * 6.28, s: .85 + hash(jz, jx) * .55, k: Math.floor(hash(jx + 3, jz + 5) * kinds.length), h: hash(jx + 9, jz + 2), hid: false });
    }
    items.sort((a, b) => a.h - b.h);
    const dummy = new THREE.Object3D(), meshes = [];
    kinds.forEach((kind, ki) => {
      const list = items.filter(it => it.k === ki), src = GLB[kind]; src.updateMatrixWorld(true);
      src.traverse(o => {
        if (!o.isMesh) return;
        const rel = o.matrixWorld.clone(), im = new THREE.InstancedMesh(o.geometry, o.material, Math.max(1, list.length)); im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false;
        list.forEach((it, i) => { dummy.position.set(it.x, it.y, it.z); dummy.rotation.set(0, it.r, 0); dummy.scale.setScalar(it.s); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix.clone().multiply(rel)); });
        im.count = Math.ceil(list.length * decorFrac); im.instanceMatrix.needsUpdate = true; scene.add(im);
        meshes.push({ im, list, rel, n: list.length });
      });
    });
    decor = { meshes, dummy, zero: new THREE.Matrix4().makeScale(0, 0, 0) }; decorT = 0;
  }
  function decorTick() {
    const now = performance.now();
    if (!decor) { if (now - decorTry > 1000) { decorTry = now; try { decorBuild(); } catch (e) { console.warn('decor forest skipped', e); decorTry = now + 1e9; } } return; }
    if (now - decorT < 700) return; decorT = now;
    const obs = [];
    for (const e of reg.b.values()) obs.push(e.root.position.x, e.root.position.z, 38 + (e.width || 60) * .5);
    for (const e of reg.s.values()) obs.push(e.root.position.x, e.root.position.z, 52);
    for (const e of reg.n.values()) obs.push(e.root.position.x, e.root.position.z, 30);
    const rs = roadA ? roadW / W : 0;
    for (const m of decor.meshes) {
      let ch = false;
      m.list.forEach((it, i) => {
        let hide = false;
        for (let j = 0; j < obs.length; j += 3) { const dx = it.x - obs[j], dz = it.z - obs[j + 1], r = obs[j + 2]; if (dx * dx + dz * dz < r * r) { hide = true; break; } }
        if (!hide && roadA) { const px = Math.round(it.x * rs), pz = Math.round(it.z * rs); if (roadA[(pz * roadW + px) * 4 + 3] > 40) hide = true; }
        if (hide !== it.hid) {
          it.hid = hide; ch = true;
          if (hide) m.im.setMatrixAt(i, decor.zero);
          else { decor.dummy.position.set(it.x, it.y, it.z); decor.dummy.rotation.set(0, it.r, 0); decor.dummy.scale.setScalar(it.s); decor.dummy.updateMatrix(); m.im.setMatrixAt(i, decor.dummy.matrix.clone().multiply(m.rel)); }
        }
      });
      if (ch) m.im.instanceMatrix.needsUpdate = true;
    }
  }
  /* ---------- v0.83.10 ambient animals: cosmetic cows, sheep, chickens and deer that wander around the town (no gameplay effect) ---------- */
  let fauna = null, faunaTry = 0, faunaLast = 0; const hunts = [], puffs = [], hlog = []; let huntLast = 0, prevB = null, prevBAt = 0;
  function turnTo(a, target, dt, rate) { let d = target - a.m.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); const st = rate * dt; a.m.rotation.y += Math.abs(d) < st ? d : Math.sign(d) * st; }
  function gaitify(m) {
    const U = { uT: { value: 0 }, uA: { value: 0 } };
    m.traverse(o => {
      if (!(o.isMesh && o.material && !Array.isArray(o.material))) return;
      const g = o.geometry; if (!g.boundingBox) g.computeBoundingBox(); const b = g.boundingBox, sx = b.max.x - b.min.x, sz = b.max.z - b.min.z, h = b.max.y - b.min.y; if (!(h > 0)) return;
      const ax = sx >= sz ? 'x' : 'z', sd = ax === 'x' ? 'z' : 'x', belly = (b.min.y + h * .4).toFixed(4), lh = (h * .4).toFixed(4), amp = ((ax === 'x' ? sx : sz) * .09).toFixed(4), lift = (h * .05).toFixed(4);
      const mat = o.material.clone();
      mat.onBeforeCompile = sh => { sh.uniforms.uT = U.uT; sh.uniforms.uA = U.uA; sh.vertexShader = 'uniform float uT;\nuniform float uA;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat lw = clamp((' + belly + ' - position.y) / ' + lh + ', 0.0, 1.0); lw = lw * lw * (3.0 - 2.0 * lw);\nfloat gp = (position.' + ax + ' > 0.0 ? 0.0 : 3.1416) + (position.' + sd + ' > 0.0 ? 0.0 : 1.5708);\ntransformed.' + ax + ' += sin(uT + gp) * uA * lw * ' + amp + ';\ntransformed.y += max(0.0, cos(uT + gp)) * uA * lw * ' + lift + ';'); };
      mat.customProgramCacheKey = () => 'gait' + ax + belly + amp; o.material = mat;
    });
    return U;
  }
  function faunaBuild() {
    const kinds = ['cow', 'sheep', 'chicken', 'deer', 'horse'].filter(k => GLB[k]); if (!kinds.length || !reg.b.size) return;
    let cx = 0, cz = 0, c = 0; for (const e of reg.b.values()) { cx += e.root.position.x; cz += e.root.position.z; c++; } cx /= c; cz /= c;
    const hash = (a, b) => { const s = Math.sin(a * 91.7 + b * 17.3) * 43758.5453; return s - Math.floor(s); };
    const list = [], plan = [['horse', 1, 190, 320], ['deer', 4, 380, 620]];
    for (const [k, n, r0, r1] of plan) {
      if (!GLB[k]) continue;
      for (let i = 0; i < n; i++) {
        for (let t = 0; t < 30; t++) {
          const a = hash(i * 7 + k.length, t + 3) * 6.283, r = r0 + hash(t + 5, i * 3 + k.length) * (r1 - r0), x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r;
          if (x < 80 || z < 80 || x > W - 80 || z > H - 80 || hAt(x, z) < WL + 5) continue;
          const m = GLB[k].clone(); const gU = gaitify(m); m.scale.setScalar(k === 'chicken' ? 7 : 9); m.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
          m.position.set(x, hAt(x, z), z); scene.add(m);
          list.push({ m, gU, gt: 0, k, x, z, hx: x, hz: z, tx: x, tz: z, wait: hash(i, t) * 4, sp: k === 'chicken' ? 5 : k === 'deer' ? 12 : 7, ph: hash(t, i) * 6.28, off: k === 'chicken' ? Math.PI : k === 'deer' ? -Math.PI / 2 : k === 'horse' ? Math.PI / 2 : 0 });
          break;
        }
      }
    }
    fauna = { list, cx, cz }; faunaLast = performance.now();
  }
  /* v0.84: farm animals live at farms only (sheep, cows or chickens per farm, in turn); wild deer and the odd horse stay outside */
  const herds = new Map(); let herdN = 0, herdAt = 0;
  /* v0.87: crop fields for Wheat / Cornfield farms (the type is chosen in the farm's own panel) */
  const fields = new Map();
  const harvesters = new Map(); let harvestAt = 0;
  function harvestTick(s) {
    const policy=window.sc95WorkerAnimation;if(!policy||!PPL.woodland_worker_rigged)return;
    const now=performance.now();
    if(now-harvestAt>1000){harvestAt=now;
      const desired=policy.farmWorkers(s.buildings,s.farmStaff||[],id=>{const b=s.buildings.find(b=>b.id===id);return b?ftOf(b):null}),keep=new Set();
      for(const row of desired){const field=fields.get(row.farmId),b=s.buildings.find(b=>b.id===row.farmId);if(!field||field.ty==='animals'||!b)continue;keep.add(row.id);
        let e=harvesters.get(row.id);if(!e){const r=rigged('worker',0,row.id,'woodland_worker_rigged');if(!r)continue;r.farmer=true;e={...row,r,root:r.holder};scene.add(e.root);harvesters.set(row.id,e)}
        e.root.position.set(b.x+(row.slot-1)*15,hAt(b.x,b.y+68)+1.6,b.y+65+(row.slot%2)*9);e.root.rotation.y=(row.slot-1)*.25;
        playClip(e.r,row.motion);setTool(e.r,row.motion==='harvest_sickle'?'sickle':row.motion==='harvest_crop'?'bundle':null);
      }
      for(const[id,e]of harvesters)if(!keep.has(id)){scene.remove(e.root);disposeRig(e.r);harvesters.delete(id)}
    }
    for(const e of harvesters.values())e.r.mixer.timeScale=s.cityPaused?0:1;
  }
  /* v0.91: low wooden fence (posts + two rails) along a list of points, following the terrain */
  function makeFence(pts) {
    const g = new THREE.Group(), mat = new THREE.MeshStandardMaterial({ color: 0x7a5530, roughness: 1 });
    const pg = new THREE.BoxGeometry(1.3, 6, 1.3); pg.translate(0, 3, 0); const rg = new THREE.BoxGeometry(1, .9, .9);
    const segs = []; for (let i = 0; i + 1 < pts.length; i++) if (!pts[i].gap) segs.push([pts[i], pts[i + 1]]);
    const posts = new THREE.InstancedMesh(pg, mat, pts.length), rails = new THREE.InstancedMesh(rg, mat, Math.max(1, segs.length * 2)); posts.castShadow = rails.castShadow = true;
    const d = new THREE.Object3D(); let n = 0, m = 0;
    for (const p of pts) { d.position.set(p.x, hAt(p.x, p.z) - .3, p.z); d.rotation.set(0, 0, 0); d.scale.set(1, 1, 1); d.updateMatrix(); posts.setMatrixAt(n++, d.matrix); }
    for (const [a, b] of segs) { const dx = b.x - a.x, dz = b.z - a.z, L = Math.hypot(dx, dz) || 1, cx = (a.x + b.x) / 2, cz = (a.z + b.z) / 2; for (const hh of [2.3, 4.6]) { d.position.set(cx, hAt(cx, cz) + hh, cz); d.rotation.set(0, -Math.atan2(dz, dx), 0); d.scale.set(L, 1, 1); d.updateMatrix(); rails.setMatrixAt(m++, d.matrix); } }
    posts.count = n; rails.count = m; g.add(posts, rails);
    /* v0.92 gate: two tall posts, a beam and a small lantern where the fence has its opening */
    for (let i = 0; i < pts.length; i++) if (pts[i].gap && !(i > 0 && pts[i - 1].gap)) { let j = i; while (j + 1 < pts.length && pts[j].gap) j++; const a = pts[i], b = pts[Math.min(j, pts.length - 1)], gm = new THREE.MeshStandardMaterial({ color: 0x5a3d20, roughness: 1 }), L = Math.hypot(b.x - a.x, b.z - a.z) || 1;
      for (const q of [a, b]) { const po = new THREE.Mesh(new THREE.BoxGeometry(2.2, 11, 2.2), gm); po.position.set(q.x, hAt(q.x, q.z) + 5.2, q.z); po.castShadow = true; g.add(po); }
      const bx = (a.x + b.x) / 2, bz = (a.z + b.z) / 2, bm = new THREE.Mesh(new THREE.BoxGeometry(L + 2.2, 1.4, 1.6), gm); bm.position.set(bx, hAt(bx, bz) + 10.6, bz); bm.rotation.y = -Math.atan2(b.z - a.z, b.x - a.x); bm.castShadow = true; g.add(bm);
      const lm = new THREE.Mesh(new THREE.BoxGeometry(1.8, 2.4, 1.8), new THREE.MeshStandardMaterial({ color: 0xffd27a, emissive: 0xff9a2a, emissiveIntensity: .9 })); lm.position.set(bx, hAt(bx, bz) + 8.6, bz); g.add(lm); }
    return g;
  }
  function ringPts(cx, cz, r, step, gapA) { const pts = [], N = Math.max(8, Math.round(2 * Math.PI * r / step)); for (let i = 0; i <= N; i++) { const a = i / N * 6.2832; pts.push({ x: cx + Math.cos(a) * r, z: cz + Math.sin(a) * r, gap: Math.abs(Math.atan2(Math.sin(a - gapA), Math.cos(a - gapA))) < .12 }); } return pts; }
  function rectPts(cx, cz, hw, hh, step) { const pts = []; const edge = (x0, z0, x1, z1, gate) => { const L = Math.hypot(x1 - x0, z1 - z0), N = Math.max(1, Math.round(L / step)); for (let i = 0; i < N; i++) { const f = i / N; pts.push({ x: x0 + (x1 - x0) * f, z: z0 + (z1 - z0) * f, gap: !!gate && Math.abs(f - .5) < .09 }); } }; edge(cx - hw, cz - hh, cx + hw, cz - hh, true); edge(cx + hw, cz - hh, cx + hw, cz + hh); edge(cx + hw, cz + hh, cx - hw, cz + hh); edge(cx - hw, cz + hh, cx - hw, cz - hh); pts.push({ x: cx - hw, z: cz - hh, gap: false }); return pts; }
  const ftOf = b => { try { return window.scFarmType ? window.scFarmType(b) : null; } catch (_) { return null; } };
  function fieldSync(id, b, ty) {
    const cur = fields.get(id); if (cur && cur.ty === ty) return;
    if (cur) { scene.remove(cur.g); fields.delete(id); }
    if (ty !== 'wheat' && ty !== 'corn' && ty !== 'animals') return;
    if (ty === 'animals') { const ag = new THREE.Group(); ag.add(makeFence(ringPts(b.x, b.y + 8, 66, 7, -1.5708))); scene.add(ag); fields.set(id, { ty, g: ag, still: true, zone: { x: b.x, y: b.y, r: 70 } }); return; }
    const wheat = ty === 'wheat', nx = 8, nz = 5, sx = 7, sz = 7, ox = b.x - (nx - 1) * sx / 2, oz = b.y + 52, grp = new THREE.Group();
    const cy = hAt(b.x, oz + 16); if (cy < WL + 4) return;
    const soil = new THREE.Mesh(new THREE.BoxGeometry(nx * sx + 8, 1.4, nz * sz + 8), new THREE.MeshStandardMaterial({ color: 0x6b4a2b, roughness: 1 })); soil.position.set(b.x, cy + .2, oz + (nz - 1) * sz / 2); soil.receiveShadow = true; grp.add(soil);
    const geo = new THREE.BoxGeometry(1.3, 1, 1.3); geo.translate(0, .5, 0); const im = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ color: wheat ? 0xe3bb45 : 0x5fa332, roughness: .85 }), nx * nz * 4); im.castShadow = true; im.receiveShadow = true;
    const hg = new THREE.BoxGeometry(wheat ? 2.1 : 1.9, wheat ? 2.6 : 3.2, wheat ? 2.1 : 1.9); hg.translate(0, wheat ? 1.3 : 0, 0); const im2 = new THREE.InstancedMesh(hg, new THREE.MeshStandardMaterial({ color: wheat ? 0xc4912a : 0xe6c13a, roughness: .8 }), nx * nz * 4); im2.castShadow = true; const d = new THREE.Object3D(); let n = 0, rnd = (p, q) => { const v = Math.sin(p * 12.9898 + q * 78.233 + id) * 43758.5453; return v - Math.floor(v); };
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) for (let k = 0; k < 4; k++) { const x = ox + i * sx + (k % 2 ? 1.6 : -1.6) + (rnd(i, j + k) - .5) * 1.2, z = oz + j * sz + (k < 2 ? 1.6 : -1.6) + (rnd(j, i + k) - .5) * 1.2; d.position.set(x, cy + .9, z); d.scale.set(1, (wheat ? 5 : 10) + rnd(i + k, j) * (wheat ? 3 : 5), 1); d.rotation.y = rnd(i, k) * 3; const sy = d.scale.y; d.updateMatrix(); im.setMatrixAt(n, d.matrix); d.position.y = cy + .9 + sy * (wheat ? 1 : .65); d.scale.set(1, 1, 1); d.updateMatrix(); im2.setMatrixAt(n++, d.matrix); }
    grp.add(im); grp.add(im2);
    { const wood = new THREE.MeshStandardMaterial({ color: 0x6a4a2a, roughness: 1 }), sx0 = ox - 9, sz0 = oz + (nz - 1) * sz / 2, pole = new THREE.Mesh(new THREE.BoxGeometry(1.2, 17, 1.2), wood), arm = new THREE.Mesh(new THREE.BoxGeometry(13, 1.1, 1.1), wood), hat = new THREE.Mesh(new THREE.BoxGeometry(5.5, 3.2, 5.5), new THREE.MeshStandardMaterial({ color: 0x2f2a22, roughness: 1 })), body = new THREE.Mesh(new THREE.BoxGeometry(5, 7, 3), new THREE.MeshStandardMaterial({ color: wheat ? 0x8a3b2c : 0x3b5f8a, roughness: .95 }));
      pole.position.set(sx0, cy + 8.5, sz0); arm.position.set(sx0, cy + 13, sz0); hat.position.set(sx0, cy + 18.4, sz0); body.position.set(sx0, cy + 10.5, sz0); for (const m of [pole, arm, hat, body]) { m.castShadow = true; grp.add(m); }
      const hay = new THREE.MeshStandardMaterial({ color: 0xd9b44f, roughness: 1 }); for (let q = 0; q < 2; q++) { const bale = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.2, 6, 10), hay); bale.rotation.z = Math.PI / 2; bale.position.set(ox + nx * sx + 6, cy + 4.4 + q * 0, sz0 - 6 + q * 9); bale.castShadow = true; grp.add(bale); } }
    grp.add(makeFence(rectPts(b.x, oz + (nz - 1) * sz / 2, (nx * sx + 16) / 2, (nz * sz + 16) / 2, 7)));
    grp.position.set(b.x, 0, oz + (nz - 1) * sz / 2); for (const ch of grp.children) { ch.position.x -= b.x; ch.position.z -= oz + (nz - 1) * sz / 2; } scene.add(grp); fields.set(id, { ty, g: grp, ph: id * 1.7, zone: { x: b.x, y: oz + (nz - 1) * sz / 2 - 8, hw: (nx * sx + 16) / 2 + 8, hh: (nz * sz + 16) / 2 + 8 } });
  }
  /* v0.92: no building inside a farm's field or animal pen; clicking the field selects its farm */
  window.scFarmZoneHit = (type, p) => { for (const f of fields.values()) { const z = f.zone; if (!z) continue; if (z.r) { if (type !== 'road' && Math.hypot(p.x - z.x, p.y - z.y) < z.r) return true; } else if (Math.abs(p.x - z.x) < z.hw && Math.abs(p.y - z.y) < z.hh) return true; } return false; };
  window.scInFarmZone = (id, p) => { const f = fields.get(id), z = f && f.zone; if (!z) return false; return z.r ? Math.hypot(p.x - z.x, p.y - z.y) < z.r : Math.abs(p.x - z.x) < z.hw && Math.abs(p.y - z.y) < z.hh; };
  function farmTick() {
    const now = performance.now(); if (now - herdAt < 1000) return; herdAt = now;
    const farms = new Map(); for (const e of reg.b.values()) { const b = e.b; if (b && b.type === 'farm' && b.hp > 0) farms.set(b.id, b); }
    for (const [id, fl] of fields) if (!farms.has(id)) { scene.remove(fl.g); fields.delete(id); }
    for (const [id, h] of herds) if (!farms.has(id) || ftOf(farms.get(id)) !== 'animals') { for (const a of h) { scene.remove(a.m); const ix = fauna.list.indexOf(a); if (ix >= 0) fauna.list.splice(ix, 1); } herds.delete(id); }
    for (const [id, b] of farms) {
      const fty = ftOf(b); fieldSync(id, b, fty); if (fty !== 'animals') continue;
      if (herds.has(id)) continue;
      const k = ['sheep', 'cow', 'chicken'][herdN++ % 3]; if (!GLB[k]) { herds.set(id, []); continue; }
      const n = k === 'cow' ? 2 : k === 'sheep' ? 3 : 4, h = []; const hash = (p, q) => { const s = Math.sin(p * 91.7 + q * 17.3) * 43758.5453; return s - Math.floor(s); };
      for (let i = 0; i < n; i++) for (let t = 0; t < 30; t++) {
        const an = hash(i * 7 + id, t + 3) * 6.283, r = 40 + hash(t + 5, i * 3 + id) * 16, x = b.x + Math.cos(an) * r, z = b.y + 8 + Math.sin(an) * r;
        if (x < 80 || z < 80 || x > W - 80 || z > H - 80 || hAt(x, z) < WL + 5) continue;
        let clear = true; for (const e of reg.b.values()) { if (e.b && e.b.id === id) continue; const dx = x - e.root.position.x, dz = z - e.root.position.z, rr = 30 + (e.width || 60) * .5; if (dx * dx + dz * dz < rr * rr) { clear = false; break; } } if (!clear) continue;
        const m = GLB[k].clone(), gU = gaitify(m); m.scale.setScalar(k === 'chicken' ? 7 : 9); m.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); m.position.set(x, hAt(x, z), z); scene.add(m);
        const a = { m, gU, gt: 0, k, x, z, hx: b.x, hz: b.y + 8, tx: x, tz: z, wait: hash(i, t) * 4, sp: k === 'chicken' ? 5 : 7, ph: hash(t, i) * 6.28, off: k === 'chicken' ? Math.PI : 0, farm: id }; fauna.list.push(a); h.push(a); break;
      }
      herds.set(id, h);
    }
  }
  function faunaTick() {
    const now = performance.now();
    if (fauna) { try { farmTick(); } catch (e) { console.warn('farm animals skipped', e); herdAt = now + 1e9; } }
    if (!fauna) { if (now - faunaTry > 1500) { faunaTry = now; try { faunaBuild(); } catch (e) { console.warn('animals skipped', e); faunaTry = now + 1e9; } } return; }
    const dt = Math.min(.1, (now - faunaLast) / 1000); faunaLast = now;
    const obs = []; for (const e of reg.b.values()) obs.push(e.root.position.x, e.root.position.z, 34 + (e.width || 60) * .5);
    const blocked = (x, z, own) => { if (x < 80 || z < 80 || x > W - 80 || z > H - 80 || hAt(x, z) < WL + 4) return true; for (let j = 0; j < obs.length; j += 3) { const dx = x - obs[j], dz = z - obs[j + 1]; if (own && Math.abs(obs[j] - own.hx) < 6 && Math.abs(obs[j + 1] - own.hz) < 6) continue; if (dx * dx + dz * dz < obs[j + 2] * obs[j + 2]) return true; } return false; };
    for (const a of fauna.list) {
      if (a.dead) { const age = now - a.deadAt; if ((age > 14000 || (a.meat <= 0 && age > 2500)) && a.m.visible) a.m.visible = false; if (age > 100000) { a.dead = false; a.hunted = false; a.sta = 5; a.x = a.hx; a.z = a.hz; a.tx = a.x; a.tz = a.z; a.m.visible = true; a.m.rotation.set(0, a.m.rotation.y, 0); a.m.position.set(a.x, hAt(a.x, a.z), a.z); } continue; }
      if (a.k === 'deer' && a.hunted && huntFlee(a, dt, blocked, now)) continue;
      const dx = a.tx - a.x, dz = a.tz - a.z, d = Math.hypot(dx, dz);
      if (a.wait > 0) a.wait -= dt;
      else if (d < 3) { a.wait = 2 + Math.random() * 6; const ang = Math.random() * 6.283, rr = a.farm ? 40 + Math.random() * 14 : 25 + Math.random() * 70; a.tx = a.hx + Math.cos(ang) * rr; a.tz = a.hz + Math.sin(ang) * rr; if (blocked(a.tx, a.tz, a.farm ? a : null)) { a.tx = a.x; a.tz = a.z; } }
      else { const st = Math.min(d, a.sp * dt), nx = a.x + dx / d * st, nz = a.z + dz / d * st; if (blocked(nx, nz, a.farm ? a : null)) { a.tx = a.x; a.tz = a.z; a.wait = 1; } else { a.x = nx; a.z = nz; turnTo(a, Math.atan2(dx, dz) + a.off, dt, 5); } }
      a.m.position.set(a.x, hAt(a.x, a.z) + (a.wait <= 0 && d >= 3 ? Math.abs(Math.sin(now * .012 + a.ph)) * .6 : 0), a.z);
    }
    for (const a of fauna.list) { if (a.dead) continue; const mv = Math.hypot(a.x - (a.lx === undefined ? a.x : a.lx), a.z - (a.lz === undefined ? a.z : a.lz)); a.lx = a.x; a.lz = a.z; const spd = mv / Math.max(dt, .001), tg = spd > 1.5 ? 1 : 0; a.ga = (a.ga || 0) + (tg - (a.ga || 0)) * Math.min(1, dt * 8); a.gt += dt * (5 + spd * .28); if (a.gU) { a.gU.uT.value = a.gt; a.gU.uA.value = a.ga; } }
  }
  /* ---------- v0.83.13 working nodes shake and announce each hit (the audio controller listens to sc-work-hit) ---------- */
  let curNodes = null; const shakeAt = new Map(), hitAt = new Map();
  function shakeTick(s) {
    const now = performance.now(); curNodes = s.nodes;
    try {
      for (const u of s.units) { const o = u.order; if (!(u.hp > 0) || !o || o.type !== 'build' || !o.target) continue; if (Math.hypot(u.x - o.target.x, u.y - o.target.y) > (o.target.radius || 24) + 30) continue; const k = 'b' + u.id; if (now - (hitAt.get(k) || 0) < 900) continue; hitAt.set(k, now); const near = clamp(1 - Math.hypot((tx || 0) - u.x, (ty || 0) - u.y) / 650, 0, 1); window.dispatchEvent(new CustomEvent('sc-work-hit', { detail: { type: 'build', near } })); }
      const cur = new Map(); for (const b of s.buildings) if (b.hp > 0) cur.set(b.id, b);
      if (prevB && now - prevBAt < 1500) { let n = 0; for (const [id, p] of prevB) { if (cur.has(id) || p.type === 'road' || n > 2) continue; n++; const near = clamp(1 - Math.hypot((tx || 0) - p.x, (ty || 0) - p.y) / 650, 0, 1); window.dispatchEvent(new CustomEvent('sc-work-hit', { detail: { type: 'collapse', near } })); } }
      prevB = cur; prevBAt = now;
    } catch (_) { }
    for (const u of s.units) {
      const o = u.order; if (u.hp <= 0 || !o || o.type !== 'gather' || !o.target || o.target.type === undefined) continue;
      const tg = o.target, ix = s.nodes.findIndex(n => n.x === tg.x && n.y === tg.y), nd = ix >= 0 ? s.nodes[ix] : null; if (!nd || !(nd.amount > 0)) continue;
      if (Math.hypot(u.x - nd.x, u.y - nd.y) > (nd.radius || 20) + 26) continue;
      const k = ix; shakeAt.set(k, now);
      if (now - (hitAt.get(k) || 0) > 950) { hitAt.set(k, now); const near = clamp(1 - Math.hypot((tx || 0) - nd.x, (ty || 0) - nd.y) / 650, 0, 1); window.dispatchEvent(new CustomEvent('sc-work-hit', { detail: { type: nd.type, near } })); try { hitFx(nd); } catch (_) { } }
    }
    for (const [k, e] of reg.n) {
      const t = shakeAt.get(k), on = t !== undefined && now - t < 450; if (!on && !e.shaking) continue;
      const nd = s.nodes[k]; if (!on) { e.root.rotation.set(0, 0, 0); e.root.scale.setScalar(1); e.shaking = false; continue; }
      e.shaking = true; const ph = now * .035;
      if (nd && nd.type === 'tree') { e.root.rotation.z = Math.sin(ph) * .05; e.root.rotation.x = Math.cos(ph * .8) * .03; }
      else e.root.scale.setScalar(1 + Math.abs(Math.sin(ph * 1.4)) * .04);
    }
  }
/* ---------- v0.83.15 deer hunting: right-click a deer with workers selected; deer flee, tire, and a kill gives food ---------- */
  function dust(x, z, n) { for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new SphereGeometry(1.6, 6, 5), new THREE.MeshBasicMaterial({ color: 0xcbb98f, transparent: true, opacity: .5, depthWrite: false })); m.position.set(x + (Math.random() - .5) * 6, hAt(x, z) + 1, z + (Math.random() - .5) * 6); scene.add(m); puffs.push({ m, t: 0, vy: 6 + Math.random() * 4, vx: (Math.random() - .5) * 8, vz: (Math.random() - .5) * 8 }); } }
  /* v0.93: chips fly off a rock / gold vein / tree each time a worker's tool hits it */
  const chips = [], chipGeo = new THREE.BoxGeometry(1, 1, 1);
  const chipCol = { gold: 0xffd45a, tree: 0x8a6a3a }, chipMats = {};
  function hitFx(nd) { const x = nd.x, z = nd.y + 6, y = hAt(x, z) + (nd.type === 'tree' ? 9 : 7), ty = nd.type === 'gold' ? 'gold' : nd.type === 'tree' ? 'tree' : 'stone', N = ty === 'gold' ? 10 : 7; const col = chipCol[ty] || 0x8d8d86; for (let i = 0; i < N; i++) { const mat = new THREE.MeshBasicMaterial({ color: ty === 'gold' && i % 2 ? 0xfff0a0 : col, transparent: true, depthWrite: false }); const m = new THREE.Mesh(chipGeo, mat), s = .7 + Math.random() * 1.1; m.scale.set(s, s * (ty === 'tree' ? 2.2 : 1), s); m.position.set(x + (Math.random() - .5) * 6, y, z + (Math.random() - .5) * 6); scene.add(m); chips.push({ m, t: 0, ttl: .65 + Math.random() * .4, vx: (Math.random() - .5) * 30, vy: 16 + Math.random() * 16, vz: (Math.random() - .5) * 30, sp: (Math.random() - .5) * 14 }); } if (ty !== 'tree') dust(x, z, 2); }
  function chipTick(dt) { for (let i = chips.length - 1; i >= 0; i--) { const c = chips[i]; c.t += dt; c.vy -= 70 * dt; c.m.position.x += c.vx * dt; c.m.position.y += c.vy * dt; c.m.position.z += c.vz * dt; c.m.rotation.x += c.sp * dt; c.m.rotation.z += c.sp * dt * .7; c.m.material.opacity = Math.max(0, 1 - c.t / c.ttl); if (c.t >= c.ttl) { scene.remove(c.m); c.m.material.dispose(); chips.splice(i, 1); } } }
  function puffTick() { const now = performance.now(), dt = Math.min(.1, (now - (puffTick.l || now)) / 1000); puffTick.l = now; chipTick(dt); for (let i = puffs.length - 1; i >= 0; i--) { const p = puffs[i]; p.t += dt; p.m.position.x += p.vx * dt; p.m.position.z += p.vz * dt; p.m.position.y += p.vy * dt * .5; const k = p.t / .9; p.m.scale.setScalar(1 + k * 2.2); p.m.material.opacity = .5 * Math.max(0, 1 - k); if (k >= 1) { scene.remove(p.m); p.m.geometry.dispose(); p.m.material.dispose(); puffs.splice(i, 1); } } }
  function huntStart(a, workers) {
    let n = 0; for (const u of workers.slice(0, 3)) { const old = hunts.findIndex(h => h.u === u); if (old >= 0) hunts.splice(old, 1); const o = { type: 'move', x: a.x, y: a.z }; u.order = o; u.target = null; hunts.push({ u, a, o, t: 0, hitAt: 0 }); n++; }
    a.hunted = true; if (a.sta === undefined || a.sta <= 0) a.sta = 4; if (a.hp === undefined) a.hp = 3; try { window.scHuntMsg && window.scHuntMsg(n + ' worker(s) are hunting the deer. It takes 3 hits.'); } catch (_) { }
  }
  const carries = [];
  function carryStart(u, a, share) {
    let best = null, bd = 1e9; for (const b of (window.scHoverBuildings || [])) { if (!b || b.hp <= 0 || b.team !== 0 || (b.type !== 'granary' && b.type !== 'keep')) continue; const d = Math.hypot(b.x - u.x, b.y - u.y) - (b.type === 'granary' ? 150 : 0); if (d < bd) { bd = d; best = b; } }
    if (!best || !u || !(u.hp > 0)) return false;
    const prop = new THREE.Mesh(new THREE.SphereGeometry(1,8,6), new THREE.MeshStandardMaterial({ color: 0x99764d, roughness: .95 }));prop.scale.set(3.2,2.1,2.2); prop.castShadow = true; scene.add(prop);
    const o = { type: 'move', x: best.x, y: best.y + 42 }; u.order = o; u.target = null; a.meat = Math.max(0, (a.meat || 0) - (share || 18)); u._meat = true; carries.push({ u, o, prop, t: 0, food: share || 18, to: best }); return true;
  }
  function carryTick(paused=false) {
    const now = performance.now(); for (const [, fl] of fields) { if (fl.still) continue; fl.g.rotation.z = Math.sin(now * .0016 + fl.ph) * .018; fl.g.rotation.x = Math.cos(now * .0013 + fl.ph) * .012; } /* v0.88: crops sway in the wind */
    const dt = Math.min(.1, (now - (carryTick.l || now)) / 1000); carryTick.l = now;
    for (let i = carries.length - 1; i >= 0; i--) {
      const c = carries[i], u = c.u; if(!paused)c.t += dt;
      const oo = u.order, done = Math.hypot(u.x - c.to.x, u.y - c.to.y) < 62 || c.t > 60 || !(u.hp > 0) || (oo && oo !== c.o && oo.type !== 'move');
      const e=reg.u.get(u.id),r=e?.r;if(r?.leftHand&&r?.rightHand){e.root.updateWorldMatrix(true,true);const left=r.leftHand.getWorldPosition(new THREE.Vector3()),right=r.rightHand.getWorldPosition(new THREE.Vector3());c.prop.position.copy(left.add(right).multiplyScalar(.5));c.prop.position.y+=.6;c.prop.rotation.y=e.g.rotation.y;}else if(e){c.prop.position.copy(e.root.position);c.prop.position.y+=11;c.prop.rotation.y=e.g.rotation.y;}else c.prop.position.set(u.x,hAt(u.x,u.y)+11,u.y+2);
      if (u.order !== c.o && !done) u.order = c.o;
      if (done&&!paused) { scene.remove(c.prop);c.prop.geometry.dispose();c.prop.material.dispose(); u._meat = false; if (u.order === c.o) u.order = null; carries.splice(i, 1); if (u.hp > 0) { try { window.scHuntFood && window.scHuntFood(c.food); } catch (_) { } } }
    }
  }
  function huntKill(a, hunter) {
    a.dead = true; a.meat = 18; a.deadAt = performance.now(); a.hunted = false; a.m.rotation.set(0, a.m.rotation.y, 0); a.m.rotateX(1.5); a.m.position.y = hAt(a.x, a.z) + 2; dust(a.x, a.z, 5);
    { const hs = hunts.filter(h => h.a === a && h.u.hp > 0).map(h => h.u); if (hunter && hs.indexOf(hunter) < 0) hs.push(hunter); const sh = Math.max(1, Math.round(18 / Math.max(1, hs.length))); let ok = 0; for (const w of hs) if (carryStart(w, a, sh)) ok++; if (!ok) { try { window.scHuntFood && window.scHuntFood(18); } catch (_) { } } }
  }
  function deerBars(g, v) {
    if (!fauna) return; for (const a of fauna.list) { if (a.k !== 'deer' || a.dead || a.hp === undefined || a.hp >= 3 && !a.hunted) continue; const p = proj(a.x, hAt(a.x, a.z) + 17, a.z, v); if (!p) continue; const w = Math.max(22, 30 * p.f), x = p.x - w / 2, y = p.y; g.globalAlpha = 1; g.fillStyle = '#382f2b'; g.fillRect(x - 1, y - 1, w + 2, 7); g.fillStyle = '#d65a3c'; g.fillRect(x, y, w * Math.max(0, a.hp / 3), 5); }
  }
  function huntFlee(a, dt, blocked, now) {
    let nu = null, nd = 1e9; for (const h of hunts) if (h.a === a && h.u.hp > 0) { const d = Math.hypot(h.u.x - a.x, h.u.y - a.z); if (d < nd) { nd = d; nu = h.u; } }
    if (!nu) { if (a.fleeT && now < a.fleeT) { nu = { x: a.fleeX, y: a.fleeY, speed: 40 }; nd = Math.hypot(nu.x - a.x, nu.y - a.z); } else { a.hunted = false; a.sta = 5; return false; } }
    if (nd >= 95) return false;
    const base = nu.speed || 40; let sp; if (a.sta > 0) { a.sta -= dt * 2.5; sp = base * .85; } /* owner: shorten the fast pursuit phase to about40% */ else sp = base * .4;
    const dx = a.x - nu.x, dz = a.z - nu.y, d = Math.max(1, Math.hypot(dx, dz)), ux = dx / d, uz = dz / d;
    if (a.hvx === undefined) { a.hvx = ux; a.hvz = uz; }
    const kk = Math.min(1, dt * 4); a.hvx += (ux - a.hvx) * kk; a.hvz += (uz - a.hvz) * kk; { const hl = Math.max(1e-3, Math.hypot(a.hvx, a.hvz)); a.hvx /= hl; a.hvz /= hl; }
    let mx = a.hvx, mz = a.hvz, nx = a.x + mx * sp * dt, nz = a.z + mz * sp * dt, ok = !blocked(nx, nz);
    if (!ok) { const sg = a.tsg || (a.tsg = Math.random() < .5 ? 1 : -1); for (const t of [.7, 1.4, 2.1]) { const c = Math.cos(t * sg), s = Math.sin(t * sg), x2 = a.hvx * c - a.hvz * s, z2 = a.hvx * s + a.hvz * c; nx = a.x + x2 * sp * dt; nz = a.z + z2 * sp * dt; if (!blocked(nx, nz)) { mx = x2; mz = z2; a.hvx = x2; a.hvz = z2; ok = true; break; } } if (!ok) return true; }
    a.x = nx; a.z = nz; a.tx = nx; a.tz = nz; a.wait = 1; turnTo(a, Math.atan2(mx, mz) + a.off, dt, 9);
    a.m.position.set(a.x, hAt(a.x, a.z) + Math.abs(Math.sin(now * .02 + a.ph)) * 1.4, a.z);
    if (now - (a.dustAt || 0) > 260) { a.dustAt = now; dust(a.x, a.z, 1); }
    return true;
  }
  function huntTick(paused=false) {
    const now = performance.now(), dt = Math.min(.1, (now - (huntTick.l || now)) / 1000); huntTick.l = now;if(paused)return;
    for (let i = hunts.length - 1; i >= 0; i--) {
      const h = hunts[i], u = h.u, a = h.a; h.t += dt;
      const oo = u.order, userCmd = oo && oo !== h.o && (oo.type !== 'move' || Math.hypot(oo.x - a.x, oo.y - a.z) > 80);
      if (!(u.hp > 0) || a.dead || h.t > 120 || userCmd) { if(h.arrow){scene.remove(h.arrow.g);h.arrow.g.traverse(m=>{if(m.isMesh){m.geometry.dispose();m.material.dispose()}});h.arrow=null;}u._aiming=false;u._shootUntil=0;hlog.push([userCmd ? 'user' : a.dead ? 'dead' : h.t > 120 ? 'time' : 'hp', Math.round(now)]); if (hlog.length > 20) hlog.shift(); hunts.splice(i, 1); continue; }
      if (u.order !== h.o) u.order = h.o; h.o.x = a.x; h.o.y = a.z; u.target = null;
      const hd = Math.hypot(u.x - a.x, u.y - a.z); if (hd < 70) h.near = (h.near || 0) + dt; else h.near = 0; /* v0.86.2: cornered deer at the water: close enough for 2.5 s counts as a hit */
      const eligible=hd<22||h.near>2.5&&hd<70;
      if(!h.aimAt&&eligible&&now-h.hitAt>800){h.aimAt=now;h.aimAge=0;u._aiming=true;u._shotAt=now;u._shootUntil=now+1450;const e=reg.u.get(u.id);if(e)e.heading=Math.atan2(a.x-u.x,a.z-u.y);}
      if(h.aimAt){h.o.x=u.x;h.o.y=u.y;h.aimAge+=dt;const age=h.aimAge*1000;
        if(age>=900&&!h.arrow){const g=new Group(),wood=new THREE.MeshBasicMaterial({color:0xb38a51}),shaft=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,6,5),wood),tip=new THREE.Mesh(new THREE.ConeGeometry(.42,1.3,5),new THREE.MeshBasicMaterial({color:0xd9d3bb}));shaft.rotation.x=Math.PI/2;tip.rotation.x=Math.PI/2;tip.position.z=3.5;g.add(shaft,tip);const r=reg.u.get(u.id)?.r;const from=r?.leftHand?r.leftHand.getWorldPosition(new THREE.Vector3()):new THREE.Vector3(u.x,hAt(u.x,u.y)+14,u.y+2);h.arrow={g,from};scene.add(g);window.dispatchEvent(new CustomEvent('sc-hunt-arrow',{detail:{workerId:u.id}}));}
        if(h.arrow){const to=new THREE.Vector3(a.x,hAt(a.x,a.z)+8,a.z),t=clamp((age-900)/220,0,1);h.arrow.g.position.copy(h.arrow.from).lerp(to,t);h.arrow.g.lookAt(to);}
      }
      if(h.aimAt&&h.aimAge>=1.12){h.near=0;h.aimAt=0;u._aiming=false;if(h.arrow){scene.remove(h.arrow.g);h.arrow.g.traverse(m=>{if(m.isMesh){m.geometry.dispose();m.material.dispose()}});h.arrow=null;}

        h.hitAt = now; u._hit = now; a.hp = (a.hp === undefined ? 3 : a.hp) - 1; a.sta = Math.max(a.sta || 0, 3.5); a.fleeT = now + 5000; a.fleeX = u.x; a.fleeY = u.y; a.hunted = true; dust(a.x, a.z, 2);
        try { window.dispatchEvent(new CustomEvent('sc-work-hit', { detail: { type: 'tree', near: clamp(1 - Math.hypot((tx || 0) - a.x, (ty || 0) - a.z) / 650, .3, 1) } })); } catch (_) { }
        if (a.hp <= 0) { huntKill(a, u); for (let j = hunts.length - 1; j >= 0; j--) if (hunts[j].a === a) { const other=hunts[j];if(other.arrow){scene.remove(other.arrow.g);other.arrow.g.traverse(m=>{if(m.isMesh){m.geometry.dispose();m.material.dispose()}});other.arrow=null;}other.u._aiming=false;other.u._shootUntil=0; if (hunts[j].u.order === hunts[j].o && !hunts[j].u._meat) hunts[j].u.order = null; hunts.splice(j, 1); } break; }
      }
    }
  }
  function setVisible(vis) { cv.style.display = vis ? 'block' : 'none'; ov.style.display = vis ? 'block' : 'none'; field.style.opacity = vis ? '0' : ''; syncUi(); }
  window.sc73HeightAt = hAt; window.sc73Hunt = { fauna: () => fauna, hunts, log: hlog, herds, carries, fields, nodes: () => curNodes, hitFx };
  window.sc95Workers={harvesters,rigStates};
  window.sc73Screen = (x, y) => { const v = view(), p = proj(x, hAt(x, y), y, v); return p ? { x: v.vr.left + p.x, y: v.vr.top + p.y } : null; };
  return { frame, focus(x, y) { tx = clamp(x, 0, W); ty = clamp(y, 0, H); userMoved = true; }, setVisible, dispose() { for(const r of rigStates.values()) disposeRig(r); harvesters.clear(); clearInterval(uiTimer); for (const t of EVT) vp.removeEventListener(t, onEv, true); ui.remove(); ov.remove(); field.style.opacity = ''; renderer.dispose(); cv.remove(); }, stats: () => ({ b: reg.b.size, n: reg.n.size, u: reg.u.size, s: reg.s.size }), renderer, debug: { rmc, U, gcv, ovc, field, get t() { return [tx, ty, lastSL, lastST, lastScale, centredOn, initUntil, performance.now()]; }, reg, rig, goal, scene, renderer, hAt, groundAt: (x, y) => groundAt(x, y, view()), cam } };
}
