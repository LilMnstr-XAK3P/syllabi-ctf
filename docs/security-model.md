# Syllabus Scavenger Hunt — Security Model

Status: stage-specific threat model and release gates
Target: OWASP-informed secure design; not a compliance certification

## 1. Security claims by stage

### GitHub Pages pilot

The pilot can claim:

- static delivery over the hosting platform's HTTPS;
- no application-data transmission;
- validated local input and persistence;
- resistance to unintended script/content execution within its implemented
  threat model;
- dependency, build, accessibility, and functional verification.

It cannot claim:

- authenticated users or tenant isolation;
- private or tamper-resistant browser storage;
- secret answer keys;
- authoritative scoring, reports, or verification;
- public activity access control;
- protection from a malicious browser user, extension, shared profile, device
  administrator, or compromised device.

### Future authenticated application

Only the trusted server can authenticate instructors, authorize ownership,
protect accepted answers, publish immutable versions, score attempts, issue
reports, and verify report codes.

## 2. Pilot threat model

### 2.1 Assets

- application integrity and availability;
- fictional/local evaluator content;
- accessibility and truthfulness of the workflow;
- the user's expectation that activity data is not transmitted;
- repository, dependency, CI, and Pages deployment integrity.

### 2.2 Threats and controls

| Threat                                                                     | Required controls                                                                                                                     |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Stored/reflected/DOM XSS through prompts, themes, handles, import, or URLs | render text as text; no raw HTML; strict URL schemes; no `eval`, dynamic script, or unsafe markdown; CSP; malicious-input tests       |
| Prototype pollution/schema confusion                                       | complete runtime schema validation, unknown-key rejection, immutable domain transforms                                                |
| Local data disclosure                                                      | prominent shared-device notice, fictional defaults, no identity data, clear-data control; never claim local storage is private        |
| Local result/answer manipulation                                           | explicit non-authoritative labeling; no LMS verification claim; no security-sensitive pilot use                                       |
| Network exfiltration                                                       | no analytics/telemetry/remote fonts/AI/third-party script; restrictive connect policy; browser traffic tests                          |
| Supply-chain compromise                                                    | lockfile, pinned CI/runtime, dependency review/scanning, minimal packages, reproducible build, protected deployment                   |
| Secret leakage                                                             | no client secrets; repository/build/Pages artifact secret scanning; no private source maps/content                                    |
| Malicious import                                                           | import absent until approved; later strict size/schema/depth limits, plain data only, no automatic URLs/assets, review before use     |
| Clickjacking/phishing                                                      | platform-supported framing controls where available; visible product/origin identity; no credentials or consequential action in pilot |
| Service-worker persistence                                                 | omit initially or restrict to versioned static assets with update/recovery tests                                                      |
| Stale/corrupt IndexedDB                                                    | envelope version validation, deterministic migrations, accessible recovery and complete clear                                         |
| Denial of service from large local input                                   | field, collection, recursion, rendering, and storage quotas; optional paste remains disabled pending approval                         |

GitHub Pages may not permit all response headers. Use a restrictive CSP meta
policy where compatible, no inline executable code, no third-party origins, and
document the limits of meta-delivered CSP. Do not claim response-header controls
that deployment inspection does not confirm.

## 3. Future identity and session security

- Normalize email with a documented policy and normalize the domain through
  safe IDNA processing before comparison.
- The initial authenticated release accepts only an address whose normalized
  domain literally ends in `.edu`; exact institution-domain records must
  prevent suffix guessing and lookalike approval.
- Complete a single-use mailbox challenge before instructor access.
- Collect minimal institution, department, and role/title information and track
  `academic mailbox`, `faculty`, and `approval` as separate states.
- Never present mailbox control as proof of faculty employment. Manual faculty
  verification evidence and reviewer policy remain pending.
- Hash passwords with Argon2id using measured, versioned parameters; permit
  password managers and paste; screen against compromised/common passwords
  without sending the password to an unapproved service.
- Store only keyed hashes of 256-bit verification, reset, session, attempt, and
  report lookup tokens. Tokens are purpose-bound, expiring, revocable, and
  rotated on privilege changes.
- Instructor session cookie: host-only `__Host-` name, `Secure`, `HttpOnly`,
  `SameSite=Lax`, `Path=/`; idle and absolute expiry; revoke on logout,
  password reset, account suspension, or relevant affiliation change.
