# K V Engineering Solutions – website

React 18 · Vite · Three.js · React Three Fiber · Drei · GSAP ScrollTrigger · Framer Motion · Lenis · Lucide

## Run
```
npm install
npm run dev        # development
npm run build      # production build in dist/
npm run preview    # serve the production build
```

## Edit content
| What | Where |
|---|---|
| All text, phone, email, address, WhatsApp link | `src/data/content.js` |
| Our Clients (six demo cards) | `CLIENTS` in `content.js`; circular logos in `public/assets/images/clients/*.svg`. Replace them with real ones, then set `CLIENTS_ARE_PLACEHOLDER = false` |
| Placeholder statistics | `STATS` in `content.js` (set `STATS_ARE_PLACEHOLDER = false` once real) |
| Colours and layout | `src/styles/global.css` (variables at the top) |
| Page title, description, Open Graph, schema | `index.html` (contact details are repeated there) |

## Files to add (none were in the original project)
| File | Purpose |
|---|---|
| `public/assets/images/kv-engineering-logo.png` | Official company logo (navbar, loader, Contact, footer) – already included. |
| `public/assets/videos/hero-manufacturing.mp4` | Optional Home background video (muted loop, under 10 MB). Shown dimmed and in greyscale. |

`public/favicon.svg` is still the simple "KV" placeholder (the browser-tab icon only).

## Before going live
- Add your domain: canonical link, `og:url`, `og:image` in `index.html`; add a sitemap.
- Replace the placeholder statistics.
- Contact form: there is no server. By default it opens the visitor's email app. For direct sending, set `VITE_FORM_ENDPOINT=https://formspree.io/f/xxxx` in `.env` and rebuild.

## How the 3D works
One transparent canvas (`src/three/Scene.jsx`) sits behind the page, so all text stays on top and readable. Each model follows an element marked `data-anchor="…"`, so it stays in its place at every screen size. Numbers shared between GSAP and the 3D scene live in `src/animations/state.js` (no React re-renders).

| Section | Concept | Files |
|---|---|---|
| Home | Large engine **stays on the right** (idle swing, plinth, light strips, measurement line). A **separate** small yellow metallic ball falls from above the screen onto the measured dot position of the second "I" in ENGINEERING, bounces and stays as the dot. | `sections/Hero.jsx`, `components/FallingText.jsx`, `three/Scene.jsx` (`HeroEngine`, `BallRig`) |
| Home | Accuracy, Repeatability, Efficiency: three different 3D scenes, each starts when its own row arrives. | `sections/Features.jsx`, `three/FeatureScenes.jsx` |
| About | Interactive blueprint: exploded engine, five yellow points (click a point or a tab; the structure moves towards it; the tour also runs by itself), scan plane, measurement lines. Vision/Mission metal plates with opening shutters. Horizontal gallery of plates that turn with depth. | `sections/About.jsx`, `three/AboutWorld.jsx` |
| Services | Showroom: left text, centre 3D, right title. Four different scenes (drill jig with descending bit, milling fixture whose jaw closes, exploded tooling that turns, working industrial assembly). Parts separate and re-assemble between services; yellow points open part notes. | `sections/Services.jsx`, `three/JigModels.jsx` |
| Contact | Your real logo in a circular frame with CSS depth, glow and a 3D yellow mechanical ring that tilts up as you scroll in. | `sections/Contact.jsx`, `three/ContactRing.jsx` |

Home ball: the landing spot is the empty element `[data-ball-target]` that `FallingText.jsx` places where the dot of the "I" would be. `BallRig` reads its position every frame, so it is correct at any size. One GSAP timeline (`Hero.jsx`) runs the sequence once, when the page is ready; scrolling or re-rendering never restarts it. To use the other "I", change `BALL_SLOT` in `Hero.jsx`. Debug: open the site with `?debug` and use `window.__heroTl`.

Reduced motion: no flight, ball sits on the "I", no auto-tour, models are static. No WebGL: the page stays fully usable and the "I" keeps a normal dot.

All models are code-built illustrations (no GLB files are needed). `RoboticArm.jsx`, `InspectionScene.jsx`, `MachineShowcase.jsx` and `Workpiece.jsx` are kept from earlier versions but are not used.

## Scroll presentation (v4)
One travelling 3D engine (`src/three/Scene.jsx`, `TravelEngine`) flies between empty layout slots (`data-engine="home|about|vision|mission|services|clients|contact"`),
chosen by `S.slot`, which each section's ScrollTrigger sets. About, Vision/Mission, Services and Clients are pinned stories
(`src/animations/usePinStory.js`): the wheel / trackpad steps through their concepts, and clicks scroll to the same step.

## Logos
