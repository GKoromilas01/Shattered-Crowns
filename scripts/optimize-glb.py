#!/usr/bin/env python3
"""Shrink a Meshy GLB for the web: resize textures (base colour JPEG, normal map), drop metallic/roughness maps.
Usage: optimize-glb.py in.glb out.glb [base_px=1024] [normal_px=512]"""
import sys,struct,json,io
from PIL import Image
src,dst=sys.argv[1],sys.argv[2];base_px=int(sys.argv[3]) if len(sys.argv)>3 else 1024;norm_px=int(sys.argv[4]) if len(sys.argv)>4 else 512
d=open(src,'rb').read();o=12;ch=[]
while o<len(d):
    l,t=struct.unpack('<II',d[o:o+8]);ch.append(d[o+8:o+8+l]);o+=8+l
j=json.loads(ch[0]);binb=ch[1]
bv=j['bufferViews'];tex=j['textures'];mat=j['materials'][0];pbr=mat['pbrMetallicRoughness']
keep={}
def img(i):
    v=bv[j['images'][i]['bufferView']];return Image.open(io.BytesIO(binb[v['byteOffset']:v['byteOffset']+v['byteLength']]))
def enc(im,fmt,q=82):
    b=io.BytesIO();im.convert('RGB').save(b,fmt,quality=q,optimize=True) if fmt=='JPEG' else im.convert('RGB').save(b,fmt,optimize=True);return b.getvalue()
newimgs=[]
bc=pbr['baseColorTexture']['index'];im=img(tex[bc]['source']);im.thumbnail((base_px,base_px),Image.LANCZOS);newimgs.append(('image/jpeg',enc(im,'JPEG',84),'bc'))
if 'normalTexture' in mat:
    im=img(tex[mat['normalTexture']['index']]['source']);im.thumbnail((norm_px,norm_px),Image.LANCZOS);newimgs.append(('image/jpeg',enc(im,'JPEG',88),'n'))
# rebuild buffer: geometry bufferViews (those with target) kept, then new images
imgviews={im['bufferView'] for im in j.get('images',[])}
geo=[v for k,v in enumerate(bv) if k not in imgviews];out=bytearray();nbv=[];remap={}
for k,v in enumerate(bv):
    if k not in imgviews:
        s=binb[v['byteOffset']:v['byteOffset']+v['byteLength']];off=len(out);out+=s
        while len(out)%4:out+=b'\0'
        nv=dict(v);nv['byteOffset']=off;remap[k]=len(nbv);nbv.append(nv)
imgs=[];texs=[];tid={}
for mime,data,tag in newimgs:
    off=len(out);out+=data
    while len(out)%4:out+=b'\0'
    nbv.append({'buffer':0,'byteOffset':off,'byteLength':len(data)});imgs.append({'mimeType':mime,'bufferView':len(nbv)-1});texs.append({'source':len(imgs)-1,'sampler':0});tid[tag]=len(texs)-1
for a in j['accessors']:a['bufferView']=remap[a['bufferView']]
nm={'pbrMetallicRoughness':{'baseColorFactor':[1,1,1,1],'metallicFactor':0.0,'roughnessFactor':0.85,'baseColorTexture':{'index':tid['bc'],'texCoord':0}},'alphaMode':'OPAQUE','doubleSided':True}
if 'n' in tid:nm['normalTexture']={'index':tid['n'],'texCoord':0}
j['materials']=[nm];j['images']=imgs;j['textures']=texs;j['samplers']=[(j.get('samplers') or [{}])[0]];j['bufferViews']=nbv;j['buffers']=[{'byteLength':len(out)}]
js=json.dumps(j,separators=(',',':')).encode()
while len(js)%4:js+=b' '
g=struct.pack('<4sII','glTF'.encode(),2,12+8+len(js)+8+len(out))+struct.pack('<II',len(js),0x4E4F534A)+js+struct.pack('<II',len(out),0x004E4942)+bytes(out)
open(dst,'wb').write(g);print(dst,len(d)//1024,'KB ->',len(g)//1024,'KB')
