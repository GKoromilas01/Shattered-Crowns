# v0.74 plan — real 3D city (free camera)

Owner request (1 Dec 2026): the game must be a real 3D city with a free camera, like the standalone `city3d-preview` demo. The current game (v0.73.1) is the 2D game with 3D models on a fixed oblique camera; ground/river/sea are the 2D painted background.

## Chosen route
Bind a free-camera 3D renderer to the live game state, in steps, each checkable by playing in ~30 s:
1. **Rotate / tilt / zoom camera** in the existing 3D layer (Q/E or right-drag to rotate, wheel zoom, pan). Ground is the 2D painting as a 3D plane for now. Health bars, selection rings, labels move from the 2D canvas to the 3D layer (projected from world position) so they stay correct when rotated. Clicks are ray-cast to the ground plane and converted to the game's own x,y so all game logic and input stays unchanged. 2D mode stays as a fallback.
2. **3D terrain**: ground mesh with the Leonardo meadow/water/sky textures, river and sea as 3D water surfaces, roads as 3D strips.
3. **Animated people**: skinned-mesh loader for the six rigged characters (soldier, archer, knight, woman, enemy soldier, worker).
4. Then: ships, animals (hunting outside the city: deer for food/profit), siege weapons from an advanced armory, upgradable buildings before per-culture graphics, three songs per culture.

## Reminders for v0.74 planning (ask the owner when it is time)
- Upgradable buildings must be designed BEFORE per-culture graphics.
- 3 songs per culture; Vikings need a new track; Celtic song not received; keep all 4 Greek tracks?
- Hunting: wild animals outside the city (deer etc.), hunters earn food/profit; farm animals inside pastures/farms; horse for stables and cavalry.
- Armory (advanced workshop) builds siege weapons; shipyard builds ships; fishery builds fishing boats.
- Owner to confirm the Meshy plan has a commercial licence.
- Nothing is published to Sand Labs before the owner has reviewed and agreed.