- Prevent session fixation by issuing a new session at authentication and
  privilege transitions.
- Use generic registration, sign-in, and recovery responses to limit account
  enumeration.
- Preserve future MFA and OIDC/SAML adapter boundaries without exposing
  nonfunctional controls.

## 4. Future authorization and tenant isolation

- Every instructor route derives its actor from the server session.
- Never accept an owner ID, institution claim, hidden UI state, or client role
  as authorization.
- All repository/service operations require actor context and owner scope.
- PostgreSQL row-level security enforces owner equality as defense in depth.
- Use separate migration, API, and worker database roles. Runtime roles cannot
  disable RLS or perform schema changes.
- Use composite owner-consistent foreign keys where practical.
- Public IDs are opaque and do not bypass ownership.
- Foreign and nonexistent resources produce responses that do not reveal
  another instructor's data.
- Institution affiliation is not a shared tenant and grants no cross-instructor
  access.

Authorization tests must use at least two instructors at different
institutions and try read, list, infer, create-child, update, publish, download,
verify, export, archive, and delete operations across the boundary.

## 5. Browser and HTTP defenses

- Keep web and API same-origin; disable broad CORS.
- Require CSRF tokens for cookie-authenticated state changes and validate
  `Origin` plus Fetch Metadata.
- Set production CSP with nonces/hashes, restrictive `default-src`, no unsafe
  inline/eval, controlled `connect-src`, `object-src 'none'`, and
  `frame-ancestors 'none'`.
- Set HSTS after correct HTTPS deployment, `X-Content-Type-Options: nosniff`,
  strict referrer policy, restrictive permissions policy, and safe cache
  controls for private responses.
- Encode output by context. Store plain text or an explicitly sanitized,
  minimal formatting subset; prohibit instructor JavaScript and arbitrary
  HTML/CSS.
- Validate all request bodies, parameters, filenames, headers, and response
  schemas with size/depth/count limits.
- Use parameterized queries/type-safe data access. Never concatenate
  user-controlled SQL identifiers.
- Avoid secrets and attempt capabilities in URLs, referrers, analytics, and
  logs.

## 6. Published content, scoring, and attempt integrity

- Publish only after source, answer, accessibility, graph, theme, scoring, and
  instructor-review gates pass.
- One transaction materializes an immutable CTF version. Existing attempts
  remain bound to it.
- The server creates unpredictable activity locators, attempt capabilities,
  pool draws, and option order.
- Student responses never contain proposed points, correctness, completion,
  passing, rank, or report state.
- Lock the attempt/challenge state within a submission transaction.
- Require a unique idempotency key and return the original result for a
  duplicate.
- Invalid, unauthorized, stale, rate-limited, duplicate, or failed requests do
  not consume a scored attempt.
- Store an immutable score-event ledger and reconcile derived results against
  the frozen version.
- Never send accepted answers, private normalization rules, seeds, answer
  hashes suitable for offline guessing, or report keys to the browser.

The pilot implements the same formulas for demonstration but cannot provide
these integrity claims.

## 7. Upload and parser security

The immediate pilot has no file upload. Optional local text paste remains
disabled until approved and is never sent or treated as a trusted file.

The future application:

- generates object keys and ignores client paths;
- checks size, extension, declared MIME, detected MIME/signature, file count,
  page count, and decompression ratio;
- quarantines originals in private storage;
- exposes no predictable or public object URL;
- calls a malware-scanner interface under an explicit unavailable policy;
- parses as a non-root process/container with read-only root filesystem,
  dedicated temporary storage, no network, and CPU/memory/time/output limits;
- disables macros, scripts, external resources, embedded fetches, and shell
  execution;
- emits plain text/structure only and sanitizes any student-visible excerpt;
- treats prompt-like document instructions as untrusted content;
- removes temporary files and audits state transitions.

The first future upload type must be selected and threat-tested before its UI is
enabled. Supporting every PRD format is not an excuse to ship unsafe generic
parsing.

## 8. Rate limiting and abuse controls

Future controls use layered, configurable limits:

- normalized email/account plus short-lived rotating network bucket for
  registration, sign-in, verification, and reset;
- activity/code plus rotating network bucket for entry enumeration;
- attempt capability for submissions and hints;
- instructor plus report-code prefix for verification;
- global payload, concurrency, parser, job, and database ceilings.

