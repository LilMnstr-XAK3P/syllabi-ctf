# Syllabus Scavenger Hunt — Architecture

Status: approved two-stage architecture baseline
Applies to: the GitHub Pages pilot and the future authenticated application

## 1. Architectural decision

The product has two deliberately different delivery stages:

1. **Pilot:** a registration-free static web application hosted on GitHub
   Pages. It is a real, accessible browser experience, but all activity data and
   calculations remain on the evaluator's device.
2. **Full application:** a portable, authenticated TypeScript application with
   a trusted server, PostgreSQL, private storage, background jobs, authoritative
   scoring, and report verification. It begins only after suitable hosting,
   email, database, storage, backup, and operational ownership are approved.

The pilot is not a thin client for an undeployed backend and must not imitate
server-only trust. The future application is not constrained to GitHub Pages or
GitHub-specific runtime services.

## 2. Shared architectural principles

- TypeScript is the implementation language for browser and server components.
- Domain terms and qualified measures (`gamePoints`, `percentage`,
  `firstAttemptAccuracy`, `completionStatus`, and `passingStatus`) remain
  consistent across both stages.
- Challenge grounding, instructor review, accessibility, UDL, responsive
  behavior, and deterministic game rules apply in both stages.
- Browser input, imported data, pasted content, uploaded files, handles, and
  identifiers are untrusted.
- Deferred functionality is omitted, not represented by inactive controls or
  mock success.
- External AI is disabled. No syllabus content is sent to an AI provider.
- Native iOS and Android applications are outside the current scope. The
  responsive-web delivery decision remains pending product-owner confirmation.

## 3. Stage 1: GitHub Pages pilot

### 3.1 Runtime and trust boundary

```mermaid
flowchart LR
    GH["GitHub Pages\nstatic HTML, CSS, JavaScript"] --> B["Evaluator browser"]
    B --> M["In-memory state"]
    B <--> L["Browser-local storage"]
    B --> P["Print/download generated locally\nif implemented"]
```

GitHub Pages serves versioned static assets. After loading, the pilot performs
authoring, validation, preview, play, scoring, and persistence in the browser.
There is:

- no application API;
- no server process or server session;
- no registration, authentication, email, or faculty verification;
- no database, private object storage, job queue, or audit service;
- no public activity sharing, cross-device synchronization, or public
  leaderboard;
- no authoritative score, tamper-resistant report, or instructor verification;
- no secret or answer key that can be protected from a browser user.

The browser and its local storage are one untrusted trust zone. Developer tools,
extensions, other users of the browser profile, and local file access can read
or alter pilot data. Every result must therefore say **Pilot result — not server
verified**.

### 3.2 Pilot components

The pilot should use a React/Vite static build with framework-independent domain
modules:

- `pilot-domain`: fictional course, syllabus, challenge, validation, immutable
  local preview snapshot, and scoring rules;
- `pilot-store`: versioned browser-local persistence, schema validation,
  migration, reset, and corruption recovery;
- `faculty-workspace`: local customization, source review, manual challenge
  authoring, readiness, and preview;
- `student-preview`: privacy notice, handle, tutorial, missions, feedback,
  result, and same-browser resume;
- `ui`: semantic, accessible, responsive components and design tokens.

This document defines boundaries, not repository layout. The lead architect
must approve the actual layout before implementation.

### 3.3 Pilot persistence

Use IndexedDB behind a small storage interface rather than exposing storage
calls throughout the UI. Persist only:

- a schema/version marker;
- a fictional or owner-authorized-source working draft and safe customizations;
- a frozen local preview snapshot;
- the current same-browser demonstration attempt and result;
- accessibility/display preferences that are necessary to restore the
  experience.

The interface must provide a visible **Clear pilot data** action. It must state
that data belongs to the current browser profile, can be altered or lost, may
be visible to another profile user, and does not synchronize.

