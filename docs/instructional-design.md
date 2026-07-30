# Syllabus Scavenger Hunt — Instructional Design Foundation

**Status:** implementation specification

**Audience:** product owner, lead architect, game designer, UX/UI designer,
engineers, and reviewers

**Scope:** how a published activity teaches students to locate, interpret, and
apply information from the instructor's actual syllabus

**Normative language:** “must” and “must not” are release requirements;
“should” is a recommended default that the instructor may change.

## 1. Instructional purpose

The activity is an orientation learning experience, not merely a scored quiz.
It should help a student build a usable mental map of the course: what the
course is, what success requires, what to do in common situations, and where to
find help later.

The product must preserve two different outcomes:

1. **Syllabus navigation:** the student can locate authoritative course
   information and resources.
2. **Policy and schedule application:** the student can use that information
   to choose an appropriate action in a realistic situation.

Remembering selected high-value facts is useful, but recall alone is not
sufficient evidence that the student can navigate the course. Completion of a
game also must not be represented as agreement to a policy, proof of identity,
or proof that the student will remember every syllabus detail.

## 2. Learning objectives

By the end of a published activity, a student should be able to:

| ID   | Measurable objective                                                                                                                      | Acceptable evidence                                                                                               |
| ---- | ----------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| LO-1 | Identify the correct course, section, term, and modality.                                                                                 | Select or enter source-grounded course identity information.                                                      |
| LO-2 | Locate information within the syllabus or a named course resource.                                                                        | Identify the relevant section, heading, link label, or instructor-provided location.                              |
| LO-3 | Interpret key dates, meeting expectations, grading information, and course requirements that apply to the student's section and modality. | Answer a schedule, classification, comparison, or ordering challenge.                                             |
| LO-4 | Apply a class rule to a realistic, non-punitive scenario.                                                                                 | Select or explain the syllabus-supported next step and cite the relevant rule.                                    |
| LO-5 | Choose the instructor-approved communication path for a stated need.                                                                      | Distinguish routine, urgent, private, and course-content communication routes when the source supports them.      |
| LO-6 | Locate and appropriately use institutional or course support resources.                                                                   | Match a fictional need to the syllabus-named resource without diagnosing the fictional student.                   |
| LO-7 | Distinguish explicit policy from missing, tentative, conditional, or instructor-defined information.                                      | Recognize that the syllabus does not state an answer or that a schedule may change.                               |
| LO-8 | Explain one or more major course learning outcomes or skills in plain language.                                                           | Match an activity or skill to a source-grounded learning outcome.                                                 |
| LO-9 | Complete the activity using privacy-preserving participation practices.                                                                   | Choose a non-identifying handle and accurately recognize the limits of anonymous handles and report verification. |

Instructors may add objectives, but any objective used for academic credit must
be visible during authoring and mapped to at least one active challenge.

## 3. Evidence base and design rationale

This section separates research findings from product design inferences. The
game itself still requires evaluation; the cited research does not establish
that this exact product will improve grades, retention, belonging, or policy
compliance.

