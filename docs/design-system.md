# Syllabus Scavenger Hunt — UX/UI Foundation

Status: future-application foundation with an immediate pilot supplement
Audience: product owner, lead architect, frontend, backend/security, game design,
instructional design, and QA
Accessibility target: WCAG 2.2 Level AA
Learning-design framework: CAST Universal Design for Learning (UDL) Guidelines
3.0

## 0. Delivery-stage authority

The immediate release is the registration-free GitHub Pages pilot defined by
`docs/pilot-implementation-plan.md` and the pilot section of
`docs/acceptance-criteria.md`. For that release, those documents override any
server-backed journey or control described later in this file.

The pilot UX includes only:

- a truthful pilot/privacy/shared-browser notice;
- fictional-example selection and browser-local faculty customization;
- evaluator-confirmed source grounding and five supported challenge editors;
- readiness validation and **Freeze student preview**;
- student-preview handle guidance, tutorial, missions, challenges, hints,
  feedback, same-browser resume, and separate local result measures;
- a printable result labeled **Pilot result — not server verified**; and
- accessible preferences, help, limitations, and clear-pilot-data controls.

The pilot must not render registration, sign-in, upload, public access codes,
QR sharing, scheduled publication, server-save claims, analytics, leaderboard,
authoritative PDF/report verification, or other server-only controls.

Sections below that describe instructor authentication, server publication,
public student entry, analytics, or verified reports are specifications for the
future authenticated application.

## 1. Purpose and design principles

Syllabus Scavenger Hunt turns an instructor's actual syllabus into a
mobile-first, CTF-style orientation game. The interface must help students
locate, interpret, and apply course information while giving instructors
substantial control without requiring design or security expertise.

The following principles govern every screen:

1. **The syllabus remains the evidence.** Challenges expose a short source label
   and, when configured, a relevant excerpt or "where to look" cue. Generated
   content is visibly a draft until an instructor reviews it.
2. **Gameful, not stressful.** Progress, narrative, zones, optional hints, and
   meaningful feedback create play. Speed is never required for full academic
   credit, and failure language never shames a learner.
3. **One obvious next action.** Each screen has one visually primary action.
   Advanced instructor controls use progressive disclosure, but critical status,
   privacy, validation, and publishing consequences remain visible.
4. **Choice without hidden penalties.** Learners may navigate among available
   missions, use hints, reduce motion, and choose an anonymous handle. Every
   consequence is explained before commitment.
5. **Equivalent access is part of the interaction.** Keyboard, screen reader,
   touch, zoom, and pointer paths perform the same work. Sound, color, drag,
   hover, motion, or speed are never the only way to understand or act.
6. **Privacy is legible.** Student entry explains what is collected, what is not,
   and why the report must be submitted through the LMS. It never implies that a
   handle proves identity.
7. **Controls tell the truth.** Every rendered control performs its labeled
   action. Unimplemented capabilities are omitted, or shown as non-interactive
   text explicitly labeled "Not available in this version"; they are never
   enabled placeholders.

### Evidence and design-inference convention