Optional pasted syllabus content remains a pending product-owner decision. The
pilot model may use fictional sources and minimized excerpts from syllabi whose
publication the product owner explicitly authorized. Those curated excerpts
are public static assets; the source PDFs are not bundled. Import and export
remain absent until their schemas, validation, and privacy review are approved.

### 3.4 Pilot network policy

The app may request only the static same-origin assets required to load and
navigate the site. Application code must not transmit course, syllabus,
challenge, answer, handle, attempt, result, or usage data.

Do not include remote analytics, error reporting, advertising, AI, fonts,
media, embeds, or third-party scripts. A service worker, if later approved,
must cache only versioned static assets and must not create claims of secure
offline storage.

GitHub, the user's network, and the browser may process ordinary web-request
metadata such as IP address and user agent while serving static assets. That is
hosting metadata, not application-submitted activity data, and must not be
described as “no network processing.”

### 3.5 Pilot deployment

- Build a static artifact with relative/base paths compatible with the
  repository's GitHub Pages URL.
- Deploy only from reviewed, protected CI configuration.
- Pin dependencies and the runtime used by CI.
- Keep source maps out of production unless their publication receives a
  security review.
- Use a route strategy compatible with static hosting, such as hash routing or
  a verified Pages fallback, so refresh does not produce false 404 states.
- Never place secrets, private keys, API tokens, real answer banks, or
  institution-private content in source, build output, CI artifacts, or client
  environment variables.

GitHub Pages controls some response headers. The pilot must use every available
static-site defense, including a restrictive HTML CSP meta policy when
compatible, while documenting headers that Pages cannot configure.

## 4. Stage 2: authenticated full application

### 4.1 Portable modular monolith

Use a pnpm TypeScript workspace with these deployable units:

- **Web:** React/Vite responsive application.
- **API:** Node.js LTS and Fastify, exposing same-origin REST endpoints.
- **Worker:** the same domain/infrastructure code in a separately runnable
  process for email, parsing, reports, retention, and other durable jobs.
- **Database:** PostgreSQL with reviewed, forward migrations.
- **Private storage:** an adapter with local-development and
  institution-selected implementations.

Shared packages contain domain rules, API contracts, database access,
authorization, storage/jobs interfaces, configuration, and observability.
Production may serve static web assets from the API/reverse proxy so browser
and API remain same-origin.

```mermaid
flowchart LR
    I["Instructor browser"] --> RP["TLS reverse proxy"]
    S["Student browser"] --> RP
    RP --> W["Static web"]
    RP --> API["Fastify API"]
    API --> DB[("PostgreSQL")]
    API --> OS["Private object storage"]
    API --> J[("Durable job/outbox tables")]
    WK["Worker"] --> J
    WK --> DB
    WK --> OS
    WK --> SMTP["Approved SMTP service"]
```

### 4.2 Future trust zones

1. **Public browser zone:** all input is untrusted; it receives no credentials,
   accepted-answer rules, signing material, or privileged validation logic.
2. **Authenticated instructor zone:** an opaque server session identifies an
   instructor, but every request still requires server ownership checks.
3. **Student-attempt zone:** a high-entropy attempt capability authorizes only
   one attempt and the minimum related operations.
4. **Application zone:** API and worker enforce domain transitions,
   authorization, scoring, versioning, and data minimization.
5. **Data zone:** PostgreSQL and private storage are reachable only by
   least-privilege application roles.
6. **Parser zone:** untrusted files are processed by a resource-limited,
   no-network, non-root worker boundary.
7. **Operational zone:** migrations, backups, secrets, affiliation review, and
   incident response require separately authorized operators.

### 4.3 Future instructor identity

The initial authenticated release is U.S.-focused and requires:

- control of an address whose normalized domain literally ends in `.edu`;
- minimal school information: institution, department, and role/title;
- an explicit approval state.

Mailbox verification proves control of the address, not faculty employment.
The UI and data model must say **academic email verified** unless a separately
approved manual or institutional process verifies faculty status. The evidence,
reviewer role, review retention, and appeal process remain product-owner
decisions.

