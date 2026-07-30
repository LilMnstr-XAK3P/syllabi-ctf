# Syllabus Scavenger Hunt — MVP Scope

## Immediate pilot goal

Deliver a registration-free, accessible, mobile-first demonstration through
GitHub Pages. A faculty evaluator can customize a browser-local fictional or
owner-authorized example, preview it, and play it as a student. The pilot uses
real interface behavior, validation, scoring, feedback, recovery, and local
persistence, but does not pretend to provide server security or authoritative
verification.

The pilot is a working browser application, not a clickable mockup.

## Pilot safety boundary

- No accounts, authentication, database, server API, private object storage,
  email delivery, or tenant model.
- No claim that locally calculated scores or generated summaries are
  tamper-resistant or suitable as authoritative LMS evidence.
- No real student data and no public leaderboard.
- No remote analytics, advertising, AI provider, CDN font, or third-party data
  transmission.
- Browser-local data is clearly labeled, can be cleared, and may be visible to
  another person using the same browser profile.
- Features that require a trusted server are omitted and identified in the
  limitations documentation, not exposed as inactive controls.

## Included in the GitHub Pages pilot

### Faculty evaluator mode

- Start from fictional examples or minimized, clearly marked excerpts from
  product-owner-authorized syllabi.
- Edit course, section, term, modality, game title, mission labels, and safe
  theme choices in the current browser.
- Optionally paste local syllabus text only if the product owner approves that
  privacy boundary.
- Review source excerpts.
- Manual challenge authoring for:
  - flag/code;
  - short answer;
  - multiple choice;
  - multiple response;
  - policy scenario.
- Accepted-answer variants, hints, attempts, explanations, citations, points,
  required status, activation, and accessible reorder controls.
- Student preview and publish readiness validation.
- A browser-local frozen preview snapshot that is clearly non-authoritative.
- Export/import of a clearly labeled pilot JSON package may be added only after
  validation and privacy review.

### Student-preview mode

- Clear demonstration/privacy notice and generated or validated anonymous
  handle.
- Short accessible tutorial.
- Mission/challenge flow with hints, feedback, progress, save/resume, and
  connectivity recovery.
- Browser-calculated game points, accuracy, and completion result labeled
  “Pilot result — not server verified.”
- Printable/downloadable demonstration summary only if it is visibly marked as
  non-authoritative.

### Pilot platform

- Responsive operation at 320px, tablet, and desktop widths.
- WCAG 2.2 AA acceptance checks for the delivered workflow.
- UDL-informed interaction and content patterns.
- Browser-local storage with versioned demonstration data and an accessible
  clear control.
- Strict static-site security headers where GitHub Pages permits them, no inline
  unsafe rendering, validated import/export if provided, and no remote data
  collection.
- Automated unit, accessibility, and end-to-end tests for the pilot workflow.
- GitHub-hosted source, CI, and Pages deployment.

## Deferred to the authenticated full application

- Instructor registration with verified U.S. `.edu` email and school
  information.
- Server authentication, tenant isolation, PostgreSQL, private storage, jobs,
  email, rate limits, and audit logs.
- Authoritative scoring, report signatures, instructor verification, shareable
  private activities, public access codes, and server-backed QR entry.
- Production email provider and institutional SSO.
- External AI-assisted generation.
- Full PDF/DOCX/HTML batch extraction and malware service integration.
- Course duplication and reusable templates.
- Advanced question types, pools, random subsets, and prerequisites.
- Full theme editor, asset uploads, and optional sound.
- Advanced analytics, exports, and suspicious-attempt heuristics.
- Full retention/export/account-deletion automation.
- Native iOS or Android applications.

Deferred features must not appear as enabled controls. An extension point may be
documented, but the interface must label unavailable functionality honestly or
omit it.

## Pilot implementation increments

1. **Foundation:** two-stage architecture, pilot safety boundary, design system,
   instructional model, game rules, and acceptance criteria.
2. **Pilot workspace:** demonstration course selection, local customization,
   challenge authoring, validation, and preview snapshot.
3. **Student preview:** handle guidance, tutorial, mission flow, deterministic
   browser scoring, feedback, and same-browser resume.
4. **Demonstration result:** clearly non-authoritative result and printable
   summary.
5. **Release gate:** independent static-site security, privacy, accessibility,
   responsive, and functional review.
6. **GitHub Pages:** CI build and production deployment.

## Pilot exit criteria

- The central workflow operates end to end with no inactive controls.
- Every screen clearly distinguishes the pilot from the future secure
  application.
- No network request transmits syllabus, challenge, response, handle, or result
  data.
- Browser manipulation is acknowledged as a pilot limitation; no result is
  described as authoritative.
- Every frozen-preview challenge has an evaluator-confirmed local source or
  citation.
- The student workflow passes keyboard, screen-reader semantics, reduced-motion,
  contrast, zoom/reflow, and 320px checks.
- Mobile and desktop browser paths are visually and functionally verified.
- No critical or high-severity pilot-scope review findings remain.
- Architecture, decisions, known limitations, local setup, and deployment
  guidance are current.
- Future server-only features are absent from the interactive pilot.
