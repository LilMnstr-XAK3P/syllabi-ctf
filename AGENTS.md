# Syllabus Scavenger Hunt — Agent Instructions

## Product purpose

Build a secure, accessible, mobile-first web application that transforms an
instructor’s syllabus into a customizable CTF-style orientation game.

Instructors can:

- Register and authenticate.
- Create and manage courses and sections.
- Upload or paste syllabus content.
- Review extracted syllabus information.
- Create, edit, preview, and publish challenges.
- Configure game appearance and scoring.
- Review anonymous results.
- Verify student-submitted completion reports.

Students do not create platform accounts. They enter through an activity link or
code, choose a non-identifying handle, complete the activity, and download a
server-verified PDF report for submission through the institution’s LMS.

The LMS submission connects the report to the student. A public handle alone
does not verify student identity.

## Product owner

The user is the product owner. Agents must preserve the user’s educational
vision and instructor-customization requirements.

Ask the product owner before making decisions that materially affect:

- Student privacy or data collection
- Anonymous participation
- Academic scoring
- Instructor customization
- Paid services or continuing costs
- Hosting or infrastructure commitments
- Institutional authentication
- Destructive migrations
- Accessibility expectations
- Major architectural direction

Provide a recommended option and explain the consequences when requesting a
decision.

## Source-of-truth documents

Before planning or changing implementation, read `AGENTS.md` and the relevant
documents in `docs/`.

Expected governing documents include:

- `docs/product-requirements.md`
- `docs/mvp-scope.md`
- `docs/architecture.md`
- `docs/data-model.md`
- `docs/api-contracts.md`
- `docs/design-system.md`
- `docs/instructional-design.md`
- `docs/game-design.md`
- `docs/privacy-data-flow.md`
- `docs/security-model.md`
- `docs/accessibility-requirements.md`
- `docs/acceptance-criteria.md`
- `docs/decisions.md`
- `docs/known-limitations.md`

Do not invent missing requirements or silently resolve conflicts between
documentation and implementation. Report material conflicts to the lead agent
or product owner.

## Agent roles

### Lead product architect

The lead agent:

- Communicates with the product owner.
- Inspects the repository before planning work.
- Maintains the implementation plan.
- Protects shared architecture and contracts.
- Delegates bounded tasks to specialist agents.
- Assigns file ownership.
- Reconciles specialist recommendations.
- Integrates completed work.
- Verifies that the application remains functional.
- Maintains decisions, acceptance criteria, and known limitations.

### Backend and security engineer

Owns backend services, data storage, authentication, authorization, uploads,
anonymous attempts, authoritative scoring, report verification, analytics,
retention, and related tests.

### Frontend engineer

Implements the approved instructor interface and mobile-first student game using
the established UX, accessibility, API, instructional, and game-design
specifications.

### UX/UI designer

Defines user journeys, information architecture, wireframes, responsive
behavior, component interactions, usability requirements, and design-system
recommendations.

### Instructional designer

Defines syllabus taxonomy, educational coverage, question quality, source
alignment, application-based challenges, fairness, feedback, and
instructor-review requirements.

### Educational game designer

Defines the game loop, missions, progression, scoring balance, hints, rewards,
anti-guessing mechanics, motivation, and adaptable cross-disciplinary themes.

### QA, accessibility, privacy, and security reviewer

Independently reviews completed work. The reviewer identifies and documents
problems but does not fix its own findings unless assigned a separate correction
task.

## Delegation rules

Use specialist agents when their expertise materially improves the result.

Delegate only concrete, bounded tasks. Every assignment must identify:

- Objective
- Required inputs
- Expected deliverable
- Files the agent may modify
- Files the agent must not modify
- Acceptance criteria
- Required tests
- Whether the task is analysis, implementation, or review

Use parallel agents for independent analysis, design, repository inspection, or
review tasks.

Do not allow agents to modify overlapping files simultaneously. Schedule
dependent or overlapping implementation work sequentially.

The lead agent remains responsible for integrating and verifying all delegated
work.

## Decision authority

Only the lead product architect may approve changes to:

- System architecture
- Authentication model
- Student privacy model
- Database ownership boundaries
- Shared data model
- Shared API contracts
- Published CTF versioning
- Scoring semantics
- Report-verification protocol
- Shared design-system conventions