Normative accessibility requirements below trace to [W3C WCAG
2.2](https://www.w3.org/TR/WCAG22/). UDL guidance traces to [CAST UDL
Guidelines 3.0](https://udlguidelines.cast.org/) and CAST's [Guidelines
FAQ](https://udlguidelines.cast.org/more/frequently-asked-questions/). CAST
organizes UDL around engagement, representation, and action and expression and
frames the goal as learner agency. The product-specific patterns in this
document are **design inferences**: proposed ways to apply those sources to this
product, not claims that CAST or W3C requires a particular visual treatment.

## 2. Users, contexts, and jobs

These are behavioral personas, not demographic profiles.

### Instructor: course builder

- **Context:** preparing one or many sections; often reusing a prior syllabus;
  desktop preferred for authoring, phone/tablet possible for quick checks.
- **Primary jobs:** establish a course, add syllabus content, author and review
  challenges, preview the student experience, publish safely, distribute access,
  verify reports, and understand anonymous aggregate results.
- **Needs:** strong defaults, persistent drafts, batch-efficient work, clear
  ownership boundaries, source traceability, accessible theme guardrails, and a
  precise distinction between draft and published versions.
- **Risks:** publishing unreviewed content, losing edits, confusing game points
  with academic percentage, overcollecting student information, or believing an
  anonymous handle verifies identity.

### Student: first-time explorer

- **Context:** likely on a phone, possibly switching apps to consult the
  syllabus; may have intermittent connectivity, limited time, assistive
  technology, or a shared/public device.
- **Primary jobs:** enter the correct activity, choose a non-identifying handle,
  understand the task, locate and apply syllabus information, recover progress,
  understand results, and download a verifiable report.
- **Needs:** no registration, plain language, a short orientation, obvious
  progress, flexible pacing, useful feedback, privacy clarity, and a reliable
  return path.
- **Risks:** entering identifying information, mistaking a handle for identity
  verification, losing an attempt, guessing without reading, or being excluded
  by timing, motion, drag, sound, or small targets.

### Instructor: verifier/reviewer

- **Context:** checking an LMS-submitted report or reviewing section-level
  patterns after activity completion.
- **Primary jobs:** verify authenticity and score, distinguish valid/invalid or
  unavailable reports, and identify syllabus concepts that need clarification.
- **Needs:** fast code/QR entry, unambiguous match status, privacy-safe analytics,
  accessible tables, and recovery instructions.

## 3. Information architecture

### Instructor application

```text
Account
├── Profile and security
├── Data export
└── Retention and deletion
Courses
├── Course overview
│   ├── Sections and terms
│   ├── Syllabi and versions
│   └── Activities
└── Activity workspace
    ├── Overview / readiness
    ├── Syllabus
    ├── Challenges
    ├── Game and scoring
    ├── Theme
    ├── Preview
    ├── Publish and access
    ├── Results
    └── Verify report
```

Global instructor navigation uses **Courses**, **Verify report**, and the account
menu. Contextual activity navigation uses the workspace items above. Results
appears only for a published activity. Items that are out of scope for the
deployed version are omitted rather than disabled.

### Student application

```text
Activity access
├── Link / QR route
└── Code entry route
Entry
├── Activity landing
├── Privacy and handle
└── How to play
Attempt
├── Mission map
├── Challenge
├── Hint / feedback
└── Resume / recovery
Completion
├── Results
├── Report download
└── Leaderboard (only when enabled)
```

Student navigation is deliberately shallow: logo/title returns to the current
mission map, **Progress** opens a named progress view, and **Help** opens
instructions without abandoning the attempt. Browser Back never silently
submits or discards an answer.

## 4. End-to-end journeys

### Instructor happy path

1. Sign in and choose **Create course**.
2. Enter course, section, term, and modality; review a read-back summary.
3. Add syllabus by upload or paste; see upload, processing, success, or specific
   error state.
4. Review extracted sections and warnings; correct or confirm source material.
5. Create challenges manually or review suggestions. Each challenge displays
   source alignment, validation status, scoring, and student-facing preview.
6. Configure game title, zones, scoring, theme, feedback, access window, and
   optional leaderboard.
7. Run **Student preview** at phone, tablet, or desktop width. Preview is clearly
   labeled and never creates real results.
8. Open **Publish** and resolve a checklist: syllabus present, required challenge
   content valid, answers configured, contrast valid, access dates valid, and
   instructor review attested.
9. Confirm publication of a versioned snapshot. Receive share URL, access code,
   and working QR/download actions.
10. Later, review privacy-safe aggregate results or verify an LMS-submitted
    report.

### Student happy path

1. Follow a link/QR or enter an access code.
2. Confirm course/activity and availability without seeing sensitive instructor
   data.
3. Read a concise privacy notice; choose **Generate a handle** or type one; check
   the explicit "This is not my real name..." confirmation.
4. Read the one-screen tutorial and choose **Begin hunt**.
5. Use the mission map to open an available challenge.
6. Consult the syllabus, respond, and submit. Receive configured feedback,
   points, source explanation, and a next action.
7. Move through missions at an untimed pace; progress is saved after each
   authoritative server response.
8. Finish, review separate score/accuracy/completion values, and download the
   server-verified report.
9. Follow the instructor's LMS submission instructions.

### Recovery paths

- **Invalid/expired code:** preserve entered code, state the exact issue when it
  is safe to disclose, and offer **Try another code**. Do not reveal whether
  nearby codes exist.
- **Closed/paused/not-yet-open:** show course/activity title only if the code is
  valid, the relevant availability message, instructor-provided contact route
  if configured, and no handle field.
- **Connectivity loss before submit:** retain the answer locally for the current
  session, label it "Not submitted", and offer **Retry submission**.
- **Connectivity loss after submit:** do not invite a duplicate submission.
  Check server state first, then render the authoritative outcome.
- **Refresh/rotation:** restore the latest server-saved challenge and any
  non-sensitive in-progress response where safe; announce restoration.
- **Expired instructor session:** preserve a local draft where safe, require
  reauthentication, then offer **Restore draft**. Never claim a save that the
  server did not confirm.
- **Publish failure:** remain on the checklist, preserve changes, summarize the
  failure, and focus the summary. Do not show an access code until the server
  confirms publication.
- **Report download failure:** keep the completed result visible and provide
  **Try download again**; verification data remains server-authoritative.

## 5. First vertical slice

The first slice proves one complete, truthful path:

1. Instructor signs in.
2. Instructor creates one course and section.
3. Instructor pastes syllabus text.
4. Instructor manually creates one multiple-choice or short-answer challenge
   with source reference, accepted answer, points, and feedback.
5. Instructor previews and publishes a versioned activity.
6. Student enters by link/code, chooses an anonymous handle, completes the
   challenge, and receives server-scored results.
7. Student downloads a verifiable report.
8. Instructor verifies the report.

Advanced controls not supported by this slice are omitted. The foundational
components and navigation must support later challenge types without presenting
them prematurely.

### Student mobile wireframes (320 CSS px baseline)

#### A. Access code

```text
┌──────────────────────────────┐
│ Skip to main content         │
│ [Mark] Syllabus Hunt         │
│                              │
│ Enter an activity code       │ H1
│ Use the code from your       │
│ instructor.                  │
│ Activity code                │
│ [__________________________] │
│ Example: RAVEN-7Q            │
│ [ Continue                 ] │
│                              │
│ Privacy · Accessibility      │
└──────────────────────────────┘
```

The code input supports paste, ignores cosmetic spaces/hyphens where the API
contract permits, and never auto-submits. Validation appears under the field and
in a focused error summary after submission.

#### B. Privacy and handle

```text
┌──────────────────────────────┐
│ ‹ Exit activity              │
│ Course code · Activity title │
│                              │
│ Choose a private handle      │ H1
│ Do not use your name, email, │
│ or student ID.               │
│ Player handle                │
│ [__________________________] │
│ 3–20 allowed characters      │
│ [ Generate a handle        ] │
│                              │
│ [ ] I confirm this handle    │
│ does not identify me.        │
│ What this activity collects ▾│
│ [ Continue                 ] │
└──────────────────────────────┘
```

The disclosure lists handle, attempt responses, score, and timestamps, and says
the public handle does not verify identity. **Continue** validates both inputs;
it is not silently disabled because a disabled button hides why progress is
blocked.

#### C. Tutorial

```text
┌──────────────────────────────┐
│ Course code · Activity title │
│                              │
│ How this hunt works          │ H1
│ 1  Find clues in your        │
│    syllabus                  │
│ 2  Apply them to missions    │
│ 3  Download your report      │
│                              │
│ No speed is required. You    │
│ can leave and resume.        │
│ Motion: [Reduced / Standard] │
│ [ Begin hunt              ]  │
└──────────────────────────────┘
```

#### D. Mission map

```text
┌──────────────────────────────┐
│ Activity title      Help     │
│ 1 of 3 missions complete     │
│ [██████░░░░░░░░░░░░] 33%    │
│                              │
│ Your missions                │ H1
│ ┌──────────────────────────┐ │
│ │ ✓ Course Base            │ │
│ │ Complete · 100 points    │ │
│ └──────────────────────────┘ │
│ ┌──────────────────────────┐ │
│ │ Policies Lab             │ │
│ │ Available · 2 challenges │ │
│ │ [ Open mission         ] │ │
│ └──────────────────────────┘ │
│ ┌──────────────────────────┐ │
│ │ 🔒 Final Signal          │ │
│ │ Complete Policies Lab    │ │
│ └──────────────────────────┘ │
└──────────────────────────────┘
```

Lock, check, label, and text status are redundant; icons are decorative when the
same status text exists. Progress uses native/semantic progress naming: "1 of 3
missions complete, 33 percent."

#### E. Challenge and feedback

```text
┌──────────────────────────────┐
│ ‹ Mission map   2 of 4 Help  │
│ Policies Lab · 100 points    │
│                              │
│ The deadline passed. What    │ H1
│ should you do first?         │
│ Source: Late-work policy     │
│                              │
│ ( ) Email the instructor...  │
│ ( ) Submit without contact   │
│ ( ) Skip the assignment      │
│                              │
│ [ Use a hint (−10 points)  ] │
│ [ Submit answer            ] │
└──────────────────────────────┘
```

After submission, focus moves to a feedback heading in the same main region:

```text
│ Answer recorded              │ H2
│ Correct. Contacting the      │
│ instructor follows the       │
│ syllabus policy.             │
│ +100 game points             │
│ Source: Late-work policy     │
│ [ Next challenge          ]  │
```

Feedback never relies on red/green or sound. If retries remain, the response,
attempt count, and consequence of another attempt are explicit.

#### F. Results

```text
┌──────────────────────────────┐
│ Hunt complete                │ H1
│ You completed 4 of 4 required│
│ challenges.                  │
│                              │
│ Game points        380 / 400 │
│ Accuracy                   75%│
│ Completion              100% │
│                              │
│ Verification code  ••••-•••• │
│ [ Download verified report ] │
│ Submit this report in your   │
│ LMS. Your handle alone does  │
│ not verify your identity.    │
│ [ Review mission summary   ] │
└──────────────────────────────┘
```

### Instructor responsive wireframes

#### A. Course creation

```text
Desktop ≥1024                    Mobile / narrow
┌──────────┬──────────────────┐  ┌──────────────────────┐
│ Courses  │ Create course    │  │ ‹ Courses            │
│ Verify   │ Course details   │  │ Create course        │
│          │ [name] [code]    │  │ [name]               │
│          │ [section] [term] │  │ [code]               │
│          │ [modality]       │  │ [section]            │
│          │ [Create course]  │  │ [term] [modality]    │
└──────────┴──────────────────┘  │ [Create course]      │
                                └──────────────────────┘
```

Desktop uses a persistent side navigation; below 768 CSS px it becomes a
top-level **Menu** button that opens a modal navigation drawer. The drawer traps
focus only while open, closes with Escape, restores focus to **Menu**, and does
not obscure focused content after closing.

#### B. Challenge editor

```text
┌──────────┬──────────────────────────────────────────────┐
│Overview  │ Challenges                  Saved 2:14 PM    │
│Syllabus  │ [ + Add challenge ]                          │
│Challenges├───────────────┬──────────────────────────────┤
│Game      │ Challenge list│ Editor                       │
│Theme     │ 1 Course ID   │ Question                     │
│Preview   │ 2 Late work   │ [__________________________] │
│Publish   │               │ Response type [Select]       │
│          │               │ Answers / points / feedback  │
│          │               │ Source [Late-work policy]    │
│          │               │ [Save challenge]             │
└──────────┴───────────────┴──────────────────────────────┘
```

At 768–1023 CSS px the list is a collapsible region above the editor. Below 768,
list and editor are separate routes with an explicit **Back to challenges**
link. Unsaved status is text, not color alone. Reordering offers **Move up**,
**Move down**, and a numbered-position selector; drag may be additive on large
screens but is never required.

#### C. Publish checklist

```text
┌──────────┬──────────────────────────────────────────────┐
│...       │ Publish activity                             │
│          │ Draft · not accessible to students           │
│          │ ✓ Syllabus added                             │
│          │ ! 1 challenge needs an accepted answer       │
│          │ ✓ Theme contrast passed                      │
│          │ ✓ Access window valid                        │
│          │ [ Go to challenge 3 ]                        │
│          │                                              │
│          │ [ ] I reviewed student-facing content        │
│          │ [ Publish version ]                          │
└──────────┴──────────────────────────────────────────────┘
```

**Publish version** validates on activation and directs focus to a linked error
summary if requirements are unmet. A successful server response replaces the
draft status with publication details and announces "Activity published."

#### D. Verify report

```text
┌──────────────────────────────────────────────┐
│ Verify a student report                      │
│ Verification code                           │
│ [________________________] [ Verify report ] │
│                                              │
│ Valid report                                 │
│ Activity / handle / completion / score       │
│ Attempt ID / issued timestamp                │
│ This confirms the stored attempt and score;  │
│ it does not confirm the student's identity.  │
└──────────────────────────────────────────────┘
```

Invalid, expired/revoked, not found, rate-limited, unavailable, and success
states have distinct headings and recovery instructions without revealing
answer data.

## 6. Navigation and interaction rules

- A skip link is first in DOM order on every authenticated instructor and
  student page.
- One `main` landmark and one visible `h1` identify the current task. Regions
  use unique accessible names.
- Current navigation uses `aria-current="page"`; progress steps use
  `aria-current="step"`.
- Links navigate; buttons change state or perform actions. Cards are not nested
  clickable surfaces. A named link/button inside the card is the target.
- Browser title follows `Page — Activity/Course — Syllabus Scavenger Hunt`.
- Destructive actions use a confirmation dialog naming the object and
  consequence. Typed confirmations are not required for routine deletion.
  Recoverable archive is preferred to deletion.
- Closing a modal returns focus to its opener. Opening a modal focuses its
  heading or first required field. Background content is inert while open.
- Toasts never contain the only path to an error or action. Persistent status
  appears near the affected object.
- Automatic saves expose **Saving…**, **Saved at [time]**, and **Couldn't save**
  states. Only confirmed saves use "Saved."
- Student progress changes only after an authoritative server response.

## 7. Component contract and complete states

Every asynchronous or data-backed component implements the applicable states
below. Skeletons preserve layout, have `aria-hidden="true"`, and are accompanied
by a named status such as "Loading challenges."

| Component            | Required states and behavior                                                                                                                                                                       |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Button/link          | default, hover (additive only), focus-visible, active, busy, disabled only when inherently unavailable; busy retains label plus status and prevents duplicate activation                           |
| Text/select field    | empty, filled, focus, help, valid where useful, invalid with persistent message, read-only, server-rejected; required is textually identified                                                      |
| Code entry           | empty, formatting help, checking, invalid format, unavailable activity, rate-limited, network error, success                                                                                       |
| Handle field         | empty, generated, invalid characters/length, likely email/ID/name warning, profanity rejection, duplicate resolution, server error, success                                                        |
| Upload/paste         | empty, selected, uploading with progress, processing, unsupported type, oversized, signature mismatch, malware-review rejection, extraction warning, partial batch success, cancel, retry, success |
| Course/activity list | loading, empty with primary creation action, populated, filtered-no-results with clear filters, error/retry, archived                                                                              |
| Challenge editor     | new, saved, unsaved, saving, validation failure, save failure/retry, conflict/newer version, inactive, duplicated, deleted/undo where supported                                                    |
| Answer choice        | unselected, selected, focus-visible, submitted/locked, correct/incorrect/not disclosed according to feedback policy                                                                                |
| Hint                 | available with stated cost, opened, already used, unavailable, loading/error; opening does not submit an answer                                                                                    |
| Mission card         | locked with prerequisite text, available, in progress, complete, optional, bonus, unavailable; never status-by-color alone                                                                         |
| Progress             | known determinate value or text-only indeterminate status; no fake percentage                                                                                                                      |
| Feedback             | correct, incorrect/retry available, recorded/delayed feedback, partial where supported, final; heading receives programmatic focus                                                                 |
| Leaderboard          | disabled/omitted, delayed, loading, empty, populated, own-position-only, hidden fields, closed, error; semantic table plus compact list at narrow widths                                           |
| Analytics chart      | loading, empty, populated, error, filtered; adjacent data table and downloadable alternative carry equivalent labels/values                                                                        |
| Publish checklist    | checking, blockers, warnings, ready, confirmation, publishing, success, server failure, version conflict                                                                                           |
| Theme editor         | preset, custom, contrast pass/fail, invalid asset, upload/processing/error, unsaved/saved, reduced-motion preview                                                                                  |
| Report               | generating, ready, download in progress, download failed/retry, verification unavailable; completion remains visible                                                                               |
| Verification         | idle, checking, valid, invalid signature, not found, revoked/expired if supported, rate-limited, unavailable/error                                                                                 |
| Connectivity banner  | offline, reconnecting, restored; polite live status; never covers focused controls                                                                                                                 |
| Empty/closed/paused  | explains why, what can be done, and the single next action; no dead-end decorative controls                                                                                                        |

Error copy pattern: **what happened** + **what remains safe** + **how to recover**.
Example: "We couldn't submit your answer. Your choice is still on this device.
Check your connection, then try again." Avoid blame, codes without explanations,
and phrases such as "invalid user."

## 8. Visual system and tokens

Tokens are semantic; components must not reference raw theme colors directly.
Values are initial implementation defaults and may be adjusted only if the
contrast and layout acceptance criteria continue to pass.

```css
:root {
  --font-sans: system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-mono: ui-monospace, "SFMono-Regular", Consolas, monospace;
  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-md: 1rem;
  --text-lg: 1.25rem;
  --text-xl: 1.5rem;
  --text-2xl: 2rem;
  --line-body: 1.5;
  --line-heading: 1.2;

  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;

  --radius-sm: 0.375rem;
  --radius-md: 0.75rem;
  --radius-lg: 1rem;
  --border-width: 1px;
  --focus-width: 3px;
  --target-min: 2.75rem; /* 44 CSS px preferred project baseline */
  --content-student: 42rem;
  --content-instructor: 90rem;

  --duration-fast: 120ms;
  --duration-standard: 200ms;
  --easing-standard: cubic-bezier(0.2, 0, 0, 1);
}
```

Default semantic palette:

| Token                  | Value     | Use                                   |
| ---------------------- | --------- | ------------------------------------- |
| `--color-canvas`       | `#F7F9FC` | page background                       |
| `--color-surface`      | `#FFFFFF` | cards/forms                           |
| `--color-text`         | `#152033` | primary text                          |
| `--color-text-muted`   | `#48566A` | supporting text                       |
| `--color-border`       | `#68768A` | controls/dividers                     |
| `--color-action`       | `#174EA6` | primary action/link                   |
| `--color-action-hover` | `#0E3A80` | additive pointer state                |
| `--color-on-action`    | `#FFFFFF` | text on action                        |
| `--color-focus`        | `#FFBF47` | focus ring with dark outer keyline    |
| `--color-success`      | `#176B3A` | success icon/border; paired with text |
| `--color-warning`      | `#8A4B00` | warning icon/border; paired with text |
| `--color-danger`       | `#B42318` | error icon/border; paired with text   |

Body text is at least 16 CSS px. Student challenge prompts default to 20 CSS px.
Line length targets 45–75 characters. Layout uses spacing, headings, and borders,
not color washes alone, to communicate grouping.

Focus style is a 3 CSS px high-visibility ring with a 1 CSS px contrasting
outer keyline and at least 2 CSS px offset where clipping permits. Although WCAG
2.2's Focus Appearance criterion is Level AAA, this stronger treatment is a
project standard; Level AA still requires visible focus and focus not entirely
obscured.

## 9. Theme presets and safe customization

All presets alter atmosphere, never component semantics, focus behavior, status
meaning, source order, or target size.

| Preset                | Character                               | Canvas / surface       | Action / accent        | Typography                           |
| --------------------- | --------------------------------------- | ---------------------- | ---------------------- | ------------------------------------ |
| Cybersecurity CTF     | command console, restrained grid motifs | `#07111F` / `#101F33`  | `#5DE2A5` / `#85B7FF`  | system sans + mono labels            |
| Technology Lab        | clean instrumentation                   | `#F3F8FC` / `#FFFFFF`  | `#075985` / `#0F766E`  | system sans                          |
| Academic Explorer     | field-notebook warmth                   | `#FBF7EE` / `#FFFFFF`  | `#6842A0` / `#9A5B13`  | system sans; serif headings optional |
| Mystery Investigation | evidence-board restraint                | `#171923` / `#242736`  | `#F6C85F` / `#7DD3FC`  | system sans                          |
| Minimal Professional  | quiet institutional utility             | `#F8FAFC` / `#FFFFFF`  | `#1E40AF` / `#475569`  | system sans                          |
| Instructor Custom     | guarded semantic mapping                | selected but validated | selected but validated | approved local/system set            |

The exact preset values require automated contrast verification before release;
the table is a design seed, not a conformance claim.

Safe customization rules:

- Instructor chooses primary, secondary/accent, canvas, and surface colors.
  System derives hover, border, and on-color tokens only when all component
  combinations pass. Text contrast is at least 4.5:1 for normal text and 3:1 for
  large text; UI boundaries and meaningful graphics are at least 3:1.
- A failing combination shows the exact pair and ratio, proposes a passing
  alternative, and blocks publication of the inaccessible theme. Warnings alone
  are insufficient for a known failing required combination.
- Focus color is system-controlled from a validated light/dark pair; instructor
  customization cannot remove or thin it.
- Fonts are restricted to bundled/system or institution-approved privacy-safe
  files. No remote font request or third-party tracker is introduced.
- Logos/banners accept validated image formats and size limits. The instructor
  must provide meaningful alternative text or mark the asset decorative.
- Narrative and completion text are plain text or a tightly sanitized formatting
  subset. Arbitrary HTML, CSS, URLs with unsafe schemes, and JavaScript are
  prohibited.
- Animation defaults to subtle and optional; sound defaults off. A learner's
  `prefers-reduced-motion` and in-app reduced-motion choice override the theme.
  Essential state changes remain immediate and understandable without either.
- Light/dark modes are separately validated. Publication cannot rely on a color
  combination passing in only one mode.
- Preview shows 320 CSS px, tablet, and desktop frames and provides an
  accessibility-results panel. Frames are not substitutes for real responsive
  browser tests.

## 10. UDL application

CAST says UDL is not a prescription or checklist; it is a framework for
proactively reducing barriers for learner variability. The mappings below are
therefore product **design inferences**, to be tested with actual instructors
and learners.

| UDL principle         | Product application                                                                                                                                                                                                 | Evidence in experience                                                                                                                                                               |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Engagement            | Offer meaningful choice without changing the learning target; explain relevance; make progress visible; use non-shaming feedback; avoid forced competition; allow private/personal progress when leaderboard is off | mission choice where prerequisites allow, clear syllabus-category purpose, optional hints with disclosed cost, untimed default, leaderboard opt-in by instructor and privacy-limited |
| Representation        | Pair concise text with structured headings, icons plus labels, source references, examples, and optional explanation; preserve access to the authoritative syllabus; define game terms                              | text tutorial, named progress, source section/excerpt, plain-language definitions for "mission," "points," and "verification," no color/sound-only information                       |
| Action and expression | Support keyboard, touch, screen reader, speech input-compatible forms, typed selection, and non-drag interactions; permit pause/resume and review; make strategy and progress explicit                              | native controls, ordering by move buttons/position selector, saved progress, review before submit where configured, mission map and completion checklist                             |

UDL safeguards:

- Alternative interaction changes the means, not the assessed syllabus concept.
- Theme or narrative choice never changes points, answer correctness, or access.
- Hints support comprehension but do not reveal unrelated private information.
- Competition is optional; no learner is publicly marked as failing.
- The results screen separates game points, academic-style percentage/accuracy,
  and completion so learners are not asked to infer their meaning.
- Student-facing language welcomes multiple modalities and does not assume a
  traditional in-person schedule.

## 11. Accessibility interaction specification

### Keyboard and focus

- All functionality operates with Tab, Shift+Tab, Enter, Space, arrow keys where
  native control conventions require them, and Escape for dismissible overlays.
- DOM order matches visual and reading order. CSS reordering does not change task
  sequence.
- Focus never moves on field entry alone. Submission moves focus to the error
  summary or result heading; route changes focus to the new `h1`.
- Sticky headers/footers shrink or cease being sticky at high zoom and narrow
  widths. Focused content is never entirely hidden, satisfying WCAG 2.2
  [2.4.11 Focus Not Obscured
  (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html).
- No keyboard trap exists. Modal focus containment ends on close, and focus
  returns to the trigger.
- Single-character shortcuts are absent by default. Any added shortcut must be
  remappable and disableable.

### Forms, errors, and accessible names

- Visible labels are persistent; placeholders are examples, not labels.
- Accessible names begin with or contain the visible label, meeting Label in
  Name. Required format, limits, hint cost, and consequences appear before the
  relevant action.
- On submit, a focusable error summary identifies the count and links to each
  invalid field. Each field uses `aria-invalid` and `aria-describedby` for its
  specific message. Correct data remains entered.
- Authentication permits password managers and paste; it does not require a
  cognitive-function test. Alternative recovery must not depend on solving a
  puzzle.

### Screen readers and live regions

- Use native HTML before ARIA: headings, lists, forms, fieldsets/legends,
  buttons, links, tables, `progress`, and dialogs.
- One polite live region announces non-urgent state: save confirmed,
  connectivity restored, progress saved. One assertive region is reserved for
  blocking errors that need immediate attention.
- Loading status uses `role="status"` with meaningful text. Error alerts do not
  repeat on every render.
- Feedback headings receive focus after answer submission; the announcement
  includes recorded status, correctness only when policy allows, points change,
  and remaining attempts.
- Dynamic mission locks/unlocks are announced once and reflected in visible
  text. Decorative theme art and redundant icons have empty alternative text.
- Data visualizations provide equivalent named tables in the same view; the
  chart summary states the main pattern without replacing underlying values.

### Reflow, zoom, orientation, and touch

- At a 320 CSS px mobile viewport, ordinary content reflows to one dimension
  without horizontal page scrolling.
- In a separate WCAG reflow test, content remains usable at 400% browser zoom
  from a 1280 CSS px desktop viewport, producing an effective 320 CSS px content
  width, consistent with [WCAG 2.2 Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow).
  Legitimate
  two-dimensional content such as a wide data table uses a named, keyboard-
  accessible scroll region and also offers a stacked/list or export alternative.
- Content supports portrait and landscape. No orientation is locked.
- Text remains usable at 200% text resize and with WCAG text-spacing overrides.
  No clipping, overlap, lost labels, or hidden actions is permitted.
- Project standard pointer targets are at least 44 by 44 CSS px for standalone
  controls; the WCAG 2.2 AA floor is 24 by 24 CSS px subject to its exceptions.
  Adjacent targets have at least 8 CSS px separation. See [Target Size
  (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).
- There are no hover-only disclosures. Tooltips are supplementary, dismissible,
  hoverable, and persistent as WCAG requires.

### Motion, timing, sound, and alternatives to drag

- No task requires rapid response. If an instructor configures an availability
  window, it controls access, not per-question response speed. Session expiry
  gives advance warning and an extension option where security permits.
- Animations triggered by interaction are suppressible; reduced motion removes
  parallax, confetti, animated count-ups, and spatial transitions. No content
  flashes more than three times per second.
- Sound is optional, starts only on request, has a visible mute/volume control,
  and never carries unique information.
- Every drag operation has adjacent single-pointer controls: **Move up/down**,
  select destination/position, or select-item-then-select-target. This implements
  [WCAG 2.2 2.5.7 Dragging
  Movements](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html).
- Matching uses paired select controls or choose-source/choose-target buttons;
  ordering uses move controls and a numbered list. State and errors are announced.

## 12. Privacy and trust cues

- Student entry says: "Use a made-up handle. Do not enter your name, email,
  student ID, or other identifying information."
- **Generate a handle** is equal in prominence to manual entry and requires no
  external service.
- The collection disclosure states the data categories, purpose, retention
  summary, leaderboard visibility, and instructor access. A link opens the full
  privacy notice without losing entered code.
- Report copy says: "This report verifies the stored attempt and score. Submit it
  through your LMS so your instructor can connect it to you. Your handle alone
  does not verify your identity."
- Results and leaderboards never show names, emails, IDs, IP addresses, failing
  labels, or detailed incorrect answers. Leaderboard scope and visible fields
  are named above the table.
- Instructor analytics repeat that handles are not proof of identity. Suspicious
  patterns are labeled "Review suggested," never accusations.
- Session and save indicators distinguish **Saved to server**, **Stored on this
  device until reconnected**, and **Not saved**.
- External syllabus transmission, if introduced later, requires a separate
  informed instructor authorization. It is not bundled into upload consent.

## 13. Plain-language content standards

- Use sentence case, active voice, familiar words, and one instruction per
  sentence where practical.
- Define CTF on first use as "a clue-based syllabus hunt"; student screens then
  prefer **hunt**, **mission**, and **challenge**.
- Buttons use verb + object: **Create course**, **Submit answer**, **Download
  verified report**. Avoid vague **OK**, **Yes**, and **Click here**.
- State consequences before the action: "Using this hint reduces the maximum for
  this challenge by 10 points."
- Error messages avoid blame and preserve a recovery action.
- Dates include timezone and unambiguous month names; relative text such as
  "tomorrow" is accompanied by an absolute date.
- Success does not erase context. After creation, identify what was created and
  present the next action.

## 14. Measurable acceptance criteria

### Journey and state completeness

- [ ] The first vertical slice can be completed end to end with only rendered,
      active controls; every action produces the labeled result or a documented
      recoverable error.
- [ ] Instructor and student happy paths, validation paths, network interruption,
      empty, loading, paused/closed, and server-error states match this specification.
- [ ] Refresh after every student server-confirmed step restores the same or next
      correct state without duplicate scoring.
- [ ] No unimplemented action appears enabled. No dead link, placeholder submit,
      simulated save, fake progress, or client-only success is shipped.

### Responsive and platform behavior

- [ ] Student entry, tutorial, mission map, challenge, feedback, results, and
      report download are manually verified at 320×568, 375×667, and 768×1024 CSS
      px in current Chrome, Safari, Firefox, and Edge where supported.
- [ ] Instructor create, challenge editor, publish, and verify flows are verified
      at 320×568, 768×1024, 1024×768, and 1440×900 CSS px.
- [ ] At a 320 CSS px mobile viewport there is no horizontal page scroll,
      clipped content, overlap, or inaccessible action except allowed
      two-dimensional regions with equivalent alternatives.
- [ ] In a separate test at 400% zoom from a 1280 CSS px desktop viewport,
      ordinary content reflows to an effective 320 CSS px width without lost
      content or functionality.
- [ ] Screen rotation preserves work and produces no obscured focus or action.
- [ ] Mobile report download works on supported iOS Safari and Android Chrome,
      with a recovery path when the browser blocks or fails the download.

### WCAG 2.2 AA

- [ ] Automated accessibility tests report no serious or critical findings on
      each first-slice screen; automated results are supplemented by manual testing.
- [ ] All paths complete with keyboard alone, with logical order, visible focus,
      no trap, focus restoration, and no focused component entirely obscured.
- [ ] NVDA + Firefox or Chrome and VoiceOver + Safari complete student entry,
      one challenge, feedback, results, and report download with correct names,
      roles, values, headings, errors, and status announcements.
- [ ] Normal text contrast is at least 4.5:1, large text at least 3:1, and
      meaningful non-text/UI contrast at least 3:1 for every preset and custom mode.
- [ ] Standalone targets meet the 44×44 CSS px project standard; no AA target is
      below 24×24 CSS px without a documented WCAG exception.
- [ ] Text at 200%, WCAG text-spacing overrides, portrait/landscape, forced
      colors, and reduced motion retain all information and operations.
- [ ] Ordering/matching and instructor reordering work without drag. Sound,
      motion, color, hover, and timing are never required.
- [ ] Errors are textually identified, suggestions are given when known, valid
      data persists, and destructive/final submissions can be reviewed or reversed
      where appropriate.

### UDL and usability

- [ ] Each challenge exposes its syllabus source label and configured support
      without making hints or narrative necessary to perceive the question.
- [ ] Learners can understand the goal, progress, point/hint consequences, and
      next action at every attempt step.
- [ ] A learner can choose generated or manual anonymous handle entry and can
      pause/resume without academic penalty.
- [ ] Five representative students, including keyboard and screen-reader users,
      can enter and begin the first challenge without facilitator help; at least
      four complete it, and all failures produce recorded remediation before release.
- [ ] Five representative instructors can create, preview, and publish the
      first-slice activity; at least four do so without facilitator intervention,
      and none publishes without understanding that content is versioned and that
      handles do not verify identity.

### Privacy and truthfulness

- [ ] Student screens request no name, email, student ID, account, or identity
      claim; handle guidance and collection disclosure precede attempt creation.
- [ ] Verification and analytics state that a handle does not establish student
      identity.
- [ ] No public view exposes instructor-only data or prohibited leaderboard
      fields.
- [ ] UI never calls a local draft server-saved, never calls a client-calculated
      score authoritative, and never exposes access details before publish succeeds.

## 15. Self-audit trace

### WCAG 2.2 AA coverage trace

| Requirement cluster                 | Design-system coverage                                                                   | First-slice verification                                         |
| ----------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| 1.1–1.3 alternatives/adaptable      | semantic HTML, text alternatives, named structure, meaningful order, orientation support | accessibility tree and rotation checks                           |
| 1.4 distinguishable                 | token contrast, no color-only state, zoom/reflow/text spacing, non-hover dependency      | contrast automation plus manual 320/400% and text-spacing checks |
| 2.1 keyboard                        | native controls, keyboard conventions, no trap                                           | full keyboard journey                                            |
| 2.2–2.3 time/motion                 | no rapid task, timeout warning, reduced motion, flash prohibition                        | preference and timeout tests                                     |
| 2.4 navigation/focus                | skip link, titles/headings, current state, focus movement/visibility/not obscured        | keyboard and zoom inspection                                     |
| 2.5 input modalities                | label-in-name, 44 px project targets, no required drag/complex gesture                   | target measurement and alternative-operation tests               |
| 3.1–3.2 readable/predictable        | plain language, consistent navigation, no context change on focus/input                  | content review and interaction tests                             |
| 3.3 input assistance/authentication | persistent labels, error summary, recovery, password-manager/paste support               | invalid-form and authentication checks                           |
| 4.1 compatibility/status            | native semantics, names/roles/values, controlled live regions                            | screen-reader journey                                            |

This trace covers the applicable first-slice criteria but is not itself a WCAG
conformance claim. Conformance applies to complete implemented processes and
requires testing the final content and technology.

### UDL coverage trace

| CAST dimension        | Access                                               | Support                                                   | Executive function                                                        |
| --------------------- | ---------------------------------------------------- | --------------------------------------------------------- | ------------------------------------------------------------------------- |
| Engagement            | welcoming theme choices and private participation    | progress, relevance, optional hints, non-shaming feedback | pause/resume, goal and consequence clarity, reflection in mission summary |
| Representation        | text plus labeled visual structure and source access | game-term definitions, examples, source explanations      | category organization and connection between policy and scenario          |
| Action and expression | touch/keyboard/screen-reader and non-drag paths      | persistent responses, feedback, report format             | mission map, review, progress, next-step planning                         |

### Responsive/state completeness trace

| Screen            | Width behavior                                    | Required exceptional states                                         |
| ----------------- | ------------------------------------------------- | ------------------------------------------------------------------- |
| Code entry        | centered one-column at all widths                 | invalid, unavailable, rate-limited, offline                         |
| Handle/privacy    | one column; disclosure inline                     | rejected handle, duplicate, generated, privacy unconfirmed          |
| Tutorial          | one column; no carousel dependency                | reduced motion, resumed learner                                     |
| Mission map       | one column at 320; optional two-column cards ≥768 | empty/config error, locked, available, in progress, complete        |
| Challenge         | one column at 320; source/support aside ≥1024     | not submitted/offline, saving, retries, delayed feedback, exhausted |
| Results/report    | one column at 320; summary grid ≥768              | generating, ready, download failed, verification unavailable        |
| Instructor course | stacked <768; persistent nav ≥1024                | validation, save failure, duplicate/conflict                        |
| Challenge editor  | list/editor routes <768; split ≥1024              | new, invalid, unsaved, saving, conflict, error                      |
| Publish           | single checklist; summary aside ≥1024             | blockers, checking, publishing, failure, success                    |
| Verify            | stacked <768; result panel ≥768                   | invalid, not found, rate-limited, unavailable, valid                |

## 16. Open product-owner decisions

These decisions materially affect UX or privacy and must not be silently fixed by
implementation:

1. Whether a leaderboard is off by default (recommended) or on with restricted
   fields. Off by default minimizes public comparison and privacy risk.
2. Default attempt-resume method across devices. Same-device resume is more
   private; a portable recovery code improves continuity but creates another
   secret the learner must protect.
3. Whether students may freely navigate available missions or follow a default
   sequence. Recommended: instructor-configurable with free navigation as the
   default when prerequisites do not matter.
4. Default feedback timing. Recommended: immediate explanatory feedback for
   orientation, with delayed/correct-answer-hidden options when an instructor
   needs them.
5. Institutional branding and required privacy/support links. These must be
   configurable before institutional production use.

## 17. Authoritative references

- CAST, [Universal Design for Learning Guidelines version
  3.0](https://udlguidelines.cast.org/), 2024.
- CAST, [Frequently Asked Questions about the UDL
  Guidelines](https://udlguidelines.cast.org/more/frequently-asked-questions/).
- W3C, [Web Content Accessibility Guidelines (WCAG)
  2.2](https://www.w3.org/TR/WCAG22/).
- W3C WAI, [Understanding WCAG
  2.2](https://www.w3.org/WAI/WCAG22/Understanding/).
