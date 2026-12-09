import sys,json,struct,io,numpy as np
from PIL import Image
obj,png,out,tex=sys.argv[1:5]; tex=int(tex)
V=[];T=[];F=[]
for l in open(obj):
    p=l.split()
    if not p: continue
    if p[0]=='v': V.append([float(x) for x in p[1:4]])
    elif p[0]=='vt': T.append([float(p[1]),float(p[2])])
    elif p[0]=='f': F.append([tuple(int(i) if i else 0 for i in (t.split('/')+['',''])[:2]) for t in p[1:]])
V=np.array(V,np.float32);T=np.array(T,np.float32)
key={};pos=[];uv=[];idx=[]
for f in F:
    ids=[]
    for vi,ti in f:
        k=(vi,ti)
        if k not in key:
            key[k]=len(pos);pos.append(V[vi-1]);uv.append([T[ti-1][0],1-T[ti-1][1]])
        ids.append(key[k])
    for i in range(1,len(ids)-1): idx+= [ids[0],ids[i],ids[i+1]]
pos=np.array(pos,np.float32);uv=np.array(uv,np.float32);idx=np.array(idx,np.uint32).reshape(-1,3)
CUT=-0.345
keep=~(pos[idx][:,:,1].max(axis=1)<CUT)
idx=idx[keep].reshape(-1)
used=np.unique(idx);remap=np.full(len(pos),-1,np.int64);remap[used]=np.arange(len(used))
pos=pos[used];uv=uv[used];idx=remap[idx].astype(np.uint32)
pos[:,1]-=pos[:,1].min()
tri=pos[idx.reshape(-1,3)]
fn=np.cross(tri[:,1]-tri[:,0],tri[:,2]-tri[:,0])
nrm=np.zeros_like(pos)
for k in range(3): np.add.at(nrm,idx.reshape(-1,3)[:,k],fn)
nrm/=np.maximum(np.linalg.norm(nrm,axis=1,keepdims=True),1e-9)
im=Image.open(png).convert('RGB')
if im.width>tex: im=im.resize((tex,tex),Image.LANCZOS)
b=io.BytesIO();im.save(b,'JPEG',quality=90);jpg=b.getvalue()
def pad(x): return x+b'\0'*((4-len(x)%4)%4)
parts=[pos.tobytes(),nrm.astype(np.float32).tobytes(),uv.tobytes(),idx.tobytes(),jpg]
offs=[];o=0;bins=b''
for p in parts:
    offs.append((o,len(p)));p=pad(p);bins+=p;o+=len(p)
mn=pos.min(0).tolist();mx=pos.max(0).tolist()
g={"asset":{"version":"2.0","generator":"obj2glb"},"scene":0,"scenes":[{"nodes":[0]}],"nodes":[{"mesh":0,"name":"Armory"}],
"meshes":[{"primitives":[{"attributes":{"POSITION":0,"NORMAL":1,"TEXCOORD_0":2},"indices":3,"material":0}]}],
"materials":[{"pbrMetallicRoughness":{"baseColorTexture":{"index":0},"metallicFactor":0,"roughnessFactor":0.9}}],
"textures":[{"source":0,"sampler":0}],"samplers":[{"magFilter":9729,"minFilter":9987,"wrapS":33071,"wrapT":33071}],
"images":[{"bufferView":4,"mimeType":"image/jpeg"}],
"buffers":[{"byteLength":len(bins)}],
"bufferViews":[{"buffer":0,"byteOffset":offs[i][0],"byteLength":offs[i][1],**({"target":34963} if i==3 else {"target":34962} if i<3 else {})} for i in range(5)],
"accessors":[{"bufferView":0,"componentType":5126,"count":len(pos),"type":"VEC3","min":mn,"max":mx},
{"bufferView":1,"componentType":5126,"count":len(pos),"type":"VEC3"},
{"bufferView":2,"componentType":5126,"count":len(pos),"type":"VEC2"},
{"bufferView":3,"componentType":5125,"count":len(idx),"type":"SCALAR"}]}
js=pad(json.dumps(g,separators=(',',':')).encode()).replace(b'\0',b' ') if False else json.dumps(g,separators=(',',':')).encode()
js+=b' '*((4-len(js)%4)%4)
glb=struct.pack('<III',0x46546C67,2,12+8+len(js)+8+len(bins))+struct.pack('<II',len(js),0x4E4F534A)+js+struct.pack('<II',len(bins),0x004E4942)+bins
open(out,'wb').write(glb)
print('verts',len(pos),'tris',len(idx)//3,'bbox',mn,mx,'glb MB',round(len(glb)/1e6,2))
