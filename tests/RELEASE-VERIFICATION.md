# Pilot release verification

The pilot has two complementary automated release suites:

- `release-contracts.test.ts` checks the no-remote-origin, CSP, manifest,
  print-content, print-CSS, selected contrast-pair, and responsive-CSS
  contracts.
- Playwright exercises the evaluator-to-result workflow in Chromium, Firefox,
  and WebKit; runs axe-core on core routes and states; intercepts unexpected
  external requests; checks the 320 CSS pixel layout and reduced-motion
  behavior; and evaluates print-media content.
- After a successful Pages deployment, the deployment workflow runs a Chromium
  smoke test against the production URL and verifies assets, hash routing,
  IndexedDB persistence, and absence of console errors.

These checks do not establish WCAG conformance. Before a broad or institutional
release, complete and record manual keyboard, VoiceOver/NVDA, native browser
zoom at 400%, touch/rotation, forced-colors, and real print-preview/PDF checks
on the supported platform matrix. The public pilot must continue to avoid any
claim of production readiness, FERPA compliance, or server-verified results.
