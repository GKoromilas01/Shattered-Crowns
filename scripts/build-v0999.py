#!/usr/bin/env python3
"""0.99.9: patch of the exact 0.99.8 index.html. Colours the clothes of team-0 villagers and soldiers by the chosen culture."""
import sys,json,hashlib
s=open(sys.argv[1],encoding='utf8').read()
esc=lambda t: json.dumps(t)[1:-1]
def rep(old,new):
    global s
    assert s.count(esc(old))==1,(s.count(esc(old)),old[:60]); s=s.replace(esc(old),esc(new))
assert s.count("window.scGameVersion='0.99.8'")==1
s=s.replace("window.scGameVersion='0.99.8'","window.scGameVersion='0.99.9'")
# helper placed before person()
rep("  const peopleProto = {};\n","""  const peopleProto = {};
  /* v0.99.9: clothes follow the culture chosen at the start (team 0 only) */
  const CULT = { 'home': 0x9a4fa8, 'briar-4': 0x5fb36f, 'saffron-3': 0xd9a43a, 'briar-3': 0x6fa3d9, 'stormhaven-2': 0x4fb8c6, 'brookstead': 0xd9566f };
  const cultCol = () => { try { return CULT[window.scCampaign.status().originId] || null; } catch (_) { return null; } };
  const tintCache = new Map();
  const tintMat = (m, c) => { const k = m.uuid + '|' + c; let t = tintCache.get(k); if (!t) { t = m.clone(); t.color = new THREE.Color(0xffffff).lerp(new THREE.Color(c), .55); tintCache.set(k, t); } return t; };
""")
rep("const key = type + team + (type === 'worker' ? id % 4 : '');","const cc = team === 0 ? cultCol() : null, key = type + team + (type === 'worker' ? id % 4 : '') + (cc || '');")
rep("col = soldier ? (team === 1 ? 0xa8392e : 0x2f5f9a) :","col = soldier ? (team === 1 ? 0xa8392e : (cc || 0x2f5f9a)) :")
rep("P.add(T(col), cyl(.26, .34, .85, 8), 0, 1.1, 0);","P.add(T(!soldier && cc ? new THREE.Color(col).lerp(new THREE.Color(cc), .6).getHex() : col), cyl(.26, .34, .85, 8), 0, 1.1, 0);")
rep("const holder = new Group(), body = o.people.SkeletonUtils.clone(m.scene); body.scale.setScalar(m.sc); body.position.y = m.foot; holder.add(body);","const holder = new Group(), body = o.people.SkeletonUtils.clone(m.scene); body.scale.setScalar(m.sc); body.position.y = m.foot; holder.add(body); const cc = team === 0 ? cultCol() : null; if (cc) body.traverse(n => { if ((n.isMesh || n.isSkinnedMesh) && n.material && !Array.isArray(n.material) && n.material.color) n.material = tintMat(n.material, cc); });")
open(sys.argv[2],'w',encoding='utf8').write(s);print(hashlib.sha256(s.encode('utf8')).hexdigest())
