# Syllabus Scavenger Hunt — GitHub Pages Pilot Implementation Plan

Status: proposed implementation plan; no application code exists yet
Delivery stage: registration-free, browser-local public pilot
Target host: GitHub Pages
Technology: React, Vite, and TypeScript
Accessibility target: WCAG 2.2 Level AA for the delivered pilot workflow

## 1. Purpose and truth boundary

The immediate pilot is a functional evaluation experience. It lets a faculty
evaluator customize fictional course content in one browser, freeze a local
student-preview version, play the activity, and print a demonstration result.
It is not the authenticated multi-instructor product.

The pilot must state, before local customization and again on the result:

> This public pilot stores its data only in this browser. It has no accounts,
> private server storage, authoritative scoring, or verified completion
> reports. Do not enter student information or confidential syllabus content.

The pilot must never claim or imply:

- secure instructor registration or verified faculty status;
- private or institutionally approved syllabus storage;
- tenant isolation;
- authoritative, tamper-resistant, or server-verified scoring;
- verified student identity or completion;
- a shareable private activity, access code, or report;
- FERPA compliance;
- production readiness for real courses; or
- equivalence to the future authenticated application.

The full application remains governed by the server-authority, privacy, and
security requirements in `AGENTS.md` and the product documents. The pilot is a
deliberately narrower evaluation stage, not a relaxation of those future
requirements.

## 2. Technical architecture

Use a static single-page application with:

- React and TypeScript in strict mode;
- Vite for development, testing, and production builds;
- React Router using hash routing for reliable deep navigation on GitHub Pages;
- semantic HTML and scoped CSS using the approved design tokens;
- small, purpose-built application state and repository modules;
- browser storage behind a typed `PilotRepository` interface;
- a web-app manifest using local assets; and
- no runtime backend, API client, remote analytics, external AI, remote fonts,
  advertising, or third-party embeds.

The production base path is `/syllabi-ctf/`. Hash routes avoid dependence on a
GitHub Pages rewrite service:

```text
https://lilmnstr-xak3p.github.io/syllabi-ctf/#/
```

The base path must be a build setting rather than a domain constant so the
bundle can later move to another static path. Application code must navigate
through route helpers and must not concatenate GitHub URLs.

React context may carry the active pilot workspace and preference state.
Feature state belongs in feature reducers or hooks. Do not introduce a global
state library unless implementation demonstrates a need that the existing
boundaries cannot satisfy.

## 3. Exact pilot feature matrix

Only the controls in the **Included behavior** column may appear as interactive
controls in the pilot.

| Area                  | Included behavior                                                                                                                                                      | Explicitly omitted from the pilot                                                                            |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Entry                 | Pilot explanation; privacy/shared-browser warning; start with a fictional example; resume existing local workspace; clear local data                                   | Registration, `.edu` verification, sign-in, password reset, institution approval                             |
| Fictional examples    | Choose from versioned, clearly fictional example courses representing at least asynchronous and in-person or hybrid modalities                                         | Real institution policies, real contact information, claims that samples are templates approved by a college |
| Course setup          | Edit local course title, course code, section, term, modality, activity title, and mission labels                                                                      | Multi-course account dashboard, institution branding, instructor profile                                     |
| Syllabus source       | Review and edit fictional source excerpts; optionally paste local text only under §4                                                                                   | File upload, PDF/DOCX/HTML parsing, malware scanning, external extraction, AI generation                     |
| Challenges            | Add, edit, duplicate, activate/deactivate, and delete flag/code, short-answer, multiple-choice, multiple-response, and policy-scenario challenges                      | Advanced challenge types, pools, random subsets, prerequisites, arbitrary HTML, custom executable behavior   |
| Grounding             | Associate every active challenge with a local source excerpt, taxonomy category, objective, explanation, and citation label                                            | Claims of automated source verification or institutional policy validation                                   |
| Challenge settings    | Accepted-answer variants, case rule, hints and disclosed costs, attempt limit, points, required/optional status, feedback, and accessible move-up/move-down reordering | Drag-only ordering, hidden server rules, timer-based academic credit                                         |
| Readiness             | Run deterministic local validation; link every blocker to its editor; freeze only when no blocker remains                                                              | Server publication, public URL, access code, QR code, scheduled opening/closing                              |
| Preview version       | Create an immutable-in-practice browser-local snapshot; display version and creation time; edits create a new draft and require a new snapshot                         | Cryptographic immutability, database history, cross-device versioning                                        |
| Student preview entry | Explain pilot status; generate or validate a non-identifying handle; require privacy confirmation                                                                      | Student account, name, email, ID, identity verification                                                      |
| Tutorial              | One short, replayable, skippable practice interaction; explain source use, points, accuracy, completion, hints, resume, and pilot limitations                          | Scored tutorial, mandatory audio or animation                                                                |
| Student play          | Mission list; source labels; five included response types; hints; attempts; feedback; required progress; same-browser resume                                           | Public multiplayer activity, cross-device resume, server state, public leaderboard                           |
| Result                | Separate local game points, percentage, first-attempt accuracy, and completion; persistent “not server verified” label                                                 | Generic score, passing claim unless explicitly configured for the fictional demo, rank                       |
| Demonstration summary | Print a safe, visibly non-authoritative pilot summary                                                                                                                  | Signed PDF, verification token, QR verification, LMS submission evidence                                     |
| Preferences           | Reduced motion; theme preset selected from tested safe presets                                                                                                         | Arbitrary colors, CSS, JavaScript, asset upload, remote fonts, sound in the first pilot                      |
| Data control          | Explain storage scope and retention; clear all pilot data with confirmation; restart from fictional seed                                                               | Account export/deletion claims, server retention controls                                                    |

