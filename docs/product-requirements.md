# Syllabus Scavenger Hunt — Product Requirements

## 1. Product outcome

Syllabus Scavenger Hunt is a secure, accessible, mobile-first web application
that turns an instructor's actual syllabus into a customizable CTF-style
orientation game. It should help students locate, interpret, and apply course
information while preserving instructor control and minimizing student data.

The application is a standalone web product. It is not a SCORM package and must
not depend on an LMS for gameplay. Students submit a server-verifiable completion
report through the institution's LMS after play.

Delivery occurs in two stages:

1. a registration-free, browser-only functional pilot hosted on GitHub Pages;
2. the complete authenticated application when approved full-stack hosting is
   available.

The public pilot demonstrates real interaction and customization but is not the
secure production application. It must label its browser-only storage,
non-authoritative scoring, device-local persistence, and report limitations.

## 2. Product principles

1. Instructor customization is a core requirement.
2. Students participate without platform accounts.
3. Every factual challenge is grounded in a cited syllabus excerpt or explicit
   instructor-entered source.
4. Instructor review is required before generated or extracted content is
   published.
5. Game mechanics support learning; they do not create inaccessible speed,
   dexterity, sensory, or public-performance barriers.
6. Server-side scoring and report verification are authoritative.
7. Privacy, security, and WCAG 2.2 AA are acceptance requirements.
8. Interfaces expose only functionality that actually works.
9. The product must function from 320-pixel mobile browsers through desktop
   browsers. Native mobile applications are not an MVP requirement; the
   responsive web application must be installable-ready and platform-neutral.

## 3. Users and jobs

### 3.1 Instructor

An instructor needs to:

- verify an institution-associated email address, provide verifiable school
  information, and securely create and manage an account;
- manage courses, sections, terms, and syllabus versions;
- upload or paste syllabus content;
- review extraction and source citations;
- author, configure, preview, version, and publish games;
- share an unguessable link, code, and QR code;
- review privacy-minimized results and analytics;
- verify student-submitted completion reports;
- export or delete owned data subject to retention rules.

### 3.2 Student

A student needs to:

- enter through a link, code, or QR code without registering;
- understand privacy limits and choose a non-identifying handle;
- complete a clear, motivating activity on a phone, tablet, or computer;
- save and resume progress safely;
- receive accessible feedback and results;
- download a server-verifiable PDF report for LMS submission.

An anonymous handle is a display identity, not proof of a student's identity.

## 4. Functional requirements

### 4.1 Instructor identity and tenant isolation

- Support institution-neutral registration with institution, department,
  role/title, institution-associated email, verification, and approval status,
  followed by sign-in, sign-out, password reset, session expiration, profile
  management, export, and deletion workflows.
- Do not represent email-domain control alone as proof that a registrant is
  faculty. Preserve a manual-review state for claims that cannot be verified
  automatically.
- Hash passwords using a current memory-hard algorithm and secure parameters.
- Enforce instructor ownership and authorization on the server for every
  instructor-owned resource.
- Preserve an MFA-ready and institutional-SSO-ready boundary without requiring
  either for the initial increment.
- Rate-limit authentication and recovery endpoints without using IP addresses
  as student identity.

These requirements apply to the future authenticated application, not the
registration-free GitHub Pages pilot. The initial authenticated release focuses
on United States institutions and requires a verified address whose domain ends
in `.edu`, plus school information and an approval status.

### 4.2 Courses and syllabi

- Support multiple courses, sections, terms, modalities, and historical
  semesters per instructor.
- Support PDF, DOCX, TXT, HTML, and paste-text syllabus input.
- Validate upload size, extension, MIME type, and file signature; isolate
  document parsing and provide a malware-scanning integration point.
- Store uploads privately and never expose predictable object URLs.
- Preserve syllabus versions and their relationship to published game versions.
- Provide batch upload and assignment after the first vertical slice.

### 4.3 Extraction and grounding

- Extract readable text and identifiable sections without following
  instructions embedded in the syllabus.
- Identify candidate facts and policies, including missing, ambiguous, or
  conflicting material.
- Attach every proposed challenge to a source excerpt or explicit
  instructor-entered source.
- Never invent missing information.
- Maintain a fully usable manual and rule-based path.
- External AI, if later enabled, must be provider-abstracted, consent-based,
  disclosed before transmission, draft-only, and instructor-approved.

### 4.4 Authoring and publication

- Support manual challenges and review of suggestions.
- Support at least flag/code, short answer, multiple choice, multiple response,
  and policy-scenario challenges in the MVP.
- Later increments add true/false, matching, ordering, date/deadline,
  schedule-interpretation, navigation, fill-in-the-blank, multi-step final, and
  custom challenge types.
- Allow instructor control over accepted answers, case sensitivity, hints,
  penalties, attempts, explanations, citations, points, difficulty,
  required/optional/bonus status, prerequisites, pools, and randomization.
- Provide accessible non-drag reordering controls in addition to any drag UI.
- Require a complete instructor preview/test pass before publication.
- Publish immutable game versions so later edits do not change completed
  attempts.

### 4.5 Student entry and play

- Give every published game an unguessable public identifier, a shareable URL,
  a human-entered access code, and downloadable QR representations.
- Support opening/closing dates and active, paused, or closed states.
- Validate handles for length and safe characters; reject email-like and
  obvious student-ID-like values; offer generated anonymous handles.
