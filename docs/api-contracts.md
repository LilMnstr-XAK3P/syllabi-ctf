# Syllabus Scavenger Hunt — API and Command Contracts

Status: pilot in-process contract and future REST boundary

## 1. Contract separation

The GitHub Pages pilot has **no network application API**. The future
authenticated application uses a versioned same-origin REST API. Code must not
route pilot data to speculative, hidden, or third-party endpoints.

Shared TypeScript schemas may define domain vocabulary, but pilot result types
must remain visibly distinct from future authoritative result types.

## 2. Pilot in-process contracts

Pilot commands are pure functions or local repository calls. They do not call
`fetch`, `sendBeacon`, WebSocket, remote logging, or an analytics SDK.

### 2.1 Commands

| Command               | Input                                               | Result                                         |
| --------------------- | --------------------------------------------------- | ---------------------------------------------- |
| `createWorkspace`     | fictional seed ID                                   | validated local draft                          |
| `updateCourse`        | current revision, course fields                     | new draft revision or validation errors        |
| `upsertChallenge`     | current revision, complete challenge draft          | saved challenge or validation errors           |
| `reorderChallenge`    | current revision, challenge ID, destination         | deterministically reordered draft              |
| `checkReadiness`      | complete draft                                      | blockers and warnings with field/object paths  |
| `freezePilotSnapshot` | ready draft, review attestation                     | frozen local snapshot marked non-authoritative |
| `startPilotAttempt`   | snapshot ID, confirmed non-identifying handle       | local attempt                                  |
| `openHint`            | attempt, challenge, hint                            | disclosed local penalty and new state          |
| `submitPilotResponse` | attempt, challenge, response, local idempotency key | locally calculated, non-authoritative feedback |
| `resumePilotAttempt`  | local attempt ID                                    | last locally persisted state                   |
| `clearPilotData`      | explicit confirmation                               | empty store and fictional-seed recovery        |

All commands return a discriminated union:

```ts
type PilotCommandResult<T> =
  | { ok: true; value: T; warnings?: PilotIssue[] }
  | { ok: false; issues: PilotIssue[]; recoverable: boolean };
```

Issues contain a stable code, plain-language message, optional field/object
path, and recovery action. They contain no HTML.

### 2.2 Pilot result

```ts
type PilotResult = {
  authority: "pilot-local-not-server-verified";
  gamePoints: number;
  gamePointsPossible: number;
  percentage: number;
  firstAttemptAccuracy: number | null;
  completionStatus: "incomplete" | "complete";
  passingStatus: "not-configured" | "not-passed" | "passed";
  calculatedAt: string;
};
```

There is no report verification code. Any print/download view repeats the
authority label in visible text and print output.

### 2.3 Local idempotency and concurrency

The pilot uses a random local submission key to prevent accidental duplicate
button activation. This is a usability safeguard, not tamper resistance.
IndexedDB writes use the workspace revision; stale tabs receive an accessible
conflict state rather than silently overwriting newer local work.

## 3. Future REST conventions

- Base path: `/api/v1`.
- Content: JSON except validated file upload and generated file download.
- Contracts: shared Zod schemas and generated OpenAPI; unknown keys rejected on
  commands.
- Errors: RFC 9457 problem details with stable application code, request ID,
  field errors where safe, and recovery guidance.
- Authentication: opaque server session cookie for instructor routes; scoped
  opaque attempt cookie/capability for student routes.
- CSRF: required for instructor and capability-cookie state changes, alongside
  Origin and Fetch Metadata validation.
- Concurrency: `ETag`/revision preconditions for mutable drafts.
- Idempotency: required on publish, student submission, finalization, report
  generation, and other retry-sensitive commands.
- Pagination: opaque cursor, bounded page size, stable documented ordering.
- Timestamps: ISO 8601 UTC; schedule contracts also carry course timezone.
- IDs in browser contracts are opaque strings and grant no authority by
  themselves.

The API never accepts `ownerInstructorId`, calculated points, correctness,
completion, passing, rank, report validity, or version authority from a browser.

## 4. Future instructor endpoints

### 4.1 Identity

| Method and route                         | Purpose                                                                    |
| ---------------------------------------- | -------------------------------------------------------------------------- |
| `POST /auth/register`                    | submit `.edu` email, institution, department, role/title, password         |
| `POST /auth/email-verifications`         | generic resend response                                                    |
| `POST /auth/email-verifications/confirm` | consume single-use token                                                   |
| `POST /auth/sessions`                    | sign in and rotate session                                                 |
| `DELETE /auth/session`                   | revoke current session                                                     |
| `POST /auth/password-resets`             | generic recovery response                                                  |
| `POST /auth/password-resets/confirm`     | consume token and revoke sessions                                          |
| `GET /instructor/profile`                | account, academic-mailbox, faculty, and approval states as separate claims |

