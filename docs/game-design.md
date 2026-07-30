# Syllabus Scavenger Hunt — Game Design

Status: Proposed product specification
Audience: Product owner, instructional design, UX/UI, frontend, backend/security,
and QA
Normative terms: **must**, **should**, and **may** indicate requirement strength.

## 1. Design intent

The student experience is a syllabus-grounded orientation mission, not a
conventional quiz with decorative points. Players explore themed zones, locate
evidence in their actual syllabus, apply course policies to realistic scenarios,
recover from mistakes, and assemble a final “orientation credential.” Every
factual challenge must cite a published syllabus excerpt or instructor-entered
source.

The design has five goals:

1. Students can find, interpret, and apply the course information they will need.
2. Game feedback encourages exploration without turning mistakes into public
   embarrassment.
3. Full academic credit never depends on speed, sound, fine motor control,
   public ranking, or completing optional content.
4. Instructors can change narrative, sequence, scoring, attempts, feedback, and
   visibility while safe defaults remain immediately usable.
5. Mechanics are deterministic and server-authoritative.

### 1.1 Evidence and design inference

- Retrieval practice can improve later retention compared with repeated study
  alone ([Roediger & Karpicke, 2006](https://doi.org/10.1111/j.1467-9280.2006.01693.x)).
  Corrective feedback also reduces the persistence of errors after
  multiple-choice testing
  ([Butler & Roediger, 2008](https://doi.org/10.3758/MC.36.3.604)).
  **Design inference:** ask students to retrieve and apply information, then
  return them to the cited source with useful feedback.
- A meta-analysis found small positive average effects of gamification on
  cognitive, motivational, and behavioral outcomes, with heterogeneous results
  and less-stable motivational and behavioral effects
  ([Sailer & Homner, 2020](https://doi.org/10.1007/s10648-019-09498-w)).
  **Design inference:** use a coherent loop, fiction, progress, and meaningful
  choices; do not claim that points or badges alone cause learning.
- Self-determination theory distinguishes controlled rewards from more
  autonomous motivation and describes autonomy, competence, and relatedness as
  relevant motivational needs
  ([Ryan & Deci, 2000](https://doi.org/10.1006/ceps.1999.1020)).
  **Design inference:** provide theme and route choices, specific competence
  feedback, and optional privacy-preserving social comparison rather than
  coercive streaks or public penalties.

These studies support the broad principles above; they do not prove that this
particular implementation will improve learning. Product evaluation should
measure completion, source use, delayed recall where feasible, usability, and
student experience.

## 2. Core loop

The repeatable loop is **Brief → Search → Submit → Decode → Advance**:

1. **Brief:** Read a short mission objective and the relevant source locator.
2. **Search:** Inspect the syllabus or an accessible in-game excerpt. Students
   may use browser find, document navigation, or an instructor-provided
   accessible copy.
3. **Submit:** Solve a fact, navigation, interpretation, or application
   challenge.
4. **Decode:** Receive correctness feedback, an explanation, and the cited
   syllabus evidence according to the configured feedback policy.
5. **Advance:** Earn game points/progress, unlock another mission, or use a hint
   and try again.

Required content establishes academic completion. Optional and bonus content
adds exploration but does not reduce the percentage score of a student who
declines it.

## 3. Mission world and structure

### 3.1 Default zones

The recommended default is six short zones. Instructors may rename, reorder,
merge, split, disable, or add zones.

| Zone            | Default mission                      | High-value content                                                                   |
| --------------- | ------------------------------------ | ------------------------------------------------------------------------------------ |
| Launch Pad      | Establish the course coordinates     | identity, modality, meeting details, prerequisites                                   |
| Signal Center   | Open reliable communication channels | instructor contact, response time, office hours, netiquette                          |
| Resource Vault  | Equip for the course                 | materials, technology, support resources, accessibility services                     |
| Progress Grid   | Decode how success is measured       | outcomes, grading, assessments, passing requirements                                 |
| Timeline        | Navigate the expedition              | schedule, deadlines, milestones, change disclaimers                                  |
| Policy Firewall | Respond to realistic incidents       | attendance, late work, missed exams, integrity, AI use, safety, institutional policy |

Class rules and institutional support/policies must receive high-priority
coverage when they exist in the source. An asynchronous course must not receive
meeting-day/time challenges unless its source identifies synchronous
requirements.

### 3.2 Mission graph

A CTF version contains zones; zones contain challenges or pools. Each challenge
is `required`, `optional`, or `bonus`, and can have zero or more prerequisites.
The published version freezes:

- source excerpt and locator;
- prompt, response mechanic, accepted answer rules, hints, and explanation;
- point and penalty settings;
- pool membership and draw rules;
- prerequisite graph;
- theme and feedback policy.

Publishing must reject cycles, unreachable required challenges, empty required
pools, source-less factual challenges, and a final mission whose required steps
cannot be reached.

Recommended default: Launch Pad is first; after it, two or more zones can be
explored in any order; the final mission unlocks when all required challenges
outside the final mission are resolved correctly.

```mermaid
flowchart TD
    E["Entry and privacy notice"] --> H["Choose non-identifying handle"]
    H --> T["Interactive tutorial"]
    T --> L["Launch Pad"]
    L --> A["Open mission map"]
    A --> Z1["Available zone A"]
    A --> Z2["Available zone B"]
    A --> ZN["Other available zones"]
    Z1 --> G{"All required challenges correct?"}
    Z2 --> G
    ZN --> G
    G -- "No" --> A
    G -- "Yes" --> F["Multi-step final mission"]
    F --> R["Results and verifiable report"]
```

### 3.3 Themes

Theme changes presentation and nouns, never task semantics, focus order, status
meaning, or scoring. Presets:

- Cybersecurity CTF: zones, signals, keys, firewall;
- Technology Lab: stations, diagnostics, toolkit;
- Academic Explorer: regions, field notes, compass;
- Mystery Investigation: case files, evidence, conclusions;
- Minimal Professional: modules, tasks, completion;
- Instructor-created: safe colors, approved assets, labels, and narrative.

Every themed term must have a plain-language companion at first use (for
example, “Decrypt the signal — answer the challenge”). Optional motion and
sound default off, respect user preferences, and never convey unique
information.

## 4. Onboarding

The tutorial must take about one practice interaction, be skippable, and remain
replayable. It must:

1. explain that the syllabus is the tool, not prohibited outside help;
2. show how to open an excerpt/source location;
3. demonstrate submitting, feedback, and a no-cost practice hint;
4. distinguish game points, percentage, accuracy, completion, and rank;
5. explain saving/resume and any attempt limit;
6. state that the handle is public/display-only and does not prove identity;
7. expose accessibility controls: text size guidance, reduced motion, sound
   off/on, and non-drag interaction.

The practice item does not affect score, accuracy, attempt limits, or ranking.

## 5. Challenge mechanic map

All mechanics must be keyboard and screen-reader operable. Prompts and feedback
must include a source locator. “Reveal evidence” opens an accessible excerpt
and does not count as a hint unless the instructor explicitly labels and prices
it as one.

| Challenge type             | Best use                                                  | Interaction and validation                                                              |
| -------------------------- | --------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Flag/code                  | Locate an instructor-placed code or exact labeled value   | text entry; normalize only by published rules                                           |
| Short answer               | Retrieve a brief fact or phrase                           | text entry with explicit accepted variants; ambiguous answers require instructor review |
| Multiple choice            | Select one policy/fact interpretation                     | radio group; shuffle options using server-frozen per-attempt order                      |
| Multiple response          | Identify all applicable conditions                        | checkbox group; submit as one response; no partial credit by default                    |
| True/false                 | Evaluate one carefully scoped claim                       | radio group; avoid trick negation                                                       |
| Matching                   | Connect resources, categories, or actions                 | paired selects or listboxes; drag may be an enhancement only                            |
| Ordering                   | Sequence communication/escalation steps or milestones     | numbered selects/move-up/move-down controls; drag optional                              |
| Date/deadline              | Locate a dated event and recognize timezone/context       | date or text input appropriate to source; never fabricate missing year/timezone         |
| Schedule interpretation    | Infer what occurs in a stated week                        | table/excerpt plus answer; provide accessible table semantics                           |
| Policy scenario            | Apply a course rule to a plausible case                   | decision plus explanation feedback; preferred high-priority mechanic                    |
| Where would you find this? | Practice syllabus navigation                              | choose section/heading and reveal locator                                               |
| Fill in the blank          | Complete a short source-grounded statement                | one or more labeled inputs; avoid long verbatim copying                                 |
| Multi-step final           | Integrate facts from multiple zones                       | ordered child steps, each independently saved and scored                                |
| Custom challenge           | Instructor-defined prompt using an approved response type | must declare validation, source, accessibility alternative, and scoring                 |

Custom challenges cannot introduce arbitrary HTML/JavaScript, client-only
grading, mandatory media, motion-only input, or an unvalidated response type.

## 6. Progression, feedback, and recovery

### 6.1 Progress

- Show `required correct / required assigned` as text and a labeled progress
  element. Optional progress is separate.
- A zone is **available**, **in progress**, **resolved**, or **locked**.
- A required challenge is resolved only by a correct response or an
  instructor-configured accessible alternative; exhausting attempts leaves it
  in **recovery needed**, not falsely complete.
- Completion requires all assigned required challenges and all required final
  steps to be correct. A passing threshold is a separate instructor-defined
  report status and cannot override the truth of completion.

### 6.2 Feedback cadence

Default is immediate outcome feedback after every submission:

- correct: outcome, concise rationale, source excerpt/locator, points;
- incorrect with retries: what kind of mismatch occurred without revealing the
  answer, remaining attempts, source locator, and hint action;
- exhausted: explanation, source evidence, and recovery route;
- delayed mode: acknowledge save without exposing correctness; release
  correctness and explanations after the zone or activity according to the
  frozen policy.

Feedback must move focus to a status heading, be announced through an
appropriate live region without repetition, and leave the student’s prior
response available for review.

### 6.3 Hints

Hints escalate:

1. **Navigator:** points to a syllabus section or search term.
2. **Interpreter:** paraphrases the relevant rule or identifies variables.
3. **Recovery:** shows the cited evidence and asks a simpler check before retry.

Every hint has visible cost before confirmation. Default costs are 5%, 10%, and
15% of challenge base points, converted to integers at publication. The
cumulative penalty cap ensures hints cannot block full percentage credit or
completion. Opening a hint twice never charges twice.

### 6.4 Attempts and recovery

Default: three scored submissions per challenge. After a wrong response:

- the student may inspect source evidence, take a hint, or try again;
- no countdown or forced rapid retry appears;
- after the final wrong submission, a recovery card reveals the relevant
  evidence/explanation and offers one instructor-configurable mastery retry;
- the mastery retry can earn completion and percentage credit but earns the
  challenge’s minimum game points.

If mastery retry is disabled, the activity must clearly disclose this before
starting and direct the student to the instructor’s configured next step.
Disabling recovery for a required challenge is not recommended.

Connectivity failures do not consume a submission. A client generates an
idempotency key for each submit; the server returns the original result for a
duplicate key. The last server-confirmed state is the resume authority.

## 7. Scoring specification

### 7.1 Separate measures

The UI and API must never use a generic `score` without a qualified meaning.

- **Game points:** reward progression and optional mastery; may include
  penalties and bonuses.
- **Percentage score:** source-grounded mastery of the assigned required set;
  default academic measure.
- **First-attempt accuracy:** fraction of attempted challenges correct on their
  first scored submission.
- **Completion status:** state machine result, independent of percentage and
  rank.
- **Leaderboard ranking:** lexicographic ordering of configured criteria.

All configuration and calculated values are frozen against the attempt’s
published `ctf_version_id`.

### 7.2 Publication-time integers

Each challenge has integer base points `P >= 1`. Recommended defaults are:

- foundational: `P = 100`;
- interpretive: `P = 150`;
- applied/multi-source: `P = 200`.

Difficulty labels do not add points beyond `P`; this prevents double counting.
For each ordinary hint, the author stores integer cost `H_i >= 0`. Default
percentage hint costs are converted once at publication as:

`H_i = round_half_up(P × configured_hint_percent_i / 100)`.

The incorrect-submission cost `W` is also an integer; default:

`W = round_half_up(P × 10 / 100)`.

`round_half_up(x)` rounds halves away from zero. Since inputs here are
nonnegative, `round_half_up(x) = floor(x + 0.5)`.

### 7.3 Challenge game points

Let:

- `a` be the one-based index of the first correct scored submission;
- `h` be the set of distinct charged hints opened before correctness;
- `M = ceil(P × 50 / 100)` be minimum recovery points.

For a challenge eventually answered correctly:

`penalty = min(P - M, W × (a - 1) + Σ(H_i for i in h))`

`challenge_points = P - penalty`

For a challenge not answered correctly:

`challenge_points = 0`

A mastery retry after normal attempts is assigned `a = max_attempts + 1`; the
same formula and cap therefore yield at least `M`. A hint is charged at most
once. Submissions rejected as malformed, unauthorized, duplicate-idempotency,
or received during a server failure are not scored and do not increment `a`.

### 7.4 Percentage

Let `R` be the exact required challenge/step set assigned to the attempt,
including its server-selected pool draws. Let `correct_j` be 1 if required item
`j` is eventually correct, otherwise 0:

`percentage = round_half_up(10000 × Σ(P_j × correct_j) / Σ(P_j)) / 100`

The value has two decimal places. Hints, retries, optional items, bonus items,
badges, zone bonuses, and time never change percentage. If `R` is empty,
publication must fail; percentage is never calculated with a zero denominator.

### 7.5 First-attempt accuracy

Let `A` be challenges with at least one accepted scored submission and let
`first_correct_j` be 1 when the first accepted scored submission was correct:

`accuracy = round_half_up(10000 × Σ(first_correct_j) / |A|) / 100`

If `A` is empty, accuracy is `N/A`, not zero. Multi-step final child steps count
as separate challenges. Opening hints does not itself change accuracy.

### 7.6 Bonuses and total

Default zone completion bonus:

`zone_bonus_z = round_half_up(0.10 × Σ(P_j for required j assigned in zone z))`

It is awarded once when all assigned required items in that zone are correct.
Optional and bonus challenges use the same challenge-points formula but are
excluded from percentage. Badges default to zero points. Total:

`game_points = Σ(challenge_points) + Σ(zone_bonus) + Σ(configured_badge_points) + time_bonus`

Default `time_bonus = 0`. If enabled, it must be labeled optional, use
server-measured duration, and be capped at 5% of total assigned required base
points. Academic percentage and completion remain fully attainable without it.

### 7.7 Ranking

Default ranking compares completed attempts only:

1. greater `game_points`;
2. greater exact accuracy fraction (`first-correct count / attempted count`);
3. shorter server-calculated elapsed duration, if enabled as a ranking field;
4. earlier `completed_at`;
5. ascending opaque `attempt_id` as a stable final tie-breaker.

Compare accuracy fractions by integer cross multiplication, not rounded display
values. Duration equals `completed_at - started_at - documented
platform_outage_duration`; it does not subtract inferred inactivity or inspect
student behavior. Instructors may disable every ranking field or the leaderboard
itself. If duration is disabled, skip criterion 3. In-progress, excluded,
invalidated, or superseded attempts are not ranked. Tied attempts receive
competition ranks (`1, 2, 2, 4`) based on all enabled user-visible criteria;
criterion 5 stabilizes storage order but must not break a displayed tie.

### 7.8 Worked examples

**Example A — first try, no hint.** An applied challenge has `P=200`, `W=20`,
`M=100`. Correct on submission 1:

`penalty=min(100, 0)=0`; challenge points `=200`.

**Example B — recovery with hints.** The same challenge is correct on submission
3 after distinct hints costing 10 and 20:

`penalty=min(100, 20×(3-1)+10+20)=70`; challenge points `=130`.

It still contributes all `P=200` mastery weight to percentage. Its first-attempt
accuracy contribution is 0.

**Example C — penalty cap.** A `P=101` challenge has `M=ceil(50.5)=51`, `W=10`.
Many retries and hints would total 90:

`penalty=min(50,90)=50`; challenge points `=51`.

**Example D — complete activity.** Required assigned points are
`100+150+200=450`. A student eventually answers the first two correctly, leaves
the third unresolved, earns challenge points `100+120+0`, completes the first
zone for `25` bonus points, and earns `40` optional points:

- percentage `= round_half_up(10000×250/450)/100 = 55.56%`;
- game points `=100+120+0+25+40=285`;
- completion is `incomplete`;
- if first submissions were correct, wrong, wrong: accuracy `=33.33%`.

**Example E — ranking accuracy.** Attempt X has `900` points and accuracy `2/3`;
attempt Y has `900` points and accuracy `4/6`. Exact fractions tie. If duration
is enabled, shorter duration decides; otherwise completion time decides. Display
rounding cannot change the tie.

### 7.9 Scoring invariants

1. `0 <= challenge_points <= P`.
2. Correctness cannot reduce percentage; penalties cannot change percentage.
3. Retrying after an incorrect response cannot increase challenge points.
4. Opening a new charged hint cannot increase challenge points.
5. Reopening a hint or replaying feedback changes no score.
6. A duplicate submission idempotency key changes no state or score.
7. `0 <= percentage <= 100`; `0 <= accuracy <= 100` when defined.
8. Optional/bonus content cannot reduce percentage or completion.
9. Time cannot prevent 100% percentage or required completion.
10. Recalculation from the frozen event record and version produces identical
    results.

## 8. Badges and rewards

Badges communicate achievement without shaming:

- **Source Scout:** open evidence in three different zones;
- **Policy Pathfinder:** resolve all assigned Policy Firewall challenges;
- **First Signal:** resolve a zone;
- **Course Ready:** complete every required challenge;
- **Independent Investigator:** complete a configured subset without charged
  hints (optional and never a completion requirement);
- instructor-created badge with plain-language criteria.

Badge criteria are visible before pursuit. Badges are awarded server-side,
never revoked by later leaderboard movement, and default to zero game points.
No badge labels a learner as slow, failing, careless, or “last.” Avoid streaks,
loot boxes, variable-ratio rewards, loss aversion countdowns, or notifications
designed to compel return.

## 9. Replay and attempt rules

- Refresh/resume continues the same attempt from server-confirmed state.
- “Replay tutorial” never creates an attempt or changes score.
- A new scored attempt requires an explicit confirmation showing remaining
  attempts and what will happen to reports/ranking.
- Default is unlimited resumes and instructor-configured new-attempt maximum.
- Published attempts remain bound to their original CTF version.
- Default leaderboard policy is the best completed eligible attempt in an
  anonymous `attempt_family_id`. A deliberate replay started from the current
  resume credential stays in that family; entering again without that credential
  can create another family. This limits ordinary duplicate rows but, without
  student accounts, cannot deduplicate a person or claim identity assurance.
- Duplicate handles are allowed by default and receive a non-identifying
  discriminator for display, such as `BlueOtter · 7K`. The discriminator is not
  an identity token.
- If an instructor chooses “latest attempt” or “all attempts,” the choice and
  consequences must be shown before publication.

## 10. Instructor customization defaults

| Setting          | Safe default                                                                 | Permitted customization                                                |
| ---------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Route            | launch zone, then open choice                                                | linear, open, or prerequisite graph                                    |
| Required content | all approved high-priority policy items plus representative course logistics | activate/deactivate and mark required/optional/bonus                   |
| Attempts         | 3 plus mastery retry                                                         | positive limit or unlimited; warn if required recovery is disabled     |
| Feedback         | immediate                                                                    | delayed by zone/activity                                               |
| Hints            | 3-level escalation, visible 5/10/15% costs                                   | text, count, costs, or no-cost                                         |
| Zone bonus       | 10% of required base                                                         | 0–25%                                                                  |
| Speed            | no points; third tie-breaker                                                 | off, tie-breaker, or capped bonus up to 5%                             |
| Leaderboard      | off                                                                          | own-position-only, top performers, or all handles; configurable fields |
| Badges           | criteria-visible, zero points                                                | select, rename, add safe criteria/points                               |
| Sound/motion     | off                                                                          | opt-in enhancements with equivalent visual/text state                  |
| Pool draw        | server-selected and frozen per attempt                                       | pool size and subset; equal required point totals recommended          |
| Report           | percentage, points, completion, verification                                 | approved fields and instructor message                                 |

Authoring must preview the exact effects of settings and warn when pool draws can
produce unequal point opportunities, optional points can dominate ranking,
recovery is absent, delayed feedback reduces correction opportunities, or
leaderboard fields increase social exposure.

## 11. Anti-guessing and abuse resistance

Controls must not depend on surveillance, IP identity, device fingerprinting, or
secret client logic.

- Grade only on the server against the frozen version; never deliver accepted
  answers or signing secrets to the client.
- Use unguessable public activity and attempt identifiers and scoped,
  revocable resume credentials.
- Freeze randomized pool draws and option order per attempt. Use a
  cryptographically secure server-generated seed; do not expose it.
- Validate one active state transition at a time and reject submissions for
  locked, already-resolved, wrong-version, or unauthorized challenges.
- Require idempotency keys and transactional score/event updates.
- Apply activity- and attempt-scoped rate limits. Rate-limit responses should
  preserve entered work and state when retry is safe; they do not count as
  incorrect answers.
- Normalize short answers only through instructor-approved rules. Do not use
  fuzzy matching that can silently accept materially wrong policy answers.
- Avoid high-value true/false pools and answer-pattern leakage. Prefer
  application scenarios and require full-set correctness for multiple response.
- Provide instructors aggregated indicators (for example, extremely short
  server-measured completion) for review, not an accusation or automatic
  identity judgment.
- Do not expose detailed wrong answers, hidden criteria, or other players’
  attempt histories on leaderboards.
- Moderation can hide an inappropriate handle without changing the underlying
  report or score; retain a privacy-safe audit event.

Collaboration outside the tool cannot be prevented without surveillance. The
design instead makes finding and applying the syllabus the shortest legitimate
path and keeps the submitted LMS report plus server verification authoritative.

## 12. State models

### 12.1 Attempt

```mermaid
stateDiagram-v2
    [*] --> Created: activity available + handle accepted
    Created --> Tutorial
    Tutorial --> Active: start or skip
    Active --> Active: save / valid submission / hint
    Active --> Interrupted: network or client closes
    Interrupted --> Active: valid resume credential
    Active --> CompletionReady: all required items correct
    CompletionReady --> Completed: finalization transaction
    Completed --> ReportReady: report generated
    ReportReady --> Completed: report regenerated from same authoritative data
    Created --> Expired: activity policy expires unstarted attempt
    Active --> Closed: instructor closes according to disclosed policy
    Completed --> Invalidated: authorized instructor action with audit reason
```

`Completed` is immutable for score calculation. Report-generation failure keeps
the attempt completed and retries report generation; it must not replay scoring.

### 12.2 Challenge

```mermaid
stateDiagram-v2
    [*] --> Locked
    Locked --> Available: prerequisites satisfied
    Available --> InProgress: open
    InProgress --> InProgress: save draft / open hint
    InProgress --> Incorrect: accepted wrong submission
    Incorrect --> InProgress: attempts remain
    Incorrect --> RecoveryNeeded: normal attempts exhausted
    RecoveryNeeded --> InProgress: mastery retry enabled
    InProgress --> Correct: accepted correct submission
    Correct --> [*]
```

Invalid, duplicate, unauthorized, stale-version, rate-limited, and failed
requests do not transition the challenge.

## 13. UX copy examples

- **Handle:** “Choose a display handle that does not include your name, email,
  or student ID. A handle does not prove who completed the mission.”
- **Tutorial:** “Your syllabus is your field guide. Open the cited section,
  locate the evidence, and use it to solve each mission.”
- **Zone unlock:** “Signal Center unlocked. Choose it now, or explore another
  available zone.”
- **Hint confirmation:** “Navigator hint: points to the relevant section. Cost:
  10 game points. It will not lower your percentage or block completion.”
- **Correct:** “Signal decoded. The syllabus says responses are normally sent
  within two business days. +150 game points.”
- **Incorrect:** “Not yet. Check whether the policy counts calendar days or
  business days. Two scored submissions remain.”
- **Connectivity:** “We could not confirm that submission. Your response is
  still here. Reconnect and try again; no attempt was used.”
- **Recovery:** “This mission needs another look. Review the cited policy, then
  use the mastery retry. You can still earn full percentage credit.”
- **Delayed feedback:** “Response saved. Your instructor releases explanations
  after this zone.”
- **Completion:** “Course ready: every required mission is complete. Download
  your verified report and submit it through your LMS.”
- **Incomplete close:** “Your progress is saved, but 2 required missions remain.
  Resume before the activity closes.”
- **Leaderboard privacy:** “Handles are public display names, not verified
  identities. You can complete the activity without viewing the leaderboard.”
- **Duplicate handle:** “That handle is already in use. You may continue as
  `BlueOtter · 7K` or choose another non-identifying handle.”

## 14. Acceptance tests

### 14.1 Educational and authoring validity

1. Publishing fails when any factual challenge lacks a source excerpt/locator.
2. An instructor can revise, reject, deactivate, reorder, and reclassify every
   generated suggestion before publication.
3. An asynchronous course without synchronous requirements receives no default
   meeting-day/time recommendation.
4. Policy scenarios require applying the source rule, not merely recognizing a
   decorative fact.
5. Theme changes do not change answer validation, scoring, or source mapping.
6. A published edit creates a new version; an existing attempt retains its
   frozen challenges, sources, settings, and scores.

### 14.2 State and recovery

7. Prerequisite completion unlocks only the intended challenges; a cyclic or
   unreachable required graph cannot publish.
8. Refresh, rotation, and a second authorized device resume the last
   server-confirmed state without consuming an attempt.
9. Duplicate submission with the same idempotency key returns the same result
   and changes no counters or points.
10. Network, malformed, unauthorized, rate-limited, and server-error responses
    consume no scored submission.
11. Exhausting normal attempts enters `RecoveryNeeded`; mastery retry can
    resolve the challenge when enabled.
12. Report-generation failure does not undo completion or rerun scoring.
13. A closed/expired activity follows its published resume policy and explains
    the available next action.

### 14.3 Scoring

14. Unit/property tests establish every invariant in §7.9 across minimum and
    maximum supported configuration values.
15. Examples A–E reproduce exactly, including half-up rounding.
16. Hints/retries lower or preserve game points but never percentage.
17. Optional, bonus, badge, zone, and time points never enter the percentage
    numerator or denominator.
18. Pool selection freezes `R`; recalculation uses only the assigned subset.
19. Exact accuracy fractions, not displayed rounded values, determine ranking.
20. Disabling duration removes it from ranking; a student can still earn 100%
    and completion at any supported duration.
21. Equal visible criteria produce equal displayed competition rank, with
    opaque attempt ID used only for stable storage order.
22. An activity with no required assigned items cannot publish.

### 14.4 Privacy, fairness, and abuse

23. Duplicate handles can coexist with non-identifying discriminators; no real
    identity is inferred.
24. Leaderboards exclude invalidated, superseded, and in-progress attempts and
    show only instructor-approved fields.
25. A hidden/moderated handle no longer appears publicly, while authoritative
    attempt/report verification remains intact.
26. Client modification cannot submit points, correctness, rank, or a challenge
    outside its valid state; the server derives all results.
27. Pool draw and option shuffle are unpredictable before assignment but stable
    for resume.
28. Rate limits require no persistent IP identity or device fingerprint and do
    not erase work.
29. Starting a new attempt requires explicit confirmation and respects the
    frozen best/latest/all-attempt ranking policy.
30. No interface uses countdown pressure, public failing labels, loss streaks,
    or shame copy.

### 14.5 Accessibility and cross-platform behavior

31. Every mission is completable at 320 CSS pixels, 200% zoom, by keyboard, and
    with a screen reader without horizontal two-dimensional scrolling.
32. Matching and ordering work through non-drag controls with programmatically
    announced position changes.
33. Sound off and reduced motion preserve every instruction, status, reward,
    and error.
34. Focus moves predictably to feedback/status and returns logically for retry;
    no update relies on color alone.
35. Touch targets and spacing meet the project’s WCAG 2.2 AA requirements.
36. Accessible excerpts/tables are available when an uploaded source is not
    itself usable with assistive technology.
37. Optional leaderboard, animations, sound, hints, and bonus challenges can all
    be declined without blocking required completion or percentage credit.

## 15. Implementation contract and trace

Backend must expose qualified, immutable calculations (`game_points`,
`percentage`, `first_attempt_accuracy`, `completion_status`, ranking inputs)
plus a score event ledger sufficient for deterministic recalculation. Frontend
must render the server result and never predict an authoritative award.
Instructional design owns content quality and source validity; game design maps
approved content to mechanics. UX/UI owns usable presentation without changing
semantics. QA tests the frozen version, graph, formulas, privacy, abuse cases,
and accessible alternatives.

| Requirement                                | Covered in           |
| ------------------------------------------ | -------------------- |
| Game-like CTF loop, missions, zones, final | §§2–3                |
| Source-grounded educational validity       | §§1, 5, 14.1         |
| Onboarding and intuitive recovery          | §§4, 6, 13           |
| All required challenge types               | §5                   |
| Progress, hints, attempts, feedback        | §6                   |
| Separate deterministic score measures      | §7                   |
| Fair ranking and no speed barrier          | §§7.6–7.7, 14.3      |
| Badges, rewards, replay                    | §§8–9                |
| Instructor customization and themes        | §§3.3, 10            |
| Anti-guessing without surveillance         | §11                  |
| Versioned, implementable states            | §§3.2, 12, 15        |
| Privacy and no public shaming              | §§8, 9, 11, 13, 14.4 |
| WCAG 2.2 AA alternatives                   | §§3.3, 5, 6, 14.5    |
| Cross-platform/mobile resilience           | §§6.4, 12, 14.5      |
