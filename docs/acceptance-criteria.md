# Syllabus Scavenger Hunt — Acceptance Criteria

The repository has two release targets:

1. a registration-free browser-only pilot hosted on GitHub Pages; and
2. a future authenticated full-stack application.

The pilot criteria below are the immediate release gate. The later sections
remain governing criteria for the authenticated application.

## GitHub Pages pilot

### Truthful scope

- The pilot identifies itself as a browser-only demonstration.
- It never claims authentication, tenant isolation, private server storage,
  server-authoritative scoring, cross-device persistence, or tamper-resistant
  reporting.
- Server-only features are absent from interactive navigation; no enabled
  control simulates login, secure publishing, access codes, verification,
  analytics, or authoritative PDF generation.
- Faculty evaluators can distinguish the pilot from planned production
  functionality without reading developer documentation.

### Functional faculty-evaluator workflow

- A faculty evaluator can select a fictional or clearly marked
  owner-authorized example, customize supported course/game fields, review
  grounded challenges, add/edit/delete/reorder the challenge types included in
  the pilot, and resolve validation errors.
- Owner-authorized examples expose only minimized excerpts and omit the source
  PDF, unnecessary instructor contact details, and contradictory facts from
  scored answers.
- All edits are real, persist in the current browser when promised, and can be
  cleared through an accessible confirmation flow.
- A preview snapshot does not silently change while a student-preview attempt
  is in progress.
- Optional browser-local syllabus paste, if approved, never leaves the browser
  and includes shared-device and confidential-information warnings.

### Functional student-preview workflow

- A user can choose or generate a non-identifying handle, complete the tutorial,
  navigate available missions, answer challenges, use hints, receive feedback,
  resume on the same browser, and reach a result.
- Game points, accuracy, percentage, and completion are calculated
  deterministically and displayed separately.
- Results and printable summaries visibly state “Pilot result — not server
  verified.”
- Clearing pilot data removes saved customization and attempts from the
  application-controlled browser storage.

### Static privacy and security

- Automated network tests confirm that handles, syllabus content, challenges,
  responses, and results are not transmitted.
- The build contains no analytics, advertising, external AI, remote fonts,
  remote scripts, answer-reporting endpoint, secret, credential, or production
  API configuration.
- User text is rendered as text, not unsafe HTML; imported data, if enabled, is
  schema/size validated and cannot introduce executable markup or URLs.
- Storage keys are versioned and parse failures recover safely without losing
  the ability to clear data.
- Service-worker caching, if enabled, caches only versioned static application
  assets and never makes unsupported network/offline claims.

### Pilot release gate

- Unit tests cover validation, source requirements, state transitions, scoring,
  storage migration/clearing, and malicious text/import cases.
- End-to-end tests cover the complete faculty-evaluator and student-preview
  workflows with no inactive controls.
- The pilot passes the applicable accessibility, 320px responsive, keyboard,
  reduced-motion, contrast, print, and cross-browser criteria.
- A production build succeeds using the GitHub Pages base path and contains no
  broken assets or routes.
- Independent review finds no unresolved critical or high-severity pilot-scope
  issue.

## Future authenticated application: instructor setup

- An instructor can register, authenticate, sign out, and resume a secure
  session.
- Registration collects only approved institution, academic email, department,
  role/title, and verification information.
- The registrant must control the academic mailbox before instructor access is
  granted. Verification and recovery tokens are single-use, time-limited,
  stored only in hashed form, and invalidated after use or credential change.
- Domain matching uses normalized exact institution-owned domains and safely
  handles case, subdomains, Unicode/IDNA, and lookalike domains without suffix
  guessing.
- Pending, verified, rejected, suspended, and manual-review states have
  accessible status, explanation, recovery, and appeal/contact behavior.
- A pending or rejected affiliation cannot publish or share an activity. Any
  limited draft access allowed while pending must be defined explicitly before
  implementation.
- Email-domain control is never displayed as proof of faculty identity unless
  an approved faculty-verification process produced that separate claim.
- An authenticated instructor can create a course, section, and term.
- A second instructor cannot read, infer, modify, or delete the first
  instructor's resources by changing browser or API identifiers.
- Validation, duplicate, expired-session, loading, success, and recoverable
  error states are usable and accessible.

## Future authenticated application: syllabus and authoring

- An instructor can paste syllabus text and review stored sections and excerpts.
- An instructor can manually create each MVP challenge type and associate it
  with a source excerpt.
- Publication is blocked when an active required challenge lacks a valid source,
  answer configuration, points, or accessible prompt.
- Conditional coverage does not require meeting-time questions for an
  asynchronous course without synchronous requirements.
- Class rules and institutional resources receive visible high-priority review.

## Future authenticated application: publish and access

- Publishing creates an immutable game version.
- The student URL uses an unguessable public identifier and the access code is
  rate-limited against enumeration.
- The instructor can copy the URL and download a working QR code.
- Paused, not-yet-open, and closed games return clear states without exposing
  private details.

## Future authenticated application: student play

- A student can enter without creating an account or providing a name, email
  address, or student ID.
- Handle guidance, validation, confirmation, and generated-handle alternatives
  are clear and keyboard/screen-reader accessible.
- The activity works at 320px without horizontal scrolling and survives refresh,
  rotation, and recoverable connectivity interruption.
- Every challenge can be completed without sound, color-only information,
  hover, drag, precise gestures, or rapid response.
- The browser cannot alter authoritative score, accuracy, completion, or
  eligibility by changing client state.

## Future authenticated application: results and verification

- The student receives distinct points, percentage, accuracy, and completion
  results.
- The leaderboard reveals only enabled privacy-minimized fields and can be
  disabled.
- The server generates a PDF that contains no answers, secrets, instructor
  notes, or other students' data.
- The instructor can verify the opaque report code and see values matching the
  stored attempt.
- Modified, unknown, expired, or replay-inappropriate verification data fails
  safely.

## Accessibility and UDL

- Automated and manual checks cover WCAG 2.2 AA criteria applicable to the
  delivered workflow.
- Focus order is logical, focus is visible, names and landmarks are meaningful,
  validation and status changes are announced, and recovery instructions are
  specific.
- Themes meet contrast requirements, motion respects reduced-motion settings,
  touch targets meet the adopted WCAG 2.2 sizing rule, and content remains
  usable with text zoom and reflow.
- The workflow supports multiple means of engagement, representation, and
  action/expression without changing the learning objective.

## Future authenticated application release gate

- Relevant unit, integration, authorization, security, accessibility, and
  end-to-end tests pass.
- Mobile, tablet, and desktop browser paths are visually inspected.
- No critical or high-severity independent review finding remains unresolved.
- Documentation, contracts, decisions, and known limitations match the
  implementation.
- No visible interface control is inactive or backed only by mock behavior.