Deferred capabilities must be omitted from navigation, menus, forms, and result
actions. They must not appear as disabled buttons, “coming soon” controls, fake
success states, or disconnected mock screens. A concise limitations page may
describe the future application using non-interactive text.

## 4. Pending decision: local syllabus paste

`DEC-P01` is unresolved. Implementation must use a compile-time feature
configuration:

```text
allowLocalSyllabusPaste: false
```

Until the product owner approves local paste:

- no paste field, import action, or related navigation is rendered;
- evaluators edit only the supplied fictional excerpts; and
- tests assert that no paste control is present.

If the owner approves local paste, set the configuration to `true` only after
adding and testing all of the following:

- a disclosure immediately before the field stating that text stays in the
  current browser profile but may be visible to another user of that profile;
- “Do not paste student data, confidential information, access links, or
  restricted institutional content” guidance;
- explicit confirmation before the first save;
- plain-text input only, with no HTML interpretation;
- a documented maximum character count and storage-capacity error;
- a clearly visible **Clear pasted syllabus** action;
- exclusion of pasted content from printed summaries and diagnostic output;
- no automatic parsing beyond deterministic local text segmentation; and
- privacy tests showing the text causes no network request.

Approval of local paste does not approve file upload, external processing,
sharing, analytics, or server storage.

## 5. Fictional seed data

Ship at least two compact fixtures under `src/data/fixtures/`:

1. **Digital Research 101** — online asynchronous, no recurring live meeting.
2. **Community Technology Lab** — in-person or hybrid with explicitly sourced
   meeting and contingency information.

Every fixture must:

- use a fictional institution, people, links, dates, contact paths, and policy;
- include a visible `FICTIONAL DEMONSTRATION DATA` marker;
- contain sources across course identity, modality, communication, grading or
  progress, schedule, class rules, and institutional support;
- include locating, interpreting, and applying challenges;
- include all five pilot challenge types across the fixture set;
- avoid real emergency instructions, credentials, phone numbers, or URLs;
- include a stable fixture ID and schema version;
- satisfy the instructional quality rubric before release; and
- be safe to publish in source control and browser bundles.

Fixtures are read-only originals. Starting an example deep-clones it into a
local workspace. Resetting discards the workspace and recreates it from the
selected fixture after confirmation.

## 6. Browser-local versioned state

### 6.1 Storage model

Use one IndexedDB database with a single canonical root record key:

```text
database: syllabus-hunt-pilot
object store: state
root key: pilot:v1
```

The record contains:

```ts
type PilotEnvelope = {
  schemaVersion: 1;
  appBuildVersion: string;
  fixtureId: string;
  revision: number;
  createdAt: string;
  updatedAt: string;
  workspace: PilotWorkspace;
  frozenPreview?: PilotSnapshot;
  attempt?: PilotAttempt;
  preferences: {
    reducedMotion: boolean;
    themeId: SafeThemeId;
  };
};
```