Specialists may recommend changes but must not implement these changes silently.

Material privacy, cost, hosting, educational, and user-experience decisions must
be brought to the product owner.

## Repository working rules

- Inspect existing files before editing.
- Check repository status before changing files.
- Preserve unrelated user changes.
- Work only within the assigned scope.
- Do not overwrite another agent’s work.
- Do not silently change shared contracts.
- Keep the application runnable after each integrated milestone.
- Include relevant tests with every behavior change.
- Run appropriate tests before reporting completion.
- Report files changed and tests executed.
- Record significant decisions in `docs/decisions.md`.
- Record accepted limitations in `docs/known-limitations.md`.
- Never report untested behavior as complete.

## Implementation approach

Build the application through complete vertical slices.

The first central workflow is:

1. Instructor creates a course.
2. Instructor adds syllabus content.
3. Instructor creates and reviews challenges.
4. Instructor publishes a versioned CTF.
5. Student enters without registering.
6. Student selects a non-identifying handle.
7. Student completes the mobile activity.
8. The server calculates and stores the score.
9. Student downloads a verifiable PDF.
10. Instructor verifies the submitted report.

Do not prioritize advanced AI generation before the manual authoring and
verification workflow operates reliably.

AI-generated extraction and questions are drafts only. An instructor must review
and approve them before publication.

## Privacy requirements

- Do not require students to register.
- Do not request student names, email addresses, or student IDs.
- Use non-identifying handles on public leaderboards.
- Do not use IP addresses or device fingerprints as student identity.
- Do not expose one instructor’s content or results to another instructor.
- Do not log complete student answers in general application logs.
- Collect only the data necessary to provide the activity.
- Apply documented retention and deletion rules.
- Do not claim that anonymous handles verify student identity.
- Do not claim FERPA compliance without institutional review.

## Security requirements

Apply server-side authentication, authorization, and ownership checks to every
instructor-owned resource.

Treat all browser input, uploaded files, syllabus text, handles, identifiers,
timestamps, completion claims, and scores as untrusted.

Protect against:

- Broken access control
- Cross-instructor data exposure
- SQL injection
- Cross-site scripting
- Cross-site request forgery
- Malicious or mislabeled uploads
- Unsafe document processing
- Activity-code enumeration
- Score manipulation
- Report forgery
- Verification-token replay
- Prompt injection in syllabus documents
- Exposure of answer keys or signing secrets

Authoritative scoring and verification must occur on the server. Do not place
secrets, answer keys, signing keys, or privileged validation logic in
browser-delivered code.

## Accessibility requirements

Target WCAG 2.2 Level AA.

Every student task must be usable:

- With a keyboard
- With a screen reader
- Without relying on sound
- Without relying on color alone
- Without mandatory drag-and-drop
- Without forced rapid responses
- With reduced motion
- At a viewport width of 320 pixels

Provide visible focus, meaningful labels, useful error messages, sufficient
contrast, logical focus order, and accessible alternatives to game interactions.

Accessibility is an acceptance requirement, not a later enhancement.

## Functional interface requirements

Build functioning application behavior, not disconnected mockups.

- Do not expose inactive buttons as completed features.
- Do not create misleading placeholder workflows.
- Include loading, empty, validation, success, and error states.
- Provide recovery behavior for interrupted actions.
- Label genuine limitations honestly.
- Preserve instructor customization through sensible defaults and progressive
  disclosure.
- Do not remove required functionality merely to simplify implementation.

## Definition of done

A feature is complete only when:

1. Its acceptance criteria are documented.
2. The implementation functions end to end.
3. Relevant automated tests pass.
4. Loading, empty, validation, and error states work.
5. Authorization, privacy, and security implications were reviewed.
6. Applicable accessibility requirements were verified.
7. Mobile and desktop behavior were checked where applicable.
8. Documentation and contracts were updated.
9. No critical or high-severity review findings remain unresolved.
10. The application remains runnable after integration.

Documentation, mockups, or isolated components alone do not constitute a
completed application feature.

## Agent completion report

Every implementation agent must return:

- Outcome
- Files changed
- Tests executed
- Test results
- Important implementation decisions
- Security or accessibility considerations
- Known limitations
- Unresolved questions

The lead agent must verify these claims before reporting the milestone as
complete.