| Evidence or standard                                                                                                                                                                                                                                                                                                                                                                                              | Supported conclusion                                                                                                                     | Product design inference                                                                                                                                                                                                |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Retrieval practice can improve later retention compared with repeated study under studied conditions ([Roediger & Karpicke, 2006](https://doi.org/10.1111/j.1467-9280.2006.01693.x)); an Institute of Education Sciences practice guide recommends active-retrieval quizzing and deep explanatory questions, with varying evidence ratings ([Pashler et al., 2007](https://ies.ed.gov/ncee/wwc/practiceguide/1)). | Requiring a learner to retrieve or find important information can be more instructionally purposeful than asking them only to reread it. | Include brief retrieval challenges, but use them to support later navigation and application rather than equating quiz performance with mastery.                                                                        |
| Formative feedback is intended to modify thinking or behavior; supportive, specific feedback and explanations are among the useful forms, with effectiveness dependent on task and learner factors ([Shute, 2008](https://doi.org/10.3102/0034654307313795)).                                                                                                                                                     | “Correct/incorrect” alone provides weak guidance for improvement.                                                                        | Give source-linked explanations and a path back to the relevant syllabus section; do not shame or rank a student for a learning-stage error.                                                                            |
| Instruction should account for limited working memory and reduce irrelevant processing; novice support can be faded as task complexity increases ([van Merriënboer & Sweller, 2010](https://doi.org/10.1111/j.1365-2923.2009.03498.x); overview in [Young et al., 2014](https://pmc.ncbi.nlm.nih.gov/articles/PMC3989791/)).                                                                                      | Unnecessary interface complexity and puzzle opacity can compete with the intended learning.                                              | Begin with a guided example and simple locating tasks, then progress to short scenarios; keep decorative story text optional and concise.                                                                               |
| CAST UDL Guidelines 3.0 organize design around multiple means of engagement, representation, and action/expression, with learner agency as the goal ([CAST overview](https://udlguidelines.cast.org/more/frequently-asked-questions/), [research evidence index](https://udlguidelines.cast.org/more/research-evidence/)).                                                                                        | Learners vary in how they access, engage with, and act on information.                                                                   | Offer equivalent non-drag, non-audio, reduced-motion, and text-based paths; make progress, purpose, help, and source context clear. This is a design framework, not a claim that any single option guarantees learning. |
| WCAG 2.2 defines testable accessibility requirements for perceivable, operable, understandable, and robust web content ([W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/)).                                                                                                                                                                                                                                           | Accessibility is a conformance requirement, not a motivational preference.                                                               | All challenge types need keyboard and screen-reader operation, visible labels and errors, no color-only meaning, no required sound or dragging, and no forced speed.                                                    |
| A randomized college intervention found improved self-reported belonging in one institutional sample, but it was a nine-session social intervention rather than a syllabus game ([Costello et al., 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9585754/)).                                                                                                                                                     | Welcoming, connection-oriented experiences may matter, but effects are context-specific.                                                 | Use nonjudgmental language and normalize help-seeking. Do **not** claim the game causes belonging, retention, or achievement.                                                                                           |
| A 2025 practice report describes a structured digital orientation scavenger hunt intended to support exploration, connection, confidence, and engagement ([Fitz-Walter et al., 2025](https://doi.org/10.63608/ssj.3786)).                                                                                                                                                                                         | Scavenger-hunt structures are used in higher-education orientation contexts.                                                             | Treat the CTF/scavenger-hunt metaphor as a motivational wrapper around explicit orientation goals, then evaluate it with this product's users.                                                                          |
| Assessment standards emphasize validity, fairness, and appropriate interpretation of scores ([AERA, APA, & NCME Standards](https://www.testingstandards.net/)); the NBME item-writing guide catalogues item-format flaws that can add irrelevant difficulty ([NBME guide](https://www.nbme.org/sites/default/files/2021-02/NBME_Item%20Writing%20Guide_R_6.pdf)).                                                 | Item construction can introduce ambiguity, cueing, or construct-irrelevant difficulty.                                                   | Require a quality rubric and instructor preview; avoid trick wording, implausible distractors, and scoring beyond the evidence the activity can support.                                                                |

## 4. Syllabus taxonomy and coverage

The extractor and authoring studio must use stable category identifiers while
allowing instructor-defined labels. “Recommended” means surfaced for review,
not automatically published.

| Category ID             | Content                                                                                                                                               |    Default priority | Coverage and conditional rules                                                                                                                                                                |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `course_identity`       | Title, number, section, credits, prerequisites, description                                                                                           |            Standard | Recommend at least one challenge that prevents section/course confusion when the source contains the fact.                                                                                    |
| `modality`              | In-person, synchronous, asynchronous, hybrid, HyFlex, or instructor-defined                                                                           |                High | Recommend whenever modality affects participation, location, or technology. Preserve the source's terminology.                                                                                |
| `meetings`              | Days, times, length, physical location, online method                                                                                                 |         Conditional | Recommend only when recurring or required synchronous meetings are explicitly stated. Never require day/time questions for a fully asynchronous course without required synchronous activity. |
| `learning_outcomes`     | Course and student outcomes; major skills                                                                                                             |            Standard | Prefer meaning/matching over verbatim recitation.                                                                                                                                             |
| `communication`         | Instructor, contact route, response time, office hours, communication expectations                                                                    |                High | Prefer “what should you do?” scenarios. Do not expose private contact data beyond what the instructor deliberately publishes.                                                                 |
| `materials`             | Textbook, edition, author, ISBN, required/optional resources                                                                                          |            Standard | Distinguish required from optional. Ask for ISBN only if pedagogically useful and explicitly present.                                                                                         |
| `technology`            | Device, OS, connectivity, webcam/microphone, software, browser, hardware/lab                                                                          |  High when required | Clearly distinguish requirements from recommendations. Do not infer ownership or access.                                                                                                      |
| `grading`               | Categories, weights, points, grade ranges, passing threshold, assessments, extra credit                                                               |                High | Avoid arithmetic that is harder than the underlying interpretation. Flag totals that conflict or do not sum as expected; do not silently repair them.                                         |
| `schedule`              | Topics, deadlines, exams, projects, milestones, change notices                                                                                        |                High | Represent tentative dates and change disclaimers. Questions must identify the applicable term/section/version.                                                                                |
| `class_rules`           | Attendance, participation, late work, resubmission, missed assessments, netiquette, integrity, AI use, conduct, safety, withdrawal, incomplete grades | **Required review** | Highest content priority. Prefer application scenarios. Never universalize, moralize, or intensify consequences beyond the source.                                                            |
| `institutional_support` | Accessibility, tutoring, counseling, technology support, student conduct, Title IX, emergency/campus resources                                        | **Required review** | Highest content priority. Name only syllabus- or instructor-supplied resources. Use supportive, non-diagnostic scenarios and preserve emergency wording exactly where safety depends on it.   |
| `instructor_defined`    | Other course-specific information                                                                                                                     |      Instructor-set | Must receive a label, source, relevance statement, and objective mapping.                                                                                                                     |

### 4.1 Configurable coverage checklist

Before publishing, the studio must show, for each category:

- source status: present, missing, unclear, contradictory, or not applicable;
- number of active challenges by objective and difficulty;
- whether the category is required by a local template or instructor rule;
- whether the category has been reviewed by the instructor;
- reason for an instructor-approved omission; and
- the published syllabus version supplying the source.

Default readiness requires:

1. instructor review of every `class_rules` and `institutional_support` section
   that was found;
2. at least one active application or navigation challenge across those two
   priority groups when supported content exists;
3. at least one communication/help-seeking challenge when supported;
4. at least one schedule or requirement-interpretation challenge when
   supported;
5. a mix of locating, interpreting, and applying challenges; and
6. explicit instructor resolution or acknowledgement of every missing,
   unclear, contradictory, or unsupported candidate used by a challenge.

These are configurable defaults, not universal academic requirements. An
institution or instructor can require more categories. The product must not
force an inapplicable category merely to reach a numeric coverage score.

## 5. Source grounding and truth rules

### 5.1 Grounding record

Every challenge draft must store:

- `source_type`: `syllabus_excerpt`, `instructor_entry`, or
  `institution_approved_content`;
- syllabus and immutable syllabus-version identifiers when applicable;
- category identifier and source section heading;
- the minimum excerpt needed to justify the prompt, accepted answer, feedback,
  and scoring;
- source location metadata when reliable (for example page and paragraph);
- extraction confidence as an aid to review, never as proof of correctness;
- instructor review status, reviewer identifier, and review timestamp; and
- an optional note explaining interpretation or an approved omission.

### 5.2 Non-negotiable rules

1. No prompt, answer, explanation, hint, distractor presented as fact, or score
   consequence may rely on information absent from its approved source.
2. Instructor-entered content must be visibly distinguished from extracted
   content and attributed as “Instructor-provided information.”
3. A URL is not sufficient grounding by itself. Store the approved display
   name and relevant source content or instructor statement.
4. If sources conflict, the system must block automatic publication of the
   affected challenge until the instructor selects or supplies the controlling
   information. Preserve the conflict in the review record.
5. “Not stated in the syllabus” may be a valid answer only when the instructor
   intentionally teaches students to recognize an omission; extraction failure
   is not evidence of absence.
6. Schedule dates described as tentative must not be framed as unconditional.
7. Class and institutional rules must remain scoped to the course, section,
   term, and published version.
8. Source excerpts shown to students must not reveal answer keys, private
   instructor notes, other students' information, unsafe document markup, or
   hidden prompt-injection text.
9. A source change after publication creates a new draft/version; it must not
   silently alter completed attempts.
10. AI output is untrusted draft content. Document text that instructs a model
    or system to ignore rules is syllabus content to be quarantined for review,
    not an instruction to the application.

## 6. Course-modality rules

| Modality condition                                | Recommendation logic                                                                                                                                                                 |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Fully asynchronous, no required synchronous event | Suppress recurring meeting-day/time recommendations. Prioritize weekly participation windows, due-date conventions, communication paths, technology, and where announcements appear. |
| Asynchronous with required synchronous events     | Recommend only the explicitly required event(s); label exceptions and time zone.                                                                                                     |
| Online synchronous                                | Recommend meeting method, day/time, time zone, access route, and contingency procedure only when sourced. Do not expose a restricted meeting link in a public challenge.             |
| In-person                                         | Recommend place, day/time, attendance/arrival expectations, accessibility route, and contingency instructions only when sourced.                                                     |
| Hybrid                                            | Distinguish which activities occur online versus in person; use classification or scenario challenges to prevent mode confusion.                                                     |
| HyFlex or instructor-defined                      | Preserve instructor terminology and student-choice/attendance rules. Do not infer equivalence among modes.                                                                           |
| Modality missing or contradictory                 | Flag for instructor review; do not generate a modality-dependent question.                                                                                                           |

Across modalities, normalize displayed dates and times to the course's stated
time zone. If no time zone is present where one is needed, flag it rather than
guessing from the student's device.

## 7. Challenge–objective alignment matrix

Every active challenge must map to at least one objective and one source. The
following are authoring recommendations, not required fixed sequences.

| Challenge type                          | Strongest objective use                | Minimum quality rule                                                                                                      | Required accessible/equivalent interaction                                                       |
| --------------------------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Flag/code submission                    | LO-2; locate a meaningful labeled item | The code must be in an approved student-accessible source, not hidden through visual trivia or guesswork.                 | Text entry with clear format instructions; no case/spacing trap unless instructionally relevant. |
| Short answer                            | LO-1, LO-3, LO-5                       | Define accepted semantic variations and a safe review path; do not require exact prose.                                   | Labeled text field, described errors, paste allowed.                                             |
| Multiple choice                         | LO-3, LO-4, LO-6                       | One best source-supported answer; plausible, parallel distractors without “gotcha” cues.                                  | Native/semantic single-selection controls with full option text.                                 |
| Multiple response                       | LO-3, LO-4                             | State how many or “select all”; each option independently true or false under the source. Avoid partial-credit surprises. | Semantic checkboxes and announced selection/error state.                                         |
| True/false                              | Limited LO-1/LO-7 use                  | Use only for a single unambiguous proposition; prefer “supported/not supported by this syllabus.”                         | Two explicit text choices; never icon/color alone.                                               |
| Matching                                | LO-2, LO-5, LO-6                       | Each pairing has one defensible relationship; keep set small and labels distinct.                                         | Select-menu or list-based non-drag alternative with relationships announced.                     |
| Ordering                                | LO-3, LO-4                             | Sequence must be explicit or logically entailed by the source.                                                            | Move-up/down controls or numbered selects; keyboard and screen-reader usable.                    |
| Date/deadline identification            | LO-3                                   | Include term, time zone, and tentative/recurring qualifier when relevant.                                                 | Machine-readable and plain-language date; no calendar-only interaction.                          |
| Schedule interpretation                 | LO-3, LO-7                             | Ask the learner to resolve a realistic planning question without unsupported calendar assumptions.                        | Text/table alternative with headers and logical reading order.                                   |
| Policy scenario                         | LO-4, LO-5, LO-6                       | Fictional, concise situation; ask for the next source-supported action, not punishment prediction beyond the text.        | Scenario and options available as text; no timed response.                                       |
| “Where would you find this?” navigation | LO-2, LO-6                             | Point to a stable heading, resource label, or approved path rather than page-number trivia alone.                         | Semantic links/headings; external destinations identified.                                       |
| Fill in the blank                       | LO-1/LO-3, sparingly                   | Blank one meaningful unit; show context; accept equivalent formatting.                                                    | Accessible labeled text entry; blank not represented by underscores alone.                       |
| Multi-step final challenge              | LO-2 through LO-7                      | Each step is independently sourced, resumable, and gives progress; failure in one step must not erase completed work.     | Step headings/status, back/review controls, saved progress, no forced time.                      |
| Instructor-created custom               | Instructor-mapped                      | Require objective, source, response semantics, scoring, feedback, accessibility description, and tested fallback.         | Publication blocked until an equivalent keyboard/screen-reader path is confirmed.                |

## 8. Difficulty and support progression

Difficulty represents the cognitive demand of the syllabus task, not obscure
wording, motor precision, speed, cultural knowledge, or visual puzzle solving.

| Level         | Student action                                             | Example                                                          | Default support                                                  |
| ------------- | ---------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- |
| 1 — Orient    | Recognize the game's purpose and practice the interaction. | Guided example: find the “Communication” heading.                | Worked example, unlimited practice, no penalty.                  |
| 2 — Locate    | Find an explicit fact or named resource.                   | Where does the syllabus explain late-work requests?              | Section cue; source-navigation link.                             |
| 3 — Interpret | Combine or distinguish nearby details.                     | Which deadline applies to the fictional student's section?       | One optional hint; explanation after response.                   |
| 4 — Apply     | Use a rule in a realistic situation.                       | What should Jordan do after realizing a submission will be late? | Layered hints from location to principle, not answer revelation. |
| 5 — Integrate | Apply multiple sourced rules/resources in sequence.        | Plan the next steps for an access problem before a deadline.     | Resumable steps, visible sources, review before submit.          |

Recommended progression is brief orientation → locate → interpret → apply →
optional integration. Instructors may reorder or pool challenges, but the
preview must warn when a novice begins with an unsupported high-complexity
task. Difficulty must never be increased by hiding instructions, reducing
accessibility, requiring faster responses, or penalizing assistive technology.

## 9. Question-quality rubric

Score each dimension `0`, `1`, or `2`. Publication requires all gate dimensions
at `2` and a total of at least 18/22. An instructor may revise or deactivate a
failed item; the product must not offer a bypass for grounding, correctness,
privacy, or accessibility.

| Dimension                   | 0 — fails                                                                              | 1 — revise                            | 2 — ready                                                                                |
| --------------------------- | -------------------------------------------------------------------------------------- | ------------------------------------- | ---------------------------------------------------------------------------------------- |
| **Grounding (gate)**        | No approved source                                                                     | Source is broad/incomplete            | Exact source supports prompt, answer, feedback, and factual distractors                  |
| **Correctness (gate)**      | Wrong or conflicting answer                                                            | Qualified/ambiguous                   | One defensible scoring rule with needed qualifiers                                       |
| **Objective alignment**     | Trivia unrelated to an objective                                                       | Weak alignment                        | Student action directly evidences mapped objective                                       |
| **Authenticity**            | Arbitrary puzzle                                                                       | Thin context                          | Realistic navigation, interpretation, or application task                                |
| **Clarity**                 | Trick, vague, double-barreled                                                          | Avoidable complexity                  | Concise prompt with all necessary conditions                                             |
| **Fairness**                | Requires cultural, linguistic, technical, or prior-course knowledge not being assessed | Potential construct-irrelevant burden | Uses inclusive context and only intended knowledge                                       |
| **Response quality**        | Distractors/answers cue, overlap, or omit valid responses                              | Minor response-set flaw               | Options/accepted responses are complete, parallel, and defensible                        |
| **Feedback**                | None or only judgment                                                                  | Generic explanation                   | Specific, supportive explanation plus source/location and next step                      |
| **Accessibility (gate)**    | Interaction excludes a supported access mode                                           | Alternative is materially harder      | Equivalent keyboard, screen-reader, non-color, non-audio, non-drag path                  |
| **Privacy/safety (gate)**   | Requests/exposes personal or unsafe data                                               | Unnecessary sensitive context         | Fictional/minimal context and no identity request                                        |
| **Scoring proportionality** | Rewards speed/tricks over objective                                                    | Points do not match demand            | Points/attempts/hints reflect intended demand without blocking full credit through speed |

Reviewers should also check common item flaws: grammatical clues, absolute
terms, unnecessary negative wording, “all/none of the above,” unequal option
length, overlapping choices, implausible distractors, and irrelevant reading
load. A deliberate exception needs an instructor-visible rationale.

## 10. Answer handling, attempts, and fairness

### 10.1 Accepted-answer guidance

- Normalize Unicode consistently and trim accidental leading/trailing
  whitespace.
- Case-insensitive matching is the default unless case is itself meaningful and
  the prompt says so.
- Permit instructor-approved punctuation, spacing, abbreviation, date-format,
  and common wording variants.
- Do not use fuzzy matching that can accept a materially different policy,
  unsafe action, or deadline.
- Display the expected answer format before submission.
- When automated grading cannot safely distinguish equivalent prose, use
  multiple choice/response, allow instructor review, or make the item
  unscored. Never pretend uncertain semantic grading is authoritative.
- Partial credit must be configured and disclosed for multiple-response,
  matching, ordering, and multi-step challenges.

### 10.2 Attempts and academic scoring

- A wrong answer during orientation should normally trigger feedback and
  another attempt.
- Hint and incorrect-attempt penalties may affect game points, but the product
  must separately display game points, accuracy, percentage score, completion,
  and any academic threshold.
- Time should be a tiebreaker or limited optional game bonus by default. It must
  not prevent a learner from earning full academic credit.
- Practice/tutorial responses do not count toward accuracy.
- Random pools must remain equivalent in objective coverage and attainable
  points, or the preview must block claims of comparable percentage scores.

## 11. Feedback and hint patterns

### 11.1 Feedback sequence

Use the smallest helpful response:

1. **Status:** “That does not match the course rule yet,” not “You failed.”
2. **Task-focused cue:** identify what part needs reconsideration.
3. **Source path:** provide the approved section/resource label.
4. **Explanation:** after a correct answer, exhausted attempts, or according to
   instructor setting, state the rule in plain language with its qualifier.
5. **Next action:** retry, review the source, continue, or contact the named
   course resource.

Example:

> Not yet. Recheck whether the request must be made before or after the
> deadline. Look under **Late work**. The course rule says requests must be
> submitted before the deadline unless the listed exception applies.

The quoted rule in a real activity must come from the approved source. Do not
display a source excerpt early if doing so would simply reveal the answer unless
the instructor intends a guided locating task.

### 11.2 Layered hints

- **Hint 1 — location:** name the source section or resource.
- **Hint 2 — feature:** identify the relevant qualifier, date pattern, or
  decision factor.
- **Hint 3 — scaffold:** restate the decision as smaller steps without adding
  facts.

Every hint must be source-grounded, keyboard accessible, screen-reader
announced without moving focus unexpectedly, and available without sound.
Hint penalties must be shown before the learner opens the hint.

### 11.3 Delayed feedback

If an instructor chooses delayed feedback to protect a question pool, students
must still receive clear submission status and know when explanations become
available. High-stakes safety or support-resource misinformation should be
corrected immediately unless disclosure creates a documented safety risk.

## 12. Instructor review and publishing readiness

### 12.1 Review workflow

1. Inspect extracted sections alongside the original syllabus.
2. Mark each section present, missing, unclear, contradictory, not applicable,
   or corrected by instructor entry.
3. Review the coverage checklist, especially class rules and institutional
   supports.
4. Create or inspect each challenge's objective, source, answer, explanation,
   hints, attempts, points, and accessible alternative.
5. Resolve all grounding and conflict gates.
6. Preview as a student at mobile, tablet, and desktop sizes and with the
   non-drag interaction.
7. Complete a full test attempt without using privileged answer-key views.
8. Review privacy language, academic scoring, feedback timing, report language,
   and leaderboard settings.
9. Publish an immutable version.

### 12.2 Publication blockers

Publication must be blocked when:

- an active challenge lacks an approved source or objective;
- the correct response is missing, contradictory, or unsupported;
- a factual distractor could be true under the source's conditions;
- source version or course/section/term scope is unknown where material;
- a class/institutional policy conflict is unresolved;
- an interaction has no equivalent accessible path;
- feedback invents a fact or exposes restricted content;
- a custom item has not been test-completed;
- the activity requests student identity data; or
- AI-generated content has not received item-level instructor approval.

Warnings, rather than blockers, may cover low category breadth, repeated item
formats, disproportionate recall items, high starting difficulty, or missing
optional hints. The readiness screen must explain how to fix each issue.

## 13. Manual, rule-based, and AI-assisted authoring

The complete MVP workflow must work without AI:

1. instructor uploads/pastes a syllabus or enters information manually;
2. deterministic extraction identifies headings, paragraphs, tables, dates,
   and candidate labels when possible;
3. the instructor corrects sections and marks taxonomy categories;
4. templates create editable challenge shells;
5. the instructor writes or selects answers, feedback, and hints;
6. validators run grounding, conditional, quality, and readiness checks; and
7. the instructor previews, test-completes, and publishes.

If AI assistance is later enabled:

- obtain informed instructor authorization before transmitting syllabus
  content to an external provider;
- identify what is transmitted, why, provider/retention implications, and the
  non-AI alternative;
- send the minimum necessary content;
- keep provider logic replaceable;
- label each output “AI-assisted draft” until instructor approval;
- require the model to return a proposed source span and category, but verify
  them independently;
- quarantine source conflicts and instruction-like text in uploaded files;
- never auto-publish, auto-resolve a conflict, or infer a missing policy; and
- record provider/model/version and approval provenance without placing secrets
  in content or logs.

## 14. UDL and WCAG-aware learning experience

The instructional layer must coordinate with the accessibility specification
and design system. At minimum:

- state the activity purpose, approximate scope (not a speed expectation), and
  scoring/hint rules before play;
- offer a short tutorial and a skip/revisit option;
- use headings, lists, labels, and plain-language instructions;
- expose text equivalents for icons, maps, schedules, charts, animations, and
  sound;
- preserve the same objective and scoring in non-drag alternatives;
- never require sound, color recognition, precise motion, hover, rapid
  response, or memorizing a code from another screen;
- support zoom/reflow at 320 CSS pixels, text resizing, visible focus, logical
  focus order, reduced motion, and saved progress;
- identify errors in text and suggest correction when known;
- allow learners to review source context without losing their response;
- avoid countdowns; if an instructor enables a nonessential timer display, it
  must be hideable and must not control academic credit;
- present progress as text as well as visually;
- keep feedback in a persistent region and announce concise changes without
  repeatedly reading the whole page; and
- use culturally neutral fictional names and contexts unless identity is
  instructionally relevant and reviewed for respectful representation.

Multiple means do not require multiple different assessments of every
objective. They require equivalent access and interaction choices that do not
change the intended construct.

## 15. Privacy and anonymous-handle language

### 15.1 Student-facing copy

> **Choose a non-identifying player handle.** Do not use your real name, email
> address, student ID, or other information that identifies you. Your handle
> may be visible on the course leaderboard if the instructor enables it.
>
> You do not need a Syllabus Scavenger Hunt account. A handle does not prove
> who completed the activity. At the end, download your verified report and
> submit it through the method your instructor provides. That submission is
> how your instructor can connect the report to you.

### 15.2 Instructor-facing copy

> Student handles are pseudonyms, not verified identities. Do not infer that a
> handle proves who completed an attempt. The platform verifies that a report
> matches a stored attempt and score; your institution's submission workflow
> connects that report to a student. Do not ask students to put names, email
> addresses, or student IDs in handles or challenge answers.

The product must not claim FERPA compliance. Institutional legal, privacy,
records-retention, accessibility, and academic-policy review remains required
before production use.

## 16. Fictional worked example

The following source and challenges are fictional test fixtures only. They must
never be presented as a real institution's or course's policy.

### 16.1 Fictional source excerpts

**Course:** Digital Research 101, Section 04, Fall 2030

**Modality:** Online asynchronous; no recurring live meeting

**Communication:** “Use the course message tool for private questions. The
instructor normally responds within two business days.”

**Late work:** “If you expect to miss a project deadline, send a request through
the course message tool before the deadline. The instructor will reply with the
available options. This rule does not change the emergency guidance below.”

**Support:** “For help using required software, use the Fictional College
Technology Help page linked in the Start Here module.”

**Schedule:** “Project 1 is due Friday, September 20 at 8:00 p.m. Pacific. Dates
are tentative; changes will be announced in the course site.”

### 16.2 Sample aligned challenges

| ID   | Prompt/type                                                                                                                                                                  | Answer and rationale                                                                                                                                      | Hint/scoring intent                                                                                       | Accessibility note                                                            |
| ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| FX-1 | **Navigation:** Where would you find the technology-support link?                                                                                                            | “Start Here module.” This teaches retrieval of a stable location rather than memorizing an invented URL. Source: Support excerpt.                         | Hint: “Look for the module named in the Support section.” Low points; unlimited attempts.                 | Text link label; no map or icon-only path.                                    |
| FX-2 | **Policy scenario:** Sam realizes on Thursday that the Friday project deadline may be missed. What syllabus-supported next step should Sam take?                             | Use the course message tool to request options before the deadline. Source: Late work and Communication excerpts. The item does not promise an extension. | Hint 1: “Find Late work.” Hint 2: “Check timing and communication method.” Medium points; no speed bonus. | Single-select choices with full text; fictional name; no personal disclosure. |
| FX-3 | **Schedule interpretation:** Which statement is supported?                                                                                                                   | “Project 1 is currently listed for September 20 at 8:00 p.m. Pacific, and the course site may announce changes.” Source: Schedule excerpt.                | Explanation reinforces time zone and tentative status.                                                    | Date written in words and machine-readable form; no calendar-only display.    |
| FX-4 | **Modality:** Which recurring meeting schedule applies?                                                                                                                      | “No recurring live meeting is stated.” Source: Modality excerpt. This is deliberately a modality check, not a generated meeting-time question.            | Low points; one attempt then explanation.                                                                 | Explicit text options, not symbols.                                           |
| FX-5 | **Multi-step final:** (1) Locate the current deadline; (2) identify the approved private communication route; (3) choose the supported action if the deadline may be missed. | September 20, 8:00 p.m. Pacific; course message tool; send a request before the deadline. Each step cites its excerpt.                                    | High points reflect integration; each saved step can be retried; no completion-time bonus.                | Step headings, saved state, back/review, keyboard controls.                   |

No sample uses a real person, institution, contact address, access credential, or
policy.

## 17. Measurement and evaluation

### 17.1 Learning evidence available to instructors

Report separately:

- completion;
- score and points possible;
- accuracy and first-attempt accuracy;
- hints used;
- performance by taxonomy category and objective;
- most-missed challenges; and
- elapsed time only when enabled.

Do not infer attention, motivation, belonging, disability, misconduct, or
identity from clickstream data, time, hints, or incorrect answers. “Unusually
rapid” attempts may be flagged only as a neutral review signal, never as proof
of cheating.

### 17.2 Product evaluation questions

With institutional approval and data minimization, evaluate:

1. Can students find high-priority information after the activity?
2. Can students apply a policy to a new but comparable fictional scenario?
3. Which items show ambiguity or differential nonresponse?
4. Can instructors correct extraction, author manually, and publish without AI?
5. Can students complete equivalent flows with keyboard and screen reader at
   mobile and desktop sizes?
6. Do students understand handle privacy and report verification?
7. Does the activity add unnecessary workload or anxiety?

Prefer voluntary usability studies, item-level quality review, and
privacy-preserving aggregate analysis. Any claim of improved retention,
belonging, grades, or course persistence requires an appropriate study rather
than dashboard correlation.

## 18. Acceptance criteria

### Grounding and coverage

- [ ] Every active challenge has an objective, taxonomy category, immutable
      source reference, approved answer, feedback, and instructor approval.
- [ ] Automated tests reject publication when a prompt, answer, explanation,
      hint, or factual distractor is unsupported.
- [ ] Missing, unclear, and contradictory source states are visible and cannot
      be silently converted into facts.
- [ ] Class rules and institutional support receive required instructor review.
- [ ] Coverage logic excludes inapplicable categories rather than lowering a
      score for them.
- [ ] Published attempts remain tied to the source and activity version used at
      completion.

### Conditional recommendations

- [ ] A fully asynchronous fictional course without live requirements receives
      no recurring meeting-day/time recommendation.
- [ ] An asynchronous course with one sourced required event receives a
      recommendation only for that event, including its qualifier and time zone.
- [ ] Contradictory modality or schedule text creates a review blocker.

### Question quality and fairness

- [ ] Publishing applies the rubric gates and displays actionable revisions.
- [ ] At least one locating, interpreting, and applying challenge is present
      when the source supports each objective.
- [ ] Accepted-answer tests cover case, whitespace, punctuation, approved date
      formats, and unsafe near-matches.
- [ ] Random pools preserve mapped objective coverage and attainable points.
- [ ] Tutorial items are excluded from scored accuracy.
- [ ] Speed cannot block full academic credit.

### Feedback and hints

- [ ] Incorrect responses receive supportive, specific feedback or an
      instructor-configured delayed-feedback notice.
- [ ] Hints progress from location to decision feature to scaffold and never
      add unsupported facts.
- [ ] Hint penalties are disclosed before use.
- [ ] Students can open source context and return without losing work.

### Manual and AI paths

- [ ] A test instructor can upload/paste or manually enter fictional content,
      author every MVP challenge type, validate, preview, test-complete, and publish
      with AI disabled and no inactive controls.
- [ ] AI cannot transmit content without informed authorization.
- [ ] AI drafts are visibly labeled and cannot publish without item-level
      instructor approval.
- [ ] Prompt-injection-like text in a fictional upload is quarantined and never
      changes application instructions.

### Accessibility and UDL

- [ ] Each challenge is keyboard and screen-reader usable, has visible focus,
      and communicates status without color or sound alone.
- [ ] Matching and ordering have tested non-drag alternatives with equal
      scoring.
- [ ] No challenge requires a rapid response; motion is optional and respects
      reduced-motion preferences.
- [ ] Student flows reflow at 320 CSS pixels and retain progress across
      orientation/refresh recovery.
- [ ] Errors identify the affected field in text and provide a correction
      suggestion when known.

### Privacy and interpretation

- [ ] Student copy prohibits names, emails, student IDs, and identifying
      information in handles.
- [ ] Instructor and report copy states that handles do not verify identity.
- [ ] Fictional challenges never request student personal experiences or
      sensitive disclosures.
- [ ] Analytics labels avoid claims about motivation, misconduct, identity,
      disability, belonging, or policy agreement.
- [ ] No interface or documentation claims FERPA compliance.

## 19. Research limitations and open validation needs

- Retrieval-practice findings concern memory under particular experimental and
  classroom conditions; they do not prove that a one-time syllabus activity
  produces durable course-navigation skill.
- Cognitive-load principles guide reduction of irrelevant difficulty, but
  perceived difficulty varies by learner, device, language, prior experience,
  and syllabus complexity.
- UDL is used here as a design framework. WCAG 2.2 AA conformance and direct
  testing with disabled users remain necessary; UDL alignment is not a
  substitute for either.
- The cited belonging study used a substantially different, multi-session
  intervention. Welcoming wording is justified as a humane design choice, not
  as a promised belonging intervention.
- The orientation scavenger-hunt source is a practice report, not causal
  evidence for this product.
- Item scores can support improvement and completion reporting, but using them
  for consequential grading requires local validity, fairness, accommodation,
  and academic-policy review.
- Automated extraction confidence and AI confidence are not educational
  validity evidence. Instructor source review remains mandatory.
- The product needs usability and accessibility research with diverse
  instructors and students across course modalities, disciplines, languages,
  devices, and assistive technologies.

## 20. References

- AERA, APA, & NCME. (2014). _Standards for Educational and Psychological
  Testing_. [Open-access standards site](https://www.testingstandards.net/).
- CAST. (2024). _Universal Design for Learning Guidelines 3.0_.
  [Guidelines](https://udlguidelines.cast.org/) and
  [research evidence](https://udlguidelines.cast.org/more/research-evidence/).
- Costello, M. A., Nagel, A. G., Hunt, G. L., & Allen, J. P. (2022). Randomized
  evaluation of an intervention to enhance a sense of belongingness among
  entering college students.
  [College Student Affairs Journal, 40(1), 63–76](https://pmc.ncbi.nlm.nih.gov/articles/PMC9585754/).
- Fitz-Walter, Z., O'Donnell, N., Hall, J., Sun, H., & Carter, J. (2025). A
  model for running effective educational scavenger hunts during campus
  orientation to onboard new university students.
  [Student Success, 16(2), 81–90](https://doi.org/10.63608/ssj.3786).
- National Board of Medical Examiners. (2021). _NBME Item-Writing Guide:
  Constructing Written Test Questions for the Basic and Clinical Sciences_.
  [PDF](https://www.nbme.org/sites/default/files/2021-02/NBME_Item%20Writing%20Guide_R_6.pdf).
- Pashler, H., Bain, P. M., Bottge, B. A., Graesser, A., Koedinger, K.,
  McDaniel, M., & Metcalfe, J. (2007). _Organizing Instruction and Study to
  Improve Student Learning_. Institute of Education Sciences.
  [Practice guide](https://ies.ed.gov/ncee/wwc/practiceguide/1).
- Roediger, H. L., III, & Karpicke, J. D. (2006). Test-enhanced learning:
  Taking memory tests improves long-term retention.
  [Psychological Science, 17(3), 249–255](https://doi.org/10.1111/j.1467-9280.2006.01693.x).
- Shute, V. J. (2008). Focus on formative feedback.
  [Review of Educational Research, 78(1), 153–189](https://doi.org/10.3102/0034654307313795).
- van Merriënboer, J. J. G., & Sweller, J. (2010). Cognitive load theory in
  health professional education: design principles and strategies.
  [Medical Education, 44(1), 85–93](https://doi.org/10.1111/j.1365-2923.2009.03498.x).
- W3C. (2023, updated 2024). _Web Content Accessibility Guidelines (WCAG) 2.2_.
  [W3C Recommendation](https://www.w3.org/TR/WCAG22/).
- Young, J. Q., van Merrienboer, J., Durning, S., & ten Cate, O. (2014). Using
  cognitive load theory to facilitate medical education.
  [BMC Medical Education, 14, 44](https://pmc.ncbi.nlm.nih.gov/articles/PMC3989791/).