Use IndexedDB only through `PilotRepository`. The repository must:

- parse unknown data through a runtime schema before use;
- apply explicit sequential migrations by schema version;
- never silently reinterpret an unknown future schema;
- recover from malformed or unavailable storage with an accessible explanation
  and a confirmed reset option;
- handle quota and private-browsing failures without claiming a save;
- write the validated root record in one read-write transaction;
- compare `revision` in that transaction and return a stale-tab conflict rather
  than overwrite a newer revision;
- notify other open tabs through `BroadcastChannel` when available, while still
  relying on the revision check for correctness;
- expose storage status as **Saved in this browser**, **Saving**, **Could not
  save**, or **Not saved**;
- delete the IndexedDB root record and clear in-memory pilot state on request;
  static application asset caches are separate and are not described as user
  data;
- avoid browser storage APIs outside this adapter.

Do not store credentials, real personal information, signing data, remote
tokens, or application secrets. Local data is readable and editable through
browser tools and may be removed by browser cleanup. The interface must explain
both facts.

### 6.2 Draft and frozen preview

The evaluator edits `workspace`. **Freeze student preview** runs readiness
validation and deep-copies only approved active content into `frozenPreview`.
The snapshot receives:

- a locally generated opaque preview ID;
- an incrementing local version number;
- a timestamp;
- the fixture and schema versions; and
- all presentation, source, challenge, answer, hint, and scoring configuration
  needed for deterministic local play.

The snapshot is “frozen” only within the normal pilot interface. Browser tools
can alter it. The UI and documentation must not use “secure,” “published,” or
“tamper-proof” for this state.

Editing the workspace never mutates the current snapshot. The evaluator must
freeze a new preview before changes appear in student mode.

### 6.3 Attempt and resume

A pilot attempt is bound to one frozen preview ID and records:

- non-identifying handle and privacy confirmation;
- tutorial state;
- stable challenge order;
- responses, charged hints, and accepted local outcomes;
- current mission/challenge;
- qualified locally calculated measures; and
- last-updated time.

Restore only an attempt whose schema and preview IDs still match. If a new
snapshot is frozen, ask whether to discard the old attempt; do not merge scoring
states. A duplicate submission action must be prevented while local evaluation
is running.

The pilot has no cross-browser or cross-device recovery. **Resume local
preview** must be labeled as same-browser behavior.

## 7. Deterministic non-authoritative scoring

Use the integer formulas and qualified measures in `docs/game-design.md` so the
pilot exercises the intended rules:

- integer challenge base points;
- publication-time integer hint and wrong-attempt costs;
- half-up rounding;
- a 50% minimum recovery-points floor;
- hints and retries affecting game points but not eventual mastery percentage;
- percentage based only on assigned required base points;
- first-attempt accuracy separate from percentage; and
- completion requiring all required challenges to be correct.

Scoring code must be a pure, deterministic module with unit and property tests.
Given the same frozen preview and attempt event sequence, it must produce the
same result.

Because the browser contains answer rules and performs scoring:

- every scoring screen displays **Pilot result — calculated in this browser,
  not server verified**;
- developer-tool manipulation is an acknowledged limitation;
- no result is called official, authoritative, verified, certified, or secure;
- no verification code or authenticity seal is generated;
- no score is presented as suitable LMS evidence; and
- answer rules are treated as public demonstration data.

Use specific field names: `gamePoints`, `percentage`,
`firstAttemptAccuracy`, and `completionStatus`. Do not use an unqualified
`score`.

## 8. Safe printable demonstration result

Provide an ordinary HTML result route with a functional **Print pilot summary**
button that calls the browser print dialog. Do not claim to generate a PDF;
users may choose their browser's “Save as PDF” option.

The print view contains:

- product name and activity title;
- fictional course/section/term;
- non-identifying handle;
- local preview version;
- completion timestamp;
- game points, percentage, first-attempt accuracy, and completion status;
- a short mission summary without answers or individual responses; and
- prominent text at the top and bottom: **NON-AUTHORITATIVE PILOT RESULT — NOT
  SERVER VERIFIED — NOT PROOF OF IDENTITY OR COMPLETION**.

