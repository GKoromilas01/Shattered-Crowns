# 0.99.8 startup texture gate — WORK IN PROGRESS, not delivered

## Owner report and requested fix (6 December 2026)
Owner sees the village for approximately THREE SECONDS with dark/black trees and
Keep, plain green terrain and untextured water, before correct graphics appear.
Screenshot image(20261205-220451).png, Library libfile_3cd2b801007c8191907504c5e19c23ff.
Local file /workspace/scratch/16094fc65f54/upload/image(20261205-220451).png.
Owner requests this be recorded in handoff and fixed if possible. No art redesign.

## Source evidence / hypothesis to verify
Accepted 0.99.7 sc73Loader emits sc73-painted on FIRST successful renderer frame.
sc98Startup removes cover on that event. Renderer separately loads GLB material
images through THREE.TextureLoader and terrain/water through new Image.onload;
its shader begins with 1x1 placeholder textures. Therefore 'painted' is NOT proof
that final textures decoded. Existing 41 tests check eventual rendering/audio,
not the first few visible frames. Screenshot matches this uncovered readiness gap.
Need real-browser delayed-image red regression before claiming reproduced/fixed.
Preserve all art/music/video/map/gameplay/saves/controls/3x3 roads. Current accepted
baseline 0.99.7 SHA256 34e197c2ee505207d272dd8369eb63590cdd766f6b7c2cfd559aed1f9c381a3c.
Work branch fix/v0998-settlement-loading from b567597f0aef0e545263b867321a4288468e4caf.
No merge or production deployment. Leave accepted 0.99.7 package available.
Proposed narrow fix: retain existing illustrated cover until real terrain/material
images are decoded and a completed frame can display; handle failed loading with
visible retry, not an infinite blank cover or an arbitrary three-second delay.
Verification/results/packaging still pending. DO NOT claim this is shipped.
