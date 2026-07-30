# Syllabus Scavenger Hunt — Data Model

Status: two-stage contract
Rule: pilot records are local demonstrations; future records are
server-authoritative

## 1. Data modeling rules

- Use explicit schema versions and validated migrations.
- Use opaque IDs; never infer authorization from possession of a display ID.
- Keep game points, percentage, accuracy, completion, passing, and rank as
  separate fields.
- Every factual challenge references approved source material.
- Published versions and completed attempts are immutable.
- Dates are UTC instants where appropriate, paired with the configured course
  timezone for display and schedule meaning.
- Production data never appears in seeds, fixtures, snapshots, or examples.

## 2. Pilot local model

### 2.1 Storage envelope

The pilot stores one versioned envelope in IndexedDB:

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
  preferences: PilotPreferences;
};
```

Every read validates the complete envelope. Failed validation enters a
recoverable corruption state with **Clear pilot data**; it must not silently
coerce unknown structures. Migrations are ordered, deterministic, tested, and
never accept a future schema version.

### 2.2 Pilot entities

- `PilotWorkspace`: draft course, section, term, modality, title, theme, zones,
  challenges, sources, and readiness acknowledgements.
- `PilotSource`: fictional or owner-authorized source label, minimized excerpt,
  taxonomy category, provenance, and location. A future optional `localPaste`
  source is not enabled until approved.
- `PilotChallenge`: local ID, type, prompt, objective, source ID, accepted
  answer rules, choices, hints, points, attempt rules, feedback, required and
  active states, and accessible interaction metadata.
- `PilotSnapshot`: immutable deep copy of the validated workspace plus local
  version ID, digest/check value for corruption detection, and creation time.
  The digest is not a security signature.
- `PilotAttempt`: snapshot ID, non-identifying handle, tutorial state, challenge
  states, submissions, hints, locally calculated qualified measures, started
  and updated times, and completion state.
- `PilotPreferences`: reduced-motion and other approved local presentation
  choices.

Accepted answers necessarily exist in browser memory and local storage for the
pilot. They are not secret and cannot support academic integrity or
authoritative grading. The UI must not imply otherwise.

### 2.3 Pilot exclusions

The pilot has no instructor account, institution verification, student account,
email, password, session, IP record, device fingerprint, server audit record,
private upload, access code, report signature, verification token, public
leaderboard, or cross-device resume credential.

Do not store real student names, emails, IDs, LMS identifiers, or identity
claims. Do not preload real institution policies or contact information.

### 2.4 Pilot lifecycle

- Fictional seed data is copied into a new local workspace.
- Draft saves replace the validated local draft.
- **Freeze student preview** creates a frozen local snapshot; later draft edits do not
  alter an in-progress demonstration attempt.
- Clearing deletes the complete pilot database and in-memory state, then
  restores only the fictional seed.
- Browser/site-data deletion may remove everything without recovery.
- Pilot attempts and results are never migrated into authoritative future
  attempts.

## 3. Future PostgreSQL model

### 3.1 Identity and institution

| Entity                | Purpose and key constraints                                                                                                      |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `institution`         | U.S. institution record; opaque ID, canonical name, official domain metadata, status                                             |
| `institution_domain`  | normalized exact domain; unique; `.edu` eligibility; review provenance                                                           |
| `instructor_account`  | normalized email unique; account state; no password in this row                                                                  |
| `password_credential` | instructor FK unique; Argon2id hash and parameter version                                                                        |
| `email_verification`  | keyed token hash unique; purpose, expiry, consumed time                                                                          |
| `affiliation`         | instructor, institution, department, role/title, mailbox-verification state, separate faculty-verification state, approval state |
| `affiliation_review`  | reviewer, decision, reason category, minimal evidence reference, timestamps                                                      |
| `session`             | keyed session-token hash, instructor, created/idle/absolute expiry, revoked time                                                 |
| `audit_event`         | append-only actor/action/object/outcome/reason/request metadata; no secret or answer body                                        |

An email domain ending in `.edu` and a completed mailbox challenge set
`academic_email_verified_at`. They must not set
`faculty_status = 'verified'`. Faculty status requires a separately approved
review method.

### 3.2 Instructor-owned authoring

| Entity               | Purpose                                                                                          |
| -------------------- | ------------------------------------------------------------------------------------------------ |
| `course`             | owner, local course code/title, archive/deletion state                                           |
| `section`            | owner and course, section, term, modality, timezone                                              |
| `syllabus`           | owner and section, logical syllabus identity                                                     |
| `syllabus_version`   | immutable source version and review state                                                        |
| `source_excerpt`     | immutable version, taxonomy category, heading/location, minimum approved text, review provenance |
| `upload`             | private storage key, media/signature metadata, quarantine/scan/parser state; never a public URL  |
| `activity_draft`     | owner and section, mutable authoring aggregate and optimistic revision                           |
| `draft_zone`         | ordered zone                                                                                     |
| `draft_challenge`    | type, prompt, objective, source, scoring and feedback configuration                              |
| `draft_answer_rule`  | private accepted-answer configuration                                                            |
| `draft_hint`         | source-grounded hint and frozen publication cost                                                 |
| `draft_prerequisite` | directed edge validated for reachability and cycles                                              |

Every owned table includes `owner_instructor_id`. Child relationships use
owner-consistent composite foreign keys where practical. Application queries
require actor scope, and PostgreSQL row-level security requires the current
instructor to match the owner.

### 3.3 Immutable publication

Publishing creates:

- `ctf_version`;
- `ctf_version_zone`;
- `ctf_version_challenge`;
- `ctf_version_source`;
- private `ctf_version_answer_rule`;
- `ctf_version_hint`;
- `ctf_version_prerequisite`;
- frozen theme, access, feedback, scoring, completion, passing, and leaderboard
  policies.

The publication transaction validates source/objective coverage, required
answers, accessible mechanics, positive points, nonempty required set, graph
reachability, absence of cycles, pool equivalence, theme contrast, and
instructor review. Frozen rows permit no ordinary update or delete. A changed
draft publishes a new version.

`ctf_version` stores a canonical-content digest for integrity diagnostics. It
does not replace relational constraints or authorization.

### 3.4 Public access and anonymous attempts

| Entity               | Purpose and constraints                                                                                             |
| -------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `activity_access`    | version, 128-bit-or-stronger public locator, keyed human-code hash, availability/status                             |
| `attempt_family`     | opaque grouping for deliberate replays; never a person identity                                                     |
| `attempt`            | opaque ID, version, handle/display discriminator, state, start/update/complete times                                |
| `attempt_secret`     | keyed resume-token hash, scope, expiry/revocation; token never stored plaintext                                     |
| `attempt_assignment` | frozen pool selections and option order                                                                             |
| `challenge_state`    | one row per assigned challenge, valid state, attempt counters, outcome                                              |
| `submission`         | attempt/challenge, unique idempotency key, ordinal, canonical response or minimized outcome, accepted/correct state |
| `hint_use`           | unique attempt/hint, charge and timestamp                                                                           |
| `score_event`        | immutable qualified event ledger for deterministic replay                                                           |
| `attempt_result`     | derived points, percentage, exact accuracy numerator/denominator, completion, passing, leaderboard eligibility      |
| `handle_moderation`  | privacy-safe display action; never changes report or score                                                          |

The product owner must approve whether raw short-answer text is retained.
Recommended default: evaluate it transactionally, retain only the normalized
outcome needed for scoring, and do not expose raw text in analytics. Choice IDs
may be retained for item analysis under the approved attempt retention period.

The same-device resume token is a capability for one attempt, not identity.
Cross-device recovery remains undecided and therefore has no active model or UI.

### 3.5 Reports and verification

| Entity               | Purpose                                                                                                                 |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `report`             | completed attempt, immutable result snapshot, generation status, private object key, content digest, issue/revoke times |
| `report_code`        | report, keyed opaque-code hash, key version, expiry/revocation policy                                                   |
| `verification_event` | authenticated verifier, report, outcome, time, request ID; no student identity inference                                |

Verification returns stored approved fields and states only that the report
matches an attempt. The code contains no answer, secret claim, instructor note,
or student identity.

## 4. Required database constraints

- Internal primary keys are UUIDs generated by trusted application/database
  code; public capability values are separate random values.
- Normalized instructor email and institution domain are unique under their
  lifecycle rules.
- Points, attempts, order, and penalty values are bounded nonnegative integers,
  with base points at least one.
- Owner consistency is enforced on all aggregate relationships.
- A submission idempotency key is unique within its attempt.
- A hint can be charged at most once per attempt.
- One active result snapshot exists per completed attempt version.
- Attempts reference exactly one immutable CTF version.
- Completed results and issued report snapshots are append-only.
- Soft deletion never makes an opaque public identifier reusable.
- Database timestamps, not client timestamps, control security and scoring
  transitions.

Graph, grounding, accessibility, and scoring invariants that cannot be
expressed safely as row constraints are enforced by one publication domain
service and covered by property/integration tests.

## 5. Data classification and retention

| Class                   | Examples                                                          | Handling                                                          |
| ----------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------- |
| Public                  | published student prompt, approved source label, theme            | explicit student DTO only                                         |
| Instructor confidential | syllabus, drafts, source excerpts, school info                    | owner-scoped database/private storage                             |
| Security-sensitive      | password/session/token hashes, answer rules, signing/key material | restricted columns/roles; never logged or sent to student clients |
| Pseudonymous activity   | handle, submissions, score events, report                         | attempt capability and instructor owner scope; approved retention |
| Operational             | audit/job/error metadata                                          | minimized and retained by approved policy                         |

Production retention periods, recoverable-deletion windows, affiliation-review
evidence, raw-response handling, and legal holds require product-owner and
institutional approval before deployment. Until then, implementation may use
short fictional development defaults but must not call them production policy.

## 6. Migration and test requirements

- Every PostgreSQL change is a forward migration with rollback/recovery notes,
  ownership/RLS updates, and representative fictional migration fixtures.
- Destructive or irreversible migrations require explicit owner approval,
  backup verification, and a rehearsed recovery procedure.
- Tests cover local schema migration/corruption, database constraints, RLS,
  cross-instructor access, immutable versions, concurrent publish/submit,
  idempotency, score replay, token lifecycle, retention, and purge.
- Imported pilot packages, if later approved, become untrusted drafts after
  full validation. Pilot accounts, attempts, results, and local IDs never gain
  authoritative status.