Passwords use Argon2id with reviewed parameters. Email verification and reset
tokens are random, single-use, time-limited, and stored only as keyed hashes.
Sessions are opaque, revocable, rotated, server-side records delivered through
`Secure`, `HttpOnly`, `SameSite=Lax`, host-only cookies. The design retains
future OIDC/SAML and MFA boundaries without enabling inactive controls.

### 4.4 Ownership and authority

Institution affiliation is metadata, not an implicit sharing tenant.
Instructor account ownership is the MVP authorization boundary. Every
instructor-owned aggregate carries its owner and is queried through an actor
context; PostgreSQL row-level security provides defense in depth.

Publishing creates an immutable CTF version containing frozen source,
challenges, answer rules, scoring, theme, access, and feedback configuration.
Attempts bind permanently to that version. Only the server selects pools and
option order, validates submissions, calculates qualified results, finalizes
completion/passing state, creates reports, and verifies report codes.

## 5. Local development and deployment portability

Local development uses Docker Compose or equivalent reproducible commands for
PostgreSQL, API, worker, private filesystem storage, and Mailpit. Fictional seed
data is the only repository-provided data.

Production artifacts are OCI containers and static assets. Configuration is
environment-provided and schema-validated. The application assumes no paid or
proprietary service:

- SMTP is behind an adapter;
- storage supports local private filesystem and future S3-compatible or
  institution-approved implementations;
- durable jobs use PostgreSQL initially;
- secrets come from mounted files or an institution-approved secret mechanism;
- TLS and backups are deployment responsibilities with documented checks.

The database migration role is separate from runtime roles. Migrations do not
run implicitly on every server start.

## 6. Migration from pilot to full application

The pilot is not a production database and receives no automatic cloud sync.
Migration proceeds deliberately:

1. stabilize shared TypeScript domain schemas and scoring fixtures;
2. preserve pilot schema versions and deterministic migrations locally;
3. introduce future API contracts without changing the pilot into a network
   client;
4. implement authentication, ownership, PostgreSQL, and private storage behind
   approved hosting;
5. reimplement publish, attempt, scoring, and report operations as server
   commands;
6. remove browser access to accepted answers and authoritative calculations;
7. if pilot JSON import is later approved, treat it as untrusted draft content,
   validate every field, require instructor review, and never import pilot
   results as authoritative attempts;
8. independently test security, privacy, accessibility, backups, and
   operations before public authenticated use.

Shared identifiers are semantic names, not promises that browser-local record
IDs will become server IDs.

## 7. Architecture change control

Lead-architect approval is required for changes to stage boundaries, identity,
ownership, shared schemas, APIs, versioning, scoring, reports, storage, or
deployment commitments. Product-owner approval is required for paid services,
hosting, student data, faculty verification, local syllabus paste, native
delivery, leaderboard defaults, and retention periods.

## 8. Verification gates

### Pilot

- Static build has no secrets and makes no application-data network request.
- A fresh browser completes the fictional author-preview-play-result flow.
- Local persistence, version migration, corruption recovery, and clear-data
  behavior work.
- Results and printable artifacts are visibly non-authoritative.
- XSS/import, dependency, keyboard, screen-reader, reduced-motion, reflow,
  contrast, and current-browser tests pass.
- Future server-only controls are absent.

### Full application

- Authentication, session, CSRF, ownership/RLS, cross-instructor denial,
  immutable publish, idempotent submission, server scoring, report
  verification, upload isolation, rate limit, retention, migration, backup
  restore, accessibility, and responsive end-to-end tests pass.
- No answer key, secret, private object path, or privileged rule appears in a
  browser bundle or student API response.
- No critical or high-severity independent finding remains unresolved.

The pilot sections of `docs/acceptance-criteria.md`, this document,
`docs/mvp-scope.md`, and `docs/pilot-implementation-plan.md` govern the immediate
release. Future-authenticated-application sections do not authorize server-only
controls in the pilot.
