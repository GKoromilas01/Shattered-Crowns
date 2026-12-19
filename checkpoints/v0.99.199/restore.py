#!/usr/bin/env python3
"""Rebuild exact owner candidate from source template and an authorized 198 or 199 ZIP. No network."""
import hashlib, gzip, json, pathlib, re, sys, zipfile
base=pathlib.Path(__file__).resolve().parent
meta=json.loads((base/'MANIFEST.json').read_text())
src=pathlib.Path(sys.argv[1]);out=pathlib.Path(sys.argv[2] if len(sys.argv)>2 else 'restored199')
if out.exists():raise SystemExit('Choose a new output directory; existing files not overwritten.')
with zipfile.ZipFile(src) as z:
 indexes=[n for n in z.namelist() if n.endswith('/index.html') and n.count('/')==1]
 if len(indexes)!=1:raise SystemExit('Expected one release-directory index.html')
 old=z.read(indexes[0]);prefix=indexes[0].rsplit('/',1)[0]+'/'
 if hashlib.sha256(old).hexdigest() not in meta['accepted_input_index_sha256']:raise SystemExit('Input must be the exact owner 198 or 199 package.')
 assets={}
 for m in re.finditer(rb'[A-Za-z0-9+/=]{1024,}',old):
  v=m.group();assets[hashlib.sha256(v).hexdigest().encode()]=v
 tpl=gzip.decompress((base/'index.source.html.gz').read_bytes())
 def fill(m):return assets[m[1]]
 full=re.sub(rb'__SC_MEDIA_SHA256_([0-9a-f]{64})__',fill,tpl)
 if hashlib.sha256(full).hexdigest()!=meta['index_sha256']:raise SystemExit('Reconstruction hash mismatch; no output written.')
 out.mkdir()
 for n in z.namelist():
  if not n.startswith(prefix) or n.endswith('/') or n==indexes[0]:continue
  rel=pathlib.PurePosixPath(n[len(prefix):])
  if '..' in rel.parts or rel.is_absolute():raise SystemExit('Unsafe archive entry')
  dest=out.joinpath(*rel.parts);dest.parent.mkdir(parents=True,exist_ok=True);dest.write_bytes(z.read(n))
 (out/'index.html').write_bytes(full)
 for rel,expected in meta['asset_media_data_sha256'].items():
  if hashlib.sha256((out/rel).read_bytes()).hexdigest()!=expected:raise SystemExit('Asset mismatch '+rel)
print('Exact 0.99.199 index and all recorded asset/media/data hashes verified; open '+str(out/'index.html'))