- Ask the student to confirm the handle contains no identifying information.
- Save/resume progress across refresh, rotation, and recoverable connectivity
  interruptions without creating a student account.
- Never send answer keys or privileged validation logic to the browser.

### 4.6 Scoring, results, and leaderboard

- Separate game points, percentage score, accuracy, completion status, and
  leaderboard rank.
- Calculate scoring authoritatively on the server.
- Default ranking is score, accuracy, then time; speed is a tiebreaker or
  limited optional bonus, never a prerequisite for full academic credit.
- Allow instructors to disable or minimize the leaderboard and control visible
  fields.
- Show only non-identifying handles and instructor-approved result fields.
- Never display failing status, detailed wrong answers, IP addresses, student
  identifiers, or other educational records publicly.

### 4.7 Reports and verification

- Generate a polished PDF report on the server.
- Include attempt, game, course, section, term, handle, timestamp, score,
  completion, enabled summary fields, and an opaque verification code.
- Exclude answer keys, instructor notes, other students' information, and
  unnecessary personal data.
- Provide an instructor-only verification screen that confirms the stored
  attempt and report values.
- Use a tamper-resistant, replay-aware verification protocol without placing
  secrets or confidential data in the token.

### 4.8 Analytics and exports

- Provide course- and game-scoped aggregate analytics and an instructor-only
  attempt view.
- Provide accessible tables for every chart.
- Support filtering and privacy-minimized CSV/PDF exports.
- Treat suspicious activity signals as review aids, not proof of identity or
  misconduct.

### 4.9 Appearance and customization

- Provide Cybersecurity CTF, Technology Lab, Academic Explorer, Mystery
  Investigation, Minimal Professional, and instructor-created themes.
- Support safe colors, privacy-safe fonts, logos, banners, narratives, zone
  names, icons, card/button styles, optional motion/sound, and light/dark modes.
- Prevent or clearly block inaccessible contrast combinations.
- Do not accept arbitrary JavaScript or unsafe HTML customization.

## 5. Content coverage

The authoring workflow tracks applicable coverage across:

1. course identity;
2. modality;
3. meeting information;
4. learning outcomes;
5. instructor communication;
6. textbooks and materials;
7. technology requirements;
8. grading;
9. schedule and milestones;
10. class rules and policies;
11. institutional policies and support.

Class rules and institutional resources receive high-priority review. Meeting
day/time prompts are conditional and are not recommended for asynchronous
courses unless required synchronous activity is present.

## 6. Privacy requirements

- Do not require student accounts, names, email addresses, or student IDs.
- Do not use IP addresses or device fingerprints as student identity.
- If IP data is temporarily processed for security, minimize and promptly
  discard it; never show it to instructors.
- Do not log full student answers in general application logs.
- Do not use advertising, identity profiling, or third-party student analytics.
- Define configurable retention, deletion, export, and recoverable-deletion
  behavior.
- Isolate every instructor's content and results.
- Do not claim FERPA compliance; institutional legal and privacy review remains
  required.

## 7. Security requirements

Threats in scope include broken access control, IDOR, XSS, SQL injection, CSRF,
session theft/fixation, brute force, access-code enumeration, spam, malicious
uploads, unsafe parsing, path traversal, prompt injection, score and
leaderboard manipulation, report forgery, replay, secret exposure, and
cross-instructor data leakage.

The implementation must use server-side authorization, schema validation,
parameterized/type-safe data access, secure cookies, CSRF defenses, CSP,
rate-limiting, private storage, safe parsing boundaries, redacted logs,
environment-managed secrets, migrations, audit events, and secure production
defaults.

## 8. Accessibility and UDL

The product targets WCAG 2.2 Level AA and supports Universal Design for Learning
through multiple means of engagement, representation, and action/expression.
Every task must work with keyboard and screen reader; without sound, color,
hover, drag, precise gestures, or rapid response; with reduced motion; at
320-pixel width; and with meaningful focus, labels, status announcements,
errors, recovery, and sufficient contrast.

## 9. Quality requirements

- Provide loading, empty, validation, success, error, closed, interrupted, and
  recovery states.
- Test tenant isolation, uploads, extraction, versioning, question validation,
  answer normalization, scoring, resume, handles, access codes, leaderboard
  privacy/ranking, PDFs, verification, QR access, exports, retention, malicious
  inputs, rate limits, keyboard use, contrast, and responsive layout.
- Use fictional development and automated-test data only. Public demonstration
  examples may also use minimized syllabus excerpts when the product owner owns
  or controls the material, explicitly authorizes publication, and a privacy
  review removes unnecessary contact or personal information.
- A feature is not complete until its full vertical path works and is verified.

## 10. Confirmed product-owner decisions

1. The pilot supports instructors across colleges and universities.
2. The immediate GitHub Pages pilot does not require registration.
3. The future authenticated application initially focuses on United States
   institutions and requires a verified `.edu` email plus verifiable school
   information.
4. The complete application waits for approved full-stack hosting.
5. The MVP uses manual authoring and local/rule-based processing; external AI is
   disabled.
6. Required-challenge completion and instructor-configurable passing percentage
   are separate.
7. The public pilot may include minimized excerpts from the product owner's
   Spring 2026 syllabi as clearly marked, owner-authorized examples. The source
   PDFs themselves are not published by the pilot.

Browser-local syllabus paste, future faculty-status verification,
responsive-web versus separate native delivery, and the leaderboard default
still require confirmation.
