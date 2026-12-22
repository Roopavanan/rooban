# RVN Studio: 3D portfolio

A 3D tour of Rooban's creative studio. Visitors arrive on a night street in front of the RVN Studio shopfront, walk in through the door, look around the closed room in 360° (four walls and a ceiling), click an object, and the camera flies to it to open that part of the portfolio. Every word is also real HTML, so the site works without WebGL and is fully indexable.

Stack: **Vite + vanilla JS + three.js**, plain CSS. Static build, deploys to Vercel or Cloudflare Pages.

---

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # serve the build locally
```

Useful URL flags:
- `?flat`: preview the no-WebGL (plain HTML) version
- `?debug`: press **C** to log the current camera pose; press **O** to look around freely from wherever the camera is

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
The monitor shows `public/work/<slug>.webp` (1280×800). Until a file exists, the project's `gradient` is used as a placeholder.

```bash
# convert any image to the right size/format
node scripts/prepare-images.mjs path/to/screenshot.png <slug>
```

Screenshots load lazily: only the current project, plus a preload of the next one.

### Reels
Each item in `reels` has a `kind`:
- `mp4`: put the file in `public/videos/` and set `src: '/videos/name.mp4'` (optional `poster`)
- `instagram`: `src` = the reel URL. Plays in a pop-up with Instagram's embed player (plain link without JavaScript). For the card cover, save the reel's first frame or thumbnail and run `node scripts/prepare-reel-covers.mjs <image> <name>`, then set `poster: '/reels/<name>.webp'`. Don't hot-link Instagram image URLs: they expire.
- `youtube`: `src` = the video ID (lite embed, loads only on click)

Empty `src` shows a "Coming soon" card.

Three cards fit one row of the panel. For your own files (recommended: they play inside the site, no Instagram login wall):
- vertical 720×1280, H.264 MP4, 15–40 s, ideally under 5 MB each
- e.g. `ffmpeg -i in.mov -vf scale=720:-2 -c:v libx264 -crf 26 -preset slow -c:a aac -b:a 96k -movflags +faststart public/videos/name.mp4`
- `+faststart` lets the video start before it has fully downloaded
- without a `poster`, the card shows the video's first frame (only the first few KB are fetched until play)

---

## Camera poses

Each section in `sections[]` has:
- `anchor`: where its numbered hotspot floats (world metres)
- `camera.desktop` / `camera.mobile`: `{ position, target, fov }` the camera flies to

Easiest way to tune one:
1. Open `http://localhost:5173/?debug`, enter the studio, press **O** (look mode).
2. Turn to the view you want (scroll changes the field of view) and press **C**. The console prints `{ position: [...], target: [...], fov }`.
3. Paste it into `content.js`.

**Street intro** (`src/three/street.js`, its own scene with its own lights): poses live in `overview.street.intro` (the view behind the hero card) and `overview.street.door` (where the walk ends). `overview.entry` is the first view inside the studio door before the camera rises to the overview. The studio front is z = 0 and the door is at x ≈ 1.1. Click the doorway itself to walk in (no marker).

**Exit door:** `doors.exit` in `content.js` places the green exit marker. The exit door is on the left wall near the sofa; clicking it (or its marker) flies to `overview.exit`, fades, and walks back out to the street intro.

Room coordinates: x −5…5, z −5…5, height 3.2 m. Walls: back z = −5 (Cap / Iron Man / Thor posters, 01 desk with a second monitor, a game console and a controller, 04 process frames on the shelf); left x = −5 (03 whiteboard, exit door); right x = +5 (02 filming set: backdrop, ON AIR sign, table and chair, phone on a tripod with a ring light, two softboxes); front z = +5 (05 neon logo above the sofa). `overview.camera` is the standing point for the 360° look-around: drag turns the head, scroll or pinch zooms (`overview.look` sets the up/down limits and zoom range). Esc / overview returns there, facing the section you just left. 

**Posters:** drop images into `public/wallposter/`, run `node scripts/prepare-posters.mjs` (writes compressed copies to `public/posters/`), then list them in `decor.posters` in `content.js` with the wall, position and size (keep each image's aspect ratio). The room loads only `public/posters/`. Film and comic art is copyrighted, so make sure you're happy to show it on a business site.

While a section is open, the panel shifts the view (`setViewOffset`) so the object stays centred in the free space.

---

## Swap in 3D models (CC0)

Every furniture "slot" in `content.js → models` has a procedural fallback, so a missing or broken file never breaks the site.

1. Download CC0 models (e.g. the **Kenney Furniture Kit**, which ships GLB files). Copy the ones you want into `models-src/` and rename them to the slot name: `chair.glb`, `plant.glb`, `sofa.glb`, `floorLamp.glb`, `sideTable.glb`, `rug.glb`.
2. Compress them (Meshopt geometry + WebP textures, max 1024 px) and check the 4 MB budget:
   ```bash
   npm run models
   ```
3. In `content.js`, set `file: '/models/chair.glb'` for that slot. Models are auto-scaled to `height` (or `width` for flat things like the rug), centred, and placed on the floor at `position` with `rotationY` degrees.
4. Add a row to `CREDITS.md`.

---

## Logo
`public/logo.svg` is the RVN monogram. It's used in the header, the favicon (`public/favicon.svg`), the street sign board, the window neon and the neon sign inside the studio (all tinted on canvas at runtime), and the share image. Replace the file to update all of them, keeping a similar 668×455 aspect ratio. Avoid CSS `filter: drop-shadow()` on it: that alone cost about 700 ms of main-thread time on throttled mobile.

## Performance notes
- three.js is code-split and loaded only after the HTML hero has painted.
- **Phones:** the 3D starts when the visitor taps "Enter the studio" (with real loading progress). Until then a 9 KB still of the street (`public/street-poster.webp`) sits behind the hero. Desktop preloads the live street behind the hero.
- Pixel ratio capped at 1.5 on desktop and 1 on mobile; one PMREM environment map.
- Two shadow-casting lights on desktop only, rendered once (static "baked" shadow maps, `shadowMap.autoUpdate = false`). Mobile drops shadows and the extra point lights.
- Loading progress comes from `THREE.LoadingManager` (fonts → lighting → room/models → shader compile).
- `prefers-reduced-motion`: fades instead of camera flights; no drift or breathing.

Lighthouse (mobile, local production build): Performance 100 · Accessibility 100 · Best Practices 100 · SEO 100.

---

## Deploy to Vercel

This repo is the site (rooban.info). `vercel.json` sets the Vite preset, build command, output folder, cache headers, and redirects from the old Next.js URLs (`/projects/*` → `/#websites`, `/blog/*` → `/`). Project screenshots therefore live in `/work/`, not `/projects/`: the redirect would swallow them.

1. Push to GitHub. The existing Vercel project redeploys automatically.
2. In the Vercel project, check **Settings → Build & Deployment**: Framework Preset **Vite**, Root Directory empty. `vercel.json` overrides the build settings, but the preset label in the dashboard may still say Next.js until you change it.

From the CLI: `npm i -g vercel && vercel --prod`.

**Cloudflare Pages:** build command `npm run build`, output `dist`.

If the domain ever changes, update `site.url` in `content.js`, `public/robots.txt` and `public/sitemap.xml`. To refresh the share image, replace `scripts/og-bg.jpg` with a new screenshot and run `npm run og`.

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
src/three/rig.js        360° look mode, CatmullRom flights, view offset
src/ui/*.js             loader, hotspots, panel, dock
scripts/*.mjs           images, models, og-image
```
