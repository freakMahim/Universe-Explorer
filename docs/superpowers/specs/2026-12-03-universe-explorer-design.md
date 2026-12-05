# Universe Explorer — Design

## Intent

Build a portfolio-ready, offline-first educational solar-system explorer. The 3D scene is the main experience; clear scientific labels and accessible controls make it useful beyond a visual demo.

## Goals

- Show the Sun, eight planets, selected named moons, an asteroid belt, Pluto, and a stylized comet in an interactive Three.js scene.
- Support orbit, zoom, pan, reset, object selection, search, pause, simulation speed, fullscreen, and reduced rendering quality.
- Present NASA-sourced planet measurements and clearly dated known-moon counts, plus planet gallery, comparison, discovery notes, glossary, and project/source notes.
- Save favorites, recent selections, and preferences locally, without accounts, analytics, keys, or required network calls.
- Keep the app responsive, keyboard usable, and light enough for a modest laptop.

## Non-goals and anti-goals

- No live ephemeris, physically exact scale, real-time positions, telescope planning, account system, backend, or paid service.
- Do not imply that displayed orbital spacing, planet size, surface texture, speed, or motion is to scale or scientifically predictive.
- Do not invent measurements or present time-sensitive moon counts without a source and date.
- Avoid giant downloaded models, remote fonts, required external APIs, excess glow, and controls that do nothing.

## Constraints

- Use React, Vite, TypeScript, Three.js, CSS, and free packages; no unnecessary backend or framework.
- Bundle the application and procedural visual textures locally; runtime use must not require internet.
- Include the eight planet facts in local seed data, using metric values from NASA's Planetary Fact Sheet and NASA Space Place for dated moon counts.
- Label size and distance scaling as visual approximations. The orbital animation is illustrative and is not a live ephemeris.
- Adapt rendering quality for weaker devices and support an 8 GB RAM laptop.
- Use safe link attributes, no unsafe HTML injection, no exposed secrets, and no unnecessary collection of user data.

## Approaches considered

1. **React Three Fiber** — concise React scene composition, but adds another rendering abstraction and package for a scene with a small number of imperative objects.
2. **React with direct Three.js** — keeps the requested React/Vite experience while making the render loop, disposal, device quality, and object picking explicit. This is the selected approach.
3. **Canvas/CSS pseudo-3D** — smallest dependency footprint, but cannot provide the requested true 3D camera and object interaction.

The user delegated technical choices and asked to proceed. Use approach 2: React + Vite + TypeScript, direct Three.js, OrbitControls, CSS, procedural local CanvasTextures, and inline SVG icons. Use a single responsive application with view navigation rather than a router dependency.

## Experience and behavior

- Home introduces the experience, links into Explore, and surfaces a few notable objects.
- Explore shows a central 3D canvas, object search and controls, and a selected-object card with NASA-backed facts for planets. Search also covers the Sun, the Moon, representative major moons, Pluto, the asteroid belt, and Halley's Comet.
- Planet details show diameter, mean distance from the Sun, orbital period, rotation period, mean temperature, gravity, dated known-moon count, description, and facts. Planets presents all eight worlds and compares diameter, distance, orbit/rotation periods, temperature, gravity, and moon count.
- Discoveries presents sourced educational features and a searchable astronomy glossary.
- About explains sources, visual approximations, the simulation model, technologies, privacy, and local operation.
- Selection, favorites, recent objects, random discovery, compare selection, fullscreen, reset, pause, speed, and quality are functional controls.
- Keyboard focus is visible. Buttons have labels. The canvas has a textual description and equivalent searchable object controls. Reduced motion and low-quality mode reduce work rather than hiding controls.

## Scientific data and visuals

- Planet values: NASA NSSDCA Planetary Fact Sheet (metric); record its retrieval/update context in the data module and UI.
- Known moons: NASA Space Place's per-planet counts, with the page's stated count dates (Jupiter April 2026, Saturn June 2026; other counts as stated on the page updated 31 July 2026). Counts can change and are labelled accordingly.
- Fact selection: concise paraphrases of NASA material, with source links on the About view and relevant planet details.
- Draw planets with low-poly sphere meshes and locally generated small CanvasTextures. These are colored educational illustrations, not spacecraft images or detailed surface maps.
- Use display radii and orbit radii chosen for visibility. Clearly mark both as compressed/not-to-scale. Orbital motion is a simple loop with illustrative relative speeds, not a date-based ephemeris.
- Render a capped starfield, modest geometry, and selected prominent moons only; do not attempt to draw every moon.

## Security and reliability

- Use only bundled data at runtime; validate local-storage shape and discard malformed values.
- Render user/search values as text. External NASA references use HTTPS, `target="_blank"`, and `rel="noreferrer"`.
- No secrets, forms, analytics, authentication, or API requests.
- Add deploy-time security headers in the static-host configuration and document local dev-server limitations.
- Use a portable `_headers` file for static hosts that support it; no hosting provider is required or assumed.
- Clean up Three.js controls, geometries, materials, textures, listeners, and animation frame on unmount.
- Handle missing WebGL, fullscreen rejection, and local-storage errors with a readable fallback.

## Acceptance checks

- `pnpm test` passes for data, search, comparison, and persistence utilities.
- `pnpm build` completes without type/build errors.
- Run the app locally and exercise all views, scene selection, camera and simulation controls, search, favorites, comparison, fullscreen fallback, reduced quality, keyboard access, narrow layout, and offline load. Check browser console and network activity.
- Read the final diff for unsafe HTML, unhandled persistence, missed Three.js disposal, misleading science claims, and dead controls.