Registration normalizes the email/domain safely and requires a literal `.edu`
suffix for the initial future release. Responses do not reveal whether an
account exists. Pending/rejected/suspended accounts receive only their
explicitly approved capabilities.

### 4.2 Owned resources

| Route family                                       | Commands and views                                       |
| -------------------------------------------------- | -------------------------------------------------------- |
| `/instructor/courses`                              | list/create/read/update/archive owned courses            |
| `/instructor/courses/{courseId}/sections`          | owned section and term management                        |
| `/instructor/sections/{sectionId}/syllabi`         | create/read versions; paste/upload commands              |
| `/instructor/activities`                           | create/list owned drafts                                 |
| `/instructor/activities/{activityId}`              | draft view/update with revision                          |
| `/instructor/activities/{activityId}/challenges`   | challenge/source/answer/hint CRUD and accessible reorder |
| `/instructor/activities/{activityId}/readiness`    | authoritative blockers/warnings                          |
| `/instructor/activities/{activityId}/preview`      | student-safe preview without real attempt/result         |
| `/instructor/activities/{activityId}/publications` | idempotent immutable publish                             |
| `/instructor/activities/{activityId}/results`      | privacy-minimized scoped results                         |
| `/instructor/reports/verify`                       | authenticated report-code verification                   |

Each command derives the actor from the session and verifies ownership on the
server. A missing or foreign resource returns a response that does not confirm
another instructor's object exists.

### 4.3 Upload

The upload contract uses a bounded multipart request. The client supplies no
storage key. The response reports quarantine/processing status, not a public
object URL. Content is not usable for publication until server validation,
scanning policy, isolated parsing, and instructor review succeed.

## 5. Future student endpoints

| Method and route                                 | Purpose                                                    |
| ------------------------------------------------ | ---------------------------------------------------------- |
| `POST /play/access-code-lookups`                 | exchange normalized code for a safe activity landing state |
| `GET /play/activities/{publicLocator}`           | safe active/paused/closed metadata                         |
| `POST /play/activities/{publicLocator}/attempts` | privacy confirmation, handle, new attempt capability       |
| `GET /play/attempt`                              | resume current scoped attempt                              |
| `POST /play/attempt/tutorial`                    | record tutorial start/skip without score                   |
| `GET /play/attempt/missions`                     | assigned safe mission/challenge state                      |
| `POST /play/attempt/hints`                       | idempotently disclose/charge a frozen hint                 |
| `POST /play/attempt/submissions`                 | validate one state transition and score server-side        |
| `POST /play/attempt/finalization`                | atomically finalize eligible completion/result             |
| `GET /play/attempt/result`                       | qualified server result                                    |
| `POST /play/attempt/report`                      | idempotently queue/generate report                         |
| `GET /play/attempt/report`                       | authorized report status/download                          |

The student bootstrap and mission DTOs may contain only published prompt,
choices in frozen order, safe source locator/excerpt under the feedback policy,
disclosed penalties, progress, and current state. They must never contain:

- accepted answers or normalization rules;
- correctness before the feedback policy permits it;
- random seeds, signing material, report lookup material, or secrets;
- instructor notes, draft content, private source content, or other attempts;
- server scoring implementation details that reveal hidden answers.

Submission input contains challenge ID, typed response, and idempotency key.
The server derives assignment, attempts used, correctness, penalties, qualified
results, unlocks, and feedback.

## 6. Future result and verification contracts

```ts
type AuthoritativeResult = {
  authority: "server";
  ctfVersionId: string;
  gamePoints: number;
  gamePointsPossible: number;
  percentage: number;
  firstAttemptAccuracy: number | null;
  completionStatus: "incomplete" | "complete";
  passingStatus: "not-configured" | "not-passed" | "passed";
  completedAt: string | null;
};
```

The verification response contains report status, activity/course/section/term
labels, handle, qualified result, issued time, and a statement that it verifies
the stored attempt rather than student identity. It contains no answer data.

Report-code verification is authenticated, rate-limited, audited, and
read-only. Whether codes expire or may be repeatedly verified is still an
owner-policy decision; the contract must name `valid`, `notFound`, `revoked`,
`expired`, and `unavailable` without leaking confidential detail.

## 7. Contract security and verification

- Generate public clients only from reviewed schemas.
- Maintain tests that fail if instructor-only or answer-bearing fields enter a
  student schema.
- Snapshot public DTOs and inspect production browser bundles for secrets and
  accepted answers.
- Test authentication, CSRF, ownership, RLS, enumeration resistance,
  idempotency, stale revisions, rate limits, upload limits, and all safe error
  states.
- Property-test scoring commands against `docs/game-design.md`.
- Pilot tests intercept browser traffic and fail if activity data leaves the
  origin or a non-static endpoint is contacted.
- A breaking future API change requires a version/migration plan and lead
  approval. Pilot local schema evolution is independent of REST API versioning.
