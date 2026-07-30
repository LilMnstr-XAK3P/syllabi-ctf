# Syllabus Scavenger Hunt — Privacy and Data Flow

Status: stage-specific privacy baseline
This document describes safeguards; it does not claim FERPA compliance.

## 1. Privacy principles

- Collect the least data required for the active delivery stage.
- Students do not create platform accounts or provide names, emails, student
  IDs, or identity claims.
- A handle is a display pseudonym and never proves identity.
- Do not use IP addresses or device fingerprints as student identity.
- Do not use advertising, third-party behavioral analytics, or profiling.
- Do not place complete student answers, syllabus bodies, credentials, tokens,
  or answer keys in general logs.
- External AI receives no syllabus or activity data.
- Product-owner and institutional approval is required for production
  retention, deletion, legal, identity, and hosting policies.

## 2. Pilot inventory

### 2.1 Data used

| Data                                | Source                         | Purpose                        | Location                        |
| ----------------------------------- | ------------------------------ | ------------------------------ | ------------------------------- |
| Fictional course/syllabus           | repository seed                | demonstrate authoring and play | static asset, memory, IndexedDB |
| Minimized owner-authorized excerpts | repository seed                | evaluate real-source accuracy  | public static asset, memory, IndexedDB |
| Local customizations                | evaluator                      | demonstrate faculty workflow   | memory and IndexedDB            |
| Accepted answer rules               | demonstration seed/evaluator   | local scoring demonstration    | browser only; not secret        |
| Non-identifying handle              | evaluator/student-preview user | demonstrate privacy guidance   | browser only                    |
| Responses, hints, progress, result  | student-preview user           | demonstrate game behavior      | browser only                    |
| Display preferences                 | browser user                   | accessibility and continuity   | browser only                    |

Optional pasted syllabus text is not collected until the product owner approves
DEC-P01. Import/export is also excluded until approved.

The owner-authorized examples contain only selected course, modality, resource,
grading, schedule, and support excerpts. The public bundle omits the source
PDFs and unnecessary instructor email, phone, and office-location details.

### 2.2 Pilot flow

```mermaid
flowchart TD
    A["GitHub Pages static assets"] --> B["Browser memory"]
    F["Fictional seed"] --> B
    O["Owner-authorized minimized excerpts"] --> B
    U["Evaluator input"] --> B
    B <--> I["IndexedDB in the same browser profile"]
    B --> D["Local print/download\nif implemented"]
```

Application data has no server recipient. The browser requests static assets
from GitHub Pages; GitHub and network intermediaries may process standard
request metadata such as IP address, timestamp, path, and user agent. The
application must not attach course, syllabus, challenge, handle, response, or
result data to URLs, referrers, telemetry, or requests.

### 2.3 Pilot notices and controls

Before customization, the pilot must explain:

- data stays in the current browser profile;
- another person using the profile or device may see it;
- extensions, device administrators, or malware may access it;
- clearing browser/site data can remove it;
- there is no cloud backup, account, private server, or cross-device sync;
- accepted answers and results can be altered with browser tools;
- no result is server verified or appropriate as authoritative LMS evidence.

A persistent, accessible **Clear pilot data** control deletes all pilot records.
The completion state reports success only after deletion is confirmed. A
demonstration seed can then be restored as a new clean workspace.

Do not market browser storage as encrypted, private, anonymous, or secure.
Transport encryption protects static asset delivery; it does not protect local
data from the browser user.

### 2.4 Pilot retention

Pilot records remain until the user clears them, browser eviction occurs, site
data is deleted, or a tested schema migration removes them. The app cannot
guarantee duration. No server backup or recovery exists.

Printable/downloaded files are outside application control once created. They
must be clearly labeled as pilot demonstrations and should contain only
fictional or owner-authorized minimized data.

## 3. Future application inventory

### 3.1 Instructor data

- academic email;
- institution, department, role/title, affiliation and approval state;
- password hash and session/token hashes;
- courses, sections, terms, syllabi, uploads, sources, challenges, themes, and
  publishing configuration;
- results, reports, verification activity, exports, and deletion requests;
- minimized security and audit events.

Mailbox control and faculty verification are separate claims. The initial
future release accepts verified literal `.edu` email domains, but `.edu`
control alone must not be shown as proof of employment.