The print view excludes:

- accepted answers and response history;
- source excerpts not needed to identify the fictional activity;
- verification codes, signatures, seals, or QR codes;
- LMS submission instructions;
- claims of instructor or institution approval; and
- pasted syllabus content if that feature is later enabled.

Print CSS must preserve the warning on every printed page where browser support
allows, use black text on white, avoid background-dependent meaning, expose
full metric labels, and avoid clipped content.

## 9. Routes and interface boundaries

Use the following hash routes:

```text
#/                         Pilot landing and resume
#/examples                 Fictional example selection
#/workspace                Local course and activity setup
#/workspace/sources        Fictional/local source review
#/workspace/challenges     Challenge list
#/workspace/challenges/new
#/workspace/challenges/:challengeId
#/workspace/readiness      Validation and freeze action
#/preview/welcome          Pilot/student notice and handle
#/preview/tutorial
#/preview/missions
#/preview/challenges/:challengeId
#/preview/results
#/preview/print
#/privacy                  Local-data explanation
#/limitations              Pilot/full-application boundary
```

Workspace routes use `EvaluatorLayout`; preview routes use `StudentPreviewLayout`.
The preview layout must display a persistent but unobtrusive **Local pilot
preview** marker. Routes reference locally generated IDs, not array positions.

On narrow screens, challenge list and editor are separate routes. On desktop,
the list may appear beside the editor without changing route semantics.
Browser Back must never submit an answer, charge a hint, freeze a preview, or
discard edits without warning.

## 10. Proposed files and modules

```text
.
├── package.json
├── pnpm-lock.yaml
├── vite.config.ts
├── tsconfig.json
├── index.html
├── public/
│   ├── manifest.webmanifest
│   └── icons/
├── src/
│   ├── main.tsx
│   ├── app/
│   │   ├── router.tsx
│   │   ├── feature-config.ts
│   │   └── error-boundary.tsx
│   ├── routes/
│   │   ├── pilot/
│   │   ├── evaluator/
│   │   └── preview/
│   ├── components/
│   │   ├── foundation/
│   │   ├── forms/
│   │   ├── feedback/
│   │   └── data-display/
│   ├── features/
│   │   ├── examples/
│   │   ├── workspace/
│   │   ├── sources/
│   │   ├── authoring/
│   │   ├── readiness/
│   │   ├── preview/
│   │   ├── scoring/
│   │   └── print-result/
│   ├── data/
│   │   ├── fixtures/
│   │   ├── schemas/
│   │   ├── migrations/
│   │   └── pilot-repository.ts
│   ├── domain/
│   │   ├── course.ts
│   │   ├── source.ts
│   │   ├── challenge.ts
│   │   ├── frozen-preview.ts
│   │   ├── attempt.ts
│   │   └── scoring.ts
│   ├── privacy/
│   │   ├── network-guard.ts
│   │   └── clear-pilot-data.ts
│   ├── styles/
│   │   ├── reset.css
│   │   ├── tokens.css
│   │   ├── themes.css
│   │   ├── utilities.css
│   │   └── print.css
│   └── sw.ts
├── tests/
│   ├── unit/
│   ├── component/
│   ├── accessibility/
│   ├── e2e/
│   ├── privacy/
│   └── visual/
└── .github/
    └── workflows/
        ├── ci.yml
        └── pages.yml
```

Keep domain functions independent of React and browser storage. The future API
client can implement repository interfaces without rewriting scoring-display,
form, or route components. Server migration still requires moving answer
validation, scoring, publication, identity, and reports entirely out of the
browser.

## 11. Validation and readiness

**Freeze student preview** must block when any active challenge:

- lacks an objective, category, source, prompt, supported response type, answer
  configuration, feedback, citation, or positive integer points;
- has an empty or contradictory answer set;
- lacks an accessible label or instructions;
- requests personal information;
- contains unsupported markup or a dangerous URL;
- has attempts or hint costs outside supported ranges; or
- is required but unreachable in the simple pilot mission order.

Readiness also blocks when:

- no active required challenge exists;
- a source conflict used by a challenge remains unresolved;
- class-rules or institutional-support content found in the fixture has not
  received evaluator review;
