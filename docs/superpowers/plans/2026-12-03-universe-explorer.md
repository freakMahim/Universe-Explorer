# Universe Explorer Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an offline-first, responsive, interactive 3D solar-system learning app with verified local science data and working exploration controls.

**Architecture:** React views and controls wrap one imperative Three.js scene mounted through a lifecycle-safe React component. Planet facts and local catalog/preferences are separate typed modules; all visuals and data ship with the static app.

**Tech Stack:** React 19.3, TypeScript, Vite, Three.js, OrbitControls, CSS, Node's built-in test runner.

**Spec:** `docs/superpowers/specs/2026-12-03-universe-explorer-design.md`

## Global Constraints

- “The project must run locally without paid hosting, paid APIs, or a purchased domain.”
- “Start with local, verified seed data so the website works without an internet connection.”
- “Do not claim to show live astronomical positions unless actual current position data is being used.”
- “Clearly label visual scaling and provide scientifically grounded information.”
- “Do not load enormous 3D models or textures unnecessarily.”
- “Avoid unnecessary data collection.”

## Review Focus

- Corrupt, unavailable, or quota-limited local storage must not break startup or favorite actions; test each storage failure in Task 1.
- Empty, mixed-case, or unusual search text must return useful results without being interpreted as markup; test normalization and literal matching in Task 1, then inspect text rendering in Task 3.
- Missing WebGL must produce a readable fallback and working text selection; verify the fallback in Task 2 and exercise it in browser QA.
- Narrow screens and reduced-quality mode must keep scene controls reachable and reduce rendering cost; verify both in Task 4 browser QA.
- Fullscreen denial and scene unmount must leave a usable page and release listeners/resources; verify fallbacks and disposal in Task 4 review.

---

## File map

- `package.json`, `pnpm-lock.yaml`, `index.html`, `vite.config.ts`, `tsconfig.json`: app tooling and entry point.
- `src/main.tsx`, `src/App.tsx`, `src/styles.css`: bootstrap, view composition, responsive design tokens and layout.
- `src/data/planetData.ts`: eight verified planet records, moon notes, discovery/glossary content, and source metadata.
- `src/lib/catalog.ts`, `src/lib/preferences.ts`: pure search/comparison and guarded local persistence.
- `src/scene/orbit-math.ts`, `src/scene/createSolarSystem.ts`: tested educational orbit math and Three.js objects/render lifecycle.
- `src/components/SolarSystemCanvas.tsx`, `src/components/PlanetDetail.tsx`, `src/components/PlanetCard.tsx`, `src/components/Comparison.tsx`, `src/components/Glossary.tsx`: focused UI and scene lifecycle.
- `tests/catalog.test.mjs`, `tests/preferences.test.mjs`, `tests/orbit-math.test.mjs`: regression suite on real pure functions.
- `README.md`, `public/_headers`, `.gitignore`: setup, sources/limitations/security notes, optional static-host headers, and generated-file rules.

### Task 1: Project foundation and verified catalog

**Files:** create project tooling files, `src/data/planetData.ts`, `src/lib/catalog.ts`, `src/lib/preferences.ts`, and tests for catalog and preferences.

**Interfaces:** produce `planetData` (eight typed records with diameter, mean distance, orbital and rotation periods, mean temperature, gravity, known moons/count date, facts), `searchCatalog(query, entries)`, `comparePlanetValues(a, b)`, and guarded `loadPreferences(storage)` / `savePreferences(storage, value)`.

- [x] Write tests first: eight planets and pinned NASA values; blank/case-insensitive/literal catalog search; comparisons handle equal values; corrupt JSON, unknown favorite IDs, and throwing storage methods fall back safely.
- [x] Run `pnpm test` and confirm failures identify missing exports.
- [x] Implement the data and utilities using NASA source notes in exported metadata; add React/Vite/Three dependencies and test scripts.
- [x] Run `pnpm test` and `pnpm build`; expect all data cases to pass and a minimal Vite app to build.

### Task 2: Three.js solar system scene

