/* Shattered Crowns v0.73 — real-3D layer for the live game (Three.js, MIT).
   The 3D canvas sits behind the transparent 2D #field canvas. A fixed oblique orthographic camera maps
   game pixel (x,y) to world (X=x, Z=y/sin(PHI)), so every existing coordinate, click and UI overlay keeps working. */
import { makeKit } from './kit.js';
export function startGame3D(THREE, o) {
  const { viewport, field, W, H } = o;
  const kit = makeKit(THREE, { glb: o.glb });
  const { MAT, Parts, BUILD, GLB, treeGeo, cyl, boxG } = kit;
  for (const k of Object.keys(GLB)) if (!/^house_/.test(k)) BUILD[k] = () => ({ name: k, r: GLB[k].userData.r, glb: k }); // a Meshy model named after a kit type replaces it
  const { WebGLRenderer, Scene, OrthographicCamera, Vector3, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, ShadowMaterial, PlaneGeometry, CanvasTexture,
    SRGBColorSpace, DirectionalLight, HemisphereLight, PCFSoftShadowMap, ACESFilmicToneMapping, IcosahedronGeometry, SphereGeometry, ConeGeometry, Box3, DoubleSide } = THREE;
  const PHI = 52 * Math.PI / 180, SIN = Math.sin(PHI), COS = Math.cos(PHI);
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0, 0); renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFSoftShadowMap;
  renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0; renderer.outputColorSpace = SRGBColorSpace;
  const cv = renderer.domElement; cv.id = 'sc73Gl'; cv.style.cssText = 'position:fixed;pointer-events:none;z-index:0;display:block';
  viewport.insertBefore(cv, viewport.firstChild); const fp = field.parentElement; fp.style.position = 'relative'; fp.style.zIndex = '1'; fp.style.background = 'transparent'; field.style.background = 'transparent';
  const scene = new Scene();
  const hemi = new HemisphereLight(0xdfeaff, 0x7a7a52, 1.0), sun = new DirectionalLight(0xfff1d8, 2.7);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0005; sun.shadow.normalBias = .6; scene.add(hemi, sun, sun.target);
  const cam = new OrthographicCamera(-100, 100, 100, -100, 1, 6000);

  /* ground: the game's own 2D terrain (river, sea, bridge, roads) painted once, then lit 3D objects stand on it */
  const gcv = document.createElement('canvas'); gcv.width = W; gcv.height = H; const gtex = new CanvasTexture(gcv); gtex.colorSpace = SRGBColorSpace; gtex.anisotropy = 8;
  const gGeo = new PlaneGeometry(W, H / SIN); gGeo.rotateX(-Math.PI / 2);
  const ground = new Mesh(gGeo, new MeshBasicMaterial({ map: gtex, toneMapped: false })); ground.position.set(W / 2, 0, H / (2 * SIN)); scene.add(ground);
  const shadowPlane = new Mesh(gGeo, new ShadowMaterial({ opacity: .32 })); shadowPlane.position.set(W / 2, .3, H / (2 * SIN)); shadowPlane.receiveShadow = true; scene.add(shadowPlane);
  let groundKey = '';
  function captureGround(s, ctx) {
    const roads = s.buildings.filter(b => b.hp > 0 && b.type === 'road');
    const key = [s.biome, roads.length, roads.reduce((a, b) => a + b.x * 3 + b.y, 0) | 0, window.sc54Bridge?.ready?.() ? 1 : 0, window.sc47GrassReady ? 1 : 0, window.sc26WorldRenderer?.ready?.() ? 1 : 0].join('|');
    if (key === groundKey) return;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    const done = window.sc26WorldRenderer.render(ctx, { W, H, buildings: roads, nodes: [], units: [], sites: [], selected: [], inspected: null, visualTime: 0, running: false, biome: s.biome, labels: false, combat: false });
    if (done) { const g = gcv.getContext('2d'); g.clearRect(0, 0, W, H); g.drawImage(field, 0, 0); gtex.needsUpdate = true; groundKey = key; }
    ctx.clearRect(0, 0, W, H); ctx.restore();
  }

  /* ---------- sizes (screen pixels, same table as the 2D renderer) ---------- */
  const WIDTH = { keep: 115, house: 59, market: 82, wall: 74, fortress: 100, tower: 58, well: 38, garden: 40, plaza: 44, clinic: 48, bakery: 52, granary: 70, farm: 66, fishery: 66, lumberyard: 65, theater: 72, school: 66, chapel: 62, workshop: 64, loadingyard: 64, shipyard: 92 };
  const KIT = { keep: 'keep', fortress: 'keep', house: 'house', market: 'market', wall: 'wallseg', tower: 'tower', well: 'well', garden: 'garden', plaza: 'plaza', clinic: 'cottage', bakery: 'bakery', granary: 'granary', farm: 'farm', fishery: 'dock', lumberyard: 'lumberyard', theater: 'longhouse', school: 'chapel', chapel: 'chapel', workshop: 'workshop', loadingyard: 'granary', shipyard: 'dock' };
  const HOUSES = ['house', 'house_a', 'house_b'];
  const protoCache = new Map();
  function proto(kind) {
    let p = protoCache.get(kind); if (p) return p;
    const P = new Parts(), info = BUILD[kind](P), grp = P.build(); if (info.glb) grp.add(GLB[info.glb].clone());
    const box = new Box3().setFromObject(grp), size = box.getSize(new Vector3());
    p = { grp, nat: Math.max(size.x, size.z, 1), h: size.y, info }; protoCache.set(kind, p); return p;
  }
  const kitOf = b => b.type === 'house' ? (GLB.house_a || GLB.house_b ? HOUSES.filter(k => k === 'house' || GLB[k])[b.id % (1 + (GLB.house_a ? 1 : 0) + (GLB.house_b ? 1 : 0))] : 'house') : (KIT[b.type] || 'cottage');
  const px = b => b.type === 'keep' && b.team === 0 && b.max < 1500 && (window.scSmallKeep || window.scCampaign?.status().scenario === 'city') ? 80 : (WIDTH[b.type] || 52);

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
  function nodeObj(n) {
    const g = new Group();
    if (n.amount <= 0) { const m = new Mesh(n.type === 'tree' ? stumpGeo : rockGeo, n.type === 'tree' ? MAT.wood : rockMat); if (n.type !== 'tree') m.scale.set(7, 4, 7); m.position.y = 2; m.castShadow = true; g.add(m); return g; }
    if (n.type === 'tree') {
      const m = new Mesh(trees[Math.abs(Math.round(n.x + n.y)) % 3], MAT.foliage); const s = 8.5 + (Math.abs(Math.round(n.x * 7 + n.y)) % 5) * .5; m.scale.setScalar(s); m.rotation.y = n.x; m.castShadow = true; m.receiveShadow = true; g.add(m);
    } else {
      const m = new Mesh(rockGeo, rockMat); m.scale.set(15, 12, 13); m.position.y = 5; m.castShadow = true; m.receiveShadow = true; g.add(m);
      const m2 = new Mesh(rockGeo, rockMat); m2.scale.set(8, 6, 8); m2.position.set(12, 2.5, 4); m2.castShadow = true; g.add(m2);
      if (n.type === 'gold') for (const [x, z, s] of [[-4, 6, 4.2], [3, 8, 3.4], [-9, 1, 3], [5, -3, 3.6]]) { const gm = new Mesh(rockGeo, goldMat); gm.scale.set(s, s * .9, s); gm.position.set(x, 8 + z * .2, z); gm.castShadow = true; g.add(gm); }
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
    const g = P.build(); g.scale.setScalar(24); peopleProto[key] = g; return g.clone();
  }

  /* ---------- scene sync ---------- */
  const reg = { b: new Map(), n: new Map(), s: new Map(), u: new Map() };
  function sync(map, items, keyOf, make, update) {
    const seen = new Set();
    for (const it of items) { const k = keyOf(it); seen.add(k); let e = map.get(k); if (e && e.sig !== (e.sigOf ? e.sigOf(it) : e.sig)) { scene.remove(e.root); e = null; map.delete(k); } if (!e) { e = make(it); if (!e) continue; map.set(k, e); scene.add(e.root); } update(e, it); }
    for (const [k, e] of map) if (!seen.has(k)) { scene.remove(e.root); map.delete(k); }
  }
  const zOf = y => y / SIN;
  function mkBuilding(b) {
    const kind = kitOf(b), p = proto(kind), width = px(b), root = new Group(), inner = p.grp.clone(), s = width / p.nat; inner.scale.setScalar(s); root.add(inner);
    const e = { root, inner, hPx: p.h * s, width, ratio: 1, sigOf: it => (it.type + kindKey(it)) }; e.sig = b.type + kindKey(b); e.smoke = p.info.smoke ? p.info.smoke.clone().multiplyScalar(s) : null; return e;
  }
  const kindKey = b => (b.type === 'keep' ? px(b) : '') + (b.type === 'house' ? kitOf(b) : '');
  const t0 = performance.now();
  let selectedRings = [];
  function frame(ctx, s) {
    const rect = field.getBoundingClientRect(), vrect = viewport.getBoundingClientRect(), scale = rect.width / W;
    const vw = viewport.clientWidth, vh = viewport.clientHeight; if (!vw || !vh) return false;
    captureGround(s, ctx);
    const left = (vrect.left - rect.left) / scale, top = (vrect.top - rect.top) / scale, gw = vw / scale, gh = vh / scale;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5); const pw = Math.round(vw * dpr), ph = Math.round(vh * dpr);
    if (cv.width !== pw || cv.height !== ph) renderer.setSize(vw, vh, false), renderer.setPixelRatio(1), renderer.setSize(pw, ph, false);
    cv.style.width = vw + 'px'; cv.style.height = vh + 'px'; cv.style.left = vrect.left + 'px'; cv.style.top = vrect.top + 'px';
    const cx = left + gw / 2, cy = top + gh / 2, tz = zOf(cy);
    cam.left = -gw / 2; cam.right = gw / 2; cam.top = gh / 2; cam.bottom = -gh / 2; cam.position.set(cx, SIN * 2500, tz + COS * 2500); cam.lookAt(cx, 0, tz); cam.updateProjectionMatrix();
    sun.position.set(cx - 700, 1500, tz + 600); sun.target.position.set(cx, 0, tz); const sc = sun.shadow.camera, ext = Math.max(gw, gh / SIN) * .75; sc.left = -ext; sc.right = ext; sc.top = ext; sc.bottom = -ext; sc.near = 100; sc.far = 4000; sc.updateProjectionMatrix();
    const time = (performance.now() - t0) / 1000;

    sync(reg.b, s.buildings.filter(b => b.hp > 0 && b.type !== 'road'), b => b.id, mkBuilding, (e, b) => { e.root.position.set(b.x, 0, zOf(b.y + 8)); e.b = b; });
    sync(reg.s, s.sites, b => b.id, b => { const width = WIDTH[b.type] || Math.max(43, b.radius * 2 + 15); return { root: new Group(), width, sig: 'x', ratio: -1 }; }, (e, b) => {
      const ratio = Math.max(0, Math.min(1, b.progress / b.required)), stage = ratio < .25 ? 0 : ratio < .65 ? 1 : 2;
      if (e.stage !== stage || (stage === 1 && Math.abs(e.ratio - ratio) > .04)) {
        e.root.clear(); e.stage = stage; e.ratio = ratio;
        if (stage < 2) e.root.add(siteModel(e.width, ratio, b.type));
        else { const kind = KIT[b.type] ? (b.type === 'house' ? 'house' : KIT[b.type]) : 'cottage', p = proto(kind), inner = p.grp.clone(), sc2 = e.width / p.nat; inner.scale.set(sc2, sc2 * (.45 + .55 * (ratio - .65) / .35), sc2); e.root.add(inner); e.root.add(siteModel(e.width, .5, b.type)); }
      } else if (stage === 2) { const inner = e.root.children[0]; if (inner) { const sc2 = inner.scale.x; inner.scale.y = sc2 * (.45 + .55 * (ratio - .65) / .35); } }
      e.root.position.set(b.x, 0, zOf(b.y + 8)); e.site = b; e.ratio = ratio;
    });
    sync(reg.n, s.nodes, n => s.nodes.indexOf(n), n => ({ root: nodeObj(n), sig: n.amount > 0 ? 'a' : 'd', sigOf: it => (it.amount > 0 ? 'a' : 'd') }), (e, n) => { e.root.position.set(n.x, 0, zOf(n.y + 6)); });
    sync(reg.u, s.units.filter(u => u.hp > 0), u => u.id, u => { const g = person(u.type, u.team, u.id); const root = new Group(); root.add(g); return { root, g, px: u.x, py: u.y, sig: u.type }; }, (e, u) => {
      const dx = u.x - e.px, dy = u.y - e.py; if (dx * dx + dy * dy > .01) { e.heading = Math.atan2(dx, dy * 1 / SIN * 0 + dy); e.walk = 1; } else e.walk = Math.max(0, (e.walk || 0) - .1);
      e.px = u.x; e.py = u.y; if (e.heading !== undefined) e.g.rotation.y = e.heading;
      e.root.position.set(u.x, (e.walk ? Math.abs(Math.sin(time * 11 + u.id)) * 2.2 : 0), zOf(u.y + 2));
    });
    for (const e of reg.b.values()) if (e.smoke && !e.puff) e.puff = true;
    renderer.render(scene, cam);
    drawExtras(ctx, s);
    return true;
  }

  function drawExtras(g, s) {
    const bar = (b, y, width) => { if (!(b.hp < b.max || s.combat || s.selected?.includes(b) || s.inspected === b)) return; g.save(); g.fillStyle = '#382f2b'; g.fillRect(b.x - width / 2, y, width, 4); g.fillStyle = b.team === 1 ? '#d47964' : b.hp / b.max > .4 ? '#9fc97b' : '#e6b16f'; g.fillRect(b.x - width / 2, y, width * Math.max(0, Math.min(1, b.hp / b.max)), 4); g.restore(); };
    const text = (str, x, y) => { g.font = '600 10px system-ui'; g.textAlign = 'center'; g.lineWidth = 3; g.strokeStyle = '#243d32'; g.strokeText(str, x, y); g.fillStyle = '#f6e7c8'; g.fillText(str, x, y); };
    for (const e of reg.b.values()) { const b = e.b; if (!b) continue; const top = b.y + 8 - e.hPx * COS; bar(b, top - 8, Math.min(60, e.width)); if (b.team === 1) { g.save(); const x = b.x + e.width * .3, y = top; g.strokeStyle = '#b99864'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - 14); g.stroke(); g.fillStyle = '#c15f4d'; g.beginPath(); g.moveTo(x, y - 14); g.lineTo(x + 11, y - 11); g.lineTo(x, y - 7); g.fill(); g.restore(); } if (s.labels) text(b.type.toUpperCase(), b.x, b.y + 26); }
    for (const e of reg.s.values()) { const b = e.site; if (!b) continue; g.fillStyle = '#253e31'; g.fillRect(b.x - 21, b.y + 18, 42, 3); g.fillStyle = '#d6bb7b'; g.fillRect(b.x - 21, b.y + 18, 42 * e.ratio, 3); text(Math.floor(e.ratio * 100) + '%', b.x, b.y + 32); }
    for (const u of s.units) { if (u.hp <= 0) continue; bar(u, u.y - 31, 28); if (u.team === 1) { g.save(); g.strokeStyle = '#d47964'; g.lineWidth = 2; g.beginPath(); g.ellipse(u.x, u.y + 3, 7, 3, 0, 0, Math.PI * 2); g.stroke(); g.restore(); } }
    g.strokeStyle = '#ffe5a1'; g.lineWidth = 1.5; for (const u of s.selected) { g.beginPath(); g.ellipse(u.x, u.y + 3, u.radius + 5, 6, 0, 0, Math.PI * 2); g.stroke(); }
    if (s.inspected) { g.lineWidth = 2; g.beginPath(); g.ellipse(s.inspected.x, s.inspected.y + 8, s.inspected.radius + 6, 10, 0, 0, Math.PI * 2); g.stroke(); }
  }
  function setVisible(v) { cv.style.display = v ? 'block' : 'none'; }
  return { frame, setVisible, dispose() { renderer.dispose(); cv.remove(); }, stats: () => ({ b: reg.b.size, n: reg.n.size, u: reg.u.size, s: reg.s.size }), renderer };
}
