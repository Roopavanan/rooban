# RVN Studio: 3D portfolio

A 3D tour of Rooban's creative studio. Visitors see the room from above, click an object, and the camera flies to it to open that part of the portfolio. Every word is also real HTML, so the site works without WebGL and is fully indexable.

Stack: **Vite + vanilla JS + three.js**, plain CSS. Static build, deploys to Vercel or Cloudflare Pages.

---

## Run it

```bash
cd rvn-studio
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # serve the build locally
```

Useful URL flags:
- `?flat`: preview the no-WebGL (plain HTML) version
- `?debug`: press **C** to log the current camera pose; press **O** for free orbit

---

## Edit content: `src/content.js`

Everything editable lives in **one file**: text, projects, reels, services, prices, process, links, camera poses, models and analytics IDs. Search for `TODO(FILL)`:

| What | Where in `content.js` |
| --- | --- |
| WhatsApp number (digits only, with country code, e.g. `919876543210`) | `contact.whatsapp` |
| Email | `contact.email` (hidden while empty) |
| Prices | `services[].price` such as `'14,999'`; `unit: '/month'` |
| GA4 / Meta Pixel | `analytics.ga4Id`, `analytics.metaPixelId` |

The page HTML (sections, meta tags, JSON-LD schema) is generated from this file at dev and build time by the plugin in `vite.config.js`, so you never edit `index.html` for content.

### Project screenshots
The monitor shows `public/projects/<slug>.webp` (1280×800). Until a file exists, the project's `gradient` is used as a placeholder.

```bash
# convert any image to the right size/format
node scripts/prepare-images.mjs path/to/screenshot.png <slug>
```

Screenshots load lazily: only the current project, plus a preload of the next one.

### Reels
Each item in `reels` has a `kind`:
- `mp4`: put the file in `public/videos/` and set `src: '/videos/name.mp4'` (optional `poster`)
- `instagram`: `src` = the reel URL (opens Instagram)
- `youtube`: `src` = the video ID (lite embed, loads only on click)

Empty `src` shows a "Coming soon" card.

---

## Camera poses

Each section in `sections[]` has:
- `anchor`: where its numbered hotspot floats (world metres)
- `camera.desktop` / `camera.mobile`: `{ position, target }` the camera flies to

Easiest way to tune one:
1. Open `http://localhost:5173/?debug`, enter the studio, press **O** (free orbit).
2. Move the camera to the view you want and press **C**. The console prints `{ position: [...], target: [...] }`.
3. Paste it into `content.js`.

Room coordinates: x −5…5, z −5…5, height 3.2 m. Back wall (window, desk, shelf) is z = −5; left wall (whiteboard, neon, door) is x = −5. `overview` holds the overview and intro poses plus orbit limits. While a section is open, the panel shifts the view (`setViewOffset`) so the object stays centred in the free space.

---

## Swap in 3D models (CC0)

Every furniture "slot" in `content.js → models` has a procedural fallback, so a missing or broken file never breaks the site.

1. Download CC0 models (e.g. the **Kenney Furniture Kit**, which ships GLB files). Copy the ones you want into `rvn-studio/models-src/` and rename them to the slot name: `chair.glb`, `plant.glb`, `sofa.glb`, `floorLamp.glb`, `sideTable.glb`, `rug.glb`.
2. Compress them (Meshopt geometry + WebP textures, max 1024 px) and check the 4 MB budget:
   ```bash
   npm run models
   ```
3. In `content.js`, set `file: '/models/chair.glb'` for that slot. Models are auto-scaled to `height` (or `width` for flat things like the rug), centred, and placed on the floor at `position` with `rotationY` degrees.
4. Add a row to `CREDITS.md`.

---

## Performance notes
- three.js is code-split and loaded only after the HTML hero has painted.
- **Phones:** the 3D studio starts when the visitor taps "Enter the studio" (with real loading progress). Desktop preloads it behind the hero.
- Pixel ratio capped at 1.5 on desktop and 1 on mobile; one PMREM environment map.
- Two shadow-casting lights on desktop only, rendered once (static "baked" shadow maps, `shadowMap.autoUpdate = false`). Mobile drops shadows and the extra point lights.
- Loading progress comes from `THREE.LoadingManager` (fonts → lighting → room/models → shader compile).
- `prefers-reduced-motion`: fades instead of camera flights; no drift or breathing.

Lighthouse (mobile, local production build): Performance 100 · Accessibility 100 · Best Practices 100 · SEO 100.

---

## Deploy to Vercel

This app lives in the `rvn-studio/` folder of the repo.

1. Push the repo to GitHub.
2. In Vercel: **Add New → Project →** import the repo.
3. Set **Root Directory** to `rvn-studio`. The framework preset is **Vite**, with build command `npm run build` and output `dist` (also set in `vercel.json`, which adds cache headers).
4. Deploy, then add your domain under **Settings → Domains**.

Or from the CLI: `npm i -g vercel && cd rvn-studio && vercel --prod`.

**Cloudflare Pages:** build command `npm run build`, output `dist`, root `rvn-studio`.

Before launch, update `site.url` in `content.js` if the domain differs from `https://rooban.info`, plus `public/robots.txt` and `public/sitemap.xml`. To refresh the share image, replace `scripts/og-bg.jpg` with a new screenshot and run `npm run og`.

---

## File map
```
index.html              shell with <!--TOKENS--> filled from content.js
vite.config.js          content → HTML plugin, three.js chunk
src/content.js          ← all editable content
src/render.js           HTML renderers (sections, meta, JSON-LD, icons)
src/main.js             WebGL check, flat fallback, lazy boot
src/app.js              modes, flights, picking, hover glow, loop
src/analytics.js        GA4 + Meta Pixel, whatsapp_click
src/three/scene.js      renderer, lights, environment
src/three/room.js       room shell + the 5 section objects
src/three/props.js      procedural furniture (model fallbacks)
src/three/textures.js   canvas textures (monitor, whiteboard, neon…)
src/three/models.js     GLB slot loader (Meshopt) with fallback
src/three/rig.js        orbit limits, CatmullRom flights, view offset
src/ui/*.js             loader, hotspots, panel, dock
scripts/*.mjs           images, models, og-image
```
