# Woodland worker color pilot

Owner0.93/0.94 game code unchanged. Incoming originals preserved.

- Missing base color confirmed from the4,480-triangle GLB material graph; only normal texture existed.
- Colored865,204-triangle sibling has base color/MR/normal maps but a different UV layout. Matching shape bounds and nearest positions established that selected-to-active bake is appropriate; simply copying a material would not be correct.
- Blender4.3.2 selected-to-active emission bake transfers original color only:1024 square color map,12px margin,.015 cage,.08 ray distance. Normal map resized to1024. Static GLB1,713,324 bytes. Cloth/leather non-metallic with roughness.85.
- Independent validator checks GLB header/length, exactly4,480 triangles, embedded color texture, both images<=1024, colored-pixel coverage>10% (actual71.8%), file<2MiB. Passed. The size check first caught the exporter reusing packed2048 normal bytes; removed original packed bytes after saving and reloaded the resized image.
- Original and converted models rendered under identical lights from front and back; both inspected. Render fixes: this Blender build lacks the optional denoiser; disabled it. GLB imports use quaternion rotation, so use world matrices and update transforms before rendering back views. No change to source/model geometry.
- No skeleton/animations yet. No runtime/gameplay changes, no paid AI calls, no deployment or merge.
