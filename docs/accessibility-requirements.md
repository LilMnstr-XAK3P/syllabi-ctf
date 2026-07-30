# Syllabus Scavenger Hunt — Accessibility Requirements

Status: governing acceptance specification

Target: WCAG 2.2 Level AA

Learning-design framework: CAST Universal Design for Learning (UDL) Guidelines
3.0

## 1. Scope and conformance boundary

This document governs two distinct releases:

1. **Pilot:** a registration-free, browser-only GitHub Pages application with
   fictional and owner-authorized minimized content, real local
   authoring/gameplay behavior, browser-local persistence, browser-calculated
   results, and a printable demonstration summary.
2. **Future app:** the authenticated, server-backed, multi-instructor
   application with private storage, student access, authoritative scoring,
   report generation, and report verification.

The pilot must not imply that it supplies authentication, private storage,
cross-device persistence, authoritative scoring, or tamper-resistant reports.
The future app inherits every applicable pilot requirement and adds the
authenticated-app requirements identified below.

WCAG conformance applies to complete user processes, not isolated components.
Automated tests support but cannot establish conformance. No release may claim
WCAG 2.2 AA conformance until the implemented scope has passed the automated and
manual matrix in this document and an authorized reviewer approves the claim.

Requirement labels:

- **P** — required in the GitHub Pages pilot.
- **F** — required in the future authenticated application.
- **B** — required in both.