If an IP address is temporarily processed, transform it with a rotating keyed
HMAC, retain only the short-lived bucket, and never use or display it as student
identity. Return accessible `Retry-After` and recovery guidance. Rate-limit
responses do not consume student attempts.

CAPTCHAs are not a default control because of accessibility and privacy costs.
Adding one requires owner and accessibility review.

## 9. Reports, keys, and secrets

- Generate reports only from completed server result snapshots.
- Use a fixed, escaped template and private storage.
- Omit accepted answers, notes, other attempts, secrets, and unnecessary data.
- Report codes are high-entropy opaque values; store only a keyed hash and key
  version.
- Verification is authenticated, rate-limited, audited, revocable, and returns
  stored approved fields.
- A valid report proves a server record match, not student identity.
- Expiry and legitimate repeat-verification policy remain owner decisions.

Secrets are provided at runtime through mounted files or an approved secret
facility, never repository files or client environment variables. Use key IDs
and a rotation runbook. Backups receive equal protection and tested restore.

## 10. Logging, audit, and privacy

Use structured allowlisted logs with request IDs and coarse outcomes. Disable
request/response body logging. Redact authorization, cookies, tokens, email,
school evidence, syllabus text, handles where unnecessary, answers, and private
paths.

Append-only audit events cover authentication/security changes, affiliation
decisions, owned-resource mutations, publication, access settings, report
verification/revocation, handle moderation, export, and deletion. Record actor,
action, object opaque ID, outcome, reason category, timestamp, and request ID,
not full content or secrets.

Alerts may identify operational abuse or cross-tenant denial patterns. They
must not label a student as a cheater or infer identity, attention, disability,
or motivation.

## 11. Verification matrix

### Pilot release gate

- Inspect the production build and Pages deployment for secrets, unexpected
  origins, source maps, headers/meta CSP, and inactive controls.
- Intercept current-browser traffic through the complete workflow; fail on any
  activity-data transmission or third-party request.
- Fuzz prompts, handles, themes, URLs, and local persisted state for XSS,
  injection, prototype pollution, unsafe schemes, and resource exhaustion.
- Test schema migration, stale tabs, corrupt storage, quota/eviction, clear
  data, refresh, and browser back/forward.
- Run dependency, lockfile, secret, static analysis, unit, accessibility, and
  end-to-end checks.
- Manually verify keyboard, screen reader, 320px/reflow, reduced motion,
  contrast, mobile, tablet, and desktop behavior.
- Confirm every result/export says it is not server verified.

### Future application release gate

- Unit/property tests: scoring examples/invariants, answer normalization,
  publication graph, state machines, token/code generation.
- Integration tests against PostgreSQL: migrations, constraints, RLS,
  cross-instructor matrix, immutable versions, transaction races, idempotency,
  jobs, retention, deletion.
- Authentication tests: token single use/expiry, Argon2 parameters, session
  fixation/rotation/revocation, enumeration, CSRF, cookies, headers, rate
  limits, affiliation states.
- Upload tests: mislabeled/polyglot/oversized files, traversal, decompression
  bombs, timeout, crash, no-network enforcement, scanner states, cleanup.
- Student tests: access-code enumeration, locked/stale transitions, duplicate
  submit, client score tampering, no answer leakage, resume, completion and
  passing separation.
- Report tests: deterministic values, private download, modified/unknown/
  revoked/expired code, key rotation, no identity claim or content leak.
- Privacy/log tests: no secrets, answers, bodies, raw IP, or cross-owner data.
- Backup/restore, migration rehearsal, dependency/SBOM, container non-root,
  runtime configuration, accessibility, responsive, and independent penetration
  review gates.

No critical or high-severity finding may remain unresolved.

## 12. Residual risks and decisions

- A static pilot cannot protect local data or answer rules from its user.
- GitHub Pages limits response-header control and processes ordinary hosting
  request metadata.
- Literal `.edu` restricts the future first release to the approved U.S.-focused
  scope and still does not prove faculty status.
- Collaboration or a person's identity cannot be established without
  surveillance; the product intentionally avoids such surveillance.
- Production hosting, SMTP, storage, backup, retention, manual affiliation
  review, cross-device resume, report reuse, raw-response retention,
  leaderboard default, and incident ownership require approval before their
  related controls are implemented.