- the theme fails tested contrast;
- an asynchronous example incorrectly requires recurring meeting information;
  or
- the evaluator has not acknowledged that the snapshot and results are local
  and non-authoritative.

Warnings may identify narrow instructional coverage, repeated challenge type,
missing optional hints, or a high initial difficulty. Each blocker and warning
must link to a real correction path.

## 12. Static privacy and security controls

### 12.1 No-transmission guarantee

After the application shell is loaded, no syllabus, challenge, response,
handle, result, or browser-local state may leave the device.

The production application must:

- contain no `fetch`, `XMLHttpRequest`, WebSocket, EventSource, beacon, remote
  form action, or analytics path;
- use no CDN scripts, styles, fonts, images, embeds, error reporting, or remote
  imports;
- use only same-origin application assets;
- prevent user-authored external image or media URLs;
- permit safe plain-text links only if explicitly designed and reviewed;
- never include local data in a URL, fragment, document title, referrer, console
  log, exception message, or service-worker cache key; and
- have automated tests that fail on an unexpected network request.

Initial requests for the GitHub Pages HTML, scripts, styles, manifest, and icons
necessarily reach GitHub's hosting infrastructure. The
privacy notice must distinguish those static hosting requests from the
no-content-transmission guarantee.

### 12.2 Content handling

- Render all evaluator text through React text nodes.
- Do not use `dangerouslySetInnerHTML`.
- Do not support arbitrary HTML, Markdown HTML, CSS, JavaScript, data URLs, or
  SVG uploads.
- Normalize and length-limit text before storage and rendering.
- Validate imported data only if import/export is separately approved.
- Keep identifiers opaque and locally generated.
- Do not rely on secrecy of browser code or storage.
- Do not place secrets in the repository or build.

### 12.3 Browser policy

GitHub Pages does not provide application-controlled HTTP security headers.
Use a restrictive CSP meta element as defense in depth:

```text
default-src 'none';
script-src 'self';
style-src 'self';
img-src 'self' data:;
font-src 'self';
manifest-src 'self';
worker-src 'self';
connect-src 'none';
object-src 'none';
base-uri 'none';
form-action 'none'
```

Do not use inline scripts, inline event handlers, `eval`, or runtime code
generation. A CSP meta element cannot supply every header protection, including
`frame-ancestors`; document this GitHub Pages limitation and do not claim a
production-grade header posture. The future server must set CSP and all other
security headers at the HTTP layer.

## 13. Manifest and deferred service-worker policy

The first implementation is a responsive website and must remain fully usable
in a normal browser. It includes a valid manifest but does not register a
service worker or claim installability/offline operation. Native applications
are also deferred.

If a later pilot increment adds a service worker after review, it may cache
only:

- versioned, hashed application JavaScript and CSS;
- local icons and manifest assets;
- the generic HTML application shell; and
- bundled fictional fixtures that are already public.

It must not:

- read browser-local pilot records;
- synthesize or cache personalized HTML;
- cache print results, handles, responses, pasted content, or result data;
- implement background sync;
- queue actions;
- send push notifications; or
- contact a remote origin.

Use cache names containing the build version. Remove old static caches on
activation. When a new build is waiting, show a real **Update pilot** action and
warn the evaluator to save current edits. Do not force-reload during editing or
student play. A generic offline route may explain that cached pilot assets are
available; local save failures remain separate from network status.

Service-worker work requires a separate reviewed change with tests for first
load, cached reload, offline reload, updates, and old-cache removal. Clearing
pilot data never claims to remove public application assets.

## 14. Accessibility and UDL implementation

Apply `docs/design-system.md` and `docs/instructional-design.md` to every
included screen:

- a skip link first in DOM order, one `main`, and one visible `h1`;
- semantic headings, lists, fieldsets, legends, buttons, links, tables, and
  progress elements;
- persistent visible labels; placeholders are examples only;
- focusable error summaries linked to fields;
- route changes focused at the new heading;
- feedback headings focused after answer evaluation;
- polite status for save/progress and non-repeating assertive blocking errors;
- keyboard-complete authoring and play;
- move-up/move-down ordering, with no required drag;
- no hover-, color-, sound-, motion-, gesture-, or speed-only behavior;
- 44 by 44 CSS pixel project-standard standalone targets;
- 320 CSS pixel reflow with no page-level horizontal scrolling;
- 200% text resize, 400% zoom, WCAG text-spacing overrides, and orientation
  changes without lost controls or work;