The source of WCAG requirements is the [WCAG 2.2
Recommendation](https://www.w3.org/TR/WCAG22/). Explanatory links point to
[W3C's Understanding WCAG 2.2
documents](https://www.w3.org/WAI/WCAG22/Understanding/). UDL requirements are
product applications of [CAST UDL Guidelines
3.0](https://udlguidelines.cast.org/); UDL alignment supplements rather than
replaces WCAG testing or usability testing with disabled people.

## 2. Non-negotiable product requirements

- **B:** Every delivered faculty-authoring and student-gameplay task is
  operable with keyboard, screen reader, touch, speech-input-compatible
  controls, and pointer input.
- **B:** No task requires color, sound, motion, hover, dragging, a multipoint or
  path-based gesture, fine pointer precision, or rapid response.
- **B:** Pages use semantic HTML before ARIA, preserve a meaningful source
  order, expose truthful state, and provide specific error recovery.
- **B:** All supported themes, content states, validation states, and responsive
  variations meet the same accessibility requirements.
- **P:** Local-only persistence, clear-data consequences, shared-device risk,
  and non-authoritative results are perceivable before the relevant action and
  available to assistive technology.
- **F:** Authentication, session expiry, uploads, publish/version flows,
  analytics, reports, and verification are accessible complete processes.
- **B:** An inaccessible required challenge, invalid theme, missing accessible
  label, or keyboard-inoperable control blocks preview publication/release. An
  inaccessible state is not accepted as a known limitation for a core task.
- **B:** Deferred or unavailable features are omitted from interactive
  navigation. No enabled control is a placeholder or mock.

## 3. Criterion-actionable WCAG 2.2 AA requirements

### 3.1 Perceivable

| ID                               | Stage                                           | Implementation requirement                                                                                                                                                                                                                                                                                                    | Acceptance test                                                                                                                              |
| -------------------------------- | ----------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.1.1 Non-text Content           | B                                               | Informative images, icons, QR codes, charts, and uploaded logos have equivalent text; decorative images use empty alternatives. Icon-plus-text status does not duplicate speech.                                                                                                                                              | Inspect the accessibility tree and disable images. Every meaning/action remains available; decorative content is ignored.                    |
| 1.2.1–1.2.5 Time-based Media     | B when media exists                             | Any delivered audio/video has the applicable transcript, captions, audio description or media alternative. Theme sound conveys no unique information.                                                                                                                                                                         | Complete the same task muted and review captions/transcript with keyboard and screen reader.                                                 |
| 1.3.1 Info and Relationships     | B                                               | Headings, lists, fieldsets/legends, labels, tables, progress, required/error relationships, and groups are programmatic. Visual cards do not replace semantic structure.                                                                                                                                                      | Navigate by headings, landmarks, fields, lists, and tables; relationships announced match the visible UI.                                    |
| 1.3.2 Meaningful Sequence        | B                                               | DOM and reading order preserve the intended task sequence at every breakpoint. CSS visual reordering never changes meaning.                                                                                                                                                                                                   | Compare visual, keyboard, and screen-reader order at mobile, tablet, desktop, and zoomed layouts.                                            |
| 1.3.3 Sensory Characteristics    | B                                               | Instructions name controls and states; they never rely only on location, shape, size, color, orientation, or sound.                                                                                                                                                                                                           | Remove color/icons and read instructions. Every referenced control remains identifiable by name.                                             |
| 1.3.4 Orientation                | B                                               | Faculty and student workflows support portrait and landscape; no orientation lock is used unless essential, and none is currently essential.                                                                                                                                                                                  | Rotate before, during, and after edits/answers; no state, content, or action is lost.                                                        |
| 1.3.5 Identify Input Purpose     | F; P where a covered personal-data field exists | Inputs collecting a WCAG-defined user-data purpose use correct HTML `autocomplete` tokens. Do not add identity autocomplete to anonymous handle, challenge-answer, access-code, or verification-code fields.                                                                                                                  | Inspect input markup and verify browser/password-manager behavior. Tokens match actual purpose and do not misclassify anonymous/game fields. |
| 1.4.1 Use of Color               | B                                               | Status, correctness, validation, lock state, progress, chart series, and selection use text, icon/shape, pattern, or programmatic state in addition to color.                                                                                                                                                                 | Use grayscale and forced-colors modes; all distinctions remain perceivable.                                                                  |
| 1.4.2 Audio Control              | B when sound exists                             | Sound does not autoplay. Any audio lasting over three seconds has independent pause/stop or volume control. Sound defaults off in the pilot.                                                                                                                                                                                  | Load/route through all screens and verify no unsolicited audio; mute controls are keyboard accessible.                                       |
| 1.4.3 Contrast (Minimum)         | B                                               | Normal text is at least 4.5:1; large text is at least 3:1, including text over images, disabled explanatory text that must be read, errors, hints, print preview, and all theme states.                                                                                                                                       | Automated contrast scan plus manual sampling of every semantic token pair and over-image state.                                              |
| 1.4.4 Resize Text                | B                                               | Text resizes to 200% without clipping, overlap, lost content/function, or forced horizontal page scroll. Text is not fixed in images.                                                                                                                                                                                         | Apply 200% text-only zoom where supported and inspect all complete workflows.                                                                |
| 1.4.5 Images of Text             | B                                               | Use real text except essential logos; customizable banners cannot contain the only version of instructions or course information.                                                                                                                                                                                             | Inspect assets and compare them with available HTML text.                                                                                    |
| 1.4.10 Reflow                    | B                                               | At 400% browser zoom from a 1280 CSS px desktop viewport, ordinary content reflows to an effective 320 CSS px viewport without two-dimensional page scrolling or loss. Exceptions are limited to genuinely two-dimensional content such as data tables, with named scroll regions and equivalent stacked/table/export access. | Run the dedicated 400% reflow test in §6.2. This is separate from the native 320 px test.                                                    |
| 1.4.11 Non-text Contrast         | B                                               | Focus indicators, control boundaries/states, selected choices, meaningful icons, chart marks, and error/success indicators are at least 3:1 against adjacent colors.                                                                                                                                                          | Automated/manual token checks across every theme, mode, state, and forced-colors mode.                                                       |
| 1.4.12 Text Spacing              | B                                               | Applying line-height 1.5, paragraph spacing 2× font size, letter spacing .12×, and word spacing .16× causes no clipping, overlap, or lost operation.                                                                                                                                                                          | Inject the WCAG text-spacing values into every representative screen and complete tasks.                                                     |
| 1.4.13 Content on Hover or Focus | B                                               | Supplementary hover/focus content is dismissible without moving focus, hoverable, and remains visible until dismissed or no longer relevant. No required information is tooltip-only.                                                                                                                                         | Test with pointer, keyboard, zoom, and screen magnifier; Escape dismisses without advancing focus.                                           |

### 3.2 Operable

| ID                                     | Stage | Implementation requirement                                                                                                                                                                                                                     | Acceptance test                                                                                                                  |
| -------------------------------------- | ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| 2.1.1 Keyboard                         | B     | Every action works through standard keyboard operation. Native controls retain native key behavior. Custom widgets, if unavoidable, implement the matching WAI-ARIA pattern.                                                                   | Complete faculty and student flows using only keyboard.                                                                          |
| 2.1.2 No Keyboard Trap                 | B     | Focus can enter and leave every component. Modal containment ends on close; Escape closes dismissible overlays and focus returns to the trigger.                                                                                               | Traverse dialogs, menus, disclosures, previews, tables, and challenge controls forward/backward.                                 |
| 2.1.4 Character Key Shortcuts          | B     | Single-character shortcuts are absent by default; any future shortcut can be turned off or remapped and is inactive outside component focus.                                                                                                   | Press printable keys across pages and form fields; no unexpected action occurs.                                                  |
| 2.2.1 Timing Adjustable                | B     | There is no per-question time requirement. User-facing inactivity limits warn before expiry and permit extension unless security makes it impossible. Availability windows are shown before start and are not rapid-response timers.           | Let sessions/local attempts idle and verify warning, extension/recovery, and preserved work.                                     |
| 2.2.2 Pause, Stop, Hide                | B     | Moving, blinking, scrolling, or auto-updating content lasting over five seconds can be paused/stopped/hidden. Progress and score do not animate indefinitely.                                                                                  | Enable all theme effects and pause them; content remains equivalent.                                                             |
| 2.3.1 Three Flashes or Below Threshold | B     | No content flashes more than three times in one second or breaches flash thresholds.                                                                                                                                                           | Review animation assets and automated animation snapshots; confirm reduced-motion behavior.                                      |
| 2.4.1 Bypass Blocks                    | B     | A visible-on-focus skip link is first in DOM order; repeated navigation can be bypassed.                                                                                                                                                       | Activate skip link at all breakpoints; focus lands at the `main` heading/content.                                                |
| 2.4.2 Page Titled                      | B     | Every route/state has a descriptive title: `Task — Activity/Course — Syllabus Scavenger Hunt`. Significant SPA route changes update it.                                                                                                        | Inspect titles throughout both complete processes and browser history.                                                           |
| 2.4.3 Focus Order                      | B     | Focus order follows meaning and operation. Route change focuses the new `h1`; submission focuses error summary or result heading; no positive `tabindex` is used.                                                                              | Record focus sequence at all breakpoints and after dynamic updates.                                                              |
| 2.4.4 Link Purpose (In Context)        | B     | Link text identifies destination/purpose in context; repeated generic "Learn more" or "Open" links have distinct accessible names.                                                                                                             | List links with a screen reader and verify each purpose.                                                                         |
| 2.4.5 Multiple Ways                    | B     | Repeated pages can be reached through two methods where applicable, such as navigation plus dashboard/list. Steps within a required process are exempt.                                                                                        | Locate course/activity/help/settings pages without relying on one navigation path.                                               |
| 2.4.6 Headings and Labels              | B     | Headings and labels describe topic/purpose. One visible `h1` names each view; section headings form a coherent outline.                                                                                                                        | Review heading outline and form-control list without surrounding prose.                                                          |
| 2.4.7 Focus Visible                    | B     | Every keyboard-focusable element has a visible indicator. The project default is a 3 CSS px high-contrast ring plus contrasting keyline; themes cannot remove it.                                                                              | Tab through all controls in every preset, light/dark mode, and forced colors.                                                    |
| 2.4.11 Focus Not Obscured (Minimum)    | B     | Sticky headers, footers, banners, drawers, toasts, and virtual keyboards never entirely hide the focused control.                                                                                                                              | Test keyboard focus at mobile, 200%, and 400% zoom with every sticky/overlay state.                                              |
| 2.5.1 Pointer Gestures                 | B     | Any multipoint or path-based gesture has a single-pointer alternative; no gameplay requires drawing a path, swiping, or pinching.                                                                                                              | Complete all pointer tasks with single taps/clicks.                                                                              |
| 2.5.2 Pointer Cancellation             | B     | Actions execute on up-event; users can abort before completion or undo the outcome, except essential immediate actions.                                                                                                                        | Press, move away, and release on buttons/items; verify no unintended activation.                                                 |
| 2.5.3 Label in Name                    | B     | The accessible name contains the visible control label in the same word order where practical.                                                                                                                                                 | Compare visible text with computed accessible names and test speech-input commands.                                              |
| 2.5.4 Motion Actuation                 | B     | Device motion is never required. If added later, a UI alternative exists and motion response can be disabled.                                                                                                                                  | Complete tasks without moving/tilting the device.                                                                                |
| 2.5.7 Dragging Movements               | B     | Faculty challenge/mission reordering provides Move up, Move down, and/or position selection. Matching and ordering challenges provide select-source/select-target or numbered-position controls with equal scoring. Drag may only be additive. | Complete every reorder/match/order task without dragging, by keyboard, touch, and screen reader; position changes are announced. |
| 2.5.8 Target Size (Minimum)            | B     | Every pointer target meets the WCAG AA 24×24 CSS px minimum or a documented exception. Project standard for standalone controls is 44×44 CSS px with at least 8 CSS px between adjacent targets. Inline links remain distinguishable.          | Programmatically measure targets and manually inspect mobile dense states; document any standards-valid exception.               |

### 3.3 Understandable

| ID                                              | Stage                                         | Implementation requirement                                                                                                                                                                                                                      | Acceptance test                                                                                                                                                                                                             |
| ----------------------------------------------- | --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 3.1.1 Language of Page                          | B                                             | The root `html` element declares the page's primary language (initially `en`). Printable summaries and generated reports declare language in their document format.                                                                             | Inspect DOM and print/report metadata; screen-reader pronunciation follows the declared language.                                                                                                                           |
| 3.1.2 Language of Parts                         | B                                             | Passages in another language use the correct `lang` attribute unless the phrase is a proper name, technical term, or indeterminate. Instructor-authored content supports language metadata when multilingual content is enabled.                | Insert a fictional second-language passage and verify pronunciation/markup.                                                                                                                                                 |
| 3.2.1 On Focus                                  | B                                             | Focusing a field/control never submits, navigates, opens a modal, or changes context.                                                                                                                                                           | Tab through every control without activation.                                                                                                                                                                               |
| 3.2.2 On Input                                  | B                                             | Selecting/typing does not unexpectedly navigate or submit. If a setting immediately changes preview, the behavior is explained before the control and focus remains stable.                                                                     | Change every select, radio, checkbox, and theme setting; note expected versus unexpected context changes.                                                                                                                   |
| 3.2.3 Consistent Navigation                     | B                                             | Repeated navigation appears in the same relative order within faculty and student page sets. Responsive variations remain internally consistent.                                                                                                | Compare serialized and visual navigation order across each page set and breakpoint.                                                                                                                                         |
| 3.2.4 Consistent Identification                 | B                                             | Controls with the same function use the same name, icon, and behavior: Save, Preview, Help, Clear pilot data, Mission map, and Exit.                                                                                                            | Inventory repeated actions and compare accessible names/semantics.                                                                                                                                                          |
| 3.2.6 Consistent Help                           | B                                             | When help mechanisms repeat within a page set, they occur in the same relative order. Faculty help and student help may be distinct sets but remain consistent within each. Pilot help states that no live support is provided if that is true. | Compare DOM/visual order across screens at the same breakpoint. See [Understanding 3.2.6](https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html).                                                                |
| 3.3.1 Error Identification                      | B                                             | Errors identify the affected item and problem in text; color/icon alone is insufficient.                                                                                                                                                        | Submit each form empty and with each supported invalid value; errors are programmatically associated and announced.                                                                                                         |
| 3.3.2 Labels or Instructions                    | B                                             | Persistent labels and necessary format, units, constraints, accepted answer behavior, hint cost, and required/optional status precede input. Placeholders are examples only.                                                                    | Review forms with placeholders hidden and attempt completion without guessing formats.                                                                                                                                      |
| 3.3.3 Error Suggestion                          | B                                             | When a correction is known and safe, the message provides it. User-entered valid data persists after an error.                                                                                                                                  | Trigger format, range, duplicate, storage, network, and server errors and follow each recovery action.                                                                                                                      |
| 3.3.4 Error Prevention (Legal, Financial, Data) | B where data deletion or submission qualifies | Clear/delete and consequential submissions are reversible, reviewed, or confirmed after presenting the affected data and consequence.                                                                                                           | Attempt Clear pilot data, delete challenge/course, publication, and account/data deletion; verify review/confirmation and correction path.                                                                                  |
| 3.3.7 Redundant Entry                           | B                                             | Information entered earlier in the same process is auto-populated or available to select unless re-entry is essential, security-related, or the value is no longer valid. Browser autocomplete alone is not the implementation.                 | Complete multi-step authoring, entry, registration, publication, and verification; no unnecessary recall/retyping is required. See [Understanding 3.3.7](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html). |
| 3.3.8 Accessible Authentication (Minimum)       | F                                             | Registration, sign-in, verification, recovery, reauthentication, and MFA-ready flows permit password managers, paste, and autofill. No cognitive-function test is required unless an accessible alternative is provided.                        | Complete all authentication routes with password manager, paste, keyboard, and screen reader; no puzzle/memorization barrier occurs.                                                                                        |

### 3.4 Robust

| ID                      | Stage | Implementation requirement                                                                                                                                                                                                 | Acceptance test                                                                                                                                                        |
| ----------------------- | ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 4.1.2 Name, Role, Value | B     | Every control exposes an accurate name, role, value/state, and change. Prefer native HTML; custom widget semantics and keyboard model must match.                                                                          | Inspect accessibility tree and operate with NVDA and VoiceOver.                                                                                                        |
| 4.1.3 Status Messages   | B     | Non-focus-taking updates expose status programmatically. Use a controlled polite region for save/progress/connectivity success and assertive alerts only for blocking errors. Do not announce the same message repeatedly. | Trigger save, clear, reorder, score, hint, validation, connection, processing, publication, and report states without moving focus; expected announcements occur once. |

## 4. Cross-cutting interaction requirements

### 4.1 Keyboard and focus contract

- **B:** Use natural DOM order and `tabindex="0"` only where a native focusable
  element cannot be used. Positive `tabindex` is prohibited.
- **B:** Links navigate; buttons perform actions. Cards are not nested
  interactive surfaces.
- **B:** Dialogs have an accessible name/description, initial focus at the
  heading or first necessary field, inert background, Escape dismissal where
  safe, and trigger focus restoration.
- **B:** Disclosure widgets preserve the trigger, announce expanded state, and
  do not move focus unless the user activated a navigation action.
- **B:** On route/view transition, focus moves to the new `h1`; on answer
  submission, to feedback; on invalid submit, to a linked error summary; on
  deletion/clear, to the nearest logical surviving heading/action.
- **B:** Sticky content is removed, reduced, or made dismissible at narrow
  widths and high zoom so focused content remains visible.

### 4.2 Screen-reader and live-region contract

- **B:** Each view has one `main`, one visible `h1`, and uniquely named
  navigation/region landmarks.
- **B:** Native headings, lists, tables, fieldsets, labels, buttons, links,
  progress, and dialogs are used before ARIA.
- **B:** `aria-live` containers exist at initial render; dynamic code changes
  their text. Whole page regions are not live.
- **B:** Loading status identifies what is loading. Skeletons are ignored.
- **B:** Game feedback announces recorded/not recorded, correctness only when
  configured, point change, remaining attempts, and the next available action.
- **B:** Reorder status announces item name and new position, for example,
  "Late-work challenge moved to position 2 of 5."
- **P:** Saving/clearing local data announces its confirmed outcome. "Saved"
  is never announced before browser storage succeeds.
- **F:** Server operations distinguish queued/processing/saved/failed; client
  prediction is never announced as authoritative.

### 4.3 Error and recovery pattern

Every error states:

1. what happened;
2. which item is affected;
3. what data/progress remains safe;
4. the next recovery action.

Errors persist until resolved or dismissed intentionally. Toasts never contain
the only error or recovery action. On validation failure, valid values remain.
Technical identifiers may accompany plain language but never replace it.

Example pilot copy:

> We could not save this change in this browser. Your current edit is still on
> this page. Keep this tab open and try again, or copy the text before leaving.

Example future-app copy:

> We could not submit your answer. It has not been scored. Your choice is still
> on this device. Check your connection, then try again.

### 4.4 Motion, timing, sound, and color

- **B:** Respect `prefers-reduced-motion: reduce`; also provide an in-app
  reduced-motion choice where theme motion is offered. Either setting disables
  confetti, parallax, animated count-ups, auto-scrolling, and non-essential
  spatial transitions.
- **B:** Reduced motion preserves status, reward, sequence, and understanding.
- **B:** Sound is off by default, user-initiated, independently mutable, and
  never the sole carrier of a clue, error, success, time, or reward.
- **B:** Speed may be displayed only when configured and never gates full
  academic credit or completion. No countdown pressure appears in the pilot.
- **B:** Color is decorative/reinforcing; status includes visible text and
  programmatic state.

## 5. Two-stage feature requirements

### 5.1 GitHub Pages pilot

#### Local-data and clear-data warnings

- Before the first saved customization or attempt, present a concise notice:
  data stays in this browser profile, can be seen by another person using that
  profile, is not private server storage, does not sync across devices, and may
  disappear when browser data is cleared.
- The notice is visible text, screen-reader accessible, and not hidden solely in
  terms/privacy links. A user can revisit it from consistently placed Help.
- **Clear pilot data** is keyboard reachable from faculty evaluator and
  student-preview modes. It opens a named confirmation that lists categories to
  be removed: customization, preview snapshot, handle, attempt, and result.
- Confirmation uses explicit **Clear all pilot data** and **Keep my data**
  actions. Closing/canceling is non-destructive.
- After confirmed clearing, all application-controlled storage keys are removed,
  the outcome is announced, focus lands on the reset/start heading, and no stale
  summary or attempt remains.
- Storage quota, denied access, schema/migration failure, corrupt data, and
  unavailable storage states have accessible explanations and a path to reset or
  continue without promised persistence.
- Any optional syllabus paste, if approved, repeats the shared-device and
  confidential-information warning before storage. It never claims secrecy.

#### Faculty authoring

- Fictional sample selection, course/game customization, source review,
  challenge add/edit/delete/activate, accepted-answer variants, hints,
  attempts, feedback, points, source citations, and reorder work with keyboard
  and screen reader.
- Each challenge editor has a descriptive heading and grouped fields. Required
  source, response, scoring, and feedback constraints are stated before preview.
- Reordering provides Move up/down and position selection. Buttons update their
  labels/states at list boundaries and announce the new position.
- Preview readiness returns a focusable linked error summary. The error links
  open the relevant editor and focus the invalid field.
- Creating a frozen local preview snapshot truthfully identifies it as
  browser-local and non-authoritative. The student preview does not change when
  the faculty draft changes.
- Theme choices expose human-readable names, not swatches alone. Only
  contrast-verified preset/token combinations can enter the preview snapshot.

#### Student-preview gameplay

- Privacy/local-state notice and generated/manual non-identifying handle paths
  precede attempt creation.
- Tutorial explains the goal, source use, hint consequence, progress, same-
  browser resume, and absence of authoritative verification.
- Mission locks, availability, optional status, completion, and points use
  visible words and programmatic state, not color/icon alone.
- Multiple choice/response uses fieldset/legend and native controls. Short/flag
  answers have format instructions. Policy scenarios identify the syllabus
  source after feedback according to configuration.
- Hints state their cost before activation and do not submit an answer.
- Answer submission focuses a feedback heading; retry state identifies attempts
  remaining and preserves/clears the prior answer intentionally.
- Same-browser resume restores the exact frozen preview version and last
  confirmed local state, then announces restoration. It does not claim
  cross-device or server recovery.
- Results separate game points, percentage, accuracy, and completion and display
  **Pilot result — not server verified** adjacent to the result heading.

#### Printable demonstration result

- Print and print-to-PDF preserve a logical heading order, course/activity,
  fictional/pilot context, handle if used, separate result measures, completion
  time only when enabled, source-summary labels, and the prominent text
  **Pilot result — not server verified**.
- The print result excludes interactive-only controls, background-dependent
  text, animations, secrets, answer keys, irrelevant navigation, and URLs that
  obscure content.
- Print output remains readable in monochrome, uses text/status beyond color,
  does not clip or overlap at common Letter and A4 sizes, and does not split a
  result label from its value where avoidable.
- The browser print action has a descriptive accessible name. If print is
  unavailable/canceled, the result page remains intact and provides plain-text
  instructions to retry.
- The pilot must not label this output verified, official, secure, authoritative,
  or suitable as proof for LMS credit.

### 5.2 Future authenticated application

- Registration/sign-in/recovery uses correctly labeled fields, relevant
  `autocomplete` values, password-manager/paste support, accessible status, and
  no cognitive test. Pending, verified-email, manual-review, rejected,
  suspended, and expired states have explicit next actions.
- Session-expiry warnings are announced before loss of work; reauthentication
  restores the same process and does not require redundant entry except for
  security-critical credentials.
- Upload controls expose type/size limits, selected files, per-file progress,
  partial success, extraction status, warnings, rejection, cancellation, and
  retry to screen readers. Drag/drop is optional; a standard file picker is
  always present.
- Syllabus sections and extracted tables have accessible HTML alternatives when
  source documents are not accessible.
- Publish/version review is keyboard accessible, identifies all blockers, and
  permits correction before creating an immutable version.
- Student access-code, paused/closed, handle, gameplay, connection recovery,
  result, report download, and resume paths meet all requirements above.
- Server-authoritative scoring status is announced only after server
  confirmation. Network retry cannot consume an attempt or duplicate scoring.
- PDF reports are tagged, have declared language and title, logical reading and
  heading order, selectable text, meaningful alternatives, labeled tables, and
  keyboard-accessible links. PDF/UA compatibility should be evaluated in
  addition to WCAG, without making an unsupported conformance claim.
- Verification results identify valid, invalid, unknown, expired/revoked,
  rate-limited, and unavailable states without color alone and without exposing
  private answer data.
- Every analytics chart has an adjacent equivalent data table with caption,
  headers, scope/filter summary, and the same values. Filtering announces
  result counts.
- Instructor-created themes and assets cannot publish if any required
  foreground/background, boundary, focus, chart, or state combination fails
  contrast or loses alternative text.

## 6. Responsive, zoom, and platform test procedures

### 6.1 Native 320 CSS px mobile test

This test evaluates the real mobile layout. It does **not** replace WCAG reflow.

1. Set viewport to 320×568 CSS px at 100% browser zoom.
2. Run every delivered faculty and student process in portrait, then rotate to
   landscape mid-edit and mid-attempt.
3. Verify no horizontal page scroll, clipped label, overlapping text, hidden
   feedback, obscured focus, inaccessible sticky action, or off-screen dialog.
4. Verify touch targets, virtual-keyboard behavior, error summaries, and print
   entry.
5. Repeat representative paths at 375×667 and 768×1024 CSS px.

Allowed two-dimensional exceptions must be intrinsically two-dimensional, have
a named keyboard-scrollable region, and provide an equivalent stacked/table/
export alternative. Authoring forms, mission maps, challenges, and results are
not exceptions.

### 6.2 Separate 400% WCAG reflow test

This test evaluates [SC 1.4.10
Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow) and must be recorded
separately.

1. Start with a 1280 CSS px-wide desktop viewport at 100%.
2. Increase browser zoom to 400%, producing an effective 320 CSS px width.
3. Do not also resize the viewport to 320 px; that would create a different,
   overly narrow test and would not be the defined procedure.
4. Complete representative authoring, tutorial, challenge, feedback, result,
   help, local-clear, validation, and error states.
5. Verify ordinary content requires scrolling in only one dimension, all content
   and function remain available, focus is not obscured, and sticky content does
   not consume the view.

### 6.3 Text resize, spacing, and platform coverage

- Test text-only resize to 200% where supported.
- Apply the WCAG text-spacing values from §3.1.
- Test system forced colors/high contrast and light/dark preferences.
- Test current supported Chrome, Firefox, Safari, and Edge; include iOS Safari
  and Android Chrome for student gameplay.
- Test `prefers-reduced-motion`, screen rotation, browser Back/Forward, refresh,
  storage denial, and print/print-to-PDF.

## 7. UDL acceptance requirements

CAST organizes UDL around engagement, representation, and action and expression.
The following are product design applications, not claims that CAST mandates a
particular interface.

### 7.1 Engagement

- **B:** State the learning goal and relevance: find, interpret, and apply
  course information. Narrative and points never obscure that goal.
- **B:** Offer choice where it does not change the learning target: generated or
  manual handle, available mission order, hint use, reduced motion, and private
  progress.
- **B:** Use non-shaming feedback. No public failing label, loss streak, forced
  leaderboard, surveillance cue, or speed barrier is permitted.
- **B:** Show progress, prerequisites, required/optional status, hint/attempt
  consequences, and a clear next action.
- **B:** Permit pause/resume without academic penalty. Pilot copy limits the
  promise to the same browser; the future app states its actual resume scope.

### 7.2 Representation

- **B:** Pair icons/art with labels and structured text. Theme narrative, sound,
  animation, or visual layout is never the sole representation.
- **B:** Define game terms on first use and prefer plain-language **hunt**,
  **mission**, and **challenge** over unexplained jargon.
- **B:** Each challenge exposes its syllabus source label and configured excerpt
  or source-finding support without revealing hidden answer data prematurely.
- **B:** Separate game points, percentage, accuracy, completion, and rank with
  plain-language definitions.
- **B:** Use meaningful headings, examples, format instructions, and feedback
  explanations; avoid irrelevant reading load.

### 7.3 Action and expression

- **B:** Equivalent keyboard, touch, pointer, screen-reader, and non-drag paths
  preserve scoring and learning intent.
- **B:** Multiple response, short answer, flag/code, and policy-scenario controls
  communicate response format and permit review before final submission.
- **B:** Learners can revisit available missions and review progress when the
  configured prerequisite model permits.
- **B:** Faculty can create, reorder, validate, preview, and correct content
  without relying on a single interaction method.
- **B:** Results/print/report provide an understandable record in addition to
  transient on-screen celebration.

### 7.4 UDL release evidence

- Each delivered student screen is mapped to at least one engagement,
  representation, and action/expression support in the test plan.
- Representative disabled users and users with varied device/language/course
  experience perform the full process; observed barriers are remediated or
  block release.
- Alternatives preserve the same learning objective and scoring. UDL choice
  must not accidentally create an easier/harder assessed construct.
- UDL alignment is reviewed with the instructional and game-design documents;
  disagreement is escalated rather than silently resolved.

## 8. Automated and manual verification matrix

| Test method                              | Pilot minimum                                                                                               | Future-app addition                                                       | Pass condition                                                          |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Static HTML/component accessibility lint | Every component/route in CI                                                                                 | Auth, upload, analytics, report, verification components                  | Zero unresolved errors; warnings reviewed and documented                |
| Automated browser scan                   | Every route plus loading, empty, validation, error, success, resumed, and print-preview states              | Paused/closed, session, processing, server/network, analytics states      | Zero critical/serious violations; every result manually triaged         |
| Unit tests                               | Accessible names/state helpers, focus utilities, reduced-motion logic, contrast tokens, local clear/storage | Session warnings, upload status, report/PDF semantics, chart/table parity | All pass                                                                |
| End-to-end keyboard                      | Complete faculty evaluator and student preview at desktop and 320 px                                        | Registration through publish; access through report; verification         | No pointer required, trap, lost focus, obscured focus, or dead end      |
| Screen reader: NVDA + Firefox or Chrome  | Authoring/reorder; handle/tutorial; one of each challenge type; feedback/result/clear                       | Auth, upload, publish, recovery, report, verification, analytics          | Correct name/role/value/order; status announced once; process completes |
| Screen reader: VoiceOver + Safari        | Same critical pilot path on macOS and student path on iOS                                                   | Same critical future student path and report download                     | Same pass condition                                                     |
| Responsive/mobile                        | §6.1 sizes and rotation                                                                                     | Network recovery and server states                                        | No lost content/function or unintended two-dimensional page scroll      |
| Reflow/zoom                              | Separate §6.2 400% procedure; 200% text resize                                                              | Same on authenticated/server-backed states                                | WCAG reflow and resize requirements pass                                |
| Contrast/visual                          | Every preset, semantic state, light/dark, forced colors, print monochrome                                   | Every allowed custom theme and asset overlay                              | Ratios meet §3.1; status/focus remains perceivable                      |
| Touch/pointer                            | Target measurement, pointer cancellation, no required gesture/drag                                          | Upload, QR/access, charts, tables                                         | All targets meet rule/exception; single-pointer path completes          |
| Motion/audio                             | Reduced motion, sound off, no flash/timing pressure                                                         | All optional theme motion/sound and session timing                        | No information or credit lost                                           |
| Forms/errors                             | Every invalid value, error summary, recovery, retained valid data                                           | Authentication, uploads, publish, deletion, verification                  | Requirements 3.3.1–3.3.8 pass as applicable                             |
| Local data/privacy                       | Storage denied/quota/corrupt/version/clear/shared-device warning                                            | Local transient versus server-confirmed state                             | Truthful state, complete accessible clear/recovery                      |
| Print/document                           | Letter/A4, monochrome, print cancel/failure                                                                 | Tagged PDF/report and assistive-technology inspection                     | Complete, readable, correctly labeled output                            |
| Usability with disabled participants     | Complete faculty and student pilot processes                                                                | Complete representative production processes                              | No unresolved task-blocking barrier; findings recorded and remediated   |

Automated scans must run against rendered, interactive states; scanning only the
initial route is insufficient. Manual testing uses production-like content,
including long titles, long errors, multiline excerpts, maximum supported
choices, and every theme.

## 9. Release gate

### 9.1 Pilot

Release is blocked unless:

- all P and B requirements applicable to the delivered pilot pass;
- the faculty evaluator and student-preview processes complete with keyboard
  and the required screen readers;
- native 320 px and separate 400% reflow test records both pass;
- every theme and state passes text/non-text contrast and visible focus;
- reordering and gameplay complete without drag, sound, color, motion, hover,
  precise gestures, or rapid response;
- local-storage warnings, denied/corrupt storage recovery, and Clear pilot data
  work visually and programmatically;
- the printable result passes print/monochrome checks and prominently states
  **Pilot result — not server verified**;
- no serious/critical automated finding, task-blocking manual barrier, or
  critical/high independent accessibility finding remains;
- accessibility tests run in CI, artifacts/results are retained, and no test is
  silently skipped;
- no inactive or mock control appears.

### 9.2 Future authenticated application

Release is blocked unless:

- all applicable B and F requirements pass across complete instructor and
  student processes;
- authentication, session recovery, upload, publish, gameplay, report,
  verification, analytics, deletion/export, and error paths pass keyboard and
  assistive-technology testing;
- custom themes cannot publish inaccessible token/asset combinations;
- server confirmation, network recovery, and duplicate prevention are announced
  accurately without losing work;
- generated reports pass document accessibility inspection;
- the same severity gate as the pilot is met.

Any exception requires product-owner approval, a criterion-specific documented
assessment, user impact, workaround, remediation owner/date, and legal/
institutional review. An exception cannot be used for a task-blocking barrier in
a required process.

## 10. Required evidence per release

The accessibility review record must include:

- build/commit identifier and deployed URL;
- browser, operating system, viewport, zoom, screen reader, and versions;
- routes, states, themes, and complete processes tested;
- automated reports and manual test scripts/results;
- native 320 px and separate 400% reflow screenshots/results;
- keyboard focus-order and obscuration results;
- screen-reader announcement notes;
- contrast token/custom-theme results;
- reduced-motion, forced-colors, touch-target, text-spacing, orientation, and
  print/document results;
- UDL mapping and participant-usability findings;
- defects with severity, owner, disposition, and retest evidence;
- reviewer and approval date.

## 11. Authoritative references

- W3C, [Web Content Accessibility Guidelines (WCAG)
  2.2](https://www.w3.org/TR/WCAG22/).
- W3C WAI, [Understanding WCAG
  2.2](https://www.w3.org/WAI/WCAG22/Understanding/).
- CAST, [Universal Design for Learning Guidelines version
  3.0](https://udlguidelines.cast.org/), 2024.
- WAI-ARIA Authoring Practices Group, [ARIA Authoring Practices
  Guide](https://www.w3.org/WAI/ARIA/apg/).
