# Credits & licenses

## Code
- [three.js](https://threejs.org) (MIT), including GLTFLoader, OrbitControls, RoomEnvironment and the Meshopt decoder.
- [Vite](https://vitejs.dev) (MIT), [glTF-Transform](https://gltf-transform.dev) (MIT), [sharp](https://sharp.pixelplumbing.com) (Apache-2.0).

## Fonts (Google Fonts, SIL Open Font License 1.1)
- Instrument Serif: headings
- Manrope: body text
- Caveat: whiteboard handwriting (3D texture only)

## 3D
The street, the room shell and every prop are currently **procedural** (built in code in `src/three/street.js`, `src/three/room.js` and `src/three/props.js`). No third-party models are bundled yet.

When you add CC0 models, record each one here:

| File in `public/models/` | Original asset | Author / source | License | Link |
| --- | --- | --- | --- | --- |
| _(example)_ `chair.glb` | Chair Desk | Kenney, Furniture Kit | CC0 1.0 | https://kenney.nl/assets/furniture-kit |

## Images
- `public/logo.svg`: Rooban's RVN monogram (own brand asset).
- Project screenshots in `public/projects/` are Rooban's own client work.
- The wall posters, second-monitor code screen, whiteboard, process boards, neon sign and floor are generated on canvas at runtime.