**Files:** create `src/scene/orbit-math.ts`, `src/scene/createSolarSystem.ts`, and `src/components/SolarSystemCanvas.tsx`; modify shared scene types if needed.

**Interfaces:** `getOrbitPosition(phase, radius)` returns finite X/Z coordinates; `createSolarSystem(canvas, { quality, onSelect })` returns `setPaused`, `setSpeed`, `focusObject`, `resetCamera`, `resize`, and `dispose` methods.

- [x] Write `orbit-math.test.mjs` for zero/quarter/negative phase and zero radius; run it and confirm the export is missing.
- [x] Implement the pure orbit helper, then verify its tests pass.
- [x] Build a bounded starfield, procedural local surface textures, Sun glow, eight planets, Saturn rings, representative major moons, asteroid belt, Pluto, Halley's Comet, and labeled orbit guides. Use visibility-friendly scales and illustrative speeds.
- [x] Add OrbitControls, Raycaster selection, resize handling, a capped render pixel ratio, low-quality limits, and complete disposal including textures and animation loop.
- [x] Run `pnpm test` and `pnpm build`; inspect that no remote textures or API calls are used.

### Task 3: Responsive exploration and planet details

**Files:** create `src/components/PlanetDetail.tsx`, `src/components/PlanetCard.tsx`; modify `App.tsx` and `SolarSystemCanvas.tsx`.

**Interfaces:** app selection state uses a catalog ID; scene selection and accessible search/list selection both call the same `onSelect(id)` handler.

- [x] Add an integration checklist for selecting all eight planets via canvas and text controls, checking all requested fields, unknown moon count dates, source links, and the scale disclaimer.
- [x] Implement Explore controls for search, pause/resume, speed slider, camera reset, fullscreen, quality, favorites, recent picks, and random discovery; connect every control to app or scene behavior.
- [x] Implement a readable detail panel for selected planets and generic cards for named non-planet objects.
- [x] Run `pnpm test` and `pnpm build`; manually check selection and all controls in the running browser.

### Task 4: Home, gallery, comparisons, discoveries, and about

**Files:** create `src/components/Comparison.tsx`, `src/components/Glossary.tsx`, and focused view components as appropriate; modify `App.tsx` and `src/styles.css`.

**Interfaces:** navigation changes the active local view; comparison consumes planet IDs and uses `comparePlanetValues`; discovery/glossary copy comes from bundled data.

- [x] Verify the content outline: Home, Explore, Planets, Discoveries, About; planet gallery links to exploration; comparison updates from both selected planet inputs; favorite/recent lists reopen the selected object; glossary search filters entries.
- [x] Implement the views and working navigation, comparisons, favorites/recent shortcuts, discoveries, glossary, and source/disclaimer sections.
- [x] Run `pnpm test` and `pnpm build`; manually visit every view and exercise comparison, random discovery, and glossary filtering.

### Task 5: Quality, security, and delivery

**Files:** update `src/styles.css`, `index.html`, `public/_headers`, `.gitignore`, and `README.md`.

**Interfaces:** document install/start/build/test commands, offline operation, source/date context, credits, scale/motion model, limitations, dependency list, and security review.

- [x] Run automated test suite and production build; record exact result.
- [x] Run app locally and test viewport widths, keyboard selection, low/high quality, search, selection, comparison, favorites, fullscreen, pause/speed/reset, random discovery, recent shortcuts, and browser console. Reduced-motion and WebGL-unavailable modes were not forced; a DevTools network panel was unavailable, so source and CSP were checked instead. See `docs/qa-results.md`.
- [x] Add static-host security headers, descriptive page metadata, safe link defaults, performance notes, and local setup documentation.
- [x] Review for `dangerouslySetInnerHTML`, secrets/env files, external runtime requests, dead controls, and missing Three.js disposal; fix any issue and rerun tests/build.

## Execution Notes

The supplied workspace contains no Git repository, so this plan will be executed in place and no commits will be created. The generated project will remain self-contained and can be initialized as Git by its owner later.