- visible focus that is not obscured;
- `prefers-reduced-motion` plus an in-app reduced-motion choice;
- named text progress and status in addition to visual styling;
- source label and learning purpose for each challenge;
- clear hint and retry consequences before activation; and
- supportive, non-shaming feedback with a recovery action.

Theme presets may change atmosphere but not semantics, order, focus, target
size, status meaning, or scoring. Each shipped preset must pass contrast tests
in every supported mode.

## 15. Responsive and browser test matrix

The pilot supports responsive browsers, not separate native applications.

| Workflow                          | Browsers/devices                                                                    | Required sizes or modes                                                               |
| --------------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Evaluator setup and source review | Chrome, Firefox, Edge, Safari on desktop; iPad Safari                               | 320×568, 768×1024, 1024×768, 1440×900                                                 |
| Challenge authoring/readiness     | Chrome, Firefox, Edge, Safari; iPad Safari                                          | 320×568, 768×1024, 1024×768, 1440×900                                                 |
| Student preview and result        | Physical iPhone Safari, physical Android Chrome, desktop Safari/Chrome/Firefox/Edge | 320×568, 375×667, 390×844, 768×1024, 1440×900                                         |
| Print summary                     | Safari, Chrome, Firefox, Edge                                                       | portrait print preview and Save-as-PDF where offered                                  |
| Assistive technology              | VoiceOver with Safari; NVDA with Firefox or Chrome                                  | complete one evaluator edit and the full student preview                              |
| Preferences                       | reduced motion, forced colors/high contrast, dark mode                              | representative routes at mobile and desktop                                           |
| Reflow                            | all critical routes                                                                 | 200% text, 400% zoom, text-spacing override                                           |
| Resilience                        | supported browsers                                                                  | refresh, rotation, storage denied/full/corrupt, network unavailable before first load |

Automated checks:

- TypeScript strict compilation and linting;
- unit tests for schemas, migrations, validation, answer normalization, and all
  scoring invariants/examples;
- component tests for every rendered state and keyboard interaction;
- axe-core checks for every route and major validation/feedback state;
- Playwright end-to-end tests for the complete evaluator-to-result workflow;
- viewport overflow and target-size assertions;
- contrast checks for all tokens and presets;
- print-view snapshot/content tests;
- a production-build scan for remote origins, unsafe HTML paths, source maps,
  and forbidden server-only labels/actions; and
- a network audit that fails if any request leaves the pilot origin or if local
  content appears in a request URL/body/header.

Automated accessibility results do not establish WCAG conformance. Manual
keyboard, screen-reader, zoom/reflow, rotation, touch, and print testing remain
release gates.

## 16. CI and GitHub Pages deployment

Use two workflows.

### Pull-request and branch CI

On pull requests and pushes:

1. install the pinned Node LTS and package manager versions;
2. perform an immutable lockfile install;
3. run formatting check, lint, and TypeScript checks;
4. run unit, component, privacy, and accessibility tests;
5. build with the GitHub Pages base path;
6. serve the production artifact locally;
7. run Playwright end-to-end, network-audit, and responsive tests; and
8. upload test and accessibility artifacts without local pilot data.

### Pages deployment

On a protected `main` branch after CI succeeds:

1. build the exact reviewed commit;
2. verify the artifact contains no secret, source map, unexpected remote origin,
   or unapproved feature;
3. upload the `dist/` directory as the Pages artifact;
4. deploy through the official GitHub Pages action using only `pages: write`
   and `id-token: write`, with `contents: read`;
5. use a production environment and concurrency group to prevent overlapping
   deployments; and
6. run a post-deploy smoke test against the production URL.

Pin action revisions to reviewed immutable commit SHAs. No deployment workflow
may receive repository secrets because the static pilot requires none. A failed
quality, privacy, accessibility, or production smoke gate blocks deployment.

The production smoke test verifies:

- landing page and hashed routes load under `/syllabi-ctf/`;
- the fictional example workflow reaches a locally calculated result;
- refresh preserves the route and local state;
- CSP produces no unexpected violation;
- no unexpected origin is contacted and no application data is transmitted;
- the manifest and static assets use the correct base path; and
- the result and limitations labels are present.

