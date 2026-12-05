# QA results

Checked 3 December 2026 against the local development build.

## Automated checks

- `pnpm test` — 22 passed, 0 failed, including all eight dated planet records and reduced-motion policy.
- `pnpm build` — TypeScript check and Vite production build succeeded.
- `pnpm audit` — no known dependency vulnerabilities (checked 5 December 2026).
- Source scan — no `dangerouslySetInnerHTML`, `fetch`, or `XMLHttpRequest`; remote URLs are NASA source links, not runtime assets or APIs.

The production scene chunk is 538.83 kB before gzip and 135.87 kB after gzip. Vite emits its default raw-size warning for that dynamically imported Three.js chunk. The initial app chunk is 274.55 kB before gzip and 84.24 kB after gzip.

## Browser checks

- Visited Home, Explore, Planets, Discoveries, and About.
- Searched for Titan, selected it, and checked the natural-satellite detail card; checked Saturn’s measurement card and dated moon total.
- Compared Venus and Mars; verified `-65 °C`, rotation units, and `retrograde` labeling.
- Filtered the glossary to “retrograde” and expanded the matching term.
- Ran random discovery, reopened an item from recent history, and reset the camera to the full system.
- Toggled a favorite on and off, switched low and high detail, paused/resumed motion, and changed the speed.
- Exercised fullscreen denial; the app showed its fallback message and kept the other controls available.
- Inspected layouts at 320 px and 390 px wide; navigation and content remained reachable.
- Browser console returned no errors or warnings.
- The normal-motion Explore control remained enabled and the scene rendered after the reduced-motion change.

## Not forced in this session

- The browser was not made to run without WebGL, and the operating system’s reduced-motion preference was not changed. Unit tests cover reduced-motion policy and control state; the system preference still needs a browser/device-specific check.
- A DevTools network panel was not available through the browser control surface. The source scan found no runtime fetch/XHR requests, and the deployment CSP limits `connect-src` to the same origin.
- The static-host response headers were not checked on a deployed host. The app ships `public/_headers`; verify the deployed response when choosing a host.
