# Syllabus Scavenger Hunt — Decision Log

Record material product and architecture decisions here. A decision is not
approved merely because it appears as a recommendation.

## Approved

### DEC-001 — GitHub is the interim source host

- **Status:** Approved
- **Decision:** Development source and modifications are hosted in
  `LilMnstr-XAK3P/syllabi-ctf` until the product owner receives approval to
  migrate deployment to the college server.
- **Consequence:** Deployment architecture must remain portable and must not
  make GitHub-specific services part of the application domain.

### DEC-002 — Students do not create platform accounts

- **Status:** Approved
- **Decision:** Students enter through a game link, code, or QR code and use a
  non-identifying handle.
- **Consequence:** Resume and report verification require opaque,
  privacy-minimized attempt credentials. A handle is not proof of identity.

### DEC-003 — Instructor approval gates publication

- **Status:** Approved
- **Decision:** Extracted or generated information is a draft until the
  instructor reviews and approves it.
- **Consequence:** No extraction or AI workflow may publish challenges
  automatically.

### DEC-004 — Server authority for scoring and reports

- **Status:** Approved
- **Decision:** Scores, completion state, and report verification are calculated
  and validated by the server.
- **Consequence:** Browser-delivered code must not contain answer keys, signing
  secrets, or privileged validation logic.

### DEC-005 — Institution-neutral, multi-institution pilot

- **Status:** Approved
- **Decision:** The registration-free pilot is available to faculty evaluators
  from colleges and universities rather than being configured for one
  institution.
- **Consequence:** Institution, policy, branding, domain, term, and course
  structures must be institution-neutral. No institution's policy may be
  treated as universal.

### DEC-006 — Verified academic instructor onboarding

- **Status:** Superseded by DEC-010
- **Decision:** This earlier institution-domain proposal is no longer the
  governing eligibility rule.
- **Consequence:** Registration needs institution, department, role/title, and
  `.edu` email evidence plus an approval state. Email control alone must not be
  represented as proof that a person is faculty. DEC-010 limits the initial
  authenticated release to the United States and literal `.edu` domains.

### DEC-007 — No external AI in the MVP

- **Status:** Approved
- **Decision:** The MVP uses manual authoring and local/rule-based extraction.
  External AI syllabus processing remains disabled.
- **Consequence:** The architecture may expose a future provider boundary, but
  there must be no active AI control or syllabus transmission.

### DEC-008 — Completion and passing are separate

- **Status:** Approved
- **Decision:** Completion is based on resolving the activity's required
  challenges. Passing percentage is a distinct instructor-configurable rule;
  game points, percentage, accuracy, completion, and rank remain separate.
- **Consequence:** The API, reports, authoring UI, and analytics must use
  qualified fields and must not collapse these concepts into a generic score.

### DEC-009 — Two-stage delivery model

- **Status:** Approved
- **Decision:** The first public deliverable is a registration-free functional
  pilot hosted on GitHub Pages. The authenticated multi-instructor application
  is developed later when approved server, database, private storage, and email
  infrastructure are available.
- **Consequence:** The pilot must be a truthful browser-only product with no
  claims of secure accounts, tenant isolation, authoritative server scoring,
  private storage, cross-device persistence, or tamper-resistant reports.
  Unsupported full-application controls must be omitted rather than mocked.

### DEC-010 — Initial instructor eligibility is U.S. `.edu`

- **Status:** Approved for the future authenticated application
- **Decision:** Initial instructor registration is limited to verified `.edu`
  email addresses and focuses on United States colleges and universities.
- **Consequence:** International academic domains are outside the initial
  authenticated pilot. Mailbox verification proves control of the address but
  does not by itself prove faculty employment; school information and an
  approval policy remain necessary.

### DEC-011 — Owner-authorized syllabus examples in the public pilot

- **Status:** Approved
- **Decision:** The public pilot may include minimized excerpts from the product
  owner's CSEC 281, CIT 173, CSCO 230B, and CIT 217 Spring 2026 syllabi as
  clearly marked owner-authorized examples.
- **Authorization:** On July 30, 2026, the product owner confirmed that these
  syllabi are theirs and authorized sharing their information for accuracy and
  functionality evaluation.
- **Safeguards:** Do not publish the source PDFs. Exclude instructor email,
  phone, office location, and other unnecessary contact details. Do not include
  student data. Disputed or internally contradictory source statements are not
  used as scored answers until the instructor resolves them.
- **Consequence:** Selected excerpts and answer rules are public static
  application assets delivered by GitHub Pages. Local edits and activity data
  remain browser-only.

## Pending product-owner decisions

### DEC-P01 — Browser-local syllabus content in the public pilot

- **Recommendation:** Include fictional samples and optional paste-in syllabus
  text stored only in the current browser, with prominent privacy/shared-device
  warnings and a clear-data control.
- **Reason:** This demonstrates customization without transmitting syllabus
  content or pretending GitHub Pages provides private server storage.
- **Awaiting:** Product-owner decision whether the pilot permits local paste or
  fictional samples only.

### DEC-P02 — Future faculty-status verification

- **Recommendation:** Verify the `.edu` mailbox and collect minimal institution,
  department, and role information. Label this truthfully as “academic email
  verified” unless a separate manual or institutional verification confirms
  faculty status.
- **Awaiting:** Product-owner decision on manual review and acceptable evidence
  before authenticated public deployment.

### DEC-P03 — Cross-platform delivery

- **Recommendation:** Deliver a responsive, installable-ready web application
  that works in supported iOS, Android, tablet, and desktop browsers; defer
  separate native applications.
- **Awaiting:** Product-owner confirmation.

### DEC-P04 — Leaderboard default

- **Recommendation:** Default the leaderboard to off and require an instructor
  to opt into privacy-limited fields.
- **Awaiting:** Product-owner confirmation.