### 3.2 Student-preview and attempt data

- confirmed non-identifying handle and display discriminator;
- assigned published version and challenge order;
- submissions or minimized scoring outcomes;
- hints, progress, qualified result, timestamps, report, and report status;
- scoped resume capability stored only as a hash on the server.

The system does not request student accounts, names, emails, IDs, LMS IDs,
device fingerprints, disability data, or personal narratives. Suspicious
patterns and elapsed time are not identity or misconduct proof.

### 3.3 Operational data

- request IDs, coarse outcome/error data, job and parser states;
- minimized append-only audit events;
- short-lived abuse-control counters;
- backup metadata and retention/deletion state.

If IP data must be processed for security, derive a rotating keyed bucket,
retain it briefly, never show it to instructors, and never use it to identify a
student. Proxy trust must be configured so clients cannot choose the source
address through spoofed forwarding headers.

## 4. Future data flow

```mermaid
flowchart LR
    IB["Instructor browser"] --> API["Same-origin API"]
    SB["Student browser"] --> API
    API --> DB[("PostgreSQL")]
    API --> PS["Private storage"]
    API --> Q[("Durable job/outbox")]
    WK["Worker"] --> Q
    WK --> DB
    WK --> PS
    WK --> EM["Approved SMTP\ninstructor email only"]
```

- Instructor registration sends minimal verification/recovery mail through the
  approved SMTP arrangement.
- Uploaded content is quarantined in private storage and processed in an
  isolated worker. It is not publicly addressable.
- Student responses go to the server over TLS and are evaluated against a
  frozen private answer rule. The browser receives only permitted feedback.
- Reports are generated from stored authoritative results, held privately, and
  returned through authenticated/scoped downloads.
- No third-party analytics, ad network, remote font, or AI provider receives
  instructor or student activity data.

## 5. Access and disclosure

- Instructors access only records they own. Institution affiliation does not
  confer access to another instructor's records.
- Students access only one scoped attempt through an opaque capability.
- Public activity views reveal only approved published fields.
- Leaderboards, when later approved, show only non-identifying handles and
  explicitly configured fields. The default remains undecided, so no pilot
  leaderboard exists.
- Report verification is instructor-authenticated and states only that a report
  matches a stored attempt; it does not identify the student.
- Operators receive least-privilege access for affiliation review, incident
  response, backup, and deletion, with audited actions.

## 6. Retention and deletion

Production periods are not yet approved. Before authenticated deployment, the
owner and hosting institution must approve separate periods for:

- unverified registrations and expired verification/reset tokens;
- sessions and short-lived rate-limit counters;
- rejected/quarantined uploads and parser artifacts;
- source documents and authoring history;
- attempts, minimized responses, score events, and reports;
- affiliation evidence, audit/security logs, backups, and deleted accounts.

Recommended behavior is recoverable deletion for a disclosed short window,
followed by queued purge from active systems and documented backup expiry.
Legal holds and institutional records obligations must be reviewed. Audit
tombstones retain only the minimum needed to explain an authorized action.

Raw short-answer retention is a separate privacy decision. The recommended
default is to evaluate the text transactionally and retain only the outcome
needed for scoring unless explicit instructor review is approved.

## 7. Privacy verification

### Pilot

- Network interception proves no activity data leaves the browser.
- Storage inspection matches the documented inventory.
- URLs, errors, print output, and source maps contain no unintended data.
- Clear-data and corruption-recovery tests remove every local record.
- Shared-device and non-authoritative notices are visible and announced.

### Future application

- Cross-instructor authorization and RLS tests deny read, inference, update,
  export, and deletion.
- Student DTO/log snapshot tests exclude identity, secrets, answers, private
  paths, and other attempts.
- Retention/purge and backup-expiry procedures are tested with fictional data.
- Email, storage, parser, report, and export data flows match this inventory.
- An independent privacy review clears critical/high findings before release.

## 8. Required future decisions

The application must not silently decide:

- whether browser-local syllabus paste is allowed in the pilot;
- what evidence and process can verify faculty status;
- whether cross-device student resume is offered;
- whether raw short-answer text is retained;
- leaderboard default and visible fields;
- report-code expiry/reuse behavior;
- production retention, recovery, export, and deletion periods;
- approved hosting, SMTP, storage, backup, and incident-response owners.
