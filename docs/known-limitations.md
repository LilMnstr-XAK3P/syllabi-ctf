# Syllabus Scavenger Hunt — Known Limitations

## Current repository state

The repository contains a registration-free, browser-only pilot designed for
GitHub Pages. It supports fictional and owner-authorized example selection,
local evaluator customization, readiness checks, a frozen student preview,
challenge play, hints, browser-local progress, results, and printing. The
authenticated full-stack application is deferred until approved hosting is
available.

## GitHub Pages pilot limitations

- GitHub Pages serves static files; it does not provide the application server,
  database, private file storage, worker, or email service required by the
  complete product.
- Pilot data is stored only in the current browser profile and can be read by
  another person who uses that profile.
- Pilot data does not automatically move across browsers or devices and can be
  lost when browser data is cleared.
- Pilot scoring and printable results can be manipulated by the browser user
  and are not authoritative academic evidence.
- The pilot cannot securely publish private activities, issue trusted access
  codes, isolate instructor tenants, provide a public leaderboard, or verify
  completion reports.
- Fictional examples remain available. Four public examples also contain
  minimized excerpts from product-owner-authorized Spring 2026 syllabi. The
  source PDFs are not published, and unnecessary instructor contact details
  are excluded.
- Whether faculty may paste browser-local syllabus text remains a separate
  product-owner decision.
- Personal-information phrase detection is a defensive authoring guardrail, not
  comprehensive data-loss prevention. The pilot prohibition on entering
  student or confidential information remains authoritative.
- Automated tests exercise the core domain, storage, persistence ordering,
  validation, component behavior, the evaluator-to-result path in Chromium,
  Firefox, and WebKit, axe-core checks, blocked external requests, print media,
  and a 320-pixel viewport. These checks are not a substitute for independent
  assistive-technology, native 400% browser zoom, touch/rotation, forced-colors,
  and real print-preview/PDF testing.

## Deliberately deferred from the first vertical slice

- Native iOS and Android applications; the planned product is a responsive,
  platform-neutral web application unless the product owner later expands it.
- Institutional SSO and production email delivery.
- External AI-assisted syllabus processing.
- Complete batch parsing for every document type.
- Advanced authoring mechanics, themes, analytics, exports, and retention
  automation.

These are scope boundaries, not completed features. They must not appear as
active controls until they function end to end.

## Compliance and institutional review

- The product targets WCAG 2.2 Level AA, but conformance cannot be claimed until
  the implemented application is independently tested.
- The product uses privacy and data-minimization safeguards but does not claim
  FERPA compliance.
- College legal, privacy, accessibility, security, records-retention, identity,
  and hosting reviews remain required before institutional production use.

## Identity limitation

A student-selected handle does not identify the student. The LMS submission of
a server-verifiable report is the intended bridge to the institution's student
identity, and the institution must determine whether that evidence is adequate
for its academic process.