## 17. Staged implementation tasks

### Stage 1 — Static foundation

Create the Vite/React/TypeScript project, hash router, tokens, application
shells, feature configuration, fictional fixtures, error boundary, and test
harness.

Exit: production build works at the Pages base path; only expected GitHub Pages
static-asset requests occur and no application data is transmitted;
landing, privacy, and limitations routes are complete and accessible.

### Stage 2 — Versioned local workspace

Implement runtime schemas, migration framework, `PilotRepository`, fixture
selection, local save states, reset/clear behavior, metadata editing, and source
review. Keep local syllabus paste absent unless `DEC-P01` is approved.

Exit: refresh restores validated local edits; denied/full/corrupt storage has a
truthful recovery path; clearing removes the pilot namespace.

### Stage 3 — Manual authoring

Implement the five included challenge editors, source/objective grounding,
answer settings, hints, attempts, points, activation, duplication, deletion,
and accessible reordering.

Exit: every visible control has real local behavior and state tests; no
unsupported challenge control appears.

### Stage 4 — Readiness and local snapshot

Implement blocker/warning validation, correction links, acknowledgement, and
deep-copied frozen previews with versioning.

Exit: invalid activities cannot freeze; workspace edits cannot mutate an
existing preview; a new preview receives a new local version.

### Stage 5 — Student preview

Implement handle guidance, privacy confirmation, tutorial, mission/challenge
flow, hints, attempts, deterministic scoring, feedback, progress, recovery, and
same-browser resume.

Exit: all five challenge types work with keyboard and screen reader; refresh
restores the last locally saved state; every score is explicitly local and
non-authoritative.

### Stage 6 — Result and print

Implement qualified result metrics, safe mission summary, print stylesheet,
and the functional print action.

Exit: result and print outputs contain the required warning, contain no answers
or pasted source, and make no verification or LMS-evidence claim.

### Stage 7 — Static release hardening

Add the manifest, CSP meta policy, production network audit, full
responsive/accessibility testing, and independent QA/privacy/security review.

Exit: all release gates pass with no unresolved critical or high-severity
pilot-scope finding.

### Stage 8 — Pages deployment

Add reviewed CI and Pages workflows, deploy the tested artifact, and run
production smoke tests.

Exit: the public URL works on the test matrix and exposes only approved,
functional pilot behavior.

## 18. Pilot acceptance tests

### Truthfulness and scope

- [ ] Every entry, preview, result, and print path identifies the browser-local
      pilot and its limitations.
- [ ] No UI claims an account, secure publication, authoritative score,
      verified report, private activity, or student identity.
- [ ] Authentication, access-code, QR-sharing, leaderboard, analytics, server
      report, and verification controls are absent.
- [ ] No enabled control is inactive, simulated, or disconnected from its
      labeled outcome.

### Local data and privacy

- [ ] Only the namespaced, schema-valid pilot record is stored.
- [ ] Refresh and rotation restore the last confirmed browser-local state.
- [ ] Storage denial, corruption, quota failure, and unknown schema have
      accessible, non-destructive explanations and recovery actions.
- [ ] **Clear pilot data** removes workspace, snapshot, attempt, handle, and
      preferences after confirmation.
- [ ] No syllabus, challenge, response, handle, or result data appears in a
      network request, URL, log, error report, or cache key.
- [ ] Production loads no remote analytics, fonts, scripts, styles, images,
      frames, or AI service.
- [ ] If local paste is unapproved, no paste control exists. If approved, every
      safeguard in §4 passes.

### Authoring and grounding

- [ ] An evaluator can create, edit, duplicate, activate, deactivate, delete,
      and reorder every included challenge type.
- [ ] Every active challenge maps to an objective, taxonomy category, source,
      answer rule, feedback, explanation, and citation.
- [ ] Readiness rejects all blockers in §11 and links to the correct editor.
- [ ] Asynchronous fictional content does not create an unsupported recurring
      meeting requirement.
- [ ] Freezing deep-copies a version; later workspace edits do not alter it.

### Student preview and scoring

- [ ] A generated or validated non-identifying handle and explicit confirmation
      are required before attempt creation.
- [ ] The tutorial is usable, skippable, replayable, and excluded from scoring.
- [ ] Flag/code, short answer, multiple choice, multiple response, and policy
      scenario paths produce deterministic local feedback.
- [ ] Duplicate activation does not double-charge a hint or submission.
- [ ] Scoring reproduces the game-design examples and invariants.
- [ ] Hints and retries can change game points but never eventual percentage or
      required completion.
- [ ] Completion, percentage, accuracy, and points remain separate.
- [ ] Refresh restores the same frozen version, stable challenge order, and
      locally saved progress.
- [ ] Browser manipulation is never represented as prevented or detected.

### Result and print

- [ ] Result and print views display the exact non-authoritative warning.
- [ ] The print action opens a usable browser print flow.
- [ ] Printed output contains qualified metrics and no answer, response,
      verification token, pasted content, or LMS-evidence claim.
- [ ] Print output remains legible without background color and does not clip at
      supported paper settings.

### Accessibility, UDL, and responsive behavior

- [ ] The entire evaluator and student-preview workflows complete at 320 CSS
      pixels without page-level horizontal scrolling.
- [ ] The workflows complete by keyboard and with the named screen-reader
      combinations.
- [ ] Focus order, focus visibility, route focus, dialog restoration, error
      summary, save status, and feedback announcements are correct.
- [ ] No interaction requires drag, hover, sound, motion, color, rapid response,
      or precise gesture.
- [ ] All standalone targets meet the 44-by-44-pixel project standard.
- [ ] Every theme passes required contrast; reduced motion and forced colors
      preserve meaning and action.
- [ ] 200% text, 400% zoom, text-spacing overrides, and rotation preserve work
      and controls.
- [ ] Each challenge exposes purpose, source, progress, consequences, feedback,
      and a clear next action.

### Manifest, CI, and deployment

- [ ] The manifest and all static assets work at the repository base path.
- [ ] The first release registers no service worker and makes no installability
      or offline-operation claim.
- [ ] CI passes formatting, types, lint, unit, component, accessibility,
      privacy, production-build, end-to-end, responsive, and print checks.
- [ ] The deployment artifact contains no secret, source map, unexpected remote
      origin, or server-only control.
- [ ] Production smoke tests pass after Pages deployment.
- [ ] No critical or high-severity independent pilot-scope finding remains.

## 19. Migration contract for the future full application

The pilot is not the security architecture for production. Preserve migration
paths by:

- keeping domain models and UI display models separate from browser persistence;
- defining repository interfaces rather than reading IndexedDB in
  components;
- keeping route construction behind helpers;
- keeping score display separate from the local scoring implementation;
- using qualified metrics that match future API terminology;
- storing frozen version IDs on attempts;
- keeping fixtures separate from evaluator data; and
- recording origin (`fictional_fixture` or, if approved, `browser_local_text`)
  on each source.

When approved server infrastructure exists:

1. replace hash routing with server-supported browser routes as appropriate;
2. replace `PilotRepository` with typed API repositories;
3. remove accepted answers and scoring logic from student-delivered bundles;
4. move validation, publication, scoring, attempts, rate limits, reports, and
   verification to the server;
5. add secure HttpOnly sessions, CSRF defenses, authorization, tenant
   isolation, database migrations, private storage, audit events, and HTTP
   security headers;
6. implement verified `.edu` instructor onboarding under its separately
   approved evidence and review policy;
7. replace the demonstration print summary with a server-generated,
   tamper-resistant report only after the protocol is approved; and
8. migrate browser-local pilot content only through an explicit,
   schema-validated, instructor-reviewed import flow. Do not silently upload
   existing browser data.

No pilot result or attempt may be promoted into an authoritative production
record. At most, approved pilot authoring content may become a new production
draft that an authenticated instructor reviews before publication.

## 20. Decisions and implementation defaults

Implementation may proceed with the following conservative defaults:

1. `allowLocalSyllabusPaste` is `false`; the first release uses fictional
   examples only until DEC-P01 is approved.
2. The first release is a responsive website for supported mobile, tablet, and
   desktop browsers. Service-worker installability and separate native apps are
   deferred until DEC-P03 is approved.

Leaderboard behavior does not block this pilot because no leaderboard is
included. Future leaderboard defaults remain a separate product decision.
